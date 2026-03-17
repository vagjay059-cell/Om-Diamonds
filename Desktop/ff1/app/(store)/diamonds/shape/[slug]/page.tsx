import { Suspense } from "react";
import { Metadata } from "next";
import { cmsDiamondService } from "@/lib/cms/diamonds";
import { urlRegistryService } from "@/lib/urlRegistryService";
import DiamondListingClient from "@/components/diamonds/DiamondListingClient";
import LuxuryLoader from "@/components/layout/LuxuryLoader";
import { withMinDelay } from "@/lib/fetchCms";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const shape = await cmsDiamondService.getDiamondShapeBySlug(slug);
  if (!shape) return { title: "Diamonds" };

  return {
    title: shape.meta_title || `${shape.name} Shape Diamonds | OM Diamonds`,
    description: shape.meta_description || `Explore our exquisite collection of ${shape.name} cut diamonds.`,
    openGraph: {
      title: shape.meta_title || `${shape.name} Diamonds`,
      description: shape.meta_description,
    }
  };
}

export default async function DiamondShapePage({ params }: Props) {
  const { slug } = await params;
  
  // Enforce minimum 2.5s delay for the shape hero info fetch
  const shape = await withMinDelay(cmsDiamondService.getDiamondShapeBySlug(slug), 2500);

  if (shape) {
    await urlRegistryService.register({
      slug: `/diamonds/shape/${slug}`,
      type: "category",
      entityId: shape.id,
      status: "active"
    });
  }

  if (!shape || shape.is_active === false) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="text-3xl font-serif">Shape Not Found</h1>
        <p className="mt-4 text-[var(--color-platinum-600)]">The diamond shape "{slug}" does not exist or has been disabled.</p>
        <div className="mt-8">
            <a href="/diamonds" className="btn-luxury btn-outline">Back to All Diamonds</a>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<LuxuryLoader text="Selecting Silhouettes..." />}>
      <DiamondListingClient 
        initialFilters={{ shapes: [slug] as any }}
        title={shape.hero_title || `${shape.name} Diamonds`}
        description={shape.hero_description || `Browse our selection of certified ${shape.name.toLowerCase()} diamonds.`}
        bannerImage={shape.banner_image}
        breadcrumbs={[
          { label: "Diamonds", href: "/diamonds" },
          { label: shape.name }
        ]}
      />
    </Suspense>
  );
}
