"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, BookmarkCheck, Shield, Truck, RotateCcw, Phone } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import Price from "@/components/common/Price";
import { useCartStore, useWishlistStore } from "@/lib/store/store";
import type { Diamond } from "@/types/diamond";

interface ProductActionsProps { diamond: Diamond; }

export default function ProductActions({ diamond }: ProductActionsProps) {
  const [reserving, setReserving] = useState(false);
  const { add: addToCart, has: inCart } = useCartStore();
  const { toggle: toggleWishlist, has: inWishlist } = useWishlistStore();

  const wished   = inWishlist(diamond.id);
  const carted   = inCart(diamond.id);

  function handleAddToCart() {
    if (!carted) addToCart(diamond);
  }

  async function handleReserve() {
    setReserving(true);
    await new Promise((r) => setTimeout(r, 1200));
    setReserving(false);
    alert("Diamond reserved for 24 hours. Our team will contact you shortly.");
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Price */}
      <div>
        <p className="section-eyebrow mb-2">Price</p>
        <Price amount={diamond.price} className="font-serif text-4xl font-light text-[var(--color-obsidian)]" />
        <p className="text-xs text-[var(--color-platinum-600)] mt-1">
          Includes GIA/IGI certificate · Insured shipping
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-col gap-3">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          disabled={carted}
          className={`btn-luxury w-full justify-center ${carted ? "btn-outline opacity-60 cursor-not-allowed" : "btn-primary"}`}
        >
          <ShoppingBag size={16} />
          {carted ? "Added to Cart" : "Add to Cart"}
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleReserve}
          className="btn-luxury btn-gold w-full justify-center"
          disabled={reserving}
        >
          <BookmarkCheck size={16} />
          {reserving ? "Reserving..." : "Reserve Diamond (24h)"}
        </motion.button>

        <button
          onClick={() => toggleWishlist(diamond.id)}
          className={`btn-luxury btn-outline w-full justify-center gap-2 ${wished ? "border-[var(--color-blush)] text-[var(--color-blush)]" : ""}`}
        >
          <Heart size={16} fill={wished ? "currentColor" : "none"} />
          {wished ? "Saved to Wishlist" : "Save to Wishlist"}
        </button>
      </div>

      {/* Trust strip */}
      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[var(--color-platinum)]">
        {[
          { icon: Shield,   text: "Secure Checkout",   sub: "SSL Encrypted" },
          { icon: Truck,    text: "Insured Shipping",  sub: "FedEx Priority" },
          { icon: RotateCcw,text: "30-Day Returns",    sub: "No Questions Asked" },
          { icon: Phone,    text: "Expert Support",    sub: "7 Days a Week" },
        ].map(({ icon: Icon, text, sub }) => (
          <div key={text} className="flex items-start gap-2">
            <Icon size={15} className="mt-0.5 flex-shrink-0" style={{ color: "var(--color-blush)" }} />
            <div>
              <p className="text-xs font-semibold text-[var(--color-obsidian)]">{text}</p>
              <p className="text-[0.6rem] text-[var(--color-platinum-600)]">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Shipping estimate */}
      <div className="bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm p-4 text-xs text-[var(--color-obsidian-600)]">
        <p className="font-semibold mb-1">Estimated Delivery</p>
        <p className="text-[var(--color-platinum-600)]">
          Order within <span className="text-[var(--color-blush)] font-semibold">2h 14m</span> for overnight delivery. Free fully insured shipping via FedEx Priority Overnight.
        </p>
      </div>
    </div>
  );
}
