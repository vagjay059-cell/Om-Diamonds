"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";
import type { Diamond } from "@/types/diamond";

interface ReserveDiamondModalProps {
  isOpen: boolean;
  onClose: () => void;
  diamond: Diamond;
}

export default function ReserveDiamondModal({ isOpen, onClose, diamond }: ReserveDiamondModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ diamond_id: diamond.id, ...formData }),
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        alert("Failed to submit request. Please try again.");
      }
    } catch (error) {
      console.error(error);
      alert("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="relative w-full max-w-lg bg-[var(--color-ivory)] shadow-2xl rounded-sm overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[var(--color-platinum)] bg-white">
            <div>
              <h3 className="font-serif text-2xl text-[var(--color-obsidian)]">Reserve Diamond</h3>
              <p className="text-xs text-[var(--color-platinum-600)] mt-1 tracking-widest uppercase">
                {diamond.sku} • {diamond.carat}ct {diamond.shape}
              </p>
            </div>
            <button onClick={onClose} className="p-2 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)] transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            {success ? (
              <div className="py-12 text-center flex flex-col items-center">
                <CheckCircle size={48} className="text-green-600 mb-4" />
                <h4 className="font-serif text-2xl text-[var(--color-obsidian)] mb-2">Reservation Received</h4>
                <p className="text-[var(--color-platinum-600)] mb-6">
                  Thank you, {formData.name}. Our diamond experts will contact you shortly to confirm your reservation.
                </p>
                <button onClick={onClose} className="btn-luxury btn-primary w-full justify-center">
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Step Indicators */}
                <div className="flex items-center gap-2 mb-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full ${step >= i ? "bg-[var(--color-blush)]" : "bg-[var(--color-platinum)]"}`} />
                  ))}
                </div>

                {/* Step 1: Contact Details */}
                {step === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4">
                    <h4 className="font-serif text-xl text-[var(--color-obsidian)]">Your Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2">
                        <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Full Name</label>
                        <input required name="name" value={formData.name} onChange={handleChange} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)]" placeholder="John Doe" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Email</label>
                        <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)]" placeholder="john@example.com" />
                      </div>
                      <div className="col-span-1">
                        <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Phone</label>
                        <input required name="phone" value={formData.phone} onChange={handleChange} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)]" placeholder="+1..." />
                      </div>
                      <div className="col-span-1">
                        <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Country</label>
                        <input required name="country" value={formData.country} onChange={handleChange} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)]" placeholder="United States" />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Intent */}
                {step === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4">
                    <h4 className="font-serif text-xl text-[var(--color-obsidian)]">Purchase Intent</h4>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Budget Range</label>
                      <select required name="budget" value={formData.budget} onChange={handleChange} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)]">
                        <option value="">Select Budget</option>
                        <option value="Under $5,000">Under $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000 - $20,000">$10,000 - $20,000</option>
                        <option value="$20,000+">$20,000+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Timeline</label>
                      <select required name="timeline" value={formData.timeline} onChange={handleChange} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)]">
                        <option value="">Select Timeline</option>
                        <option value="ASAP (within 2 weeks)">ASAP (within 2 weeks)</option>
                        <option value="1 Month">1 Month</option>
                        <option value="3 Months+">3 Months+</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Message */}
                {step === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4">
                    <h4 className="font-serif text-xl text-[var(--color-obsidian)]">Additional Notes (Optional)</h4>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-[var(--color-platinum-600)] mb-1">Message</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4} className="w-full border border-[var(--color-platinum)] bg-white p-3 text-sm focus:outline-none focus:border-[var(--color-blush)] resize-none" placeholder="Any specific requirements or questions..." />
                    </div>
                  </motion.div>
                )}

                {/* Footer Actions */}
                <div className="flex gap-3 pt-4 border-t border-[var(--color-platinum)]">
                  {step > 1 && (
                    <button type="button" onClick={prevStep} className="btn-luxury btn-outline flex-1 justify-center">
                      Back
                    </button>
                  )}
                  <button type="submit" disabled={loading} className="btn-luxury btn-primary flex-1 justify-center">
                    {loading ? "Processing..." : step === 3 ? "Complete Reservation" : "Continue"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
