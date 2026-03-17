import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Award, Download, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import Breadcrumbs   from "@/components/layout/Breadcrumbs";
import ImageZoomViewer, { MediaItem } from "@/components/product/ImageZoomViewer";
import ProductDetailsTabs from "@/components/product/ProductDetailsTabs";
import LeadActions     from "@/components/product/LeadActions";
import TrustStrip      from "@/components/product/TrustStrip";
import DiamondEducation from "@/components/product/DiamondEducation";
import RelatedDiamonds from "@/components/product/RelatedDiamonds";
import type { Diamond, DiamondShape } from "@/types/diamond";
import { diamondService } from "@/lib/diamondService";
import Price from "@/components/common/Price";
import { generateDiamondSEO, generateDiamondJsonLd, generateShapeCategorySEO } from "@/lib/seoService";
import { urlRegistryService } from "@/lib/urlRegistryService";
import { withMinDelay } from "@/lib/fetchCms";

// All valid shape slugs (for routing like /diamonds/round-diamonds)
const VALID_SHAPES: string[] = [
  "round", "oval", "emerald", "cushion",
  "princess", "pear", "radiant", "asscher", "marquise",
];

function extractShape(slug: string): string | null {
  const cleaned = slug.replace(/-diamonds$/, "").replace(/-cut$/, "");
  return VALID_SHAPES.includes(cleaned) ? cleaned : null;
}

/**
 * Resolve the entity (diamond id or shape) from the URL slug using the registry.
 */
async function resolveEntity(slug: string) {
  const fullSlug = `/diamonds/${slug}`;
  const entry = await urlRegistryService.getBySlug(fullSlug);
  
  if (entry) {
    if (entry.type === "category") return { type: "shape", value: entry.entityId as string };
    if (entry.type === "product") return { type: "diamond", value: entry.entityId };
  }

  // Fallback to manual extraction for unregistered URLs
  const shape = extractShape(slug);
  if (shape) return { type: "shape", value: shape };

  return { type: "diamond" as const, value: slug };
}

// ─────────────────────────────────────────────────────────────────
// Metadata
// ─────────────────────────────────────────────────────────────────
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entity = await resolveEntity(slug);

  if (entity.type === "shape") {
    return await generateShapeCategorySEO(entity.value as string);
  }

  // Ensure value is a string before calling service
  const diamondId = entity.value;
  if (!diamondId) return { title: "Diamond Not Found" };

  const diamond = await diamondService.getDiamondById(diamondId);
  if (!diamond) return { title: "Diamond Not Found" };
  return await generateDiamondSEO(diamond);
}

