import { blogService } from "@/lib/blogService";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { Calendar, Clock, Share2, Facebook, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { Metadata } from "next";
import EditorRenderer from "@/components/blog/EditorRenderer";
import ReadingProgressBar from "@/components/education/ReadingProgressBar";
import Link from "next/link";
import BlogCard from "@/components/education/BlogCard";
import TableOfContents from "@/components/blog/TableOfContents";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await blogService.getBlogBySlug(slug);
  
  if (!blog) return { title: "Blog Not Found" };
  
  return {
    title: blog.metaTitle || `${blog.title} | Diamond Education`,
    description: blog.metaDescription || blog.excerpt,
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
  const allBlogs = await blogService.getPublishedBlogs();
  const relatedPosts = allBlogs
    .filter(b => b.slug !== slug)
    .slice(0, 3);

  if (!blog || blog.status !== "published") {
    notFound();
  }

  const readTime = Math.max(1, Math.ceil((blog.content?.length || 0) / 1000));

  // JSON-LD Article Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": blog.title,
    "description": blog.metaDescription || blog.excerpt,
    "image": blog.featuredImage ? [blog.featuredImage] : [],
    "datePublished": blog.createdAt,
    "dateModified": blog.updatedAt,
    "author": [{
        "@type": "Organization",
        "name": "Diamond Exchange Agency",
        "url": "https://diamondexchange.agency"
      }]
  };

  return (
    <div className="relative bg-[#FAFAFA]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgressBar />
      
      <article className="min-h-screen">
        {/* Article Header - Full Width Premium Editorial */}
        <header className="relative bg-white pt-20 pb-24 overflow-hidden border-b border-[var(--color-platinum)]">
          {/* Subtle Background Pattern or Glow */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--color-blush-50)] rounded-full blur-[120px] -mr-64 -mt-32 opacity-40 pointer-events-none" />
          
          <div className="container-luxury max-w-6xl relative z-10">
            <div className="flex flex-col items-start px-4">
              <Breadcrumbs 
                items={[
                  { label: "Education", href: "/education" },
                  { label: blog.title }
                ]} 
                className="mb-16 opacity-60 text-xs tracking-widest uppercase" 
              />
              
              <div className="flex items-center gap-6 mb-12">
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-[var(--color-blush)] flex items-center gap-3">
                   <span className="w-12 h-[1px] bg-[var(--color-blush)]" />
                   {readTime} Min Read
                </span>
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.3em] text-[var(--color-obsidian-300)]">
                  {new Date(blog.createdAt).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-[var(--color-obsidian)] leading-[1.05] mb-16 max-w-5xl tracking-tighter">
                {blog.title}
              </h1>

              <div className="w-full h-px bg-[var(--color-platinum-200)] mb-16" />

              <div className="flex flex-col md:flex-row items-center justify-between w-full gap-12 group">
                 <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full border border-[var(--color-platinum)] p-1 group-hover:border-[var(--color-blush)] transition-colors duration-700">
                       <div className="w-full h-full rounded-full bg-[var(--color-obsidian)] flex items-center justify-center font-serif text-3xl text-white">
                         {blog.title[0]}
                       </div>
                    </div>
                    <div className="text-left">
                       <p className="text-[0.7rem] font-bold uppercase tracking-[0.25em] text-[var(--color-obsidian)] mb-1">Diamond Editorial Team</p>
                       <p className="text-[0.65rem] text-[var(--color-platinum-600)] uppercase tracking-widest font-medium italic">Certified Gemologists & Curators</p>
                    </div>
                 </div>

                 <div className="flex items-center gap-4 bg-[var(--color-ivory)] p-2 rounded-full border border-white shadow-luxury-sm">
                    <button className="w-12 h-12 flex items-center justify-center rounded-full text-[var(--color-obsidian-400)] hover:bg-white hover:text-[var(--color-blush)] hover:shadow-luxury-sm transition-all duration-300">
                      <Facebook size={18} />
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center rounded-full text-[var(--color-obsidian-400)] hover:bg-white hover:text-[var(--color-blush)] hover:shadow-luxury-sm transition-all duration-300">
                      <Twitter size={18} />
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center rounded-full text-[var(--color-obsidian-400)] hover:bg-white hover:text-[var(--color-blush)] hover:shadow-luxury-sm transition-all duration-300">
                      <Linkedin size={18} />
                    </button>
                    <div className="w-[1px] h-6 bg-[var(--color-platinum-200)] mx-2" />
                    <button className="w-12 h-12 flex items-center justify-center rounded-full text-[var(--color-obsidian-400)] hover:bg-white hover:text-[var(--color-blush)] hover:shadow-luxury-sm transition-all duration-300">
                      <Share2 size={18} />
                    </button>
                 </div>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image - Edge to Edge in container */}
        {blog.featuredImage && (
          <div className="container-luxury max-w-7xl -mt-12 mb-20 relative z-20">
             <div className="aspect-[21/9] overflow-hidden rounded-sm shadow-2xl">
                <img 
                  src={blog.featuredImage} 
                  alt={blog.title} 
                  className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-1000 transform hover:scale-105"
                />
             </div>
          </div>
        )}

        {/* Article Layout avec Sidebar */}
        <div className="container-luxury max-w-7xl pb-32">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Sidebar gauche (Desktop) / Haut (Mobile) */}
            <aside className="w-full lg:w-72 flex-shrink-0">
               <TableOfContents content={blog.content} />
            </aside>

            {/* Content central */}
            <main className="flex-1 max-w-3xl">
               <EditorRenderer content={blog.content} />

               {/* Post content tags */}
               {blog.keywords && blog.keywords.length > 0 && (
                <div className="mt-24 pt-12 border-t border-[var(--color-platinum-100)]">
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.3em] text-[var(--color-obsidian-400)] block mb-6">Filed Under</span>
                  <div className="flex flex-wrap gap-2">
                    {blog.keywords.map(tag => (
                      <Link 
                        key={tag} 
                        href={`/education/tag/${tag}`}
                        className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[var(--color-obsidian-600)] bg-white border border-[var(--color-platinum)] px-6 py-2.5 hover:border-[var(--color-blush)] hover:text-[var(--color-blush)] transition-all rounded-sm shadow-sm"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
               )}
            </main>
          </div>
        </div>
      </article>

      {/* "You May Also Like" Grid */}
      <section className="bg-white py-32 border-t border-[var(--color-platinum)]">
         <div className="container-luxury">
            <div className="text-center mb-20">
               <span className="text-[0.65rem] font-bold uppercase tracking-[0.4em] text-[var(--color-blush)] block mb-4">Curated Discovery</span>
               <h2 className="text-4xl md:text-5xl font-serif font-light text-[var(--color-obsidian)]">You May Also <span className="italic">Like</span></h2>
               <div className="w-24 h-[1px] bg-[var(--color-platinum-400)] mx-auto mt-8 opacity-40" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {relatedPosts.map(post => (
                  <BlogCard key={post.id} blog={post} />
               ))}
            </div>

            <div className="mt-20 text-center">
               <Link href="/education" className="inline-flex items-center gap-4 text-[0.7rem] font-bold uppercase tracking-[0.3em] text-[var(--color-obsidian)] hover:text-[var(--color-blush)] transition-all group">
                  EXPLORE FULL LIBRARY <span className="w-12 h-[1px] bg-[var(--color-platinum-400)] group-hover:bg-[var(--color-blush)] transition-all group-hover:w-16" />
               </Link>
            </div>
         </div>
      </section>
    </div>
  );
}
