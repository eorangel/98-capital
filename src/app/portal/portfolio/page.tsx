"use client";

import { getSession, getPortalUser } from "@/lib/portal/auth";
import { formatPct, formatUsd, getAllocationForUser, getHoldingsForUser } from "@/lib/portal/data";
import AllocationChart from "@/components/portal/AllocationChart";

export default function PortfolioPage() {
  const session = getSession();
  const user = session ? getPortalUser(session.userId) : null;
  if (!user) return null;

  const holdings = getHoldingsForUser(user.id);
  const allocation = getAllocationForUser(user.id);

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Portfolio</p>
        <h1 className="section-title mt-1">Holdings & performance</h1>
        <p className="section-body mt-2 max-w-2xl">
          Consolidated positions across custodians and strategies managed by 98&apos; Capital.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="card-elevated overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[color-mix(in_srgb,white_15%,var(--brand-bg))]">
                  <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                    Holding
                  </th>
                  <th className="hidden px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)] sm:table-cell">
                    Class
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                    Value
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                    Weight
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                    YTD
                  </th>
                </tr>
              </thead>
              <tbody>
                {holdings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-sm text-[color-mix(in_srgb,var(--navy-deep)_65%,white)]">
                      No holdings on file. Contact your advisor for details.
                    </td>
                  </tr>
                ) : (
                  holdings.map((h) => (
                    <tr key={h.id} className="border-b border-[var(--border)] last:border-0">
                      <td className="px-4 py-3 font-semibold text-[var(--navy-brand)]">{h.name}</td>
                      <td className="hidden px-4 py-3 text-[color-mix(in_srgb,var(--navy-deep)_70%,white)] sm:table-cell">
                        {h.assetClass}
                      </td>
                      <td className="px-4 py-3 text-right font-medium">{formatUsd(h.valueUsd)}</td>
                      <td className="px-4 py-3 text-right">{h.weightPct}%</td>
                      <td
                        className={`px-4 py-3 text-right font-semibold ${
                          h.ytdPct >= 0 ? "text-emerald-700" : "text-red-700"
                        }`}
                      >
                        {formatPct(h.ytdPct)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <AllocationChart slices={allocation} />
      </div>
    </div>
  );
}
