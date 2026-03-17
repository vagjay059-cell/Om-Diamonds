import { HeroSlide } from "@/types";

export const heroService = {
  async getSlides(): Promise<HeroSlide[]> {
    const res = await fetch("/api/admin/hero");
    if (!res.ok) throw new Error("Failed to fetch hero slides");
    return res.json();
  },

  async updateSlide(id: string, slide: Partial<HeroSlide>): Promise<void> {
    const res = await fetch(`/api/admin/hero/${id}`, {
      method: "PUT",
      body: JSON.stringify(slide),
    });
    if (!res.ok) throw new Error("Failed to update slide");
  },
};
