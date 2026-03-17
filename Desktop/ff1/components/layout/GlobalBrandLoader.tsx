"use client";
import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import LuxuryLoader from "./LuxuryLoader";
import { AnimatePresence, motion } from "framer-motion";

export default function GlobalBrandLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  // Trigger loading on every route change
  useEffect(() => {
    // Apply suppression class instantly
    document.documentElement.classList.add('loading-brand');
    setLoading(true);
    
    // Minimum delay for branding
    const timer = setTimeout(() => {
      setLoading(false);
      setIsFirstLoad(false);
      document.documentElement.classList.remove('loading-brand');
    }, 800);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          key="global-loader"
          initial={{ opacity: isFirstLoad ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[99999]"
        >
          <LuxuryLoader fullScreen text="OM Diamonds" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
