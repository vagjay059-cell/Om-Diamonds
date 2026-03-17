import { createClient } from "../supabase/server";
import { createAdminClient } from "../supabase/admin";
import { Review } from "@/types";

export const cmsReviewService = {
  /**
   * Fetch all reviews for the storefront (published only)
   */
  async getPublishedReviews(): Promise<Review[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('client_reviews')
      .select('*')
      .eq('is_published', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error("Error fetching published reviews:", error);
      return [];
    }
    return data as Review[];
  },

  /**
   * Fetch all reviews for admin management
   */
  async getAllReviews(): Promise<Review[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('client_reviews')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      console.error("Error fetching all reviews:", error);
      return [];
    }
    return data as Review[];
  },

  /**
   * Bulk update/sync reviews from admin panel.
   * This matches the current UI behavior of replacing the whole list.
   */
  async syncReviews(reviews: Partial<Review>[]): Promise<void> {
    const supabase = createAdminClient();
    
    // 1. Delete all existing (for simple sync matching current frontend logic)
    // In a more complex app, we might do upserts, but the current Admin UI
    // treats the whole list as a single state.
    const { error: deleteError } = await supabase.from('client_reviews').delete().neq('id', '00000000-0000-0000-0000-000000000000');
    if (deleteError) throw deleteError;

    // 2. Insert new ones
    const payload = reviews.map((r, i) => ({
      ...r,
      sort_order: i + 1,
      is_published: true
    }));

    if (payload.length > 0) {
      const { error: insertError } = await supabase.from('client_reviews').insert(payload);
      if (insertError) throw insertError;
    }
  }
};
