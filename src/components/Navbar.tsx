"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

const links = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--brand-bg)_88%,white)] shadow-[0_4px_24px_-8px_rgba(0,45,92,0.2)] backdrop-blur-xl"
          : "bg-[color-mix(in_srgb,var(--brand-bg)_70%,transparent)] backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5 lg:px-8">
        <a href="#" className="transition hover:opacity-90">
          <Logo variant="nav" priority />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[12px] font-semibold tracking-[0.08em] text-[var(--navy-brand)] transition hover:text-[var(--gold-600)] uppercase"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/login"
            className="text-[12px] font-semibold tracking-[0.08em] text-[var(--navy-brand)] transition hover:text-[var(--gold-600)] uppercase"
          >
            Client Portal
          </a>
          <a href="#contact" className="btn-primary rounded-sm px-5 py-2.5 text-[12px] font-bold tracking-wide uppercase">
            Schedule a call
          </a>
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          className="flex flex-col gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 bg-[var(--navy-brand)] transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-[var(--navy-brand)] transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-[var(--navy-brand)] transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--border)] bg-[color-mix(in_srgb,var(--brand-bg)_95%,white)] px-6 py-6 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-semibold text-[var(--navy-brand)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/login"
              className="text-base font-semibold text-[var(--navy-brand)]"
              onClick={() => setOpen(false)}
            >
              Client Portal
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
