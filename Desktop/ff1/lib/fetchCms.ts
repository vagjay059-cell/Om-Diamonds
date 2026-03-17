import { createClient } from "@/lib/supabase/server";
import type { HeroSlide, FAQItem, Review } from "@/types";

/**
 * Ensures a promise takes at least ms to resolve.
 * Useful for brand-preloaders.
 */
export async function withMinDelay<T>(promise: Promise<T>, ms: number = 2500): Promise<T> {
  const [result] = await Promise.all([
    promise,
    new Promise(resolve => setTimeout(resolve, ms))
  ]);
  return result;
}

/* ── Hero Slides ── */

export async function fetchHeroSlides(): Promise<HeroSlide[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('hero_slides')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error || !data) return [];

  // Map database underscored names to expected camelCase props
  return data.map(h => ({
    id: h.id,
    eyebrow: h.eyebrow,
    headline: h.headline,
    headlineAccent: h.headline_accent,
    subheadline: h.subheadline,
    ctaPrimary: h.cta_primary,
    cta_primary: h.cta_primary, // duplicated for safety
    ctaSecondary: h.cta_secondary,
    cta_secondary: h.cta_secondary, // duplicated for safety
    imageUrl: h.image_url,
    image_url: h.image_url, // duplicated for safety
    accentColor: h.accent_color,
    textPosition: h.text_position,
    order: h.sort_order
  })) as any;
}

/* ── FAQs ── */

export async function fetchFAQs(): Promise<FAQItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('faqs')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data) return [];
  return data as FAQItem[];
}

/* ── Reviews ── */
import { cmsReviewService } from "./cms/reviews";

export async function fetchReviews(): Promise<Review[]> {
  return await cmsReviewService.getPublishedReviews();
}

/* ── Shapes ── */

export interface ShapeItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  scale: number;
  description?: string;
  sort_order: number;
  show_on_homepage?: boolean;
}

export async function fetchShapes(): Promise<ShapeItem[]> {
  const supabase = await createClient();
  let { data: shapes, error } = await supabase
    .from('shapes')
    .select('*')
    .eq('show_on_homepage', true)
    .order('sort_order', { ascending: true });

  // Fallback if column missing (PostgREST PGRST204 or Postgres 42703)
  const isMissingColumn = error && (
    (error.code === 'PGRST204' && error.message.includes('show_on_homepage')) ||
    (error.code === '42703' && error.message.includes('show_on_homepage'))
  );

  if (isMissingColumn) {
    console.warn("Homepage column missing, falling back to all active shapes...");
    const retry = await supabase
      .from('shapes')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    shapes = retry.data;
    error = retry.error;
  }

  if (error || !shapes) return [];
  return shapes as ShapeItem[];
}

/* ── Education ── */

export interface EducationPost {
  title: string;
  category?: string;
  excerpt?: string;
  image?: string;
  link?: string;
}

export async function fetchEducation(): Promise<EducationPost[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('is_published', true)
    .eq('is_featured', true)
    .order('created_at', { ascending: false })
    .limit(3);

  if (error || !data) return [];
  
  return data.map(blog => ({
    title: blog.title,
    category: blog.category,
    excerpt: blog.excerpt,
    image: blog.featured_image,
    link: `/education/${blog.slug}`
  }));
}

/* ── Social Settings ── */

export interface SocialSettings {
  instagramImages: { id: number; src: string; alt: string }[];
}

export async function fetchSocialSettings(): Promise<SocialSettings | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'social')
    .single();

  if (error || !data) return null;
  return data.value as SocialSettings;
}

/* ── Footer Settings ── */

export interface FooterSettings {
  links: Record<string, { label: string; href: string }[]>;
}

export async function fetchFooterSettings(): Promise<FooterSettings | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'footer')
    .single();

  if (error || !data) return null;
  return { links: data.value } as any;
}

/* ── Featured Diamonds ── */

import { diamondService } from "./diamondService";
import { Diamond as FeaturedDiamond } from "@/types/diamond";
export type { FeaturedDiamond };

export async function fetchFeaturedDiamonds(): Promise<FeaturedDiamond[]> {
  const all = await diamondService.getDiamonds();
  return all
    .filter((d) => d.is_featured)
    .sort((a, b) => a.price - b.price)
    .slice(0, 8);
}

/* ── Trust Pillars ── */

export interface TrustPillar {
  id?: string;
  icon: string;
  title: string;
  description: string;
  sort_order?: number;
}

export async function fetchTrustPillars(): Promise<TrustPillar[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('trust_pillars')
    .select('*')
    .order('sort_order', { ascending: true });

  if (error || !data) return [];
  return data as TrustPillar[];
}

/* ── Navigation ── */

export interface NavLink {
  label: string;
  href: string;
  mega?: { label: string; href: string }[];
}

export interface NavigationData {
  announcementMessages: string[];
  logo: string;
  links: NavLink[];
}

export async function fetchNavigation(): Promise<NavigationData> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'navigation')
    .single();

  if (error || !data) {
    return {
      announcementMessages: [
        "Free Worldwide Shipping on All Diamonds",
        "Free 30-Day Returns · No Questions Asked",
        "Lifetime Warranty on Every Stone",
      ],
      logo: "/images/Logo/LOGO.png",
      links: [],
    };
  }

  const { value } = data;
  
  return {
    announcementMessages: value.announcementMessages || [
      "Free Worldwide Shipping on All Diamonds",
      "Free 30-Day Returns · No Questions Asked",
      "Lifetime Warranty on Every Stone",
    ],
    logo: value.logo || "/images/Logo/LOGO.png",
    links: value.links || [],
  };
}

