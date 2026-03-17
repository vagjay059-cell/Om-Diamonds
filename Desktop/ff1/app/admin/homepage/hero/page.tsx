"use client";
import { useState, useRef, useEffect } from "react";
import { Save, RefreshCw, AlignLeft, AlignRight, Plus, Minus, ImageIcon, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  accentColor: string;

  textPosition: "left" | "right";
  imageUrl: string;
  order?: number;
}

const ACCENT_PRESETS = [
  { label: "Royal Blue", value: "#1A5FC8" },
  { label: "Sapphire",   value: "#1249A4" },
  { label: "Sky",        value: "#3B77D8" },
  { label: "Steel",      value: "#4A7FA5" },
  { label: "Indigo",     value: "#3F4DB5" },
  { label: "Cobalt",     value: "#2563EB" },
];

const DEFAULT_SLIDE: HeroSlide = {
  id: "",
  eyebrow: "New Collection",
  headline: "Discover",
  headlineAccent: "Excellence",
  subheadline: "Shop the best diamonds.",
  ctaPrimary: { label: "Shop Now", href: "/diamonds" },
  ctaSecondary: { label: "Learn More", href: "/education" },
  accentColor: "#3B77D8",
  textPosition: "left",
  imageUrl: "",
};

export default function AdminHeroPage() {
  const [ready,    setReady]    = useState(false);
  const [drafts,   setDrafts]   = useState<HeroSlide[]>([]);
  const [count,    setCount]    = useState(3);
  const [activeTab, setActiveTab] = useState(0);
  const [saved,    setSaved]    = useState(false);
  const [saving,   setSaving]   = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    fetch("/api/admin/hero")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        let loaded = data?.length ? data : [DEFAULT_SLIDE];
        const numActive = loaded.length;
        // Pad out to 5
        while (loaded.length < 5) {
          loaded.push({ ...DEFAULT_SLIDE, id: crypto.randomUUID() });
        }
        setDrafts(loaded.slice(0, 5));
        setCount(Math.min(5, Math.max(1, numActive)));
        setReady(true);
      })
      .catch(() => {
        const padded = Array(5).fill(DEFAULT_SLIDE).map(s => ({...s, id: crypto.randomUUID()}));
        setDrafts(padded);
        setCount(1);
        setReady(true);
      });
  }, []);

  function setField<K extends keyof HeroSlide>(idx: number, key: K, val: HeroSlide[K]) {
    setDrafts((d) => d.map((s, i) => i === idx ? { ...s, [key]: val } : s));
    setSaved(false);
  }

  function setCtaField(idx: number, cta: "ctaPrimary" | "ctaSecondary", field: "label" | "href", val: string) {
    setDrafts((d) => d.map((s, i) => i === idx ? { ...s, [cta]: { ...s[cta], [field]: val } } : s));
    setSaved(false);
  }

  async function handleImageFile(idx: number, file: File) {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res  = await fetch("/api/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (json.url) setField(idx, "imageUrl", json.url);
      else alert("Upload failed: " + (json.error ?? "unknown error"));
    } catch {
      alert("Upload failed. Check the server console.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    try {
      const activeSlides = drafts.slice(0, count).map((s, i) => {
        const payload = { ...s, order: i + 1 };
        if (!payload.id) payload.id = crypto.randomUUID();
        return payload;
      });
      const res = await fetch("/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activeSlides)
      });
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
      else alert("Save failed");
    } catch { alert("Save failed"); }
    finally { setSaving(false); }
  }

  function handleReset() {
    if (!confirm("Reset all slides to defaults?")) return;
    const padded = Array(5).fill(DEFAULT_SLIDE).map(s => ({...s, id: crypto.randomUUID()}));
    setDrafts(padded);
    setCount(1);
    setSaved(false);
    setActiveTab(0);
  }

  if (!ready) {
    return (
      <div className="p-8 flex items-center gap-3 text-[var(--color-platinum-600)]">
        <Loader2 size={18} className="animate-spin" />
        <span className="text-sm">Loading hero settings…</span>
      </div>
    );
  }

  const slide = drafts[activeTab] ?? drafts[0];
  if (!slide) return null;

  return (
    <div className="p-8 max-w-5xl">
      <Link href="/admin/homepage" className="flex items-center gap-2 text-xs text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] mb-6 transition-colors">
        <ArrowLeft size={14} /> Back to Homepage Manager
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-light text-[var(--color-obsidian)]">Hero Slider Manager</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">Control the carousel slides shown on your homepage.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={handleReset} className="btn-luxury btn-outline py-2 px-4 text-[0.65rem] flex items-center gap-2">
            <RefreshCw size={13} /> Reset
          </button>
          <button onClick={handleSave} disabled={saving} className="btn-luxury btn-primary py-2 px-5 flex items-center gap-2 text-sm">
            <Save size={14} /> {saving ? "Saving…" : saved ? "✓ Saved" : "Save Changes"}
          </button>
        </div>
      </div>

      <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5 mb-6 flex items-center gap-6">
        <div>
          <p className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-0.5">Number of Slides to Display</p>
          <p className="text-xs text-[var(--color-platinum-600)]">Choose 1–5. Only the first N slides will appear in the carousel.</p>
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <button onClick={() => { setCount((c) => Math.max(1, c - 1)); setSaved(false); }}
            className="w-9 h-9 rounded-sm border border-[var(--color-platinum)] flex items-center justify-center hover:border-[var(--color-blush)] hover:text-[var(--color-blush)] transition-colors">
            <Minus size={14} />
          </button>
          <span className="font-serif text-4xl font-light text-[var(--color-obsidian)] w-8 text-center">{count}</span>
          <button onClick={() => { setCount((c) => Math.min(5, c + 1)); setSaved(false); }}
            className="w-9 h-9 rounded-sm border border-[var(--color-platinum)] flex items-center justify-center hover:border-[var(--color-blush)] hover:text-[var(--color-blush)] transition-colors">
            <Plus size={14} />
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {drafts.map((s, i) => (
          <button key={s.id || i} onClick={() => setActiveTab(i)}
            className={`px-5 py-2.5 text-[0.65rem] font-semibold tracking-widest uppercase rounded-sm border transition-all relative ${
              activeTab === i
                ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                : "bg-white text-[var(--color-obsidian)] border-[var(--color-platinum)] hover:border-[var(--color-obsidian)]"
            }`}
          >
            Slide {i + 1}
            {i >= count && (
              <span className="absolute -top-1.5 -right-1.5 text-[0.45rem] bg-[var(--color-platinum)] text-[var(--color-platinum-600)] px-1 rounded-full">OFF</span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
        <div className="flex flex-col gap-5">
          <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5">
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-3">Text Position</label>
            <div className="flex gap-3">
              {(["left", "right"] as const).map((pos) => (
                <button key={pos} onClick={() => setField(activeTab, "textPosition", pos)}
                  className={`flex items-center gap-2.5 flex-1 py-3 px-4 rounded-sm border-2 transition-all text-sm font-medium ${
                    slide.textPosition === pos
                      ? "border-[var(--color-blush)] bg-blue-50 text-[var(--color-blush)]"
                      : "border-[var(--color-platinum)] text-[var(--color-platinum-600)] hover:border-[var(--color-blush)]"
                  }`}
                >
                  {pos === "left" ? <AlignLeft size={16} /> : <AlignRight size={16} />}
                  Text on {pos.charAt(0).toUpperCase() + pos.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5">
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-1">Slide Image</label>
            <div className="flex gap-2 mb-3">
              <input
                value={slide.imageUrl}
                onChange={(e) => setField(activeTab, "imageUrl", e.target.value)}
                className="input-luxury flex-1 text-xs font-mono"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => fileRefs.current[activeTab]?.click()}
                disabled={uploading}
                className="btn-luxury btn-outline py-2 px-4 text-[0.65rem] flex items-center gap-2"
              >
                <ImageIcon size={13} /> Upload Image
              </button>
              <input
                type="file" accept="image/*" className="hidden"
                ref={(el) => { fileRefs.current[activeTab] = el; }}
                onChange={(e) => { if (e.target.files?.[0]) handleImageFile(activeTab, e.target.files[0]); }}
              />
            </div>
          </div>

          <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5 flex flex-col gap-4">
            <Field label="Eyebrow Text">
              <input value={slide.eyebrow} onChange={(e) => setField(activeTab, "eyebrow", e.target.value)} className="input-luxury" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Headline (line 1)">
                <input value={slide.headline} onChange={(e) => setField(activeTab, "headline", e.target.value)} className="input-luxury" />
              </Field>
              <Field label="Accent Word">
                <input value={slide.headlineAccent} onChange={(e) => setField(activeTab, "headlineAccent", e.target.value)} className="input-luxury" />
              </Field>
            </div>
            <Field label="Subheadline">
              <textarea value={slide.subheadline} onChange={(e) => setField(activeTab, "subheadline", e.target.value)}
                className="input-luxury resize-none" rows={3} />
            </Field>
          </div>

          <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5">
            <p className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-4">CTA Buttons</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(["ctaPrimary", "ctaSecondary"] as const).map((cta) => (
                <div key={cta} className="p-4 border border-[var(--color-platinum)] rounded-sm flex flex-col gap-3">
                  <p className="text-[0.62rem] font-bold tracking-widest uppercase text-[var(--color-obsidian)]">
                    {cta === "ctaPrimary" ? "Primary" : "Secondary"}
                  </p>
                  <input value={slide[cta].label} onChange={(e) => setCtaField(activeTab, cta, "label", e.target.value)}
                    className="input-luxury" placeholder="Label" />
                  <input value={slide[cta].href} onChange={(e) => setCtaField(activeTab, cta, "href", e.target.value)}
                    className="input-luxury font-mono text-xs" placeholder="/link" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5">
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-3">Accent Color</label>
            <div className="flex flex-wrap items-center gap-2">
              {ACCENT_PRESETS.map((p) => (
                <button key={p.value} onClick={() => setField(activeTab, "accentColor", p.value)}
                  className="w-9 h-9 rounded-sm border-2"
                  style={{ background: p.value, borderColor: slide.accentColor === p.value ? "#0B1F3A" : "transparent" }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="xl:sticky xl:top-6 h-fit">
          <p className="text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)] mb-3">Live Preview</p>
          <div className="rounded-sm overflow-hidden bg-[var(--color-obsidian)] relative" style={{ minHeight: 400 }}>
             {slide.imageUrl && <img src={slide.imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-40 shadow-inner" />}
             <div className={`relative z-10 p-6 h-full flex flex-col ${slide.textPosition === "right" ? "items-end text-right" : "items-start text-left"}`} style={{ minHeight: 400 }}>
                <p className="text-[0.55rem] tracking-[0.25em] uppercase font-bold mb-2" style={{ color: slide.accentColor }}>{slide.eyebrow}</p>
                <h2 className="text-xl text-[var(--color-ivory)] font-serif leading-tight">
                  {slide.headline}<br/><span style={{ color: slide.accentColor }}>{slide.headlineAccent}</span>
                </h2>
                <p className="text-[0.7rem] text-white/60 mt-4 leading-relaxed">{slide.subheadline}</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-1.5">{label}</label>
      {children}
    </div>
  );
}
