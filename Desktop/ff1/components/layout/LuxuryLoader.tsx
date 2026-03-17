"use client";
import { motion } from "framer-motion";

interface LuxuryLoaderProps {
  fullScreen?: boolean;
  text?: string;
}

export default function LuxuryLoader({ fullScreen = false, text }: LuxuryLoaderProps) {
  const containerClasses = fullScreen 
    ? "fixed inset-0 z-[9999] bg-[var(--color-ivory)] flex flex-col items-center justify-center p-8 text-center"
    : "flex flex-col items-center justify-center py-24 px-8 text-center w-full";

  return (
    <div className={`${containerClasses} luxury-loader-overlay`}>
      <div className="relative">
        {/* Animated Diamond / Gem */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 1, 0.6],
            rotate: [0, 45, 0]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-[var(--color-blush)] mb-6 mx-auto flex justify-center"
        >
          <svg 
            width="48" 
            height="48" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <path d="M6 3h12l4 6-10 12L2 9z" />
            <path d="M11 3 8 9l4 12 4-12-3-6" />
            <path d="M2 9h20" />
          </svg>
        </motion.div>

        {/* Brand Text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-center"
        >
          <p className="font-serif text-xl tracking-[0.3em] uppercase text-[var(--color-obsidian)]">
            {text || "OM Diamonds"}
          </p>
          <p className="text-[9px] tracking-[0.4em] uppercase text-[var(--color-platinum-600)] mt-3 font-semibold">
            {fullScreen ? "Luxury Loose Diamonds" : "Certified Loose Diamonds"}
          </p>
        </motion.div>

        {/* Progress bar line */}
        <div className="mx-auto mt-8 w-24 h-[1px] bg-[var(--color-platinum)] overflow-hidden relative">
          <motion.div 
            animate={{
              x: ["-100%", "100%"]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 bg-[var(--color-blush)]"
          />
        </div>
      </div>
    </div>
  );
}
