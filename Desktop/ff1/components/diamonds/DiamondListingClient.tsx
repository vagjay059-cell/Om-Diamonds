"use client";
import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import SearchFilters from "@/components/diamonds/SearchFilters";
import SortingBar    from "@/components/diamonds/SortingBar";
import DiamondCard   from "@/components/diamonds/DiamondCard";
import LuxuryLoader from "@/components/layout/LuxuryLoader";
import CompareBar    from "@/components/diamonds/CompareBar";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import type { Diamond, DiamondFilters, DiamondShape, DiamondTag } from "@/types/diamond";

interface Props {
  initialFilters?: DiamondFilters;
  title: string;
  description?: string;
  bannerImage?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

// ---------- API fetch helper ----------
async function fetchDiamonds(filters: DiamondFilters): Promise<{ 
  diamonds: Diamond[]; 
  total: number;
  ranges?: { price: { min: number; max: number }; carat: { min: number; max: number } };
}> {
  const params = new URLSearchParams();
  if (filters.type?.length)       params.set("type", filters.type.join(","));
  if (filters.category?.length)   params.set("category", filters.category.join(","));
  if (filters.tags?.length)       params.set("tags", filters.tags.join(","));
  if (filters.shapes?.length)    params.set("shapes", filters.shapes.join(","));
  if (filters.cut?.length)       params.set("cut", filters.cut.join(","));
  if (filters.color?.length)     params.set("color", filters.color.join(","));
  if (filters.clarity?.length)   params.set("clarity", filters.clarity.join(","));
  if (filters.lab?.length)       params.set("lab", filters.lab.join(","));
  if (filters.price_min != null) params.set("price_min", String(filters.price_min));
  if (filters.price_max != null) params.set("price_max", String(filters.price_max));
  if (filters.carat_min != null) params.set("carat_min", String(filters.carat_min));
  if (filters.carat_max != null) params.set("carat_max", String(filters.carat_max));
  if (filters.sort)              params.set("sort", filters.sort);

  try {
    const res = await fetch(`/api/admin/diamonds?${params.toString()}`);
    if (!res.ok) return { diamonds: [], total: 0, ranges: undefined } as any;
    const data = await res.json();
    
    if (Array.isArray(data)) {
      return { diamonds: data, total: data.length, ranges: undefined };
    }
    
    return {
      diamonds: data.diamonds || [],
      total: data.total || 0,
      ranges: data.ranges
    };
  } catch {
    return { diamonds: [], total: 0, ranges: undefined } as any;
  }
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="text-center py-24">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-platinum)] flex items-center justify-center">
        <svg viewBox="0 0 40 40" className="w-8 h-8 text-[var(--color-platinum-600)]" fill="none" stroke="currentColor">
          <circle cx="20" cy="20" r="14" strokeWidth="1.5" />
          <line x1="8" y1="32" x2="32" y2="8" strokeWidth="1.5" />
        </svg>
      </div>
      <h3 className="font-serif text-2xl font-light text-[var(--color-obsidian)] mb-3">No diamonds found</h3>
      <p className="text-sm text-[var(--color-platinum-600)] mb-6">Try adjusting your filters to see more results.</p>
      <button onClick={onClear} className="btn-luxury btn-outline">Clear All Filters</button>
    </div>
  );
}

