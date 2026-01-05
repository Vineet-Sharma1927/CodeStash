# ==========================================
# Stage 1: Builder
# ==========================================
FROM node:18-alpine AS builder
WORKDIR /app

RUN apk add --no-cache openssl libc6-compat

# 1. Copy the ROOT package files (critical for workspaces)
COPY package.json package-lock.json* ./

# 2. Copy the 'packages' folder so local dependencies exist
COPY packages ./packages

# 3. Copy the 'web' app source code
COPY apps/web ./apps/web

# 4. Install dependencies from the ROOT
# This links 'apps/web' to 'packages/db' correctly
RUN npm install

# 5. Generate Prisma Client
WORKDIR /app/packages/db
RUN npx prisma generate

# 6. Build the Web App
# We enter the specific app directory to run the build script
WORKDIR /app/apps/web
ENV NEXT_TELEMETRY_DISABLED 1

# Use a dummy DATABASE_URL for build (not used during build anymore)
ENV DATABASE_URL="file:./dev.db"
RUN npm run build

# ==========================================
# Stage 2: Runner
# ==========================================
FROM node:18-alpine AS runner
WORKDIR /app

RUN apk add --no-cache openssl libc6-compat

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

# Create a non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy only the necessary files for running the app
# In a monorepo standalone build, the folder structure is preserved
COPY --from=builder /app/apps/web/public ./apps/web/public

# Copy the standalone output (this includes the node_modules and minimal server)
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static

# Copy Prisma schema and generated client for runtime
COPY --from=builder --chown=nextjs:nodejs /app/packages/db/prisma ./packages/db/prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder --chown=nextjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma

# Copy entrypoint script
COPY --chown=nextjs:nodejs apps/web/docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

USER nextjs

EXPOSE 3000

ENV PORT 3000

# Use entrypoint script to run migrations then start app
ENTRYPOINT ["/docker-entrypoint.sh"]