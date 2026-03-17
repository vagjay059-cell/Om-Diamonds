import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function DiamondEducation() {
  return (
    <div className="mt-12 py-10 border-t border-[var(--color-platinum)]">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen size={20} className="text-[var(--color-blush)]" />
        <h2 className="font-serif text-2xl font-light text-[var(--color-obsidian)]">Diamond Education</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/education/4cs" className="group block p-6 bg-[var(--color-ivory-50)] border border-[var(--color-platinum)] rounded-sm hover:border-[var(--color-blush)] transition-colors">
          <p className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-[var(--color-blush)] mb-2">Clarity</p>
          <h3 className="font-serif text-lg text-[var(--color-obsidian)] mb-2 group-hover:text-[var(--color-blush)] transition-colors">What Does VS1 Clarity Mean?</h3>
          <p className="text-sm text-[var(--color-platinum-600)]">Understand diamond clarity grades and how they impact visual appearance.</p>
        </Link>
        
        <Link href="/education/fluorescence" className="group block p-6 bg-[var(--color-ivory-50)] border border-[var(--color-platinum)] rounded-sm hover:border-[var(--color-blush)] transition-colors">
          <p className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-[var(--color-blush)] mb-2">Fluorescence</p>
          <h3 className="font-serif text-lg text-[var(--color-obsidian)] mb-2 group-hover:text-[var(--color-blush)] transition-colors">Understanding Diamond Fluorescence</h3>
          <p className="text-sm text-[var(--color-platinum-600)]">Learn how UV light affects a diamond's color and value.</p>
        </Link>
        
        <Link href="/education/carat" className="group block p-6 bg-[var(--color-ivory-50)] border border-[var(--color-platinum)] rounded-sm hover:border-[var(--color-blush)] transition-colors">
          <p className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-[var(--color-blush)] mb-2">Carat</p>
          <h3 className="font-serif text-lg text-[var(--color-obsidian)] mb-2 group-hover:text-[var(--color-blush)] transition-colors">How Carat Weight Affects Price</h3>
          <p className="text-sm text-[var(--color-platinum-600)]">Discover the relationship between diamond size and market pricing.</p>
        </Link>
      </div>
    </div>
  );
}
