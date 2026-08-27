"use client";

import AuthGuard from "@/components/portal/AuthGuard";
import PortalShell from "@/components/portal/PortalShell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRole="admin">
      {(session) => (
        <PortalShell role="admin" userName={session.name}>
          {children}
        </PortalShell>
      )}
    </AuthGuard>
  );
}
