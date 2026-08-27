import type { AllocationSlice, Holding, PortalDocument, PortalUser } from "./types";

export const DEMO_USERS: PortalUser[] = [
  {
    id: "client-1",
    email: "cliente@demo.com",
    password: "demo123",
    role: "client",
    name: "Carlos Mendoza",
    company: "Grupo Mendoza Industrial",
    advisor: "David Cano",
    phone: "+52 81 0000 0001",
    active: true,
    joinedAt: "2024-03-15",
    netWorthUsd: 4_850_000,
    ytdReturnPct: 8.4,
    benchmarkPct: 7.1,
    liquidityUsd: 420_000,
  },
  {
    id: "client-2",
    email: "maria@demo.com",
    password: "demo123",
    role: "client",
    name: "María Fernández",
    company: "Fernández Holdings",
    advisor: "Norberto Carmona",
    phone: "+52 55 0000 0002",
    active: true,
    joinedAt: "2023-11-02",
    netWorthUsd: 12_300_000,
    ytdReturnPct: 6.2,
    benchmarkPct: 7.1,
    liquidityUsd: 980_000,
  },
  {
    id: "client-3",
    email: "roberto@demo.com",
    password: "demo123",
    role: "client",
    name: "Roberto Sánchez",
    company: "Sánchez Logistics",
    advisor: "Erick Ortiz",
    phone: "+1 214 000 0003",
    active: false,
    joinedAt: "2025-01-20",
    netWorthUsd: 2_100_000,
    ytdReturnPct: 4.8,
    benchmarkPct: 7.1,
    liquidityUsd: 180_000,
  },
  {
    id: "admin-1",
    email: "admin@98capital.com",
    password: "admin123",
    role: "admin",
    name: "Erick Ortiz",
    advisor: "98' Capital Team",
    active: true,
    joinedAt: "2020-01-01",
    netWorthUsd: 0,
    ytdReturnPct: 0,
    benchmarkPct: 0,
    liquidityUsd: 0,
  },
];

export const CLIENT_ALLOCATION: Record<string, AllocationSlice[]> = {
  "client-1": [
    { label: "Fixed Income", pct: 32, color: "#003b75" },
    { label: "Equities", pct: 38, color: "#005a9e" },
    { label: "Alternatives", pct: 18, color: "#c49a12" },
    { label: "Cash & Liquidity", pct: 12, color: "#91a2b3" },
  ],
  "client-2": [
    { label: "Fixed Income", pct: 28, color: "#003b75" },
    { label: "Equities", pct: 42, color: "#005a9e" },
    { label: "Alternatives", pct: 22, color: "#c49a12" },
    { label: "Cash & Liquidity", pct: 8, color: "#91a2b3" },
  ],
  "client-3": [
    { label: "Fixed Income", pct: 40, color: "#003b75" },
    { label: "Equities", pct: 35, color: "#005a9e" },
    { label: "Alternatives", pct: 10, color: "#c49a12" },
    { label: "Cash & Liquidity", pct: 15, color: "#91a2b3" },
  ],
};

export const DOCUMENTS: PortalDocument[] = [
  {
    id: "doc-1",
    userId: "client-1",
    title: "Q2 2026 Performance Review",
    category: "Report",
    date: "2026-07-15",
    size: "2.4 MB",
  },
  {
    id: "doc-2",
    userId: "client-1",
    title: "Investment Policy Statement (IPS)",
    category: "Legal",
    date: "2024-03-20",
    size: "890 KB",
  },
  {
    id: "doc-3",
    userId: "client-1",
    title: "Custodian Statement — June 2026",
    category: "Statement",
    date: "2026-07-05",
    size: "1.1 MB",
  },
  {
    id: "doc-4",
    userId: "client-2",
    title: "Q2 2026 Performance Review",
    category: "Report",
    date: "2026-07-18",
    size: "2.8 MB",
  },
  {
    id: "doc-5",
    userId: "client-2",
    title: "Tax Summary 2025",
    category: "Tax",
    date: "2026-03-01",
    size: "540 KB",
  },
];

export const HOLDINGS: Holding[] = [
  {
    id: "h1",
    userId: "client-1",
    name: "US Investment Grade Bond Fund",
    assetClass: "Fixed Income",
    valueUsd: 1_552_000,
    weightPct: 32,
    ytdPct: 4.2,
  },
  {
    id: "h2",
    userId: "client-1",
    name: "Global Equity Core Strategy",
    assetClass: "Equities",
    valueUsd: 1_843_000,
    weightPct: 38,
    ytdPct: 11.5,
  },
  {
    id: "h3",
    userId: "client-1",
    name: "Private Credit Fund II",
    assetClass: "Alternatives",
    valueUsd: 873_000,
    weightPct: 18,
    ytdPct: 7.8,
  },
  {
    id: "h4",
    userId: "client-1",
    name: "USD Money Market / Cash",
    assetClass: "Cash",
    valueUsd: 582_000,
    weightPct: 12,
    ytdPct: 3.1,
  },
  {
    id: "h5",
    userId: "client-2",
    name: "Global Equity Core Strategy",
    assetClass: "Equities",
    valueUsd: 5_166_000,
    weightPct: 42,
    ytdPct: 9.2,
  },
  {
    id: "h6",
    userId: "client-2",
    name: "Real Estate Income Trust",
    assetClass: "Alternatives",
    valueUsd: 2_706_000,
    weightPct: 22,
    ytdPct: 5.4,
  },
];

export function getClients(): PortalUser[] {
  return DEMO_USERS.filter((u) => u.role === "client");
}

export function getUserById(id: string): PortalUser | undefined {
  return DEMO_USERS.find((u) => u.id === id);
}

export function getDocumentsForUser(userId: string): PortalDocument[] {
  return DOCUMENTS.filter((d) => d.userId === userId);
}

export function getHoldingsForUser(userId: string): Holding[] {
  return HOLDINGS.filter((h) => h.userId === userId);
}

export function getAllocationForUser(userId: string): AllocationSlice[] {
  return CLIENT_ALLOCATION[userId] ?? CLIENT_ALLOCATION["client-1"];
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPct(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}
