"use client";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Layers, 
  Type, 
  Grid, 
  CheckCircle2, 
  HelpCircle, 
  BookOpen, 
  MessageSquare, 
  Share2, 
  Dock,
  ArrowRight,
  ExternalLink
} from "lucide-react";

const sections = [
  {
    id: "hero",
    title: "Hero Slider",
    description: "Main intro slider with luxury imagery and CTAs.",
    icon: Layers,
    href: "/admin/homepage/hero",
    status: "Published",
    color: "bg-blue-500"
  },
  {
    id: "header",
    title: "Header & Nav",
    description: "Announcement bar, logo, and menu configuration.",
    icon: Type,
    href: "/admin/homepage/header",
    status: "Published",
    color: "bg-amber-500"
  },
  {
    id: "shapes",
    title: "Shapes Grid",
    description: "Navigation grid for diamond silhouettes.",
    icon: Grid,
    href: "/admin/homepage/shapes",
    status: "Published",
    color: "bg-emerald-500"
  },
  {
    id: "featured",
    title: "Featured Diamonds",
    description: "Curated selection of stones shown on front page.",
    icon: CheckCircle2,
    href: "/admin/homepage/featured",
    status: "Published",
    color: "bg-indigo-500"
  },
  {
    id: "trust-faq",
    title: "Trust & FAQ",
    description: "Why Us badges and FAQ accordion manager.",
    icon: HelpCircle,
    href: "/admin/homepage/trust-faq",
    status: "Published",
    color: "bg-rose-500"
  },
  {
    id: "education",
    title: "Education",
    description: "Featured blog cards and education teasers.",
    icon: BookOpen,
    href: "/admin/homepage/education",
    status: "Published",
    color: "bg-cyan-500"
  },
  {
    id: "reviews",
    title: "Client Stories",
    description: "Testimonial slider management.",
    icon: MessageSquare,
    href: "/admin/homepage/reviews",
    status: "Published",
    color: "bg-purple-500"
  },
  {
    id: "social",
    title: "Social & News",
    description: "Instagram grid and newsletter settings.",
    icon: Share2,
    href: "/admin/homepage/social",
    status: "Published",
    color: "bg-pink-500"
  },

];

export default function HomepageDashboard() {
  return (
    <div className="p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">Homepage Manager</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">Select a section to edit its content and visibility.</p>
        </div>
        <Link 
          href="/" 
          target="_blank"
          className="btn-luxury btn-outline flex items-center gap-2 py-2 px-4 text-xs font-bold tracking-widest uppercase"
        >
          View Live Store <ExternalLink size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link 
            key={section.id} 
            href={section.href}
            className="group bg-white border border-[var(--color-platinum)] rounded-sm p-6 hover:shadow-luxury transition-all duration-300 flex flex-col h-full"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-sm ${section.color} text-white`}>
                <section.icon size={20} />
              </div>
              <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-sm">
                {section.status}
              </span>
            </div>
            
            <h3 className="text-lg font-bold tracking-tight text-[var(--color-obsidian)] mb-2 group-hover:text-[var(--color-blush)] transition-colors">
              {section.title}
            </h3>
            
            <p className="text-xs text-[var(--color-platinum-600)] leading-relaxed mb-6 flex-grow">
              {section.description}
            </p>
            
            <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-[var(--color-obsidian)] pt-4 border-t border-[var(--color-platinum)]/50 group-hover:text-[var(--color-blush)] transition-colors">
              Manage Section <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
      
      {/* Quick Setup Status */}
      <div className="mt-12 p-8 bg-[var(--color-obsidian)] text-white rounded-sm overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight mb-4">Initial Content Migration Complete</h2>
            <p className="text-sm text-[var(--color-platinum-400)] leading-relaxed">
              We have automatically imported all current static content into these CMS managers. 
              You can now edit the homepage without touching any code. Changes are reflected in the store immediately.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-[var(--color-blush-light)]">100%</p>
              <p className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)] mt-1">Sections Migrated</p>
            </div>
            <div className="h-12 w-px bg-white/10 hidden md:block" />
            <div className="text-center">
              <p className="text-3xl font-bold text-[var(--color-blush-light)]">Pre-filled</p>
              <p className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)] mt-1">Database State</p>
            </div>
          </div>
        </div>
        
        {/* Decorative background icon */}
        <LayoutDashboard size={200} className="absolute -bottom-10 -right-10 text-white/5 pointer-events-none" />
      </div>
    </div>
  );
}
