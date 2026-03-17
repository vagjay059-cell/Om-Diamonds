import { Suspense } from "react";
import { Metadata } from "next";
import { cmsDiamondService } from "@/lib/cms/diamonds";
import { urlRegistryService } from "@/lib/urlRegistryService";
import DiamondListingClient from "@/components/diamonds/DiamondListingClient";
import LuxuryLoader from "@/components/layout/LuxuryLoader";
import { withMinDelay } from "@/lib/fetchCms";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await cmsDiamondService.getDiamondCategoryBySlug(slug);
  if (!category) return { title: "Diamonds" };

  return {
    title: category.meta_title || `${category.name} Diamonds | OM Diamonds`,
    description: category.meta_description || `Discover our unique collection of ${category.name} diamonds.`,
    openGraph: {
      title: category.meta_title || `${category.name} Diamonds`,
      description: category.meta_description,
    }
  };
}

export default async function DiamondCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Enforce minimum 2.5s delay for the category hero info fetch
  const category = await withMinDelay(cmsDiamondService.getDiamondCategoryBySlug(slug), 2500);

  if (category) {
    await urlRegistryService.register({
      slug: `/diamonds/category/${slug}`,
      type: "category",
      entityId: category.id,
      status: "active"
    });
  }

  if (!category || category.is_enabled === false) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="text-3xl font-serif">Category Not Found</h1>
        <p className="mt-4 text-[var(--color-platinum-600)]">The diamond category "{slug}" does not exist or has been disabled.</p>
        <div className="mt-8">
            <a href="/diamonds" className="btn-luxury btn-outline">Back to All Diamonds</a>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<LuxuryLoader text="Curating Collection..." />}>
      <DiamondListingClient 
        initialFilters={{ category: [slug] }}
        title={category.hero_title || `${category.name} Diamonds`}
        description={category.hero_description || `Browse our selection of certified ${category.name.toLowerCase()} diamonds.`}
        bannerImage={category.banner_image}
        breadcrumbs={[
          { label: "Diamonds", href: "/diamonds" },
          { label: category.name }
        ]}
      />
    </Suspense>
  );
}
