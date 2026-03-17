"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, RefreshCw, Check, AlertTriangle, Globe } from "lucide-react";
import type { UrlRegistryEntry, UrlStatus } from "@/lib/urlRegistryService";

const STATUS_STYLES: Record<UrlStatus, string> = {
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  redirected: "bg-amber-100 text-amber-700 border-amber-200",
  deleted: "bg-red-100 text-red-700 border-red-200",
};

const TYPE_STYLES: Record<string, string> = {
  product: "bg-blue-100 text-blue-700",
  category: "bg-purple-100 text-purple-700",
  filter: "bg-pink-100 text-pink-700",
  static: "bg-gray-100 text-gray-700",
  education: "bg-teal-100 text-teal-700",
};

export default function AdminSeoPage() {
  const [urls, setUrls] = useState<UrlRegistryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [editSlug, setEditSlug] = useState<string | null>(null);
  const [redirectTarget, setRedirectTarget] = useState("");
  const [saving, setSaving] = useState(false);
  const [showModifiedOnly, setShowModifiedOnly] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await fetch("/api/admin/urls");
    const data = await res.json();
    setUrls(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleMarkRedirect = async (slug: string) => {
    if (!redirectTarget.trim()) {
      alert("Please enter a redirect target URL.");
      return;
    }
    setSaving(true);
    await fetch("/api/admin/urls", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, status: "redirected", redirectTarget }),
    });
    setSaving(false);
    setEditSlug(null);
    setRedirectTarget("");
    load();
  };

  const handleReactivate = async (slug: string) => {
    await fetch("/api/admin/urls", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, status: "active", redirectTarget: null }),
    });
    load();
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(`Are you sure you want to permanently delete data for ${slug}?`)) return;
    setSaving(true);
    const res = await fetch(`/api/admin/urls?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      load();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to delete URL");
    }
    setSaving(false);
  };

  let filtered = filter === "all" ? urls : urls.filter((u) => u.type === filter);
  if (showModifiedOnly) {
    filtered = filtered.filter(u => u.isModified);
  }

  const counts = {
    all: urls.length,
    active: urls.filter((u) => u.status === "active").length,
    redirected: urls.filter((u) => u.status === "redirected").length,
    modified: urls.filter((u) => u.isModified).length,
  };

  const [seoModalOpen, setSeoModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<UrlRegistryEntry | null>(null);
  const [newSeoTitle, setNewSeoTitle] = useState("");
  const [newSeoDesc, setNewSeoDesc] = useState("");
  const [newSlug, setNewSlug] = useState("");

  const openSeoModal = (entry: UrlRegistryEntry) => {
    setEditingEntry(entry);
    setNewSeoTitle(entry.seoTitle || "");
    setNewSeoDesc(entry.seoDescription || "");
    setNewSlug(entry.slug);
    setSeoModalOpen(true);
  };

  const handleSaveSeo = async () => {
    if (!editingEntry) return;
    setSaving(true);

    const isSlugChanged = newSlug !== editingEntry.slug;

    const res = await fetch("/api/admin/urls", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: editingEntry.slug,
        newSlug: isSlugChanged ? newSlug : undefined,
        seoTitle: newSeoTitle,
        seoDescription: newSeoDesc,
      }),
    });

    if (res.ok) {
      setSeoModalOpen(false);
      load();
    } else {
      const err = await res.json();
      alert(err.error || "Failed to save SEO");
    }
    setSaving(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Edit SEO Modal */}
      {seoModalOpen && editingEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-lg rounded-sm shadow-2xl overflow-hidden"
          >
            <div className="p-6 border-b border-[var(--color-platinum)] flex justify-between items-center">
              <h2 className="text-xl font-serif text-[var(--color-obsidian)]">Edit Page SEO</h2>
              <button onClick={() => setSeoModalOpen(false)} className="text-[var(--color-platinum-400)] hover:text-black">✕</button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="block text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-platinum-600)] mb-2">URL Slug</label>
                <input 
                  value={newSlug} 
                  onChange={(e) => setNewSlug(e.target.value)}
                  className="input-luxury w-full text-sm py-2" 
                  placeholder="/example"
                />
                <p className="text-[10px] text-amber-600 mt-1 italic">Adding a new slug will create a redirect link that points back to this canonical page.</p>
              </div>
              <div>
                <label className="block text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-platinum-600)] mb-2">Meta Title</label>
                <input 
                  value={newSeoTitle} 
                  onChange={(e) => setNewSeoTitle(e.target.value)}
                  className="input-luxury w-full text-sm py-2" 
                  placeholder="Leave empty for auto-generated title"
                />
              </div>
              <div>
                <label className="block text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-platinum-600)] mb-2">Meta Description</label>
                <textarea 
                  value={newSeoDesc} 
                  onChange={(e) => setNewSeoDesc(e.target.value)}
                  className="input-luxury w-full text-sm py-2 min-h-24 resize-none" 
                  placeholder="Leave empty for auto-generated description"
                />
              </div>
            </div>
            <div className="p-6 bg-[var(--color-ivory-50)] border-t border-[var(--color-platinum)] flex justify-end gap-3">
              <button onClick={() => setSeoModalOpen(false)} className="btn-luxury btn-outline px-6 py-2 py-2">Cancel</button>
              <button onClick={handleSaveSeo} disabled={saving} className="btn-luxury btn-primary px-8 py-2">
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">URL Registry</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1">
            Every public URL is tracked here. Marked pages never return 404s — they always redirect.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <Check size={12} /> {counts.active} Active
            </span>
            <span className="flex items-center gap-1.5 text-amber-700">
              <RefreshCw size={12} /> {counts.redirected} Redirected
            </span>
            <span className="flex items-center gap-1.5 text-blue-700">
              <Check size={12} /> {counts.modified} Modified
            </span>
          </div>
          <button onClick={load} className="btn-luxury btn-outline flex items-center gap-2 px-4 py-2 text-xs">
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Type Filter */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {["all", "product", "category", "filter", "static", "education"].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-sm border transition-all ${
              filter === t
                ? "bg-[var(--color-obsidian)] text-white border-[var(--color-obsidian)]"
                : "bg-white text-[var(--color-platinum-600)] border-[var(--color-platinum)] hover:border-[var(--color-obsidian)]"
            }`}
          >
            {t === "all" ? `All (${counts.all})` : t}
          </button>
        ))}
        <button
          onClick={() => setShowModifiedOnly(!showModifiedOnly)}
          className={`ml-auto px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-sm border transition-all flex items-center gap-2 ${
            showModifiedOnly
              ? "bg-amber-100 border-amber-300 text-amber-800"
              : "bg-white text-[var(--color-platinum-600)] border-[var(--color-platinum)] hover:border-[var(--color-obsidian)]"
          }`}
        >
          {showModifiedOnly ? <Check size={12} /> : null} Modified Only ({counts.modified})
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-[var(--color-platinum-600)]">
          <RefreshCw size={24} className="animate-spin mr-3" /> Loading registry...
        </div>
      ) : (
        <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--color-ivory-50)] border-b border-[var(--color-platinum)]">
                <th className="text-left px-4 py-3 text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)]">URL Slug</th>
                <th className="text-left px-4 py-3 text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)]">Type</th>
                <th className="text-left px-4 py-3 text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)]">Status</th>
                <th className="text-left px-4 py-3 text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)]">SEO</th>
                <th className="text-left px-4 py-3 text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-platinum-600)]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, i) => (
                <motion.tr
                  key={entry.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Globe size={12} className="text-[var(--color-platinum-400)] flex-shrink-0" />
                      <code className="text-xs font-mono text-[var(--color-obsidian)]">{entry.slug}</code>
                      <a
                        href={entry.slug}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--color-platinum-400)] hover:text-[var(--color-blush)] transition-colors"
                      >
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm ${TYPE_STYLES[entry.type] || ""}`}>
                      {entry.type}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm border ${STATUS_STYLES[entry.status]}`}>
                      {entry.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {(entry.seoTitle || entry.seoDescription) ? (
                      <span className="text-[9px] font-bold uppercase text-blue-600 flex items-center gap-1">
                        <Check size={10} /> Custom
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold uppercase text-[var(--color-platinum-400)]">Default</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openSeoModal(entry)}
                        className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-1 bg-white text-[var(--color-obsidian)] border border-[var(--color-platinum)] rounded-sm hover:border-[var(--color-obsidian)] transition-colors"
                      >
                        Edit SEO
                      </button>
                      {entry.status === "active" && (
                        <button
                          onClick={() => { setEditSlug(entry.slug); setRedirectTarget(""); }}
                          className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-sm hover:bg-amber-100 transition-colors"
                        >
                          <AlertTriangle size={10} /> Redirect
                        </button>
                      )}
                      {entry.status === "redirected" && (
                        <button
                          onClick={() => handleReactivate(entry.slug)}
                          className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-sm hover:bg-emerald-100 transition-colors"
                        >
                          <Check size={10} /> Reactivate
                        </button>
                      )}
                      {entry.isModified && (
                        <button
                          onClick={() => handleDelete(entry.slug)}
                          className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest px-2 py-1 bg-red-50 text-red-700 border border-red-200 rounded-sm hover:bg-red-100 transition-colors"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-12 text-center text-[var(--color-platinum-600)] text-sm">
              No URLs found for this filter.
            </div>
          )}
        </div>
      )}

      {/* Info box */}
      <div className="mt-8 p-5 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm text-sm">
        <p className="font-semibold text-[var(--color-obsidian)] mb-2 flex items-center gap-2">
          <AlertTriangle size={14} className="text-amber-500" /> SEO Safety Rules
        </p>
        <ul className="text-[var(--color-platinum-600)] text-xs space-y-1 list-disc ml-5">
          <li>URLs cannot be permanently deleted — only redirected to prevent Google 404 errors.</li>
          <li>All indexed URLs are tracked here automatically when pages are visited.</li>
          <li>Redirected URLs appear in the sitemap and route visitors to the target page via 301.</li>
          <li>Diamond product URLs are auto-registered when their detail page is first visited.</li>
        </ul>
      </div>
    </div>
  );
}
