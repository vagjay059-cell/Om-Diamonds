import { useState, useEffect } from "react";
import { Review } from "@/types";
import { reviewService } from "@/services/reviewService";

export function useReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reviewService.getReviews()
      .then(setReviews)
      .finally(() => setLoading(false));
  }, []);

  return { reviews, loading };
}
