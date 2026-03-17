"use client";
import LuxuryLoader from "@/components/layout/LuxuryLoader";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <LuxuryLoader text="Loading Diamond Details..." />
    </div>
  );
}
