"use client";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import type { HeroSlide } from "@/types";

const INTERVAL = 6000;

interface HeroSectionProps {
  slides: HeroSlide[];
}

export default function HeroSection({ slides }: HeroSectionProps) {
  const activeSlides = slides;

  const [current,   setCurrent]   = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused,    setPaused]    = useState(false);

  // All hooks MUST be called unconditionally — never after an early return
  const goTo = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent(idx);
  }, []);

  const next = useCallback(
    () => goTo((current + 1) % Math.max(activeSlides.length, 1), 1),
    [current, activeSlides.length, goTo]
  );

  const prev = useCallback(
    () => goTo((current - 1 + Math.max(activeSlides.length, 1)) % Math.max(activeSlides.length, 1), -1),
    [current, activeSlides.length, goTo]
  );

  // Keep current in bounds if count changes
  useEffect(() => {
    if (activeSlides.length > 0 && current >= activeSlides.length) {
      setCurrent(0);
    }
  }, [activeSlides.length, current]);

  // Auto-advance
  useEffect(() => {
    if (paused || activeSlides.length < 2) return;
    const t = setInterval(next, INTERVAL);
    return () => clearInterval(t);
  }, [next, paused, activeSlides.length]);

  // Guard AFTER hooks
  if (!activeSlides.length) {
    return (
      <div className="relative min-h-[900px] md:h-screen w-full bg-[#071628] flex items-center justify-center">
         <div className="text-white opacity-50 text-center">
             <p className="text-xs tracking-widest uppercase">Hero Section</p>
             <p className="mt-2 text-sm font-light">Configure slides in the admin panel.</p>
         </div>
      </div>
    );
  }

  const slide = activeSlides[current] ?? activeSlides[0];
  if (!slide) {
     return (
       <div className="relative min-h-[900px] md:h-screen w-full bg-[#071628]" />
     );
  }

  const isRight = slide.textPosition === "right";

  const variants = {
    enter:  (d: number) => ({ opacity: 0, x: d > 0 ? 80 : -80 }),
    center: { opacity: 1, x: 0 },
    exit:   (d: number) => ({ opacity: 0, x: d > 0 ? -80 : 80 }),
  };

  return (
    <div className="relative overflow-hidden">
      {/* ── Desktop Hero (Split Slider) ── */}
      <section
        className="hidden md:grid grid-cols-2 min-h-[900px] md:h-screen relative overflow-hidden -mt-[140px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="col-span-2 grid grid-cols-2 h-full w-full absolute inset-0 will-change-opacity"
          >
            {/* ── Content Column ── */}
            <div 
              className={`relative flex items-center z-20 p-12 lg:p-24 2xl:p-32 md:pt-[140px] ${isRight ? "order-2" : "order-1"}`}
              style={{ background: "linear-gradient(135deg, #071628 0%, #0B1F3A 100%)" }}
            >
              <div className="relative w-full max-w-xl mx-auto xl:mx-0">
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ delay: 0.1 }}
                  className="text-[0.85rem] tracking-[0.4em] uppercase font-bold mb-8" 
                  style={{ color: slide.accentColor }}
                >
                  {slide.eyebrow}
                </motion.p>

                <motion.h1 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-serif text-[var(--color-ivory)] mb-8 text-4xl lg:text-5xl xl:text-6xl leading-[1.15] font-light tracking-tight"
                >
                  {slide.headline}
                  <br />
                  <em className="not-italic" style={{ color: slide.accentColor }}>{slide.headlineAccent}</em>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-[var(--color-platinum-600)] text-lg leading-relaxed mb-12 max-w-md font-light"
                >
                  {slide.subheadline}
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    href={slide.ctaPrimary.href}
                    className="btn-luxury flex items-center justify-center gap-3 px-10 py-5 text-white rounded-sm font-bold text-sm hover:-translate-y-1 transition-all active:scale-95"
                    style={{ background: slide.accentColor, boxShadow: `0 10px 30px ${slide.accentColor}30` }}
                  >
                    {slide.ctaPrimary.label}
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href={slide.ctaSecondary.href}
                    className="btn-luxury flex items-center justify-center gap-3 px-10 py-5 rounded-sm text-sm border border-white/20 text-[var(--color-ivory)] hover:bg-white/5 transition-all active:scale-95"
                  >
                    {slide.ctaSecondary.label}
                  </Link>
                </motion.div>

                {/* Stat Badges */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex gap-12 mt-16 pt-12 border-t border-white/10"
                >
                  {[{ value: "50,000+", label: "In Stock" }, { value: "GIA · IGI", label: "Certified" }, { value: "30-Day", label: "Returns" }].map((s) => (
                    <div key={s.label}>
                      <p className="font-serif text-2xl text-[var(--color-ivory)] font-light">{s.value}</p>
                      <p className="text-[0.6rem] tracking-widest uppercase text-[var(--color-platinum-600)] mt-1">{s.label}</p>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* ── Image Column ── */}
            <div className={`relative h-full w-full overflow-hidden bg-[#071628] ${isRight ? "order-1 border-r border-white/5" : "order-2 border-l border-white/5"}`}>
              <AnimatePresence mode="wait">
                {slide.imageUrl && (
                  <motion.div 
                    key={slide.imageUrl}
                    initial={{ opacity: 0, x: direction > 0 ? 20 : -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -20 : 20 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={slide.imageUrl}
                      alt={slide.headline}
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <div 
                className={`absolute inset-0 pointer-events-none z-10 ${isRight ? "bg-gradient-to-r" : "bg-gradient-to-l"} from-black/40 via-transparent to-transparent opacity-60`} 
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Global Slide Indicators (Pagination) */}
        {activeSlides.length > 1 && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
            {activeSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > current ? 1 : -1)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-white" : "w-1.5 bg-white/20 hover:bg-white/40"}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Mobile Hero (Stacked Layout) ── */}
      <section className="md:hidden flex flex-col bg-[var(--color-ivory)] overflow-hidden">
        {/* Section 1: Image */}
        <div className="relative aspect-square w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-img-${current}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0"
            >
              {slide.imageUrl && !slide.imageUrl.startsWith("__") ? (
                <Image
                  src={slide.imageUrl}
                  alt=""
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full" style={{ background: `linear-gradient(135deg, #071628 0%, #0B1F3A 100%)` }} />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Section 2: Text Content */}
        <div className="px-6 py-14 md:py-16 text-center bg-[#071628]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-text-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-[0.75rem] tracking-[0.3em] uppercase font-bold mb-4" style={{ color: slide.accentColor }}>
                {slide.eyebrow}
              </p>
              <h1 className="font-serif text-[var(--color-ivory)] text-3xl mb-6 leading-[1.1] font-light">
                {slide.headline}
                <br />
                <em className="not-italic" style={{ color: slide.accentColor }}>{slide.headlineAccent}</em>
              </h1>
              <p className="text-[var(--color-platinum-600)] text-sm leading-relaxed mb-10 max-w-xs mx-auto">
                {slide.subheadline}
              </p>

              <Link
                href={slide.ctaPrimary.href}
                className="btn-luxury w-full sm:w-auto px-10 py-4 text-white rounded-sm hover:-translate-y-[2px] active:scale-[0.98]"
                style={{ 
                  background: slide.accentColor,
                  boxShadow: `0 8px 20px ${slide.accentColor}40`
                }}
              >
                {slide.ctaPrimary.label}
                <ArrowRight size={14} />
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* Dots for mobile */}
          {activeSlides.length > 1 && (
            <div className="flex justify-center items-center gap-3 mt-12">
              {activeSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-[var(--color-ivory)]" : "bg-white/20"}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
