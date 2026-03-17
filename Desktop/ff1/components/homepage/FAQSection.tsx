"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import type { FAQItem } from "@/types";

interface FAQSectionProps {
  faqs: FAQItem[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[var(--color-ivory)] text-[var(--color-obsidian)] overflow-hidden">
      <div className="container-luxury">
        {/* Header Section */}
        <motion.div 
          className="max-w-3xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow mb-3" style={{ color: "var(--color-blush)" }}>
            FAQ
          </p>
          <h2 className="section-title mb-6">
            Have Questions? We Bring Clarity.
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            From understanding natural diamonds to certification and quality,
            here are the answers to what our customers ask most.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column: FAQ Accordion */}
          <div className="border-t border-[var(--color-platinum-300)]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.id ?? index}
                  className="border-b border-[var(--color-platinum-300)]"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between py-6 md:py-8 text-left focus:outline-none group"
                  >
                    <span className="font-serif text-base md:text-xl font-normal pr-8 group-hover:text-[var(--color-platinum-900)] transition-colors duration-300">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex-shrink-0"
                    >
                      <Plus size={22} className="text-[var(--color-platinum-600)]" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="pb-8 pr-12 text-[0.8rem] md:text-base leading-relaxed text-[var(--color-platinum-800)]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* CTA Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-12 flex flex-col items-start gap-6"
            >
              <div>
                <h4 className="font-serif text-2xl font-light mb-3" style={{ color: "var(--color-obsidian)" }}>
                  Still got questions?
                </h4>
                <p className="text-xs md:text-base opacity-70 leading-relaxed" style={{ color: "var(--color-platinum-800)" }}>
                  Our diamond specialists are available to provide expert guidance on your selection.
                </p>
              </div>
              <button className="btn-luxury btn-primary px-10 py-4">
                Connect to an Expert
              </button>
            </motion.div>
          </div>

          {/* Right Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block relative h-[600px] rounded-sm overflow-hidden"
          >
            <Image 
              src="/images/home/faq-clarity.png" 
              alt="Luxury Diamond Showroom" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-white/10 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
