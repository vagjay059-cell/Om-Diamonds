"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save, Loader2, Plus, Trash2, Info, Gem, ExternalLink } from "lucide-react";
import type { Diamond } from "@/types/diamond";
import DiamondImageUploader from "@/components/admin/DiamondImageUploader";
import DiamondCertificateUploader from "@/components/admin/DiamondCertificateUploader";

export default function EditDiamondPage() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [diamondTypes, setDiamondTypes] = useState<{ name: string; slug: string }[]>([]);
  const [diamondCategories, setDiamondCategories] = useState<{ name: string; slug: string }[]>([]);
  const [diamondTags, setDiamondTags] = useState<{ name: string; slug: string }[]>([]);
  const [diamondShapes, setDiamondShapes] = useState<{ name: string; slug: string }[]>([]);
  const [form, setForm] = useState<Partial<Diamond>>({
    is_bead: false,
    price_max: null,
    carat_max: null,
  });
  
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);

  const [newTagName, setNewTagName] = useState("");
  const [isCreatingTag, setIsCreatingTag] = useState(false);

  const [newShapeName, setNewShapeName] = useState("");
  const [isCreatingShape, setIsCreatingShape] = useState(false);

  useEffect(() => {
    // Fetch types and categories
    const fetchMetadata = async () => {
      try {
        const [typesRes, catsRes, tagsRes, shapesRes] = await Promise.all([
          fetch("/api/admin/diamonds/types"),
          fetch("/api/admin/diamonds/categories"),
          fetch("/api/admin/diamonds/tags"),
          fetch("/api/admin/diamonds/shapes")
        ]);
        if (typesRes.ok) setDiamondTypes(await typesRes.json());
        if (catsRes.ok) setDiamondCategories(await catsRes.json());
        if (tagsRes.ok) setDiamondTags(await tagsRes.json());
        if (shapesRes.ok) setDiamondShapes(await shapesRes.json());
      } catch (error) {
        console.error("Failed to fetch types or categories", error);
      }
    };
    fetchMetadata();
  }, []);

  useEffect(() => {
    const fetchDiamond = async () => {
      try {
        const res = await fetch(`/api/admin/diamonds/${id}`);
        if (res.ok) {
          const data = await res.json();
          // Migration: ensure images is an array of objects
          if (Array.isArray(data.images)) {
            data.images = data.images.map((img: any) => 
              typeof img === "string" ? { url: img, alt: "" } : img
            );
          }
          setForm(data);
        } else {
          alert("Diamond not found");
          router.push("/admin/diamonds");
        }
      } catch (error) {
        console.error("Failed to load diamond", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDiamond();
  }, [id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    let val: any = value;
    if (type === "number") {
      val = value === "" ? null : parseFloat(value);
    }
    setForm(prev => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.checked }));
  };

  const handleCategoryToggle = (slug: string) => {
    setForm(prev => {
      const current = Array.isArray(prev.category) ? prev.category : (prev.category ? [prev.category as string] : []);
      const next = current.includes(slug)
        ? current.filter(s => s !== slug)
        : [...current, slug];
      return { ...prev, category: next };
    });
    if (errors.category) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.category;
        return next;
      });
    }
  };

  const handleTagToggle = (slug: string) => {
    setForm(prev => {
      const current = Array.isArray(prev.tags) ? prev.tags : (prev.tags ? [prev.tags as string] : []);
      const next = current.includes(slug)
        ? current.filter(s => s !== slug)
        : [...current, slug];
      return { ...prev, tags: next };
    });
  };

  const handleCreateTag = async () => {
    if (!newTagName.trim()) return;
    setIsCreatingTag(true);
    try {
      const slug = newTagName.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const res = await fetch("/api/admin/diamonds/tags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: newTagName.trim(), 
          slug,
        }),
      });

      if (res.ok) {
        const created = await res.json();
        setDiamondTags(prev => [...prev, created]);
        handleTagToggle(created.slug);
        setNewTagName("");
      } else {
        alert("Failed to create tag");
      }
    } catch (error) {
      console.error("Error creating tag", error);
    } finally {
      setIsCreatingTag(false);
    }
  };

  const handleCreateCategory = async () => {
    if (!newCategoryName.trim()) return;
    setIsCreatingCategory(true);
    try {
      const slug = newCategoryName.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const res = await fetch("/api/admin/diamonds/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: newCategoryName.trim(), 
          slug,
          is_enabled: true 
        }),
      });

      if (res.ok) {
        const created = await res.json();
        setDiamondCategories(prev => [...prev, created]);
        // Auto-select the new category
        handleCategoryToggle(created.slug);
        setNewCategoryName("");
      } else {
        alert("Failed to create category");
      }
    } catch (error) {
      console.error("Error creating category", error);
      alert("Error creating category");
    } finally {
      setIsCreatingCategory(false);
    }
  };

  const handleCreateShape = async () => {
    if (!newShapeName.trim()) return;
    setIsCreatingShape(true);
    try {
      const slug = newShapeName.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
      const res = await fetch("/api/admin/diamonds/shapes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: newShapeName.trim(), 
          slug,
        }),
      });

      if (res.ok) {
        const created = await res.json();
        setDiamondShapes(prev => [...prev, created]);
        setForm(prev => ({ ...prev, shape: created.slug }));
        setNewShapeName("");
      } else {
        alert("Failed to create shape");
      }
    } catch (error) {
      console.error("Error creating shape", error);
    } finally {
      setIsCreatingShape(false);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.sku || form.sku.trim() === "") newErrors.sku = "SKU is required";
    if (!form.type) newErrors.type = "Diamond Type is required";
    if (!form.category || (Array.isArray(form.category) && form.category.length === 0)) newErrors.category = "At least one category is required";
    if (!form.price || form.price <= 0) newErrors.price = "Price must be greater than 0";
    if (!form.carat || form.carat <= 0) newErrors.carat = "Carat must be greater than 0";
    if (!form.shape) newErrors.shape = "Shape is required";
    
    // Only require 4Cs for solitaires
    if (!form.is_bead) {
      if (!form.color) newErrors.color = "Color is required";
      if (!form.clarity) newErrors.clarity = "Clarity is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      const payload = { ...form };

      const shapeObj = diamondShapes.find(s => s.slug === payload.shape);
      const shapeName = shapeObj ? shapeObj.name : (payload.shape || "Diamond");

      if (!payload.title || payload.title.trim() === "") {
        const caratStr = payload.is_bead && payload.carat_max 
          ? `${(payload.carat || 0).toFixed(2)}-${payload.carat_max.toFixed(2)}` 
          : (payload.carat ? payload.carat.toFixed(2) : "");
        
        const specStr = payload.is_bead 
          ? "" 
          : `${payload.color || ""} Color ${payload.clarity || ""} Clarity`;

        payload.title = `${caratStr} Carat ${shapeName} ${payload.is_bead ? "Bead " : ""}Diamond ${specStr}`.trim();
      }

      if (!payload.canonical_url || payload.canonical_url.trim() === "") {
        const baseSlug = payload.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const skuSuffix = payload.sku ? `-${payload.sku.toLowerCase().trim()}` : "";
        payload.canonical_url = `/diamonds/${baseSlug}${skuSuffix}`;
      }

      if (!payload.diamond_description || payload.diamond_description.trim() === "") {
        payload.diamond_description = `This exquisite ${payload.is_bead ? "bead " : ""}${payload.carat ? payload.carat.toFixed(2) : ""} carat ${shapeName.toLowerCase()} cut diamond features ${payload.is_bead ? "a range of specifications" : `an exceptional ${payload.color || ""} color grade and ${payload.clarity || ""} clarity`}. Its ${payload.cut ? `${payload.cut.toLowerCase()} cut` : "precision craftsmanship"} ensures maximum brilliance, fire, and scintillation, making it a perfect addition to a specialized diamond collection or portfilio. Verified by ${payload.lab && payload.lab !== "Not Certified" ? payload.lab : "independent experts"} for ultimate peace of mind.`.trim();
      }

      const res = await fetch(`/api/admin/diamonds/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSaving(false);
        // Show success state or redirect
        alert("Diamond updated successfully");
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
        <p className="text-sm">Loading diamond data...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div className="flex flex-col gap-2">
          <Link href="/admin/diamonds" className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors">
            <ArrowLeft size={12} /> Back to Inventory
          </Link>
          <div className="flex items-center gap-3">
            <Gem size={28} className="text-[var(--color-blush)]" />
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">
              Edit Diamond <span className="text-[var(--color-platinum-600)] font-mono text-xl ml-2">{form.sku}</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/diamonds/${id}`} target="_blank" className="btn-luxury btn-outline flex items-center gap-2 px-4 py-2 text-xs">
            <ExternalLink size={14} /> View Storefront
          </Link>
          <button 
            onClick={handleSubmit} 
            disabled={saving}
            className="btn-luxury btn-primary flex items-center gap-2 px-6 py-3"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </div>

      <div className="mb-8 p-1 bg-[var(--color-platinum-50)] border border-[var(--color-platinum)] rounded-sm flex w-fit gap-1">
        <button
          onClick={() => setForm(prev => ({ ...prev, is_bead: false }))}
          className={`px-6 py-2.5 text-[0.65rem] font-bold tracking-widest uppercase transition-all rounded-sm ${
            !form.is_bead 
              ? "bg-white text-[var(--color-obsidian)] shadow-sm" 
              : "text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"
          }`}
        >
          Solitaire Diamond
        </button>
        <button
          onClick={() => setForm(prev => ({ ...prev, is_bead: true }))}
          className={`px-6 py-2.5 text-[0.65rem] font-bold tracking-widest uppercase transition-all rounded-sm ${
            form.is_bead 
              ? "bg-white text-[var(--color-obsidian)] shadow-sm" 
              : "text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"
          }`}
        >
          Bead Diamond
        </button>
      </div>

      <form className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-20">
        <div className="md:col-span-2 space-y-6">
          <Section icon={<Info size={16} />} title="Content & SEO">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Diamond Title" error={errors.title}>
                <input 
                  type="text" 
                  name="title" 
                  value={form.title || ""} 
                  onChange={(e) => {
                    handleChange(e);
                    const baseSlug = e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
                    if (baseSlug) {
                       const skuSuffix = form.sku ? `-${form.sku.toLowerCase().trim()}` : "";
                       setForm(prev => ({ ...prev, canonical_url: `/diamonds/${baseSlug}${skuSuffix}` }));
                    }
                  }} 
                  className="input-luxury font-medium" 
                  placeholder="e.g. 1.00 Carat Round Cut Diamond" 
                />
              </Field>
              <Field label="URL Slug (Canonical URL)">
                <input 
                  type="text" 
                  name="canonical_url" 
                  value={form.canonical_url || ""} 
                  onChange={handleChange} 
                  className="input-luxury font-mono text-xs" 
                  placeholder="e.g. /diamonds/1-carat-round-cut" 
                />
              </Field>
              <Field label="Product Description" className="md:col-span-2">
                <textarea 
                  name="diamond_description" 
                  value={form.diamond_description || ""} 
                  onChange={handleChange} 
                  className="input-luxury resize-y" 
                  rows={3}
                  placeholder="Detailed product description displayed on the frontend..." 
                />
              </Field>
            </div>
          </Section>

          <Section icon={<Info size={16} />} title="Inventory & Categories">
            <div className="grid grid-cols-2 gap-4">
              <Field label={<span className="flex items-center gap-1">SKU / Stock Number <span className="text-red-500">*</span></span>} error={errors.sku}>
                <input type="text" name="sku" value={form.sku || ""} onChange={handleChange} className="input-luxury font-mono uppercase" placeholder="e.g. OM-12345" />
              </Field>
              
              <div className="grid grid-cols-2 gap-2">
                <Field label={form.is_bead ? "Min Price (USD)" : "Price (USD)"} error={errors.price}>
                  <input type="number" name="price" value={form.price} onChange={handleChange} className="input-luxury font-bold" />
                </Field>
                {form.is_bead && (
                  <Field label="Max Price (Optional)">
                    <input type="number" name="price_max" value={form.price_max || ""} onChange={handleChange} className="input-luxury font-bold" />
                  </Field>
                )}
              </div>
              <Field label="Diamond Type" error={errors.type}>
                <select name="type" value={form.type || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Type</option>
                  {diamondTypes.map(t => (
                    <option key={t.slug} value={t.slug}>{t.name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Diamond Categories" error={errors.category}>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 p-3 border border-[var(--color-platinum)] rounded-sm max-h-[120px] overflow-y-auto">
                    {diamondCategories.map(c => {
                      const isChecked = Array.isArray(form.category) 
                        ? form.category.includes(c.slug) 
                        : form.category === c.slug;
                      return (
                        <label key={c.slug} className="flex items-center gap-2 cursor-pointer hover:bg-[var(--color-ivory-50)] p-1 rounded transition-colors group">
                          <input 
                            type="checkbox" 
                            checked={isChecked}
                            onChange={() => handleCategoryToggle(c.slug)}
                            className="w-3.5 h-3.5 accent-[var(--color-blush)]"
                          />
                          <span className="text-xs text-[var(--color-obsidian-600)] group-hover:text-[var(--color-obsidian)] transition-colors">{c.name}</span>
                        </label>
                      );
                    })}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Add new..." 
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleCreateCategory();
                        }
                      }}
                      className="text-[10px] p-2 border border-[var(--color-platinum)] rounded-sm flex-1 focus:border-[var(--color-blush)] outline-none transition-colors"
                    />
                    <button 
                      type="button"
                      onClick={handleCreateCategory}
                      disabled={isCreatingCategory || !newCategoryName.trim()}
                      className="bg-[var(--color-platinum-100)] text-[var(--color-obsidian)] p-2 rounded-sm transition-colors disabled:opacity-50"
                    >
                      {isCreatingCategory ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
                    </button>
                  </div>
                </div>
              </Field>
              <Field label="Diamond Tags" className="col-span-2">
                 <div className="space-y-3">
                    <div className="flex flex-wrap gap-2 p-3 border border-[var(--color-platinum)] rounded-sm max-h-[120px] overflow-y-auto">
                      {diamondTags.map(t => {
                        const isChecked = Array.isArray(form.tags) && form.tags.includes(t.slug);
                        return (
                          <button
                            key={t.slug}
                            type="button"
                            onClick={() => handleTagToggle(t.slug)}
                            className={`text-[10px] px-2 py-1 rounded-full border transition-all ${
                              isChecked 
                                ? "bg-[var(--color-blush)] border-[var(--color-blush)] text-white" 
                                : "border-[var(--color-platinum)] text-[var(--color-platinum-600)] hover:border-[var(--color-blush)]"
                            }`}
                          >
                            {t.name}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="New tag..." 
                        value={newTagName}
                        onChange={(e) => setNewTagName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleCreateTag();
                          }
                        }}
                        className="text-[10px] p-2 border border-[var(--color-platinum)] rounded-sm flex-1 focus:border-[var(--color-blush)] outline-none transition-colors"
                      />
                      <button 
                        type="button"
                        onClick={handleCreateTag}
                        disabled={isCreatingTag || !newTagName.trim()}
                        className="bg-[var(--color-platinum-100)] text-[var(--color-obsidian)] p-2 rounded-sm transition-colors disabled:opacity-50"
                      >
                        {isCreatingTag ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
                      </button>
                    </div>
                 </div>
              </Field>
            </div>
          </Section>

          <Section icon={<Gem size={16} />} title={form.is_bead ? "Specifications (Optional)" : "The 4Cs"}>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid grid-cols-2 gap-2">
                <Field label={form.is_bead ? "Min Carat" : "Carat Weight"} error={errors.carat}>
                  <input type="number" name="carat" value={form.carat} onChange={handleChange} step="0.01" className="input-luxury" />
                </Field>
                {form.is_bead && (
                  <Field label="Max Carat (Opt)">
                    <input type="number" name="carat_max" value={form.carat_max || ""} onChange={handleChange} step="0.01" className="input-luxury" />
                  </Field>
                )}
              </div>

              <Field label="Cut Grade">
                <select name="cut" value={form.cut || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Cut</option>
                  {["Excellent","Very Good","Good","Fair","Poor"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label={`Color Grade ${!form.is_bead ? "*" : ""}`} error={errors.color}>
                <select name="color" value={form.color || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Color</option>
                  {["D","E","F","G","H","I","J","K","L","M"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label={`Clarity Grade ${!form.is_bead ? "*" : ""}`} error={errors.clarity}>
                <select name="clarity" value={form.clarity || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Clarity</option>
                  {["FL","IF","VVS1","VVS2","VS1","VS2","SI1","SI2","I1"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
            </div>
          </Section>

          <Section title="Identity & Certification">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Shape" error={errors.shape}>
                <div className="space-y-2 text-left">
                  <select name="shape" value={form.shape} onChange={handleChange} className="input-luxury">
                    <option value="">Select Shape</option>
                    {diamondShapes.map(s => (
                      <option key={s.slug} value={s.slug}>{s.name}</option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="New shape..." 
                      value={newShapeName}
                      onChange={(e) => setNewShapeName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleCreateShape();
                        }
                      }}
                      className="text-[10px] p-2 border border-[var(--color-platinum)] rounded-sm flex-1 focus:border-[var(--color-blush)] outline-none transition-colors"
                    />
                    <button 
                      type="button"
                      onClick={handleCreateShape}
                      disabled={isCreatingShape || !newShapeName.trim()}
                      className="bg-[var(--color-platinum-100)] text-[var(--color-obsidian)] p-2 rounded-sm transition-colors disabled:opacity-50"
                    >
                      {isCreatingShape ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
                    </button>
                  </div>
                </div>
              </Field>
              <Field label="Lab / Certification">
                <select name="lab" value={form.lab || "GIA"} onChange={handleChange} className="input-luxury">
                  {["GIA","IGI","AGS","EGL", "Not Certified"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Certificate Number">
                <input type="text" name="certificate_number" value={form.certificate_number || ""} onChange={handleChange} className="input-luxury" />
              </Field>
              <Field label="Certificate PDF">
                <DiamondCertificateUploader 
                  certificatePdf={form.certificate_pdf}
                  onChange={(url) => setForm(prev => ({ ...prev, certificate_pdf: url }))}
                  diamondId={id as string}
                />
              </Field>
              <Field label="Video URL" className="col-span-2">
                 <input type="text" name="video" value={form.video || ""} onChange={handleChange} className="input-luxury font-mono text-xs" />
              </Field>
            </div>
          </Section>

          <Section title="Polish & Symmetry">
            <div className="grid grid-cols-3 gap-4">
              <Field label="Polish">
                <select name="polish" value={form.polish || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Polish</option>
                  {["Excellent","Very Good","Good","Fair","Poor","NA"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Symmetry">
                <select name="symmetry" value={form.symmetry || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Symmetry</option>
                  {["Excellent","Very Good","Good","Fair","Poor","NA"].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Fluorescence">
                <select name="fluorescence" value={form.fluorescence || ""} onChange={handleChange} className="input-luxury">
                  <option value="">Select Fluorescence</option>
                  {["None","Faint","Medium","Strong","Very Strong"].map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </Field>
            </div>
          </Section>

          <Section title="Proportions & Measurements">
            <div className="grid grid-cols-3 gap-4">
              <Field label="Table %">
                <input type="number" name="table_pct" value={form.table_pct || ""} onChange={handleChange} className="input-luxury" />
              </Field>
              <Field label="Depth %">
                <input type="number" name="depth_pct" value={form.depth_pct || ""} onChange={handleChange} className="input-luxury" />
              </Field>
              <Field label="L/W Ratio">
                <input type="number" name="ratio" value={form.ratio || ""} onChange={handleChange} step="0.01" className="input-luxury" />
              </Field>
              <Field label="Length (mm)">
                <input type="number" name="length" value={form.length || ""} onChange={handleChange} step="0.01" className="input-luxury" />
              </Field>
              <Field label="Width (mm)">
                <input type="number" name="width" value={form.width || ""} onChange={handleChange} step="0.01" className="input-luxury" />
              </Field>
              <Field label="Depth (mm)">
                <input type="number" name="depth" value={form.depth || ""} onChange={handleChange} step="0.01" className="input-luxury" />
              </Field>
              <Field label="Culet">
                <input type="text" name="culet" value={form.culet || ""} onChange={handleChange} className="input-luxury" placeholder="e.g. Pointed" />
              </Field>
            </div>
          </Section>
        </div>

        <div className="space-y-6 text-left">
          <Section title="Inventory Status">
             <div className="space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative">
                    <input type="checkbox" name="is_available" checked={form.is_available} onChange={handleCheckbox} className="sr-only peer" />
                    <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </div>
                  <span className="text-sm font-medium text-[var(--color-obsidian)]">Available for Sale</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative">
                    <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleCheckbox} className="sr-only peer" />
                    <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                  </div>
                  <span className="text-sm font-medium text-[var(--color-obsidian)]">Featured on Homepage</span>
                </label>
             </div>
          </Section>

          <Section title="Images">
             <DiamondImageUploader 
               images={form.images || []}
               onChange={(newImages) => setForm(prev => ({ ...prev, images: newImages }))}
               diamondId={id as string}
             />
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

function Field({ label, error, className = "", children }: { label: React.ReactNode; error?: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="block text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian-600)]">{label}</label>
      {children}
      {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
    </div>
  );
}
