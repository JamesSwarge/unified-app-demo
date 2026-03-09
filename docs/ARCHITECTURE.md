# Helo Platform — Architecture

> Production-grade micro-frontend platform with SSO, API Gateway, and Module Federation.

---

## System Architecture

```mermaid
graph TB
    subgraph "User Browser"
        B["Browser"]
    end

    subgraph "API Gateway Layer"
        GW["API Gateway<br/>Express.js :4000"]
    end

    subgraph "Authentication"
        KC["Keycloak SSO<br/>:8080"]
    end

    subgraph "Platform Shell"
        HOST["Host Application<br/>Next.js :3000"]
    end

    subgraph "Micro-Frontends"
        CL["Clarity App<br/>Next.js :3001"]
        BC["Broadcast App<br/>Next.js :3002"]
        FUTURE["Future Apps<br/>..."]
    end

    subgraph "Shared Packages"
        UI["@helo/shared-ui"]
        AUTH["@helo/auth-sdk"]
        API["@helo/api-sdk"]
        EVT["@helo/platform-events"]
        CFG["@helo/config"]
    end

    B --> GW
    B --> HOST
    GW --> KC
    HOST --> CL
    HOST --> BC
    HOST --> FUTURE
    CL --> UI
    BC --> UI
    HOST --> AUTH
    CL --> AUTH
    BC --> AUTH
    GW -.-> API
```

---

## Authentication Flow (Keycloak SSO)

```mermaid
sequenceDiagram
    participant U as User
    participant H as Host App
    participant KC as Keycloak
    participant R as Remote App
    participant GW as API Gateway

    U->>H: Navigate to platform
    H->>KC: Redirect to login
    U->>KC: Enter credentials
    KC->>H: Return JWT token
    H->>H: Store session (token)
    H->>R: Load remote app (with token)
    R->>R: Reuse session from host
    R->>GW: API request (Bearer JWT)
    GW->>KC: Validate JWT
    KC->>GW: Token valid
    GW->>R: Return data
```

---

## Iframe-Based Module Federation Architecture

```mermaid
graph LR
    subgraph "Host (Shell)"
        HL["Host Layout"]
        HR["Host Router / Auth Guard"]
        HS["Host Sidebar"]
        MFE["MFEShell (Iframe Loader)"]
    end

    subgraph "Clarity Remote (:3001)"
        CD["/?embedded=true"]
        CR["/reports?embedded=true"]
        CS["/settings?embedded=true"]
    end

    subgraph "Broadcast Remote (:3002)"
        BD["/?embedded=true"]
        BA["/archive?embedded=true"]
        BCH["/channels?embedded=true"]
    end

    HR --> MFE
    MFE --> CD
    MFE --> CR
    MFE --> CS
    MFE --> BD
    MFE --> BA
    MFE --> BCH
```

### Next.js 16 Integration Strategy
Due to Next.js 16 App Router constraints, the platform uses an **Iframe-based** approach wrapped in React Error Boundaries (`MFEShell`) instead of Webpack MF. The `?embedded=true` flag signals the remotes to hide their native sidebars.

---

## Routing Strategy

```mermaid
graph TD
    R["Router"] --> HOME["/"]
    R --> CL["/clarity"]
    R --> CLR["/clarity/reports"]
    R --> CLS["/clarity/settings"]
    R --> BC["/broadcast"]
    R --> BCA["/broadcast/archive"]
    R --> BCH["/broadcast/channels"]
    R --> SET["/settings"]

    CL --> CL_MODULE["Load Clarity Module"]
    CLR --> CL_MODULE
    CLS --> CL_MODULE
    BC --> BC_MODULE["Load Broadcast Module"]
    BCA --> BC_MODULE
    BCH --> BC_MODULE
```

### Features
- ✅ Deep linking support
- ✅ Browser refresh handling
- ✅ Direct URL navigation
- ✅ Standalone & Host mode detection

---

## Deployment Architecture

```mermaid
graph TB
    subgraph "Production"
        LB["Load Balancer"]
        subgraph "app.helo.com"
            H1["Host Instance 1"]
            H2["Host Instance 2"]
        end
        subgraph "clarity.helo.com"
            C1["Clarity Instance 1"]
            C2["Clarity Instance 2"]
        end
        subgraph "broadcast.helo.com"
            B1["Broadcast Instance 1"]
            B2["Broadcast Instance 2"]
        end
        subgraph "api.helo.com"
            G1["Gateway Instance 1"]
            G2["Gateway Instance 2"]
        end
        subgraph "auth.helo.com"
            K1["Keycloak Cluster"]
        end
    end

    LB --> H1
    LB --> H2
    LB --> C1
    LB --> C2
    LB --> B1
    LB --> B2
    LB --> G1
    LB --> G2
```

---

## Scaling Strategy

| Component | Scaling Approach | Notes |
|-----------|-----------------|-------|
| Host | Horizontal (pod replicas) | Stateless, easy to scale |
| Clarity | Independent deployment | Own CI/CD pipeline |
| Broadcast | Independent deployment | Own CI/CD pipeline |
| Gateway | Horizontal + Rate Limiting | Behind load balancer |
| Keycloak | Clustered mode | Shared DB for sessions |

---

## Subdomain Architecture

### Local Development
| Service | URL |
|---------|-----|
| Host | `http://localhost:3000` |
| Clarity | `http://localhost:3001` |
| Broadcast | `http://localhost:3002` |
| Gateway | `http://localhost:4000` |
| Keycloak | `http://localhost:8080` |

### Production
| Service | URL |
|---------|-----|
| Host | `https://app.helo.com` |
| Clarity | `https://clarity.helo.com` |
| Broadcast | `https://broadcast.helo.com` |
| Gateway | `https://api.helo.com` |
| Keycloak | `https://auth.helo.com` |

---

## Error Handling

- **React Error Boundaries** wrap all remote module loading
- **Fallback UI** displayed when remote app is unavailable
- **Retry mechanism** for failed module loads
- **Graceful degradation** — host continues working if a remote fails

---

## Observability

- **Structured JSON logging** via Morgan in the API Gateway
- **Request tracing** with unique `X-Request-ID` and `X-Trace-ID` headers
- **Error reporting** with stack traces in dev, sanitized in production
- **Performance metrics** via OpenTelemetry-compatible instrumentation
- **Health checks** at `/health` endpoint on the gateway

---

## Cross-Application Communication

The `@helo/platform-events` package provides a typed event bus:

| Event | Description |
|-------|-------------|
| `logout` | User session ended |
| `theme-change` | Dark/light mode toggled |
| `notification` | System notification dispatched |
| `permission-updated` | User permissions changed |
| `route-change` | Navigation event across apps |
| `app-loaded` | Remote app finished loading |
| `app-error` | Remote app encountered error |
