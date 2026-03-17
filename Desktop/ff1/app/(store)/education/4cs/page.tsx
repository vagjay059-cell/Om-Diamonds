import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The 4Cs of Diamonds Explained",
  description: "Learn about Cut, Color, Clarity, and Carat weight — the four factors that determine a diamond's quality and value.",
};

const fourCs = [
  {
    letter: "C",
    name:   "Cut",
    grades: ["Excellent","Very Good","Good","Fair","Poor"],
    detail: "Cut is the most important of the 4Cs. It refers to how well a diamond has been cut and polished from its raw form. Cut determines how much light the diamond reflects — its brilliance, fire, and scintillation.",
    tip:    "Always choose Excellent or Very Good cut. This has the most impact on beauty.",
    color:  "var(--color-blush)",
  },
  {
    letter: "C",
    name:   "Color",
    grades: ["D","E","F","G","H","I","J","K"],
    detail: "Diamond color is graded from D (completely colorless) to Z (light yellow). The less color a diamond has, the rarer and more valuable it is. Diamonds graded D–F are considered colorless.",
    tip: "H–I color grades offer excellent value, appearing colorless to the naked eye while maximizing your budget for a higher cut grade.",
    color:  "#9D9590",
  },
  {
    letter: "C",
    name:   "Clarity",
    grades: ["FL","IF","VVS1","VVS2","VS1","VS2","SI1","SI2"],
    detail: "Clarity measures the presence of internal inclusions and surface blemishes. The cleaner the diamond, the higher its clarity grade. Most inclusions are invisible to the naked eye.",
    tip:    "VS1 and VS2 diamonds offer excellent value — the inclusions are invisible without a loupe.",
    color:  "#A88E6A",
  },
  {
    letter: "C",
    name:   "Carat",
    grades: ["0.5 ct","1.0 ct","1.5 ct","2.0 ct","3.0 ct+"],
    detail: "Carat is the measure of a diamond's weight, not size. One carat equals 0.2 grams. Two diamonds of the same carat weight can differ significantly in size depending on their cut proportions.",
    tip:    "Consider 'magic sizes' — 0.90 ct looks nearly identical to 1.0 ct but costs significantly less.",
    color:  "var(--color-obsidian)",
  },
];

import { withMinDelay } from "@/lib/fetchCms";

export default async function FourCsPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Section */}
      <div className="page-hero mb-16">
        <div className="container-luxury">
          <Link href="/education" className="text-[0.65rem] tracking-widest uppercase text-[var(--color-blush)] hover:underline mb-6 inline-block md:text-left text-center w-full md:w-auto">
            ← Education Center
          </Link>
          <h1 className="tracking-tight">The 4Cs Explained</h1>
          <p className="hero-description">
            The four Cs — Cut, Color, Clarity, and Carat — form the universal language of diamonds and determine a stone&apos;s quality, rarity, and price.
          </p>
        </div>
      </div>

      <div className="container-luxury py-20 flex flex-col gap-16">
        {fourCs.map((c, idx) => (
          <div key={c.name} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
            {/* Visual */}
            <div
              className="rounded-sm p-12 flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${c.color}15 0%, ${c.color}05 100%)`, border: `1px solid ${c.color}30` }}
            >
              <div className="text-center">
                <div className="font-serif text-[8rem] font-light leading-none" style={{ color: c.color, opacity: 0.2 }}>{c.letter}</div>
                <div className="font-serif text-4xl font-light -mt-8" style={{ color: c.color }}>{c.name}</div>
                <div className="flex flex-wrap gap-2 mt-6 justify-center">
                  {c.grades.map((g) => (
                    <span
                      key={g}
                      className="text-[0.65rem] px-2 py-1 rounded-sm font-medium"
                      style={{ background: `${c.color}15`, color: c.color, border: `1px solid ${c.color}30` }}
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Text */}
            <div>
            <p className="section-eyebrow mb-2 text-center lg:text-left" style={{ color: c.color }}>The First C</p>
            <h2 className="section-title mb-5 text-center lg:text-left">{c.name}</h2>
            <p className="section-subtitle mb-6 text-center lg:text-left">{c.detail}</p>
              <div className="p-5 rounded-sm border-l-4" style={{ background: `${c.color}08`, borderColor: c.color }}>
                <p className="text-[0.65rem] font-semibold tracking-widest uppercase mb-1" style={{ color: c.color }}>Expert Tip</p>
                <p className="text-sm text-[var(--color-obsidian-600)] leading-relaxed">{c.tip}</p>
              </div>
            </div>
          </div>
        ))}

        <div className="text-center">
          <Link href="/diamonds" className="btn-luxury btn-primary">
            Apply Your Knowledge — Shop Diamonds
          </Link>
        </div>
      </div>
    </div>
  );
}
