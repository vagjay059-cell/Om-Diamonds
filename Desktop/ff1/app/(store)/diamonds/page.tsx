import { Suspense } from "react";
import DiamondListingClient from "@/components/diamonds/DiamondListingClient";
import LuxuryLoader from "@/components/layout/LuxuryLoader";

export const metadata = {
  title: "Shop Loose Diamonds | OM Diamonds",
  description: "Browse our extensive collection of GIA & IGI certified loose diamonds. Ethically sourced and hand-selected for brilliance.",
};

export default function DiamondsPage() {
  return (
    <Suspense fallback={<LuxuryLoader text="Searching Inventory..." />}>
      <DiamondListingClient 
        title="Shop Loose Diamonds"
        description="GIA & IGI certified. Ethically sourced. Shipped insured worldwide."
        breadcrumbs={[{ label: "Shop Diamonds" }]}
      />
    </Suspense>
  );
}
