import { NavigationLink } from "@/types";

export const navigationService = {
  async getNavigation(): Promise<NavigationLink[]> {
    const res = await fetch("/api/admin/navigation");
    if (!res.ok) throw new Error("Failed to fetch navigation");
    return res.json();
  },

  async updateNavigation(links: NavigationLink[]): Promise<void> {
    const res = await fetch("/api/admin/navigation", {
      method: "PUT",
      body: JSON.stringify(links),
    });
    if (!res.ok) throw new Error("Failed to update navigation");
  },
};
