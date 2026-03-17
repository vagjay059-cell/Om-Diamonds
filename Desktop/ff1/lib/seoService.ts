import type { Metadata } from "next";
import type { Diamond } from "@/types/diamond";

const BRAND = "OM Diamonds";
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://omdiamonds.com";

export interface SeoInput {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

/**
 * Generate Metadata object for use in Next.js generateMetadata()
 */
export async function generateSEO({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage,
}: SeoInput): Promise<Metadata> {
  // Check for overrides in the URL Registry
  const { urlRegistryService } = require("./urlRegistryService"); 
  const registryEntry = canonicalUrl ? await urlRegistryService.getBySlug(canonicalUrl) : null;
  
  const finalTitle = registryEntry?.seoTitle || title;
  const finalDescription = registryEntry?.seoDescription || description;

  const fullTitle = finalTitle.includes(BRAND) ? finalTitle : `${finalTitle} | ${BRAND}`;
  const canonical = canonicalUrl ? `${BASE_URL}${canonicalUrl}` : undefined;

  return {
    title: fullTitle,
    description: finalDescription,
    keywords,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: fullTitle,
      description: finalDescription,
      url: canonical,
      siteName: BRAND,
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: finalDescription,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

/**
 * Generate SEO metadata specifically for a diamond product page.
 */
export async function generateDiamondSEO(diamond: Diamond): Promise<Metadata> {
  const shapeLabel = diamond.shape.charAt(0).toUpperCase() + diamond.shape.slice(1);
  const caratStr = diamond.carat.toFixed(2);

  const title = diamond.meta_title || diamond.title || `${caratStr} Carat ${shapeLabel} Diamond – ${diamond.color || ""} Color ${diamond.clarity || ""} Clarity`;
  const description = diamond.meta_description || diamond.diamond_description || [
    `Shop this ${caratStr}ct ${shapeLabel} cut loose diamond.`,
    diamond.color && `${diamond.color} color grade.`,
    diamond.clarity && `${diamond.clarity} clarity.`,
    diamond.cut && `${diamond.cut} cut.`,
    diamond.lab && `${diamond.lab} certified`,
    diamond.certificate_number && `(#${diamond.certificate_number}).`,
    `Priced at $${diamond.price.toLocaleString()}.`,
    "Insured shipping worldwide.",
  ]
    .filter(Boolean)
    .join(" ");

  const keywords = [
    `${caratStr} carat diamond`,
    `${shapeLabel.toLowerCase()} diamond`,
    diamond.color ? `${diamond.color} color diamond` : "",
    diamond.clarity ? `${diamond.clarity} clarity diamond` : "",
    diamond.lab ? `${diamond.lab} certified diamond` : "",
    "loose diamond",
    "buy diamond online",
    ...(diamond.tags || []).map(t => t.replace(/-/g, ' '))
  ]
    .filter(Boolean)
    .join(", ");

  return await generateSEO({
    title,
    description,
    keywords,
    canonicalUrl: diamond.canonical_url || `/diamonds/${diamond.id}`,
    ogImage: diamond.og_image || undefined,
  });
}

/**
 * Generate SEO for shape category pages like /diamonds/round-diamonds
 */
export async function generateShapeCategorySEO(shape: string): Promise<Metadata> {
  const shapeLabel = shape.charAt(0).toUpperCase() + shape.slice(1);

  return await generateSEO({
    title: `${shapeLabel} Cut Diamonds – Shop ${shapeLabel} Loose Diamonds`,
    description: `Browse our collection of GIA & IGI certified ${shapeLabel.toLowerCase()} cut loose diamonds. Filter by carat, color, clarity, and price. Free insured shipping worldwide.`,
    keywords: `${shapeLabel.toLowerCase()} cut diamond, ${shapeLabel.toLowerCase()} loose diamond, buy ${shapeLabel.toLowerCase()} diamond, ${shapeLabel.toLowerCase()} brilliant diamond`,
    canonicalUrl: `/diamonds/${shape}-diamonds`,
  });
}

/**
 * Generate SEO for filter landing pages like /diamonds/2-carat-diamonds
 */
export async function generateFilterSEO(filter: string): Promise<Metadata> {
  const label = filter.replace(/-/g, " ");
  return await generateSEO({
    title: `${label.charAt(0).toUpperCase() + label.slice(1)} – Shop Certified Loose Diamonds`,
    description: `Explore ${label} loose diamonds, all GIA & IGI certified. Real-time pricing, expert advice, and insured worldwide shipping.`,
    keywords: `${label}, loose diamonds, certified diamonds, buy diamonds online`,
    canonicalUrl: `/diamonds/${filter}`,
  });
}

/**
 * Generate Product JSON-LD Schema for a diamond
 */
export function generateDiamondJsonLd(diamond: Diamond, url: string): object {
  const shapeLabel = diamond.shape.charAt(0).toUpperCase() + diamond.shape.slice(1);
  const productUrl = `${BASE_URL}${url}`;
  
  const productSchema = {
    "@type": "Product",
    name: `${diamond.carat.toFixed(2)}ct ${shapeLabel} Diamond`,
    description: diamond.diamond_description || `${diamond.carat.toFixed(2)} carat ${shapeLabel.toLowerCase()} cut diamond, ${diamond.color || ""} color, ${diamond.clarity || ""} clarity. ${diamond.lab || ""} certified.`,
    sku: diamond.sku,
    image: diamond.images?.[0] ? `${BASE_URL}${diamond.images[0]?.url || diamond.images[0]}` : undefined,
    brand: {
      "@type": "Brand",
      name: BRAND,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "USD",
      price: diamond.price,
      availability: diamond.is_available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: BRAND,
      },
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Carat", value: diamond.carat },
      { "@type": "PropertyValue", name: "Shape", value: shapeLabel },
      { "@type": "PropertyValue", name: "Color", value: diamond.color },
      { "@type": "PropertyValue", name: "Clarity", value: diamond.clarity },
      { "@type": "PropertyValue", name: "Cut", value: diamond.cut },
      { "@type": "PropertyValue", name: "Lab", value: diamond.lab },
      { "@type": "PropertyValue", name: "Polish", value: diamond.polish },
      { "@type": "PropertyValue", name: "Symmetry", value: diamond.symmetry },
      { "@type": "PropertyValue", name: "Fluorescence", value: diamond.fluorescence },
      ...(diamond.tags || []).map(tag => ({
        "@type": "PropertyValue",
        name: "Tag",
        value: tag.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
      }))
    ].filter((p) => p.value),
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Diamonds",
        item: `${BASE_URL}/diamonds`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${shapeLabel} Diamonds`,
        item: `${BASE_URL}/diamonds/${diamond.shape}-diamonds`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: diamond.sku,
        item: productUrl,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [productSchema, breadcrumbSchema],
  };
}
