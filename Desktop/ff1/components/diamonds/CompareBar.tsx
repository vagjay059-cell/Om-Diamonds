"use client";
import { Scale, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useComparisonStore } from "@/lib/store/store";

export default function CompareBar() {
  const { ids, clear, onOpen } = useComparisonStore();

  return (
    <AnimatePresence>
      {ids.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[var(--color-obsidian)] text-[var(--color-ivory)] rounded-sm shadow-luxury-lg px-6 py-4 hidden sm:flex items-center gap-6"
          style={{ minWidth: "300px", maxWidth: "90vw" }}
        >
          <Scale size={18} style={{ color: "var(--color-blush)" }} />
          <span className="text-sm flex-1">
            <span className="font-serif text-lg">{ids.length}</span>
            <span className="text-[var(--color-platinum-600)] text-xs ml-1">
              {ids.length === 1 ? "diamond" : "diamonds"} selected
            </span>
          </span>

          {ids.length >= 2 && (
            <button
              onClick={onOpen}
              className="btn-luxury btn-gold py-2 px-5 text-[0.7rem]"
            >
              Compare Now
            </button>
          )}

          <button
            onClick={clear}
            className="text-[var(--color-platinum-600)] hover:text-[var(--color-ivory)] transition-colors ml-2"
            aria-label="Clear comparison"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
