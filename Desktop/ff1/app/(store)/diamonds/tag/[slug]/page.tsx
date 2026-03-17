import { Suspense } from "react";
import { Metadata } from "next";
import { cmsTagsService } from "@/lib/cms/tags";
import { urlRegistryService } from "@/lib/urlRegistryService";
import DiamondListingClient from "@/components/diamonds/DiamondListingClient";
import LuxuryLoader from "@/components/layout/LuxuryLoader";
import { withMinDelay } from "@/lib/fetchCms";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tag = await cmsTagsService.getTagBySlug(slug);
  if (!tag) return { title: "Diamonds" };

  return {
    title: tag.meta_title || `${tag.name} Diamonds | OM Diamonds`,
    description: tag.meta_description || `Discover our collection of ${tag.name} certified diamonds.`,
    openGraph: {
      title: tag.meta_title || `${tag.name} Diamonds`,
      description: tag.meta_description,
    }
  };
}

export default async function DiamondTagPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Enforce minimum 2.5s delay for the tag hero info fetch
  const tag = await withMinDelay(cmsTagsService.getTagBySlug(slug), 2500);

  if (tag) {
    await urlRegistryService.register({
      slug: `/diamonds/tag/${slug}`,
      type: "category", // Treat tags as categories for registry purposes
      entityId: tag.id,
      status: "active"
    });
  }

  if (!tag) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="text-3xl font-serif">Tag Not Found</h1>
        <p className="mt-4 text-[var(--color-platinum-600)]">The diamond tag "{slug}" does not exist.</p>
        <div className="mt-8">
            <a href="/diamonds" className="btn-luxury btn-outline">Back to All Diamonds</a>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<LuxuryLoader text="Finding Gems..." />}>
      <DiamondListingClient 
        initialFilters={{ tags: [slug] }}
        title={`${tag.name} Diamonds`}
        description={tag.description || `Browse our selection of certified diamonds tagged with "${tag.name}".`}
        breadcrumbs={[
          { label: "Diamonds", href: "/diamonds" },
          { label: tag.name }
        ]}
      />
    </Suspense>
  );
}
