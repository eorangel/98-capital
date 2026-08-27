# 98' Capital — Landing & Client Portal

Professional landing page and **demo client portal** for **98' Capital**: asset management and financial consulting for entrepreneurs and business owners.

Live site: [98-capital.vercel.app](https://98-capital.vercel.app)

## Stack

- Next.js 16 (App Router)
- TypeScript + Tailwind CSS v4
- Deployed on [Vercel](https://vercel.com)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Client portal (demo)

| Route | Description |
|-------|-------------|
| `/login` | Sign in |
| `/portal` | Client dashboard (portfolio, documents, profile) |
| `/admin` | Admin panel (client list & detail) |

**Demo credentials**

| Role | Email | Password |
|------|-------|----------|
| Client | `cliente@demo.com` | `demo123` |
| Admin | `admin@98capital.com` | `admin123` |

Auth and portfolio data are mock (localStorage) for now. The portal will be connected to a real backend in a later phase.

## Deploy

```bash
npx vercel --prod
```

## Project structure

```
src/
  app/
    login/        → Portal sign-in
    portal/       → Client dashboard, portfolio, documents, profile
    admin/        → Admin client management
  components/
    portal/       → Portal shell, auth guard, stat cards
  lib/portal/     → Demo auth, types, mock data
  components/     → Landing: Navbar, Hero, Services, Team, Contact, etc.
public/
  hero/           → Dallas skyline video background
  team/           → Partner headshots
```

## Partners

- **David Cano** — Investment Strategy
- **Norberto Carmona** — Global Markets & Derivatives
- **Erick Ortiz** — Financial Consulting & Strategy

---

This repository includes the **public landing** and the **MVP client portal** (same Next.js app). A future phase will wire real authentication and custodian data so clients enter from the live site portal link.

Separate from the Fly Across FP&A platform (`Fly-Across-FP-A`).
