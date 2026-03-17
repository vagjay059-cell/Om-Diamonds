import { withMinDelay } from "@/lib/fetchCms";

export default async function ReturnsPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] pb-24">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Customer Support</p>
          <h1>Return & Exchange Policy</h1>
          <p className="hero-description mx-auto">30-day money back guarantee on all loose diamonds.</p>
        </div>
      </div>

      <div className="container-luxury max-w-4xl bg-white border border-[var(--color-platinum)] p-12 shadow-sm rounded-sm">
        
        <div className="space-y-8 text-base text-[var(--color-platinum-600)] leading-relaxed">
          <Section title="30-Day Money Back Guarantee">
            We offer a comprehensive 30-day return policy for all loose diamonds. If you are not completely satisfied with your purchase, you may return it for a full refund or exchange within 30 days of the delivery date.
          </Section>

          <Section title="Return Eligibility">
            To be eligible for a return, the diamond and its original grading report (GIA/IGI) must be in their original, pristine condition. Items that have been altered, damaged, or show signs of wear cannot be accepted for return.
          </Section>

          <Section title="The Return Process">
            1. Contact our support team to request a Return Authorization Number.<br />
            2. We will provide a fully insured, pre-paid shipping label.<br />
            3. Package the items securely with all original documentation.
          </Section>

          <Section title="Refunds">
            Once we receive and inspect your return (typically within 4-5 business days), we will process your refund to the original payment method.
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: any) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)]">{title}</h2>
      <p>{children}</p>
    </div>
  );
}
