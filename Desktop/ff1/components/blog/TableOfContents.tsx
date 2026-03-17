"use client";

import { useEffect, useState } from "react";
import { ChevronDown, List } from "lucide-react";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  content: string;
}

export default function TableOfContents({ content }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Extract headings from HTML string
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, "text/html");
    const headingElements = doc.querySelectorAll("h2, h3");
    
    const items: TOCItem[] = Array.from(headingElements).map((el, index) => {
      const text = el.textContent || "";
      const id = el.id || text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-");
      return { id, text, level: parseInt(el.tagName.replace("H", "")) };
    });

    setHeadings(items);
  }, [content]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -70% 0px" }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -120; // Sticky header offset
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setIsOpen(false);
    }
  };

  if (headings.length === 0) return null;

  return (
    <div className="relative">
      {/* Mobile Toggle */}
      <div className="lg:hidden mb-8">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between p-4 bg-[var(--color-ivory)] border border-[var(--color-platinum)] rounded-sm text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-obsidian)]"
        >
          <span className="flex items-center gap-2"><List size={16} className="text-[var(--color-blush)]" /> Table of Contents</span>
          <ChevronDown size={16} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isOpen && (
          <div className="mt-2 p-4 bg-white border border-[var(--color-platinum)] rounded-sm space-y-3 animate-in fade-in slide-in-from-top-2">
            {headings.map((h) => (
              <button
                key={h.id}
                onClick={() => scrollTo(h.id)}
                className={`block text-left text-sm transition-colors ${
                  activeId === h.id ? "text-[var(--color-blush)] font-bold" : "text-[var(--color-obsidian-600)] hover:text-[var(--color-obsidian)]"
                } ${h.level === 3 ? "pl-4" : ""}`}
              >
                {h.text}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block sticky top-32">
        <div className="mb-6">
          <span className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-[var(--color-obsidian-400)] block mb-4">Contents</span>
          <div className="space-y-4 border-l border-[var(--color-platinum)]">
            {headings.map((h) => (
              <button
                key={h.id}
                onClick={() => scrollTo(h.id)}
                className={`block text-left text-xs transition-all duration-300 relative pl-6 py-1 group ${
                  activeId === h.id 
                    ? "text-[var(--color-blush)] font-bold translate-x-1" 
                    : "text-[var(--color-obsidian-400)] hover:text-[var(--color-obsidian)]"
                } ${h.level === 3 ? "ml-4 text-[0.7rem]" : ""}`}
              >
                <span className={`absolute left-[-1px] top-0 bottom-0 w-[2px] bg-[var(--color-blush)] transition-transform duration-300 ${activeId === h.id ? "scale-y-100" : "scale-y-0"}`} />
                {h.text}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-ivory)]">
           <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[var(--color-obsidian-400)] mb-4 italic">Editorial Policy</p>
           <p className="text-[0.65rem] text-[var(--color-platinum-600)] leading-loose">
             Every article is curated by our diamond experts to ensure historical accuracy and technical precision.
           </p>
        </div>
      </div>
    </div>
  );
}
