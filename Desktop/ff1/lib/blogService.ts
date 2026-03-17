import { readJsonFile, writeJsonFile } from "./localJsonStore";
import { v4 as uuidv4 } from "uuid";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string; // HTML content
  excerpt: string;
  featuredImage: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
  is_featured?: boolean;
}

const BLOGS_FILE = "blogs.json";
const OLD_BLOGS_FILE = "education.json";

export const blogService = {
  async getAllBlogs() {
    let blogs = await readJsonFile<any[]>(BLOGS_FILE, []);
    
    // Migration: If blogs.json is empty, try reading from education.json
    if (blogs.length === 0) {
      const oldBlogs = await readJsonFile<any[]>(OLD_BLOGS_FILE, []);
      if (oldBlogs.length > 0) {
        blogs = oldBlogs.map(b => this.normalizeBlog(b));
        // Save to new file immediately
        writeJsonFile(BLOGS_FILE, blogs);
      }
    } else {
      blogs = blogs.map(b => this.normalizeBlog(b));
    }
    
    return blogs as BlogPost[];
  },

  normalizeBlog(blog: any): BlogPost {
    const status = blog.status || (blog.is_published === false ? "draft" : "published");
    
    // Convert content to string if it's currently an object (Editor.js format)
    let content = blog.content;
    if (typeof content === "object" && content !== null) {
      // Basic conversion of blocks to HTML for migration
      content = content.blocks?.map((block: any) => {
        if (block.type === 'paragraph') return `<p>${block.data.text}</p>`;
        if (block.type === 'header') return `<h${block.data.level}>${block.data.text}</h${block.data.level}>`;
        if (block.type === 'list') {
          const tag = block.data.style === 'ordered' ? 'ol' : 'ul';
          const items = block.data.items.map((item: string) => `<li>${item}</li>`).join('');
          return `<${tag}>${items}</${tag}>`;
        }
        return '';
      }).join('') || "";
    } else if (!content) {
      content = "";
    }

    return {
      id: String(blog.id || uuidv4()),
      title: blog.title || "Untitled Blog",
      slug: blog.slug || this.generateSlug(blog.title || "untitled"),
      content: content,
      excerpt: blog.excerpt || "",
      featuredImage: blog.featuredImage || blog.image || "",
      metaTitle: blog.metaTitle || blog.title || "",
      metaDescription: blog.metaDescription || blog.excerpt || "",
      keywords: blog.keywords || [],
      status: status,
      createdAt: blog.createdAt || blog.created_at || new Date().toISOString(),
      updatedAt: blog.updatedAt || blog.updated_at || new Date().toISOString(),
      is_featured: blog.is_featured || false,
    };
  },

  async getPublishedBlogs() {
    const blogs = await this.getAllBlogs();
    return blogs.filter(b => b.status === "published");
  },

  async getBlogBySlug(slug: string) {
    const blogs = await this.getAllBlogs();
    return blogs.find(b => b.slug === slug) || null;
  },

  async getBlogById(id: string) {
    const blogs = await this.getAllBlogs();
    return blogs.find(b => b.id === id) || null;
  },

  async createBlog(blog: Partial<BlogPost>) {
    const blogs = await this.getAllBlogs();
    
    let slug = blog.slug || this.generateSlug(blog.title || "new-blog");
    slug = this.ensureUniqueSlug(slug, blogs);

    const newBlog: BlogPost = {
      id: uuidv4(),
      title: blog.title || "Untitled Blog",
      slug: slug,
      content: blog.content || "",
      excerpt: blog.excerpt || "",
      featuredImage: blog.featuredImage || "",
      metaTitle: blog.metaTitle || blog.title || "",
      metaDescription: blog.metaDescription || blog.excerpt || "",
      keywords: blog.keywords || [],
      status: blog.status || "draft",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      is_featured: blog.is_featured || false,
      ...blog
    };

    blogs.push(newBlog);
    writeJsonFile(BLOGS_FILE, blogs);
    return newBlog;
  },

  async updateBlog(id: string, updates: Partial<BlogPost>) {
    const blogs = await this.getAllBlogs();
    const index = blogs.findIndex(b => b.id === id);
    
    if (index === -1) throw new Error("Blog not found");

    if (updates.slug && updates.slug !== blogs[index].slug) {
      updates.slug = this.ensureUniqueSlug(updates.slug, blogs, id);
    }

    const updatedBlog = {
      ...blogs[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    blogs[index] = updatedBlog;
    writeJsonFile(BLOGS_FILE, blogs);
    return updatedBlog;
  },

  async deleteBlog(id: string) {
    const blogs = await this.getAllBlogs();
    const filtered = blogs.filter(b => b.id !== id);
    writeJsonFile(BLOGS_FILE, filtered);
    return true;
  },

  generateSlug(title: string) {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  },

  ensureUniqueSlug(slug: string, blogs: BlogPost[], excludeId?: string) {
    let uniqueSlug = slug;
    let counter = 1;
    while (blogs.some(b => b.slug === uniqueSlug && b.id !== excludeId)) {
      uniqueSlug = `${slug}-${counter}`;
      counter++;
    }
    return uniqueSlug;
  }
};
