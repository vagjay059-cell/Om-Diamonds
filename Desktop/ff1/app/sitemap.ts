import { MetadataRoute } from "next";
import { urlRegistryService } from "@/lib/urlRegistryService";
import { diamondService } from "@/lib/diamondService";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://omdiamonds.com";

function safeDate(val: any): Date {
  const d = new Date(val);
  return isNaN(d.getTime()) ? new Date() : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // 1. Static pages from URL registry
  const registeredUrls = (await urlRegistryService.getAll()).filter((u) => u.status === "active");
  for (const entry of registeredUrls) {
    entries.push({
      url: `${BASE_URL}${entry.slug}`,
      lastModified: safeDate(entry.updatedAt),
      changeFrequency: entry.type === "product" ? "monthly" : "weekly",
      priority:
        entry.slug === "/" ? 1.0
        : entry.type === "product" ? 0.8
        : entry.type === "category" ? 0.9
        : 0.7,
    });
  }

  // 2. All individual diamond product pages (dynamic — not pre-registered)
  const diamonds = await diamondService.getDiamonds({ per_page: 999 });
  for (const diamond of diamonds) {
    const slug = `/diamonds/${diamond.id}`;
    // Only add if not already registered (avoid duplicates)
    if (!registeredUrls.find((u) => u.slug === slug)) {
      entries.push({
        url: `${BASE_URL}${slug}`,
        lastModified: safeDate(diamond.updated_at),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
