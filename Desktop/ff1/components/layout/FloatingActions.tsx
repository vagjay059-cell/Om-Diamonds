"use client";

import { useState, useEffect } from "react";
import { ChevronUp, MessageCircle, X, Send, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showProactivePopup, setShowProactivePopup] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);
  const [message, setMessage] = useState("");

  // Proactive engagement delay
  useEffect(() => {
    // Only trigger if not already prompted and chat is closed
    if (hasPrompted || isChatOpen) return;

    const timer = setTimeout(() => {
      setShowProactivePopup(true);
      setHasPrompted(true);
    }, 15000); // 15 seconds delay for better UX

    return () => clearTimeout(timer);
  }, [hasPrompted, isChatOpen]);

  // Handle scroll for Back to Top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Back to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            onClick={scrollToTop}
            className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-white border border-[var(--color-obsidian)]/10 text-[var(--color-obsidian)] shadow-[var(--shadow-luxury)] hover:shadow-[var(--shadow-luxury-lg)] hover:bg-[var(--color-ivory)] hover:scale-110 active:scale-95 transition-all group"
            aria-label="Back to Top"
          >
            <ChevronUp size={22} className="group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Quick Chat Section - Flex controlled for auto-adjustment */}
      <div className="flex flex-col items-end gap-3 pointer-events-auto">
        
        {/* Proactive Tip Popup - Now part of flex flow to push Top button up */}
        <AnimatePresence>
          {showProactivePopup && !isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 20, y: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 20, y: 10 }}
              className="w-64 bg-white p-4 rounded-2xl shadow-xl border border-[var(--color-obsidian)]/5 z-[102] relative"
            >
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowProactivePopup(false);
                }}
                className="absolute top-2 right-2 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"
              >
                <X size={14} />
              </button>
              <p className="text-xs text-[var(--color-obsidian-700)] leading-relaxed font-serif pr-4 italic">
                &quot;Greetings. If you require expert guidance regarding our diamond selection or specific certifications, I am available to assist you.&quot;
              </p>
              {/* Tooltip Arrow */}
              <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-[var(--color-obsidian)]/5 rotate-45"></div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          {/* Chat Box (The actual popup window) */}
          <AnimatePresence>
            {isChatOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20, x: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20, x: 10 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute bottom-16 right-0 w-[320px] sm:w-[360px] max-h-[500px] bg-white rounded-2xl shadow-[var(--shadow-luxury-lg)] border border-[var(--color-obsidian)]/10 overflow-hidden flex flex-col z-[101]"
              >
                {/* Chat Header */}
                <div className="p-4 bg-[var(--color-obsidian)] text-white flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-blush)] flex items-center justify-center text-[0.6rem] font-bold">
                      DS
                    </div>
                    <div>
                      <h4 className="text-sm font-serif font-medium tracking-wide">Diamond Specialist</h4>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                        <span className="text-[0.65rem] text-white/60 tracking-wider uppercase">Online</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => setIsChatOpen(false)}
                      className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <button 
                      onClick={() => setIsChatOpen(false)}
                      className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 min-h-[250px] p-5 overflow-y-auto bg-[var(--color-ivory-50)] flex flex-col gap-4 custom-scrollbar">
                  <div className="flex flex-col gap-1 max-w-[85%] self-start">
                    <div className="p-3.5 rounded-2xl rounded-bl-none bg-white border border-[var(--color-obsidian)]/5 shadow-sm text-sm text-[var(--color-obsidian-700)] leading-relaxed">
                      Welcome to OM Diamonds. I am a Diamond Specialist. How may I assist you with your selection or any technical inquiries today?
                    </div>
                    <span className="text-[0.6rem] text-[var(--color-platinum-600)] ml-1 capitalize">Just now</span>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-[var(--color-obsidian)]/5">
                  <div className="relative flex items-center">
                    <input 
                      type="text" 
                      placeholder="Ask about cuts, clarity..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && setMessage("")}
                      className="w-full bg-[var(--color-ivory)] border border-transparent focus:border-[var(--color-blush)]/20 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none transition-all"
                    />
                    <button 
                      onClick={() => setMessage("")}
                      className="absolute right-2 p-1.5 bg-[var(--color-obsidian)] text-white rounded-lg hover:bg-[var(--color-blush)] transition-all active:scale-90"
                    >
                      <Send size={16} />
                    </button>
                  </div>
                  <p className="text-[0.6rem] text-center text-[var(--color-platinum-600)] mt-3">
                    Professional consultation with our certified experts
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat Trigger Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setIsChatOpen(!isChatOpen);
              setShowProactivePopup(false);
              setHasPrompted(true);
            }}
            className={`group relative flex items-center justify-center w-14 h-14 rounded-full shadow-[var(--shadow-luxury-lg)] transition-all duration-300 ${
              isChatOpen 
              ? "bg-white text-[var(--color-obsidian)] border border-[var(--color-obsidian)]/10" 
              : "bg-[var(--color-obsidian)] text-white border border-transparent"
            }`}
          >
            <div className="relative">
              <MessageCircle size={24} className={isChatOpen ? "scale-0 opacity-0 absolute inset-0 m-auto" : "scale-100 opacity-100 transition-all duration-300"} />
              <X size={24} className={isChatOpen ? "scale-100 opacity-100 transition-all duration-300" : "scale-0 opacity-0 absolute inset-0 m-auto"} />
            </div>
            {!isChatOpen && (
              <span className="flex h-3 w-3 absolute -top-1 -right-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-blush)] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-blush)]"></span>
              </span>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
