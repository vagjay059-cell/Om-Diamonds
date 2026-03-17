"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Info } from "lucide-react";
import type { DiamondCategory } from "@/types/diamond";
import SingleImageUploader from "@/components/admin/SingleImageUploader";

export default function EditDiamondCategoryPage() {
  const router = useRouter();
  const { id } = useParams();
  const isNew = id === "new";
  
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<Partial<DiamondCategory>>({
    name: "",
    slug: "",
    is_enabled: true,
    meta_title: "",
    meta_description: "",
    hero_title: "",
    hero_description: "",
  });

  useEffect(() => {
    if (!isNew) {
      const fetchCategory = async () => {
        try {
          const res = await fetch(`/api/admin/diamonds/categories/${id}`);
          if (res.ok) {
            setForm(await res.json());
          } else {
            alert("Category not found");
            router.push("/admin/diamonds/categories");
          }
        } catch (error) {
          console.error("Failed to load category", error);
        } finally {
          setLoading(false);
        }
      };
      fetchCategory();
    }
  }, [id, isNew, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => {
      const next = { ...prev, [name]: value };
      // Auto-generate slug from name if new and slug hasn't been manually touched
      if (name === "name" && isNew) {
        const currentAutoSlug = (prev.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        if (!prev.slug || prev.slug === currentAutoSlug) {
          next.slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        }
      }
      return next;
    });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name?.trim()) newErrors.name = "Name is required";
    if (!form.slug?.trim()) newErrors.slug = "Slug is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    if (!validate()) return;

    setSaving(true);
    try {
      const url = isNew ? "/api/admin/diamonds/categories" : `/api/admin/diamonds/categories/${id}`;
      const method = isNew ? "POST" : "PUT";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        // Successful save
        router.push("/admin/diamonds/categories");
        router.refresh();
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.error || "Failed to save changes. Please try again.");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("An unexpected error occurred. Please check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-[var(--color-platinum-600)]">
        <Loader2 size={32} className="animate-spin mb-4" />
        <p className="text-sm tracking-widest uppercase font-bold">Loading Category...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link href="/admin/diamonds/categories" className="flex items-center gap-2 text-[10px] text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] mb-6 transition-colors font-bold uppercase tracking-widest text-left">
        <ArrowLeft size={12} /> Back to Categories
      </Link>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)] text-left">
              {isNew ? "Create Diamond Category" : `Edit Category`}
            </h1>
            {!isNew && <p className="text-xs font-mono text-[var(--color-platinum-600)] mt-1">{form.name} (ID: {id})</p>}
          </div>
          <div className="flex items-center gap-3">
             <button 
              type="submit" 
              disabled={saving}
              className="btn-luxury btn-primary flex items-center gap-2 px-6 py-3"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? "Saving..." : "Save Category"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <Section title="Basic Configuration" icon={<Info size={16} />}>
            <div className="grid grid-cols-2 gap-6">
              <Field label="Category Name" error={errors.name}>
                <input 
                  type="text" 
                  name="name" 
                  value={form.name} 
                  onChange={handleChange} 
                  className="input-luxury" 
                  placeholder="e.g. Classic White" 
                  required
                />
              </Field>
              <Field label="URL Slug" error={errors.slug}>
                <input 
                  type="text" 
                  name="slug" 
                  value={form.slug} 
                  onChange={handleChange} 
                  className="input-luxury font-mono text-xs" 
                  placeholder="e.g. classic-white" 
                  required
                />
              </Field>
              <div className="col-span-2">
                 <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative">
                      <input type="checkbox" name="is_enabled" checked={form.is_enabled} onChange={(e) => setForm(prev => ({ ...prev, is_enabled: e.target.checked }))} className="sr-only peer" />
                      <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                    </div>
                    <span className="text-sm font-medium text-[var(--color-obsidian)] group-hover:text-[var(--color-blush)] transition-colors">Enabled and visible on storefront</span>
                  </label>
              </div>
            </div>
          </Section>

        <Section title="SEO & Content Overrides">
           <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Field label="Meta Title">
                  <input type="text" name="meta_title" value={form.meta_title || ""} onChange={handleChange} className="input-luxury" placeholder="SEO Title" />
                </Field>
                <Field label="Meta Description">
                  <textarea name="meta_description" value={form.meta_description || ""} onChange={handleChange} className="input-luxury min-h-[80px]" placeholder="SEO Description" />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Field label="Hero Title (H1)">
                  <input type="text" name="hero_title" value={form.hero_title || ""} onChange={handleChange} className="input-luxury" placeholder="Display Title on Page" />
                </Field>
                <Field label="Hero Description">
                  <textarea name="hero_description" value={form.hero_description || ""} onChange={handleChange} className="input-luxury min-h-[80px]" placeholder="Display Description on Page" />
                </Field>
              </div>
              <div className="col-span-2">
                <SingleImageUploader 
                  label="Banner Image"
                  value={form.banner_image || ""}
                  onChange={(url) => setForm(prev => ({ ...prev, banner_image: url }))}
                  uploadType="category"
                />
              </div>
           </div>
        </Section>
        </div>
      </form>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[var(--color-platinum)] rounded-sm shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)] flex items-center gap-2">
        {icon}
        <h2 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)]">{title}</h2>
      </div>
      <div className="p-5">
        {children}
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 text-left">
      <label className="block text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian-600)]">{label}</label>
      {children}
      {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
    </div>
  );
}
