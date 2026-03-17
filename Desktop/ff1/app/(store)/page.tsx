import type { Metadata } from "next";
import {
  fetchHeroSlides,
  fetchFAQs,
  fetchReviews,
  fetchShapes,
  fetchEducation,
  fetchSocialSettings,
  fetchFeaturedDiamonds,
  fetchTrustPillars,
  withMinDelay,
} from "@/lib/fetchCms";
import HeroSection       from "@/components/homepage/HeroSection";
import ShapesGrid        from "@/components/homepage/ShapesGrid";
import FeaturedDiamonds  from "@/components/homepage/FeaturedDiamonds";
import TrustSection      from "@/components/homepage/TrustSection";
import Testimonials      from "@/components/homepage/Testimonials";
import FAQSection        from "@/components/homepage/FAQSection";
import EducationSection  from "@/components/homepage/EducationSection";
import SocialSection     from "@/components/homepage/SocialSection";
import { generateSEO } from "@/lib/seoService";

export async function generateMetadata(): Promise<Metadata> {
  return generateSEO({
    title: "OM Diamonds — Luxury Loose Diamonds Online",
    description: "Shop GIA & IGI certified loose diamonds online. Round, oval, emerald, cushion cuts with real-time pricing and complete transparency.",
    canonicalUrl: "/",
  });
}

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Parallel server-side data fetch — with a minimum 2.5s delay for the brand preloader
  const [slides, faqs, reviews, shapes, education, social, featured, trust] =
    await withMinDelay(
      Promise.all([
        fetchHeroSlides(),
        fetchFAQs(),
        fetchReviews(),
        fetchShapes(),
        fetchEducation(),
        fetchSocialSettings(),
        fetchFeaturedDiamonds(),
        fetchTrustPillars(),
      ]),
      2500
    );

  return (
    <>
      <HeroSection slides={slides} />
      <ShapesGrid shapes={shapes} />
      <FeaturedDiamonds diamonds={featured} />
      <TrustSection pillars={trust} />
      <FAQSection faqs={faqs} />
      <EducationSection posts={education} />
      <Testimonials reviews={reviews} />
      <SocialSection social={social} />
    </>
  );
}
