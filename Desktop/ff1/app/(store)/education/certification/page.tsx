import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "GIA vs IGI Diamond Certification Guide | OM Diamonds",
  description: "Understand the difference between GIA and IGI diamond certifications. Learn why certification matters and which lab grading report to trust.",
};

const LABS = [
  {
    name: "GIA",
    fullName: "Gemological Institute of America",
    founded: "1931",
    location: "Carlsbad, CA, USA",
    reputation: "Tier 1 — Gold Standard",
    reputationColor: "#4CAF82",
    description: "GIA is the most respected diamond grading laboratory in the world. Founded in 1931, GIA created the standard 4Cs grading system and D–Z color scale that is now used universally across the industry.",
    strengths: ["Strictest, most consistent grading standards", "Globally recognized by insurers, jewelers, and resellers", "Holographic security features prevent fraud", "Highest resale value confidence"],
    weaknesses: ["Premium pricing — adds ~5–10% to diamond cost", "Slower turnaround for grading"],
    badge: "Most Trusted",
    badgeColor: "#4CAF82",
  },
  {
    name: "IGI",
    fullName: "International Gemological Institute",
    founded: "1975",
    location: "Antwerp, Belgium (HQ)",
    reputation: "Tier 1A — Premium Grade",
    reputationColor: "#6B8CFF",
    description: "IGI is the world's largest independent gemological laboratory with 20+ offices globally. IGI has significantly improved its grading consistency since 2020 and is the leading certifier for lab-grown diamonds.",
    strengths: ["More affordable than GIA", "Faster grading turnaround", "Major certifier for lab-grown diamonds", "Widely accepted at major retailers"],
    weaknesses: ["Historically slightly more lenient than GIA", "Less recognized by legacy fine jewelry industry"],
    badge: "Best Value",
    badgeColor: "#6B8CFF",
  },
  {
    name: "AGS",
    fullName: "American Gem Society",
    founded: "1934",
    location: "Las Vegas, NV, USA",
    reputation: "Tier 1 — Cut Specialists",
    reputationColor: "#C5A882",
    description: "AGS is renowned for its proprietary 0–10 cut grading scale (0 = ideal, 10 = poor). While less common globally, AGS Ideal is the highest honorific for cut quality among round brilliants.",
    strengths: ["Most rigorous cut grading methodology (ASET)", "Highly respected for ideal-cut specialization", "0–10 scale is intuitive for cut quality"],
    weaknesses: ["Less common in the overall market", "Not widely used outside North America"],
    badge: "Cut Specialists",
    badgeColor: "#C5A882",
  },
];

const COMPARE_ROWS = [
  { label: "Founded",       gia: "1931",        igi: "1975",          ags: "1934" },
  { label: "HQ",           gia: "USA",          igi: "Belgium",       ags: "USA" },
  { label: "Global Reach", gia: "High",         igi: "Very High",     ags: "Medium" },
  { label: "Grading Cost", gia: "High",         igi: "Moderate",      ags: "Moderate" },
  { label: "Color Grading",gia: "Very strict",  igi: "Strict",        ags: "Very strict" },
  { label: "Cut Grading",  gia: "Excellent",    igi: "Very Good",     ags: "Best-in-class" },
  { label: "Lab Diamonds", gia: "Yes",          igi: "Yes (primary)", ags: "Yes" },
  { label: "Resale Trust", gia: "Highest",      igi: "High",          ags: "High" },
];

import { withMinDelay } from "@/lib/fetchCms";

