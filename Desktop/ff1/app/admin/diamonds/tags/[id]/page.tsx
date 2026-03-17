"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Info, Hash } from "lucide-react";
import type { DiamondTag } from "@/types/diamond";

export default function EditDiamondTagPage() {
  const router = useRouter();
  const { id } = useParams();
  const isNew = id === "new";
  
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<Partial<DiamondTag>>({
    name: "",
    slug: "",
    description: "",
    meta_title: "",
    meta_description: "",
  });

  useEffect(() => {
    if (!isNew) {
      const fetchTag = async () => {
        try {
          const res = await fetch(`/api/admin/diamonds/tags/${id}`);
          if (res.ok) {
            setForm(await res.json());
          } else {
            alert("Tag not found");
            router.push("/admin/diamonds/tags");
          }
        } catch (error) {
          console.error("Failed to load tag", error);
        } finally {
          setLoading(false);
        }
      };
      fetchTag();
    }
  }, [id, isNew, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => {
      const next = { ...prev, [name]: value };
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
    if (!validate()) return;

    setSaving(true);
    try {
      const url = isNew ? "/api/admin/diamonds/tags" : `/api/admin/diamonds/tags/${id}`;
      const method = isNew ? "POST" : "PUT";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        router.push("/admin/diamonds/tags");
        router.refresh();
      } else {
        alert("Failed to save changes");
      }
    } catch (error) {
      alert("Error saving changes");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-[var(--color-platinum-600)]">
        <Loader2 size={32} className="animate-spin mb-4" />
        <p className="text-sm">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link href="/admin/diamonds/tags" className="flex items-center gap-2 text-xs text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] mb-6 transition-colors font-bold uppercase tracking-widest text-left">
        <ArrowLeft size={14} /> Back to Tags
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)] text-left">
            {isNew ? "Create Diamond Tag" : `Edit Tag: ${form.name}`}
          </h1>
        </div>
        <button 
          onClick={handleSubmit} 
          disabled={saving}
          className="btn-luxury btn-primary flex items-center gap-2 px-6 py-3"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? "Saving..." : "Save Tag"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Section title="Basic Configuration" icon={<Hash size={16} />}>
          <div className="grid grid-cols-2 gap-6">
            <Field label="Tag Name" error={errors.name}>
              <input type="text" name="name" value={form.name} onChange={handleChange} className="input-luxury" placeholder="e.g. VVS1" />
            </Field>
            <Field label="Slug" error={errors.slug}>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--color-platinum-400)] font-mono">/tag/</span>
                <input type="text" name="slug" value={form.slug} onChange={handleChange} className="input-luxury font-mono" placeholder="e.g. vvs1" />
              </div>
            </Field>
            <div className="col-span-2">
                <Field label="Description">
                  <textarea name="description" value={form.description || ""} onChange={handleChange} className="input-luxury min-h-[100px]" placeholder="Brief description of diamonds with this tag..." />
                </Field>
            </div>
          </div>
        </Section>

        <Section title="SEO Settings" icon={<Info size={16} />}>
           <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Field label="Meta Title">
                  <input type="text" name="meta_title" value={form.meta_title || ""} onChange={handleChange} className="input-luxury" placeholder="SEO Title" />
                </Field>
                <Field label="Meta Description">
                  <textarea name="meta_description" value={form.meta_description || ""} onChange={handleChange} className="input-luxury min-h-[80px]" placeholder="SEO Description" />
                </Field>
              </div>
           </div>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[var(--color-platinum)] rounded-sm shadow-sm overflow-hidden text-left">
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
