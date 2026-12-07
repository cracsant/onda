#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

echo "=================================================="
echo "  ONDA OS // 2003 — TRV EDITION"
echo "  Launching local server at http://127.0.0.1:5173"
echo "=================================================="
npm run start
