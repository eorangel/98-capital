"use client";

import Link from "next/link";
import StatCard from "@/components/portal/StatCard";
import AllocationChart from "@/components/portal/AllocationChart";
import { getSession, getPortalUser } from "@/lib/portal/auth";
import {
  formatPct,
  formatUsd,
  getAllocationForUser,
  getDocumentsForUser,
} from "@/lib/portal/data";

export default function ClientDashboardPage() {
  const session = getSession();
  const user = session ? getPortalUser(session.userId) : null;

  if (!user) return null;

  const allocation = getAllocationForUser(user.id);
  const documents = getDocumentsForUser(user.id).slice(0, 3);
  const ytdAccent = user.ytdReturnPct >= user.benchmarkPct ? "positive" : "negative";

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Overview</p>
        <h1 className="section-title mt-1">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="section-body mt-2 max-w-2xl">
          Your consolidated view as of August 25, 2026. Data shown is illustrative for demo purposes.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Net worth" value={formatUsd(user.netWorthUsd)} sub="Consolidated AUM" />
        <StatCard
          label="YTD return"
          value={formatPct(user.ytdReturnPct)}
          sub={`Benchmark ${formatPct(user.benchmarkPct)}`}
          accent={ytdAccent}
        />
        <StatCard label="Liquidity" value={formatUsd(user.liquidityUsd)} sub="Cash & equivalents" />
        <StatCard label="Advisor" value={user.advisor} sub="Primary relationship" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AllocationChart slices={allocation} />

        <div className="card-elevated p-5">
          <p className="section-label mb-4">Quarterly report</p>
          <h2 className="font-serif text-xl font-semibold text-[var(--navy-brand)]">
            Q2 2026 Performance Review
          </h2>
          <p className="section-body mt-2 text-sm">
            Your portfolio delivered {formatPct(user.ytdReturnPct)} year-to-date, supported by
            disciplined rebalancing and selective exposure to quality equities and private credit.
          </p>
          <div className="divider-gold my-4" />
          <Link
            href="/portal/documents"
            className="btn-outline inline-block rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wide"
          >
            View full report
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card-elevated p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <p className="section-label">Recent documents</p>
            <Link href="/portal/documents" className="text-xs font-bold uppercase text-[var(--gold-600)]">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-[var(--border)]">
            {documents.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between py-3 first:pt-0">
                <div>
                  <p className="text-sm font-semibold text-[var(--navy-brand)]">{doc.title}</p>
                  <p className="text-xs text-[color-mix(in_srgb,var(--navy-deep)_65%,white)]">
                    {doc.category} · {doc.date}
                  </p>
                </div>
                <span className="text-xs text-[color-mix(in_srgb,var(--navy-deep)_55%,white)]">
                  {doc.size}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-elevated card-gold-accent p-5">
          <p className="section-label mb-3">Your advisor</p>
          <p className="font-serif text-xl font-semibold text-[var(--navy-brand)]">{user.advisor}</p>
          <p className="section-body mt-2 text-sm">98&apos; Capital · Relationship Manager</p>
          <div className="divider-gold my-4" />
          <a
            href="mailto:contact@98-capital.com"
            className="btn-primary inline-block rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wide"
          >
            Contact advisor
          </a>
          <p className="mt-3 text-xs text-[color-mix(in_srgb,var(--navy-deep)_60%,white)]">
            Next review: September 2026
          </p>
        </div>
      </div>
    </div>
  );
}
