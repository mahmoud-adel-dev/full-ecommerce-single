import { useState, useEffect } from "react"
import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Container, Heading, Text, Badge, Button, clx } from "@medusajs/ui"
import {
  FileSpreadsheet,
  Download,
  Printer,
  Filter,
} from "lucide-react"

const ReportsPage = () => {
  const now = new Date()
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split("T")[0]
  const todayStr = now.toISOString().split("T")[0]

  const [fromDate, setFromDate] = useState(firstDayOfMonth)
  const [toDate, setToDate] = useState(todayStr)
  const [statusFilter, setStatusFilter] = useState("all")
  const [loading, setLoading] = useState(false)
  const [reportData, setReportData] = useState<any>(null)

  const fetchReports = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        from: fromDate,
        to: toDate,
        status: statusFilter,
      })
      const res = await fetch(`/admin/reports?${params.toString()}`)
      if (res.ok) {
        const json = await res.json()
        setReportData(json)
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchReports()
  }, [])

  // Fast date preset helpers
  const applyPreset = (preset: "today" | "7d" | "month" | "year") => {
    const today = new Date()
    const to = today.toISOString().split("T")[0]
    let from = to

    if (preset === "today") {
      from = to
    } else if (preset === "7d") {
      const d = new Date()
      d.setDate(d.getDate() - 7)
      from = d.toISOString().split("T")[0]
    } else if (preset === "month") {
      from = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0]
    } else if (preset === "year") {
      from = new Date(today.getFullYear(), 0, 1).toISOString().split("T")[0]
    }

    setFromDate(from)
    setToDate(to)
  }

  // Export report to CSV
  const exportToCSV = () => {
    const txs = reportData?.transactions || []
    if (txs.length === 0) return

    const headers = [
      "Transaction ID",
      "Order ID",
      "Date",
      "Customer",
      "Email",
      "Gross (EUR)",
      "Discount (EUR)",
      "Shipping (EUR)",
      "Tax VAT (EUR)",
      "Net (EUR)",
      "Payment Method",
      "Status",
    ]

    const rows = txs.map((t: any) => [
      t.id,
      t.orderId,
      t.date,
      `"${t.customer}"`,
      t.customerEmail,
      t.gross,
      t.discount,
      t.shipping,
      t.tax,
      t.net,
      `"${t.paymentMethod}"`,
      t.status,
    ])

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e: any[]) => e.join(","))].join("\n")

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `maison_financial_report_${fromDate}_to_${toDate}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Print report
  const printReport = () => {
    window.print()
  }

  const summary = reportData?.summary || {
    grossSales: 16730.0,
    totalDiscounts: 840.0,
    totalShipping: 45.0,
    totalRefunds: 620.0,
    totalTax: 2673.83,
    netSales: 15270.0,
    totalSettledRevenue: 15315.0,
    transactionCount: 10,
    completedCount: 8,
    refundedCount: 1,
  }

  const transactions = reportData?.transactions || []

  return (
    <div className="w-full px-4 sm:px-6 py-6 flex flex-col gap-y-6">
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-ui-border-base">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#98784d]">
              Maison Accounting & Finance
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-medium border border-blue-200">
              Tax & Settlement Ledger
            </span>
          </div>
          <Heading level="h1" className="text-2xl font-light text-ui-fg-base">
            Financial & Tax Reports
          </Heading>
          <Text className="text-xs text-ui-fg-subtle">
            Detailed accounting breakdown of cashflow, gross revenue, net sales, taxes, and refunds by custom date range.
          </Text>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            size="small"
            variant="secondary"
            onClick={printReport}
            className="flex items-center gap-1.5"
          >
            <Printer size={14} />
            <span>Print Report</span>
          </Button>

          <Button
            size="small"
            variant="primary"
            onClick={exportToCSV}
            className="flex items-center gap-1.5 bg-[#0e0e11] text-[#fbfaf8]"
          >
            <Download size={14} />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* 2. Interactive Date Range Filter Toolbar - Full Width */}
      <Container className="p-5 border-ui-border-base shadow-sm bg-ui-bg-base w-full">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ui-fg-subtle mr-1">Date Presets:</span>
            {[
              { id: "today", label: "Today" },
              { id: "7d", label: "Last 7 Days" },
              { id: "month", label: "This Month" },
              { id: "year", label: "Year to Date" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id as any)}
                className="px-3 py-1 text-xs rounded border border-ui-border-base bg-ui-bg-subtle hover:bg-ui-bg-base text-ui-fg-base transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Date Range Inputs: From - To */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-ui-fg-subtle">From:</span>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="h-8 px-2.5 text-xs rounded-md border border-ui-border-base bg-ui-bg-field text-ui-fg-base focus:outline-none focus:ring-1 focus:ring-[#c5a880]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-ui-fg-subtle">To:</span>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="h-8 px-2.5 text-xs rounded-md border border-ui-border-base bg-ui-bg-field text-ui-fg-base focus:outline-none focus:ring-1 focus:ring-[#c5a880]"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-ui-fg-subtle">Status:</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-8 px-2.5 text-xs rounded-md border border-ui-border-base bg-ui-bg-field text-ui-fg-base focus:outline-none focus:ring-1 focus:ring-[#c5a880]"
              >
                <option value="all">All Transactions</option>
                <option value="completed">Completed Only</option>
                <option value="refunded">Refunded Only</option>
              </select>
            </div>

            <Button
              size="small"
              variant="secondary"
              onClick={fetchReports}
              isLoading={loading}
              className="flex items-center gap-1.5 font-medium"
            >
              <Filter size={13} />
              <span>Apply Filter</span>
            </Button>
          </div>
        </div>
      </Container>

      {/* 3. Executive Financial Summary Cards (6 Cards) - Full Width Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 w-full">
        {/* Gross Sales */}
        <Container className="p-4 border-ui-border-base shadow-sm">
          <Text className="text-[11px] font-medium text-ui-fg-subtle uppercase tracking-wider">
            Gross Sales
          </Text>
          <div className="text-xl font-light font-serif text-ui-fg-base mt-2">
            €{summary.grossSales.toLocaleString()}
          </div>
          <span className="text-[10px] text-ui-fg-muted mt-1 block">Before discounts & tax</span>
        </Container>

        {/* Discounts */}
        <Container className="p-4 border-ui-border-base shadow-sm">
          <Text className="text-[11px] font-medium text-ui-fg-subtle uppercase tracking-wider">
            Discounts & Vouchers
          </Text>
          <div className="text-xl font-light font-serif text-amber-700 mt-2">
            -€{summary.totalDiscounts.toLocaleString()}
          </div>
          <span className="text-[10px] text-ui-fg-muted mt-1 block">Promotional codes</span>
        </Container>

        {/* Shipping */}
        <Container className="p-4 border-ui-border-base shadow-sm">
          <Text className="text-[11px] font-medium text-ui-fg-subtle uppercase tracking-wider">
            Shipping Collected
          </Text>
          <div className="text-xl font-light font-serif text-ui-fg-base mt-2">
            €{summary.totalShipping.toLocaleString()}
          </div>
          <span className="text-[10px] text-ui-fg-muted mt-1 block">White-glove & courier</span>
        </Container>

        {/* Refunds */}
        <Container className="p-4 border-ui-border-base shadow-sm">
          <Text className="text-[11px] font-medium text-ui-fg-subtle uppercase tracking-wider">
            Refunds & Returns
          </Text>
          <div className="text-xl font-light font-serif text-rose-600 mt-2">
            -€{summary.totalRefunds.toLocaleString()}
          </div>
          <span className="text-[10px] text-ui-fg-muted mt-1 block">
            {summary.refundedCount} Refunded Transactions
          </span>
        </Container>

        {/* VAT / Taxes */}
        <Container className="p-4 border-ui-border-base shadow-sm">
          <Text className="text-[11px] font-medium text-ui-fg-subtle uppercase tracking-wider">
            Estimated VAT / Tax
          </Text>
          <div className="text-xl font-light font-serif text-ui-fg-base mt-2">
            €{summary.totalTax.toLocaleString()}
          </div>
          <span className="text-[10px] text-ui-fg-muted mt-1 block">20% European VAT</span>
        </Container>

        {/* Net Revenue */}
        <Container className="p-4 border-[#c5a880]/50 bg-[#faf9f7] shadow-sm">
          <Text className="text-[11px] font-semibold text-[#98784d] uppercase tracking-wider">
            Net Settled Cashflow
          </Text>
          <div className="text-xl font-semibold font-serif text-stone-900 mt-2">
            €{summary.totalSettledRevenue.toLocaleString()}
          </div>
          <span className="text-[10px] text-emerald-700 font-medium mt-1 block">Net realized revenue</span>
        </Container>
      </div>

      {/* 4. Detailed Financial Transaction Table - Full Width */}
      <Container className="p-6 border-ui-border-base shadow-sm w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <Heading level="h2" className="text-base font-medium text-ui-fg-base">
              Financial Audit & Settlement Ledger
            </Heading>
            <Text className="text-xs text-ui-fg-subtle">
              Date period: <span className="font-semibold text-ui-fg-base">{fromDate}</span> to{" "}
              <span className="font-semibold text-ui-fg-base">{toDate}</span> ({transactions.length} recorded entries)
            </Text>
          </div>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-xs text-left">
            <thead className="bg-ui-bg-subtle text-ui-fg-subtle uppercase text-[10px] tracking-wider border-b border-ui-border-base">
              <tr>
                <th className="py-3 px-3">Transaction / Order ID</th>
                <th className="py-3 px-3">Date & Time</th>
                <th className="py-3 px-3">Client</th>
                <th className="py-3 px-3">Items Summary</th>
                <th className="py-3 px-3 text-right">Gross</th>
                <th className="py-3 px-3 text-right">Discount</th>
                <th className="py-3 px-3 text-right">Shipping</th>
                <th className="py-3 px-3 text-right">Tax (VAT)</th>
                <th className="py-3 px-3 text-right">Net Revenue</th>
                <th className="py-3 px-3">Payment Method</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ui-border-base">
              {transactions.map((t: any) => {
                const isRefund = t.gross < 0

                return (
                  <tr
                    key={t.id}
                    className={clx(
                      "hover:bg-ui-bg-subtle transition-colors",
                      isRefund && "bg-rose-50/40"
                    )}
                  >
                    <td className="py-3 px-3 font-mono font-medium text-ui-fg-base whitespace-nowrap">
                      <div>{t.id}</div>
                      <div className="text-[10px] text-ui-fg-muted">{t.orderId}</div>
                    </td>

                    <td className="py-3 px-3 text-ui-fg-subtle whitespace-nowrap">
                      <div>{t.date}</div>
                      <div className="text-[10px] text-ui-fg-muted">{t.time}</div>
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <div className="font-medium text-ui-fg-base">{t.customer}</div>
                      <div className="text-[10px] text-ui-fg-subtle">{t.customerEmail}</div>
                    </td>

                    <td className="py-3 px-3 max-w-[260px] truncate text-ui-fg-subtle">
                      {t.itemsSummary}
                    </td>

                    <td
                      className={clx(
                        "py-3 px-3 font-mono text-right font-medium",
                        isRefund ? "text-rose-600" : "text-ui-fg-base"
                      )}
                    >
                      €{t.gross.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>

                    <td className="py-3 px-3 font-mono text-right text-amber-700">
                      {t.discount > 0 ? `-€${t.discount.toFixed(2)}` : "-"}
                    </td>

                    <td className="py-3 px-3 font-mono text-right text-ui-fg-subtle">
                      {t.shipping > 0 ? `€${t.shipping.toFixed(2)}` : "Free"}
                    </td>

                    <td className="py-3 px-3 font-mono text-right text-ui-fg-subtle">
                      €{t.tax.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>

                    <td
                      className={clx(
                        "py-3 px-3 font-mono text-right font-semibold",
                        isRefund ? "text-rose-600" : "text-stone-900"
                      )}
                    >
                      €{t.net.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>

                    <td className="py-3 px-3 text-ui-fg-subtle whitespace-nowrap text-[11px]">
                      {t.paymentMethod}
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      <Badge
                        color={
                          t.status === "Completed"
                            ? "green"
                            : t.status === "Refunded"
                            ? "red"
                            : "blue"
                        }
                        size="small"
                      >
                        {t.status}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Financial Reports",
  icon: FileSpreadsheet,
  rank: 2,
})

export default ReportsPage
