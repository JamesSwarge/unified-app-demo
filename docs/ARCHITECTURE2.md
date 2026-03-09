Below is a **Senior Architect–level prompt** you can give to **Cursor** so it generates a **production-grade micro-frontend platform POC**.

This version adds:

* **SSO using Keycloak**
* **API Gateway**
* **Turborepo Monorepo**
* **Module Federation**
* **Subdomain architecture**
* **Centralized authentication**
* **BFF / Gateway layer**
* **Production-ready structure**

This is the kind of architecture **Staff/Principal engineers typically propose**.

---

# MASTER PROMPT – Senior Architect Platform Setup

You are a **Principal Software Architect and Platform Engineer**.

Generate a **production-grade micro-frontend platform POC** for the **Helo Ecosystem**.

The architecture must support:

* multiple independent applications
* centralized authentication (SSO)
* shared UI and shared SDKs
* independent deployments
* scalable platform architecture

The system must be implemented using:

* **Next.js**
* **React**
* **TypeScript**
* **Turborepo**
* **Webpack Module Federation**
* **Keycloak**
* **API Gateway**
* **Subdomain architecture**

---

# 1. Monorepo Structure

Create a **Turborepo monorepo**.

```text
helo-platform

apps/
   host
   clarity
   broadcast
   gateway

packages/
   shared-ui
   auth-sdk
   api-sdk
   platform-events
   config
```

---

# 2. Platform Architecture

The system architecture must follow this model.

```text
User Browser
     │
     ▼
API Gateway
     │
     ▼
Host Application (Platform Shell)
     │
     ├── Clarity App (Remote Module)
     ├── Broadcast App (Remote Module)
     └── Future Apps
```

Host loads apps using **Module Federation**.

---

# 3. Subdomain Architecture

Applications must run on subdomains.

Local environment:

```text
host.localhost:3000
clarity.localhost:3001
broadcast.localhost:3002
gateway.localhost:4000
keycloak.localhost:8080
```

Production example:

```text
app.helo.com
clarity.helo.com
broadcast.helo.com
api.helo.com
auth.helo.com
```

---

# 4. API Gateway Layer

Create an API Gateway service.

Location:

```text
apps/gateway
```

Use **Node.js + Express**.

Responsibilities:

```text
authentication validation
request routing
rate limiting
logging
request tracing
```

Gateway routes requests to backend services.

Example:

```text
/api/clarity/*
/api/broadcast/*
```

Add middleware:

```text
JWT validation
request logging
CORS
```

---

# 5. SSO Authentication (Keycloak)

Integrate **Keycloak** as the SSO provider.

Use:

```text
OpenID Connect
OAuth2
```

Authentication flow:

```text
User
  ↓
Host redirects to Keycloak
  ↓
User logs in
  ↓
Keycloak issues JWT
  ↓
Host stores session
  ↓
Remote apps reuse session
```

Create:

```text
packages/auth-sdk
```

Export:

```typescript
useAuth()
AuthProvider
login()
logout()
getToken()
```

All applications must use this SDK.

---

# 6. Host Application

Location:

```text
apps/host
```

Responsibilities:

```text
global layout
navigation
authentication
session management
remote module loading
application routing
```

Layout structure:

```text
Header
Sidebar
Content area
```

Sidebar menu:

```text
Dashboard
Clarity
Broadcast
Settings
```

---

# 7. Module Federation Setup

Use **Webpack Module Federation**.

Host configuration must load remotes.

Example:

```text
remotes:
clarity
broadcast
```

Remote applications expose modules.

Clarity:

```text
./Dashboard
./Reports
./Settings
```

Broadcast:

```text
./Dashboard
./Archive
./Channels
```

Ensure shared dependencies:

```text
react
react-dom
```

Use **singleton mode**.

---

# 8. Child Applications

Applications:

```text
apps/clarity
apps/broadcast
```

Each application must support two modes.

---

## Standalone Mode

Access directly:

```text
clarity.localhost:3001
broadcast.localhost:3002
```

Render full layout:

```text
Header
Sidebar
Content
```

---

## Host Mode

Access through host:

```text
host.localhost:3000/clarity
host.localhost:3000/broadcast
```

Render only content.

Detect host mode via:

```text
environment variable
query parameter
```

---

# 9. Shared UI System

Create design system.

Location:

```text
packages/shared-ui
```

Components:

```text
Button
Modal
Toast
Icons
ThemeProvider
Layout components
```

Use **Tailwind CSS**.

All apps must use this package.

---

# 10. Cross Application Communication

Create event bus.

Location:

```text
packages/platform-events
```

Supported events:

```text
logout
theme-change
notifications
permission-updated
```

Apps communicate using this system.

---

# 11. Routing System

Host routes:

```text
/
 /clarity
 /clarity/dashboard
 /clarity/reports
 /broadcast
 /broadcast/archive
```

Host router must:

```text
match route
load remote module
render inside layout
```

Support:

```text
deep linking
browser refresh
direct navigation
```

---

# 12. Error Handling

Host must handle remote failures.

Cases:

```text
remote app unavailable
network failure
version mismatch
```

Use:

```text
React Error Boundaries
fallback UI
```

---

# 13. Observability

Add monitoring.

Include:

```text
structured logging
request tracing
error reporting
performance metrics
```

Use:

```text
OpenTelemetry
```

---

# 14. Developer Experience

Add scripts:

```text
npm run dev
npm run build
npm run lint
```

Dev command must start:

```text
host
clarity
broadcast
gateway
```

Use Turborepo pipelines.

---

# 15. Docker Setup

Provide Docker support.

Services:

```text
host
clarity
broadcast
gateway
keycloak
```

Create:

```text
docker-compose.yml
```

Running command:

```text
docker compose up
```

---

# 16. Documentation

Generate documentation files.

```text
ARCHITECTURE.md
README.md
```

Include:

* architecture diagrams
* authentication flow
* deployment architecture
* routing strategy
* scaling strategy

Use **Mermaid diagrams**.

---

# 17. Final Deliverable

The generated project must include:

```text
Turborepo monorepo
Next.js host app
Clarity micro-frontend
Broadcast micro-frontend
Module Federation configuration
Keycloak SSO integration
API Gateway
Shared UI package
Auth SDK
Event bus
Docker environment
Architecture documentation
```

---

# Expected Result

After setup:

```bash
npm install
npm run dev
```

Platform should run at:

```text
host.localhost:3000
clarity.localhost:3001
broadcast.localhost:3002
gateway.localhost:4000
keycloak.localhost:8080
```

Host dynamically loads applications using **Module Federation** and authenticates users via **Keycloak SSO**.

---

✅ If you'd like, I can also show you **the exact architecture diagram used by companies like Spotify and Zalando for micro-frontend platforms**, which would make your **POC documentation look extremely senior-level in reviews.**
