export interface HeroSlide {
    id: string;
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    subheadline: string;
    imageUrl: string;
    accentColor: string;
    textPosition: "left" | "right";
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
}

export interface NavigationLink {
    label: string;
    href: string;
    mega?: string[];
}

export interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

export interface Review {
    id: string;
    name: string;
    location: string;
    rating: number;
    text: string;
    stone: string;
}

export interface BlogPost {
    id: string;
    title: string;
    slug: string;
    excerpt?: string;
    content: string;
    featured_image?: string;
    author?: string;
    category?: string;
    tags?: string[];
    is_featured: boolean;
    is_published: boolean;
    created_at?: string;
    updated_at?: string;
}

export * from "./diamond";
