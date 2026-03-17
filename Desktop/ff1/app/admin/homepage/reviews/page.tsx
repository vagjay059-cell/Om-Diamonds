"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { Star } from "lucide-react";

const DEFAULTS = [
  { name: "Sarah M.", location: "New York, NY", rating: 5, text: "The diamond I received was absolutely breathtaking. Exceptional service from start to finish.", stone: "2.01ct Round, D/VS1" },
  { name: "David T.", location: "London, UK", rating: 5, text: "I was hesitant to buy such a significant item online, but the GIA certification and expert support gave me total confidence.", stone: "1.52ct Oval, E/VVS2" },
  { name: "Elena R.", location: "Milan, Italy", rating: 5, text: "Beautiful experience. The custom setting process was seamless and the final ring exceeded my expectations.", stone: "0.95ct Pear, G/SI1" },
];

interface Review { id?: string; name: string; location: string; rating: number; text: string; stone: string }

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/reviews")
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.length) setReviews(data); else setReviews(DEFAULTS); })
      .catch(() => setReviews(DEFAULTS))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/reviews", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reviews.map(({ id, ...rest }) => rest)),
      });
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
      else alert("Save failed");
    } catch { alert("Save failed"); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading reviews…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Client Stories"
        description="Manage the testimonial slider and ratings shown on your homepage."
        onSave={handleSave}
        onReset={() => setReviews(DEFAULTS)}
        saving={saving}
        saved={saved}
      />

      <div className="mt-8">
        <AdminListEditor
          label="Testimonials"
          description="Ensure these stories reflect the excellence of your service."
          items={reviews}
          addButtonLabel="Add Story"
          onAdd={() => setReviews([...reviews, { name: "", location: "", rating: 5, text: "", stone: "" }])}
          onRemove={(idx) => setReviews(reviews.filter((_, i) => i !== idx))}
          onReorder={setReviews}
          keyExtractor={(r) => r.name || r.text}
          renderItem={(review, idx) => (
            <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Client Name</label>
                        <input type="text" value={review.name} onChange={(e) => { const n = [...reviews]; n[idx] = { ...n[idx], name: e.target.value }; setReviews(n); }} className="input-luxury" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Location</label>
                        <input type="text" value={review.location} onChange={(e) => { const n = [...reviews]; n[idx] = { ...n[idx], location: e.target.value }; setReviews(n); }} className="input-luxury" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Purchased Item</label>
                        <input type="text" value={review.stone} onChange={(e) => { const n = [...reviews]; n[idx] = { ...n[idx], stone: e.target.value }; setReviews(n); }} className="input-luxury font-serif italic text-xs" placeholder="e.g., 2.01ct Round" />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)] flex items-center justify-between">
                        Testimonial Text
                        <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map(s => (
                                <Star key={s} size={10} className={s <= review.rating ? "fill-[var(--color-blush)] text-[var(--color-blush)]" : "text-[var(--color-platinum-300)]"} />
                            ))}
                        </div>
                    </label>
                    <textarea value={review.text} onChange={(e) => { const n = [...reviews]; n[idx] = { ...n[idx], text: e.target.value }; setReviews(n); }} className="input-luxury text-sm leading-relaxed min-h-[80px]" rows={3} />
                </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
