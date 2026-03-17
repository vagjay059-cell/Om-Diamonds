"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Gem, ShoppingBag, Users, Home, BookOpen, Search, LogOut, FileImage, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/admin",           icon: LayoutDashboard, label: "Dashboard" },
  { 
    href: "/admin/homepage",  
    icon: Home,            
    label: "Homepage CMS",
    subItems: [
      { href: "/admin/homepage/hero", label: "Hero Slider" },
      { href: "/admin/homepage/header", label: "Header & Nav" },
      { href: "/admin/homepage/shapes", label: "Shapes Grid" },
      { href: "/admin/homepage/trust-faq", label: "Trust & FAQ" },
      { href: "/admin/homepage/reviews", label: "Client Stories" },
      { href: "/admin/homepage/social", label: "Social & News" },

    ]
  },
  { 
    href: "/admin/diamonds",  
    icon: Gem,             
    label: "Diamonds",
    subItems: [
      { href: "/admin/diamonds", label: "All Diamonds" },
      { href: "/admin/diamonds/types", label: "Diamond Types" },
      { href: "/admin/diamonds/categories", label: "Diamond Categories" },
      { href: "/admin/diamonds/shapes", label: "Diamond Shapes" },
      { href: "/admin/diamonds/tags", label: "Diamond Tags" },
    ]
  },
  { href: "/admin/orders",    icon: ShoppingBag,     label: "Orders" },
  { href: "/admin/customers", icon: Users,           label: "Customers" },
  { href: "/admin/education", icon: BookOpen,        label: "Education Content" },
  { href: "/admin/seo",       icon: Search,          label: "SEO & URLs" },
  { href: "/admin/settings/currencies", icon: Gem,           label: "Currencies" },
  { href: "/admin/media",     icon: FileImage,       label: "Media Library" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Close sidebar on route change for mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[var(--color-ivory-100)] flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <header className="md:hidden bg-[var(--color-obsidian)] text-white p-4 flex items-center justify-between sticky top-0 z-50 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Menu 
            size={20} 
            className="cursor-pointer" 
            onClick={() => setIsSidebarOpen(true)} 
          />
          <p className="font-serif text-sm tracking-widest uppercase text-[var(--color-ivory)]">Admin</p>
        </div>
        <Link href="/" className="text-[10px] uppercase tracking-widest opacity-60">Back to Store</Link>
      </header>

      {/* Sidebar Overlay (Mobile) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/60 z-[60] md:hidden backdrop-blur-[2px]"
            />
            <motion.aside 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-64 bg-[var(--color-obsidian)] flex flex-col py-8 z-[70] md:hidden overflow-y-auto"
            >
              <SidebarContent pathname={pathname} onClose={() => setIsSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-60 bg-[var(--color-obsidian)] flex-col py-8 fixed top-0 left-0 bottom-0 z-40 overflow-y-auto">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Content */}
      <main className="flex-1 md:ml-60 min-h-screen transition-all">
        {children}
      </main>
    </div>
  );
}

function SidebarContent({ pathname, onClose }: { pathname: string; onClose?: () => void }) {
  return (
    <>
      {/* Brand */}
      <div className="px-6 mb-10 flex items-center justify-between">
        <p className="font-serif text-xl tracking-widest uppercase text-[var(--color-ivory)]">OM Diamonds</p>
        {onClose && (
          <X 
            size={20} 
            className="text-[var(--color-platinum-600)] cursor-pointer hover:text-white transition-colors" 
            onClick={onClose}
          />
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
          const Icon = item.icon;
          
          return (
            <div key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-sm mb-1 text-xs font-medium tracking-wide transition-colors ${
                  active
                    ? "bg-[var(--color-blush)] text-white"
                    : "text-[var(--color-platinum-600)] hover:text-[var(--color-ivory)] hover:bg-white/5"
                }`}
              >
                {Icon && <Icon size={15} />}
                {item.label}
              </Link>
              
              {item.subItems && active && (
                <div className="ml-8 mb-4 flex flex-col gap-1 border-l border-white/10 pl-4 mt-2">
                  {item.subItems.map((sub) => {
                    const subActive = pathname === sub.href;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className={`text-[11px] py-1.5 transition-colors ${
                          subActive 
                            ? "text-[var(--color-blush)] font-bold" 
                            : "text-[var(--color-platinum-600)] hover:text-[var(--color-ivory)]"
                        }`}
                      >
                        {sub.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 border-t border-white/10 pt-4 mt-6">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 text-xs text-[var(--color-platinum-600)] hover:text-[var(--color-ivory)] transition-colors rounded-sm hover:bg-white/5">
          <LogOut size={15} /> Back to Store
        </Link>
      </div>
    </>
  );
}
