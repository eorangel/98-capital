"use client";

import AuthGuard from "@/components/portal/AuthGuard";
import PortalShell from "@/components/portal/PortalShell";

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRole="client">
      {(session) => (
        <PortalShell role="client" userName={session.name}>
          {children}
        </PortalShell>
      )}
    </AuthGuard>
  );
}
