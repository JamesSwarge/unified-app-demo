FROM node:20-alpine AS base

WORKDIR /app

COPY package.json turbo.json ./
COPY packages/ ./packages/
COPY apps/broadcast/ ./apps/broadcast/

RUN npm install
RUN npx turbo run build --filter=broadcast

EXPOSE 3002

CMD ["npm", "run", "start", "--workspace=apps/broadcast"]
