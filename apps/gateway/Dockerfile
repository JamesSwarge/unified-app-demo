FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies for the entire workspace
COPY package.json package-lock.json turbo.json ./
COPY packages/ ./packages/
COPY apps/gateway/ ./apps/gateway/

RUN npm install

# Build the TS files for Gateway
RUN npx tsc -p apps/gateway/tsconfig.json

EXPOSE 4000

# Start the gateway
CMD ["node", "apps/gateway/dist/index.js"]
