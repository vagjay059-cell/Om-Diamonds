import { Shield, Truck, RotateCcw, Phone } from "lucide-react";

export default function TrustStrip() {
  const trustItems = [
    { icon: Shield, text: "GIA / IGI Certified Diamonds" },
    { icon: Truck, text: "Insured Worldwide Shipping" },
    { icon: RotateCcw, text: "30 Day Returns" },
    { icon: Phone, text: "Expert Diamond Consultation" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 py-6 border-y border-[var(--color-platinum)] mt-6">
      {trustItems.map(({ icon: Icon, text }, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[var(--color-ivory-100)] flex items-center justify-center flex-shrink-0">
            <Icon size={14} className="text-[var(--color-blush)]" />
          </div>
          <p className="text-xs font-semibold text-[var(--color-obsidian)] leading-tight">{text}</p>
        </div>
      ))}
    </div>
  );
}
