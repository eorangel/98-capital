"use client";

import { getSession, getPortalUser } from "@/lib/portal/auth";
import { formatPct, formatUsd } from "@/lib/portal/data";

export default function ProfilePage() {
  const session = getSession();
  const user = session ? getPortalUser(session.userId) : null;
  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Profile</p>
        <h1 className="section-title mt-1">Account details</h1>
        <p className="section-body mt-2 max-w-2xl">
          Your relationship profile and contact preferences with 98&apos; Capital.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-elevated p-6">
          <p className="section-label mb-4">Personal information</p>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Full name</dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--navy-deep)]">{user.name}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Email</dt>
              <dd className="mt-1 text-sm text-[var(--navy-deep)]">{user.email}</dd>
            </div>
            {user.company && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Company</dt>
                <dd className="mt-1 text-sm text-[var(--navy-deep)]">{user.company}</dd>
              </div>
            )}
            {user.phone && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Phone</dt>
                <dd className="mt-1 text-sm text-[var(--navy-deep)]">{user.phone}</dd>
              </div>
            )}
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Client since</dt>
              <dd className="mt-1 text-sm text-[var(--navy-deep)]">{user.joinedAt}</dd>
            </div>
          </dl>
        </div>

        <div className="card-elevated card-gold-accent p-6">
          <p className="section-label mb-4">Relationship summary</p>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Primary advisor</dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-[var(--navy-brand)]">{user.advisor}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">Net worth (AUM)</dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--navy-deep)]">{formatUsd(user.netWorthUsd)}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">YTD performance</dt>
              <dd className="mt-1 text-sm font-semibold text-emerald-700">{formatPct(user.ytdReturnPct)}</dd>
            </div>
          </dl>
          <div className="divider-gold my-6" />
          <a
            href="mailto:contact@98-capital.com?subject=Profile%20update%20request"
            className="btn-primary inline-block rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wide"
          >
            Request profile update
          </a>
        </div>
      </div>
    </div>
  );
}
