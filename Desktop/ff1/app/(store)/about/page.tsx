import Link from "next/link";
import { Award, Shield, Globe, Gem } from "lucide-react";
import { withMinDelay } from "@/lib/fetchCms";

export default async function AboutPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container-luxury">
          <p className="section-eyebrow">Established Excellence</p>
          <h1 className="tracking-tight">Our Legacy</h1>
          <p className="hero-description">
            Crafting the future of luxury with ethically sourced, world-class diamonds and unparalleled transparency.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="section-eyebrow text-center lg:text-left">The OM Standard</p>
              <h2 className="font-serif text-4xl font-light text-[var(--color-obsidian)] leading-tight text-center lg:text-left">
                Redefining the Diamond <br /> Buying Experience
              </h2>
            </div>
            <div className="text-base text-[var(--color-platinum-600)] leading-relaxed space-y-4">
              <p>
                Founded with a vision to bring absolute clarity to the diamond industry, OM Diamonds stands as a beacon of trust and quality. We believe that every diamond tells a story, and that story should be as pure as the stone itself.
              </p>
              <p>
                Our curated collection of GIA and IGI certified diamonds is hand-selected by master gemologists. We cut out the middlemen to provide you with direct access to the world's finest stones, ensuring that your investment is both beautiful and brilliant.
              </p>
            </div>
            <div className="pt-4">
              <Link href="/diamonds" className="btn-luxury btn-primary">Discover the Collection</Link>
            </div>
          </div>
          <div className="relative aspect-square">
            <div className="absolute -inset-4 bg-[var(--color-platinum-100)] -z-10" />
            <img 
              src="/images/hero/hero_1.png" 
              alt="Diamond Craftsmanship" 
              className="w-full h-full object-cover shadow-2xl" 
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white border-y border-[var(--color-platinum)]">
        <div className="container-luxury text-center mb-16">
          <p className="section-eyebrow mb-4">Our Values</p>
          <h2 className="font-serif text-4xl font-light text-[var(--color-obsidian)]">Built on Trust</h2>
        </div>
        <div className="container-luxury grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: <Award size={32} />, title: "Certified Quality", desc: "Every diamond is independently verified by GIA or IGI." },
            { icon: <Shield size={32} />, title: "Ethical Sourcing", desc: "Adhering strictly to the Kimberley Process for conflict-free stones." },
            { icon: <Globe size={32} />, title: "Global Presence", desc: "Insured, secure shipping to clients in over 120 countries." },
            { icon: <Gem size={32} />, title: "Expert Guidance", desc: "Direct access to certified gemologists for personalized advice." }
          ].map((v, i) => (
            <div key={i} className="flex flex-col items-center text-center p-8 bg-[var(--color-ivory-50)] rounded-sm border border-[var(--color-platinum)] hover:border-[var(--color-blush)] transition-colors">
              <div className="text-[var(--color-blush)] mb-6">{v.icon}</div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-3">{v.title}</h4>
              <p className="text-xs text-[var(--color-platinum-600)] leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
