"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Trash2, Edit2, Tag, ArrowLeft, Loader2, Hash } from "lucide-react";
import type { DiamondTag } from "@/types/diamond";

export default function DiamondTagsPage() {
  const [tags, setTags] = useState<DiamondTag[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTags = async () => {
    try {
      const res = await fetch("/api/admin/diamonds/tags");
      if (res.ok) {
        setTags(await res.json());
      }
    } catch (error) {
      console.error("Failed to load tags", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTags();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this diamond tag?")) return;
    try {
      const res = await fetch(`/api/admin/diamonds/tags/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchTags();
      }
    } catch (error) {
      alert("Error deleting tag");
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-[var(--color-platinum-600)]">
        <Loader2 size={32} className="animate-spin mb-4" />
        <p className="text-sm">Loading diamond tags...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)] text-left">Diamond Tags</h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1 text-left">Manage tags like VVS1, Investment Grade, GIA Certified, etc.</p>
        </div>
        <Link href="/admin/diamonds/tags/new" className="btn-luxury btn-primary flex items-center gap-2">
          <Plus size={16} /> Add Tag
        </Link>
      </div>

      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
              {["Name", "Slug", "Diamonds", "Created", "Actions"].map((h) => (
                <th key={h} className="text-left py-3.5 px-6 text-[0.6rem] font-bold tracking-[0.2em] uppercase text-[var(--color-platinum-600)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tags.map((tag) => (
              <tr key={tag.id} className="border-b border-[var(--color-platinum)] hover:bg-[var(--color-ivory-50)] transition-colors">
                <td className="py-4 px-6 text-sm font-bold text-[var(--color-obsidian)] text-left flex items-center gap-2">
                  <Hash size={14} className="text-[var(--color-blush)]" />
                  {tag.name}
                </td>
                <td className="py-4 px-6 text-xs font-mono text-[var(--color-platinum-600)] text-left">/tag/{tag.slug}</td>
                <td className="py-4 px-6 text-sm font-medium text-[var(--color-obsidian)] text-left">
                  <span className="bg-[var(--color-ivory-100)] px-2 py-0.5 rounded-sm border border-[var(--color-platinum)]">
                    {tag.diamond_count ?? 0}
                  </span>
                </td>
                <td className="py-4 px-6 text-xs text-[var(--color-platinum-600)] text-left">
                  {tag.created_at ? new Date(tag.created_at).toLocaleDateString() : "N/A"}
                </td>
                <td className="py-4 px-6 text-left">
                  <div className="flex items-center gap-3">
                    <Link href={`/admin/diamonds/tags/${tag.id}`} className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors">
                      <Edit2 size={16} />
                    </Link>
                    <button onClick={() => handleDelete(tag.id)} className="p-2 text-[var(--color-platinum-400)] hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {tags.length === 0 && (
              <tr>
                <td colSpan={5} className="py-20 text-center text-sm text-[var(--color-platinum-600)] italic">
                  No diamond tags found. Click "Add Tag" to create one.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
