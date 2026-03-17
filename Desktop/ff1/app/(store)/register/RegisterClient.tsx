"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm]         = useState({ firstName: "", lastName: "", email: "", password: "" });

  function setField(k: keyof typeof form, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Supabase Auth not yet configured. Add your credentials to .env.local.");
  }

  return (
    <div className="min-h-screen bg-[var(--color-ivory)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-10">
          <Link href="/">
            <p className="font-serif text-3xl tracking-widest uppercase text-[var(--color-obsidian)]">OM Diamonds</p>
          </Link>
          <p className="text-sm text-[var(--color-platinum-600)] mt-4">Create your account to save diamonds and track orders.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[var(--color-platinum)] rounded-sm p-8 flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            {(["firstName", "lastName"] as const).map((key) => (
              <div key={key}>
                <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-2">
                  {key === "firstName" ? "First Name" : "Last Name"}
                </label>
                <input
                  type="text" required
                  value={form[key]}
                  onChange={(e) => setField(key, e.target.value)}
                  className="input-luxury"
                  placeholder={key === "firstName" ? "Jane" : "Doe"}
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-2">Email Address</label>
            <input type="email" required value={form.email} onChange={(e) => setField("email", e.target.value)}
              placeholder="you@example.com" className="input-luxury" />
          </div>

          <div>
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-2">Password</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"} required
                value={form.password} onChange={(e) => setField("password", e.target.value)}
                placeholder="At least 8 characters" className="input-luxury pr-12"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <p className="text-[0.6rem] text-[var(--color-platinum-600)] leading-relaxed">
            By creating an account you agree to our{" "}
            <a href="#" className="text-[var(--color-blush)] hover:underline">Terms of Service</a> and{" "}
            <a href="#" className="text-[var(--color-blush)] hover:underline">Privacy Policy</a>.
          </p>

          <button type="submit" className="btn-luxury btn-primary justify-center">Create Account</button>

          <p className="text-xs text-center text-[var(--color-platinum-600)]">
            Already have an account?{" "}
            <Link href="/login" className="text-[var(--color-blush)] hover:underline">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
