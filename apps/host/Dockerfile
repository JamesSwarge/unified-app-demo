FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies for the entire workspace
COPY package.json package-lock.json turbo.json ./
COPY packages/ ./packages/
COPY apps/host/ ./apps/host/

RUN npm install

# Build the host application
RUN npx turbo run build --filter=host

EXPOSE 3000

# Start the host application
CMD ["npm", "run", "start", "--workspace=apps/host"]
