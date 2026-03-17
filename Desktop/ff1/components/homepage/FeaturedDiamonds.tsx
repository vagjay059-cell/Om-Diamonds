"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import DiamondCard from "@/components/diamonds/DiamondCard";
import type { Diamond as FeaturedDiamond } from "@/types/diamond";

interface FeaturedDiamondsProps {
  diamonds?: FeaturedDiamond[];
}

export default function FeaturedDiamonds({ diamonds }: FeaturedDiamondsProps) {
  // Use diamonds provided via props (from lib/fetchCms.ts which filters is_featured)
  const items = diamonds || [];

  if (items.length === 0) return null;

  return (
    <section className="py-24 bg-[var(--color-ivory)] overflow-hidden">
      <div className="container-luxury">
        <motion.div 
          className="flex flex-col items-center text-center mb-16 gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow mb-3">Curated Selection</p>
          <h2 className="section-title">Featured Diamonds</h2>
          <p className="section-subtitle max-w-lg mx-auto">
            A hand-picked selection of our most exceptional stones, graded for brilliance and rarity.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-5 gap-y-8 md:gap-y-10 mb-16">
          {items.map((diamond, i) => (
            <DiamondCard key={diamond.id} diamond={diamond} index={i} />
          ))}
        </div>

        <div className="flex justify-center mt-4">
          <Link 
            href="/diamonds" 
            className="btn-luxury btn-primary px-16 py-4 flex items-center gap-3 group/btn"
          >
            <span>Explore Full Collection</span>
            <ArrowRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
