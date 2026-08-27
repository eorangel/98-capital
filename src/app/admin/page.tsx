"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StatCard from "@/components/portal/StatCard";
import { getAllUsers, updateUserActive } from "@/lib/portal/auth";
import { formatUsd } from "@/lib/portal/data";
import type { PortalUser } from "@/lib/portal/types";

export default function AdminDashboardPage() {
  const [clients, setClients] = useState<PortalUser[]>([]);

  useEffect(() => {
    setClients(getAllUsers().filter((u) => u.role === "client"));
  }, []);

  const totalAum = clients.reduce((sum, c) => sum + c.netWorthUsd, 0);
  const activeCount = clients.filter((c) => c.active).length;

  function toggleActive(id: string, current: boolean) {
    updateUserActive(id, !current);
    setClients(getAllUsers().filter((u) => u.role === "client"));
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Administration</p>
        <h1 className="section-title mt-1">Client management</h1>
        <p className="section-body mt-2 max-w-2xl">
          Review client accounts, AUM, and portal access. Demo data for presentation purposes.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total clients" value={String(clients.length)} sub="Registered accounts" />
        <StatCard label="Active" value={String(activeCount)} sub="Portal access enabled" />
        <StatCard label="Total AUM" value={formatUsd(totalAum)} sub="Consolidated demo" />
      </div>

      <div className="card-elevated overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[color-mix(in_srgb,white_15%,var(--brand-bg))]">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                Client
              </th>
              <th className="hidden px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)] md:table-cell">
                Advisor
              </th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                AUM
              </th>
              <th className="hidden px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)] sm:table-cell">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client) => (
              <tr key={client.id} className="border-b border-[var(--border)] last:border-0">
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/clients/${client.id}`}
                    className="font-semibold text-[var(--navy-brand)] transition hover:text-[var(--gold-600)]"
                  >
                    {client.name}
                  </Link>
                  <p className="text-xs text-[color-mix(in_srgb,var(--navy-deep)_65%,white)]">{client.email}</p>
                </td>
                <td className="hidden px-4 py-3 md:table-cell text-[color-mix(in_srgb,var(--navy-deep)_70%,white)]">
                  {client.advisor}
                </td>
                <td className="px-4 py-3 text-right font-medium">{formatUsd(client.netWorthUsd)}</td>
                <td className="hidden px-4 py-3 sm:table-cell">
                  <span
                    className={`rounded-sm px-2 py-0.5 text-xs font-bold uppercase ${
                      client.active
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {client.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/admin/clients/${client.id}`}
                      className="btn-outline rounded-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide"
                    >
                      View
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleActive(client.id, client.active)}
                      className="text-[11px] font-bold uppercase tracking-wide text-[var(--navy-brand)] transition hover:text-[var(--gold-600)]"
                    >
                      {client.active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
