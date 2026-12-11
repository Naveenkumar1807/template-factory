#!/usr/bin/env bash
# Usage: scripts/check.sh <slug>
# Runs install, lint, type check, production build and a secret scan. Exits non-zero on any failure.
set -euo pipefail
SLUG="${1:?Usage: scripts/check.sh <slug>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/templates/$SLUG/source-code"
[ -d "$SRC" ] || { echo "Missing $SRC"; exit 1; }
cd "$SRC"

echo "== install =="
if [ -f package-lock.json ]; then npm ci; else npm install; fi
echo "== lint =="
npm run lint
echo "== type check =="
npx tsc --noEmit
echo "== build =="
npm run build

echo "== secret scan =="
if find . -path ./node_modules -prune -o -path ./.next -prune -o -name ".env*" -print | grep -q .; then
  echo "FAIL: .env file found in source-code"; exit 1
fi
if grep -rIE --exclude-dir=node_modules --exclude-dir=.next \
  -e "AKIA[0-9A-Z]{16}" -e "-----BEGIN (RSA |EC )?PRIVATE KEY-----" \
  -e "sk-[A-Za-z0-9]{20,}" -e "ghp_[A-Za-z0-9]{30,}" -e "AIza[0-9A-Za-z_-]{30,}" . ; then
  echo "FAIL: possible secret found"; exit 1
fi
echo "ALL CHECKS PASSED"
