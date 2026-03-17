"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookmarkCheck, ShoppingBag, Phone } from "lucide-react";
import ReserveDiamondModal from "./ReserveDiamondModal";
import type { Diamond } from "@/types/diamond";
import { useCartStore } from "@/lib/store/store";

interface LeadActionsProps {
  diamond: Diamond;
}

export default function LeadActions({ diamond }: LeadActionsProps) {
  const [reserveModalOpen, setReserveModalOpen] = useState(false);
  const { add: addToCart, has: inCart } = useCartStore();
  const carted = inCart(diamond.id);

  function handleAddToCart() {
    if (!carted) addToCart(diamond);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* CTA Buttons */}
      <div className="flex flex-col gap-3">
        {/* Primary Action: Add to Cart */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          disabled={carted}
          className={`btn-luxury w-full justify-center gap-2 ${carted ? "btn-outline opacity-60 cursor-not-allowed" : "btn-primary"}`}
        >
          <ShoppingBag size={16} />
          {carted ? "Added to Cart" : "Add to Cart"}
        </motion.button>

        {/* Secondary Action: Reserve */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => setReserveModalOpen(true)}
          className="btn-luxury btn-outline w-full justify-center gap-2"
        >
          <BookmarkCheck size={16} />
          Reserve This Diamond
        </motion.button>

        {/* Third Action: Talk with Expert */}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => window.location.href = "tel:+18005550199"}
          className="btn-luxury btn-outline w-full justify-center gap-2"
        >
          <Phone size={16} />
          Talk with Expert
        </motion.button>
      </div>

      <ReserveDiamondModal 
        isOpen={reserveModalOpen} 
        onClose={() => setReserveModalOpen(false)} 
        diamond={diamond} 
      />
    </div>
  );
}
