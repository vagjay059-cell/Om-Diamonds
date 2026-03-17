"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Instagram, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import type { SocialSettings } from "@/lib/fetchCms";

const DEFAULT_IMAGES = [
  { id: 1, src: "/images/social/insta_1.png", alt: "Luxury diamond close-up" },
  { id: 2, src: "/images/social/insta_2.png", alt: "Diamond ring in marble setting" },
  { id: 3, src: "/images/social/insta_3.png", alt: "Cushion cut diamond" },
  { id: 4, src: "/images/social/insta_4.png", alt: "Rare blue diamond" },
  { id: 5, src: "/images/social/insta_5.png", alt: "Luxury jewelry boutique" },
  { id: 6, src: "/images/social/insta_6.png", alt: "Diamond pendant" },
];

interface SocialSectionProps {
  social: SocialSettings | null;
}

export default function SocialNewsletter({ social }: SocialSectionProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  const instaImages = social?.instagramImages || DEFAULT_IMAGES;

  return (
    <section className="py-24 bg-[var(--color-obsidian)] text-[var(--color-ivory)] border-t border-[var(--color-obsidian-700)] overflow-hidden">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Instagram Profile Mockup */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{ willChange: "opacity" }}
          >
            <div className="bg-white p-6 md:p-8 rounded-sm shadow-luxury-lg border border-[var(--color-platinum)]">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--color-blush)] p-0.5">
                    <div className="w-full h-full bg-[var(--color-obsidian)] rounded-full flex items-center justify-center text-white text-xs font-bold">
                      LD
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--color-obsidian)] leading-tight">om_diamonds</h3>
                    <p className="text-[0.7rem] text-[var(--color-platinum-600)]">Luxury Loose Diamonds</p>
                  </div>
                </div>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-luxury btn-outline !py-0.5 !px-2 md:!py-2 md:!px-4 text-[8px] md:text-[0.6rem] border-[var(--color-obsidian)] min-w-0 !h-6 md:!h-auto flex items-center justify-center"
                >
                  Follow
                </a>
              </div>

              <div className="grid grid-cols-3 gap-2 md:gap-3">
                {instaImages.map((img) => (
                  <div key={img.id} className="aspect-square relative overflow-hidden group rounded-sm">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Instagram size={20} className="text-white" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-8 border-t border-[var(--color-platinum)] pt-6">
                <div>
                  <p className="text-xs font-bold text-[var(--color-obsidian)]">12.4K</p>
                  <p className="text-[0.65rem] text-[var(--color-platinum-600)] uppercase tracking-wider">Followers</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--color-obsidian)]">864</p>
                  <p className="text-[0.65rem] text-[var(--color-platinum-600)] uppercase tracking-wider">Posts</p>
                </div>
              </div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -z-10 -top-6 -left-6 w-1/2 h-1/2 border-t-2 border-l-2 border-[var(--color-blush)] opacity-40"></div>
            <div className="absolute -z-10 -bottom-6 -right-6 w-1/2 h-1/2 border-b-2 border-r-2 border-[var(--color-blush)] opacity-40"></div>
          </motion.div>

          {/* Right Side: Newsletter Form */}
          <motion.div 
            className="flex flex-col justify-center max-w-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            style={{ willChange: "opacity" }}
          >
            <p className="section-eyebrow mb-4 text-[var(--color-blush-light)]">Newsletter</p>
            <h2 className="section-title mb-6 !text-[var(--color-ivory)]">Join the World of OM Diamonds</h2>
            <p className="section-subtitle !text-[var(--color-platinum)] mb-10">
              Subscribe to receive exclusive updates on rare diamond arrivals, private collections previews, and expert jewelry insights.
            </p>

            {isSubscribed ? (
              <div className="bg-[var(--color-obsidian-800)] p-8 border border-[var(--color-obsidian-700)] rounded-sm flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="w-12 h-12 bg-[var(--color-blush)]/20 rounded-full flex items-center justify-center text-[var(--color-blush-light)]">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-ivory)]">You&apos;re on the list</h4>
                  <p className="text-sm text-[var(--color-platinum-400)]">Thank you for joining our community.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                <div className="flex-grow">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    className="input-luxury w-full bg-[var(--color-obsidian-800)] border-[var(--color-obsidian-700)] text-[var(--color-white)] focus:border-[var(--color-blush)] placeholder:text-[var(--color-platinum-600)]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-luxury btn-gold min-w-[160px]">
                  <span>Subscribe</span>
                  <Send size={14} className="ml-2" />
                </button>
              </form>
            )}
            
            <p className="mt-8 text-[0.7rem] text-[var(--color-platinum-400)] italic font-light">
              By subscribing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
