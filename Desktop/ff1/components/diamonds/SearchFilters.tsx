"use client";
import { useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import { X, ChevronDown, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatPrice } from "@/lib/utils";
import type { DiamondFilters, DiamondTag } from "@/types/diamond";

const CUTS   = ["Excellent","Very Good","Good","Fair"];
const COLORS = ["D","E","F","G","H","I","J","K"];
const CLARITY= ["FL","IF","VVS1","VVS2","VS1","VS2","SI1","SI2","I1","I2"];
const LABS   = ["GIA","IGI","AGS","EGL"];
const FLUOR  = ["None","Faint","Medium","Strong","Very Strong"];

type FilterKey = keyof DiamondFilters;

interface SearchFiltersProps {
  filters:   DiamondFilters;
  onChange:  (f: DiamondFilters) => void;
  onClose?:  () => void;
  availableShapes?: { name: string; slug: string }[];
  ranges?: { 
    price: { min: number; max: number }; 
    carat: { min: number; max: number };
    table?: { min: number; max: number };
    depth?: { min: number; max: number };
  };
  mobile?:   boolean;
}

export default function SearchFilters({ filters, onChange, onClose, availableShapes = [], ranges, mobile }: SearchFiltersProps) {
  const [advancedOpen, setAdvancedOpen] = useState(false);

  function toggleArr(key: FilterKey, val: string) {
    const current = (filters[key] as string[]) ?? [];
    const next     = current.includes(val)
      ? current.filter((v) => v !== val)
      : [...current, val];
    onChange({ ...filters, [key]: next.length ? next : undefined });
  }

  function isSelected(key: FilterKey, val: string) {
    return ((filters[key] as string[]) ?? []).includes(val);
  }

  return (
    <aside 
      className={`${mobile ? "p-5" : "sticky top-32 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 custom-scrollbar"} flex flex-col gap-6`}
      style={!mobile ? { overscrollBehavior: "contain" } : {}}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-[var(--color-blush)]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-obsidian)]">
            Filters
          </span>
        </div>
        {mobile && (
          <button onClick={onClose} className="text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Clear */}
      {Object.keys(filters).length > 0 && (
        <button
          onClick={() => onChange({})}
          className="text-[0.65rem] tracking-widest uppercase text-[var(--color-blush)] hover:underline text-left"
        >
          Clear All Filters
        </button>
      )}

      {/* Shape */}
      <FilterGroup label="Shape">
        <div className="flex flex-wrap gap-2">
          {availableShapes.map((s) => (
            <button
              key={s.slug}
              onClick={() => toggleArr("shapes", s.slug)}
              className={`text-[0.65rem] tracking-wide px-3 py-1.5 border rounded-sm transition-colors ${
                isSelected("shapes", s.slug)
                  ? "border-[var(--color-blush)] bg-[var(--color-blush)] text-white"
                  : "border-[var(--color-platinum)] text-[var(--color-obsidian-600)] hover:border-[var(--color-blush)]"
              }`}
            >
              {s.name}
            </button>
          ))}
          {availableShapes.length === 0 && (
            <p className="text-[10px] text-[var(--color-platinum-400)] italic">Loading shapes...</p>
          )}
        </div>
      </FilterGroup>

      {/* Price Range */}
      <FilterGroup label="Price Range">
        <div className="px-1">
          <Slider.Root
            min={ranges?.price?.min ?? 0} 
            max={ranges?.price?.max ?? 200000} 
            step={100}
            minStepsBetweenThumbs={1}
            value={[filters.price_min ?? ranges?.price?.min ?? 0, filters.price_max ?? ranges?.price?.max ?? 200000]}
            onValueChange={([mn, mx]) => onChange({ ...filters, price_min: mn, price_max: mx })}
            className="relative flex items-center select-none touch-none w-full h-5 mt-2"
          >
            <Slider.Track className="bg-[var(--color-platinum)] relative grow rounded-full h-[3px]">
              <Slider.Range className="absolute bg-[var(--color-blush)] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb 
              className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
              aria-label="Min price" 
            />
            <Slider.Thumb 
              className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
              aria-label="Max price" 
            />
          </Slider.Root>
          <div className="flex justify-between mt-2 text-[0.65rem] text-[var(--color-platinum-600)]">
            <span>{formatPrice(filters.price_min ?? ranges?.price?.min ?? 0)}</span>
            <span>{formatPrice(filters.price_max ?? ranges?.price?.max ?? 200000)}</span>
          </div>
        </div>
      </FilterGroup>

      {/* Carat Weight */}
      <FilterGroup label="Carat Weight">
        <div className="px-1">
          <Slider.Root
            min={ranges?.carat?.min ?? 0} 
            max={ranges?.carat?.max ?? 15} 
            step={0.01}
            minStepsBetweenThumbs={1}
            value={[filters.carat_min ?? ranges?.carat?.min ?? 0, filters.carat_max ?? ranges?.carat?.max ?? 15]}
            onValueChange={([mn, mx]) => onChange({ ...filters, carat_min: mn, carat_max: mx })}
            className="relative flex items-center select-none touch-none w-full h-5 mt-2"
          >
            <Slider.Track className="bg-[var(--color-platinum)] relative grow rounded-full h-[3px]">
              <Slider.Range className="absolute bg-[var(--color-blush)] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb 
              className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
              aria-label="Min carat" 
            />
            <Slider.Thumb 
              className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
              aria-label="Max carat" 
            />
          </Slider.Root>
          <div className="flex justify-between mt-2 text-[0.65rem] text-[var(--color-platinum-600)]">
            <span>{(filters.carat_min ?? ranges?.carat?.min ?? 0).toFixed(2)} ct</span>
            <span>{(filters.carat_max ?? ranges?.carat?.max ?? 15).toFixed(2)} ct</span>
          </div>
        </div>
      </FilterGroup>

      {/* Cut */}
      <FilterGroup label="Cut">
        <div className="flex flex-col gap-1.5">
          {CUTS.map((c) => (
            <CheckRow key={c} label={c} checked={isSelected("cut", c)} onChange={() => toggleArr("cut", c)} />
          ))}
        </div>
      </FilterGroup>

      {/* Color */}
      <FilterGroup label="Color">
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => toggleArr("color", c)}
              className={`w-9 h-9 rounded-full border-2 text-xs font-semibold transition-all ${
                isSelected("color", c)
                  ? "border-[var(--color-blush)] shadow-md scale-110"
                  : "border-[var(--color-platinum)] hover:border-[var(--color-blush)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <p className="text-[0.6rem] text-[var(--color-platinum-600)] mt-2">D = Colorless → M = Light Yellow</p>
      </FilterGroup>

      {/* Clarity */}
      <FilterGroup label="Clarity">
        <div className="flex flex-wrap gap-2">
          {CLARITY.map((c) => (
            <button
              key={c}
              onClick={() => toggleArr("clarity", c)}
              className={`text-[0.65rem] tracking-wide px-2.5 py-1 border rounded-sm transition-colors ${
                isSelected("clarity", c)
                  ? "border-[var(--color-blush)] bg-[var(--color-blush)] text-white"
                  : "border-[var(--color-platinum)] text-[var(--color-obsidian-600)] hover:border-[var(--color-blush)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterGroup>

      {/* Certification */}
      <FilterGroup label="Certification">
        <div className="flex flex-col gap-1.5">
          {LABS.map((l) => (
            <CheckRow key={l} label={l} checked={isSelected("lab", l)} onChange={() => toggleArr("lab", l)} />
          ))}
        </div>
      </FilterGroup>

      {/* Fluorescence */}
      <FilterGroup label="Fluorescence">
        <div className="flex flex-col gap-1.5">
          {FLUOR.map((f) => (
            <CheckRow key={f} label={f} checked={isSelected("fluorescence", f)} onChange={() => toggleArr("fluorescence", f)} />
          ))}
        </div>
      </FilterGroup>

      {/* Advanced */}
      <div>
        <button
          onClick={() => setAdvancedOpen(!advancedOpen)}
          className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors w-full"
        >
          Advanced Filters
          <ChevronDown size={14} className={`ml-auto transition-transform ${advancedOpen ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence>
          {advancedOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-4 flex flex-col gap-5"
            >
              {/* Table % */}
              <FilterGroup label="Table %">
                <div className="px-1">
                  <Slider.Root
                    min={45} 
                    max={75} 
                    step={1}
                    minStepsBetweenThumbs={1}
                    value={[filters.table_min ?? 45, filters.table_max ?? 75]}
                    onValueChange={([mn, mx]) => onChange({ ...filters, table_min: mn, table_max: mx })}
                    className="relative flex items-center select-none touch-none w-full h-5 mt-2"
                  >
                    <Slider.Track className="bg-[var(--color-platinum)] relative grow rounded-full h-[3px]">
                      <Slider.Range className="absolute bg-[var(--color-blush)] rounded-full h-full" />
                    </Slider.Track>
                    <Slider.Thumb 
                      className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
                      aria-label="Min table" 
                    />
                    <Slider.Thumb 
                      className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
                      aria-label="Max table" 
                    />
                  </Slider.Root>
                  <div className="flex justify-between mt-2 text-[0.65rem] text-[var(--color-platinum-600)]">
                    <span>{filters.table_min ?? 45}%</span>
                    <span>{filters.table_max ?? 75}%</span>
                  </div>
                </div>
              </FilterGroup>

              {/* Depth % */}
              <FilterGroup label="Depth %">
                <div className="px-1">
                  <Slider.Root
                    min={50} 
                    max={80} 
                    step={1}
                    minStepsBetweenThumbs={1}
                    value={[filters.depth_min ?? 50, filters.depth_max ?? 80]}
                    onValueChange={([mn, mx]) => onChange({ ...filters, depth_min: mn, depth_max: mx })}
                    className="relative flex items-center select-none touch-none w-full h-5 mt-2"
                  >
                    <Slider.Track className="bg-[var(--color-platinum)] relative grow rounded-full h-[3px]">
                      <Slider.Range className="absolute bg-[var(--color-blush)] rounded-full h-full" />
                    </Slider.Track>
                    <Slider.Thumb 
                      className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
                      aria-label="Min depth" 
                    />
                    <Slider.Thumb 
                      className="block w-4 h-4 bg-white border-2 border-[var(--color-blush)] shadow-sm rounded-full hover:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blush)] cursor-grab active:cursor-grabbing" 
                      aria-label="Max depth" 
                    />
                  </Slider.Root>
                  <div className="flex justify-between mt-2 text-[0.65rem] text-[var(--color-platinum-600)]">
                    <span>{filters.depth_min ?? 50}%</span>
                    <span>{filters.depth_max ?? 80}%</span>
                  </div>
                </div>
              </FilterGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile apply button */}
      {mobile && (
        <button onClick={onClose} className="btn-luxury btn-primary mt-2">
          Apply Filters
        </button>
      )}

    </aside>
  );
}

// Sub-components
function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-[var(--color-platinum)] pb-5">
      <p className="text-[0.65rem] font-semibold tracking-[0.18em] uppercase text-[var(--color-obsidian)] mb-3">{label}</p>
      {children}
    </div>
  );
}

function CheckRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group">
      <div
        onClick={onChange}
        className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-colors ${
          checked ? "bg-[var(--color-blush)] border-[var(--color-blush)]" : "border-[var(--color-platinum-600)] group-hover:border-[var(--color-blush)]"
        }`}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-white" fill="none">
            <polyline points="1,6 4,10 11,2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <span className="text-xs text-[var(--color-obsidian-600)] group-hover:text-[var(--color-obsidian)] transition-colors">{label}</span>
    </label>
  );
}
