"use client";
import { Fragment, useEffect, useState } from "react";
import { X, Share2, Scale, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useComparisonStore } from "@/lib/store/store";
import { formatPrice } from "@/lib/utils";
import type { Diamond } from "@/types/diamond";

// Re-use the mock from search page in production swap for DB lookup
function getMockDiamond(id: string): Diamond | null {
  const shapes = ["round","oval","emerald","cushion","princess","pear","radiant","asscher","marquise"] as const;
  const idx    = parseInt(id.replace("mock-","")) - 1;
  
  // Custom case for user request
  if (id === "user-request-1") {
    return {
      id: "user-request-1",
      sku: "RD-001",
      type: "natural",
      category: ["white"],
      shape: "round",
      carat: 1.00,
      cut: "Excellent",
      color: "E",
      clarity: "VS1",
      polish: "Excellent",
      symmetry: "Excellent",
      fluorescence: "None",
      table_pct: 57,
      depth_pct: 61,
      ratio: 1.0,
      measurements: "6.50 × 6.50 × 4.00 mm",
      culet: "None",
      lab: "GIA",
      certificate_number: "GIA-123",
      price: 8500,
      is_featured: true,
      is_available: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }

  if (isNaN(idx) || idx < 0) return null;
  return {
    id, sku: `D${1000 + idx}`,
    type: (["natural", "lab-grown"] as const)[idx % 2],
    category: [ (["white", "fancy"] as const)[idx % 2] ],
    shape: shapes[idx % 9], carat: +(0.5 + idx * 0.17).toFixed(2),
    cut: (["Excellent","Very Good","Good"] as const)[idx % 3],
    color: (["D","E","F","G","H","I","J"] as const)[idx % 7],
    clarity: (["FL","IF","VVS1","VVS2","VS1","VS2","SI1","SI2"] as const)[idx % 8],
    polish: "Excellent", symmetry: "Excellent", fluorescence: "None",
    table_pct: 57 + (idx % 5), depth_pct: 61 + (idx % 4),
    ratio: 1.0, measurements: `${(6 + idx * 0.1).toFixed(2)} × ${(6 + idx * 0.1).toFixed(2)} × ${(3.7 + idx * 0.05).toFixed(2)} mm`,
    lab: (["GIA","IGI"] as const)[idx % 2], certificate_number: `GIA${100000 + idx}`,
    culet: "None", price: 1800 + idx * 650,
    is_featured: idx < 4, is_available: true,
    created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
  };
}
const SPEC_GROUPS = [
  {
    label: "Diamond Identity",
    specs: [
      { key: "shape",   label: "Shape" },
      { key: "carat",   label: "Carat Weight",   fmt: (v: number) => `${v.toFixed(2)} ct` },
      { key: "lab",     label: "Certification" },
      { key: "sku",     label: "Stock Number" },
    ],
  },
  {
    label: "The 4Cs",
    specs: [
      { key: "cut",     label: "Cut Grade" },
      { key: "color",   label: "Color Grade" },
      { key: "clarity", label: "Clarity Grade" },
    ],
  },
  {
    label: "Finish & Fluorescence",
    specs: [
      { key: "polish",       label: "Polish" },
      { key: "symmetry",     label: "Symmetry" },
      { key: "fluorescence", label: "Fluorescence" },
    ],
  },
  {
    label: "Proportions",
    specs: [
      { key: "table_pct",    label: "Table %",        fmt: (v: number) => `${v}%` },
      { key: "depth_pct",    label: "Depth %",        fmt: (v: number) => `${v}%` },
      { key: "measurements", label: "Measurements" },
      { key: "culet",        label: "Culet" },
    ],
  },
];

export default function CompareModal() {
  const { ids, isOpen, onClose } = useComparisonStore();
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  useEffect(() => {
    const fetchDiamonds = async () => {
      if (!isOpen || ids.length === 0) {
        setDiamonds([]);
        return;
      }

      setLoading(true);
      try {
        const results = await Promise.all(
          ids.map(async (id) => {
            const res = await fetch(`/api/admin/diamonds/${id}`);
            if (res.ok) return res.json();
            return null;
          })
        );
        setDiamonds(results.filter(Boolean) as Diamond[]);
      } catch (error) {
        console.error("Failed to fetch diamonds for comparison:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDiamonds();
  }, [isOpen, ids]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "unset";
      document.body.style.overflow = "unset";
    }
    return () => {
      document.documentElement.style.overflow = "unset";
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  function shareUrl() {
    const url = new URL(window.location.origin + "/compare");
    url.searchParams.set("ids", ids.join(","));
    navigator.clipboard.writeText(url.toString());
    alert("Comparison URL copied to clipboard!");
  }

  function getVal(d: Diamond, key: string, fmt?: (v: number) => string) {
    const v = (d as unknown as Record<string, unknown>)[key];
    if (v == null) return "—";
    if (fmt && typeof v === "number") return fmt(v);
    return String(v);
  }

  function isDiff(key: string) {
    if (diamonds.length < 2) return false;
    const vals = diamonds.map((d) => getVal(d, key));
    return new Set(vals).size > 1;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 md:inset-10 bg-[var(--color-ivory)] z-[101] shadow-luxury-lg rounded-sm overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-white border-b border-[var(--color-platinum)] p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--color-blush)]/10 flex items-center justify-center text-[var(--color-blush)]">
                  <Scale size={20} />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-light text-[var(--color-obsidian)]">Compare Diamonds</h2>
                  <p className="text-[0.6rem] tracking-widest uppercase text-[var(--color-platinum-600)] font-medium">Selected: {ids.length} of 4</p>
                </div>
              </div>

              <div className="flex items-center gap-1 sm:gap-4 relative z-50">
                <label className="flex items-center justify-center gap-2 cursor-pointer text-sm group h-10 px-3 hover:bg-[var(--color-platinum)]/10 rounded-sm transition-colors relative z-50 select-none">
                  <input
                    type="checkbox"
                    checked={showDiff}
                    onChange={(e) => setShowDiff(e.target.checked)}
                    className="w-4 h-4 accent-[var(--color-blush)] cursor-pointer m-0"
                  />
                  <span className="text-[var(--color-obsidian-600)] group-hover:text-[var(--color-obsidian)] transition-colors hidden sm:inline select-none">Show differences only</span>
                </label>
                <div className="h-6 w-px bg-[var(--color-platinum)] hidden sm:block mx-2" />
                <button onClick={shareUrl} className="w-10 h-10 flex items-center justify-center text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] hover:bg-[var(--color-platinum)]/10 rounded-full transition-colors cursor-pointer relative z-50" title="Share comparison">
                  <Share2 size={18} />
                </button>
                <button onClick={onClose} className="w-10 h-10 flex items-center justify-center text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)] hover:bg-[var(--color-platinum)]/10 rounded-full transition-colors cursor-pointer relative z-50">
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-auto p-0">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center py-20">
                   <Loader2 className="animate-spin text-[var(--color-blush)] mb-4" size={32} />
                   <p className="text-[var(--color-platinum-600)]">Retrieving diamond specifications...</p>
                </div>
              ) : diamonds.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                   <p className="text-[var(--color-platinum-600)] mb-4">No diamonds selected to compare.</p>
                </div>
              ) : (
                <div className="min-w-full inline-block align-middle">
                  <table className="w-full border-collapse border-r border-b border-[var(--color-platinum)]">
                    <thead>
                      <tr className="border-b-2 border-[var(--color-platinum)]">
                        <th className="w-56 text-left py-6 px-6 text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)] bg-[var(--color-ivory)] sticky left-0 z-20 border-r border-[var(--color-platinum)] shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                          Specifications
                        </th>
                        {diamonds.map((d) => (
                          <th key={d.id} className="py-8 px-4 text-center min-w-[240px] bg-white border-r border-[var(--color-platinum)]">
                            {/* 1. Image First */}
                            <div className="w-24 h-24 mx-auto bg-[var(--color-ivory-50)] border border-[var(--color-platinum)] rounded-sm flex items-center justify-center mb-5 group hover:border-[var(--color-blush)] transition-colors overflow-hidden">
                              {d.images && d.images[0] ? (
                                <img src={d.images[0].url} alt={d.images[0].alt} className="w-full h-full object-cover" />
                              ) : (
                                <svg viewBox="0 0 60 60" className="w-12 h-12 text-[var(--color-platinum-600)] group-hover:text-[var(--color-blush)] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.2">
                                  <polygon points="30,5 45,20 45,40 30,55 15,40 15,20" strokeLinejoin="round" />
                                </svg>
                              )}
                            </div>

                            <div className="flex flex-col items-center gap-1.5">
                              {/* 2. Title - Big Font */}
                              <h3 className="font-serif text-xl font-medium text-[var(--color-obsidian)] leading-tight">
                                {d.title || d.shape.charAt(0).toUpperCase() + d.shape.slice(1)}
                              </h3>

                              {/* 3. SKU - Small/Medium */}
                              <p className="text-[0.65rem] tracking-widest uppercase text-[var(--color-platinum-600)] font-semibold">
                                {d.sku}
                              </p>

                              {/* 4. Price - Medium */}
                              <p className="price-tag text-base font-semibold text-[var(--color-blush)] mt-1">
                                {formatPrice(d.price)}
                              </p>
                            </div>

                            <div className="mt-6">
                              <button
                                onClick={() => window.location.href = d.canonical_url || `/diamonds/${d.id}`}
                                className="text-[0.6rem] tracking-widest uppercase font-bold border-b border-[var(--color-platinum)] pb-1 hover:text-[var(--color-blush)] hover:border-[var(--color-blush)] transition-colors"
                              >
                                View Details
                              </button>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {SPEC_GROUPS.map((group) => {
                        // Filter visible specs in this group if showDiff is on
                        const filteredSpecs = showDiff 
                          ? group.specs.filter(s => isDiff(s.key))
                          : group.specs;

                        if (filteredSpecs.length === 0) return null;

                        return (
                          <Fragment key={group.label}>
                            {/* Group Header Row */}
                            <tr className="bg-[var(--color-ivory-100)] border-b border-t border-[var(--color-platinum)]">
                              <td 
                                colSpan={diamonds.length + 1} 
                                className="py-3 px-6 text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[var(--color-obsidian-600)] sticky left-0"
                              >
                                {group.label}
                              </td>
                            </tr>
                            {/* Spec Rows */}
                            {filteredSpecs.map((spec) => {
                              const rowDiff = isDiff(spec.key);
                              return (
                                <tr
                                  key={spec.key}
                                  className={`border-b border-[var(--color-platinum)] transition-colors hover:bg-[var(--color-ivory-50)]/50 ${rowDiff ? "bg-[var(--color-blush)]/[0.02]" : "bg-white"}`}
                                >
                                  <td className="py-4 px-6 sticky left-0 z-10 bg-inherit border-r border-[var(--color-platinum)] shadow-[2px_0_5px_rgba(0,0,0,0.01)]">
                                    <div className="flex flex-col gap-0.5">
                                      <span className="text-[0.7rem] font-semibold text-[var(--color-platinum-600)] uppercase tracking-wider">{spec.label}</span>
                                      {rowDiff && <span className="text-[0.55rem] font-bold text-[var(--color-blush)] uppercase tracking-tighter">Variations</span>}
                                    </div>
                                  </td>
                                  {diamonds.map((d) => (
                                    <td key={d.id} className="py-4 px-4 text-center text-sm font-medium text-[var(--color-obsidian)] border-r border-[var(--color-platinum)]">
                                      {getVal(d, spec.key, "fmt" in spec ? (spec as { fmt?: (v: number) => string }).fmt : undefined)}
                                    </td>
                                  ))}
                                </tr>
                              );
                            })}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="bg-white border-t border-[var(--color-platinum)] p-6">
              <div className="flex justify-end gap-4">
                <button
                  onClick={onClose}
                  className="btn-luxury btn-outline px-8 py-2.5"
                >
                  Close
                </button>
                <button
                   onClick={() => window.location.href = `/diamonds`}
                   className="btn-luxury btn-primary px-8 py-2.5"
                >
                  Shop More Diamonds
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
