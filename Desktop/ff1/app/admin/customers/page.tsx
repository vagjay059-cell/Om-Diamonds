"use client";
import { useState } from "react";
import { Search, Mail, Phone } from "lucide-react";
import { formatPrice } from "@/lib/utils";

interface Customer {
  id: string; name: string; email: string; phone: string;
  orders: number; totalSpent: number; joinDate: string; vip: boolean;
}

const CUSTOMERS: Customer[] = [
  { id: "USR-001", name: "Sarah Mitchell",  email: "sarah.m@email.com",  phone: "+1 (212) 555-0101", orders: 3, totalSpent: 24750, joinDate: "Jan 5, 2026",  vip: true },
  { id: "USR-002", name: "James Kowalski",  email: "jkowalski@email.com", phone: "+1 (312) 555-0202", orders: 2, totalSpent: 15400, joinDate: "Feb 12, 2026", vip: false },
  { id: "USR-003", name: "Priya Shah",      email: "priya.s@email.com",  phone: "+1 (310) 555-0303", orders: 1, totalSpent: 7200,  joinDate: "Mar 2, 2026",  vip: false },
  { id: "USR-004", name: "David Nguyen",    email: "d.nguyen@email.com",  phone: "+1 (404) 555-0404", orders: 4, totalSpent: 68500, joinDate: "Dec 15, 2025", vip: true },
  { id: "USR-005", name: "Elena Rossi",     email: "elena.r@email.com",  phone: "+1 (305) 555-0505", orders: 1, totalSpent: 3800,  joinDate: "Mar 8, 2026",  vip: false },
  { id: "USR-006", name: "Thomas Grant",    email: "tgrant@email.com",   phone: "+1 (617) 555-0606", orders: 5, totalSpent: 89200, joinDate: "Oct 20, 2025", vip: true },
  { id: "USR-007", name: "Aisha Williams",  email: "aisha.w@email.com",  phone: "+1 (713) 555-0707", orders: 2, totalSpent: 12800, joinDate: "Jan 28, 2026", vip: false },
  { id: "USR-008", name: "Marco Ferretti",  email: "m.ferretti@email.com",phone: "+1 (206) 555-0808", orders: 2, totalSpent: 26500, joinDate: "Feb 5, 2026",  vip: true },
  { id: "USR-009", name: "Lin Wei",         email: "lin.wei@email.com",   phone: "+1 (415) 555-0909", orders: 6, totalSpent: 112000, joinDate: "Sep 3, 2025",  vip: true },
  { id: "USR-010", name: "Hannah Müller",   email: "h.muller@email.com",  phone: "+49 30 555 1010",   orders: 1, totalSpent: 5900,  joinDate: "Mar 10, 2026", vip: false },
];

export default function AdminCustomersPage() {
  const [query, setQuery]   = useState("");
  const [vipOnly, setVipOnly] = useState(false);

  const filtered = CUSTOMERS.filter((c) => {
    const matchVip = !vipOnly || c.vip;
    const matchQ   = !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase());
    return matchVip && matchQ;
  }).sort((a, b) => b.totalSpent - a.totalSpent);

  const totalRevenue = CUSTOMERS.reduce((s, c) => s + c.totalSpent, 0);
  const vipCount     = CUSTOMERS.filter((c) => c.vip).length;

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-light text-[var(--color-obsidian)]">Customers</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">{CUSTOMERS.length} registered customers</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Customers", value: CUSTOMERS.length.toLocaleString() },
          { label: "VIP Clients",     value: vipCount.toLocaleString() },
          { label: "Total Revenue",   value: formatPrice(totalRevenue) },
          { label: "Avg. Order Value",value: formatPrice(Math.round(totalRevenue / CUSTOMERS.reduce((s,c) => s + c.orders, 0))) },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white border border-[var(--color-platinum)] rounded-sm p-5">
            <p className="text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)] mb-2">{label}</p>
            <p className="font-serif text-2xl font-light text-[var(--color-obsidian)]">{value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-600)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or email…"
            className="input-luxury pl-9 py-2 text-sm w-64"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer text-sm">
          <input
            type="checkbox"
            checked={vipOnly}
            onChange={(e) => setVipOnly(e.target.checked)}
            className="w-4 h-4 accent-[var(--color-blush)]"
          />
          <span className="text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)]">VIP only</span>
        </label>
      </div>

      {/* Table */}
      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
              {["Customer","Contact","Orders","Total Spent","Joined",""].map((h) => (
                <th key={h} className="text-left py-3 px-4 text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="py-12 text-center text-sm text-[var(--color-platinum-600)]">No customers found.</td></tr>
            )}
            {filtered.map((c, i) => (
              <tr key={c.id} className={`border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors ${i === filtered.length - 1 ? "border-b-0" : ""}`}>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-blush)]/15 flex items-center justify-center text-[var(--color-blush)] font-semibold text-[0.65rem]">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[var(--color-obsidian)]">{c.name}</p>
                      {c.vip && <span className="text-[0.55rem] bg-[var(--color-blush)] text-white px-1.5 py-0.5 rounded-full font-semibold tracking-wide uppercase">VIP</span>}
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1 text-[0.65rem] text-[var(--color-platinum-600)]"><Mail size={10} />{c.email}</span>
                    <span className="flex items-center gap-1 text-[0.65rem] text-[var(--color-platinum-600)]"><Phone size={10} />{c.phone}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-sm text-center font-medium text-[var(--color-obsidian)]">{c.orders}</td>
                <td className="py-3.5 px-4 text-sm font-semibold price-tag">{formatPrice(c.totalSpent)}</td>
                <td className="py-3.5 px-4 text-xs text-[var(--color-platinum-600)]">{c.joinDate}</td>
                <td className="py-3.5 px-4">
                  <button className="text-[0.6rem] tracking-widest uppercase font-semibold text-[var(--color-blush)] hover:underline">
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
