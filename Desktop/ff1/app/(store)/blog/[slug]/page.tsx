import { blogService } from "@/lib/blogService";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { Calendar, Clock, Share2, Tag } from "lucide-react";
import { Metadata } from "next";
import EditorRenderer from "@/components/blog/EditorRenderer";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await blogService.getBlogBySlug(slug);
  
  if (!blog) return { title: "Blog Not Found" };
  
  return {
    title: blog.metaTitle || `${blog.title} | Diamond Education`,
    description: blog.metaDescription || blog.excerpt,
    keywords: blog.keywords?.join(", "),
    openGraph: {
      title: blog.metaTitle || blog.title,
      description: blog.metaDescription || blog.excerpt,
      images: blog.featuredImage ? [blog.featuredImage] : [],
    }
  };
}

export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await blogService.getBlogBySlug(slug);

  if (!blog || blog.status !== "published") {
    notFound();
  }

  return (
    <article className="min-h-screen bg-white">
      {/* Article Header */}
      <header className="bg-[var(--color-ivory)] py-16 md:py-24 border-b border-[var(--color-platinum)]">
        <div className="container-luxury max-w-4xl">
          <Breadcrumbs 
            items={[
              { label: "Education", href: "/education" },
              { label: blog.title }
            ]} 
            className="mb-10 opacity-60" 
          />
          
          <div className="flex items-center gap-4 text-[0.65rem] text-[var(--color-platinum-600)] uppercase tracking-widest font-bold mb-6">
            <span className="bg-[var(--color-obsidian)] text-white px-3 py-1 rounded-full text-[0.6rem]">Education</span>
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {new Date(blog.createdAt).toLocaleDateString()}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> 5 min read</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-light text-[var(--color-obsidian)] leading-tight mb-8 tracking-tight">
            {blog.title}
          </h1>

          <div className="flex items-center justify-between pb-8 border-b border-[var(--color-platinum-200)]">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-platinum)] flex items-center justify-center font-serif text-xl border border-[var(--color-platinum)] uppercase shadow-inner">
                   {blog.title[0]}
                </div>
                <div>
                   <p className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-obsidian)]">Editorial Team</p>
                   <p className="text-[0.65rem] text-[var(--color-platinum-600)] uppercase tracking-widest">Luxury Gemologists</p>
                </div>
             </div>
             <button className="p-3 rounded-full border border-[var(--color-platinum)] hover:bg-[var(--color-ivory)] transition-all text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)] active:scale-95 shadow-sm">
                <Share2 size={18} />
             </button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {blog.featuredImage && (
        <div className="container-luxury max-w-5xl -mt-10 mb-16 md:mb-24 scale-102 hover:scale-105 transition-transform duration-700">
          <img 
            src={blog.featuredImage} 
            alt={blog.title} 
            className="w-full h-auto max-h-[700px] object-cover rounded-sm shadow-luxury-2xl"
          />
        </div>
      )}

      {/* Content Rendering */}
      <div className="container-luxury max-w-3xl pb-24 px-6 md:px-0">
        <EditorRenderer content={blog.content} />

        {/* Keywords */}
        {blog.keywords && blog.keywords.length > 0 && (
          <div className="mt-20 pt-10 border-t border-[var(--color-platinum-200)] flex items-start gap-4">
            <Tag size={18} className="text-[var(--color-platinum-400)] mt-1" />
            <div className="flex flex-wrap gap-3">
              {blog.keywords.map(tag => (
                <span key={tag} className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-obsidian-600)] bg-[var(--color-ivory)] px-4 py-1.5 rounded-full border border-[var(--color-platinum-100)] hover:border-[var(--color-blush)] transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
