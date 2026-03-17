"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, Scale, Plus, Minus } from "lucide-react";
import { useCartStore, useWishlistStore, useComparisonStore } from "@/lib/store/store";
import CartDrawer from "@/components/cart/CartDrawer";

import type { NavLink } from "@/lib/fetchCms";
import { useCurrencyStore, Currency } from "@/lib/store/currencyStore";
import { cmsCurrencyService } from "@/lib/cms/currencies";

interface NavbarProps {
  navLinks: NavLink[];
  logoSrc: string;
}

export default function Navbar({ navLinks, logoSrc }: NavbarProps) {
  const [scrollY,    setScrollY]    = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { 
    selectedCurrency: currency, 
    setCurrency, 
    availableCurrencies: currencies,
    setAvailableCurrencies
  } = useCurrencyStore();

  const languages = [
    { name: "English", code: "EN", flag: "https://flagcdn.com/w40/gb.png" },
    { name: "French",  code: "FR", flag: "https://flagcdn.com/w40/fr.png" },
    { name: "Arabic",  code: "AR", flag: "https://flagcdn.com/w40/ae.png" },
  ];

  const [language, setLanguage] = useState(languages[0]);
  const [showCurrency, setShowCurrency] = useState(false);
  const [mobileCurrencyOpen, setMobileCurrencyOpen] = useState(false);
  const [mobileLanguageOpen, setMobileLanguageOpen] = useState(false);
  const mountedRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  const cartCount       = useCartStore((s) => s.items.length);
  const comparisonCount = useComparisonStore((s) => s.ids.length);

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      setMounted(true);
      // Fetch available currencies
      cmsCurrencyService.getActiveCurrencies().then(data => {
        if (data.length > 0) {
          setAvailableCurrencies(data.map(c => ({
            code: c.code,
            symbol: c.symbol,
            rate: Number(c.rate),
            flag_url: c.flag_url || ""
          })));
        }
      });
    }
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, [setAvailableCurrencies]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrolled = scrollY > 20;

  return (
    <>
      <header
        className={`relative w-full z-50 transition-all duration-300 ${
          mounted && scrolled
            ? "bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            : "bg-[var(--color-ivory)]"
        }`}
      >
        <div className="container-luxury">
          {/* Row 1: Utils & Logo */}
          <div className="flex items-center justify-between pt-4 md:pt-5 pb-3 md:pb-1 border-b border-[var(--color-platinum)]/5">
            {/* Left side: Desktop (Search & Currency) | Mobile (Burger & Search) */}
            <div className="flex-1 flex items-center">
              {/* Desktop Search & Currency */}
              <div className="hidden md:flex items-center gap-10 text-[var(--color-obsidian)]">
                <button 
                  onClick={() => setSearchOpen(true)} 
                  className="flex items-center gap-3 group transition-opacity hover:opacity-70" 
                  aria-label="Search"
                >
                  <Search size={24} strokeWidth={2} />
                  <span className="hidden lg:inline text-[0.75rem] tracking-[0.2em] uppercase font-bold">Search</span>
                </button>

                <div className="relative">
                  <button 
                    onClick={() => setShowCurrency(!showCurrency)}
                    className="flex items-center gap-2.5 text-[0.75rem] tracking-[0.2em] uppercase font-bold transition-opacity hover:opacity-70"
                  >
                    {currency.flag_url && (
                      <Image 
                        src={currency.flag_url} 
                        alt="" 
                        width={20}
                        height={14}
                        className="object-cover rounded-[1px] shadow-sm" 
                        unoptimized
                      />
                    )}
                    <span>{currency.code}</span>
                    <ChevronDown size={14} className={`transition-transform ${showCurrency ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {showCurrency && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute top-full left-0 mt-4 bg-white border border-[var(--color-platinum)] shadow-luxury-lg py-4 min-w-[140px] z-50 rounded-sm"
                      >
                        {currencies.map((c) => (
                          <button
                            key={c.code}
                            onClick={() => { setCurrency(c); setShowCurrency(false); }}
                            className={`flex items-center gap-4 w-full text-left px-6 py-2.5 text-[0.75rem] tracking-widest font-bold transition-colors hover:bg-[var(--color-ivory)] ${currency.code === c.code ? "text-[var(--color-obsidian)] bg-[var(--color-ivory)]" : "text-[var(--color-obsidian-600)]"}`}
                          >
                            {c.flag_url && (
                              <Image 
                                src={c.flag_url} 
                                alt={c.code} 
                                width={20}
                                height={14}
                                className="object-cover rounded-[1px] shadow-sm" 
                                unoptimized
                              />
                            )}
                            <span>{c.code}</span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Mobile Burger Menu & Search */}
              <div className="md:hidden flex items-center gap-2 text-[var(--color-obsidian)]">
                <button
                  className="flex items-center justify-center transition-opacity hover:opacity-70"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Menu"
                >
                  {mobileOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
                <button 
                  onClick={() => setSearchOpen(true)} 
                  className="flex items-center justify-center transition-opacity hover:opacity-70" 
                  aria-label="Search"
                >
                  <Search size={24} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Center: Logo */}
            <Link href="/" className="px-0 md:px-8 absolute md:static left-1/2 -translate-x-1/2 md:translate-x-0 w-auto">
              <Image 
                src={logoSrc} 
                alt="OM Diamonds" 
                width={220}
                height={64}
                className="w-[180px] max-w-[50vw] h-auto md:w-auto md:h-12 lg:h-16 object-contain"
                priority
                unoptimized
              />
            </Link>

            {/* Right side: Desktop (Icons) | Mobile (Wishlist & Cart) */}
            <div className="flex items-center justify-end gap-3 md:gap-8 flex-1 text-[var(--color-obsidian)]">
              {/* Account icon (Desktop Only) */}
              <Link href="/login" className="hidden md:flex transition-opacity hover:opacity-70" aria-label="Account">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </Link>

              {/* Wishlist (Desktop & Mobile) */}
              <Link href="/wishlist" className="transition-opacity hover:opacity-70" aria-label="Wishlist">
                <Heart size={24} strokeWidth={2} />
              </Link>

              {/* Cart (Desktop & Mobile) */}
              <button 
                onClick={() => useCartStore.getState().onOpen()} 
                className="relative transition-opacity hover:opacity-70" 
                aria-label="Cart"
              >
                <ShoppingBag size={24} strokeWidth={2} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[var(--color-obsidian)] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Row 2: Navigation Categories (Desktop Only) */}
          <div className="hidden md:flex items-center justify-center h-12">
            <nav className="flex items-center gap-12">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative group py-2"
                  onMouseEnter={() => link.mega && link.mega.length > 0 && setActiveMenu(link.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-[0.85rem] font-semibold tracking-[0.25em] uppercase text-[var(--color-obsidian)] hover:text-[var(--color-blush)] transition-colors duration-200"
                  >
                    {link.label}
                    {link.mega && link.mega.length > 0 && <ChevronDown size={12} className={`mt-0.5 transition-transform duration-200 ${activeMenu === link.label ? "rotate-180" : ""}`} />}
                  </Link>

                  {/* Mega dropdown */}
                  <AnimatePresence>
                    {link.mega && link.mega.length > 0 && activeMenu === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-52 bg-white border border-[var(--color-platinum)] shadow-luxury-lg rounded-sm py-2 z-50 mt-1"
                      >
                        {link.mega.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="block px-5 py-2 text-[0.65rem] tracking-widest text-[var(--color-obsidian-600)] hover:text-[var(--color-blush)] hover:bg-[var(--color-ivory)] transition-colors font-semibold uppercase"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="md:hidden fixed inset-0 bg-black/40 z-[55] backdrop-blur-[2px]"
              />
              {/* Menu Drawer */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 28, stiffness: 220 }}
                className="md:hidden fixed inset-y-0 left-0 w-[80%] z-[60] bg-[var(--color-ivory)] shadow-luxury-2xl overflow-y-auto"
              >
                <nav className="px-6 pt-8 pb-24 flex flex-col min-h-full">
                  {/* Selectors (Currency & Language) */}
                  <div className="flex justify-between gap-3 mb-8">
                    {/* Currency Dropdown */}
                    <div className="relative w-1/2">
                      <button 
                        onClick={() => { setMobileCurrencyOpen(!mobileCurrencyOpen); setMobileLanguageOpen(false); }}
                        className="flex items-center justify-between w-full px-4 py-3 bg-white/50 border border-[var(--color-platinum)]/20 rounded-sm text-[0.65rem] font-bold tracking-widest uppercase"
                      >
                        <div className="flex items-center gap-2">
                          {currency.flag_url && (
                            <Image src={currency.flag_url} alt="" width={16} height={10} className="object-cover rounded-[1px]" unoptimized />
                          )}
                          <span>{currency.code}</span>
                        </div>
                        <ChevronDown size={14} className={`transition-transform duration-300 ${mobileCurrencyOpen ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {mobileCurrencyOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="absolute top-full left-0 right-0 z-50 overflow-hidden border border-[var(--color-platinum)]/20 rounded-sm bg-white mt-1 shadow-luxury-lg"
                          >
                            {currencies.map((c) => (
                              <button
                                key={c.code}
                                onClick={() => { setCurrency(c); setMobileCurrencyOpen(false); }}
                                className={`flex items-center gap-3 w-full text-left px-4 py-2.5 text-[0.6rem] tracking-widest font-bold transition-colors ${currency.code === c.code ? "bg-[var(--color-ivory)] text-[var(--color-obsidian)]" : "text-[var(--color-obsidian-600)] hover:bg-[var(--color-ivory)]"}`}
                              >
                                {c.flag_url && (
                                  <Image src={c.flag_url} alt="" width={16} height={10} className="object-cover rounded-[1px]" unoptimized />
                                )}
                                <span>{c.code}</span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Language Dropdown */}
                    <div className="relative w-1/2">
                      <button 
                        onClick={() => { setMobileLanguageOpen(!mobileLanguageOpen); setMobileCurrencyOpen(false); }}
                        className="flex items-center justify-between w-full px-4 py-3 bg-white/50 border border-[var(--color-platinum)]/20 rounded-sm text-[0.65rem] font-bold tracking-widest uppercase"
                      >
                        <div className="flex items-center gap-2">
                          <span>{language.name}</span>
                        </div>
                        <ChevronDown size={14} className={`transition-transform duration-300 ${mobileLanguageOpen ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {mobileLanguageOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="absolute top-full left-0 right-0 z-50 overflow-hidden border border-[var(--color-platinum)]/20 rounded-sm bg-white mt-1 shadow-luxury-lg"
                          >
                            {languages.map((l) => (
                              <button
                                key={l.code}
                                onClick={() => { setLanguage(l); setMobileLanguageOpen(false); }}
                                className={`flex items-center gap-3 w-full text-left px-4 py-2.5 text-[0.6rem] tracking-widest font-bold transition-colors ${language.code === l.code ? "bg-[var(--color-ivory)] text-[var(--color-obsidian)]" : "text-[var(--color-obsidian-600)] hover:bg-[var(--color-ivory)]"}`}
                              >
                                <span>{l.name}</span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Category Nav Links (TOP) */}
                  <div className="flex flex-col">
                    {navLinks.map((link) => {
                      const isExpanded = expandedMobileMenu === link.label;
                      return (
                        <div key={link.label} className="border-b-2 border-[var(--color-platinum)]/30 py-2.5">
                          <div className="flex items-center justify-between">
                            <Link
                              href={link.href}
                              className="text-lg font-serif tracking-wide text-[var(--color-obsidian)] hover:text-[var(--color-blush)] transition-colors"
                              onClick={() => setMobileOpen(false)}
                            >
                              {link.label}
                            </Link>
                            {link.mega && link.mega.length > 0 && (
                              <button
                                onClick={() => setExpandedMobileMenu(isExpanded ? null : link.label)}
                                className="p-2 text-[var(--color-obsidian-600)] hover:text-[var(--color-blush)] transition-colors"
                              >
                                {isExpanded ? <Minus size={20} /> : <Plus size={20} />}
                              </button>
                            )}
                          </div>
                          
                          {link.mega && (
                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="flex flex-col gap-3 mt-4 ml-2 pl-4 border-l border-[var(--color-platinum)]/20">
                                    {link.mega.map((item) => (
                                      <Link
                                        key={item.label}
                                        href={item.href}
                                        className="text-[0.7rem] tracking-[0.15em] uppercase font-bold text-[var(--color-obsidian-600)] hover:text-[var(--color-blush)]"
                                        onClick={() => setMobileOpen(false)}
                                      >
                                        {item.label}
                                      </Link>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Account / Login (MIDDLE/BOTTOM) */}
                  <div className="mt-12 pt-8 border-t border-[var(--color-platinum)]/20">
                    <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-luxury py-4 text-center bg-[var(--color-obsidian)] text-white text-[0.7rem] font-bold tracking-widest uppercase w-full block">
                      Account / Sign In
                    </Link>
                  </div>

                  <p className="text-center text-[0.55rem] text-[var(--color-platinum-600)] tracking-widest uppercase mt-10">OM Diamonds — Luxury Loose Diamonds</p>
                </nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-white w-full max-w-2xl mx-4 rounded-sm shadow-luxury-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-6 py-4 border-b border-[var(--color-platinum)]">
                <Search size={18} className="text-[var(--color-platinum-600)]" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search by shape, carat, color..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      window.location.href = `/diamonds?q=${searchQuery}`;
                      setSearchOpen(false);
                    }
                  }}
                  className="flex-1 outline-none text-sm font-sans text-[var(--color-obsidian)] placeholder-[var(--color-platinum-600)]"
                />
                <button onClick={() => setSearchOpen(false)} className="text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]">
                  <X size={18} />
                </button>
              </div>
              <div className="px-6 py-4">
                <p className="text-xs text-[var(--color-platinum-600)] uppercase tracking-widest mb-3">Popular Shapes</p>
                <div className="flex flex-wrap gap-2">
                  {["Round","Oval","Emerald","Cushion","Princess"].map((s) => (
                    <Link
                      key={s}
                      href={`/diamonds?shape=${s.toLowerCase()}`}
                      onClick={() => setSearchOpen(false)}
                      className="text-xs px-3 py-1.5 border border-[var(--color-platinum)] rounded-sm hover:border-[var(--color-blush)] hover:text-[var(--color-blush)] transition-colors"
                    >
                      {s}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer />
    </>
  );
}
