# Helo Platform — Setup & Installation Guide

This guide provides step-by-step instructions on how to set up the Helo Platform (Micro-Frontend Architecture) on your local machine.

You have two options for running this project:
1.  **Local Development (Node.js & Turborepo):** Best for developers actively editing the code.
2.  **Docker Orchestration:** Best for testing the production-ready build or if you don't want to install Node.js locally.

---

## Prerequisites

Before you begin, ensure you have installed:
*   [Git](https://git-scm.com/downloads)
*   **For Local Development:** [Node.js](https://nodejs.org/) (v18 or higher recommended) and npm.
*   **For Docker:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Compose).

---

## 1. Clone the Repository

First, clone the repository to your local machine:

```bash
git clone https://github.com/your-org/helo-platform.git
cd helo-platform
```

*(Note: Replace the URL with the actual Git repository URL).*

---

## Option A: Local Development (Node.js)

Running the project locally gives you Hot-Module-Reloading (HMR) across all micro-frontends and the API gateway simultaneously.

### 1. Install Dependencies

The Helo Platform is a monorepo utilizing **npm workspaces**. You must run the install command from the **root directory** to properly link all shared packages (`@helo/auth-sdk`, `@helo/shared-ui`, etc.) to the applications.

```bash
npm install
```

### 2. Start the Turborepo Pipeline

Instead of starting the applications individually, use **Turborepo** to orchestrate the entire platform with a single command:

```bash
# Starts the Host, Clarity, Broadcast, API Gateway, and SDK watchers
npm run dev
```

### 3. Access the Platform

Once the terminal indicates all services are "Ready", you can access them via your browser:

*   **Primary Platform (Host Shell):** [http://localhost:3000](http://localhost:3000)
*   **Clarity Standalone (Data Dashboard):** [http://localhost:3001](http://localhost:3001)
*   **Broadcast Standalone (Media Center):** [http://localhost:3002](http://localhost:3002)
*   **API Gateway (Health Check):** [http://localhost:4000/health](http://localhost:4000/health)

*(Note: The login page accepts `admin` and `admin` as credentials for the demo).*

---

## Option B: Running with Docker 🐳

If you want to run the platform exactly as it would be deployed in production, use the provided Docker Compose configuration. This will build optimized production images for each micro-frontend and launch them alongside a real Keycloak SSO instance.

### 1. Build and Start the Containers

From the root directory, run:

```bash
# The -d flag runs the containers in detached (background) mode
docker-compose up --build -d
```

Docker will now:
1. Build the lightweight Node.js Alpine images for the `host`, `clarity`, `broadcast`, and `gateway`.
2. Pull the official `quay.io/keycloak/keycloak:26.0` image.
3. Network all 5 services together on an internal bridge network (`helo-network`).

### 2. Verify Services are Running

You can check the status of the containers:

```bash
docker-compose ps
```

You should see 5 services running optimally.

### 3. Access the Platform

*   **Platform Shell:** [http://localhost:3000](http://localhost:3000)
*   **Keycloak Admin Console:** [http://localhost:8080](http://localhost:8080)
*   **Gateway:** [http://localhost:4000](http://localhost:4000)

### 4. Stopping the Environment

To stop the containers and free up the ports:

```bash
docker-compose down
```

---

## Troubleshooting

### Port Conflicts (`EADDRINUSE`)
If you see an error like `listen EADDRINUSE: address already in use :::3000`:
*   Another application is using one of our required ports (3000, 3001, 3002, 4000, 8080).
*   **Fix (Windows):** Run `taskkill /F /IM node.exe` in an Administrator Command Prompt to kill lingering rogue Node processes.
*   **Fix (Mac/Linux):** Run `killall node`.

### Turborepo Cache Issues
If you encounter bizarre build errors across the shared packages (`@helo/*`), you can force Turborepo to bypass its cache:

```bash
npx turbo run dev --force
```
