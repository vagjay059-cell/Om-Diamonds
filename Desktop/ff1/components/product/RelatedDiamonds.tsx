import Link from "next/link";
import DiamondCard from "@/components/diamonds/DiamondCard";
import { diamondService } from "@/lib/diamondService";
import type { Diamond } from "@/types/diamond";

interface RelatedDiamondsProps {
  currentDiamond: Diamond;
}

export default async function RelatedDiamonds({ currentDiamond }: RelatedDiamondsProps) {
  // Fetch a list of diamonds to see if anything matches. In a real scenario, use more advanced filtering
  const allDiamonds = await diamondService.getDiamonds({
    shapes: [currentDiamond.shape],
  });

  const filtered = allDiamonds
    .filter((d) => d.id !== currentDiamond.id && Math.abs(d.price - currentDiamond.price) < currentDiamond.price * 0.4);

  let related = filtered.slice(0, 4);

  // Fallback: If we don't have 4 related items, fetch more diamonds to fill the slots
  if (related.length < 4) {
    const fallbackDiamonds = await diamondService.getDiamonds({}); // Fetch default set
    const additional = fallbackDiamonds.filter(d => 
      d.id !== currentDiamond.id && 
      !related.find(r => r.id === d.id)
    );
    related = [...related, ...additional].slice(0, 4);
  }

  return (
    <div className="mt-12 py-10 border-t border-[var(--color-platinum)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-10 gap-6">
        <div>
          <p className="text-[0.6rem] font-bold tracking-[0.3em] uppercase text-[var(--color-blush)] mb-3">
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[var(--color-obsidian)] leading-tight">
            You May Also Like
          </h2>
        </div>
        
        {/* Desktop View All Button */}
        <Link 
          href={`/diamonds?sort=random`} 
          className="hidden md:inline-flex items-center justify-center px-10 py-3.5 bg-transparent border border-[var(--color-obsidian)] text-[var(--color-obsidian)] text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--color-obsidian)] hover:text-white transition-all duration-300 group rounded-sm"
        >
          Explore More
          <svg className="w-3.5 h-3.5 ml-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>

      {/* Grid for desktop, Slider for mobile */}
      <div className="relative -mx-4 px-4 md:mx-0 md:px-0">
        <div className="flex overflow-x-auto md:grid md:grid-cols-4 gap-4 md:gap-10 pb-8 md:pb-0 scrollbar-hide snap-x snap-mandatory">
          {related.map((diamond, i) => (
            <div key={diamond.id} className="w-[calc(50%-10px)] md:w-auto snap-start flex-shrink-0">
              <DiamondCard diamond={diamond} index={i} />
            </div>
          ))}
          {/* Edge padding for mobile scroll */}
          <div className="min-w-[4px] md:hidden flex-shrink-0" />
        </div>
      </div>

      {/* Mobile View All Button (Moved below) */}
      <div className="mt-8 md:hidden flex justify-center">
        <Link 
          href={`/diamonds?sort=random`} 
          className="inline-flex items-center justify-center px-10 py-4 bg-[var(--color-obsidian)] text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-[var(--color-blush)] transition-all duration-300 rounded-sm w-full max-w-xs"
        >
          Explore More
          <svg className="w-4 h-4 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
