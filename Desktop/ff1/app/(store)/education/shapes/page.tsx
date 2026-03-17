import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Diamond Shapes Guide — All 9 Shapes Explained | OM Diamonds",
  description: "Explore all major diamond shapes — Round, Oval, Emerald, Cushion, Princess, Pear, Radiant, Asscher, and Marquise. Understand the unique character of each cut.",
};

const SHAPES = [
  {
    name: "Round Brilliant",
    emoji: "⬤",
    desc: "The most popular diamond shape in the world. Designed with 58 facets to maximize brilliance and light return. Timeless, versatile, and universally flattering.",
    bestFor: "Those who want maximum sparkle and a classic look.",
    popularity: 95,
    symbol: "●",
  },
  {
    name: "Oval",
    emoji: "⬭",
    desc: "An elongated variation of the round brilliant. Oval diamonds appear larger per carat than rounds, and their elongated form creates a slimming visual effect on the finger.",
    bestFor: "Those who want brilliance with a modern twist and a lengthening effect.",
    popularity: 72,
    symbol: "⬭",
  },
  {
    name: "Emerald",
    emoji: "⬜",
    desc: "A step-cut rectangle with cropped corners. Known for its dramatic hall-of-mirrors effect rather than sparkle. Requires higher clarity as inclusions are more visible.",
    bestFor: "Those with refined, Art Deco aesthetic sensibilities.",
    popularity: 55,
    symbol: "▬",
  },
  {
    name: "Cushion",
    emoji: "🔲",
    desc: "Combines a square or rectangular shape with rounded corners. Cushions have larger facets that display color more distinctly and possess a romantic, antique feel.",
    bestFor: "Those who love a soft, romantic look with classic roots.",
    popularity: 68,
    symbol: "⬛",
  },
  {
    name: "Princess",
    emoji: "◼",
    desc: "A square shape with pointed corners and exceptional brilliance — second only to round. Modern and architectural, a popular choice for high-end diamond collections.",
    bestFor: "Those who want a modern, geometric look with maximum sparkle.",
    popularity: 60,
    symbol: "■",
  },
  {
    name: "Pear",
    emoji: "🫧",
    desc: "A teardrop silhouette combining round and marquise shapes. Highly slimming on the finger when worn with the point facing toward the nail.",
    bestFor: "Those who want something distinctive and feminine.",
    popularity: 45,
    symbol: "▼",
  },
  {
    name: "Radiant",
    emoji: "🔷",
    desc: "The first rectangular cut to have a complete brilliant-cut facet pattern on both crown and pavilion. Combines the elegance of the emerald with the brilliance of a round.",
    bestFor: "Those who want sparkle plus clean, geometric lines.",
    popularity: 40,
    symbol: "◆",
  },
  {
    name: "Asscher",
    emoji: "🔲",
    desc: "A square step-cut with a distinctive 'windmill' pattern visible through the table. Highly geometric and Art Deco in character. Requires VVS+ clarity for optimal appearance.",
    bestFor: "Those with a love of vintage, Art Deco aesthetics.",
    popularity: 28,
    symbol: "❖",
  },
  {
    name: "Marquise",
    emoji: "🏉",
    desc: "A boat-shaped cut with pointed ends. Similar to oval, it elongates the finger and maximizes apparent size per carat. Has the largest surface area of any diamond shape.",
    bestFor: "Those who want an unusual, eye-catching look with a dramatic flair.",
    popularity: 22,
    symbol: "⬦",
  },
];

import { withMinDelay } from "@/lib/fetchCms";

export default async function ShapesPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero */}
      <div className="page-hero">
        <div className="container-luxury">
          <nav className="flex items-center justify-center lg:justify-start gap-2 text-[0.6rem] tracking-widest uppercase text-[var(--color-platinum-600)] mb-6">
            <Link href="/education" className="hover:text-[var(--color-blush)] transition-colors">Education</Link>
            <span>/</span>
            <span className="text-[var(--color-blush)]">Diamond Shapes</span>
          </nav>
          <p className="section-eyebrow">Diamond Education</p>
          <h1 className="tracking-tight">Diamond Shapes Guide</h1>
          <p className="hero-description">
            From classic round brilliants to dramatic marquise — discover the unique personality of every diamond shape and find the one that speaks to you.
          </p>
        </div>
      </div>

      {/* Shapes Grid */}
      <div className="container-luxury pb-20 pt-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {SHAPES.map((shape) => (
            <div
              key={shape.name}
              className="group bg-white border border-[var(--color-platinum)] rounded-sm p-4 md:p-7 hover:border-[var(--color-blush)] hover:shadow-luxury transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Shape icon */}
                <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 md:mb-5 bg-gradient-to-br from-[var(--color-platinum)] to-[var(--color-ivory-50)] rounded-sm flex items-center justify-center">
                  <span className="text-2xl md:text-3xl" style={{ color: "var(--color-blush)", opacity: 0.7 }}>{shape.symbol}</span>
                </div>
  
                <h2 className="font-serif text-lg md:text-xl font-light text-[var(--color-obsidian)] text-center mb-2 md:mb-3 group-hover:text-[var(--color-blush)] transition-colors">
                  {shape.name}
                </h2>
  
                <p className="text-[0.65rem] md:text-sm text-[var(--color-platinum-600)] leading-relaxed text-center mb-4 line-clamp-2 md:line-clamp-none">
                  {shape.desc}
                </p>
              </div>

              {/* Popularity bar */}
              <div className="mb-4">
                <div className="flex justify-between text-[0.6rem] tracking-widest uppercase text-[var(--color-platinum-600)] mb-1.5">
                  <span>Popularity</span>
                  <span>{shape.popularity}%</span>
                </div>
                <div className="h-1 bg-[var(--color-platinum)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-blush)] rounded-full transition-all duration-700"
                    style={{ width: `${shape.popularity}%` }}
                  />
                </div>
              </div>

              <div className="border-t border-[var(--color-platinum)] pt-4">
                <p className="text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-blush)] mb-1">Best For</p>
                <p className="text-xs text-[var(--color-obsidian-600)]">{shape.bestFor}</p>
              </div>

              <Link
                href={`/diamonds?shape=${shape.name.split(" ")[0].toLowerCase()}`}
                className="mt-4 flex items-center justify-center text-[0.65rem] tracking-widest uppercase text-[var(--color-blush)] hover:underline"
              >
                Browse {shape.name} Diamonds →
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[var(--color-obsidian)] py-16">
        <div className="container-luxury text-center">
          <h2 className="font-serif text-4xl font-light text-[var(--color-ivory)] mb-4">Ready to Find Your Shape?</h2>
          <p className="text-[var(--color-platinum-600)] mb-8 max-w-md mx-auto">
            Use our diamond search to filter by shape and discover your ideal stone.
          </p>
          <Link href="/diamonds" className="btn-luxury btn-primary">Browse All Shapes</Link>
        </div>
      </div>
    </div>
  );
}