// ─────────────────────────────────────────────────────────────────
// Page — handles /diamonds/[slug] (redirects shapes to /diamonds/shape/[slug])
// ─────────────────────────────────────────────────────────────────
export default async function DiamondDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entity = await resolveEntity(slug);

  // ── SHAPE CATEGORY REDIRECT ──────────────────────────────────
  if (entity.type === "shape") {
    redirect(`/diamonds/shape/${entity.value}`);
  }

  // ── PRODUCT DETAIL VIEW ──────────────────────────────────────
  if (!entity.value) notFound();
  
  // Enforce minimum 2.5s delay for the product detail fetch
  const diamond = await diamondService.getDiamondById(entity.value);
  if (!diamond) notFound();

  const pageSlug = `/diamonds/${slug}`;
  const certUrl = diamond.certificates?.[0]?.report_url;

  // Register URL in sitemap tracker
  await urlRegistryService.register({
    slug: pageSlug,
    type: "product",
    entityId: diamond.id,
    status: "active",
  });

  const jsonLd = generateDiamondJsonLd(diamond, pageSlug);

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="page-hero !py-4 !text-left mb-6">
        <div className="container-luxury">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Diamonds", href: "/diamonds" },
            { label: diamond.shape, href: `/diamonds/${diamond.shape}-diamonds` },
            { label: diamond.sku }
          ]} className="opacity-80" />
        </div>
      </div>

      <div className="container-luxury py-4 lg:py-8">

            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-14 relative">
              {/* Left: Media */}
              <div className="order-1 lg:order-1 flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
                <ImageZoomViewer
                  media={(() => {
                    const items: MediaItem[] = (diamond.images || []).map((img, i) => {
                      const url = typeof img === "string" ? img : img.url;
                      return {
                        id: `${diamond.id}-img-${i}`,
                        type: "image" as const,
                        url: url.startsWith("http") || url.startsWith("/")
                          ? url 
                          : `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/diamond-images/${url}`,
                        alt: `${diamond.carat}ct ${diamond.shape} Diamond ${diamond.color || ""} ${diamond.clarity || ""} ${diamond.lab || ""} Certified`.trim(),
                      };
                    });
                    
                    if (diamond.video) {
                      const videoItem = {
                        id: `${diamond.id}-video`,
                        type: "video" as const,
                        url: diamond.video,
                        alt: `${diamond.carat}ct ${diamond.shape} Diamond Video`,
                      };
                      // Insert after primary image (index 1) or at start
                      if (items.length > 0) {
                        items.splice(1, 0, videoItem);
                      } else {
                        items.push(videoItem);
                      }
                    }
                    return items;
                  })()}
                  diamondSku={diamond.sku}
                />
              </div>

              {/* Right: Info */}
              <div className="order-2 lg:order-2 flex flex-col gap-8">
                
                <div className="mb-2">
                  <p className="section-eyebrow mb-2">
                    {diamond.shape.charAt(0).toUpperCase() + diamond.shape.slice(1)} Cut Diamond
                  </p>
                  <h1 className="text-2xl lg:text-3xl font-medium text-[var(--color-obsidian)] mb-4">
                    {diamond.title || `${diamond.carat.toFixed(2)}ct ${diamond.color}/${diamond.clarity}`}
                  </h1>

                  {/* 4C Badges Row */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-2.5 py-1 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm text-[10px] font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
                      {diamond.carat.toFixed(2)} Carat
                    </span>
                    <span className="px-2.5 py-1 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm text-[10px] font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
                      {diamond.color} Color
                    </span>
                    <span className="px-2.5 py-1 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm text-[10px] font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
                      {diamond.clarity} Clarity
                    </span>
                    {diamond.cut && (
                      <span className="px-2.5 py-1 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm text-[10px] font-bold uppercase tracking-wider text-[var(--color-obsidian)]">
                        {diamond.cut} Cut
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[var(--color-platinum-600)] tracking-wide">
                    {diamond.lab === "Not Certified" ? "Not Certified" : `${diamond.lab} Certified`} · SKU: {diamond.sku}
                  </p>
                </div>

                {/* Price block and Actions moved up for easier Mobile viewing */}
                <div className="flex flex-col gap-2">
                  <p className="section-eyebrow mb-1">Price</p>
                  <Price 
                    amount={diamond.price} 
                    amountMax={diamond.price_max}
                    suffix={diamond.is_bead ? "/carat" : ""}
                    className="text-2xl lg:text-3xl font-medium text-[var(--color-obsidian)]" 
                  />
                  {diamond.compare_at_price && (
                    <p className="text-xs text-[var(--color-platinum-600)] line-through">
                      <Price amount={diamond.compare_at_price} />
                    </p>
                  )}
                  {diamond.lab === "Not Certified" ? null : (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm mt-3 self-start">
                      <Award size={14} className="text-[var(--color-blush)]" />
                      <span className="text-xs font-semibold text-[var(--color-obsidian)]">{diamond.lab} Certified</span>
                    </div>
                  )}
                </div>

                {/* Action buttons moved up */}
                <LeadActions diamond={diamond} />
                <TrustStrip />

                {/* Certification card */}
                {diamond.lab !== "Not Certified" && diamond.certificate_pdf && (
                  <div className="p-5 border border-[var(--color-platinum)] rounded-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-ivory-100)] flex items-center justify-center">
                        <Award size={18} style={{ color: "var(--color-blush)" }} />
                      </div>
                      <div>
                        {diamond.lab && <p className="text-sm font-semibold text-[var(--color-obsidian)]">{diamond.lab} Verification</p>}
                        {diamond.certificate_number && <p className="text-xs text-[var(--color-platinum-600)]">#{diamond.certificate_number}</p>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <a href={diamond.certificate_pdf} target="_blank" rel="noreferrer" className="btn-luxury btn-outline py-2 px-4 text-[0.65rem]">
                        View
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Full-Width Tabbed Details Section */}
            <div className="md:mt-4 lg:mt-8 md:pt-4 lg:pt-8 border-t border-[var(--color-platinum)] md:border-t lg:border-t border-t-0 lg:border-t">
              {/* Note: border-t-0 on mobile to remove the double line issue */}
              <ProductDetailsTabs diamond={diamond} />
            </div>

            {/* Below Grid Sections */}
            <div className="max-w-5xl mx-auto">
              
              {/* Related */}
              <RelatedDiamonds currentDiamond={diamond} />
            </div>
      </div>
    </div>
  );
}

