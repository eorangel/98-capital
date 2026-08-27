"use client";

import { DEMO_USERS } from "./data";
import type { AuthSession, PortalUser, UserRole } from "./types";

const SESSION_KEY = "98capital_portal_session";
const USERS_KEY = "98capital_portal_users";

export function login(email: string, password: string): AuthSession | null {
  const users = loadUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
  );
  if (!user || !user.active) return null;

  const session: AuthSession = {
    userId: user.id,
    role: user.role,
    email: user.email,
    name: user.name,
  };
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
  return session;
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthSession;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function loadUsers(): PortalUser[] {
  if (typeof window === "undefined") return DEMO_USERS;
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_USERS));
    return DEMO_USERS;
  }
  try {
    return JSON.parse(raw) as PortalUser[];
  } catch {
    return DEMO_USERS;
  }
}

export function getAllUsers(): PortalUser[] {
  return loadUsers();
}

export function saveUsers(users: PortalUser[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

export function updateUserActive(userId: string, active: boolean): void {
  const users = loadUsers().map((u) => (u.id === userId ? { ...u, active } : u));
  saveUsers(users);
}

export function getPortalUser(userId: string): PortalUser | undefined {
  return loadUsers().find((u) => u.id === userId);
}

export function redirectPathForRole(role: UserRole): string {
  return role === "admin" ? "/admin" : "/portal";
}
