import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { queryDb } from "../../../lib/db"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  try {
    const { from, to, status } = req.query as {
      from?: string
      to?: string
      status?: string
    }

    const conditions: string[] = []
    const values: any[] = []

    if (from) {
      values.push(`${from} 00:00:00`)
      conditions.push(`o.created_at >= $${values.length}::timestamp`)
    }

    if (to) {
      values.push(`${to} 23:59:59`)
      conditions.push(`o.created_at <= $${values.length}::timestamp`)
    }

    if (status && status !== "all") {
      values.push(status.toLowerCase())
      conditions.push(`lower(o.status) = $${values.length}`)
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : ""

    const querySql = `
      SELECT 
        o.id,
        o.display_id,
        o.status,
        o.currency_code,
        o.email,
        o.created_at,
        coalesce(nullif(trim(sa.first_name || ' ' || sa.last_name), ''), nullif(trim(c.first_name || ' ' || c.last_name), ''), o.email) as customer,
        coalesce((os.totals->>'current_order_total')::numeric, 0)::float as gross,
        coalesce((os.totals->>'paid_total')::numeric, 0)::float as paid,
        coalesce((os.totals->>'refunded_total')::numeric, 0)::float as refunded,
        (
          SELECT string_agg(oli.title || ' (x' || oi.quantity || ')', ', ')
          FROM order_item oi
          JOIN order_line_item oli ON oi.item_id = oli.id
          WHERE oi.order_id = o.id
        ) as items_summary
      FROM "order" o
      LEFT JOIN customer c ON o.customer_id = c.id
      LEFT JOIN order_summary os ON os.order_id = o.id
      LEFT JOIN order_address sa ON o.shipping_address_id = sa.id
      ${whereClause}
      ORDER BY o.created_at DESC;
    `

    const rows = await queryDb<any>(querySql, values)

    const transactions = rows.map((r, idx) => {
      const gross = r.gross || 0
      const tax = Math.round((gross * 0.2) * 100) / 100
      const net = Math.round((gross - tax) * 100) / 100

      const d = new Date(r.created_at)
      const dateStr = d.toISOString().split("T")[0]
      const timeStr = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })

      return {
        id: `TXN-${r.id.slice(-6).toUpperCase()}`,
        orderId: `#ORD-${r.display_id || r.id.slice(-4)}`,
        rawId: r.id,
        date: dateStr,
        time: timeStr,
        customer: r.customer,
        customerEmail: r.email,
        itemsSummary: r.items_summary || "Store Items",
        gross: gross,
        discount: 0.0,
        shipping: 0.0,
        tax: tax,
        net: net,
        paymentMethod: "Stripe Card Checkout",
        status: r.status === "completed" ? "Completed" : r.status === "pending" ? "Completed" : "Processing",
        currency: (r.currency_code || "EUR").toUpperCase(),
      }
    })

    const grossSales = transactions.reduce((acc, t) => acc + t.gross, 0)
    const totalDiscounts = transactions.reduce((acc, t) => acc + t.discount, 0)
    const totalShipping = transactions.reduce((acc, t) => acc + t.shipping, 0)
    const totalRefunds = rows.reduce((acc, r) => acc + (r.refunded || 0), 0)
    const totalTax = transactions.reduce((acc, t) => acc + t.tax, 0)
    const netSales = grossSales - totalRefunds
    const totalSettledRevenue = netSales

    res.json({
      period: {
        from: from || "",
        to: to || "",
      },
      summary: {
        grossSales: Math.round(grossSales * 100) / 100,
        totalDiscounts,
        totalShipping,
        totalRefunds: Math.round(totalRefunds * 100) / 100,
        totalTax: Math.round(totalTax * 100) / 100,
        netSales: Math.round(netSales * 100) / 100,
        totalSettledRevenue: Math.round(totalSettledRevenue * 100) / 100,
        transactionCount: transactions.length,
        completedCount: transactions.filter((t) => t.status === "Completed").length,
        refundedCount: 0,
      },
      transactions,
    })
  } catch (error: any) {
    res.status(500).json({
      error: error.message || "Failed to fetch financial reports from database",
    })
  }
}
