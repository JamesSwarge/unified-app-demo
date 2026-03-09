# Broadcast Live Console MFE

> **Live streaming platform and archive manager micro-frontend.**

This is a standalone Next.js 16 application acting as a remote micro-frontend (MFE) in the Helo Platform ecosystem.

## 🚀 Running the App

It is recommended to run this app through the Turborepo root pipeline, but it can be started individually:

```bash
npm run dev
```

It will be accessible at: `http://localhost:3002`

## 🏗️ Architecture Role

Broadcast operates in two modes:

1. **Standalone Mode**: Visiting `http://localhost:3002` directly will render the application with its complete internal Navigation and Sidebar. This is perfect for the Broadcast team doing local development.
2. **Embedded Mode**: When loaded by the Host platform via `MFEShell`, the `?embedded=true` query is attached to the URL. Broadcast detects this in its `layout.tsx` and strips away its outer chrome, allowing it to inject perfectly into the Host's dashboard.

## 📚 Shared Packages

This app consumes the following internal packages:
- `@helo/shared-ui`
- `@helo/auth-sdk`
- `@helo/platform-events`
- `@helo/config`
