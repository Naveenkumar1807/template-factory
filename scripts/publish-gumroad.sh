#!/usr/bin/env bash
# Usage: scripts/publish-gumroad.sh <slug> <version> <price>
# Creates a Gumroad DRAFT only. You publish it manually after testing the download.
# Requires the Gumroad CLI (gumroad auth login). Run `gumroad products create --help` to confirm flags.
set -euo pipefail
SLUG="${1:?slug}"; VER="${2:?version}"; PRICE="${3:?price}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
T="$ROOT/templates/$SLUG"
ZIP="$ROOT/dist/${SLUG}-v${VER}.zip"
COVER="$T/preview/cover.png"
[ -f "$ZIP" ] || { echo "Missing $ZIP"; exit 1; }
[ -f "$COVER" ] || { echo "Missing $COVER"; exit 1; }
command -v gumroad >/dev/null || { echo "Gumroad CLI not installed"; exit 1; }
NAME="$(node -e "console.log(JSON.parse(require('fs').readFileSync('$T/brief.json','utf8')).product_name)") Website Template"
gumroad products create --name "$NAME" --price "$PRICE" --file "$ZIP" --cover-image "$COVER"
echo "Draft created. Copy the product ID/URL above and record it with:"
echo "node scripts/set-status.mjs <ID> READY_FOR_REVIEW gumroad_url=<url>"
