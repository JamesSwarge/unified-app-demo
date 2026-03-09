FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies for the entire workspace
COPY package.json package-lock.json turbo.json ./
COPY packages/ ./packages/
COPY apps/broadcast/ ./apps/broadcast/

RUN npm install

# Build the broadcast application
RUN npx turbo run build --filter=broadcast

EXPOSE 3002

# Start the broadcast application
CMD ["npm", "run", "start", "--workspace=apps/broadcast"]
