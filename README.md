# Helo Platform

> A production-grade micro-frontend platform built with Next.js, Turborepo, Module Federation, Keycloak SSO, and an Express API Gateway.

---

## 🏗️ Architecture Overview

```
helo-platform/
├── apps/
│   ├── host/            → Platform shell (Next.js :3000)
│   ├── clarity/         → Data analysis MFE (Next.js :3001)
│   ├── broadcast/       → Live streaming MFE (Next.js :3002)
│   └── gateway/         → API Gateway (Express :4000)
├── packages/
│   ├── shared-ui/       → Design system components
│   ├── auth-sdk/        → Keycloak SSO integration
│   ├── api-sdk/         → API client utilities
│   ├── platform-events/ → Cross-app event bus
│   └── config/          → Shared configurations
├── docker-compose.yml   → Full stack orchestration
├── turbo.json           → Turborepo pipeline config
└── ARCHITECTURE.md      → Detailed architecture docs
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18
- npm >= 10

### Installation

```bash
npm install
```

### Development

Start all services:

```bash
npm run dev
```

Start individual services:

```bash
npm run dev:host       # Host shell on :3000
npm run dev:clarity    # Clarity app on :3001
npm run dev:broadcast  # Broadcast app on :3002
npm run dev:gateway    # API Gateway on :4000
```

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

---

## 🌐 Service URLs

| Service | Local URL | Description |
|---------|-----------|-------------|
| **Host** | http://localhost:3000 | Platform shell with sidebar |
| **Clarity** | http://localhost:3001 | Data analysis dashboard |
| **Broadcast** | http://localhost:3002 | Live streaming center |
| **Gateway** | http://localhost:4000 | API Gateway (health: `/health`) |
| **Keycloak** | http://localhost:8080 | SSO Provider (via Docker) |

---

## 🐳 Docker

Run the entire platform with Docker:

```bash
docker compose up
```

This starts all services including Keycloak SSO.

---

## 📦 Shared Packages

### `@helo/shared-ui`
Design system with reusable components:
- **Button** — Primary, secondary, ghost, danger variants with sizes
- **Modal** — Animated dialog with escape key and overlay click
- **Toast** — Notification component with severity levels
- **ThemeProvider** — Dark/light mode management
- **Icon** — SVG icon system

### `@helo/auth-sdk`
Keycloak SSO integration:
- `AuthProvider` — React context provider for auth state
- `useAuth()` — Hook for auth state and actions
- `login()` / `logout()` — Session management
- `getToken()` — JWT token retrieval

### `@helo/api-sdk`
API client utilities:
- Pre-configured clients for Clarity, Broadcast, Platform APIs
- Automatic JWT token injection
- Request timeout and abort controller support

### `@helo/platform-events`
Cross-application event bus:
- Typed event system (logout, theme-change, notifications, etc.)
- `CustomEvent` dispatch for cross-iframe communication
- Auto-unsubscribe support

### `@helo/config`
Shared platform constants:
- Port configurations
- Subdomain mappings
- Route definitions

---

## 🔒 Authentication

The platform uses **Keycloak** for centralized SSO via OpenID Connect / OAuth2.

1. User navigates to the Host
2. Host redirects to Keycloak login
3. User authenticates → Keycloak issues JWT
4. Host stores session token
5. Remote apps reuse the session
6. API Gateway validates JWT on every request

> **POC Note:** The auth-sdk ships with a demo user for development. Connect to a real Keycloak instance for production.

---

## 🔗 Module Federation

The Host application uses **Module Federation** to dynamically load remote applications:

- **Clarity** exposes: `./Dashboard`, `./Reports`, `./Settings`
- **Broadcast** exposes: `./Dashboard`, `./Archive`, `./Channels`

Shared dependencies (`react`, `react-dom`) run in **singleton mode**.

Each remote app supports **two modes**:
- **Standalone** — Full layout with its own sidebar (direct access via its port)
- **Embedded** — Content-only mode when loaded inside the Host

---

## 📖 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) — Full architecture with Mermaid diagrams
- [ARCHITECTURE2.md](./ARCHITECTURE2.md) — Original specification

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, TypeScript |
| Monorepo | Turborepo |
| Module Federation | Webpack Module Federation |
| Authentication | Keycloak (OpenID Connect) |
| API Gateway | Express.js |
| Design System | Vanilla CSS with CSS Variables |
| Containerization | Docker, Docker Compose |
| Package Manager | npm Workspaces |

---

## 📋 License

Private — Helo Ecosystem
