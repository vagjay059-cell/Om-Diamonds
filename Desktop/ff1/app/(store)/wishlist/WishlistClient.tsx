"use client";
import Link from "next/link";
import { useWishlistStore } from "@/lib/store/store";
import { Heart } from "lucide-react";

// Wishlist page — in production, load Diamond data from Supabase using wishlist IDs
export default function WishlistPage() {
  const { ids, toggle } = useWishlistStore();

  if (ids.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--color-ivory)] flex flex-col items-center justify-center gap-6 py-24">
        <div className="w-20 h-20 rounded-full bg-[var(--color-platinum)] flex items-center justify-center">
          <Heart size={28} className="text-[var(--color-platinum-600)]" />
        </div>
        <h1 className="font-serif text-3xl font-light text-[var(--color-obsidian)]">Your Wishlist is Empty</h1>
        <p className="text-sm text-[var(--color-platinum-600)]">Save diamonds you love and return any time.</p>
        <Link href="/diamonds" className="btn-luxury btn-primary">Browse Diamonds</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Your Selection</p>
          <h1>Your Wishlist</h1>
          <p className="hero-description mx-auto">{ids.length} saved {ids.length === 1 ? "diamond" : "diamonds"}</p>
        </div>
      </div>

      <div className="container-luxury pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {ids.map((id) => (
            <div key={id} className="diamond-card">
              <div className="relative aspect-square bg-[var(--color-platinum)] flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-16 h-16 text-[var(--color-platinum-600)]" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <polygon points="40,8 60,28 60,52 40,72 20,52 20,28" strokeLinejoin="round" />
                </svg>
                <button
                  onClick={() => toggle(id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[var(--color-blush)]"
                >
                  <Heart size={14} fill="currentColor" />
                </button>
              </div>
              <div className="p-4">
                <p className="text-xs text-[var(--color-platinum-600)] mb-2">Diamond ID: {id}</p>
                <Link href={`/diamonds/${id}`} className="btn-luxury btn-outline w-full justify-center text-[0.65rem] py-2">
                  View Diamond
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
