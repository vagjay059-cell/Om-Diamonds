import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Diamond } from "@/types/diamond";

/* ─── Cart ─── */
interface CartItem { diamond: Diamond; }
interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  add:    (diamond: Diamond) => void;
  remove: (id: string) => void;
  clear:  () => void;
  has:    (id: string) => boolean;
  onOpen:  () => void;
  onClose: () => void;
}
export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      add:    (diamond) => set((s) => ({ items: [...s.items, { diamond }], isOpen: true })),
      remove: (id)      => set((s) => ({ items: s.items.filter((i) => i.diamond.id !== id) })),
      clear:  ()        => set({ items: [] }),
      has:    (id)      => get().items.some((i) => i.diamond.id === id),
      onOpen:  () => set({ isOpen: true }),
      onClose: () => set({ isOpen: false }),
    }),
    { name: "diamond-cart" }
  )
);

/* ─── Wishlist ─── */
interface WishlistStore {
  ids:    string[];
  toggle: (id: string) => void;
  has:    (id: string) => boolean;
}
export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      ids:    [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((i) => i !== id) : [...s.ids, id],
        })),
      has:    (id) => get().ids.includes(id),
    }),
    { name: "diamond-wishlist" }
  )
);

/* ─── Comparison ─── */
interface ComparisonStore {
  ids:    string[];
  isOpen: boolean;
  toggle: (id: string) => void;
  clear:  () => void;
  has:    (id: string) => boolean;
  onOpen:  () => void;
  onClose: () => void;
}
export const useComparisonStore = create<ComparisonStore>()(
  persist(
    (set, get) => ({
      ids:    [],
      isOpen: false,
      toggle: (id) =>
        set((s) => {
          if (s.ids.includes(id)) return { ids: s.ids.filter((i) => i !== id) };
          if (s.ids.length >= 4) return s;          // max 4
          return { ids: [...s.ids, id] };
        }),
      clear:  () => set({ ids: [] }),
      has:    (id) => get().ids.includes(id),
      onOpen:  () => set({ isOpen: true }),
      onClose: () => set({ isOpen: false }),
    }),
    { name: "diamond-comparison-v2" }
  )
);

/* ─── Hero Slides ─── */
export interface HeroSlide {
  id:             string;
  eyebrow:        string;
  headline:       string;
  headlineAccent: string;
  subheadline:    string;
  ctaPrimary:     { label: string; href: string };
  ctaSecondary:   { label: string; href: string };
  accentColor:    string;
  textPosition:   "left" | "right";   // which side text sits on
  imageUrl:       string;             // slide image (URL or empty)
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    eyebrow:        "GIA · IGI Certified · Ethically Sourced",
    headline:       "Discover Your",
    headlineAccent: "Perfect Diamond",
    subheadline:    "Browse thousands of GIA & IGI certified loose diamonds with real-time pricing, lab reports, and lifetime guarantees.",
    ctaPrimary:     { label: "Start With a Diamond", href: "/diamonds" },
    ctaSecondary:   { label: "Learn About Diamonds",  href: "/education" },
    accentColor:    "#3B77D8",
    textPosition:   "left",
    imageUrl:       "/images/hero/hero_1.png",
  },
  {
    id: "slide-2",
    eyebrow:        "Exclusive Private Collection",
    headline:       "Diamonds of",
    headlineAccent: "Extraordinary Quality",
    subheadline:    "Hand-selected stones graded in the top 1% of quality. Each diamond comes with a full GIA report and personal consultation.",
    ctaPrimary:     { label: "View Collection",   href: "/diamonds?grade=premium" },
    ctaSecondary:   { label: "Book Consultation", href: "/contact" },
    accentColor:    "#1A5FC8",
    textPosition:   "right",
    imageUrl:       "/images/hero/hero_2.png",
  },
  {
    id: "slide-3",
    eyebrow:        "30-Day Free Returns · Lifetime Warranty",
    headline:       "Buy With",
    headlineAccent: "Total Confidence",
    subheadline:    "Every purchase is fully insured, independently certified, and backed by our 30-day no-questions return policy.",
    ctaPrimary:     { label: "Shop All Diamonds", href: "/diamonds" },
    ctaSecondary:   { label: "Our Guarantee",     href: "/about" },
    accentColor:    "#1249A4",
    textPosition:   "left",
    imageUrl:       "/images/hero/hero_3.png",
  },
  {
    id: "slide-4",
    eyebrow:        "Rare & One-of-a-Kind Stones",
    headline:       "Brilliance",
    headlineAccent: "Elevated Excellence",
    subheadline:    "Explore our curated selection of rare fancy-color and HPHT-treated diamonds, each a singular work of nature.",
    ctaPrimary:     { label: "View Rare Diamonds", href: "/diamonds?type=rare" },
    ctaSecondary:   { label: "Learn More",         href: "/education" },
    accentColor:    "#2563EB",
    textPosition:   "right",
    imageUrl:       "/images/hero/hero_4.png",
  },
  {
    id: "slide-5",
    eyebrow:        "For Engagements & Milestones",
    headline:       "Your Story",
    headlineAccent: "Begins Here",
    subheadline:    "Whether an engagement, anniversary, or personal milestone — find the diamond that carries the weight of the moment.",
    ctaPrimary:     { label: "Start the Journey", href: "/diamonds" },
    ctaSecondary:   { label: "Education Center",  href: "/education" },
    accentColor:    "#1D4ED8",
    textPosition:   "left",
    imageUrl:       "/images/hero/hero_5.png",
  },
];

interface HeroSlidesStore {
  slides:           HeroSlide[];
  activeSlideCount: number;
  updateSlide:      (id: string, data: Partial<HeroSlide>) => void;
  setActiveCount:   (n: number) => void;
  resetSlides:      () => void;
}
export const useHeroSlidesStore = create<HeroSlidesStore>()(
  persist(
    (set) => ({
      slides:           DEFAULT_SLIDES,
      activeSlideCount: 3,
      updateSlide: (id, data) =>
        set((s) => ({ slides: s.slides.map((sl) => sl.id === id ? { ...sl, ...data } : sl) })),
      setActiveCount: (n) => set({ activeSlideCount: Math.min(5, Math.max(1, n)) }),
      resetSlides: () => set({ slides: DEFAULT_SLIDES, activeSlideCount: 3 }),
    }),
    // v2 key clears stale localStorage from before textPosition/imageUrl fields were added
    { name: "diamond-hero-slides-v3" }
  )
);
