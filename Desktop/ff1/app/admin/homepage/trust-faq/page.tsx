"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminListEditor } from "@/components/admin/AdminListEditor";
import { ShieldCheck } from "lucide-react";

const TRUST_DEFAULTS = [
  { icon: "Award", title: "GIA & IGI Certified", description: "Every diamond includes a comprehensive grading report from the world's most prestigious gemological laboratories." },
  { icon: "Globe", title: "Insured Global Shipping", description: "All orders are shipped with full insurance via FedEx Priority Overnight, ensuring your purchase arrives safely." },
  { icon: "Headphones", title: "Expert Guidance", description: "Consult with a certified gemologist 7 days a week for professional advice on your diamond selection." },
  { icon: "Scale", title: "Transparent Pricing", description: "Direct, market-reflective pricing with no middleman markups. Experience true value with every selection." },
];

const FAQ_DEFAULTS = [
  { question: "Are your diamonds ethically sourced?", answer: "Absolutely. We are strictly committed to conflict-free sourcing. Every diamond we offer is guaranteed ethically sourced and complies with the Kimberley Process." },
  { question: "How does the 30-day return policy work?", answer: "We provide a 30-day, no-questions-asked return policy. If you are not completely satisfied, we offer complimentary, fully insured return shipping and a full refund." },
  { question: "Can I inspect the diamond before purchasing?", answer: "To ensure the best value, we provide ultra-high-definition 360-degree videos, lab certificates, and expert consultations to help you inspect every diamond detail remotely." },
];

interface TrustItem { id?: string; icon: string; title: string; description: string }
interface FaqItem { id?: string; question: string; answer: string }

export default function AdminTrustFaqPage() {
  const [trust, setTrust] = useState<TrustItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/trust").then(r => r.ok ? r.json() : null),
      fetch("/api/admin/faqs").then(r => r.ok ? r.json() : null),
    ]).then(([trustData, faqData]) => {
      setTrust(trustData?.length ? trustData : TRUST_DEFAULTS);
      setFaqs(faqData?.length ? faqData : FAQ_DEFAULTS);
    }).catch(() => {
      setTrust(TRUST_DEFAULTS);
      setFaqs(FAQ_DEFAULTS);
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const trustPayload = trust.map((t, i) => ({ ...t, sort_order: i + 1 }));
      const faqPayload = faqs.map((f, i) => ({ ...f, sort_order: i + 1 }));

      const [r1, r2] = await Promise.all([
        fetch("/api/admin/trust", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(trustPayload) }),
        fetch("/api/admin/faqs", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(faqPayload) }),
      ]);

      if (r1.ok && r2.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
      else alert("Save failed");
    } catch { alert("Save failed"); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading trust & FAQ data…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Trust & FAQs"
        description="Manage the certainty badges and the help accordion on your homepage."
        onSave={handleSave}
        onReset={() => { setTrust(TRUST_DEFAULTS); setFaqs(FAQ_DEFAULTS); }}
        saving={saving}
        saved={saved}
      />

      <div className="flex flex-col gap-10 mt-8">
        {/* ── Trust Badges ── */}
        <AdminListEditor
          label="Trust Pillars"
          description="Four main reasons why customers should choose you."
          items={trust}
          addButtonLabel="Add Pillar"
          onAdd={() => setTrust([...trust, { icon: "Award", title: "", description: "" }])}
          onRemove={(idx) => setTrust(trust.filter((_, i) => i !== idx))}
          onReorder={setTrust}
          renderItem={(item, idx) => (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[var(--color-ivory-100)] rounded-sm text-[var(--color-blush)] shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <input 
                  type="text" 
                  value={item.title} 
                  onChange={(e) => { 
                    const n = [...trust]; 
                    n[idx] = { ...n[idx], title: e.target.value }; 
                    setTrust(n); 
                  }} 
                  placeholder="Title"
                  className="input-luxury font-bold" 
                />
              </div>
              <textarea 
                value={item.description} 
                onChange={(e) => { 
                  const n = [...trust]; 
                  n[idx] = { ...n[idx], description: e.target.value }; 
                  setTrust(n); 
                }} 
                placeholder="Description"
                rows={2} 
                className="input-luxury text-xs" 
              />
            </div>
          )}
        />

        {/* ── FAQs ── */}
        <AdminListEditor
          label="Homepage FAQs"
          description="Detailed questions and answers that appear in the 'Have Questions?' section."
          items={faqs}
          addButtonLabel="Add Question"
          onAdd={() => setFaqs([...faqs, { question: "", answer: "" }])}
          onRemove={(idx) => setFaqs(faqs.filter((_, i) => i !== idx))}
          onReorder={setFaqs}
          renderItem={(faq, idx) => (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Question</label>
                <input type="text" value={faq.question} onChange={(e) => { const n = [...faqs]; n[idx] = { ...n[idx], question: e.target.value }; setFaqs(n); }} className="input-luxury font-serif text-lg" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Answer</label>
                <textarea value={faq.answer} onChange={(e) => { const n = [...faqs]; n[idx] = { ...n[idx], answer: e.target.value }; setFaqs(n); }} rows={3} className="input-luxury text-sm leading-relaxed" />
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
}
