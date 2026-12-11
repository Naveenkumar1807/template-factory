#!/usr/bin/env bash
# Usage: scripts/package.sh <slug> <version>   e.g. scripts/package.sh salon-and-beauty-studio-luxury 1.0.0
set -euo pipefail
SLUG="${1:?slug}"; VER="${2:-1.0.0}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/templates/$SLUG"
OUT="$ROOT/dist/${SLUG}-v${VER}.zip"
mkdir -p "$ROOT/dist"; rm -f "$OUT"
ITEMS=(source-code documentation)
for f in README.md LICENSE ASSETS.md CHANGELOG.md; do [ -f "$f" ] && ITEMS+=("$f"); done
zip -r "$OUT" "${ITEMS[@]}" \
  -x "*/node_modules/*" -x "*/.next/*" -x "*/.env*" -x "*/.git/*" -x "*.DS_Store" >/dev/null
echo "Created $OUT"
