"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Supabase Auth not yet configured. Add your credentials to .env.local.");
  }

  return (
    <div className="min-h-screen bg-[var(--color-ivory)] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-10">
          <p className="font-serif text-3xl tracking-widest uppercase text-[var(--color-obsidian)]">OM Diamonds</p>
          <p className="text-sm text-[var(--color-platinum-600)] mt-4">Welcome back. Sign in to your account.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[var(--color-platinum)] rounded-sm p-8 flex flex-col gap-5">
          <div>
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-2">
              Email Address
            </label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com" className="input-luxury" />
          </div>

          <div>
            <label className="block text-[0.65rem] font-semibold tracking-widest uppercase text-[var(--color-obsidian)] mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                required value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" className="input-luxury pr-12"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-platinum-600)] hover:text-[var(--color-obsidian)]"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <Link href="/forgot-password" className="text-[0.65rem] tracking-widest uppercase text-[var(--color-blush)] hover:underline self-end">
            Forgot password?
          </Link>

          <button type="submit" className="btn-luxury btn-primary justify-center">Sign In</button>

          <p className="text-xs text-center text-[var(--color-platinum-600)]">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-[var(--color-blush)] hover:underline">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
