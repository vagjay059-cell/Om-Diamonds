import RegisterClient from "./RegisterClient";
import { withMinDelay } from "@/lib/fetchCms";
import { Suspense } from "react";
import LuxuryLoader from "@/components/layout/LuxuryLoader";

export default async function RegisterPage() {
  // Enforce minimum 2.5s delay for luxury brand preloader
  await withMinDelay(Promise.resolve(), 2500);

  return (
    <Suspense fallback={<LuxuryLoader text="Creating Profile..." />}>
      <RegisterClient />
    </Suspense>
  );
}
