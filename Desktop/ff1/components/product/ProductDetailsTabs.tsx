"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SpecsTable from "./SpecsTable";
import ProductFaqs from "./ProductFaqs";
import type { Diamond } from "@/types/diamond";

interface ProductDetailsTabsProps {
  diamond: Diamond;
}

type TabId = "details" | "description" | "faq";

export default function ProductDetailsTabs({ diamond }: ProductDetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("description");

  const tabs = [
    { id: "description" as const, label: "Description" },
    { id: "details" as const, label: "Diamond Details" },
    { id: "faq" as const, label: "FAQ" },
  ];

  const renderContent = (id: TabId) => {
    switch (id) {
      case "details":
        return <SpecsTable diamond={diamond} hideTitle />;
      case "description":
        return (
          <div className="flex flex-col gap-8">
            <div className="prose prose-sm md:prose-base max-w-none text-[var(--color-obsidian)] leading-relaxed text-xs md:text-sm">
              {diamond.diamond_description ? (
                <p>{diamond.diamond_description}</p>
              ) : (
                <p>
                  This exquisite {diamond.carat.toFixed(2)} carat {diamond.shape.toLowerCase()} cut diamond features an exceptional {diamond.color} color grade and {diamond.clarity} clarity. 
                  Its {diamond.cut ? `${diamond.cut.toLowerCase()} cut` : 'precision craftsmanship'} ensures maximum brilliance, fire, and scintillation, making it a perfect addition to a specialized diamond collection or investment portfolio. 
                  Verified by {diamond.lab || 'independent experts'} for ultimate peace of mind.
                </p>
              )}
            </div>

            {/* 4Cs Summary Table */}
            <div className="mt-4">
              <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--color-obsidian)] mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-[var(--color-platinum)]"></span>
                The 4Cs of this Diamond
              </h3>
              <div className="overflow-hidden border border-[var(--color-platinum)] rounded-sm">
              <table className="w-full text-sm text-left border-collapse">
                <tbody>
                  {[
                    { label: "Carat Weight", value: `${diamond.carat.toFixed(2)} Carat` },
                    { label: "Color Grade", value: diamond.color },
                    { label: "Clarity Grade", value: diamond.clarity },
                    { label: "Cut Grade", value: diamond.cut || "Excellent" }
                  ].map((c, idx) => (
                    <tr key={c.label} className={idx % 2 === 0 ? "bg-white" : "bg-[var(--color-ivory-100)]"}>
                      <td className="px-6 py-4 font-semibold text-[var(--color-platinum-600)] uppercase tracking-wider text-[10px] w-1/2 border-r border-[var(--color-platinum)]">
                        {c.label}
                      </td>
                      <td className="px-6 py-4 font-bold text-[var(--color-obsidian)] text-sm">
                        {c.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </div>
          </div>
        );
      case "faq":
        return <ProductFaqs diamond={diamond} hideTitle isTabbed />;
      default:
        return null;
    }
  };

  return (
    <div className="mt-4">
      {/* Desktop Tab Headers (Hidden on Mobile) */}
      <div className="hidden md:flex justify-center border-b border-[var(--color-platinum)] overflow-x-auto scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative px-6 py-4 text-sm font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${
              activeTab === tab.id 
                ? "text-[var(--color-blush)]" 
                : "text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-blush)]"
                initial={false}
              />
            )}
          </button>
        ))}
      </div>

      {/* Desktop Content Area */}
      <div className="hidden md:block py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderContent(activeTab)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile Accordion Layout (Visible on Mobile Only) */}
      <div className="md:hidden flex flex-col">
        {tabs.map((tab) => {
          const isOpen = activeTab === tab.id;
          return (
            <div key={tab.id} className="border-b border-[var(--color-platinum)] last:border-0">
              <button
                onClick={() => setActiveTab(isOpen ? "" as any : tab.id)}
                className="w-full flex items-center justify-between py-4 px-6 transition-all duration-300 text-left"
              >
                <span className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${isOpen ? "text-[var(--color-blush)]" : "text-[var(--color-obsidian)]"}`}>
                  {tab.label}
                </span>
                <div className={`relative w-3.5 h-3.5 transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}>
                  <span className={`absolute inset-0 m-auto w-full h-0.5 bg-current transition-colors duration-300 ${isOpen ? "text-[var(--color-blush)]" : "text-[var(--color-platinum-600)]"}`}></span>
                  <span className={`absolute inset-0 m-auto h-full w-0.5 bg-current transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100 text-[var(--color-platinum-600)]"}`}></span>
                </div>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="py-6 px-6">
                      {renderContent(tab.id)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
