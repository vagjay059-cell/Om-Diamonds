"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { ImageIcon } from "lucide-react";

const DEFAULTS = [
  { category: "Buying Guide", title: "Understanding the 4Cs: A Comprehensive Journey", excerpt: "The 4Cs — Cut, Color, Clarity, and Carat — are the universal standard for diamond quality.", image: "/images/education/4cs-guide.png", link: "/education/4cs-guide" },
  { category: "Gemology", title: "Natural vs. Lab-Grown Diamonds", excerpt: "Explore the technical differences, environmental impact, and long-term value between natural and lab-grown stones.", image: "/images/education/natural-vs-lab.png", link: "/education/natural-vs-lab" },
  { category: "History & Cut", title: "The Evolution of Diamond Cuts", excerpt: "From the ancient Point Cut to the modern Brilliant, discover how cutting techniques have evolved.", image: "/images/education/diamond-cuts.png", link: "/education/diamond-cuts" },
];

interface Post { id?: string; category: string; title: string; excerpt: string; image: string; link: string }

export default function AdminEducationPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/education")
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (data?.length) setPosts(data); else setPosts(DEFAULTS); })
      .catch(() => setPosts(DEFAULTS))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = posts.map((p, i) => ({ ...p, sort_order: i + 1 }));
      const res = await fetch("/api/admin/education", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
      else alert("Save failed");
    } catch { alert("Save failed"); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading education data…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Education Center"
        description="Select and configure the education teaser cards shown on the homepage."
        onSave={handleSave}
        onReset={() => setPosts(DEFAULTS)}
        saving={saving}
        saved={saved}
      />

      <div className="mt-8">
        <AdminListEditor
          label="Featured Articles"
          description="These cards promote your educational content to new visitors."
          items={posts}
          addButtonLabel="Add Article"
          onAdd={() => setPosts([...posts, { category: "", title: "", excerpt: "", image: "", link: "" }])}
          onRemove={(idx) => setPosts(posts.filter((_, i) => i !== idx))}
          onReorder={setPosts}
          keyExtractor={(post) => post.title || post.link}
          renderItem={(post, idx) => (
            <div className="flex gap-6">
                <div className="w-32 h-32 bg-[var(--color-ivory-100)] rounded-sm overflow-hidden flex-shrink-0 border border-[var(--color-platinum)]">
                    {post.image ? (
                        <img src={post.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-[var(--color-platinum-400)]">
                            <ImageIcon size={24} />
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-2 gap-4 flex-grow">
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Category</label>
                        <input type="text" value={post.category} onChange={(e) => { const n = [...posts]; n[idx] = { ...n[idx], category: e.target.value }; setPosts(n); }} className="input-luxury" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Internal Link</label>
                        <input type="text" value={post.link} onChange={(e) => { const n = [...posts]; n[idx] = { ...n[idx], link: e.target.value }; setPosts(n); }} className="input-luxury font-mono" />
                    </div>
                    <div className="flex flex-col gap-1 col-span-2">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Title</label>
                        <input type="text" value={post.title} onChange={(e) => { const n = [...posts]; n[idx] = { ...n[idx], title: e.target.value }; setPosts(n); }} className="input-luxury font-serif text-lg" />
                    </div>
                    <div className="flex flex-col gap-1 col-span-2">
                        <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Excerpt</label>
                        <textarea value={post.excerpt} onChange={(e) => { const n = [...posts]; n[idx] = { ...n[idx], excerpt: e.target.value }; setPosts(n); }} className="input-luxury text-xs resize-none" rows={2} />
                    </div>
                </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
