import { Review } from "@/types";

export const reviewService = {
  async getReviews(): Promise<Review[]> {
    const res = await fetch("/api/admin/reviews");
    if (!res.ok) throw new Error("Failed to fetch reviews");
    return res.json();
  },

  async updateReview(id: string, review: Partial<Review>): Promise<void> {
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: "PUT",
      body: JSON.stringify(review),
    });
    if (!res.ok) throw new Error("Failed to update review");
  },
};
