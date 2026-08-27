"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/portal/auth";
import type { UserRole } from "@/lib/portal/types";

type AuthGuardProps = {
  allowedRole: UserRole;
  children: React.ReactNode;
};

export default function AuthGuard({ allowedRole, children }: AuthGuardProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<ReturnType<typeof getSession>>(null);

  useEffect(() => {
    const s = getSession();
    if (!s) {
      router.replace("/login");
      return;
    }
    if (s.role !== allowedRole) {
      router.replace(s.role === "admin" ? "/admin" : "/portal");
      return;
    }
    setSession(s);
    setReady(true);
  }, [allowedRole, router]);

  if (!ready || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--brand-bg)]">
        <p className="section-label animate-pulse">Loading portal…</p>
      </div>
    );
  }

  return <>{children(session)}</>;
}
