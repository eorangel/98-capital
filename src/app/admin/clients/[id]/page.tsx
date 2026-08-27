"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import AllocationChart from "@/components/portal/AllocationChart";
import StatCard from "@/components/portal/StatCard";
import { getAllUsers, updateUserActive } from "@/lib/portal/auth";
import {
  formatPct,
  formatUsd,
  getAllocationForUser,
  getDocumentsForUser,
  getHoldingsForUser,
} from "@/lib/portal/data";
import type { PortalUser } from "@/lib/portal/types";

export default function AdminClientDetailPage() {
  const params = useParams();
  const clientId = params.id as string;
  const [client, setClient] = useState<PortalUser | null>(null);

  useEffect(() => {
    const found = getAllUsers().find((u) => u.id === clientId && u.role === "client");
    setClient(found ?? null);
  }, [clientId]);

  if (!client) {
    return (
      <div className="space-y-4">
        <p className="section-body">Client not found.</p>
        <Link href="/admin" className="hero-link font-semibold">
          ← Back to clients
        </Link>
      </div>
    );
  }

  const allocation = getAllocationForUser(client.id);
  const documents = getDocumentsForUser(client.id);
  const holdings = getHoldingsForUser(client.id);

  function toggleActive() {
    updateUserActive(client!.id, !client!.active);
    setClient(getAllUsers().find((u) => u.id === clientId) ?? null);
  }

  return (
    <div className="space-y-8">
      <div>
        <Link href="/admin" className="hero-link text-xs font-bold uppercase">
          ← All clients
        </Link>
        <h1 className="section-title mt-3">{client.name}</h1>
        <p className="section-body mt-1">{client.company ?? client.email}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={toggleActive}
          className="btn-outline rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-wide"
        >
          {client.active ? "Deactivate portal access" : "Activate portal access"}
        </button>
        <span
          className={`inline-flex items-center rounded-sm px-3 py-2 text-xs font-bold uppercase ${
            client.active ? "bg-emerald-100 text-emerald-800" : "bg-gray-200 text-gray-600"
          }`}
        >
          {client.active ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Net worth" value={formatUsd(client.netWorthUsd)} />
        <StatCard label="YTD return" value={formatPct(client.ytdReturnPct)} accent="positive" />
        <StatCard label="Advisor" value={client.advisor} />
        <StatCard label="Client since" value={client.joinedAt} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AllocationChart slices={allocation} />

        <div className="card-elevated p-5">
          <p className="section-label mb-4">Contact</p>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs font-bold uppercase text-[var(--navy-brand)]">Email</dt>
              <dd>{client.email}</dd>
            </div>
            {client.phone && (
              <div>
                <dt className="text-xs font-bold uppercase text-[var(--navy-brand)]">Phone</dt>
                <dd>{client.phone}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      <div className="card-elevated overflow-hidden">
        <p className="section-label border-b border-[var(--border)] px-4 py-3">Holdings</p>
        <table className="w-full text-left text-sm">
          <tbody>
            {holdings.map((h) => (
              <tr key={h.id} className="border-b border-[var(--border)] last:border-0">
                <td className="px-4 py-3 font-semibold text-[var(--navy-brand)]">{h.name}</td>
                <td className="px-4 py-3 text-right">{formatUsd(h.valueUsd)}</td>
                <td className="px-4 py-3 text-right">{formatPct(h.ytdPct)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card-elevated overflow-hidden">
        <p className="section-label border-b border-[var(--border)] px-4 py-3">Documents on file</p>
        <ul className="divide-y divide-[var(--border)]">
          {documents.map((doc) => (
            <li key={doc.id} className="flex justify-between px-4 py-3 text-sm">
              <span className="font-semibold text-[var(--navy-brand)]">{doc.title}</span>
              <span className="text-[color-mix(in_srgb,var(--navy-deep)_60%,white)]">{doc.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
