import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { withMinDelay } from "@/lib/fetchCms";
import ContactForm from "@/components/contact/ContactForm";

export default async function ContactPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Header */}
      <section className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Connect With Our Experts</p>
          <h1>Contact Us</h1>
          <p className="hero-description mx-auto">
            Whether you&apos;re looking for expert diamond advice or need assistance with an existing order, our team of certiifed gemologists is here to help.
          </p>
        </div>
      </section>

      <section className="container-luxury mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-6">
          <h3 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-6">Get in Touch</h3>
          
          <ContactCard 
            icon={<Phone size={20} />} 
            title="Call Us" 
            content="+1 (800) 555-0123" 
            sub="Available 24/7 for diamond advice."
            link="tel:+18005550123"
          />
          
          <ContactCard 
            icon={<Mail size={20} />} 
            title="Email" 
            content="hello@omdiamonds.com" 
            sub="We typically respond within 12 hours."
            link="mailto:hello@omdiamonds.com"
          />

          <ContactCard 
            icon={<MessageCircle size={20} />} 
            title="WhatsApp" 
            content="Chat with a Gemologist" 
            sub="+1 (555) 987-6543"
            link="#"
          />
        </div>

        {/* Form */}
        <ContactForm />
      </section>

      {/* Global Presence */}
      <section className="container-luxury py-24">
        <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1 space-y-6">
                <p className="section-eyebrow text-center md:text-left">Visit Us</p>
                <h2 className="font-serif text-3xl font-light text-[var(--color-obsidian)] text-center md:text-left">Global Presence</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                        <h4 className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-2 flex items-center gap-2">
                            <MapPin size={12} className="text-[var(--color-blush)]" /> New York
                        </h4>
                        <p className="text-xs text-[var(--color-platinum-600)] leading-relaxed">
                            Luxury Tower, 5th Avenue<br />
                            New York, NY 10017
                        </p>
                    </div>
                    <div>
                        <h4 className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-2 flex items-center gap-2">
                            <MapPin size={12} className="text-[var(--color-blush)]" /> London
                        </h4>
                        <p className="text-xs text-[var(--color-platinum-600)] leading-relaxed">
                            Precious Gems Row, Hatton Garden<br />
                            London, EC1N 8LE
                        </p>
                    </div>
                </div>
            </div>
            <div className="flex-1 w-full bg-white border border-[var(--color-platinum)] p-8 rounded-sm">
                <div className="flex items-center gap-4 mb-6">
                    <Clock size={20} className="text-[var(--color-blush)]" />
                    <h3 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)]">Hours of Operation</h3>
                </div>
                <div className="space-y-3 text-xs text-[var(--color-platinum-600)]">
                    <div className="flex justify-between pb-2 border-b border-[var(--color-platinum)]/50">
                        <span>Monday — Friday</span>
                        <span>24 Hours</span>
                    </div>
                    <div className="flex justify-between pb-2 border-b border-[var(--color-platinum)]/50">
                        <span>Saturday</span>
                        <span>8AM — 10PM EST</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Sunday</span>
                        <span>10AM — 6PM EST</span>
                    </div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({ icon, title, content, sub, link }: any) {
  return (
    <a href={link} className="flex gap-4 p-5 bg-white border border-[var(--color-platinum)] rounded-sm group hover:border-[var(--color-blush)] transition-all">
      <div className="text-[var(--color-blush)] p-3 bg-[var(--color-ivory-100)] rounded-full group-hover:bg-[var(--color-blush)] group-hover:text-white transition-colors h-fit">
        {icon}
      </div>
      <div>
        <h4 className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)] mb-1">{title}</h4>
        <p className="text-sm font-bold text-[var(--color-obsidian)] mb-1">{content}</p>
        <p className="text-[10px] text-[var(--color-platinum-400)]">{sub}</p>
      </div>
    </a>
  );
}
