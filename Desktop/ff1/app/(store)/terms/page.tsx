import { withMinDelay } from "@/lib/fetchCms";

export default async function TermsPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] pb-24">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Legal</p>
          <h1>Terms of Trust</h1>
          <p className="hero-description mx-auto">Understanding the foundation of our partnership.</p>
        </div>
      </div>

      <div className="container-luxury max-w-4xl bg-white border border-[var(--color-platinum)] p-12 shadow-sm rounded-sm">
        
        <div className="space-y-8 text-base text-[var(--color-platinum-600)] leading-relaxed">
          <Section title="Agreement to Terms">
            By accessing and using the OM Diamonds website, you agree to comply with and be bound by the following terms and conditions of use.
          </Section>

          <Section title="Diamond Availability">
            All diamonds listed are subject to prior sale. While we strive for real-time accuracy, there may be instances where a stone is sold before the website is updated.
          </Section>

          <Section title="Pricing & Description">
            We make every effort to ensure accurate pricing and descriptions. In the event of an error, we reserve the right to cancel any orders placed for items listed with incorrect information.
          </Section>

          <Section title="Certification Heritage">
            All certificates (GIA/IGI) provided are independent third-party assessments. OM Diamonds does not guarantee the exact outcome of future re-gradings, though we stand by the integrity of the original reports.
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
