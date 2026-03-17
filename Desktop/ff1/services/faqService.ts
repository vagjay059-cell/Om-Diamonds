import { FAQItem } from "@/types";

export const faqService = {
  async getFAQs(): Promise<FAQItem[]> {
    const res = await fetch("/api/admin/faqs");
    if (!res.ok) throw new Error("Failed to fetch FAQs");
    return res.json();
  },

  async updateFAQ(id: string, faq: Partial<FAQItem>): Promise<void> {
    const res = await fetch(`/api/admin/faqs/${id}`, {
      method: "PUT",
      body: JSON.stringify(faq),
    });
    if (!res.ok) throw new Error("Failed to update FAQ");
  },
};
