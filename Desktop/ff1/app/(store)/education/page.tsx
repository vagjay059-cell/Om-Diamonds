import { blogService } from "@/lib/blogService";
import BlogCard from "@/components/education/BlogCard";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

export const dynamic = 'force-dynamic';

export default async function EducationPage() {
  const blogs = await blogService.getPublishedBlogs();

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero Section */}
      <div className="bg-[var(--color-obsidian)] text-white py-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-obsidian)]" />
        </div>
        <div className="container-luxury relative z-10">
          <Breadcrumbs 
            items={[{ label: "Education" }]} 
            className="mb-8 justify-center opacity-60" 
          />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-6 tracking-tight">
            Diamond <span className="text-[var(--color-blush)] italic">Education</span>
          </h1>
          <p className="max-w-2xl mx-auto text-[var(--color-platinum-400)] text-sm md:text-base leading-relaxed">
            Everything you need to know about purchasing the perfect diamond. From the 4Cs to choosing the right shape for your style.
          </p>
        </div>
      </div>

      <div className="container-luxury py-20">
        {blogs.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--color-platinum-600)]">No educational articles found at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </div>

      {/* Newsletter / CTA */}
      <div className="bg-white py-20 border-t border-[var(--color-platinum)]">
        <div className="container-luxury text-center max-w-2xl">
          <h2 className="font-serif text-3xl font-light mb-4">Still Have Questions?</h2>
          <p className="text-[var(--color-obsidian-600)] text-sm mb-8 leading-relaxed">
            Our certified gemologists are here to help you find the perfect diamond. Book a personal consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-luxury btn-primary">Book Consultation</button>
            <button className="btn-luxury btn-outline">Contact Us</button>
          </div>
        </div>
      </div>
    </div>
  );
}
