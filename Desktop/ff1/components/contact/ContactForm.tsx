"use client";

export default function ContactForm() {
  return (
    <div className="lg:col-span-2 bg-white border border-[var(--color-platinum)] p-8 md:p-12 shadow-sm rounded-sm">
      <h2 className="font-serif text-3xl font-light text-[var(--color-obsidian)] mb-8">Send a Message</h2>
      <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2">
          <label className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian-600)]">Your Name</label>
          <input type="text" className="input-luxury" placeholder="e.g. Alexandra Smith" />
        </div>
        <div className="space-y-2">
          <label className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian-600)]">Email Address</label>
          <input type="email" className="input-luxury" placeholder="hello@example.com" />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian-600)]">Subject</label>
          <select className="input-luxury">
            <option>General Inquiry</option>
            <option>Custom Setting Inquiry</option>
            <option>Tracking an Order</option>
            <option>Diamond Education Question</option>
          </select>
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-[0.65rem] font-bold tracking-widest uppercase text-[var(--color-obsidian-600)]">Message</label>
          <textarea className="input-luxury min-h-[150px] resize-none" placeholder="Tell us how we can help..."></textarea>
        </div>
        <div className="md:col-span-2 pt-4">
          <button className="btn-luxury btn-primary w-full py-4 text-sm">Submit Inquiry</button>
        </div>
      </form>
    </div>
  );
}
