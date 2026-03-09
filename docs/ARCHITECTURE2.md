# Helo Platform — Technical Specification & Implementation Plan

*This document serves as the historical Master Specification and Senior Architect blueprint that was executed to build the Helo POC.*

---

## Architecture Requirements
The architecture was designed to support:
* multiple independent applications
* centralized authentication (SSO)
* shared UI and shared SDKs
* independent deployments
* scalable platform architecture

The system is implemented using:
* **Next.js 16** (App Router)
* **React**
* **TypeScript**
* **Turborepo**
* **Iframe-based Module Federation** (Modified from Webpack MF due to Next 16 constraints)
* **Keycloak**
* **API Gateway**

---

## 1. Monorepo Structure (Turborepo)

```text
helo-platform
├── apps/
│   ├── host         (:3000)
│   ├── clarity      (:3001)
│   ├── broadcast    (:3002)
│   └── gateway      (:4000)
└── packages/
    ├── shared-ui
    ├── auth-sdk
    ├── api-sdk
    ├── platform-events
    └── config
```

---

## 2. Platform Architecture

```text
User Browser
     │
     ▼
API Gateway
     │
     ▼
Host Application (Platform Shell)
     │
     ├── Clarity App (via MFEShell)
     ├── Broadcast App (via MFEShell)
     └── Future Apps
```

---

## 3. Subdomain Architecture

Local environment uses numbered ports. Production uses true subdomains:
* `app.helo.com` (Host)
* `clarity.helo.com` (Clarity standalone)
* `broadcast.helo.com` (Broadcast standalone)
* `api.helo.com` (Gateway)
* `auth.helo.com` (SSO)

---

## 4. API Gateway Layer (`apps/gateway`)
Built with **Node.js + Express** on port `4000`. Handles:
* Authentication validation (JWT Bearer tokens)
* Request routing to mocked downstream APIs
* Rate limiting & structured logging (Morgan)
* Request tracing

---

## 5. SSO Authentication (`@helo/auth-sdk`)
Integrates the authentication flow globally:
* Provides `AuthProvider`, `useAuth()`, `login(username, password)`, `logout()`
* Currently built with a mocked form-validator accepting `admin/admin` credentials for the POC presentation.
* Connects seamlessly into the `apps/host/app/login` custom login page.

---

## 6. Host Application (`apps/host`)
The Platform Shell on port `3000`.
* Global Layout & Navigation (Premium dark theme Sidebar)
* Strict Authentication Route Guarding (`Shell.tsx`)
* Seamless deep-linking into remote sub-apps.

---

## 7. Module Federation Setup
Implemented using resilient **Iframe injection** via `<MFEShell url={...} />`.
* Allows Next.js 16 compatibility.
* Appends `?embedded=true` telling remote apps to shed their UI chrome.
* Sandboxes remote errors using React Error Boundaries.

---

## 8. Shared UI System (`@helo/shared-ui`)
A polished, premium glassmorphic dark-theme design system exporting:
* Button, Modal, Toast, Icons, ThemeProvider.

---

## 9. Cross Application Communication (`@helo/platform-events`)
Uses standard DOM `CustomEvent` API to form a singleton Event Bus.
* Dispatches `theme-change`, `logout`, `notification` signals across all Host and Iframe boundaries.

---

## 10. Docker Setup
Supported seamlessly via `docker-compose up --build -d` bringing up all 4 Node Alpine images + Keycloak over a bridged custom network.
