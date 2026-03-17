"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/store";
import { formatPrice, formatCarat } from "@/lib/utils";
import Price from "@/components/common/Price";
import { usePathname } from "next/navigation";

export default function CartDrawer() {
  const pathname = usePathname();
  const { items, isOpen, onClose, remove } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.diamond.price, 0);

  const isProhibitedPage = pathname.startsWith("/cart") || pathname.startsWith("/checkout");

  // Force close and prevent rendering drawer on cart and checkout pages
  useEffect(() => {
    if (isProhibitedPage && isOpen) {
      onClose();
    }
  }, [pathname, isOpen, onClose, isProhibitedPage]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (isProhibitedPage) {
    return null;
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
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[80%] sm:w-full sm:max-w-md bg-white shadow-luxury-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--color-platinum)] bg-[var(--color-ivory)]">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-[var(--color-obsidian)]" />
                <h2 className="font-serif text-xl font-light text-[var(--color-obsidian)]">Your Cart</h2>
                <span className="badge bg-[var(--color-obsidian)] text-white w-5 h-5 flex items-center justify-center rounded-full text-[0.65rem]">
                  {items.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)] transition-colors rounded-full hover:bg-[var(--color-platinum)]"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 bg-white">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-ivory)] flex items-center justify-center">
                    <ShoppingBag size={24} className="text-[var(--color-platinum-600)]" />
                  </div>
                  <p className="font-serif text-lg text-[var(--color-obsidian)]">Your cart is empty</p>
                  <button
                    onClick={onClose}
                    className="text-sm border-b border-[var(--color-obsidian)] text-[var(--color-obsidian)] pb-0.5 hover:text-[var(--color-blush)] hover:border-[var(--color-blush)] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map(({ diamond }) => (
                    <div key={diamond.id} className="flex gap-4 p-4 border border-[var(--color-platinum)] rounded-sm bg-[var(--color-ivory)]/50 relative group">
                      {/* Image Placehohlder */}
                      <div className="w-20 h-20 bg-white border border-[var(--color-platinum)] flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 60 60" className="w-10 h-10 text-[var(--color-platinum-600)]" fill="none" stroke="currentColor" strokeWidth="1.2">
                          <polygon points="30,5 45,20 45,40 30,55 15,40 15,20" strokeLinejoin="round" />
                        </svg>
                      </div>
                      
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <h3 className="text-[0.75rem] font-bold tracking-widest uppercase text-[var(--color-blush)] mb-1 truncate">
                            {diamond.title || diamond.shape}
                          </h3>
                          <p className="text-[0.65rem] tracking-wide text-[var(--color-obsidian-600)] leading-none">
                            {formatCarat(diamond.carat)} · {diamond.color}/{diamond.clarity} · {diamond.cut}
                          </p>
                        </div>
                        <div className="flex items-end justify-between mt-2">
                          <Price amount={diamond.price} className="price-tag text-sm font-semibold text-[var(--color-obsidian)]" />
                          <button
                            onClick={() => remove(diamond.id)}
                            className="text-[var(--color-platinum-600)] hover:text-red-500 transition-colors p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--color-platinum)] p-6 bg-[var(--color-ivory)] space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold tracking-wide text-[var(--color-obsidian)]">Total</span>
                  <Price amount={total} className="font-semibold text-xl text-[var(--color-obsidian)]" />
                </div>
                <p className="text-[0.75rem] text-[var(--color-obsidian-600)] leading-relaxed">
                  Shipping, taxes, and discounts calculated at checkout. Free insured shipping included.
                </p>
                
                <div className="flex flex-col gap-3 pt-2">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="w-full">
                    <Link
                      href="/checkout"
                      onClick={onClose}
                      className="btn-luxury btn-primary flex justify-center py-4 text-[0.65rem] tracking-[0.2em] shadow-sm hover:shadow-luxury transition-all duration-300 ease-in-out w-full"
                    >
                      Checkout
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="w-full">
                    <Link
                      href="/cart"
                      onClick={onClose}
                      className="btn-luxury btn-outline flex justify-center py-4 text-[0.65rem] tracking-[0.2em] transition-all duration-300 ease-in-out w-full border-[var(--color-obsidian)]"
                    >
                      View Cart
                    </Link>
                  </motion.div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