function DiamondTable({ diamonds }: { diamonds: Diamond[] }) {
  const router = useRouter();
  const cols = ["Shape","Carat","Cut","Color","Clarity","Lab","Price"];
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b-2 border-[var(--color-platinum)] text-left">
            {cols.map((c) => (
              <th key={c} className="py-3 px-3 text-[0.6rem] font-semibold tracking-widest uppercase text-[var(--color-platinum-600)]">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {diamonds.map((d, i) => (
            <motion.tr
              key={d.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.02 }}
              className="border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-100)] transition-colors cursor-pointer text-left"
              onClick={() => router.push(d.canonical_url || `/diamonds/${d.id}`)}
            >
              <td className="py-3 px-3 capitalize font-medium">{d.shape}</td>
              <td className="py-3 px-3">{d.carat.toFixed(2)}</td>
              <td className="py-3 px-3">{d.cut}</td>
              <td className="py-3 px-3">{d.color}</td>
              <td className="py-3 px-3">{d.clarity}</td>
              <td className="py-3 px-3">{d.lab}</td>
              <td className="py-3 px-3 price-tag text-base font-bold">
                ${d.price.toLocaleString()}
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DiamondListingClient({ initialFilters = {}, title, description, bannerImage, breadcrumbs }: Props) {
  const searchParams = useSearchParams();

  const [filters,       setFilters]       = useState<DiamondFilters>({ sort: "newest", ...initialFilters });
  const [viewMode,      setViewMode]      = useState<"grid" | "table">("grid");
  const [mobileFilters, setMobileFilters] = useState(false);
  const [diamonds,      setDiamonds]      = useState<Diamond[]>([]);
  const [total,         setTotal]         = useState(0);
  const [loading,       setLoading]       = useState(true);
  const [availableShapes, setAvailableShapes] = useState<any[]>([]);
  const [ranges,        setRanges]        = useState<any>(undefined);


  useEffect(() => {
    fetch("/api/admin/diamonds/shapes")
      .then(res => res.json())
      .then(data => setAvailableShapes(data))
      .catch(err => console.error("Error fetching shapes", err));
  }, []);

  // Sync URL params (sort) to internal filters state
  useEffect(() => {
    const urlSort = searchParams.get("sort");
    if (urlSort && urlSort !== filters.sort) {
      setFilters(prev => ({ ...prev, sort: urlSort as any }));
    }
  }, [searchParams, filters.sort]);

  const loadDiamonds = useCallback(async (f: DiamondFilters) => {
    setLoading(true);
    
    // Fetch result and enforce minimum 2.5s delay for luxury brand feel
    const [result] = await Promise.all([
      fetchDiamonds(f),
      new Promise(resolve => setTimeout(resolve, 2500))
    ]);

    let results = [...result.diamonds];
    switch (f.sort) {
      case "price_desc": results.sort((a, b) => b.price  - a.price);  break;
      case "carat_desc": results.sort((a, b) => b.carat  - a.carat);  break;
      case "newest":     results.sort((a, b) => (b.created_at || "").localeCompare(a.created_at || "")); break;
      case "value":      results.sort((a, b) => (a.price / a.carat) - (b.price / b.carat)); break;
      case "random":     results.sort(() => Math.random() - 0.5); break;
      default:           results.sort((a, b) => a.price - b.price);
    }

    setDiamonds(results);
    setTotal(results.length);
    if (result.ranges) {
      setRanges(result.ranges);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadDiamonds(filters);
  }, [filters, loadDiamonds]);

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Banner / Hero Section */}
      <div className={`page-hero relative overflow-hidden ${bannerImage ? 'h-[40vh]' : ''}`}>
          {bannerImage && (
              <img src={bannerImage} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
          )}
          <div className="container-luxury relative z-10">
              {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-6 opacity-80 justify-center md:justify-start" />}
              <h1 className="tracking-tight">{title}</h1>
              {description && <p className="hero-description mt-4">{description}</p>}
          </div>
      </div>

      <div className="container-luxury py-12">
        <div className="flex gap-10">
          {/* Desktop filter sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <SearchFilters 
              filters={filters} 
              onChange={setFilters} 
              availableShapes={availableShapes}
              ranges={ranges}
            />
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <SortingBar
              total={total}
              filters={filters}
              onSortChange={(sort) => setFilters((f) => ({ ...f, sort: sort as DiamondFilters["sort"] }))}
              viewMode={viewMode}
              onViewChange={setViewMode}
              onOpenFilters={() => setMobileFilters(true)}
            />

            {/* Results */}
            {loading ? (
              <LuxuryLoader text="Searching Collection..." />
            ) : diamonds.length === 0 ? (
              <EmptyState onClear={() => setFilters(initialFilters)} />
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5 mt-6">
                {diamonds.map((d, i) => (
                  <DiamondCard key={d.id} diamond={d} index={i} />
                ))}
              </div>
            ) : (
              <DiamondTable diamonds={diamonds} />
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setMobileFilters(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-0 left-0 bottom-0 w-80 max-w-[90vw] bg-white z-50 overflow-y-auto"
            >
              <SearchFilters
                filters={filters}
                onChange={setFilters}
                onClose={() => setMobileFilters(false)}
                availableShapes={availableShapes}
                ranges={ranges}
                mobile
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CompareBar />
    </div>
  );
}
