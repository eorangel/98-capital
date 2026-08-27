"use client";

import { getSession, getPortalUser } from "@/lib/portal/auth";
import { getDocumentsForUser } from "@/lib/portal/data";

export default function DocumentsPage() {
  const session = getSession();
  const user = session ? getPortalUser(session.userId) : null;
  if (!user) return null;

  const documents = getDocumentsForUser(user.id);

  function handleDownload(title: string) {
    alert(`Demo: "${title}" would download as PDF in production.`);
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="section-label">Documents</p>
        <h1 className="section-title mt-1">Reports & statements</h1>
        <p className="section-body mt-2 max-w-2xl">
          Secure access to quarterly reviews, tax summaries, legal agreements, and custodian statements.
        </p>
      </div>

      <div className="card-elevated overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[color-mix(in_srgb,white_15%,var(--brand-bg))]">
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                Document
              </th>
              <th className="hidden px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)] sm:table-cell">
                Category
              </th>
              <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                Date
              </th>
              <th className="hidden px-4 py-3 text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)] md:table-cell">
                Size
              </th>
              <th className="px-4 py-3 text-right text-xs font-bold uppercase tracking-wider text-[var(--navy-brand)]">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {documents.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-[color-mix(in_srgb,var(--navy-deep)_65%,white)]">
                  No documents available yet.
                </td>
              </tr>
            ) : (
              documents.map((doc) => (
                <tr key={doc.id} className="border-b border-[var(--border)] last:border-0">
                  <td className="px-4 py-3 font-semibold text-[var(--navy-brand)]">{doc.title}</td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    <span className="rounded-sm bg-[color-mix(in_srgb,var(--navy-brand)_12%,transparent)] px-2 py-0.5 text-xs font-semibold text-[var(--navy-brand)]">
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[color-mix(in_srgb,var(--navy-deep)_70%,white)]">{doc.date}</td>
                  <td className="hidden px-4 py-3 md:table-cell text-[color-mix(in_srgb,var(--navy-deep)_60%,white)]">
                    {doc.size}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDownload(doc.title)}
                      className="btn-outline rounded-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide"
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
