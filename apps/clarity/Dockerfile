FROM node:20-alpine AS base

WORKDIR /app

# Install dependencies for the entire workspace
COPY package.json package-lock.json turbo.json ./
COPY packages/ ./packages/
COPY apps/clarity/ ./apps/clarity/

RUN npm install

# Build the clarity application
RUN npx turbo run build --filter=clarity

EXPOSE 3001

# Start the clarity application
CMD ["npm", "run", "start", "--workspace=apps/clarity"]
