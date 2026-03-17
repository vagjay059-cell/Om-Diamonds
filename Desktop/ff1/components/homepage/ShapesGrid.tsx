"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ShapeItem } from "@/lib/fetchCms";

interface ShapesGridProps {
  shapes: ShapeItem[];
}

export default function ShapesNav({ shapes }: ShapesGridProps) {
  if (!shapes.length) {
    return (
      <section className="py-20 bg-white overflow-hidden flex items-center justify-center">
         <div className="text-center">
             <p className="section-eyebrow mb-3">Browse By Shape</p>
             <p className="text-sm mt-4 text-[var(--color-platinum-600)]">No shapes available.</p>
         </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container-luxury">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow mb-3">Browse By Shape</p>
          <h2 className="section-title">Find Your Diamond Shape</h2>
          <p className="section-subtitle mt-4 max-w-xl mx-auto">
            Discover our extensive inventory of high-quality loose diamonds, available in every classic and modern silhouette for your investment.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-9 gap-4 md:gap-6">
          {shapes.map((shape, i) => (
            <motion.div
              key={shape.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                href={`/diamonds/shape/${shape.slug}`}
                className="group flex flex-col items-center gap-1 transition-all duration-300"
              >
                <div className="relative w-24 h-24 md:w-36 md:h-36 flex items-center justify-center">
                  <motion.div
                    className="relative w-full h-full"
                    style={{ scale: shape.scale }}
                    whileHover={{ scale: shape.scale * 1.1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  >
                    <Image
                      src={shape.image}
                      alt={shape.name}
                      fill
                      className="object-contain"
                    />
                  </motion.div>
                </div>
                <div className="text-center">
                  <p className="text-[0.75rem] md:text-[0.85rem] font-bold tracking-[0.18em] uppercase text-[var(--color-obsidian)] group-hover:text-[var(--color-blush)] transition-colors">
                    {shape.name}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
