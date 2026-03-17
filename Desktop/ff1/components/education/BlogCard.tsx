"use client";

import Link from "next/link";
import { BlogPost } from "@/lib/blogService";
import { ArrowRight, Calendar, User } from "lucide-react";
import { motion } from "framer-motion";

interface BlogCardProps {
  blog: BlogPost;
}

export default function BlogCard({ blog }: BlogCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white border border-[var(--color-platinum-100)] rounded-sm overflow-hidden group shadow-luxury-card hover:shadow-luxury-lg transition-all duration-700 flex flex-col h-full"
    >
      <Link href={`/blog/${blog.slug}`} className="relative h-64 overflow-hidden block">
        {blog.featuredImage ? (
          <img 
            src={blog.featuredImage} 
            alt={blog.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-[var(--color-ivory)] flex items-center justify-center">
            <svg viewBox="0 0 60 60" className="w-16 h-16 text-[var(--color-platinum)]" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M10 10h40v40H10z" />
              <path d="M10 20h40M10 30h30M10 40h20" />
            </svg>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-[0.6rem] font-bold uppercase tracking-widest text-[var(--color-obsidian)] rounded-full">
            Education
          </span>
        </div>
      </Link>

      <div className="p-8 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-[0.6rem] text-[var(--color-platinum-600)] uppercase tracking-widest mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} /> {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </span>
          <span className="flex items-center gap-1.5">
            <User size={12} /> Editorial Team
          </span>
        </div>

        <h3 className="font-serif text-2xl font-light text-[var(--color-obsidian)] mb-4 leading-tight group-hover:text-[var(--color-blush)] transition-colors">
          <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
        </h3>

        <p className="text-sm text-[var(--color-obsidian-600)] leading-relaxed line-clamp-3 mb-8">
          {blog.excerpt}
        </p>

        <Link 
          href={`/blog/${blog.slug}`}
          className="mt-auto flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[var(--color-obsidian)] hover:text-[var(--color-blush)] transition-colors"
        >
          Read Article <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
