# Host Platform Shell

> **The root container and authentication gateway for the Helo micro-frontend platform.**

This is the primary Next.js 16 Host application orchestrating the entire micro-frontend ecosystem.

## 🚀 Running the App

It is strongly recommended to run this app through the Turborepo root pipeline (`npm run dev:apps`) so the remote applications are available on their respective ports.

To start it individually:

```bash
npm run dev
```

It will be accessible at: `http://localhost:3000`

## 🏗️ Architecture Role

The Host application is responsible for:
1. **SSO Authentication Gate**: Enforces enterprise security via the `/login` route utilizing `@helo/auth-sdk`.
2. **Universal Shell**: Provides the global Sidebar, Header, dynamic user profiles, and seamless navigation.
3. **Iframe-based Module Federation (`MFEShell`)**: Uses a robust Error-Boundaried iframe component to securely load and sandbox the `Clarity` and `Broadcast` remote micro-frontends via `?embedded=true`.
4. **Deep-linking Proxies**: Maps the platform route URLs to their respective downstream MFE addresses (e.g., mapping `/broadcast/archive` to `localhost:3002/archive?embedded=true`).

## 📚 Shared Packages

This app highly utilizes the following internal packages:
- `@helo/shared-ui` (Design Tokens & Glassmorphism styles)
- `@helo/auth-sdk` (AuthProvider Context & Session Guard)
- `@helo/platform-events` (Triggering Global Theme/Logout events)
- `@helo/config` 
