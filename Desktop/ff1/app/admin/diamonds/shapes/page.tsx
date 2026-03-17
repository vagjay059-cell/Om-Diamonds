"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Trash2, Loader2, Gem, LayoutGrid, ImageIcon } from "lucide-react";

interface DiamondShape {
  id: string;
  name: string;
  slug: string;
  image: string;
  diamond_count?: number;
  is_active: boolean;
  show_on_homepage: boolean;
}

export default function ShapeManagementPage() {
  const [shapes, setShapes] = useState<DiamondShape[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchShapes = async () => {
    try {
      const res = await fetch("/api/admin/diamonds/shapes");
      if (res.ok) {
        setShapes(await res.json());
      }
    } catch (error) {
      console.error("Failed to fetch shapes", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchShapes();
  }, []);

  const handleDelete = async (identifier: string) => {
    if (!confirm(`Are you sure you want to delete this shape? This cannot be undone.`)) return;
    setDeleting(identifier);
    try {
      const res = await fetch(`/api/admin/diamonds/shapes/${identifier}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setShapes(prev => prev.filter(s => s.id !== identifier && s.slug !== identifier));
      } else {
        const err = await res.json();
        alert(`Failed to delete shape: ${err.error || 'Unknown error'}`);
      }
    } catch (error) {
      alert("Error deleting shape");
    } finally {
      setDeleting(null);
    }
  };

  const [uploading, setUploading] = useState<string | null>(null);

  const handleUploadIcon = async (slug: string, file: File) => {
    setUploading(slug);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("shapeSlug", slug);

      const res = await fetch("/api/admin/upload/shape-icon", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const { url } = await res.json();
        // Update shape with new image
        const updateRes = await fetch("/api/admin/diamonds/shapes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, image: url }),
        });

        if (updateRes.ok) {
          setShapes(prev => prev.map(s => s.slug === slug ? { ...s, image: url } : s));
        }
      } else {
        alert("Failed to upload icon");
      }
    } catch (error) {
      console.error("Icon upload error", error);
      alert("Error uploading icon");
    } finally {
      setUploading(null);
    }
  };

  const [newShapeName, setNewShapeName] = useState("");
  const [creating, setNewCreating] = useState(false);

  const handleCreateShape = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newShapeName.trim() || creating) return;

    setNewCreating(true);
    try {
      const slug = newShapeName.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, '');
      const res = await fetch("/api/admin/diamonds/shapes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newShapeName, slug, is_active: true, show_on_homepage: false }),
      });

      if (res.ok) {
        setNewShapeName("");
        await fetchShapes();
      } else {
        const err = await res.json();
        alert(`Failed to create shape: ${err.error || 'Internal server error'}`);
      }
    } catch (error) {
      console.error("Create shape error:", error);
      alert("Error creating shape. Check your internet connection.");
    } finally {
      setNewCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex flex-col items-center justify-center min-h-[60vh] text-[var(--color-platinum-600)]">
        <Loader2 size={32} className="animate-spin mb-4" />
        <p className="text-sm tracking-widest uppercase">Initializing Shapes Center...</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-obsidian)] flex items-center gap-3">
            <LayoutGrid className="text-[var(--color-blush)]" />
            Diamond Shapes Center
          </h1>
          <p className="text-sm text-[var(--color-platinum-600)] mt-1 uppercase tracking-wider">Inventory categorization & silhouettes</p>
        </div>
        <Link href="/admin/homepage/shapes" className="btn-luxury btn-outline px-4 py-2 flex items-center gap-2 text-[10px]">
          <Gem size={14} /> Homepage Grid Editor
        </Link>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Inline Create Card */}
        <div className="bg-[var(--color-ivory-50)] border border-dashed border-[var(--color-platinum-400)] rounded-sm p-6 flex flex-col items-center text-center group hover:border-[var(--color-blush)] transition-all">
          <div className="w-16 h-16 mb-6 flex items-center justify-center bg-white rounded-full p-2 border border-[var(--color-platinum-100)] shadow-sm">
            <Plus size={24} className="text-[var(--color-platinum-400)] group-hover:text-[var(--color-blush)] transition-colors" />
          </div>
          <form onSubmit={handleCreateShape} className="w-full mt-auto">
            <input 
              type="text" 
              placeholder="ENTER SHAPE NAME..."
              value={newShapeName}
              onChange={(e) => setNewShapeName(e.target.value)}
              className="w-full text-center bg-transparent border-b border-[var(--color-platinum)] focus:border-[var(--color-blush)] outline-none text-[10px] font-bold tracking-[0.2em] uppercase py-2 mb-6"
            />
            <button
               type="submit"
               disabled={!newShapeName.trim() || creating}
               className="btn-luxury btn-primary w-full py-2.5 flex items-center justify-center gap-2 text-[10px]"
            >
              {creating ? <Loader2 size={12} className="animate-spin" /> : <Plus size={12} />}
              CREATE NEW SHAPE
            </button>
          </form>
        </div>

        {shapes.map((shape) => (
          <div key={shape.id || shape.slug} className="bg-white border border-[var(--color-platinum)] rounded-sm p-6 flex flex-col items-center text-center group hover:shadow-md transition-all relative">
            <div className="w-16 h-16 mb-4 flex items-center justify-center bg-[var(--color-ivory-50)] rounded-full p-2 border border-[var(--color-platinum-100)] relative overflow-hidden group/img">
               {shape.image ? (
                 <img 
                   src={shape.image} 
                   alt={shape.name} 
                   className="w-12 h-12 object-contain grayscale group-hover:grayscale-0 transition-all opacity-80 group-hover:opacity-100"
                   onError={(e) => {
                     (e.target as any).src = "https://cdn-icons-png.flaticon.com/512/1000/1000966.png";
                   }}
                 />
               ) : (
                 <ImageIcon className="text-[var(--color-platinum-200)]" size={32} />
               )}
               <label className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity cursor-pointer">
                  {uploading === shape.slug ? (
                    <Loader2 size={16} className="text-white animate-spin" />
                  ) : (
                    <Plus size={16} className="text-white" />
                  )}
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleUploadIcon(shape.slug, file);
                    }}
                  />
               </label>
            </div>
            
            <h3 className="font-bold text-[var(--color-obsidian)] uppercase tracking-[0.15em] text-xs mb-1">{shape.name}</h3>
            <p className="text-[9px] text-[var(--color-platinum-400)] uppercase font-mono mb-4">{shape.slug}</p>
            
            <div className="flex flex-col gap-2 w-full mb-6">
              <div className="flex items-center justify-center gap-1.5 px-3 py-1 bg-[var(--color-ivory-50)] rounded-sm border border-[var(--color-platinum-100)]">
                <Gem size={10} className="text-[var(--color-blush)]" />
                <span className="text-[10px] font-bold text-[var(--color-obsidian-600)]">{shape.diamond_count || 0} Products</span>
              </div>
              <div className="flex gap-2">
                <span className={`text-[8px] uppercase tracking-tighter px-1.5 py-0.5 rounded-sm border ${shape.is_active ? 'border-emerald-200 text-emerald-600 bg-emerald-50' : 'border-gray-200 text-gray-400 bg-gray-50'}`}>
                  {shape.is_active ? 'Active' : 'Hidden'}
                </span>
                <span className={`text-[8px] uppercase tracking-tighter px-1.5 py-0.5 rounded-sm border ${shape.show_on_homepage ? 'border-amber-200 text-amber-600 bg-amber-50' : 'border-gray-200 text-gray-400 bg-gray-50'}`}>
                  {shape.show_on_homepage ? 'Grid' : 'Private'}
                </span>
              </div>
            </div>

            <button
               onClick={() => handleDelete(shape.id || shape.slug)}
               disabled={deleting === (shape.id || shape.slug)}
               className="text-[10px] uppercase tracking-widest font-bold text-red-300 hover:text-red-500 transition-colors flex items-center gap-1.5 mt-auto opacity-0 group-hover:opacity-100 disabled:opacity-50"
            >
              {deleting === (shape.id || shape.slug) ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
              REMOVE
            </button>
          </div>
        ))}

        {shapes.length === 0 && (
          <div className="col-span-full py-20 bg-white border border-dashed border-[var(--color-platinum)] rounded-sm text-center">
            <p className="text-[var(--color-platinum-600)] text-sm tracking-widest uppercase">No custom shapes found</p>
            <p className="text-[var(--color-platinum-400)] text-[10px] mt-2">Shapes are created during diamond entry or here center.</p>
          </div>
        )}
      </div>
    </div>
  );
}
