"use client";
import { useRef, useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Review } from "@/types";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={12} fill="var(--color-blush)" stroke="none" />
      ))}
    </div>
  );
}

interface TestimonialsSectionProps {
  reviews: Review[];
}

export default function ReviewsSection({ reviews }: TestimonialsSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Create a massive array (30 sets) so it effectively never ends during a session
  // We will start in the middle so the user can scroll both left and right repeatedly
  const loopedReviews = reviews.length
    ? Array.from({ length: 30 }).flatMap((_, index) =>
        reviews.map(r => ({ ...r, uniqueId: `${r.id}-${index}` }))
      )
    : [];

  // All hooks called unconditionally — BEFORE any guard returns
  useEffect(() => {
    // Jump to the middle of the array on mount so user can scroll left or right "infinitely"
    if (scrollRef.current && reviews.length) {
      const { scrollWidth } = scrollRef.current;
      scrollRef.current.scrollTo({ left: scrollWidth / 2, behavior: "instant" as ScrollBehavior });
    }
  }, [reviews.length]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = current.clientWidth >= 768 ? 450 + 24 : current.clientWidth * 0.85 + 24;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (isPaused || reviews.length < 2) return;
    const interval = setInterval(() => {
      scroll("right");
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused, reviews.length]);

  // Guard AFTER hooks
  if (!reviews.length) {
    return (
      <section className="pt-32 pb-24 bg-white overflow-hidden flex items-center justify-center">
        <div className="text-center">
           <p className="text-[var(--color-platinum-600)] section-eyebrow">Client Stories</p>
           <p className="text-sm mt-4 text-[var(--color-obsidian-600)]">No reviews yet. Check back soon.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-24 bg-white overflow-hidden">
      <motion.div 
        className="container-luxury text-center mb-16 md:mb-24"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-eyebrow mb-3" style={{ color: "var(--color-blush)" }}>Client Stories</p>
        <h2 className="section-title">Diamonds That Changed Lives</h2>
        <p className="section-subtitle mt-4 max-w-md mx-auto">
          Join thousands of happy customers who found their perfect diamond.
        </p>
      </motion.div>

      <motion.div 
        className="relative pt-4 max-w-[1920px] mx-auto group"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide px-4 md:px-12 lg:px-[max(5%,calc((100%-1400px)/2))] gap-6"
        >
          {loopedReviews.map((review) => (
            <div
              key={review.uniqueId}
              className="flex-shrink-0 w-[85vw] md:w-[450px] min-h-[350px] md:min-h-[280px] p-8 md:p-10 border border-[var(--color-platinum)] rounded-sm hover:shadow-luxury transition-shadow duration-300 bg-white flex flex-col snap-center"
            >
              <Stars count={review.rating} />
              <p className="mt-5 text-base md:text-lg leading-relaxed text-[var(--color-obsidian-600)] italic font-serif flex-grow">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="mt-8 pt-6 border-t border-[var(--color-platinum)] flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-obsidian)]">{review.name}</p>
                  <p className="text-[0.65rem] text-[var(--color-platinum-600)] tracking-wide mt-0.5">
                    {review.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[0.6rem] tracking-widest uppercase text-[var(--color-blush)]">
                    {review.stone}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Navigation Arrows inside card section */}
        <div className="hidden md:block absolute top-1/2 -translate-y-1/2 left-4 lg:left-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={() => scroll("left")}
            className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-luxury border border-[var(--color-platinum)] hover:bg-[var(--color-obsidian)] hover:text-[var(--color-ivory)] hover:border-[var(--color-obsidian)] transition-all duration-300"
            aria-label="Previous reviews"
          >
            <ChevronLeft size={24} />
          </button>
        </div>
        <div className="hidden md:block absolute top-1/2 -translate-y-1/2 right-4 lg:right-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={() => scroll("right")}
            className="w-14 h-14 flex items-center justify-center rounded-full bg-white shadow-luxury border border-[var(--color-platinum)] hover:bg-[var(--color-obsidian)] hover:text-[var(--color-ivory)] hover:border-[var(--color-obsidian)] transition-all duration-300"
            aria-label="Next reviews"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Gradient Overlays for smooth edges on desktop */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-24 lg:w-[calc(max(5%,(100%-1400px)/2))] bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
        <div className="hidden md:block absolute inset-y-0 right-0 w-24 lg:w-[calc(max(5%,(100%-1400px)/2))] bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
      </motion.div>
    </section>
  );
}
