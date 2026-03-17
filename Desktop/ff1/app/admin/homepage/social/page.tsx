"use client";
import { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Instagram, Mail, ImageIcon } from "lucide-react";

const DEFAULT_SOCIAL = {
  instagram: {
    handle: "om_diamonds",
    followers: "12.4K",
    posts: "864",
    images: [
      "/images/social/insta_1.png",
      "/images/social/insta_2.png",
      "/images/social/insta_3.png",
      "/images/social/insta_4.png",
      "/images/social/insta_5.png",
      "/images/social/insta_6.png",
    ],
  },
  newsletter: {
    title: "Join the World of OM Diamonds",
    subtitle: "Subscribe to receive exclusive updates on our latest collections, expert diamond insights, and private events.",
    successMessage: "You're on the list. Thank you for joining our community.",
  },
};

interface SocialState {
  instagram: { handle: string; followers: string; posts: string; images: string[] };
  newsletter: { title: string; subtitle: string; successMessage: string };
}

export default function AdminSocialPage() {
  const [social, setSocial] = useState<SocialState>(DEFAULT_SOCIAL);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/social")
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (data?.instagram) setSocial(data);
      })
      .catch(() => {/* use defaults */})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Convert to the format expected by the social_settings table
      const payload = {
        id: "singleton",
        instagramImages: social.instagram.images.map((src, i) => ({
          id: i + 1,
          src,
          alt: `Instagram image ${i + 1}`,
        })),
        instagram: social.instagram,
        newsletter: social.newsletter,
      };
      const res = await fetch("/api/admin/social", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000); }
      else alert("Save failed");
    } catch { alert("Save failed"); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="p-8 text-sm text-[var(--color-platinum-600)]">Loading social data…</div>;

  return (
    <div className="p-8 max-w-5xl">
      <AdminPageHeader 
        title="Social & Newsletter"
        description="Configure your Instagram feed display and email marketing capture."
        onSave={handleSave}
        onReset={() => setSocial(DEFAULT_SOCIAL)}
        saving={saving}
        saved={saved}
      />

      <div className="flex flex-col gap-10 mt-8">
        {/* ── Instagram ── */}
        <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
          <div className="flex items-start justify-between mb-8">
            <div className="flex gap-4">
              <div className="p-3 bg-gradient-to-tr from-amber-400 to-fuchsia-600 text-white rounded-sm">
                <Instagram size={24} />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)]">Instagram Feed</h3>
                <p className="text-xs text-[var(--color-platinum-600)] mt-1">Configure your handle and stats shown in the social section.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Handle</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                <input type="text" value={social.instagram.handle} onChange={(e) => setSocial({...social, instagram: {...social.instagram, handle: e.target.value}})} className="input-luxury pl-8" />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Follower Count</label>
              <input type="text" value={social.instagram.followers} onChange={(e) => setSocial({...social, instagram: {...social.instagram, followers: e.target.value}})} className="input-luxury" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Post Count</label>
              <input type="text" value={social.instagram.posts} onChange={(e) => setSocial({...social, instagram: {...social.instagram, posts: e.target.value}})} className="input-luxury" />
            </div>
          </div>

          <h4 className="text-[10px] font-bold tracking-widest uppercase text-[var(--color-obsidian)] mb-4">Feed Preview Images</h4>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {social.instagram.images.map((img, idx) => (
              <div key={idx} className="aspect-square bg-[var(--color-ivory-100)] border border-[var(--color-platinum)] rounded-sm relative group overflow-hidden">
                <img src={img} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-1.5 bg-white rounded-sm">
                      <ImageIcon size={12} className="text-[var(--color-obsidian)]" />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Newsletter ── */}
        <div className="bg-white border border-[var(--color-platinum)] rounded-sm p-6">
           <div className="flex gap-4 mb-8">
              <div className="p-3 bg-[var(--color-obsidian)] text-white rounded-sm">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-[var(--color-obsidian)]">Newsletter Subscription</h3>
                <p className="text-xs text-[var(--color-platinum-600)] mt-1">Customize the copy for your email capture form.</p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Title</label>
                  <input type="text" value={social.newsletter.title} onChange={(e) => setSocial({...social, newsletter: {...social.newsletter, title: e.target.value}})} className="input-luxury font-serif text-xl" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Sub-title</label>
                  <textarea value={social.newsletter.subtitle} onChange={(e) => setSocial({...social, newsletter: {...social.newsletter, subtitle: e.target.value}})} className="input-luxury text-sm resize-none" rows={2} />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] tracking-widest uppercase text-[var(--color-platinum-600)]">Success Message</label>
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-sm">
                    <input type="text" value={social.newsletter.successMessage} onChange={(e) => setSocial({...social, newsletter: {...social.newsletter, successMessage: e.target.value}})} className="bg-transparent border-none text-emerald-800 text-sm outline-none w-full" />
                  </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
