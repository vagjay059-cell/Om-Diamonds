"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { EducationPost } from "@/lib/fetchCms";

const DEFAULT_POSTS: EducationPost[] = [
  {
    category: "Buying Guide",
    title: "Understanding the 4Cs: A Comprehensive Journey",
    excerpt: "The 4Cs — Cut, Color, Clarity, and Carat — are the universal standard for diamond quality. Learn how to prioritize them.",
    image: "/images/education/4cs-guide.png",
    link: "/education/4cs-guide",
  },
  {
    category: "Gemology",
    title: "Natural vs. Lab-Grown Diamonds",
    excerpt: "Explore the technical differences, environmental impact, and long-term value between natural and lab-grown stones.",
    image: "/images/education/natural-vs-lab.png",
    link: "/education/natural-vs-lab",
  },
  {
    category: "History & Cut",
    title: "The Evolution of Diamond Cuts",
    excerpt: "From the ancient Point Cut to the modern Brilliant, discover how cutting techniques have evolved to maximize fire and light.",
    image: "/images/education/diamond-cuts.png",
    link: "/education/diamond-cuts",
  },
];

interface EducationSectionProps {
  posts?: EducationPost[];
}

export default function EducationSection({ posts }: EducationSectionProps) {
  // If we have posts from CMS, use them. Otherwise fallback to defaults for visuals.
  const educationPosts = (posts && posts.length > 0) ? posts : DEFAULT_POSTS;

  return (
    <section className="py-24 bg-[var(--color-obsidian)] text-[var(--color-ivory)] overflow-hidden">
      <div className="container-luxury">
        {/* Header */}
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow mb-3" style={{ color: "var(--color-blush)" }}>
            Diamond Education
          </p>
          <h2 className="section-title !text-[var(--color-ivory)] mb-6">
            Master the Art of Selection
          </h2>
          <p className="section-subtitle !text-[var(--color-platinum-400)] max-w-2xl mx-auto">
            Deepen your knowledge with our curated guides on diamond quality,<br className="hidden lg:block" />
            certification, and timeless craftsmanship.
          </p>
        </motion.div>

        {/* Blog Carousel/Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12 pb-8 md:pb-0 scroll-smooth">
          {educationPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-[85vw] md:w-auto snap-center flex flex-col group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] mb-6 overflow-hidden rounded-sm bg-white/5">
                <Image
                  src={post.image || "/images/home/trust-diamond.png"}
                  alt={post.title || "Education Guide"}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow">
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-[var(--color-blush-light)] mb-3">
                  {post.category}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-light mb-4 group-hover:text-[var(--color-blush-light)] transition-colors duration-300" style={{ color: "var(--color-ivory)" }}>
                  {post.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed opacity-60 mb-6 flex-grow" style={{ color: "var(--color-platinum-400)" }}>
                  {post.excerpt}
                </p>
                <Link
                  href={post.link || "/education"}
                  className="inline-flex items-center text-[10px] tracking-[0.2em] uppercase font-bold border-b border-white/20 pb-1 w-fit group-hover:border-[var(--color-blush-light)] transition-all"
                  style={{ color: "var(--color-ivory)" }}
                >
                  Read Guide
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex justify-center">
          <Link
            href="/education"
            className="btn-luxury btn-outline-white px-12 py-4"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}
