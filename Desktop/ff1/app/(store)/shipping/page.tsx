import { withMinDelay } from "@/lib/fetchCms";

export default async function ShippingPage() {
  await withMinDelay(Promise.resolve(), 2500);
  return (
    <div className="min-h-screen bg-[var(--color-ivory)] pb-24">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Customer Support</p>
          <h1>Shipping & Delivery</h1>
          <p className="hero-description mx-auto">Insured global shipping for your peace of mind.</p>
        </div>
      </div>

      <div className="container-luxury max-w-4xl bg-white border border-[var(--color-platinum)] p-12 shadow-sm rounded-sm">
        
        <div className="space-y-8 text-base text-[var(--color-platinum-600)] leading-relaxed">
          <Section title="Insured Global Shipping">
            Every order from OM Diamonds is shipped fully insured via FedEx Priority Overnight or equivalent premium carriers at no additional cost to you. We take full responsibility for your shipment until it is signed for at your delivery address.
          </Section>

          <Section title="Discreet Packaging">
            All orders are shipped in discreet, unmarked packaging to maintain security and the element of surprise for special gifts. The exterior of the box provides no indication of the value or the contents inside.
          </Section>

          <Section title="Delivery Signatures">
            For your security, a signature is required for all OM Diamonds deliveries. We recommend shipping to an address where someone will be available to sign for the package.
          </Section>

          <Section title="International Customs">
            For international orders, please note that custom duties and taxes may be applied by the destination country. These fees are the responsibility of the recipient.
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
