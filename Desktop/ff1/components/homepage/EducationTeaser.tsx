"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const topics = [
  { title: "Cut", emoji: "✂️", desc: "The most critical factor — determines brilliance and light performance." },
  { title: "Color", emoji: "🎨", desc: "Graded D (colorless) to Z. The closer to colorless, the rarer the stone." },
  { title: "Clarity", emoji: "🔬", desc: "Measures internal inclusions. FL to I3 — most are invisible to the naked eye." },
  { title: "Carat", emoji: "⚖️", desc: "The weight of the diamond. One carat = 0.2 grams. Size isn't everything." },
];

export default function EducationTeaser() {
  return (
    <section className="py-24 bg-[var(--color-ivory-100)]">
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="section-eyebrow mb-3">Diamond Education</p>
            <h2 className="section-title mb-6">
              Understanding the<br />
              <em className="not-italic text-[var(--color-blush)]">4Cs</em>
            </h2>
            <p className="section-subtitle mb-8 max-w-md">
              Before you buy, understand what makes a diamond extraordinary. Our education center gives you the knowledge to choose confidently.
            </p>
            <Link href="/education" className="btn-luxury btn-primary inline-flex items-center gap-2">
              Explore Education Center <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {topics.map((topic, i) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={`/education/4cs`}
                  className="block p-6 bg-white border border-[var(--color-platinum)] rounded-sm hover:border-[var(--color-blush)] hover:shadow-card transition-all duration-300 group"
                >
                  <div className="text-3xl mb-4">{topic.emoji}</div>
                  <h3 className="font-serif text-xl font-light text-[var(--color-obsidian)] mb-2 group-hover:text-[var(--color-blush)] transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-xs text-[var(--color-platinum-600)] leading-relaxed">
                    {topic.desc}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
