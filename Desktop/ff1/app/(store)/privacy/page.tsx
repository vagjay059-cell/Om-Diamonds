import { withMinDelay } from "@/lib/fetchCms";

export default async function PrivacyPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] pb-24">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Legal</p>
          <h1>Privacy & Data Protection</h1>
          <p className="hero-description mx-auto">Your trust is our most valuable asset.</p>
        </div>
      </div>

      <div className="container-luxury max-w-4xl bg-white border border-[var(--color-platinum)] p-12 shadow-sm rounded-sm">
        
        <div className="space-y-8 text-base text-[var(--color-platinum-600)] leading-relaxed">
          <Section title="Our Commitment">
            At OM Diamonds, your privacy is of the utmost importance. We are committed to protecting the personal information you share with us through our website and during the acquisition of your luxury diamond.
          </Section>

          <Section title="Information Collection">
            We collect only the information necessary to provide you with the best service possible, including contact details and shipping information required for secure delivery.
          </Section>

          <Section title="Data Security">
            Your data is protected by industry-standard SSL encryption and stored in secure, encrypted databases. We never sell or share your personal data with third-party marketing firms.
          </Section>

          <Section title="Your Rights">
            You have the right to request access to the personal information we hold about you and to request it be corrected or deleted at any time.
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
