"use client";
import { useState } from "react";
import { Search, ChevronDown, Eye, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";

const STATUSES = ["all", "pending", "confirmed", "shipped", "delivered", "cancelled"] as const;
type Status = (typeof STATUSES)[number];

const STATUS_STYLES: Record<string, string> = {
  pending:   "bg-yellow-50 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  shipped:   "bg-purple-50 text-purple-700 border-purple-200",
  delivered: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

interface Order {
  id: string; customer: string; email: string; diamond: string;
  amount: number; status: string; date: string; address: string;
}

const ORDERS: Order[] = [
  { id: "ORD-0021", customer: "Sarah Mitchell",  email: "sarah.m@email.com",  diamond: "1.52ct Round E/VS1",    amount: 8950,  status: "confirmed", date: "Mar 11, 2026", address: "123 Oak Lane, New York, NY 10001" },
  { id: "ORD-0020", customer: "James Kowalski",  email: "jkowalski@email.com", diamond: "2.01ct Oval F/VVS2",   amount: 15400, status: "shipped",   date: "Mar 10, 2026", address: "45 Maple Dr, Chicago, IL 60601" },
  { id: "ORD-0019", customer: "Priya Shah",      email: "priya.s@email.com",  diamond: "1.20ct Cushion G/VS2", amount: 7200,  status: "pending",   date: "Mar 10, 2026", address: "88 Sunset Blvd, Los Angeles, CA 90028" },
  { id: "ORD-0018", customer: "David Nguyen",    email: "d.nguyen@email.com",  diamond: "3.04ct Emerald D/IF",  amount: 48000, status: "delivered", date: "Mar 9, 2026",  address: "200 Peachtree St, Atlanta, GA 30303" },
  { id: "ORD-0017", customer: "Elena Rossi",     email: "elena.r@email.com",  diamond: "0.90ct Princess H/SI1", amount: 3800, status: "cancelled", date: "Mar 8, 2026",  address: "Via Roma 14, Miami, FL 33101" },
  { id: "ORD-0016", customer: "Thomas Grant",    email: "tgrant@email.com",   diamond: "1.80ct Pear F/VVS1",   amount: 14200, status: "delivered", date: "Mar 7, 2026",  address: "7 Harbor View, Boston, MA 02101" },
  { id: "ORD-0015", customer: "Aisha Williams",  email: "aisha.w@email.com",  diamond: "1.05ct Radiant G/VS2", amount: 6100,  status: "shipped",   date: "Mar 6, 2026",  address: "321 Palm Ave, Houston, TX 77001" },
  { id: "ORD-0014", customer: "Marco Ferretti",  email: "m.ferretti@email.com",diamond: "2.50ct Asscher E/VVS2",amount: 26500, status: "confirmed", date: "Mar 5, 2026",  address: "1010 Broadway, Seattle, WA 98101" },
];

export default function AdminOrdersPage() {
  const [query, setQuery]   = useState("");
  const [status, setStatus] = useState<Status>("all");
  const [detail, setDetail] = useState<Order | null>(null);

  const filtered = ORDERS.filter((o) => {
    const matchStatus = status === "all" || o.status === status;
    const matchQuery  = !query || o.id.toLowerCase().includes(query.toLowerCase()) || o.customer.toLowerCase().includes(query.toLowerCase());
    return matchStatus && matchQuery;
  });

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-light text-[var(--color-obsidian)]">Orders</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">{ORDERS.length} total orders</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-600)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by order ID or customer…"
            className="input-luxury pl-9 py-2 text-sm w-64"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {STATUSES.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-3 py-1.5 rounded-sm text-[0.65rem] font-semibold tracking-widest uppercase border transition-colors ${status === s ? "bg-[var(--color-blush)] text-white border-[var(--color-blush)]" : "border-[var(--color-platinum)] text-[var(--color-platinum-600)] hover:border-[var(--color-blush)] hover:text-[var(--color-blush)]"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
              {["Order","Customer","Diamond","Amount","Status","Date",""].map((h) => (
                <th key={h} className="text-left py-3 px-4 text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="py-12 text-center text-sm text-[var(--color-platinum-600)]">No orders match your filters.</td></tr>
            )}
            {filtered.map((order, i) => (
              <tr key={order.id} className={`border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors ${i === filtered.length - 1 ? "border-b-0" : ""}`}>
                <td className="py-3.5 px-4 text-xs font-mono text-[var(--color-blush)]">{order.id}</td>
                <td className="py-3.5 px-4">
                  <p className="text-sm font-medium text-[var(--color-obsidian)]">{order.customer}</p>
                  <p className="text-[0.6rem] text-[var(--color-platinum-600)]">{order.email}</p>
                </td>
                <td className="py-3.5 px-4 text-xs text-[var(--color-obsidian-600)]">{order.diamond}</td>
                <td className="py-3.5 px-4 text-sm font-semibold price-tag">{formatPrice(order.amount)}</td>
                <td className="py-3.5 px-4">
                  <span className={`text-[0.6rem] tracking-wide uppercase px-2.5 py-1 rounded-full border font-medium ${STATUS_STYLES[order.status] ?? ""}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-xs text-[var(--color-platinum-600)]">{order.date}</td>
                <td className="py-3.5 px-4">
                  <button
                    onClick={() => setDetail(order)}
                    className="text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors"
                    aria-label="View order"
                  >
                    <Eye size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDetail(null)} />
          <div className="relative bg-white rounded-sm border border-[var(--color-platinum)] shadow-2xl w-full max-w-lg p-8">
            <button onClick={() => setDetail(null)} className="absolute top-4 right-4 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]">
              <X size={18} />
            </button>
            <p className="section-eyebrow mb-1">Order Details</p>
            <h2 className="font-serif text-2xl font-light text-[var(--color-obsidian)] mb-6">{detail.id}</h2>
            <div className="flex flex-col gap-3">
              {[
                { label: "Customer",   value: detail.customer },
                { label: "Email",      value: detail.email },
                { label: "Diamond",    value: detail.diamond },
                { label: "Amount",     value: formatPrice(detail.amount) },
                { label: "Status",     value: detail.status },
                { label: "Date",       value: detail.date },
                { label: "Address",    value: detail.address },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm border-b border-[var(--color-platinum)] pb-2.5">
                  <span className="text-[var(--color-platinum-600)] text-xs tracking-widest uppercase font-semibold">{label}</span>
                  <span className="text-[var(--color-obsidian)] font-medium capitalize">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <select className="input-luxury flex-1 text-sm py-2">
                {["pending","confirmed","shipped","delivered","cancelled"].map((s) => (
                  <option key={s} value={s} selected={detail.status === s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                ))}
              </select>
              <button className="btn-luxury btn-primary py-2 px-4 text-xs">Update Status</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
