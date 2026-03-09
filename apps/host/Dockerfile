FROM node:20-alpine AS base

WORKDIR /app

# Copy workspace root
COPY package.json turbo.json ./
COPY packages/ ./packages/
COPY apps/host/ ./apps/host/

RUN npm install
RUN npx turbo run build --filter=host

EXPOSE 3000

CMD ["npm", "run", "start", "--workspace=apps/host"]
