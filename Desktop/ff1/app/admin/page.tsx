import Link from "next/link";
import { Gem, ShoppingBag, Users, TrendingUp, Plus, Eye, Search } from "lucide-react";

// Mock stats
const stats = [
  { label: "Total Diamonds",    value: "2,847",  icon: Gem,         color: "var(--color-blush)" },
  { label: "Active Orders",     value: "34",     icon: ShoppingBag, color: "#6B8CFF" },
  { label: "Total Customers",   value: "1,204",  icon: Users,       color: "#4CAF82" },
  { label: "Revenue (30d)",     value: "$284K",  icon: TrendingUp,  color: "#FF8C42" },
];

const recentOrders = [
  { id: "ORD-0021", customer: "Sarah Mitchell", diamond: "1.52ct Round E/VS1", amount: "$8,950",  status: "confirmed", date: "Mar 11, 2026" },
  { id: "ORD-0020", customer: "James Kowalski",  diamond: "2.01ct Oval F/VVS2", amount: "$15,400", status: "shipped",   date: "Mar 10, 2026" },
  { id: "ORD-0019", customer: "Priya Shah",      diamond: "1.20ct Cushion G/VS2",amount: "$7,200", status: "pending",   date: "Mar 10, 2026" },
  { id: "ORD-0018", customer: "David Nguyen",    diamond: "3.04ct Emerald D/IF", amount: "$48,000", status: "delivered", date: "Mar 9, 2026" },
];

const STATUS_STYLES: Record<string, string> = {
  pending:   "bg-yellow-50 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  shipped:   "bg-purple-50 text-purple-700 border-purple-200",
  delivered: "bg-green-50 text-green-700 border-green-200",
};

export default function AdminDashboard() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">Dashboard</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">Welcome back, Admin.</p>
        </div>
        <Link href="/admin/diamonds/new" className="btn-luxury btn-primary flex items-center justify-center gap-2 px-6 py-2.5">
          <Plus size={14} /> Add Diamond
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white border border-[var(--color-platinum)] rounded-sm p-4 md:p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[0.55rem] md:text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)]">{label}</p>
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: `${color}18` }}>
                <Icon size={15} style={{ color }} />
              </div>
            </div>
            <p className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">{value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden mb-8 shadow-sm">
        <div className="flex items-center justify-between px-5 md:px-6 py-4 border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]/30">
          <h2 className="text-lg md:text-xl font-bold tracking-tight text-[var(--color-obsidian)]">Recent Orders</h2>
          <Link href="/admin/orders" className="text-[0.65rem] tracking-widest uppercase text-[var(--color-blush)] hover:underline flex items-center gap-1">
            <Eye size={12} /> View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]/50">
                {["Order","Customer","Diamond","Amount","Status","Date"].map((h) => (
                  <th key={h} className="py-3 px-4 text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, i) => (
                <tr key={order.id} className={`border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors ${i === recentOrders.length - 1 ? "border-b-0" : ""}`}>
                  <td className="py-3.5 px-4 text-xs font-mono text-[var(--color-blush)] font-semibold">{order.id}</td>
                  <td className="py-3.5 px-4 text-sm font-medium text-[var(--color-obsidian)]">{order.customer}</td>
                  <td className="py-3.5 px-4 text-xs text-[var(--color-obsidian-600)]">{order.diamond}</td>
                  <td className="py-3.5 px-4 text-sm font-semibold price-tag">{order.amount}</td>
                  <td className="py-3.5 px-4">
                    <span className={`text-[0.55rem] tracking-wide uppercase px-2 py-0.5 rounded-full border font-medium ${STATUS_STYLES[order.status] ?? ""}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[var(--color-platinum-600)] whitespace-nowrap">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick actions */}
      <h2 className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)] mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { href: "/admin/diamonds/new", label: "Add Diamond",   icon: Gem },
          { href: "/admin/diamonds/tags",label: "Manage Tags",   icon: Plus },
          { href: "/admin/homepage",     label: "Edit Homepage", icon: TrendingUp },
          { href: "/admin/seo",          label: "SEO & URLs",    icon: Search },
        ].map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="bg-white border border-[var(--color-platinum)] rounded-sm p-4 md:p-5 flex flex-col items-center gap-2 md:gap-3 hover:border-[var(--color-blush)] hover:shadow-card transition-all text-center"
          >
            <div className="w-10 h-10 rounded-full bg-[var(--color-blush)]/5 flex items-center justify-center">
              <Icon size={18} style={{ color: "var(--color-blush)" }} />
            </div>
            <span className="text-[0.6rem] md:text-xs font-semibold tracking-widest uppercase text-[var(--color-obsidian-600)]">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
