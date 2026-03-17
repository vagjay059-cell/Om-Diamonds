import { useState, useEffect } from "react";
import { HeroSlide } from "@/types";
import { heroService } from "@/services/heroService";

export function useHero() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    heroService.getSlides()
      .then(setSlides)
      .finally(() => setLoading(false));
  }, []);

  return { slides, loading };
}
