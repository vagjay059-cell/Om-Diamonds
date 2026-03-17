"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, Eye, Loader2, Star, CheckCircle2, XCircle, Upload, Download } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Diamond } from "@/types/diamond";
import CsvImportModal from "@/components/admin/CsvImportModal";
import Papa from "papaparse";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminDiamondsPage() {
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState("");
  const [shape, setShape]       = useState("");
  const [isCsvModalOpen, setIsCsvModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkLoading, setBulkLoading] = useState(false);

  const loadDiamonds = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("sort", "newest");
      if (search) params.set("search", search);
      if (shape)  params.set("shapes", shape);
      
      const res = await fetch(`/api/admin/diamonds?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const results = Array.isArray(data) ? data : (data.diamonds || []);
        setDiamonds(results);
      }
    } catch (error) {
      console.error("Failed to load diamonds", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadDiamonds();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, shape]);

  const handleDelete = async (id: string, sku: string) => {
    if (!confirm(`Are you sure you want to delete diamond ${sku}?`)) return;
    try {
      const res = await fetch(`/api/admin/diamonds/${id}`, { method: "DELETE" });
      if (res.ok) {
        setDiamonds(prev => prev.filter(d => d.id !== id));
      } else {
        alert("Failed to delete diamond");
      }
    } catch (error) {
      alert("Error deleting diamond");
    }
  };

  const toggleFeatured = async (diamond: Diamond) => {
    try {
      const res = await fetch(`/api/admin/diamonds/${diamond.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_featured: !diamond.is_featured }),
      });
      if (res.ok) {
        setDiamonds(prev => prev.map(d => d.id === diamond.id ? { ...d, is_featured: !d.is_featured } : d));
      }
    } catch (error) {
      console.error("Failed to toggle featured status", error);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === diamonds.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(diamonds.map(d => d.id)));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!confirm(`Are you sure you want to delete ${selectedIds.size} diamonds?`)) return;

    setBulkLoading(true);
    try {
      const res = await fetch("/api/admin/diamonds/bulk", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: Array.from(selectedIds) }),
      });

      if (res.ok) {
        const data = await res.json();
        alert(`Successfully deleted ${data.deleted} diamonds.`);
        setSelectedIds(new Set());
        loadDiamonds();
      } else {
        alert("Failed to delete diamonds");
      }
    } catch (err) {
      alert("Error performing bulk delete");
    } finally {
      setBulkLoading(false);
    }
  };

  const handleBulkExport = () => {
    if (selectedIds.size === 0) return;
    
    const selectedDiamonds = diamonds.filter(d => selectedIds.has(d.id));
    
    const csvData = selectedDiamonds.map(d => ({
      sku: d.sku,
      title: d.title || "",
      type: d.type || "",
      category: Array.isArray(d.category) ? d.category.join(",") : d.category || "",
      tags: Array.isArray(d.tags) ? d.tags.join(",") : d.tags || "",
      shape: d.shape || "",
      carat: d.carat || 0,
      cut: d.cut || "",
      color: d.color || "",
      clarity: d.clarity || "",
      polish: d.polish || "",
      symmetry: d.symmetry || "",
      fluorescence: d.fluorescence || "",
      lab: d.lab || "",
      certificate_number: d.certificate_number || "",
      price: d.price || 0,
      is_available: d.is_available,
      is_featured: d.is_featured,
      is_bead: d.is_bead || false,
      carat_max: d.carat_max || "",
      price_max: d.price_max || ""
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `diamonds_export_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-obsidian)]">Diamond Inventory</h1>
          <p className="text-xs md:text-sm text-[var(--color-platinum-600)] mt-1">{diamonds.length} diamonds in catalog</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button 
            onClick={() => setIsCsvModalOpen(true)}
            className="btn-luxury btn-outline flex items-center justify-center gap-2 px-6 py-2.5"
          >
            <Upload size={16} /> Import CSV
          </button>
          <Link href="/admin/diamonds/new" className="btn-luxury btn-primary flex items-center justify-center gap-2 px-6 py-2.5">
            <Plus size={16} /> Add Diamond
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-600)]" />
          <input
            type="text"
            placeholder="Search by SKU or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-luxury pl-10 h-10 w-full"
          />
        </div>

        <select 
          value={shape}
          onChange={(e) => setShape(e.target.value)}
          className="input-luxury h-10 w-full sm:w-40"
        >
          <option value="">All Shapes</option>
          <option value="Round">Round</option>
          <option value="Oval">Oval</option>
          <option value="Emerald">Emerald</option>
          <option value="Cushion">Cushion</option>
          <option value="Pear">Pear</option>
          <option value="Radiant">Radiant</option>
          <option value="Princess">Princess</option>
          <option value="Asscher">Asscher</option>
          <option value="Marquise">Marquise</option>
        </select>
      </div>

      {/* Bulk Action Bar */}
      <AnimatePresence>
        {selectedIds.size > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mb-6 p-4 bg-[var(--color-obsidian)] text-white rounded-lg flex items-center justify-between shadow-lg"
          >
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold">{selectedIds.size} diamonds selected</span>
              <button 
                onClick={() => setSelectedIds(new Set())}
                className="text-xs text-[var(--color-platinum-400)] hover:text-white underline"
              >
                Clear Selection
              </button>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handleBulkExport}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-md text-sm transition-colors"
              >
                <Download size={14} /> Export CSV
              </button>
              <button 
                onClick={handleBulkDelete}
                disabled={bulkLoading}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-md text-sm transition-colors"
              >
                {bulkLoading ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
                Delete Selected
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Table */}
      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden shadow-sm">
        {loading ? (
          <div className="py-24 flex flex-col items-center justify-center text-[var(--color-platinum-600)]">
            <Loader2 size={32} className="animate-spin mb-4" />
            <p className="text-sm">Fetching catalog...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="border-b-2 border-[var(--color-platinum)] bg-[var(--color-ivory-50)]/50">
                  <th className="py-4 px-4 w-10">
                    <input 
                      type="checkbox" 
                      className="rounded border-[var(--color-platinum)] text-[var(--color-blush)] focus:ring-[var(--color-blush)] cursor-pointer"
                      checked={diamonds.length > 0 && selectedIds.size === diamonds.length}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  {["SKU","Shape","Carat","Color","Clarity","Price","Lab","Status","Actions"].map((h) => (
                    <th key={h} className="text-left py-4 px-4 text-[0.6rem] font-bold tracking-widest uppercase text-[var(--color-obsidian)]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-platinum)]">
                {diamonds.map((d) => (
                  <tr key={d.id} className="hover:bg-[var(--color-ivory-50)] transition-colors">
                    <td className="py-4 px-4 w-10">
                      <input 
                        type="checkbox" 
                        className="rounded border-[var(--color-platinum)] text-[var(--color-blush)] focus:ring-[var(--color-blush)] cursor-pointer"
                        checked={selectedIds.has(d.id)}
                        onChange={() => toggleSelect(d.id)}
                      />
                    </td>
                    <td className="py-4 px-4 text-xs font-mono text-[var(--color-blush)] font-semibold">{d.sku}</td>
                    <td className="py-4 px-4 text-sm capitalize font-medium">{d.shape}</td>
                    <td className="py-4 px-4 text-sm font-medium">{d.carat.toFixed(2)}ct</td>
                    <td className="py-4 px-4 text-sm">{d.color}</td>
                    <td className="py-4 px-4 text-sm">{d.clarity}</td>
                    <td className="py-4 px-4 text-sm font-bold text-[var(--color-obsidian)]">{formatPrice(d.price)}</td>
                    <td className="py-4 px-4 text-xs font-medium text-[var(--color-platinum-600)]">{d.lab}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => toggleFeatured(d)}
                          title={d.is_featured ? "Featured on Home" : "Not Featured"}
                          className={`transition-colors ${d.is_featured ? "text-amber-500" : "text-[var(--color-platinum)] hover:text-amber-200"}`}
                        >
                          <Star size={18} fill={d.is_featured ? "currentColor" : "none"} />
                        </button>
                        {d.is_available ? (
                          <span title="Available"><CheckCircle2 size={18} className="text-emerald-500" /></span>
                        ) : (
                          <span title="Sold / Unavailable"><XCircle size={18} className="text-red-400" /></span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <Link href={`/diamonds/${d.id}`} className="text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)] transition-colors" title="View Storefront">
                          <Eye size={18} />
                        </Link>
                        <Link href={`/admin/diamonds/${d.id}`} className="text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors" title="Edit">
                          <Edit size={18} />
                        </Link>
                        <button 
                          onClick={() => handleDelete(d.id!, d.sku)}
                          className="text-[var(--color-platinum-600)] hover:text-red-500 transition-colors" 
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && diamonds.length === 0 && (
          <div className="py-24 text-center">
            <p className="text-sm text-[var(--color-platinum-600)] mb-4">No diamonds found matching your criteria.</p>
            <button onClick={() => { setSearch(""); setShape(""); }} className="btn-luxury btn-outline px-4 py-2 text-xs">Clear Filters</button>
          </div>
        )}
      </div>

      <CsvImportModal 
        isOpen={isCsvModalOpen} 
        onClose={() => setIsCsvModalOpen(false)} 
        onSuccess={() => loadDiamonds()} 
      />
    </div>
  );
}
