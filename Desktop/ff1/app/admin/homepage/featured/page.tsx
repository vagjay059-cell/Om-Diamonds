"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Gem, Trash2 } from "lucide-react";

interface FeaturedDiamond {
  id?: string;
  sku: string;
  shape: string;
  carat: number;
  color: string;
  clarity: string;
  price: number;
  image?: string;
}

const DEFAULTS: FeaturedDiamond[] = [
  { id: "d-1", sku: "RD-1520", shape: "Round",   carat: 1.52, color: "E", clarity: "VS1",  price: 8950 },
  { id: "d-2", sku: "OV-2010", shape: "Oval",    carat: 2.01, color: "F", clarity: "VVS2", price: 15400 },
  { id: "d-3", sku: "EM-1780", shape: "Emerald", carat: 1.78, color: "G", clarity: "VS2",  price: 9800 },
  { id: "d-4", sku: "CU-1300", shape: "Cushion", carat: 1.30, color: "D", clarity: "IF",   price: 11200 },
];

export default function AdminFeaturedPage() {
  const [diamonds, setDiamonds] = useState<FeaturedDiamond[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/diamonds?featured=true")
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.length) setDiamonds(data); else setDiamonds(DEFAULTS); })
      .catch(() => setDiamonds(DEFAULTS))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Mark these diamonds as featured by updating each one
      const results = await Promise.all(
        diamonds.map(d => 
          fetch(`/api/admin/diamonds`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...d, is_featured: true, is_available: true }),
          })
        )
      );
      if (results.every(r => r.ok)) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      } else alert("Some saves failed");
    } catch { alert("Save failed"); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading featured diamonds…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Featured Diamonds"
        description="Select specific stones to promote on the homepage spotlight."
        onSave={handleSave}
        onReset={() => setDiamonds(DEFAULTS)}
        saving={saving}
        saved={saved}
      />

      <div className="mt-8 flex flex-col gap-6">
        <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[var(--color-obsidian)]">Spotlight Selection</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {diamonds.map((stone, idx) => (
                    <div key={stone.id ?? idx} className="border border-[var(--color-platinum)] rounded-sm overflow-hidden group">
                        <div className="aspect-square bg-[var(--color-ivory-100)] relative flex items-center justify-center">
                             <svg viewBox="0 0 120 120" className="w-16 h-16 opacity-30" fill="none">
                               <polygon points="60,10 90,40 90,80 60,110 30,80 30,40" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                             </svg>
                             <button 
                                onClick={() => setDiamonds(diamonds.filter((_, i) => i !== idx))}
                                className="absolute top-2 right-2 p-1.5 bg-white shadow-md text-red-500 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity"
                             >
                                <Trash2 size={14} />
                             </button>
                        </div>
                        <div className="p-3">
                            <p className="text-[10px] font-bold text-[var(--color-blush)] uppercase tracking-wider">{stone.carat}ct {stone.shape}</p>
                            <p className="text-xs text-[var(--color-obsidian)] font-serif mt-0.5">{stone.color} · {stone.clarity}</p>
                            <p className="text-xs font-bold text-[var(--color-obsidian)] mt-2 font-mono">${stone.price.toLocaleString()}</p>
                        </div>
                    </div>
                ))}
            </div>

            {diamonds.length === 0 && (
                <div className="py-12 border-2 border-dashed border-[var(--color-platinum)] rounded-sm text-center">
                    <Gem size={24} className="mx-auto text-[var(--color-platinum-400)] mb-2" />
                    <p className="text-xs text-[var(--color-platinum-600)]">No diamonds selected for spotlight.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
