"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { logout } from "@/lib/portal/auth";
import type { UserRole } from "@/lib/portal/types";

type NavItem = { href: string; label: string };

const clientNav: NavItem[] = [
  { href: "/portal", label: "Dashboard" },
  { href: "/portal/portfolio", label: "Portfolio" },
  { href: "/portal/documents", label: "Documents" },
  { href: "/portal/profile", label: "Profile" },
];

const adminNav: NavItem[] = [
  { href: "/admin", label: "Clients" },
];

type PortalShellProps = {
  role: UserRole;
  userName: string;
  children: React.ReactNode;
};

export default function PortalShell({ role, userName, children }: PortalShellProps) {
  const pathname = usePathname();
  const nav = role === "admin" ? adminNav : clientNav;

  function handleLogout() {
    logout();
    window.location.href = "/login";
  }

  return (
    <div className="relative min-h-screen bg-[var(--brand-bg)]">
      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />
      <div className="pointer-events-none absolute inset-0 noise-overlay opacity-[0.03]" />

      <header className="sticky top-0 z-40 border-b border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--brand-bg)_92%,white)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 lg:px-8">
          <Link href={role === "admin" ? "/admin" : "/portal"} className="transition hover:opacity-90">
            <Logo variant="nav" />
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden text-xs font-semibold text-[var(--navy-brand)] sm:inline">
              {userName}
            </span>
            <Link href="/" className="btn-outline rounded-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide">
              Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="text-[11px] font-bold uppercase tracking-wide text-[var(--navy-brand)] transition hover:text-[var(--gold-600)]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="relative mx-auto flex max-w-6xl gap-8 px-6 py-8 lg:px-8">
        <aside className="hidden w-48 shrink-0 md:block">
          <p className="section-label mb-4">
            {role === "admin" ? "Administration" : "Client Portal"}
          </p>
          <nav className="flex flex-col gap-1">
            {nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/portal" && item.href !== "/admin" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-sm px-3 py-2 text-sm font-semibold transition ${
                    active
                      ? "bg-[var(--navy-brand)] text-white"
                      : "text-[var(--navy-brand)] hover:bg-[color-mix(in_srgb,white_25%,var(--brand-bg))]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 flex-1 pb-16 md:pb-0">{children}</main>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-[var(--border-strong)] bg-[color-mix(in_srgb,var(--brand-bg)_95%,white)] backdrop-blur-xl md:hidden">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 py-3 text-center text-[10px] font-bold uppercase tracking-wide ${
                active ? "text-[var(--navy-brand)]" : "text-[color-mix(in_srgb,var(--navy-deep)_55%,white)]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
