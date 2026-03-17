"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Globe, Headphones, Scale } from "lucide-react";
import type { TrustPillar } from "@/lib/fetchCms";
import type { LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Award,
  Globe,
  Headphones,
  Scale,
};

const FALLBACK_PILLARS: TrustPillar[] = [
  { id: "1", icon: "Award",       title: "GIA & IGI Certified",       description: "Every diamond comes with a full grading report from the world's leading gemological laboratories.", sort_order: 1 },
  { id: "2", icon: "Globe",       title: "Insured Global Shipping",   description: "All orders are shipped fully insured via FedEx Priority Overnight at no extra cost.",                sort_order: 2 },
  { id: "3", icon: "Headphones",  title: "Expert Support",            description: "Speak to a certified gemologist 7 days a week. Real humans, real expertise, real answers.",            sort_order: 3 },
  { id: "4", icon: "Scale",       title: "Transparent Pricing",       description: "Honest, direct pricing with no middlemen markups. You get the true value of every stone.",             sort_order: 4 },
];

interface TrustSectionProps {
  pillars?: TrustPillar[];
}

export default function TrustSection({ pillars }: TrustSectionProps) {
  const items = pillars?.length ? pillars : FALLBACK_PILLARS;

  return (
    <section className="py-24 bg-[var(--color-obsidian)] overflow-hidden">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20 items-center">
          {/* Left Side: 60% Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] md:h-[600px] rounded-sm overflow-hidden"
          >
            <Image 
              src="/images/home/trust-diamond.png" 
              alt="Luxury Diamond Examination" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
          </motion.div>

          {/* Right Side: 40% Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-12">
              <p className="section-eyebrow mb-3" style={{ color: "var(--color-blush)" }}>Why OM Diamonds</p>
              <h2 className="section-title !text-[var(--color-ivory)] leading-tight">
                Buying a Diamond<br />Should Feel Certain
              </h2>
              <p className="section-subtitle !text-[var(--color-platinum-400)] mt-6 max-w-md">
                Our commitment to transparency and certification ensures you move forward with absolute confidence.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 lg:gap-6">
              {items.map((item, i) => {
                const IconComponent = ICON_MAP[item.icon] ?? Award;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.1 }}
                    className="p-4 md:p-6 border border-white/10 rounded-sm hover:border-[var(--color-blush)]/30 hover:bg-white/[0.02] transition-all duration-300 flex flex-col items-center text-center"
                  >
                    <div className="mb-4 md:mb-6">
                      <IconComponent size={36} className="text-white" />
                    </div>
                    <h3 className="font-serif text-base md:text-lg font-light mb-2" style={{ color: "var(--color-ivory)" }}>
                      {item.title}
                    </h3>
                    <p className="text-[10px] md:text-xs leading-relaxed" style={{ color: "var(--color-platinum-600)" }}>
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
            
            <div className="mt-12 pt-10 border-t border-white/5 flex items-center gap-6 opacity-60">
              <div className="text-[0.6rem] tracking-[0.2em] uppercase font-bold text-[var(--color-platinum-400)]">Authenticated by</div>
              <div className="flex gap-4">
                <span className="text-[0.6rem] tracking-widest font-black text-[var(--color-ivory)]">GIA</span>
                <span className="text-[0.6rem] tracking-widest font-black text-[var(--color-ivory)]">IGI</span>
                <span className="text-[0.6rem] tracking-widest font-black text-[var(--color-ivory)]">SECURE PAY</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
