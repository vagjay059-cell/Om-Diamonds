import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Diamond Buying Guide — How to Buy Loose Diamonds Online | OM Diamonds",
  description: "Complete guide to buying loose natural diamonds online. Learn what to look for, what to avoid, and how to get the best value for your budget.",
};

const STEPS = [
  {
    number: "01",
    title: "Set Your Budget",
    content: "Decide on a total budget before you start browsing. Diamond prices vary enormously based on the 4Cs. A clear budget helps you make trade-offs intelligently — for example, prioritizing cut over color.",
    tip: "Prioritize the diamond quality above all else. A high-quality diamond retains its value and beauty for generations.",
  },
  {
    number: "02",
    title: "Choose a Shape",
    content: "Shape is the most personal element. Round brilliants offer maximum sparkle; fancy shapes (oval, cushion, emerald) often cost 20–40% less per carat while looking equally beautiful.",
    desc: "A square shape with pointed corners and exceptional brilliance — second only to round. Modern and architectural, a popular choice for high-end diamond collections.",
    tip: "Elongated shapes like oval and pear appear larger than a round of the same carat weight.",
  },
  {
    number: "03",
    title: "Prioritize Cut Quality",
    content: "Cut is the most important of the 4Cs. A poorly cut 2ct diamond will look dull next to a well-cut 1ct. Always choose Excellent or Very Good cut for round brilliants.",
    tip: "For fancy shapes, evaluate spread (surface area) and look for length-to-width ratios in the ideal range for each shape.",
  },
  {
    number: "04",
    title: "Select Color Grade",
    content: "For white diamonds, G–H color appears colorless to the naked eye. Selecting the right color grade allows you to maximize your budget for other 4Cs like cut and clarity.",
    tip: "Color becomes more visible in larger diamonds. Go one grade higher if buying over 2ct.",
  },
  {
    number: "05",
    title: "Choose Clarity",
    content: "Most inclusions are microscopic and invisible to the naked eye. VS1–VS2 and even eye-clean SI1s provide excellent value without sacrificing beauty.",
    tip: "Always view a clarity grading plot and, if possible, video of the diamond before purchasing.",
  },
  {
    number: "06",
    title: "Verify Certification",
    content: "Only buy diamonds certified by GIA or IGI. These labs have consistent, internationally-recognized standards. Avoid uncertified diamonds or those with unknown lab certifications.",
    tip: "Always cross-reference the certificate number on the lab's website to verify authenticity.",
  },
  {
    number: "07",
    title: "Review the Diamond",
    content: "Ask for high-resolution images, videos, and the grading report. Review the inclusion plot. A reputable seller will provide all of this information transparently.",
    tip: "Video is especially revealing — a sparkling video under light shows true life and brilliance that images can't capture.",
  },
  {
    number: "08",
    title: "Understand the Return Policy",
    content: "A reputable seller should offer at minimum a 30-day return window, no questions asked. Verify the return policy before you purchase.",
    tip: "Insist on fully insured shipping — the seller should cover insurance for the full value of the diamond.",
  },
];

const MISTAKES = [
  "Buying based on carat weight alone — a heavier diamond isn't always more beautiful",
  "Skipping certification — always buy GIA or IGI certified",
  "Choosing an inferior cut to afford a larger stone — cut is paramount",
  "Overpaying for premium clarity grades when VS2/SI1 is eye-clean",
  "Not asking for a video — photos can hide dull diamonds",
  "Ignoring fluorescence — strong fluorescence can cause hazing in some conditions",
];

import { withMinDelay } from "@/lib/fetchCms";

export default async function BuyingGuidePage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      {/* Hero */}
      <div className="page-hero">
        <div className="container-luxury">
          <nav className="flex items-center justify-center lg:justify-start gap-2 text-[0.6rem] tracking-widest uppercase text-[var(--color-platinum-600)] mb-6">
            <Link href="/education" className="hover:text-[var(--color-blush)] transition-colors">Education</Link>
            <span>/</span>
            <span className="text-[var(--color-blush)]">Buying Guide</span>
          </nav>
          <p className="section-eyebrow">Diamond Education</p>
          <h1 className="tracking-tight">Diamond Buying Guide</h1>
          <p className="hero-description">
            Everything you need to buy a loose diamond online with total confidence — from setting a budget to verifying certification.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="container-luxury py-20">
        <h2 className="font-serif text-3xl font-light text-[var(--color-obsidian)] mb-12 text-center">
          8 Steps to Your Perfect Diamond
        </h2>
        <div className="flex flex-col gap-8">
          {STEPS.map((step, i) => (
            <div key={step.number} className="grid grid-cols-1 md:grid-cols-[80px_1fr] gap-6 items-start">
              <div className="font-serif text-5xl font-light text-[var(--color-blush)] opacity-30 text-center md:text-right leading-none pt-1">
                {step.number}
              </div>
              <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6 hover:border-[var(--color-blush)] transition-colors">
                <h3 className="font-serif text-xl font-light text-[var(--color-obsidian)] mb-3">{step.title}</h3>
                <p className="text-sm text-[var(--color-platinum-600)] leading-relaxed mb-4">{step.content}</p>
                <div className="p-4 bg-[var(--color-blush)]/8 border border-[var(--color-blush)]/25 rounded-sm">
                  <p className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-blush)] mb-1">Pro Tip</p>
                  <p className="text-sm text-[var(--color-obsidian-600)]">{step.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Common Mistakes */}
      <div className="bg-white border-y border-[var(--color-platinum)]">
        <div className="container-luxury py-16">
          <h2 className="font-serif text-3xl font-light text-[var(--color-obsidian)] mb-8">6 Mistakes to Avoid</h2>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-4">
            {MISTAKES.map((m, i) => (
              <div key={i} className="flex items-start gap-2 p-3 md:p-4 border border-[var(--color-platinum)] rounded-sm bg-[var(--color-ivory-50)]/30">
                <span className="text-red-400 text-sm flex-shrink-0 mt-0.5">✕</span>
                <p className="text-[0.65rem] md:text-sm text-[var(--color-obsidian-600)] leading-relaxed">{m}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[var(--color-obsidian)] py-16">
        <div className="container-luxury text-center">
          <h2 className="font-serif text-4xl font-light text-[var(--color-ivory)] mb-4">Start Your Search</h2>
          <p className="text-[var(--color-platinum-600)] mb-8 max-w-md mx-auto">
            Now that you&apos;re armed with knowledge, browse our certified diamond collection.
          </p>
          <Link href="/diamonds" className="btn-luxury btn-primary">Browse Diamonds</Link>
        </div>
      </div>
    </div>
  );
}
