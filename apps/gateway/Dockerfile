FROM node:20-alpine AS base

# Gateway Dockerfile
WORKDIR /app

COPY apps/gateway/package.json ./
RUN npm install --omit=dev

COPY apps/gateway/ ./

RUN npx tsc

EXPOSE 4000

CMD ["node", "dist/index.js"]
