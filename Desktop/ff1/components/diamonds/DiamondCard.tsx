"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Heart, Scale, Check } from "lucide-react";
import { motion } from "framer-motion";
import { formatPrice, formatCarat } from "@/lib/utils";
import Price from "@/components/common/Price";
import { useWishlistStore, useComparisonStore } from "@/lib/store/store";
import type { Diamond } from "@/types/diamond";

interface DiamondCardProps {
  diamond: Diamond;
  index?: number;
}

export default function DiamondCard({ diamond, index = 0 }: DiamondCardProps) {
  const { toggle: toggleWishlist, has: inWishlist } = useWishlistStore();
  const { toggle: toggleCompare, has: inCompare }   = useComparisonStore();
  
  const mountedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      setMounted(true);
    }
  }, []);

  const wished   = mounted ? inWishlist(diamond.id) : false;
  const compared = mounted ? inCompare(diamond.id) : false;

  // Handle images from both local CMS (images array) and Supabase (diamond_images joined)
  const firstImage = diamond.images?.[0];
  const localImage = typeof firstImage === "string" ? firstImage : firstImage?.url;
  const supabaseImage = diamond.diamond_images?.find((i) => i.is_primary) ?? diamond.diamond_images?.[0];
  const imageUrl = localImage || (supabaseImage ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/diamond-images/${supabaseImage.storage_path}` : null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="diamond-card group h-full flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gradient-to-br from-[var(--color-platinum)] to-[var(--color-ivory-50)] overflow-hidden">
        <Link href={diamond.canonical_url || `/diamonds/${diamond.id}`} className="relative block w-full h-full">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={(typeof firstImage !== "string" && firstImage?.alt) || `${diamond.shape} diamond ${diamond.sku}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <PlaceholderDiamond />
          )}
        </Link>
        {/* Certification badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[var(--color-obsidian)] text-[0.5rem] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-sm shadow-sm border border-[var(--color-platinum)] z-10">
          {diamond.lab ?? "GIA"}
        </div>

        {/* Actions overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(diamond.id); }}
            className={`w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-sm transition-colors ${wished ? "text-[var(--color-blush)]" : "text-[var(--color-platinum-600)] hover:text-[var(--color-blush)]"}`}
            aria-label="Save to wishlist"
          >
            <Heart size={14} fill={wished ? "currentColor" : "none"} />
          </button>
          <button
            onClick={(e) => { e.preventDefault(); toggleCompare(diamond.id); }}
            className={`w-8 h-8 rounded-full hidden sm:flex items-center justify-center bg-white shadow-sm transition-colors ${compared ? "text-[var(--color-blush)]" : "text-[var(--color-platinum-600)] hover:text-[var(--color-blush)]"}`}
            aria-label="Add to compare"
          >
            <Scale size={14} />
          </button>
        </div>

        {/* Compare checkbox (always visible at bottom) */}
        <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:block">
          <button
            onClick={(e) => { e.preventDefault(); toggleCompare(diamond.id); }}
            className={`flex items-center gap-1.5 text-[0.6rem] tracking-widest uppercase px-2 py-1 rounded-sm transition-colors ${
              compared
                ? "bg-[var(--color-blush)] text-white"
                : "bg-white/90 text-[var(--color-obsidian-600)] hover:bg-[var(--color-blush)] hover:text-white"
            }`}
          >
            {compared && <Check size={10} />}
            {compared ? "Comparing" : "Compare"}
          </button>
        </div>
      </div>

      {/* Info */}
      <Link href={diamond.canonical_url || `/diamonds/${diamond.id}`} className="block p-3 md:p-4 border-t border-[var(--color-platinum)] text-center flex-grow flex flex-col justify-between">
        <div className="mb-2">
          <h3 className="text-[0.7rem] md:text-base font-bold tracking-[0.1em] uppercase text-[var(--color-obsidian)] line-clamp-1">
            {diamond.title || diamond.shape}
          </h3>
          <p className="text-xs md:text-sm font-bold text-[var(--color-obsidian)] mt-1">
            {formatCarat(diamond.carat)}
            {diamond.is_bead && diamond.carat_max && (
              <> - {formatCarat(diamond.carat_max)}</>
            )}
          </p>
        </div>
        <div className="text-[0.55rem] md:text-xs text-[var(--color-obsidian-600)] mb-3 md:mb-4 tracking-widest uppercase flex justify-center gap-1 flex-wrap">
          {[!diamond.is_bead && diamond.color && `${diamond.color} Color`, !diamond.is_bead && diamond.clarity].filter(Boolean).map((s, i) => (
            <span key={i} className="after:content-['·'] after:mx-1 last:after:hidden">{s}</span>
          ))}
        </div>
        <div className="flex justify-center">
          <Price 
            amount={diamond.price} 
            amountMax={diamond.price_max}
            suffix={diamond.is_bead ? "/carat" : ""}
            className="price-tag text-base md:text-xl text-[var(--color-obsidian)]" 
          />
        </div>
      </Link>
    </motion.div>
  );
}

function PlaceholderDiamond() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 120 120" className="w-28 h-28 text-[var(--color-platinum-400)]" fill="none" stroke="currentColor">
        <polygon points="60,10 90,40 90,80 60,110 30,80 30,40" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="60" y1="10" x2="60" y2="110" strokeWidth="0.75" opacity="0.4" />
        <line x1="30" y1="40" x2="90" y2="80" strokeWidth="0.75" opacity="0.4" />
        <line x1="90" y1="40" x2="30" y2="80" strokeWidth="0.75" opacity="0.4" />
        <line x1="30" y1="40" x2="90" y2="40" strokeWidth="0.75" opacity="0.4" />
        <line x1="30" y1="80" x2="90" y2="80" strokeWidth="0.75" opacity="0.4" />
      </svg>
    </div>
  );
}
