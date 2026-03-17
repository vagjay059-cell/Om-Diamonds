"use client";
import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, Plus, Loader2 } from "lucide-react";
import { useComparisonStore } from "@/lib/store/store";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const defaultFooterLinks: Record<string, { label: string; href: string }[]> = {
  Diamonds: [
    { label: "Shop All Diamonds", href: "/diamonds" },
    { label: "Round Cut",         href: "/diamonds?shape=round" },
    { label: "Oval Cut",          href: "/diamonds?shape=oval" },
    { label: "Emerald Cut",       href: "/diamonds?shape=emerald" },
    { label: "Compare Diamonds",  href: "/compare" },
  ],
  Resources: [
    { label: "Our Story",         href: "/about" },
    { label: "Diamond Education", href: "/education" },
    { label: "Connect & Support", href: "/contact" },
  ],
  "Our Commitments": [
    { label: "Shipping Promise",      href: "/shipping" },
    { label: "Return & Exchange",     href: "/returns" },
    { label: "Terms of Trust",        href: "/terms" },
    { label: "Privacy & Protection",  href: "/privacy" },
  ],
};

export default function Footer() {
  const [activeMobileSection, setActiveMobileSection] = useState<string | null>(null);
  const [footerLinks, setFooterLinks] = useState(defaultFooterLinks);

  // Fetch footer settings client-side (since Footer lives in layout, not in the SSR page)
  useEffect(() => {
    fetch("/api/admin/footer")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data?.links) setFooterLinks(data.links);
      })
      .catch(() => {/* use defaults */});
  }, []);

  const toggleSection = (section: string) => {
    setActiveMobileSection(activeMobileSection === section ? null : section);
  };

  return (
    <footer className="bg-white text-[var(--color-obsidian)]">
      {/* Main */}
      <div className="container-luxury py-16 grid grid-cols-1 md:grid-cols-5 gap-y-6 md:gap-x-12">
        {/* Brand/Contact Section */}
        <div className="col-span-full md:col-span-2 flex flex-col gap-8 md:gap-6">
          <div className="flex flex-col gap-3">
            <h3 className="font-serif text-2xl md:text-2xl text-[var(--color-obsidian)] leading-tight">
              Need Help or Just <br className="md:hidden" />Want to Say Hi?
            </h3>
            <p className="text-sm text-[var(--color-obsidian-600)] leading-relaxed max-w-sm">
              Our diamond experts are here to assist with every step of your journey.
            </p>
          </div>

          {/* Mobile Quick Action Cards */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            <a 
              href="tel:+18005550123" 
              className="flex flex-col items-center justify-center gap-3 p-5 bg-[var(--color-ivory)] rounded-sm border border-[var(--color-platinum)] hover:border-[var(--color-blush)] transition-all active:scale-[0.98]"
            >
              <div className="p-2.5 bg-white rounded-full text-[var(--color-blush)] shadow-sm">
                <Phone size={18} />
              </div>
              <span className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[var(--color-obsidian)]">Call Us</span>
            </a>
            <a 
              href="mailto:hello@omdiamonds.com" 
              className="flex flex-col items-center justify-center gap-3 p-5 bg-[var(--color-ivory)] rounded-sm border border-[var(--color-platinum)] hover:border-[var(--color-blush)] transition-all active:scale-[0.98]"
            >
              <div className="p-2.5 bg-white rounded-full text-[var(--color-blush)] shadow-sm">
                <Mail size={18} />
              </div>
              <span className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[var(--color-obsidian)]">Email</span>
            </a>
            <a 
              href="https://whatsapp.com" 
              target="_blank"
              rel="noreferrer"
              className="col-span-2 flex items-center justify-center gap-4 p-4 bg-[#25D366]/5 rounded-sm border border-[#25D366]/20 hover:border-[#25D366] transition-all active:scale-[0.98]"
            >
              <MessageCircle size={18} className="text-[#25D366]" />
              <span className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[var(--color-obsidian)]">Chat on WhatsApp</span>
            </a>
          </div>

          <div className="flex flex-col gap-8 md:gap-6">
            {/* Office Locations */}
            <div className="flex flex-col gap-4">
              <h5 className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[var(--color-obsidian-600)] opacity-60">
                Global Offices
              </h5>
              <div className="grid grid-cols-1 gap-5 text-sm text-[var(--color-obsidian-700)]">
                <div className="flex items-start gap-3 p-4 md:p-0 bg-[var(--color-ivory)] md:bg-transparent rounded-sm border border-[var(--color-platinum)] md:border-none">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--color-blush)]" />
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-[0.7rem] uppercase tracking-wider">New York</span>
                    <span className="text-[0.8rem] opacity-80 leading-snug">5th Avenue, NY 10017</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 md:p-0 bg-[var(--color-ivory)] md:bg-transparent rounded-sm border border-[var(--color-platinum)] md:border-none">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--color-blush)]" />
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-[0.7rem] uppercase tracking-wider">London</span>
                    <span className="text-[0.8rem] opacity-80 leading-snug">Hatton Garden, EC1N 8LE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Contact Links */}
            <div className="hidden md:flex flex-col gap-4">
              <h5 className="text-[0.65rem] font-bold tracking-[0.15em] uppercase text-[var(--color-obsidian-600)] opacity-60">
                Direct Contact
              </h5>
              <div className="flex flex-col gap-3 text-sm text-[var(--color-obsidian-700)]">
                <a href="tel:+18005550123" className="flex items-center gap-2.5 hover:text-[var(--color-blush)] transition-colors group">
                  <div className="p-1.5 bg-[var(--color-ivory)] rounded-full group-hover:bg-[var(--color-blush-light)] transition-colors">
                    <Phone size={12} className="text-[var(--color-blush)] group-hover:text-white" />
                  </div>
                  +1 (800) 555-0123
                </a>
                <a href="mailto:hello@omdiamonds.com" className="flex items-center gap-2.5 hover:text-[var(--color-blush)] transition-colors group">
                  <div className="p-1.5 bg-[var(--color-ivory)] rounded-full group-hover:bg-[var(--color-blush-light)] transition-colors">
                    <Mail size={12} className="text-[var(--color-blush)] group-hover:text-white" />
                  </div>
                  hello@omdiamonds.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([section, links]) => {
          const isOpen = activeMobileSection === section;

          return (
            <div key={section} className="border-b border-[var(--color-obsidian)]/5 md:border-none pb-2 md:pb-0">
              {/* Mobile Header */}
              <button 
                onClick={() => toggleSection(section)}
                className="w-full flex items-center justify-between md:hidden py-2"
              >
                <h4 className="text-[0.85rem] font-bold tracking-[0.2em] uppercase text-[var(--color-blush)]">
                  {section}
                </h4>
                <motion.div
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Plus size={16} className="text-[var(--color-blush)]" />
                </motion.div>
              </button>

              {/* Desktop Header */}
              <h4 className="hidden md:block text-[0.85rem] font-bold tracking-[0.2em] uppercase text-[var(--color-blush)] mb-5">
                {section}
              </h4>

              {/* Collapsible Content */}
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden md:!h-auto md:!opacity-100"
              >
                <ul className="flex flex-col gap-3 mt-2 md:mt-0">
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href === "/compare" ? (
                        <Link
                          href={link.href}
                          onClick={(e) => {
                            e.preventDefault();
                            useComparisonStore.getState().onOpen();
                          }}
                          className="text-base text-[var(--color-obsidian-600)] hover:text-[var(--color-blush)] transition-colors text-left"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-base text-[var(--color-obsidian-600)] hover:text-[var(--color-blush)] transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Bottom */}
      <div className="border-t border-[var(--color-obsidian)]/5">
        <div className="container-luxury py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[0.7rem] text-[var(--color-obsidian-600)] tracking-wide">
            © {new Date().getFullYear()} OM Diamonds. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["GIA Authorized", "IGI Certified", "Secure Checkout", "SSL Encrypted"].map((badge) => (
              <span key={badge} className="text-[0.65rem] tracking-widest uppercase text-[var(--color-obsidian-600)]">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
