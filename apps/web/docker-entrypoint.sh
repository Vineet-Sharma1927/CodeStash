#!/bin/sh
set -e

echo "Running Prisma migrations..."
cd /app/packages/db
npx prisma migrate deploy || npx prisma db push

echo "Starting Next.js application..."
cd /app
exec node apps/web/server.js
