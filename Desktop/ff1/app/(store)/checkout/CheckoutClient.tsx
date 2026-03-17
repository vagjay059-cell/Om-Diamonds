"use client";
import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store/store";
import { formatPrice } from "@/lib/utils";
import { Shield, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { items } = useCartStore();
  const total = items.reduce((s, i) => s + i.diamond.price, 0);

  const [step, setStep] = useState<"shipping" | "payment" | "review">("shipping");
  const [form, setForm] = useState({
    firstName: "", lastName: "", address: "", city: "",
    state: "", zip: "", country: "US", email: "", phone: "",
  });

  function setField(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--color-ivory)] flex flex-col items-center justify-center gap-4 py-24">
        <h1 className="font-serif text-3xl font-light">Your cart is empty</h1>
        <Link href="/diamonds" className="btn-luxury btn-primary">Browse Diamonds</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-ivory)]">
      <div className="page-hero mb-12">
        <div className="container-luxury">
          <p className="section-eyebrow">Secure Transaction</p>
          <h1>Checkout</h1>
          <p className="hero-description mx-auto">Complete your purchase with insured global shipping and total security.</p>
        </div>
      </div>

      <div className="container-luxury pb-24 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left */}
        <div className="lg:col-span-2">
          {/* Steps */}
          <div className="flex items-center gap-0 mb-10">
            {(["shipping","payment","review"] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-0">
                <div className={`flex items-center gap-2 px-4 py-2 border-b-2 ${step === s ? "border-[var(--color-blush)]" : "border-[var(--color-platinum)]"}`}>
                  <span className={`w-5 h-5 rounded-full text-[0.6rem] flex items-center justify-center font-bold ${step === s ? "bg-[var(--color-blush)] text-white" : "bg-[var(--color-platinum)] text-[var(--color-platinum-600)]"}`}>{i + 1}</span>
                  <span className={`text-[0.65rem] font-semibold tracking-widest uppercase ${step === s ? "text-[var(--color-obsidian)]" : "text-[var(--color-platinum-600)]"}`}>{s}</span>
                </div>
                {i < 2 && <div className="w-px h-6 bg-[var(--color-platinum)] mx-1" />}
              </div>
            ))}
          </div>

          {step === "shipping" && (
            <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
              <h2 className="font-serif text-xl font-light mb-6">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                {[["firstName","First Name"],["lastName","Last Name"],["email","Email","col-span-2"],["phone","Phone","col-span-2"],["address","Street Address","col-span-2"],["city","City"],["state","State / Province"],["zip","ZIP / Postal Code"],["country","Country"]].map(([key, label, cls]) => (
                  <div key={key} className={cls ?? ""}>
                    <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-1.5">{label}</label>
                    <input value={form[key as keyof typeof form]} onChange={(e) => setField(key, e.target.value)} className="input-luxury" />
                  </div>
                ))}
              </div>
              <button onClick={() => setStep("payment")} className="btn-luxury btn-primary mt-6">
                Continue to Payment →
              </button>
            </div>
          )}

          {step === "payment" && (
            <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
              <h2 className="font-serif text-xl font-light mb-2">Payment</h2>
              <p className="text-xs text-[var(--color-platinum-600)] mb-6 flex items-center gap-1.5">
                <Lock size={12} /> Your payment details are encrypted and secure.
              </p>
              <div className="border border-[var(--color-platinum)] rounded-sm p-4 bg-[var(--color-ivory-50)] text-sm text-[var(--color-platinum-600)] text-center">
                <Shield size={20} className="mx-auto mb-2 text-[var(--color-blush)]" />
                Stripe payment form will appear here once you connect your Stripe account.<br />
                <span className="text-xs">Add NEXT_PUBLIC_STRIPE_PK to .env.local</span>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep("shipping")} className="btn-luxury btn-outline">← Back</button>
                <button onClick={() => setStep("review")} className="btn-luxury btn-primary">Review Order →</button>
              </div>
            </div>
          )}

          {step === "review" && (
            <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
              <h2 className="font-serif text-xl font-light mb-6">Review & Confirm</h2>
              {items.map(({ diamond }) => (
                <div key={diamond.id} className="flex justify-between py-3 border-b border-[var(--color-platinum)] text-sm">
                  <span>{diamond.carat.toFixed(2)}ct {diamond.shape} {diamond.color}/{diamond.clarity}</span>
                  <span className="font-semibold price-tag">{formatPrice(diamond.price)}</span>
                </div>
              ))}
              <div className="flex justify-between pt-4 text-lg">
                <span className="font-serif font-light">Total</span>
                <span className="price-tag text-2xl">{formatPrice(total)}</span>
              </div>
              <button className="btn-luxury btn-gold w-full justify-center mt-6 flex items-center gap-2">
                <Shield size={15} /> Place Order — {formatPrice(total)}
              </button>
              <p className="text-[0.6rem] text-center text-[var(--color-platinum-600)] mt-3">
                By placing your order you agree to our Terms of Service and Return Policy.
              </p>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div>
          <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-5 sticky top-24">
            <h3 className="font-serif text-lg font-light mb-4">Order Summary</h3>
            {items.map(({ diamond }) => (
              <div key={diamond.id} className="flex justify-between text-xs mb-2 text-[var(--color-obsidian-600)]">
                <span>{diamond.carat.toFixed(2)}ct {diamond.shape}</span>
                <span className="font-medium">{formatPrice(diamond.price)}</span>
              </div>
            ))}
            <div className="border-t border-[var(--color-platinum)] pt-3 mt-3 flex justify-between">
              <span className="text-sm font-semibold">Total</span>
              <span className="price-tag text-xl">{formatPrice(total)}</span>
            </div>
            <div className="mt-4 flex flex-col gap-1.5 text-[0.65rem] text-[var(--color-platinum-600)]">
              <span>✓ Free insured shipping via FedEx</span>
              <span>✓ 30-day free returns</span>
              <span>✓ Lifetime warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
