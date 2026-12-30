# VINALSTAR BRAND HUB — SYSTEM ARCHITECTURE

## 1. Architecture Overview

VINALSTAR Brand Hub runs as a unified, full-stack **TypeScript Monorepo** combining **Server-Side Rendering (SSR)** for SEO-critical public routes, a **React 19 SPA** for instant interactive workflows, and an **Express 4 REST API** with atomic persistent storage and Role-Based Access Control (RBAC).

```text
┌──────────────────────────────────────────────────────────────────────┐
│                       CLIENT BROWSER (Desktop / Mobile)              │
│  React 19 + TypeScript + Tailwind CSS v4 + BrandHubContext           │
│  ├── Public Brand Hub (6 Platforms, Compare Modal, Vehicle Finder)   │
│  └── Protected /admin CMS (In-Memory Bearer Token, 10 RBAC Modules)  │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ HTTPS (HTML SSR / JSON REST)
┌───────────────────────────────▼──────────────────────────────────────┐
│                 EXPRESS 4 SERVER (server.ts — Port 3000)             │
│  ├── Clean 301 Redirect Middleware (resolveRedirect)                 │
│  ├── SEO Endpoints: /sitemap.xml (36 URLs), /robots.txt              │
│  ├── SSR Engine (src/entry-server.tsx + dynamic <head> JSON-LD)      │
│  └── REST API Router (/api/* — src/server/apiRouter.ts)              │
│        ├── Public Read: /api/bootstrap, /api/products, /api/dealers, │
│        │                /api/compatibility, /api/technologies        │
│        ├── Public Write: /api/forms/submit, /api/analytics/event     │
│        └── Protected Admin: /api/admin/auth/*, /api/admin/* (RBAC)   │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ Atomic Write / Read
┌───────────────────────────────▼──────────────────────────────────────┐
│             DATA PERSISTENCE LAYER (src/server/brandHubDb.ts)        │
│  ├── Seeded from verified static TypeScript catalogs                 │
│  ├── Atomic JSON File Store (data/brand-hub-db.json)                 │
│  └── Ready for PostgreSQL / SQLAlchemy / Drizzle migration (see ERD) │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 2. Frontend Architecture

- **State Synchronization (`src/context/BrandHubContext.tsx`):** Hydrates from verified initial catalogs for instant zero-CLS SSR rendering, then synchronizes live mutations from `/api/bootstrap` so Admin edits to products, dealers, articles, technologies, campaigns, and SEO overrides propagate immediately across the storefront.
- **Pure Business Logic Modules (`src/utils/*`):** Decoupled from React UI for deterministic `node:test` verification:
  - `compatibilityLogic.ts` — Cascading Make/Model/Year/Version filtering & keyword matching.
  - `productCompareLogic.ts` — Multi-facet Category/Material/Search filtering & Comparison Matrix generation.
  - `dealerLogic.ts` — Province/type/keyword dealer search & Google Maps embed URL builder.
  - `rbacLogic.ts` — 4-role permission matrix & safe public URL validation.
  - `siteLogic.ts` — Route resolution, 301 redirects, dynamic SEO override merging, sitemap/robots generation, and JSON-LD builders.
- **Dynamic Head Management:** Both SSR (`buildHeadHtml`) and client navigation (`App.tsx`) synchronize `<title>`, `<meta name="description">`, `<meta name="robots">`, OpenGraph, canonical URL, and JSON-LD scripts.

---

## 3. Security Architecture

- **Authentication & Password Storage:** Passwords hashed with Node `crypto.scryptSync` + 16-byte random salt and verified with `crypto.timingSafeEqual`. Optional `ADMIN_PASSCODE` environment variable supported strictly server-side.
- **First-Run Admin Claim Flow:** When no admin password exists, `GET /api/admin/auth/status` reports `needsSetup: true` and allows one-time Super Admin creation via `POST /api/admin/auth/setup` (automatically disabled once claimed).
- **Session & Token Handling:** Stateless HMAC-SHA256 signed Bearer tokens (12-hour TTL) stored strictly in React component memory (`useState`) — never persisted to `localStorage`, `sessionStorage`, or unencrypted cookies.
- **RBAC Enforcement:** Every `/api/admin/*` endpoint verifies token signature, expiration, active user status, and explicit `(role, resource, action)` authorization via `canAccessResource`.
- **Input & URL Sanitization:** Rejects `javascript:`, `data:`, and protocol-relative `//` URLs via `isSafePublicUrl`; validates Vietnamese phone numbers and honeypot anti-spam fields on public lead submissions; enforces Express JSON payload size limits.

---

## 4. Scalability Path (FastAPI + PostgreSQL Option)

The current Express + TypeScript implementation preserves full compatibility with the existing AI Studio Node runtime and SSR build pipeline. All API contracts (`API_DOCUMENTATION.md`) and relational entities (`DATABASE_ERD.md`) are structured cleanly so the persistence layer (`brandHubDb.ts`) can be swapped directly to PostgreSQL (via SQLAlchemy/FastAPI or Drizzle/Node) with zero frontend contract changes.
