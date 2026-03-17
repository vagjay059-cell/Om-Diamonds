import LoginClient from "./LoginClient";
import { withMinDelay } from "@/lib/fetchCms";
import { Suspense } from "react";
import LuxuryLoader from "@/components/layout/LuxuryLoader";

export default async function LoginPage() {
  // Enforce minimum 2.5s delay for luxury brand preloader
  await withMinDelay(Promise.resolve(), 2500);

  return (
    <Suspense fallback={<LuxuryLoader text="Authenticating..." />}>
      <LoginClient />
    </Suspense>
  );
}
