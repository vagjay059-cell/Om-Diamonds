import WishlistClient from "./WishlistClient";
import { withMinDelay } from "@/lib/fetchCms";
import { Suspense } from "react";
import LuxuryLoader from "@/components/layout/LuxuryLoader";

export default async function WishlistPage() {
  // Enforce minimum 2.5s delay for luxury brand preloader
  await withMinDelay(Promise.resolve(), 2500);

  return (
    <Suspense fallback={<LuxuryLoader text="Opening Wishlist..." />}>
      <WishlistClient />
    </Suspense>
  );
}
