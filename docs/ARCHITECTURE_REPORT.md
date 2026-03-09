# Helo Platform — Architecture Report

This report provides a detailed breakdown of the technical architecture driving the Helo Platform. It covers the core architectural patterns, routing mechanisms, and the strategic addition of Turborepo to manage the micro-frontend ecosystem.

---

## 🏗️ 1. What Architecture is This?

The Helo Platform implements a **Micro-Frontend Architecture (MFA)** wrapped inside a **Monorepo**.

### Key Characteristics of this Architecture:
*   **Decoupled Development:** The platform is vertically sliced into specific business domains (Clarity for data/tasks, Broadcast for media). Each domain is a completely separate application `apps/clarity` and `apps/broadcast`.
*   **Unified User Experience:** A central **Host Application** (`apps/host`) acts as the "App Shell," integrating the distinct micro-frontends so they appear to the user as a single, cohesive Single Page Application (SPA).
*   **Shared Design & SDKs:** A dedicated `packages/` directory holds reusable logic (Auth SDK, API SDK, Event Bus) and the UI Design System, ensuring vertical consistency across all distinct micro-frontends without duplicating code.
*   **API Gateway Hook:** A centralized Express.js backend (`apps/gateway`) acts as a reverse proxy, handling unified authentication (JWT validation) and routing frontend traffic to the correct downstream backend microservices.

### Why is this beneficial?
Instead of a massive Next.js monolith where 50 developers step on each other's toes, MFA allows the "Broadcast" team and the "Clarity" team to deploy, test, and maintain their applications completely independently.

---

## 🚦 2. Routing & Common Paths

Routing in a Micro-Frontend architecture is complex because you have multiple independent routers (the Host's router + Clarity's router + Broadcast's router) that need to cooperate seamlessly.

### How It Works:
The Helo Platform uses an **Iframe-based Module Federation** mapping system via Next.js Dynamic Routes, heavily enhanced by the Custom Event Bus.

1.  **Host Proxy Routes:** The host application acts as a proxy router. When you visit `http://localhost:3000/clarity/reports`:
    *   The **Host App** accepts the request.
    *   It renders the authenticated `<Shell>` and `<Sidebar>`.
    *   Within the main content area, it mounts the `<MFEShell>` component, pointing it to `http://localhost:3001/reports?embedded=true`.

2.  **Embedded Mode (`?embedded=true`):**
    *   When Clarity (`localhost:3001`) receives the request, its internal Next.js router handles the path (`/reports`).
    *   Clarity's `layout.tsx` detects the `?embedded=true` query parameter.
    *   *Because* it is embedded, Clarity **hides its own standalone sidebar**, rendering only the main content inside the Host's iframe.

3.  **Standalone Mode:**
    *   If a developer visits `http://localhost:3001/reports` directly, the `?embedded=true` parameter is missing.
    *   Clarity renders its **own full layout**, including its own sidebars, so the team can develop their feature entirely isolated from the Host.

### Common Paths:
| Domain | Path | Resolved Target | Purpose |
| :--- | :--- | :--- | :--- |
| **Host** | `/` | `apps/host/app/page.tsx` | Platform Dashboard & Shell |
| **Host** | `/login` | `apps/host/app/login/page.tsx` | Global Auth Gate |
| **Host** | `/settings` | `apps/host/app/settings/page.tsx` | Global Platform Settings |
| **Clarity** | `/clarity` | `MFEShell` -> `localhost:3001/?embedded=true` | Clarity Dashboard injection |
| **Clarity** | `/clarity/reports` | `MFEShell` -> `localhost:3001/reports?embedded=true` | Clarity Reports injection |
| **Broadcast**| `/broadcast` | `MFEShell` -> `localhost:3002/?embedded=true` | Broadcast Live injection |
| **Broadcast**| `/broadcast/archive` | `MFEShell` -> `localhost:3002/archive?embedded=true` | Broadcast Archive injection |

---

## ⚡ 3. Why Turborepo?

Before the refactor, `host`, `clarity`, and `broadcast` were distinct repositories forcing the team to run separate `npm install` and `npm run dev` tabs blindly. We migrated to a **Turborepo** structure (`apps/*` and `packages/*`).

### Why we added Turborepo:

#### 1. Zero-Config Toolchain Orchestration
Running a micro-frontend architecture locally is notoriously painful. Turborepo allows us to type a single command:
```bash
npx turbo run dev
```
Turborepo intelligently reads `turbo.json` and spins up the Host, Clarity, Broadcast, API Gateway, and all 5 SDK builders simultaneously, pipelining their stdout logs into one readable terminal feed.

#### 2. Cross-Package Dependencies (npm workspaces)
Turborepo, combined with npm workspaces, allows local packages to depend on each other without needing to be published to `npm`.
*   The Host app's `package.json` simply imports `"@helo/auth-sdk": "*"`
*   Turborepo creates a local symlink. If a developer edits the Auth SDK, the changes instantly hot-reload in the Host app without running a publish cycle.

#### 3. Intelligent Build Caching
In a standard monorepo, if you change one button in the Broadcast App, a naive CI/CD pipeline building the project would also re-build Clarity and the API Gateway from scratch.
*   Turborepo hashes the inputs of every file.
*   If we run `npx turbo run build`, Turborepo knows that only `broadcast` changed.
*   It skips building `clarity` and `gateway`, pulling their previous build outputs instantly from the `.turbo` cache, reducing CI build times from 15 minutes to 30 seconds.

#### 4. Guardrails for Monorepo Scalability
By enforcing clear boundaries (Apps vs Packages), we prevent cyclic dependencies and spaghetti code. A frontend can rely on a shared package, but a package cannot rely on a frontend. Turborepo statically analyzes these relationship graphs (dependency graphs) and ensures they are strictly enforced during builds.
