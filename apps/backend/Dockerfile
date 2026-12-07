FROM node:22-bookworm-slim

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app

# Copy root configurations for monorepo resolution
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml turbo.json ./
COPY apps/backend/package.json ./apps/backend/
COPY apps/storefront/package.json ./apps/storefront/

# Install dependencies for backend
RUN pnpm install --filter @dtc/backend...

# Copy backend source code
COPY apps/backend ./apps/backend

WORKDIR /app/apps/backend

EXPOSE 9000

# Database migrations and the initial admin user are explicit operator actions.
# This development image never creates a known-default account on startup.
CMD ["pnpm", "dev"]
