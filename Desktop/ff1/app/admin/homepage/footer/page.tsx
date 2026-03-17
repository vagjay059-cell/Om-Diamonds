"use client";
import { useState } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { Mail, Phone, MapPin, Globe, CreditCard, ShieldCheck, BadgeCheck } from "lucide-react";

const initialData = {
  contact: {
    phone: "+1 (800) 555-0123",
    email: "hello@omdiamonds.com",
    whatsapp: "https://whatsapp.com"
  },
  offices: [
    { city: "New York", address: "580 Fifth Avenue, Suite 1200, New York, NY 10036" },
    { city: "London", address: "88-90 Hatton Garden, Fifth Floor, London EC1N 8PN" },
    { city: "Antwerp", address: "Hoveniersstraat 2, 2018 Antwerp, Belgium" }
  ],
  trustBadges: ["GIA Authorized Retailer", "IGI Certified Diamonds", "Secure Checkout", "Conflict-Free Guaranteed"]
};

export default function AdminFooterPage() {
  const [footer, setFooter] = useState(initialData);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Footer & Contact"
        description="Manage your office locations, contact details, and trust signatures."
        onSave={handleSave}
        onReset={() => setFooter(initialData)}
        saving={saving}
        saved={saved}
      />

      <div className="flex flex-col gap-10 mt-8">
        {/* ── Contact Info ── */}
        <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
           <h3 className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[var(--color-obsidian)] mb-6">Contact Channels</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)] flex items-center gap-2">
                        <Phone size={12} /> Phone Number
                    </label>
                    <input 
                        type="text" 
                        value={footer.contact.phone} 
                        onChange={(e) => setFooter({...footer, contact: {...footer.contact, phone: e.target.value}})}
                        className="input-luxury"
                    />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)] flex items-center gap-2">
                        <Mail size={12} /> Email Address
                    </label>
                    <input 
                        type="text" 
                        value={footer.contact.email} 
                        onChange={(e) => setFooter({...footer, contact: {...footer.contact, email: e.target.value}})}
                        className="input-luxury"
                    />
                </div>
           </div>
        </div>

        {/* ── Office Locations ── */}
        <AdminListEditor
          label="Office Locations"
          description="Global offices shown in the footer with addresses."
          items={footer.offices}
          addButtonLabel="Add Office"
          onAdd={() => setFooter({...footer, offices: [...footer.offices, { city: "", address: "" }]})}
          onRemove={(idx) => setFooter({...footer, offices: footer.offices.filter((_, i) => i !== idx)})}
          onReorder={(newOffices) => setFooter({...footer, offices: newOffices})}
          keyExtractor={(office) => office.city || office.address}
          renderItem={(office, idx) => (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">City Name</label>
                    <input 
                        type="text" 
                        value={office.city} 
                        onChange={(e) => {
                            const newOffices = [...footer.offices];
                            newOffices[idx].city = e.target.value;
                            setFooter({...footer, offices: newOffices});
                        }}
                        className="input-luxury font-bold"
                    />
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                    <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Full Address</label>
                    <div className="relative">
                        <MapPin size={12} className="absolute left-3 top-3 text-gray-400" />
                        <textarea 
                            value={office.address} 
                            onChange={(e) => {
                                const newOffices = [...footer.offices];
                                newOffices[idx].address = e.target.value;
                                setFooter({...footer, offices: newOffices});
                            }}
                            className="input-luxury pl-8 pt-2.5 text-xs resize-none"
                            rows={2}
                        />
                    </div>
                </div>
            </div>
          )}
        />

        {/* ── Trust Signatures ── */}
        <AdminListEditor
          label="Trust Signatures"
          description="Certification badges and security guarantees."
          items={footer.trustBadges}
          addButtonLabel="Add Signature"
          onAdd={() => setFooter({...footer, trustBadges: [...footer.trustBadges, "NEW BADGE"]})}
          onRemove={(idx) => setFooter({...footer, trustBadges: footer.trustBadges.filter((_, i) => i !== idx)})}
          onReorder={(newBadges) => setFooter({...footer, trustBadges: newBadges})}
          renderItem={(badge, idx) => (
            <div className="flex items-center gap-2 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm px-3 py-2 w-full">
                <BadgeCheck size={14} className="text-emerald-600 shrink-0" />
                <input 
                    type="text" 
                    value={badge}
                    onChange={(e) => {
                        const newBadges = [...footer.trustBadges];
                        newBadges[idx] = e.target.value;
                        setFooter({...footer, trustBadges: newBadges});
                    }}
                    className="bg-transparent border-none text-[10px] font-bold tracking-widest uppercase text-[var(--color-obsidian)] outline-none w-full"
                />
            </div>
          )}
        />
      </div>
    </div>
  );
}
