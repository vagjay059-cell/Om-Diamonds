"use client";
import Link from "next/link";
import { ShoppingBag, Trash2, ArrowRight, Award, Download, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ImageZoomViewer from "@/components/product/ImageZoomViewer";
import { useCartStore } from "@/lib/store/store";
import { formatPrice, formatCarat } from "@/lib/utils";

export default function CartPage() {
  const { items, remove, clear } = useCartStore();
  const total = items.reduce((sum, i) => sum + i.diamond.price, 0);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--color-ivory)] flex flex-col items-center justify-center gap-6 py-24">
        <div className="w-20 h-20 rounded-full bg-[var(--color-platinum)] flex items-center justify-center">
          <ShoppingBag size={28} className="text-[var(--color-platinum-600)]" />
        </div>
        <h1 className="font-serif text-3xl font-light text-[var(--color-obsidian)]">Your Cart is Empty</h1>
        <p className="text-[var(--color-platinum-600)] text-sm">Browse our collection to find your perfect diamond.</p>
        <Link href="/diamonds" className="btn-luxury btn-primary">Browse Diamonds</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Shopping Experience</p>
          <h1>Shopping Cart</h1>
          <p className="hero-description mx-auto">Review your selected stones before proceeding to secure checkout.</p>
        </div>
      </div>

      <div className="container-luxury pb-24">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <AnimatePresence>
              {items.map(({ diamond }) => (
                <motion.div
                  key={diamond.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-white border border-[var(--color-platinum)] rounded-sm p-5 flex gap-5"
                >
                  {/* Image */}
                  <div className="w-24 h-24 bg-[var(--color-platinum)] rounded-sm flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 60 60" className="w-12 h-12 text-[var(--color-platinum-600)]" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <polygon points="30,5 45,20 45,40 30,55 15,40 15,20" strokeLinejoin="round" />
                    </svg>
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[0.6rem] tracking-widest uppercase text-[var(--color-blush)] mb-1">{diamond.shape}</p>
                    <h3 className="font-serif text-xl font-light text-[var(--color-obsidian)]">
                      {formatCarat(diamond.carat)} · {diamond.color}/{diamond.clarity}
                    </h3>
                    <p className="text-xs text-[var(--color-platinum-600)] mt-1">
                      {diamond.cut} Cut · {diamond.lab} · SKU {diamond.sku}
                    </p>
                  </div>
                  {/* Price + remove */}
                  <div className="flex flex-col items-end justify-between">
                    <p className="price-tag text-xl">{formatPrice(diamond.price)}</p>
                    <button
                      onClick={() => remove(diamond.id)}
                      className="text-[var(--color-platinum-600)] hover:text-red-400 transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6 sticky top-24">
              <h2 className="font-serif text-xl font-light mb-5">Order Summary</h2>
              <div className="flex flex-col gap-3 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-platinum-600)]">Subtotal ({items.length} {items.length === 1 ? "item" : "items"})</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-platinum-600)]">Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-platinum-600)]">Insurance</span>
                  <span className="text-green-600 font-medium">Included</span>
                </div>
                <div className="border-t border-[var(--color-platinum)] pt-3 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="price-tag text-2xl">{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-luxury btn-primary w-full justify-center flex items-center gap-2">
                Secure Checkout <ArrowRight size={14} />
              </Link>
              <p className="text-[0.6rem] text-center text-[var(--color-platinum-600)] mt-3 tracking-wide">
                🔒 256-bit SSL · Insured shipping · 30-day returns
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
