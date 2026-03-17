"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Trash2, Edit2, ShieldCheck, ShieldAlert, Tag, ArrowLeft, Loader2 } from "lucide-react";
import type { DiamondCategory } from "@/types/diamond";

export default function DiamondCategoriesPage() {
  const [categories, setCategories] = useState<DiamondCategory[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/admin/diamonds/categories");
      if (res.ok) {
        setCategories(await res.json());
      }
    } catch (error) {
      console.error("Failed to load categories", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this diamond category?")) return;
    try {
      const res = await fetch(`/api/admin/diamonds/categories/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchCategories();
      }
    } catch (error) {
      alert("Error deleting category");
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-[var(--color-platinum-600)]">
        <Loader2 size={32} className="animate-spin mb-4" />
        <p className="text-sm">Loading diamond categories...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)] text-left">Diamond Categories</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1 text-left">Manage categories like White, Black, Fancy, etc.</p>
        </div>
        <Link href="/admin/diamonds/categories/new" className="btn-luxury btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Category
        </Link>
      </div>

      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
              {["Name", "Slug", "Diamonds", "Status", "Created", "Actions"].map((h) => (
                <th key={h} className="text-left py-3.5 px-6 text-[0.6rem] font-bold tracking-[0.2em] uppercase text-[var(--color-platinum-600)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors">
                <td className="py-4 px-6 text-sm font-bold text-[var(--color-obsidian)] text-left">{cat.name}</td>
                <td className="py-4 px-6 text-xs font-mono text-[var(--color-platinum-600)] text-left">/{cat.slug}</td>
                <td className="py-4 px-6 text-sm font-medium text-[var(--color-obsidian)] text-left">
                  <span className="bg-[var(--color-ivory-100)] px-2 py-0.5 rounded-sm border border-[var(--color-platinum)]">
                    {cat.diamond_count ?? 0}
                  </span>
                </td>
                <td className="py-4 px-6 text-left">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${cat.is_enabled ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-gray-50 text-gray-500 border-gray-200"}`}>
                    {cat.is_enabled ? <ShieldCheck size={10} /> : <ShieldAlert size={10} />}
                    {cat.is_enabled ? "Enabled" : "Disabled"}
                  </span>
                </td>
                <td className="py-4 px-6 text-xs text-[var(--color-platinum-600)] text-left">
                  {cat.created_at ? new Date(cat.created_at).toLocaleDateString() : "N/A"}
                </td>
                <td className="py-4 px-6 text-left">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/diamonds/categories/${cat.id}`} className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors">
                      <Edit2 size={16} />
                    </Link>
                    <button onClick={() => handleDelete(cat.id)} className="p-2 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={6} className="py-20 text-center text-sm text-[var(--color-platinum-600)] italic">
                  No diamond categories found. Click "Add Category" to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
