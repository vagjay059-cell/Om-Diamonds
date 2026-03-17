import type { Metadata } from "next";
import "@/styles/globals.css";
import GlobalBrandLoader from "@/components/layout/GlobalBrandLoader";
import { Suspense } from "react";


export const metadata: Metadata = {
  title: {
    default: "OM Diamonds — Luxury Loose Diamonds Online",
    template: "%s | OM Diamonds",
  },
  description:
    "Discover ethically sourced, GIA & IGI certified loose diamonds. Shop thousands of round, oval, emerald, and cushion cut diamonds with complete transparency.",
  keywords: ["loose diamonds", "buy diamonds online", "GIA certified diamonds", "IGI diamonds", "luxury diamonds"],
  openGraph: {
    siteName: "OM Diamonds",
    type: "website",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="loading-brand">
      <head>
        <script
          dangerouslySetInnerHTML={{
             __html: `document.documentElement.classList.add('loading-brand');`
          }}
        />
      </head>
      <body className="antialiased">
        <Suspense fallback={null}>
          <GlobalBrandLoader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