export default async function CertificationPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero */}
      <div className="page-hero">
        <div className="container-luxury">
          <nav className="flex items-center justify-center lg:justify-start gap-2 text-[0.6rem] tracking-widest uppercase text-[var(--color-platinum-600)] mb-6">
            <Link href="/education" className="hover:text-[var(--color-blush)] transition-colors">Education</Link>
            <span>/</span>
            <span className="text-[var(--color-blush)]">Certification</span>
          </nav>
          <p className="section-eyebrow">Diamond Education</p>
          <h1 className="tracking-tight">Diamond Certification</h1>
          <p className="hero-description">
            GIA, IGI, AGS — understanding what each grading report means and why certification is the single most important piece of documentation for any diamond purchase.
          </p>
        </div>
      </div>

      {/* Why Cert Matters */}
      <div className="bg-white border-b border-[var(--color-platinum)]">
        <div className="container-luxury py-16">
          <div className="max-w-3xl mx-auto text-center">
            <p className="section-eyebrow mb-4">Why It Matters</p>
            <h2 className="font-serif text-4xl font-light text-[var(--color-obsidian)] mb-6">
              Never Buy an Uncertified Diamond
            </h2>
            <p className="text-[var(--color-platinum-600)] leading-relaxed mb-4">
              A diamond certificate is an independent, objective assessment of a diamond&apos;s quality — graded by trained gemologists using precision instruments, not the seller. Without certification, the color, clarity, and cut grades the seller provides are unverifiable.
            </p>
            <p className="text-[var(--color-platinum-600)] leading-relaxed">
              Certification also provides insurance documentation, protects resale value, and gives you the confidence to make a significant purchase. All diamonds sold by OM Diamonds are either GIA or IGI certified.
            </p>
          </div>
        </div>
      </div>

      {/* Lab Cards */}
      <div className="container-luxury py-20">
        <h2 className="font-serif text-3xl font-light text-[var(--color-obsidian)] mb-10 text-center">The Leading Diamond Labs</h2>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {LABS.map((lab) => (
            <div key={lab.name} className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden hover:shadow-luxury transition-all flex flex-col">
              <div className="p-4 md:p-6 border-b border-[var(--color-platinum)]" style={{ background: `${lab.reputationColor}08` }}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                  <div className="font-serif text-2xl md:text-4xl font-light" style={{ color: lab.reputationColor }}>{lab.name}</div>
                  <span className="text-[0.45rem] md:text-[0.55rem] tracking-widest uppercase px-2 py-1 rounded-full font-bold text-white w-fit" style={{ background: lab.badgeColor }}>{lab.badge}</span>
                </div>
                <p className="text-[0.55rem] md:text-[0.65rem] text-[var(--color-platinum-600)]">{lab.fullName}</p>
              </div>
              <div className="p-4 md:p-6 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-[0.6rem] md:text-sm text-[var(--color-platinum-600)] leading-relaxed mb-4 line-clamp-3 md:line-clamp-none">{lab.description}</p>
                  <div className="mb-4 hidden sm:block">
                    <p className="text-[0.6rem] font-bold tracking-widest uppercase text-green-600 mb-2">Strengths</p>
                    <ul className="flex flex-col gap-1.5">
                      {lab.strengths.slice(0, 2).map((s) => (
                        <li key={s} className="flex items-start gap-2 text-[0.65rem] text-[var(--color-obsidian-600)]">
                          <span className="text-green-500 mt-0.5">✓</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="pt-2 border-t border-[var(--color-platinum)]">
                   <p className="text-[0.55rem] font-bold tracking-widest uppercase" style={{ color: lab.reputationColor }}>{lab.reputation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-white border-y border-[var(--color-platinum)]">
        <div className="container-luxury py-16">
          <h2 className="font-serif text-3xl font-light text-[var(--color-obsidian)] mb-8">Side-by-Side Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-[var(--color-platinum)]">
                  <th className="text-left py-4 px-4 text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)] w-40">Factor</th>
                  {["GIA", "IGI", "AGS"].map((lab) => (
                    <th key={lab} className="py-4 px-4 text-center text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)]">{lab}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, i) => (
                  <tr key={row.label} className={`border-b border-[var(--color-platinum)] ${i % 2 === 0 ? "bg-[var(--color-ivory-50)]" : "bg-white"}`}>
                    <td className="py-3 px-4 text-xs font-medium text-[var(--color-platinum-600)]">{row.label}</td>
                    <td className="py-3 px-4 text-center text-xs text-[var(--color-obsidian)]">{row.gia}</td>
                    <td className="py-3 px-4 text-center text-xs text-[var(--color-obsidian)]">{row.igi}</td>
                    <td className="py-3 px-4 text-center text-xs text-[var(--color-obsidian)]">{row.ags}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[var(--color-obsidian)] py-16">
        <div className="container-luxury text-center">
          <h2 className="font-serif text-4xl font-light text-[var(--color-ivory)] mb-4">Shop Certified Diamonds</h2>
          <p className="text-[var(--color-platinum-600)] mb-8 max-w-md mx-auto">
            Every diamond in our collection comes with a GIA or IGI certificate, verified and sourced directly.
          </p>
          <Link href="/diamonds" className="btn-luxury btn-primary">Browse Certified Diamonds</Link>
        </div>
      </div>
    </div>
  );
}
