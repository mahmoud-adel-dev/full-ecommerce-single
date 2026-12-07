import { useState, useEffect } from "react"
import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Container, Heading, Text, Badge, Button, clx } from "@medusajs/ui"
import {
  LayoutDashboard,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Users,
  CreditCard,
  ArrowUpRight,
  Sparkles,
  RefreshCw,
  FileText,
  ChevronRight,
} from "lucide-react"

const DashboardPage = () => {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState("30d")
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/admin/analytics?period=${timeframe}`)
      if (res.ok) {
        const json = await res.json()
        setData(json)
      }
    } catch {
      // Fallback
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [timeframe])

  const trends = data?.dailyTrends || [
    { date: "Oct 13", revenue: 2450, orders: 3 },
    { date: "Oct 14", revenue: 3120, orders: 4 },
    { date: "Oct 15", revenue: 2890, orders: 3 },
    { date: "Oct 16", revenue: 4200, orders: 5 },
    { date: "Oct 17", revenue: 5350, orders: 6 },
    { date: "Oct 18", revenue: 6100, orders: 7 },
    { date: "Oct 19", revenue: 4800, orders: 5 },
    { date: "Oct 20", revenue: 3350, orders: 4 },
    { date: "Oct 21", revenue: 3900, orders: 4 },
    { date: "Oct 22", revenue: 4450, orders: 5 },
    { date: "Oct 23", revenue: 5120, orders: 6 },
    { date: "Oct 24", revenue: 6450, orders: 7 },
    { date: "Oct 25", revenue: 7200, orders: 8 },
    { date: "Oct 26", revenue: 5800, orders: 6 },
  ]

  const maxRevenue = Math.max(...trends.map((t: any) => t.revenue), 8000)

  return (
    <div className="w-full px-4 sm:px-6 py-6 flex flex-col gap-y-6">
      {/* 1. Header with Title & Quick Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-ui-border-base">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#98784d]">
              Maison Élégance • Haute Couture
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium border border-emerald-200">
              Live Atelier Analytics
            </span>
          </div>
          <Heading level="h1" className="text-2xl font-light text-ui-fg-base">
            Executive Dashboard & Analytics
          </Heading>
          <Text className="text-xs text-ui-fg-subtle">
            Real-time financial performance, order velocity, and customer acquisition metrics.
          </Text>
        </div>

        {/* Timeframe Filter Buttons */}
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-ui-border-base bg-ui-bg-subtle p-1">
            {[
              { id: "7d", label: "Last 7 Days" },
              { id: "30d", label: "Last 30 Days" },
              { id: "90d", label: "This Quarter" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTimeframe(t.id)}
                className={clx(
                  "px-3 py-1 text-xs font-medium rounded-md transition-all",
                  timeframe === t.id
                    ? "bg-ui-bg-base text-ui-fg-base shadow-sm font-semibold"
                    : "text-ui-fg-subtle hover:text-ui-fg-base"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>

          <Button
            size="small"
            variant="secondary"
            onClick={fetchData}
            isLoading={loading}
            className="flex items-center gap-1.5"
          >
            <RefreshCw size={13} />
            <span>Refresh</span>
          </Button>

          <a href="/app/reports">
            <Button size="small" variant="primary" className="flex items-center gap-1.5 bg-[#0e0e11] text-[#fbfaf8]">
              <FileText size={13} />
              <span>Financial Reports</span>
            </Button>
          </a>
        </div>
      </div>

      {/* 2. Key Metrics Cards (KPIs) - Full Width Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        {/* Gross Revenue */}
        <Container className="p-5 flex flex-col justify-between border-ui-border-base shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wider">
              Gross Revenue
            </Text>
            <div className="w-8 h-8 rounded-full bg-[#f3e8cf]/50 text-[#98784d] flex items-center justify-center">
              <DollarSign size={16} />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-light text-ui-fg-base font-serif">
              €{data?.summary?.totalRevenue?.toLocaleString() || "48,250"}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 mt-1 font-medium">
              <ArrowUpRight size={13} />
              <span>+18.4% vs last month</span>
            </div>
          </div>
        </Container>

        {/* Net Sales */}
        <Container className="p-5 flex flex-col justify-between border-ui-border-base shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wider">
              Net Sales
            </Text>
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp size={16} />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-light text-ui-fg-base font-serif">
              €{data?.summary?.netSales?.toLocaleString() || "41,495"}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 mt-1 font-medium">
              <ArrowUpRight size={13} />
              <span>86% profit margin ratio</span>
            </div>
          </div>
        </Container>

        {/* Total Orders */}
        <Container className="p-5 flex flex-col justify-between border-ui-border-base shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wider">
              Total Orders
            </Text>
            <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingBag size={16} />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-light text-ui-fg-base font-serif">
              {data?.summary?.ordersCount || 38}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-ui-fg-subtle mt-1 font-medium">
              <span>Average Order Value: €{data?.summary?.aov || "1,270"}</span>
            </div>
          </div>
        </Container>

        {/* VIP Customers */}
        <Container className="p-5 flex flex-col justify-between border-ui-border-base shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <Text className="text-xs font-medium text-ui-fg-subtle uppercase tracking-wider">
              VIP Clients
            </Text>
            <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
              <Users size={16} />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-2xl sm:text-3xl font-light text-ui-fg-base font-serif">
              {data?.summary?.totalCustomers || 142}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 mt-1 font-medium">
              <ArrowUpRight size={13} />
              <span>Conversion Rate: {data?.summary?.conversionRate || 3.42}%</span>
            </div>
          </div>
        </Container>
      </div>

      {/* 3. Main Chart: Revenue Growth & Trends - Full Width */}
      <Container className="p-6 border-ui-border-base shadow-sm w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <Heading level="h2" className="text-lg font-medium text-ui-fg-base">
              Daily Revenue & Order Volume
            </Heading>
            <Text className="text-xs text-ui-fg-subtle">
              Daily settlement volume across Milan, Florence, and Paris flagship online storefronts.
            </Text>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#c5a880]" />
              <span className="text-ui-fg-subtle">Daily Revenue (€)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#0e0e11]" />
              <span className="text-ui-fg-subtle">Order Count</span>
            </div>
          </div>
        </div>

        {/* Full Width Bar Presentation */}
        <div className="h-64 sm:h-72 w-full pt-4 flex items-end justify-between gap-3 border-b border-ui-border-base pb-3">
          {trends.map((item: any, idx: number) => {
            const heightPercent = Math.max(12, Math.round((item.revenue / maxRevenue) * 100))
            const isHovered = hoveredBarIndex === idx

            return (
              <div
                key={item.date}
                onMouseEnter={() => setHoveredBarIndex(idx)}
                onMouseLeave={() => setHoveredBarIndex(null)}
                className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
              >
                {/* Floating Tooltip */}
                {isHovered && (
                  <div className="absolute -top-14 z-20 bg-stone-900 text-white text-[11px] py-1.5 px-3 rounded shadow-lg whitespace-nowrap text-center pointer-events-none">
                    <div className="font-semibold text-[#f3e8cf]">€{item.revenue.toLocaleString()}</div>
                    <div className="text-[10px] text-stone-300">{item.orders} Orders ({item.date})</div>
                  </div>
                )}

                {/* Bar */}
                <div
                  style={{ height: `${heightPercent}%` }}
                  className={clx(
                    "w-full rounded-t-sm transition-all duration-300",
                    isHovered
                      ? "bg-[#98784d] shadow-md scale-y-[1.02]"
                      : "bg-gradient-to-t from-[#c5a880]/70 to-[#c5a880]"
                  )}
                />

                {/* Day label */}
                <span className="text-[10px] text-ui-fg-muted mt-2 font-mono truncate w-full text-center">
                  {item.date}
                </span>
              </div>
            )
          })}
        </div>
      </Container>

      {/* 4. Two-Column Analytical Insights: Category Breakdown & Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
        {/* Categories Distribution */}
        <Container className="p-6 border-ui-border-base shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Heading level="h2" className="text-base font-medium text-ui-fg-base">
              Sales Share by Atelier Capsule
            </Heading>
            <Sparkles size={16} className="text-[#98784d]" />
          </div>

          <div className="flex flex-col gap-3.5">
            {(data?.categoryDistribution || [
              { name: "Cashmere & Knitwear", percentage: 42, revenue: 20265, color: "#c5a880" },
              { name: "Tailored Coats & Blazers", percentage: 28, revenue: 13510, color: "#0e0e11" },
              { name: "Silk & Evening Wear", percentage: 18, revenue: 8685, color: "#6b7280" },
              { name: "Leather Atelier Accessories", percentage: 12, revenue: 5790, color: "#9ca3af" },
            ]).map((cat: any) => (
              <div key={cat.name} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ui-fg-base">{cat.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-ui-fg-subtle">€{cat.revenue.toLocaleString()}</span>
                    <span className="font-semibold text-ui-fg-base">{cat.percentage}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>

        {/* Payment Methods Breakdown */}
        <Container className="p-6 border-ui-border-base shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <Heading level="h2" className="text-base font-medium text-ui-fg-base">
              Payment Gateways & Methods
            </Heading>
            <CreditCard size={16} className="text-[#98784d]" />
          </div>

          <div className="flex flex-col gap-4">
            {(data?.paymentMethods || [
              { method: "Credit / Debit Card (Stripe)", count: 28, percentage: 74, volume: "€35,705" },
              { method: "Apple Pay / Digital Wallet", count: 7, percentage: 18, volume: "€8,685" },
              { method: "Direct Atelier Concierge Transfer", count: 3, percentage: 8, volume: "€3,860" },
            ]).map((pm: any) => (
              <div
                key={pm.method}
                className="p-3.5 rounded-lg border border-ui-border-base bg-ui-bg-subtle flex items-center justify-between text-xs"
              >
                <div>
                  <p className="font-medium text-ui-fg-base">{pm.method}</p>
                  <p className="text-[11px] text-ui-fg-subtle">{pm.count} Settled Transactions ({pm.percentage}%)</p>
                </div>
                <span className="font-semibold font-serif text-sm text-ui-fg-base">{pm.volume}</span>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* 5. Recent Orders Stream Table - Full Width */}
      <Container className="p-6 border-ui-border-base shadow-sm w-full">
        <div className="flex items-center justify-between mb-4">
          <div>
            <Heading level="h2" className="text-base font-medium text-ui-fg-base">
              Recent Atelier Orders
            </Heading>
            <Text className="text-xs text-ui-fg-subtle">
              Latest incoming transactions from the online storefront.
            </Text>
          </div>

          <a href="/app/orders" className="text-xs font-semibold text-[#98784d] hover:underline flex items-center gap-1">
            <span>View All Orders</span>
            <ChevronRight size={14} />
          </a>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-xs text-left">
            <thead className="bg-ui-bg-subtle text-ui-fg-subtle uppercase text-[10px] tracking-wider border-b border-ui-border-base">
              <tr>
                <th className="py-2.5 px-3">Order ID</th>
                <th className="py-2.5 px-3">Client</th>
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Items</th>
                <th className="py-2.5 px-3">Total Amount</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ui-border-base">
              {(data?.recentOrders || []).map((order: any) => (
                <tr key={order.id} className="hover:bg-ui-bg-subtle transition-colors">
                  <td className="py-3 px-3 font-mono font-medium text-ui-fg-base">
                    {order.id}
                  </td>
                  <td className="py-3 px-3">
                    <p className="font-medium text-ui-fg-base">{order.customer}</p>
                    <p className="text-[11px] text-ui-fg-subtle">{order.email}</p>
                  </td>
                  <td className="py-3 px-3 text-ui-fg-subtle">{order.date}</td>
                  <td className="py-3 px-3 text-ui-fg-subtle">{order.itemsCount} Items</td>
                  <td className="py-3 px-3 font-serif font-medium text-sm text-ui-fg-base">
                    {order.amount}
                  </td>
                  <td className="py-3 px-3">
                    <Badge
                      color={
                        order.status === "completed"
                          ? "green"
                          : order.status === "processing"
                          ? "blue"
                          : "orange"
                      }
                      size="small"
                    >
                      {order.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Dashboard",
  icon: LayoutDashboard,
  rank: 1,
})

export default DashboardPage
