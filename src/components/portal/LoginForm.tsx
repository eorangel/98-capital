"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";
import { login, redirectPathForRole } from "@/lib/portal/auth";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const session = login(email, password);
    if (!session) {
      setError("Invalid credentials or inactive account.");
      setLoading(false);
      return;
    }

    router.push(redirectPathForRole(session.role));
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[var(--brand-bg)] px-6 py-16">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-[0.03]" />

      <div className="relative w-full max-w-md frame-corners p-8 md:p-10">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-block transition hover:opacity-90">
            <Logo variant="footer" />
          </Link>
          <p className="section-label mt-6">Secure client portal</p>
          <h1 className="section-title mt-2 text-2xl">Sign in</h1>
          <p className="section-body mt-2 text-sm">
            Access your portfolio, documents, and advisor updates.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              className="field-input"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="password" className="field-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className="field-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p className="rounded-sm border border-red-300/60 bg-red-50/80 px-3 py-2 text-sm text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full rounded-sm px-5 py-3 text-sm font-bold uppercase tracking-wide disabled:opacity-60"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div className="mt-8 rounded-sm border border-[var(--border)] bg-[color-mix(in_srgb,white_20%,var(--brand-bg))] p-4">
          <p className="section-label mb-2">Demo access</p>
          <p className="text-xs leading-relaxed text-[color-mix(in_srgb,var(--navy-deep)_75%,white)]">
            <strong>Client:</strong> cliente@demo.com / demo123
            <br />
            <strong>Admin:</strong> admin@98capital.com / admin123
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-[color-mix(in_srgb,var(--navy-deep)_60%,white)]">
          <Link href="/" className="hero-link font-semibold">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
