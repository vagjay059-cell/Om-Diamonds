export interface DiamondType {
  id: string;
  name: string;
  slug: string;
  is_enabled: boolean;
  meta_title?: string;
  meta_description?: string;
  hero_title?: string;
  hero_description?: string;
  banner_image?: string;
  created_at?: string;
  updated_at?: string;
  diamond_count?: number;
}

export interface DiamondCategory {
  id: string;
  name: string;
  slug: string;
  is_enabled: boolean;
  meta_title?: string;
  meta_description?: string;
  hero_title?: string;
  hero_description?: string;
  banner_image?: string;
  created_at?: string;
  updated_at?: string;
  diamond_count?: number;
}

export interface DiamondTag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  meta_title?: string;
  meta_description?: string;
  diamond_count?: number; // Calculated field
  created_at: string;
  updated_at: string;
}

export interface DiamondShape {
  id: string;
  name: string;
  slug: string;
  is_active: boolean;
  show_on_homepage: boolean;
  image?: string;
  scale?: number;
  description?: string;
  sort_order?: number;
  meta_title?: string;
  meta_description?: string;
  hero_title?: string;
  hero_description?: string;
  banner_image?: string;
  diamond_count?: number;
  created_at?: string;
}

export type DiamondCut    = "Excellent" | "Very Good" | "Good" | "Fair" | "Poor";
export type DiamondColor  = "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M";
export type DiamondClarity =
  | "FL" | "IF" | "VVS1" | "VVS2"
  | "VS1" | "VS2" | "SI1" | "SI2"
  | "I1"  | "I2"  | "I3";
export type DiamondLab    = "GIA" | "IGI" | "AGS" | "EGL" | "Not Certified";

export interface DiamondImage {
  id: string;
  diamond_id: string;
  storage_path: string;
  sort_order: number;
  is_primary: boolean;
  alt?: string;
  created_at: string;
}

export interface DiamondVideo {
  id: string;
  diamond_id: string;
  storage_path: string;
  created_at: string;
}

export interface Certificate {
  id: string;
  diamond_id: string;
  lab: string;
  certificate_number: string;
  storage_path: string | null;
  report_url: string | null;
  created_at: string;
}

export interface Diamond {
  id: string;
  sku: string;
  title?: string;
  type: string; // Slug of DiamondType
  category: string[]; // Slugs of DiamondCategory
  tags?: string[]; // Slugs of DiamondTag
  shape: string;
  carat: number;
  cut: DiamondCut | null;
  color: DiamondColor | null;
  clarity: DiamondClarity | null;
  polish: string | null;
  symmetry: string | null;
  fluorescence: string | null;
  table_pct: number | null;
  depth_pct: number | null;
  ratio: number | null;
  measurements: string | null;
  lab: DiamondLab | null;
  certificate_number: string | null;
  culet: string | null;
  price: number;
  price_max?: number | null;
  compare_at_price?: number | null;
  currency?: string;
  is_featured: boolean;
  is_available: boolean;
  is_bead?: boolean;
  created_at: string;
  updated_at: string;
  // Measurements
  length?: number;
  width?: number;
  depth?: number;
  carat_max?: number | null;
  // Media (Simplified for local CMS)
  images?: { url: string; alt: string }[];
  video?: string;
  certificate_pdf?: string;
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  og_image?: string;
  diamond_description?: string;
  // Joined
  diamond_images?: DiamondImage[];
  diamond_videos?: DiamondVideo[];
  certificates?: Certificate[];
}

export interface DiamondFilters {
  shapes?: string[];
  type?: string[];
  category?: string[];
  tags?: string[];
  cut?: string[];
  color?: string[];
  clarity?: string[];
  lab?: string[];
  fluorescence?: string[];
  price_min?: number;
  price_max?: number;
  carat_min?: number;
  carat_max?: number;
  table_min?: number;
  table_max?: number;
  depth_min?: number;
  depth_max?: number;
  sort?: "price_asc" | "price_desc" | "carat_desc" | "newest" | "value" | "random";
  page?: number;
  per_page?: number;
}


export interface WishlistItem {
  id: string;
  user_id: string;
  diamond_id: string;
  created_at: string;
  diamonds?: Diamond;
}

export interface OrderItem {
  id: string;
  order_id: string;
  diamond_id: string;
  price_at_purchase: number;
  diamonds?: Diamond;
}

export interface Order {
  id: string;
  user_id: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled" | "returned";
  total_amount: number;
  shipping_address: Record<string, string>;
  payment_status: "unpaid" | "paid" | "refunded";
  payment_intent_id: string | null;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
}

export interface Review {
  id: string;
  user_id: string;
  order_id: string;
  rating: number;
  title: string;
  body: string;
  is_published: boolean;
  created_at: string;
}
