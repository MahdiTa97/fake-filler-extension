#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

CHROME="${CHROME_BIN:-google-chrome}"
PORT="${PORT:-8899}"

pkill -f "http.server ${PORT}" 2>/dev/null || true

npm run clean >/dev/null
NODE_OPTIONS=--openssl-legacy-provider npm run build >/tmp/opencode/build-screens.log 2>&1

mkdir -p dist
cp scripts/preview/*.html dist/

( cd dist && python3 -m http.server "$PORT" >/tmp/opencode/http-screens.log 2>&1 ) &
SERVER_PID=$!
trap 'kill $SERVER_PID 2>/dev/null || true' EXIT
sleep 1

mkdir -p store/screenshots docs/assets/screenshots

capture() {
  local name="$1" url="$2" width="$3" height="$4" out="$5"
  "$CHROME" --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
    --force-device-scale-factor=1 --window-size="${width},${height}" \
    --virtual-time-budget=10000 --screenshot="$out" "$url" >/dev/null 2>&1
  echo "$name -> $out"
}

BASE="http://localhost:${PORT}"

capture "overview dark" "$BASE/preview-options.html?theme=dark&lang=fa" 1280 800 store/screenshots/01-overview.png
capture "profiles light" "$BASE/preview-options.html?theme=light&lang=fa#/profiles" 1280 800 store/screenshots/02-profiles.png
capture "progress dark" "$BASE/preview-options.html?theme=dark&lang=fa#/progress" 1280 800 store/screenshots/03-progress.png
capture "settings" "$BASE/preview-options.html?theme=dark&lang=fa#/settings" 1280 800 store/screenshots/04-settings.png

capture "popup raw" "$BASE/preview-popup.html?theme=dark&lang=fa" 360 460 /tmp/opencode/popup-raw.png
python3 scripts/compose-popup.py /tmp/opencode/popup-raw.png store/screenshots/05-popup.png

capture "promo tile" "$BASE/promo.html" 440 280 store/promo-440x280.png

cp store/screenshots/01-overview.png docs/assets/screenshot-overview.png
cp store/screenshots/02-profiles.png docs/assets/screenshot-profiles.png
