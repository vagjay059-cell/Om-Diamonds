import { useState, useEffect } from "react";
import { FAQItem } from "@/types";
import { faqService } from "@/services/faqService";

export function useFAQs() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    faqService.getFAQs()
      .then(setFaqs)
      .finally(() => setLoading(false));
  }, []);

  return { faqs, loading };
}
