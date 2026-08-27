export type UserRole = "client" | "admin";

export type PortalUser = {
  id: string;
  email: string;
  password: string;
  role: UserRole;
  name: string;
  company?: string;
  advisor: string;
  phone?: string;
  active: boolean;
  joinedAt: string;
  netWorthUsd: number;
  ytdReturnPct: number;
  benchmarkPct: number;
  liquidityUsd: number;
};

export type AllocationSlice = {
  label: string;
  pct: number;
  color: string;
};

export type PortalDocument = {
  id: string;
  userId: string;
  title: string;
  category: "Report" | "Tax" | "Legal" | "Statement";
  date: string;
  size: string;
};

export type Holding = {
  id: string;
  userId: string;
  name: string;
  assetClass: string;
  valueUsd: number;
  weightPct: number;
  ytdPct: number;
};

export type AuthSession = {
  userId: string;
  role: UserRole;
  email: string;
  name: string;
};
