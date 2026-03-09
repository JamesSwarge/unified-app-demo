FROM node:20-alpine AS base

WORKDIR /app

COPY package.json turbo.json ./
COPY packages/ ./packages/
COPY apps/clarity/ ./apps/clarity/

RUN npm install
RUN npx turbo run build --filter=clarity

EXPOSE 3001

CMD ["npm", "run", "start", "--workspace=apps/clarity"]
