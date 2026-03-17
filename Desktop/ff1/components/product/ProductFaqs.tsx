"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { Diamond } from "@/types/diamond";

interface ProductFaqsProps {
  diamond: Diamond;
  hideTitle?: boolean;
  isTabbed?: boolean;
}

export default function ProductFaqs({ diamond, hideTitle, isTabbed }: ProductFaqsProps) {
  const faqs = [
    ...(diamond.is_bead ? [
      {
        question: "What makes a bead diamond different?",
        answer: "Bead diamonds are often sold in small quantities or as part of a calibrated set. Unlike large solitaire diamonds, they are focused on consistent brilliance and size, ideal for collectors and specialized diamond installations."
      },
      ...(diamond.price_max ? [{
        question: "Why is the price shown as a range?",
        answer: "For bead diamonds, the price may vary based on the specific selection or the total carat weight of the parcel. The range provides an estimate of the market value per carat for these items."
      }] : []),
      ...(diamond.carat_max ? [{
        question: "How is the carat weight calculated for this item?",
        answer: "This item is sold as a selection where the carat weight falls within the specified range. This ensures a consistent volume of high-quality diamonds for your collection or specialized needs."
      }] : []),
    ] : [
      ...(diamond.clarity ? [{
        question: `What does ${diamond.clarity} clarity mean?`,
        answer: `${diamond.clarity} clarity indicates the presence and visibility of inclusions under 10x magnification. This grade is carefully selected to offer a beautiful balance of value and eye-clean appearance.`,
      }] : []),
    ]),
    {
      question: `Is this diamond ${diamond.lab && diamond.lab !== "Not Certified" ? diamond.lab : "certified"}?`,
      answer: diamond.lab === "Not Certified" || !diamond.lab
        ? "This specific diamond selection is independently verified for quality but does not come with an individual laboratory certification report." 
        : `Yes, this diamond has been independently graded and certified by the ${diamond.lab}. It includes a physical certificate of authenticity.`,
    },
    {
      question: "How can I purchase this diamond?",
      answer: "You can reserve this diamond directly through our platform. Once reserved, our specialists will guide you through the secure procurement and delivery process.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={!isTabbed ? "mt-12 py-10 border-t border-[var(--color-platinum)]" : ""}>
      {!hideTitle && <h2 className="font-serif text-2xl font-light text-[var(--color-obsidian)] mb-6">Frequently Asked Questions</h2>}
      
      <div className="flex flex-col">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border-b border-[var(--color-platinum)] bg-white overflow-hidden last:border-0">
            <button
              onClick={() => toggleFaq(idx)}
              className="w-full flex items-center justify-between py-5 px-6 md:p-5 text-left hover:bg-[var(--color-ivory-50)] transition-colors group"
            >
              <span className={`font-sans text-[11px] md:font-serif md:text-lg uppercase tracking-[0.15em] md:normal-case md:tracking-normal font-bold md:font-normal transition-colors duration-300 ${openIndex === idx ? "text-[var(--color-blush)]" : "text-[var(--color-obsidian)]"}`}>
                {faq.question}
              </span>
              <div className={`relative w-3.5 h-3.5 transition-transform duration-500 ${openIndex === idx ? "rotate-90" : ""}`}>
                <span className={`absolute inset-0 m-auto w-full h-[1px] bg-current transition-colors duration-300 ${openIndex === idx ? "text-[var(--color-blush)]" : "text-[var(--color-platinum-600)]"}`}></span>
                <span className={`absolute inset-0 m-auto h-full w-[1px] bg-current transition-opacity duration-300 ${openIndex === idx ? "opacity-0" : "opacity-100 text-[var(--color-platinum-600)]"}`}></span>
              </div>
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="pb-8 px-6 md:p-5 text-[11px] md:text-sm text-[var(--color-platinum-600)] leading-relaxed bg-white">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
