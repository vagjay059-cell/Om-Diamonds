"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { ImageIcon, X, Link as LinkIcon, Loader2, Plus } from "lucide-react";
import type { NavLink } from "@/lib/fetchCms";

const initialData = {
  announcementMessages: [
    "Free Worldwide Shipping on All Diamonds",
    "Free 30-Day Returns · No Questions Asked",
    "Lifetime Warranty on Every Stone"
  ],
  logo: "/images/Logo/LOGO.png",
  navLinks: [
    { label: "Diamonds", href: "/diamonds" },
    { label: "Education", href: "/education" },
    { label: "About Us", href: "/about" }
  ] as NavLink[]
};

const AVAILABLE_SECTIONS = [
  { label: "Home", value: "/" },
  { label: "Diamonds", value: "/diamonds" },
  { label: "Education", value: "/education" },
  { label: "Buying Guide", value: "/education/buying-guide" },
  { label: "Certification", value: "/education/certification" },
  { label: "4Cs", value: "/education/4cs" },
  { label: "Shapes", value: "/education/shapes" },
  { label: "About Us", value: "/about" },
  { label: "Contact Us", value: "/contact" },
  { label: "Hero Section", value: "/#hero" },
  { label: "Browse Shapes", value: "/#shapes" },
  { label: "Featured Diamonds", value: "/#featured" },
  { label: "Trust Pillars", value: "/#trust" },
  { label: "Client Stories", value: "/#reviews" },
  { label: "Education Teasers", value: "/#education" },
  { label: "Social", value: "/#social" },
];

