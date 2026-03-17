"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Play, X, Maximize2, ChevronUp, ChevronDown } from "lucide-react";

import { createPortal } from "react-dom";

export type MediaType = "image" | "video";

export interface MediaItem {
  id: string;
  type: MediaType;
  url: string;
  alt?: string;
}

interface ImageZoomViewerProps {
  media: MediaItem[];
  diamondSku: string;
}

export default function ImageZoomViewer({ media, diamondSku }: ImageZoomViewerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  const hasMedia = media.length > 0;
  const activeItem = media[activeIdx];

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!zoomed || activeItem?.type !== "image") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }

  const [touchStart, setTouchStart] = useState<number | null>(null);

  function handleTouchStart(e: React.TouchEvent) {
    setTouchStart(e.touches[0].clientX);
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    // Minimum swipe distance of 50px
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
    setTouchStart(null);
  }

  function handleTouchMove(e: React.TouchEvent<HTMLDivElement>) {
    if (!zoomed || activeItem?.type !== "image") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = ((touch.clientX - rect.left) / rect.width) * 100;
    const y = ((touch.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  }

  function next() {
    setActiveIdx((i) => (i + 1) % media.length);
    setZoomed(false);
  }
  function prev() {
    setActiveIdx((i) => (i - 1 + media.length) % media.length);
    setZoomed(false);
  }

  // Ensure video plays when active
  useEffect(() => {
    if (activeItem?.type === "video" && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked if not muted or user hasn't interacted, but we are muted.
      });
    }
  }, [activeIdx, activeItem]);

  // Lock body scroll when video popup is open
  useEffect(() => {
    if (isVideoPopupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isVideoPopupOpen]);

  // Scroll active thumbnail into view
  useEffect(() => {
    if (thumbRef.current) {
      const activeThumb = thumbRef.current.children[activeIdx] as HTMLElement;
      if (activeThumb) {
        activeThumb.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [activeIdx]);

  function scrollUp() {
    if (thumbRef.current) {
      thumbRef.current.scrollBy({ top: -200, behavior: "smooth" });
    }
  }

  function scrollDown() {
    if (thumbRef.current) {
      thumbRef.current.scrollBy({ top: 200, behavior: "smooth" });
    }
  }

  return (
    <div className="flex flex-col md:flex-row gap-4 lg:gap-8 items-stretch">
      {/* Thumbnails - Vertical on Desktop, Hidden on Mobile */}
      {media.length > 1 && (
        <div className="order-2 md:order-1 hidden md:flex md:flex-col items-center relative group/thumbs w-20 lg:w-24 shrink-0 self-stretch min-h-[300px]">
          {/* Scroll Up Arrow */}
          <button 
            onClick={scrollUp}
            className="absolute top-0 left-0 right-0 z-10 flex items-center justify-center py-1 bg-white/90 backdrop-blur-md opacity-40 group-hover/thumbs:opacity-100 transition-opacity hover:bg-white rounded-t-sm shadow-sm"
          >
            <ChevronUp size={22} className="text-black stroke-[2.5]" />
          </button>

          {/* Constrained Scroll Container */}
          <div className="absolute top-8 bottom-8 left-0 right-0">
            <div 
              ref={thumbRef}
              className="flex md:flex-col gap-3 overflow-y-auto scrollbar-hide h-full py-1 w-full"
            >
              {media.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(i)}
                  className={`relative flex-shrink-0 w-16 h-16 md:w-full md:h-20 lg:h-24 rounded-sm overflow-hidden border-2 transition-all ${
                    i === activeIdx ? "border-[var(--color-blush)]" : "border-[var(--color-platinum)] hover:border-[var(--color-blush-light)]"
                  }`}
                >
                  {item.type === "video" ? (
                    <div className="w-full h-full relative bg-black flex items-center justify-center">
                      <video src={item.url} className="w-full h-full object-cover opacity-60" muted />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-white/60 backdrop-blur-sm flex items-center justify-center border border-black/10">
                          <Play size={14} className="text-[var(--color-obsidian)] fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.url}
                      alt={`Thumbnail ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Scroll Down Arrow */}
          <button 
            onClick={scrollDown}
            className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center py-1 bg-white/90 backdrop-blur-md opacity-40 group-hover/thumbs:opacity-100 transition-opacity hover:bg-white rounded-b-sm shadow-sm"
          >
            <ChevronDown size={22} className="text-black stroke-[2.5]" />
          </button>
        </div>
      )}

      {/* Main viewer */}
      <div className="order-1 md:order-2 flex-1 flex flex-col gap-4 h-full">
        <div
          className={`relative bg-gradient-to-br from-[var(--color-platinum)] to-[var(--color-ivory-50)] rounded-sm overflow-hidden select-none touch-pan-y ${
            activeItem?.type === "image" ? (zoomed ? "cursor-crosshair touch-none" : "cursor-zoom-in") : "cursor-pointer"
          } w-full`}
          style={{ aspectRatio: "1/1" }}
          onClick={() => {
            if (activeItem?.type === "image") {
              setZoomed(!zoomed);
            } else if (activeItem?.type === "video") {
              setIsVideoPopupOpen(true);
            }
          }}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseLeave={() => setZoomed(false)}
        >
          {hasMedia ? (
            <div className="w-full h-full">
              {activeItem.type === "video" ? (
                <div className="w-full h-full relative group">
                  <video
                    ref={videoRef}
                    src={activeItem.url}
                    className="w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                  {/* Overlay play button to hint interactivity */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="w-16 h-16 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center border border-black/10 shadow-lg">
                      <Maximize2 size={24} className="text-[var(--color-obsidian)]" />
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="w-full h-full transition-transform duration-100"
                  style={zoomed ? {
                    transform: "scale(2.5)",
                    transformOrigin: `${mousePos.x}% ${mousePos.y}%`,
                  } : {}}
                >
                  <img
                    src={activeItem.url}
                    alt={activeItem.alt || `${diamondSku} view ${activeIdx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          ) : (
            <PlaceholderLarge />
          )}

          {/* Zoom indicator only for images */}
          {activeItem?.type === "image" && (
            <div className="absolute top-4 right-4 bg-white/80 rounded-full p-2 shadow-sm z-10">
              {zoomed ? <ZoomOut size={16} className="text-[var(--color-obsidian)]" /> : <ZoomIn size={16} className="text-[var(--color-obsidian)]" />}
            </div>
          )}

          {/* Navigation arrows */}
          {media.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
                aria-label="Previous media"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 flex items-center justify-center shadow-lg hover:bg-white transition-colors z-10"
                aria-label="Next media"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}

          {/* Zoom hint for images */}
          {!zoomed && activeItem?.type === "image" && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 text-[var(--color-platinum-600)] text-[0.6rem] tracking-widest uppercase px-3 py-1 rounded-full pointer-events-none z-10">
              Tap or hover to zoom
            </div>
          )}
          
          {/* Video hint */}
          {activeItem?.type === "video" && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 text-[var(--color-platinum-600)] text-[0.6rem] tracking-widest uppercase px-3 py-1 rounded-full pointer-events-none z-10">
              Click for full view
            </div>
          )}
        </div>

        {/* Mobile Pagination Dots */}
        {media.length > 1 && (
          <div className="flex justify-center items-center gap-3 md:hidden py-4">
            {media.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActiveIdx(i)}
                className={`transition-all duration-300 flex items-center justify-center ${
                  i === activeIdx 
                    ? (item.type === "video" ? "text-[var(--color-obsidian)]" : "w-4 h-1.5 rounded-full bg-[var(--color-obsidian)]") 
                    : (item.type === "video" ? "text-[var(--color-platinum-400)]" : "w-1.5 h-1.5 rounded-full bg-[var(--color-platinum-400)] hover:bg-[var(--color-obsidian)]")
                }`}
                aria-label={`Go to ${item.type} ${i + 1}`}
              >
                {item.type === "video" && (
                  <Play size={i === activeIdx ? 14 : 10} className="fill-current" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Video Popup Modal - Using Portal to escape stacking context */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {isVideoPopupOpen && activeItem?.type === "video" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-4 md:p-10 cursor-pointer touch-none"
              onClick={() => setIsVideoPopupOpen(false)}
            >
              <button 
                className="absolute top-4 right-4 md:top-8 md:right-8 z-[110] text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-md p-2 md:p-3 rounded-full border border-white/20 shadow-xl"
                onClick={() => setIsVideoPopupOpen(false)}
              >
                <X size={24} className="md:w-7 md:h-7" />
              </button>
              <div className="w-full max-w-5xl h-full flex items-center justify-center pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                <video
                  src={activeItem.url}
                  className="max-w-full max-h-full rounded-sm shadow-2xl cursor-default"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}

function PlaceholderLarge() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 200 200" className="w-40 h-40 text-[var(--color-platinum-400)]" fill="none" stroke="currentColor" strokeWidth="1">
        <polygon points="100,20 150,60 150,140 100,180 50,140 50,60" strokeLinejoin="round" />
        <line x1="100" y1="20"  x2="100" y2="180" opacity="0.35" />
        <line x1="50"  y1="60"  x2="150" y2="140" opacity="0.35" />
        <line x1="150" y1="60"  x2="50"  y2="140" opacity="0.35" />
        <line x1="50"  y1="60"  x2="150" y2="60"  opacity="0.35" />
        <line x1="50"  y1="100" x2="150" y2="100" opacity="0.35" />
        <line x1="50"  y1="140" x2="150" y2="140" opacity="0.35" />
      </svg>
    </div>
  );
}
