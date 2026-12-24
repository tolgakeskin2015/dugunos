#!/usr/bin/env bash
# Sanal iPhone'da uygulamayı açar ve ekran görüntüsü alır.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p deneme
APP=derleme/Build/Products/Debug-iphonesimulator/App.app
ID=$(xcrun simctl list devices available -j | python3 -c "
import json, sys
d = [x for r, v in sorted(json.load(sys.stdin)['devices'].items()) if 'iOS' in r for x in v if x['name'].startswith('iPhone')]
pro = [x for x in d if 'Pro' in x['name'] and 'Max' not in x['name']] or d
print(pro[-1]['udid'])")
xcrun simctl boot "$ID" || true
xcrun simctl bootstatus "$ID" -b > /dev/null
xcrun simctl status_bar "$ID" override --time 9:41 --batteryState charged --batteryLevel 100
xcrun simctl install "$ID" "$APP"
xcrun simctl launch "$ID" com.dugunos.app
sleep 3; xcrun simctl io "$ID" screenshot deneme/ios-1-acilis.png
sleep 25; xcrun simctl io "$ID" screenshot deneme/ios-2-baslangic.png
xcrun simctl spawn "$ID" launchctl list | grep com.dugunos.app
xcrun simctl spawn "$ID" log show --last 2m --predicate 'process == "App"' --style compact > deneme/ios.log || true