export default function AdminHeaderPage() {
  const [messages, setMessages] = useState<string[]>(initialData.announcementMessages);
  const [logo, setLogo] = useState(initialData.logo);
  const [links, setLinks] = useState<NavLink[]>(initialData.navLinks);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [dynamicSections, setDynamicSections] = useState<{ label: string; value: string }[]>([]);

  const combinedSections = [...AVAILABLE_SECTIONS, ...dynamicSections];

  // Track which sublinks are in "custom" mode
  const [customUrls, setCustomUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function fetchNav() {
      try {
        const res = await fetch("/api/admin/navigation");
        if (res.ok) {
          const data = await res.json();
          // Backward compatibility check
          if (Array.isArray(data)) {
            setLinks(data);
          } else if (data) {
            if (data.announcementMessages) setMessages(data.announcementMessages);
            if (data.logo) setLogo(data.logo);
            if (data.links) setLinks(data.links);
          }
        }
      } catch (err) {
        console.error("Failed to load navigation", err);
      } finally {
        setLoading(false);
      }
    }

    async function fetchMetadata() {
      try {
        const [typesRes, catsRes] = await Promise.all([
          fetch("/api/admin/diamonds/types"),
          fetch("/api/admin/diamonds/categories")
        ]);
        
        let newSections: { label: string; value: string }[] = [];
        
        if (typesRes.ok) {
          const types = await typesRes.json();
          newSections.push(...types.map((t: any) => ({ 
            label: `Diamond Type: ${t.name}`, 
            value: `/diamonds/type/${t.slug}` 
          })));
        }
        
        if (catsRes.ok) {
          const cats = await catsRes.json();
          newSections.push(...cats.map((c: any) => ({ 
            label: `Diamond Category: ${c.name}`, 
            value: `/diamonds/category/${c.slug}` 
          })));
        }
        
        setDynamicSections(newSections);
      } catch (err) {
        console.error("Failed to load metadata for nav", err);
      }
    }

    fetchNav();
    fetchMetadata();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch("/api/admin/navigation", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          announcementMessages: messages,
          logo,
          links,
        }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to save navigation.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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
        setLogo(data.url);
      } else {
        alert("Upload failed.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("An error occurred during upload.");
    }
  };

  const handleReset = () => {
    if (confirm("Reset to initial values?")) {
      setMessages(initialData.announcementMessages);
      setLogo(initialData.logo);
      setLinks(initialData.navLinks);
    }
  };

  return (
    <div className="p-8 max-w-4xl">
      <AdminPageHeader 
        title="Header & Navigation"
        description="Manage the announcement marquee, brand logo, and primary navigation links."
        onSave={handleSave}
        onReset={handleReset}
        saving={saving}
        saved={saved}
      />

      {loading ? (
        <div className="flex justify-center items-center py-20 text-[var(--color-platinum-600)]">
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : (
      <div className="flex flex-col gap-10 mt-8">
        {/* ── Logo ── */}
        <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
          <h3 className="text-[0.65rem] font-bold tracking-[0.2em] uppercase text-[var(--color-obsidian)] mb-4">Brand Logo</h3>
          <div className="flex items-center gap-6">
            <div className="w-48 h-24 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm flex items-center justify-center p-4">
              <img src={logo} alt="Logo Preview" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="flex-grow flex flex-col gap-3">
              <input 
                type="text" 
                value={logo} 
                onChange={(e) => setLogo(e.target.value)}
                className="input-luxury text-xs font-mono"
                placeholder="/images/Logo/LOGO.png"
              />
              <label className="btn-luxury btn-outline py-2 px-4 text-[10px] flex items-center gap-2 w-fit cursor-pointer hover:bg-[var(--color-obsidian)] hover:text-white transition-colors">
                <ImageIcon size={14} /> Upload New Logo
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleLogoUpload} 
                  className="hidden" 
                />
              </label>
            </div>
          </div>
        </div>

        {/* ── Announcement Bar ── */}
        <AdminListEditor
          label="Announcement Marquee"
          description="Messages that scroll at the very top of every page."
          items={messages}
          addButtonLabel="Add Message"
          onAdd={() => setMessages([...messages, ""])}
          onRemove={(idx) => setMessages(messages.filter((_, i) => i !== idx))}
          onReorder={setMessages}
          renderItem={(msg, idx) => (
            <input 
              type="text"
              value={msg}
              onChange={(e) => {
                const newMsgs = [...messages];
                newMsgs[idx] = e.target.value;
                setMessages(newMsgs);
              }}
              placeholder="e.g., Free Worldwide Shipping"
              className="input-luxury"
            />
          )}
        />

        {/* ── Navigation Links ── */}
        <AdminListEditor
          label="Main Navigation"
          description="Primary links in the navbar (desktop and mobile)."
          items={links}
          addButtonLabel="Add Link"
          onAdd={() => setLinks([...links, { label: "", href: "" }])}
          onRemove={(idx) => setLinks(links.filter((_, i) => i !== idx))}
          onReorder={setLinks}
          keyExtractor={(item, idx) => (item as any).id || `${item.label}-${item.href}-${idx}`}
          renderItem={(link, idx) => (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Label</label>
                  <input 
                    type="text"
                    value={link.label}
                    onChange={(e) => {
                      const newLinks = [...links];
                      newLinks[idx] = { ...newLinks[idx], label: e.target.value };
                      setLinks(newLinks);
                    }}
                    className="input-luxury"
                    placeholder="e.g., Diamonds"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Link Target / URL</label>
                  <div className="flex flex-col gap-2">
                    {/* Dropdown for Selection */}
                    <div className="relative">
                      <select 
                        value={customUrls[`p-${idx}`] || (!combinedSections.some(s => s.value === link.href) && link.href !== "") ? "custom" : link.href}
                        onChange={(e) => {
                          const val = e.target.value;
                          const section = combinedSections.find(s => s.value === val);
                          
                          if (val === "custom") {
                            setCustomUrls(prev => ({ ...prev, [`p-${idx}`]: true }));
                          } else {
                            setCustomUrls(prev => ({ ...prev, [`p-${idx}`]: false }));
                            const newLinks = [...links];
                            newLinks[idx] = { ...newLinks[idx], href: val };
                            // Auto-fill label if empty
                            if (!newLinks[idx].label && section) {
                              newLinks[idx].label = section.label.replace(/^Diamond (Type|Category): /, "");
                            }
                            setLinks(newLinks);
                          }
                        }}
                        className="input-luxury pr-10 appearance-none bg-white relative z-10 text-[var(--color-obsidian)]"
                      >
                        <option value="">Select Section...</option>
                        {combinedSections.map((sec, sIdx) => (
                          <option key={`${sec.value}-${sIdx}`} value={sec.value}>{sec.label}</option>
                        ))}
                        <option value="custom">── Custom URL / External ──</option>
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none z-20 text-[var(--color-blush)]">
                        <svg width="12" height="8" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>

                    {/* Manual Input (shown if Custom selected or value is unknown) */}
                    {(customUrls[`p-${idx}`] || (!combinedSections.some(s => s.value === link.href) && link.href !== "")) && (
                      <div className="relative">
                        <input 
                          type="text"
                          value={link.href}
                          onChange={(e) => {
                            const newLinks = [...links];
                            newLinks[idx] = { ...newLinks[idx], href: e.target.value };
                            setLinks(newLinks);
                          }}
                          placeholder="Enter custom URL or anchor (e.g., /my-page or #section)"
                          className="input-luxury pl-8"
                          autoFocus
                        />
                        <LinkIcon size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-400)]" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Sub-links (Mega Menu) */}
              <div className="mt-2 pl-6 border-l-2 border-[var(--color-platinum)]/20">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-[9px] font-bold tracking-[0.2em] uppercase text-[var(--color-platinum-600)]">Sub-options (Mega Menu)</h4>
                  <button 
                    onClick={() => {
                      const newLinks = [...links];
                      const mega = [...(newLinks[idx].mega || [])];
                      mega.push({ label: "", href: "" });
                      newLinks[idx] = { ...newLinks[idx], mega };
                      setLinks(newLinks);
                    }}
                    className="text-[9px] font-bold tracking-widest uppercase text-[var(--color-blush)] hover:text-[var(--color-blush-light)] flex items-center gap-1"
                  >
                    <Plus size={10} /> Add Sub-link
                  </button>
                </div>
                
                <div className="flex flex-col gap-3">
                  {(link.mega || []).map((sub, sIdx) => {
                    const subHref = sub.href || "";
                    const isKnownValue = AVAILABLE_SECTIONS.some(s => s.value === subHref);
                    const isCustom = customUrls[`${idx}-${sIdx}`] || (!isKnownValue && subHref !== "");

                    return (
                      <div key={sIdx} className="flex gap-3 items-start border-b border-[var(--color-platinum)]/10 pb-3 last:border-0 last:pb-0">
                        <div className="flex-grow grid grid-cols-2 gap-3">
                          <input 
                            type="text"
                            placeholder="Sub Label"
                            value={sub.label}
                            onChange={(e) => {
                              const newLinks = [...links];
                              const mega = [...(newLinks[idx].mega || [])];
                              mega[sIdx] = { ...mega[sIdx], label: e.target.value };
                              newLinks[idx] = { ...newLinks[idx], mega };
                              setLinks(newLinks);
                            }}
                            className="input-luxury py-2 text-[11px]"
                          />
                          
                          <div className="flex flex-col gap-2">
                            <div className="relative">
                              <select
                                value={isCustom ? "custom" : subHref}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  const section = combinedSections.find(s => s.value === val);

                                  if (val === "custom") {
                                    setCustomUrls(prev => ({ ...prev, [`${idx}-${sIdx}`]: true }));
                                  } else {
                                    setCustomUrls(prev => ({ ...prev, [`${idx}-${sIdx}`]: false }));
                                    const newLinks = [...links];
                                    const mega = [...(newLinks[idx].mega || [])];
                                    mega[sIdx] = { ...mega[sIdx], href: val };
                                    
                                    // Auto-fill label if empty
                                    if (!mega[sIdx].label && section) {
                                      mega[sIdx].label = section.label.replace(/^Diamond (Type|Category): /, "");
                                    }

                                    newLinks[idx] = { ...newLinks[idx], mega };
                                    setLinks(newLinks);
                                  }
                                }}
                                className="input-luxury py-2 text-[11px] appearance-none pr-8 bg-white relative z-10 text-[var(--color-obsidian)]"
                              >
                                <option value="">Select Section...</option>
                                {combinedSections.map((sec, ssIdx) => (
                                  <option key={`${sec.value}-${ssIdx}`} value={sec.value}>{sec.label}</option>
                                ))}
                                <option value="custom">── Custom URL ──</option>
                              </select>
                              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none z-20 text-[var(--color-blush)]">
                                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                              </div>
                            </div>

                            {isCustom && (
                              <div className="relative">
                                <input 
                                  type="text"
                                  placeholder="Enter Custom URL (e.g. /my-page)"
                                  value={subHref}
                                  onChange={(e) => {
                                    const newLinks = [...links];
                                    const mega = [...(newLinks[idx].mega || [])];
                                    mega[sIdx] = { ...mega[sIdx], href: e.target.value };
                                    newLinks[idx] = { ...newLinks[idx], mega };
                                    setLinks(newLinks);
                                  }}
                                  className="input-luxury py-2 text-[11px] pl-7 w-full"
                                  autoFocus
                                />
                                <LinkIcon size={10} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--color-platinum-400)]" />
                              </div>
                            )}
                          </div>
                        </div>

                        <button 
                          onClick={() => {
                            const newLinks = [...links];
                            const mega = (newLinks[idx].mega || []).filter((_, i) => i !== sIdx);
                            newLinks[idx] = { ...newLinks[idx], mega };
                            setLinks(newLinks);
                            const newCustom = { ...customUrls };
                            delete newCustom[`${idx}-${sIdx}`];
                            setCustomUrls(newCustom);
                          }}
                          className="p-1.5 mt-0.5 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    );
                  })}
                  {(link.mega || []).length === 0 && (
                    <p className="text-[10px] text-[var(--color-platinum-400)] italic">No sub-options.</p>
                  )}
                </div>
              </div>
            </div>
          )}
        />
      </div>
      )}
    </div>
  );
}

