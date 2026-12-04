#!/usr/bin/env bash
# copies the web app (the same files as the Safari version) into the iPhone app
set -euo pipefail
cd "$(dirname "$0")/../.."
W=ios/Daikm/www
rm -rf "$W" && mkdir -p "$W"
cp index.html "$W/"
for d in q t d fonts; do cp -R "$d" "$W/"; done
for f in icon-180.png icon-192.png icon-512.png manifest.webmanifest LICENSES.txt; do [ -f "$f" ] && cp "$f" "$W/" || true; done
du -sh "$W"
