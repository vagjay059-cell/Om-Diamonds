"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { 
  ArrowLeft, Save, Globe, Eye, Image as ImageIcon, Sparkles, Hash, 
  Layout, Settings, Edit3, Calendar, CheckCircle, Clock
} from "lucide-react";
import Link from "next/link";
import dynamic from 'next/dynamic';
import { BlogPost } from "@/lib/blogService";

const TinyMCEEditor = dynamic(() => import("@/components/admin/blog/TinyMCEEditor"), { ssr: false });

export default function BlogEditorPage({ id: propId }: { id?: string }) {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  
  const id = propId || (params?.id as string);
  const isNew = !id || id === "new";
  const justImported = searchParams.get("imported") === "true";

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showMetaAlert, setShowMetaAlert] = useState(justImported);
  const [isEditingSlug, setIsEditingSlug] = useState(false);
  
  const [blog, setBlog] = useState<Partial<BlogPost>>({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    featuredImage: "",
    metaTitle: "",
    metaDescription: "",
    keywords: [],
    status: "draft",
    is_featured: false,
  });

  useEffect(() => {
    if (!isNew && id) {
      setFetching(true);
      fetch(`/api/admin/blogs/${id}`)
        .then(res => {
          if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
          return res.json();
        })
        .then(data => {
          setBlog(data);
          setFetching(false);
        })
        .catch(err => {
          console.error(err);
          setFetching(false);
        });
    } else {
      setFetching(false);
    }
  }, [id, isNew]);

  const handleSave = async (statusOverride?: "draft" | "published") => {
    if (!blog.title) return alert("Please enter a title");
    setLoading(true);
    
    const status = statusOverride || blog.status;
    const finalBlog = { ...blog, status };

    try {
      const url = isNew ? "/api/admin/blogs" : `/api/admin/blogs/${id}`;
      const method = isNew ? "POST" : "PUT";
      
      const res = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalBlog),
      });

      if (res.ok) {
        router.push("/admin/education");
      } else {
        const err = await res.json();
        alert(err.error || "Failed to save blog");
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while saving.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("directory", "blogs");

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        setBlog(prev => ({ ...prev, featuredImage: data.url }));
      } else {
        alert("Upload failed");
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading image");
    } finally {
      setUploading(false);
    }
  };

  const generateSlugFromTitle = () => {
    if (!blog.title) return;
    const slug = blog.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setBlog({ ...blog, slug });
  };

  if (fetching) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--color-blush)]"></div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto pb-20">
      {/* Alert for Imported Docs */}
      {showMetaAlert && (
          <div className="mb-8 bg-[var(--color-blush-50)] border border-[var(--color-blush-100)] p-5 rounded-sm flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-[var(--color-blush)] text-white rounded-full">
                      <Sparkles size={20} />
                  </div>
                  <div>
                      <h4 className="text-sm font-bold text-[var(--color-obsidian)] uppercase tracking-widest">WordPress Import Successful</h4>
                      <p className="text-xs text-[var(--color-obsidian-600)] mt-1">Content has been imported. Please finalize the SEO metadata and publish the post.</p>
                  </div>
              </div>
              <button onClick={() => setShowMetaAlert(false)} className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[var(--color-blush)] hover:text-[var(--color-obsidian)] transition-colors">
                Dismiss
              </button>
          </div>
      )}

      <div className="mb-10 flex items-center justify-between border-b border-[var(--color-platinum)] pb-6">
        <div>
          <Link href="/admin/education" className="flex items-center gap-2 text-[0.6rem] uppercase font-bold tracking-[0.3em] text-[var(--color-obsidian-400)] hover:text-[var(--color-blush)] transition-colors mb-2">
            <ArrowLeft size={12} /> Back to Library
          </Link>
          <h1 className="text-3xl font-serif font-light text-[var(--color-obsidian)] tracking-tight">
            {isNew ? "Write New Entry" : "Edit Post"}
          </h1>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content Area (WordPress Left) */}
        <div className="flex-1 space-y-8">
          {/* Title and Permalink */}
          <div className="space-y-4 bg-white p-8 border border-[var(--color-platinum)] rounded-sm shadow-sm">
            <input 
              type="text" 
              placeholder="Enter title here"
              value={blog.title}
              onBlur={() => !blog.slug && generateSlugFromTitle()}
              onChange={(e) => setBlog({ ...blog, title: e.target.value })}
              className="w-full text-4xl font-serif font-light px-0 border-0 focus:ring-0 bg-transparent placeholder:text-[var(--color-platinum-300)] transition-all"
            />
            
            <div className="flex items-center gap-2 text-xs py-2 border-t border-[var(--color-ivory)]">
              <span className="font-bold uppercase tracking-widest text-[var(--color-obsidian-400)] text-[0.6rem]">Permalink:</span>
              <span className="text-[var(--color-obsidian-600)]">/blog/</span>
              {isEditingSlug ? (
                <div className="flex items-center gap-2">
                  <input 
                    type="text" 
                    value={blog.slug}
                    onChange={(e) => setBlog({ ...blog, slug: e.target.value })}
                    className="border-b border-[var(--color-blush)] px-1 py-0.5 outline-none min-w-[150px]"
                  />
                  <button onClick={() => setIsEditingSlug(false)} className="text-green-600 font-bold uppercase text-[0.6rem]">OK</button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="font-medium text-[var(--color-obsidian)] bg-[var(--color-ivory)] px-2 py-0.5 rounded-sm">{blog.slug || "auto-generated-slug"}</span>
                  <button onClick={() => setIsEditingSlug(true)} className="flex items-center gap-1 text-[var(--color-blush)] hover:underline text-[0.65rem] font-bold uppercase underline-offset-4">
                    Edit
                  </button>
                </div>
              )}
            </div>

            {/* TinyMCE Editor */}
            <div className="pt-4">
              <TinyMCEEditor 
                value={blog.content || ""} 
                onChange={(content) => setBlog({ ...blog, content })} 
                height={600}
              />
            </div>
          </div>

          {/* Excerpt Section */}
          <div className="bg-white p-8 border border-[var(--color-platinum)] rounded-sm shadow-sm space-y-4">
            <h3 className="font-serif text-xl font-light text-[var(--color-obsidian)] border-b border-[var(--color-ivory)] pb-4">Short Description</h3>
            <textarea 
              rows={4}
              placeholder="Excerpt provides a luxury summary for the blog card on the listing page..."
              value={blog.excerpt}
              onChange={(e) => setBlog({ ...blog, excerpt: e.target.value })}
              className="w-full text-sm border-0 border-l-2 border-[var(--color-ivory)] focus:border-[var(--color-blush)] p-4 transition-colors outline-none bg-[var(--color-ivory-50)] italic leading-loose"
            />
          </div>

          {/* Featured Image Section */}
          <div className="bg-white p-8 border border-[var(--color-platinum)] rounded-sm shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-light text-[var(--color-obsidian)] border-b border-[var(--color-ivory)] pb-4">Featured Image</h3>
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row items-center gap-4">
                 <div className="flex-1 relative group w-full">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-400)]" size={16} />
                    <input 
                      type="text" 
                      placeholder="Image URL (Unsplash/Cloudinary) or Upload below..."
                      value={blog.featuredImage}
                      onChange={(e) => setBlog({ ...blog, featuredImage: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 text-sm border border-[var(--color-platinum)] rounded-sm focus:border-[var(--color-blush)] transition-colors outline-none bg-transparent placeholder:text-[var(--color-platinum-300)]"
                    />
                 </div>
                 <div className="w-full md:w-auto">
                    <input 
                      type="file" 
                      id="featured-image-upload" 
                      hidden 
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    <label 
                      htmlFor="featured-image-upload"
                      className={`flex items-center justify-center gap-2 px-6 py-3 border border-[var(--color-platinum)] rounded-sm text-[0.65rem] uppercase font-bold tracking-widest cursor-pointer hover:bg-[var(--color-ivory)] transition-all ${uploading ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                      {uploading ? (
                        <>
                          <div className="w-3 h-3 border-2 border-[var(--color-blush)] border-t-transparent rounded-full animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Edit3 size={14} className="text-[var(--color-blush)]" />
                          Upload Device
                        </>
                      )}
                    </label>
                 </div>
              </div>
              {blog.featuredImage && (
                <div className="relative aspect-video w-full rounded-sm overflow-hidden border border-[var(--color-platinum)] bg-[var(--color-ivory)]">
                  <img src={blog.featuredImage} alt="Featured Preview" className="w-full h-full object-cover" />
                  <button 
                    onClick={() => setBlog({ ...blog, featuredImage: "" })}
                    className="absolute top-2 right-2 p-1 bg-white/80 hover:bg-white text-red-500 rounded-full shadow-sm"
                  >
                    <ArrowLeft size={16} className="rotate-45" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sticky Sidebar (WordPress Right) */}
        <div className="w-full lg:w-96 space-y-8">
          <div className="lg:sticky lg:top-8 space-y-8">
            {/* Publish Panel */}
            <div className="bg-white border border-[var(--color-platinum)] rounded-sm shadow-sm">
              <div className="p-6 border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
                <h3 className="flex items-center gap-2 font-serif text-lg font-light text-[var(--color-obsidian)] italic">
                  <Layout size={18} className="text-[var(--color-blush)]" /> Publish Post
                </h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between text-[var(--color-obsidian-600)]">
                    <span className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500" /> Status:</span>
                    <select 
                      value={blog.status}
                      onChange={(e) => setBlog({ ...blog, status: e.target.value as any })}
                      className="font-bold border-none bg-transparent focus:ring-0 cursor-pointer text-[var(--color-blush)]"
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Published</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between text-[var(--color-obsidian-600)]">
                    <span className="flex items-center gap-2"><Clock size={14} className="text-blue-400" /> Visibility:</span>
                    <span className="font-bold">Public</span>
                  </div>
                  <div className="flex items-center justify-between text-[var(--color-obsidian-600)]">
                    <span className="flex items-center gap-2"><Calendar size={14} className="text-amber-400" /> Date:</span>
                    <span className="font-bold uppercase tracking-widest text-[0.6rem]">
                      {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : "Immediately"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[var(--color-ivory)]">
                  <button 
                    onClick={() => handleSave("draft")}
                    disabled={loading}
                    className="text-[0.6rem] uppercase font-bold tracking-[0.2em] text-[var(--color-obsidian-400)] hover:text-[var(--color-blush)] transition-colors underline underline-offset-4"
                  >
                    Move to Drafts
                  </button>
                  <button 
                    onClick={() => handleSave("published")}
                    disabled={loading}
                    className="btn-luxury btn-primary py-3 px-8 text-[0.65rem] uppercase font-bold tracking-[0.2em]"
                  >
                    {isNew ? "Publish" : "Update"}
                  </button>
                </div>
              </div>
            </div>

            {/* SEO Panel */}
            <div className="bg-white border border-[var(--color-platinum)] rounded-sm shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[var(--color-platinum)] bg-[var(--color-ivory-50)]">
                  <h3 className="flex items-center gap-2 font-serif text-lg font-light text-[var(--color-obsidian)] italic">
                    <Sparkles size={18} className="text-[var(--color-blush)]" /> Search Engine
                  </h3>
                </div>
                
                <div className="p-6 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[0.6rem] font-bold uppercase tracking-widest text-[var(--color-obsidian-400)]">Meta Title</label>
                        <input 
                            type="text" 
                            placeholder="SEO Optimized Title..."
                            value={blog.metaTitle}
                            onChange={(e) => setBlog({ ...blog, metaTitle: e.target.value })}
                            className="w-full text-sm border-b border-[var(--color-platinum)] focus:border-[var(--color-blush)] py-1.5 transition-colors outline-none bg-transparent placeholder:text-[var(--color-platinum-200)]"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-[0.6rem] font-bold uppercase tracking-widest text-[var(--color-obsidian-400)]">Meta Description</label>
                        <textarea 
                            rows={3}
                            placeholder="Hook users from search results..."
                            value={blog.metaDescription}
                            onChange={(e) => setBlog({ ...blog, metaDescription: e.target.value })}
                            className="w-full text-xs border border-[var(--color-platinum)] focus:border-[var(--color-blush)] p-3 transition-colors outline-none rounded-sm bg-[var(--color-ivory-50)]"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-widest text-[var(--color-obsidian-400)]">
                            <Hash size={12} /> Keywords
                        </label>
                        <input 
                            type="text" 
                            placeholder="luxury, diamond, guide..."
                            value={blog.keywords?.join(", ")}
                            onChange={(e) => setBlog({ ...blog, keywords: e.target.value.split(",").map(k => k.trim()) })}
                            className="w-full text-sm border-b border-[var(--color-platinum)] focus:border-[var(--color-blush)] py-1.5 transition-colors outline-none bg-transparent"
                        />
                    </div>

                    <div className="space-y-2 pt-2">
                        <label className="flex items-center gap-2 text-[0.6rem] font-bold uppercase tracking-widest text-[var(--color-obsidian-400)]">
                            <Globe size={12} /> OG Image URL
                        </label>
                        <input 
                            type="text" 
                            placeholder="OpenGraph Social Image..."
                            className="w-full text-xs border-b border-[var(--color-platinum)] focus:border-[var(--color-blush)] py-1.5 transition-colors outline-none bg-transparent placeholder:text-[var(--color-platinum-200)]"
                        />
                    </div>
                </div>
            </div>

            {/* Home Settings */}
            <div className="bg-white p-6 border border-[var(--color-platinum)] rounded-sm space-y-4 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-[var(--color-ivory)] rounded-sm">
                        <Settings size={14} className="text-[var(--color-obsidian-400)]" />
                    </div>
                    <span className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-obsidian-600)]">Home Featured</span>
                </div>
                <input 
                    type="checkbox" 
                    checked={blog.is_featured}
                    onChange={(e) => setBlog({ ...blog, is_featured: e.target.checked })}
                    className="accent-[var(--color-blush)] h-4 w-4 rounded-sm border-[var(--color-platinum)] transition-all cursor-pointer"
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
