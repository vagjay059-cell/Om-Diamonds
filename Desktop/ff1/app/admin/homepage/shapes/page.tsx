"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { ImageIcon, Maximize, Eye, EyeOff } from "lucide-react";
import Link from "next/link";

const DEFAULTS = [
  { name: "Round", slug: "round", image: "/images/shapes/round.png", scale: 0.95 },
  { name: "Oval", slug: "oval", image: "/images/shapes/oval.png", scale: 1.15 },
  { name: "Emerald", slug: "emerald", image: "/images/shapes/emerald.png", scale: 1.05 },
  { name: "Cushion", slug: "cushion", image: "/images/shapes/Cushion.png", scale: 1.0 },
  { name: "Princess", slug: "princess", image: "/images/shapes/princess.png", scale: 1.15 },
  { name: "Pear", slug: "pear", image: "/images/shapes/pear.png", scale: 1.1 },
  { name: "Radiant", slug: "radiant", image: "/images/shapes/Radiant.png", scale: 1.1 },
  { name: "Asscher", slug: "asscher", image: "/images/shapes/asscher.png", scale: 1.05 },
  { name: "Marquise", slug: "marquise", image: "/images/shapes/marquise.png", scale: 1.25 },
];

interface Shape { 
  id?: string; 
  name: string; 
  slug: string; 
  image: string; 
  scale: number;
  is_active: boolean;
  show_on_homepage: boolean;
}

export default function AdminShapesPage() {
  const [shapes, setShapes] = useState<Shape[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/shapes")
      .then(r => r.ok ? r.json() : null)
      .then(data => { 
        if (data?.length) {
          setShapes(data);
        } else {
          setShapes(DEFAULTS.map(d => ({ ...d, is_active: true, show_on_homepage: true }))); 
        } 
      })
      .catch(() => setShapes(DEFAULTS.map(d => ({ ...d, is_active: true, show_on_homepage: true }))))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = shapes.map((s, i) => ({ 
        ...s, 
        sort_order: i + 1,
        is_active: s.is_active ?? true,
        show_on_homepage: s.show_on_homepage ?? false
      }));
      const res = await fetch("/api/admin/shapes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) { 
        const updated = await res.json();
        setShapes(updated);
        setSaved(true); 
        setTimeout(() => setSaved(false), 3000); 
      }
      else {
        const err = await res.json();
        alert(`Save failed: ${err.error || 'Unknown error'}`);
      }
    } catch { alert("Save failed due to a network error"); }
    finally { setSaving(false); }
  };

  const handleShapeUpload = async (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);
      
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        const n = [...shapes];
        n[idx] = { ...n[idx], image: data.url };
        setShapes(n);
      } else {
        alert("Upload failed.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("An error occurred during upload.");
    }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading shapes…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Shapes Grid Editor"
        description="Manage the diamond silhouettes. New shapes are hidden from the homepage grid by default."
        onSave={handleSave}
        onReset={() => setShapes(DEFAULTS.map(d => ({ ...d, is_active: true, show_on_homepage: true })))}
        saving={saving}
        saved={saved}
      />

      <div className="mt-8">
        <AdminListEditor
          label="Diamond Shapes"
          description="Drag to reorder. Shapes must be 'Enabled' to have a page, and 'Show on Homepage' to appear in the grid."
          items={shapes}
          onAdd={() => setShapes([...shapes, { name: "", slug: "", image: "", scale: 1.0, is_active: true, show_on_homepage: false }])}
          onRemove={(idx) => setShapes(shapes.filter((_, i) => i !== idx))}
          onReorder={setShapes}
          keyExtractor={(shape, idx) => shape.id || `new-${idx}`}
          renderItem={(shape, idx) => (
            <div className="flex gap-6 items-center">
              <div className="w-20 h-20 bg-[var(--color-ivory-100)] rounded-sm flex items-center justify-center p-2 border border-[var(--color-platinum)] group-hover:border-[var(--color-blush)] transition-colors">
                {shape.image ? (
                   <img src={shape.image} alt="" className="w-full h-full object-contain" style={{ scale: shape.scale }} />
                ) : (
                   <ImageIcon className="text-[var(--color-platinum-400)]" size={24} />
                )}
              </div>
              
              <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Shape Name</label>
                  <input type="text" value={shape.name} onChange={(e) => { const n = [...shapes]; n[idx] = { ...n[idx], name: e.target.value }; setShapes(n); }} className="input-luxury" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Slug</label>
                  <input type="text" value={shape.slug} onChange={(e) => { const n = [...shapes]; n[idx] = { ...n[idx], slug: e.target.value }; setShapes(n); }} className="input-luxury font-mono" />
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Grid Visibility</label>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer group/toggle">
                    <div 
                      onClick={() => { 
                        const n = [...shapes]; 
                        n[idx] = { ...n[idx], show_on_homepage: !shape.show_on_homepage }; 
                        setShapes(n); 
                      }}
                      className={`w-8 h-4 rounded-full relative transition-colors ${shape.show_on_homepage ? 'bg-[var(--color-blush)]' : 'bg-gray-300'}`}
                    >
                      <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${shape.show_on_homepage ? 'left-4.5' : 'left-0.5'}`} style={{ left: shape.show_on_homepage ? '1.125rem' : '0.125rem' }} />
                    </div>
                    <span className="text-[10px] uppercase font-semibold text-[var(--color-platinum-600)]">
                      {shape.show_on_homepage ? 'Showing' : 'Hidden'}
                    </span>
                  </label>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)] flex justify-between">
                    Scale Correction
                    <span className="text-[var(--color-blush)] font-bold">{shape.scale.toFixed(2)}x</span>
                  </label>
                  <div className="flex items-center gap-3 mt-1">
                    <Maximize size={12} className="text-[var(--color-platinum-400)]" />
                    <input type="range" min="0.5" max="1.5" step="0.05" value={shape.scale} onChange={(e) => { const n = [...shapes]; n[idx] = { ...n[idx], scale: parseFloat(e.target.value) }; setShapes(n); }} className="flex-grow accent-[var(--color-blush)]" />
                  </div>
                </div>

                <div className="flex flex-col gap-1 col-span-full">
                   <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Image Path</label>
                   <div className="flex gap-2">
                     <input type="text" value={shape.image} onChange={(e) => { const n = [...shapes]; n[idx] = { ...n[idx], image: e.target.value }; setShapes(n); }} className="input-luxury font-mono text-[10px] flex-grow" placeholder="/images/shapes/round.png" />
                     <label className="btn-luxury btn-outline py-2 px-3 text-[10px] flex items-center gap-2 cursor-pointer transition-colors hover:bg-[var(--color-obsidian)] hover:text-white shrink-0">
                       <ImageIcon size={14} /> Upload
                       <input 
                         type="file" 
                         accept="image/*" 
                         onChange={(e) => handleShapeUpload(idx, e)} 
                         className="hidden" 
                       />
                     </label>
                   </div>
                </div>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
