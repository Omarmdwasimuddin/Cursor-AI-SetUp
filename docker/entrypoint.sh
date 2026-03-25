#!/bin/sh
set -e

echo "Running Prisma migrations (if needed)..."

attempts=0
max_attempts=20
while [ "$attempts" -lt "$max_attempts" ]; do
  if npx prisma migrate deploy; then
    break
  fi

  attempts=$((attempts + 1))
  echo "DB not ready yet. Waiting... ($attempts/$max_attempts)"
  sleep 2
done

echo "Starting Next.js..."
exec npm run start -- -p "$PORT"

