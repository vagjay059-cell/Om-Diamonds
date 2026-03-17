"use client";
import { SlidersHorizontal, LayoutGrid, List, ArrowUpDown } from "lucide-react";
import type { DiamondFilters } from "@/types/diamond";
import { formatNumber } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "price_asc",   label: "Price: Low to High" },
  { value: "price_desc",  label: "Price: High to Low" },
  { value: "carat_desc",  label: "Carat: Largest First" },
  { value: "newest",      label: "Newest First" },
  { value: "random",      label: "Random Discovery" },
  { value: "value",       label: "Best Value" },
];

interface SortingBarProps {
  total:       number;
  filters:     DiamondFilters;
  onSortChange:(sort: string) => void;
  viewMode:    "grid" | "table";
  onViewChange:(mode: "grid" | "table") => void;
  onOpenFilters?:() => void;
}

export default function SortingBar({
  total, filters, onSortChange, viewMode, onViewChange, onOpenFilters,
}: SortingBarProps) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-[var(--color-platinum)] gap-4">
      {/* Left: filter toggle (mobile) + count */}
      <div className="flex items-center gap-4">
        {onOpenFilters && (
          <button
            onClick={onOpenFilters}
            className="lg:hidden flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[var(--color-obsidian)] border border-[var(--color-platinum)] px-3 py-2 rounded-sm hover:border-[var(--color-blush)] transition-colors"
          >
            <SlidersHorizontal size={13} /> Filters
          </button>
        )}
        <p className="text-sm text-[var(--color-obsidian-600)]">
          <span className="font-serif text-2xl font-light text-[var(--color-obsidian)]">{formatNumber(total)}</span>
          {" "}<span className="text-xs tracking-wide">diamonds found</span>
        </p>
      </div>

      {/* Right: sort + view */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <ArrowUpDown size={13} className="text-[var(--color-platinum-600)]" />
          <select
            value={filters.sort ?? "price_asc"}
            onChange={(e) => onSortChange(e.target.value)}
            className="text-xs border border-[var(--color-platinum)] rounded-sm px-2 py-1.5 bg-white text-[var(--color-obsidian)] focus:outline-none focus:border-[var(--color-blush)] cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {/* View toggle */}
        <div className="hidden sm:flex border border-[var(--color-platinum)] rounded-sm overflow-hidden">
          <button
            onClick={() => onViewChange("grid")}
            className={`p-2 transition-colors ${viewMode === "grid" ? "bg-[var(--color-obsidian)] text-white" : "text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"}`}
            aria-label="Grid view"
          >
            <LayoutGrid size={14} />
          </button>
          <button
            onClick={() => onViewChange("table")}
            className={`p-2 transition-colors ${viewMode === "table" ? "bg-[var(--color-obsidian)] text-white" : "text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"}`}
            aria-label="Table view"
          >
            <List size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
