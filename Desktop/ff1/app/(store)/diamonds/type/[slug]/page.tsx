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
  const type = await cmsDiamondService.getDiamondTypeBySlug(slug);
  if (!type) return { title: "Diamonds" };

  return {
    title: type.meta_title || `${type.name} Diamonds | OM Diamonds`,
    description: type.meta_description || `Explore our exquisite collection of ${type.name} diamonds.`,
    openGraph: {
      title: type.meta_title || `${type.name} Diamonds`,
      description: type.meta_description,
    }
  };
}

export default async function DiamondTypePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Enforce minimum 2.5s delay for the type hero info fetch
  const type = await withMinDelay(cmsDiamondService.getDiamondTypeBySlug(slug), 2500);

  if (type) {
    await urlRegistryService.register({
      slug: `/diamonds/type/${slug}`,
      type: "category",
      entityId: type.id,
      status: "active"
    });
  }

  if (!type || type.is_enabled === false) {
    return (
      <div className="container-luxury py-24 text-center">
        <h1 className="text-3xl font-serif">Type Not Found</h1>
        <p className="mt-4 text-[var(--color-platinum-600)]">The diamond type "{slug}" does not exist or has been disabled.</p>
        <div className="mt-8">
            <a href="/diamonds" className="btn-luxury btn-outline">Back to All Diamonds</a>
        </div>
      </div>
    );
  }

  return (
    <Suspense fallback={<LuxuryLoader text="Selecting Silhouettes..." />}>
      <DiamondListingClient 
        initialFilters={{ type: [slug] }}
        title={type.hero_title || `${type.name} Diamonds`}
        description={type.hero_description || `Browse our selection of certified ${type.name.toLowerCase()} diamonds.`}
        bannerImage={type.banner_image}
        breadcrumbs={[
          { label: "Diamonds", href: "/diamonds" },
          { label: type.name }
        ]}
      />
    </Suspense>
  );
}
