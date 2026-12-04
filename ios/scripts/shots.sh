#!/usr/bin/env bash
# App Store screenshots on the iPhone 16 Pro Max simulator (6.9", 1320x2868)
set -uo pipefail
OUT=${1:-/tmp/res/shots}; mkdir -p "$OUT"
APP=$(find ios/build/Build/Products -name "Daikm.app" -path "*iphonesimulator*" | head -1)
DEV=$(xcrun simctl list devices available -j | python3 -c "
import json,sys
d=json.load(sys.stdin)['devices'];c=[x for r in d for x in d[r] if 'iOS' in r]
p=[x for x in c if x['name']=='iPhone 16 Pro Max'] or [x for x in c if 'Pro Max' in x['name']] or c
print(p[-1]['udid'])")
echo "device $DEV app $APP"
xcrun simctl boot "$DEV" || true
xcrun simctl bootstatus "$DEV" -b
xcrun simctl status_bar "$DEV" override --time "9:41" --batteryState charged --batteryLevel 100 --cellularBars 4 --wifiBars 3 || true
xcrun simctl install "$DEV" "$APP"
shot(){ # name route lang
  xcrun simctl terminate "$DEV" com.daikm.app >/dev/null 2>&1 || true
  xcrun simctl launch "$DEV" com.daikm.app -shot "$2" -shotLang "$3" >/dev/null
  sleep 10
  xcrun simctl io "$DEV" screenshot "$OUT/$3-$1.png" >/dev/null && echo "ok $3-$1"
}
for L in ku ar en; do
  shot 1-home '{"n":"home"}' $L
  shot 2-prayer '{"n":"prayer"}' $L
  shot 3-quran '{"n":"surah","s":36}' $L
  shot 4-learn '{"n":"learn","f":2}' $L
  shot 5-tasbih '{"n":"tasbih"}' $L
  shot 6-kids '{"n":"kids"}' $L
done
