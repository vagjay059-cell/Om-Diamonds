"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Edit2, Trash2, Eye, Star, FileText, Upload } from "lucide-react";
import { BlogPost } from "@/lib/blogService";
import DocImport from "@/components/admin/blog/DocImport";
import { useRouter } from "next/navigation";

export default function BlogListing() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const router = useRouter();

  const fetchBlogs = () => {
    setLoading(true);
    fetch("/api/admin/blogs")
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching blogs", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const toggleFeatured = async (id: string, current: boolean) => {
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_featured: !current }),
      });
      if (res.ok) {
        setBlogs(prev => prev.map(b => b.id === id ? { ...b, is_featured: !current } : b));
      }
    } catch (err) {
      console.error("Error toggling featured", err);
    }
  };

  const deleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    try {
      const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
      if (res.ok) {
        setBlogs(prev => prev.filter(b => b.id !== id));
      }
    } catch (err) {
      console.error("Error deleting blog", err);
    }
  };

  const handleDocImport = async (data: any) => {
    setIsImportModalOpen(false);
    // Create the blog and then redirect to edit page
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          status: "draft"
        }),
      });
      if (res.ok) {
        const newBlog = await res.json();
        // Redirect to edit page with a flag to show meta steps
        router.push(`/admin/education/${newBlog.id}?imported=true`);
      }
    } catch (err) {
      console.error("Error importing blog:", err);
      alert("Failed to create blog from document.");
    }
  };

  const filtered = blogs.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-light text-[var(--color-obsidian)] tracking-tight">Luxury Blog Board</h1>
          <p className="text-sm text-[var(--color-obsidian-600)] mt-1">Curate your brand's educational and inspirational content.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setIsImportModalOpen(true)}
            className="btn-luxury border-[var(--color-platinum)] hover:border-[var(--color-obsidian)] flex items-center gap-2 px-6"
          >
            <Upload size={16} className="text-[var(--color-blush)]" /> 
            <span className="text-[0.65rem] uppercase font-bold tracking-widest">Import from DOC</span>
          </button>
          <Link 
            href="/admin/education/new"
            className="btn-luxury btn-primary flex items-center gap-2 px-6"
          >
            <Plus size={16} /> 
            <span className="text-[0.65rem] uppercase font-bold tracking-widest">Write New Blog</span>
          </Link>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex bg-white px-6 py-4 border border-[var(--color-platinum)] rounded-sm items-center gap-4 shadow-sm">
        <div className="flex-1 relative group">
          <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--color-platinum-600)] group-focus-within:text-[var(--color-blush)] transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Search blogs by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-4 py-2 text-sm border-none focus:ring-0 focus:outline-none bg-transparent placeholder:text-[var(--color-platinum-400)] font-medium"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[var(--color-platinum)] rounded-sm overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[var(--color-ivory)] border-b border-[var(--color-platinum)]">
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[0.6rem] text-[var(--color-obsidian-600)]">Article Details</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[0.6rem] text-[var(--color-obsidian-600)]">Slug</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[0.6rem] text-[var(--color-obsidian-600)]">Status</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[0.6rem] text-[var(--color-obsidian-600)] text-center">Featured</th>
                <th className="px-8 py-5 font-bold uppercase tracking-widest text-[0.6rem] text-[var(--color-obsidian-600)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-platinum)]">
              {loading ? (
                [1, 2, 3].map(i => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={5} className="px-8 py-10">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-[var(--color-ivory)] rounded-sm" />
                        <div className="flex-1 space-y-2 py-1">
                          <div className="h-4 bg-[var(--color-ivory)] rounded w-1/4" />
                          <div className="h-3 bg-[var(--color-ivory)] rounded w-1/6" />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <FileText size={40} className="text-[var(--color-platinum)]" />
                      <p className="text-[var(--color-obsidian-600)] font-serif italic">No blog posts found.</p>
                      <button onClick={() => setIsImportModalOpen(true)} className="text-[var(--color-blush)] text-xs font-bold uppercase tracking-widest hover:underline mt-2">
                        Try importing a document
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((blog) => (
                  <tr key={blog.id} className="hover:bg-[var(--color-ivory-50)] transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        {blog.featuredImage ? (
                          <img src={blog.featuredImage} alt="" className="w-10 h-10 object-cover rounded-sm border border-[var(--color-platinum)]" />
                        ) : (
                          <div className="w-10 h-10 bg-[var(--color-ivory)] flex items-center justify-center rounded-sm text-[var(--color-platinum-600)]">
                            <FileText size={18} />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-[var(--color-obsidian)] text-base group-hover:text-[var(--color-blush)] transition-colors">{blog.title}</p>
                          <p className="text-[0.65rem] text-[var(--color-obsidian-400)] font-bold uppercase tracking-wider mt-0.5">
                            {new Date(blog.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-[var(--color-obsidian-600)] font-mono text-xs">
                      {blog.slug}
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[0.6rem] font-bold uppercase tracking-widest ${blog.status === "published" ? "bg-green-50 text-green-700 border border-green-100" : "bg-yellow-50 text-yellow-700 border border-yellow-100"}`}>
                        {blog.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <button 
                        onClick={() => toggleFeatured(blog.id, blog.is_featured)}
                        className={`transition-all transform hover:scale-110 ${blog.is_featured ? "text-yellow-500" : "text-[var(--color-platinum)] hover:text-yellow-500"}`}
                      >
                        <Star size={20} fill={blog.is_featured ? "currentColor" : "none"} strokeWidth={1.5} />
                      </button>
                    </td>
                    <td className="px-8 py-5 text-right space-x-3">
                      <Link href={`/blog/${blog.slug}`} target="_blank" className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)] transition-colors inline-block bg-[var(--color-ivory)] rounded-sm">
                        <Eye size={16} />
                      </Link>
                      <Link href={`/admin/education/${blog.id}`} className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-blush)] transition-colors inline-block bg-[var(--color-ivory)] rounded-sm">
                        <Edit2 size={16} />
                      </Link>
                      <button onClick={() => deleteBlog(blog.id)} className="p-2 text-[var(--color-platinum-600)] hover:text-red-500 transition-colors inline-block bg-[var(--color-ivory)] rounded-sm">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isImportModalOpen && (
        <DocImport 
          onImport={handleDocImport}
          onClose={() => setIsImportModalOpen(false)}
        />
      )}
    </div>
  );
}
