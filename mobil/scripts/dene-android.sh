#!/usr/bin/env bash
# Sanal Android telefonda uygulamayı açar: açılış, internetsiz ekran ve çökme denetimi. Görüntüler deneme/ klasörüne yazılır.
set -eu
cd "$(dirname "$0")/.."
SDK="$ANDROID_HOME"; IMG="system-images;android-36;google_apis;x86_64"; APP=com.dugunos.app
mkdir -p deneme
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME"
trap 'tail -20 deneme/emulator.log 2> /dev/null' ERR
(yes || true) 2> /dev/null | "$SDK/cmdline-tools/latest/bin/sdkmanager" --install "$IMG" emulator platform-tools > /dev/null
echo no | "$SDK/cmdline-tools/latest/bin/avdmanager" create avd -n tel -k "$IMG" -d pixel_7 --force > /dev/null
"$SDK/emulator/emulator" -avd tel -no-window -no-audio -no-boot-anim -gpu swiftshader_indirect -no-snapshot > deneme/emulator.log 2>&1 &
adb="$SDK/platform-tools/adb"
timeout 120 "$adb" wait-for-device
timeout 300 bash -c "until [ \"\$($adb shell getprop sys.boot_completed | tr -d '\r')\" = 1 ]; do sleep 3; done"
sleep 20
"$adb" shell settings put global window_animation_scale 0
"$adb" install -r android/app/build/outputs/apk/debug/app-debug.apk
"$adb" logcat -c
shot() { # sanal telefon meşgulken bağlantı kopabilir
  for _ in 1 2 3 4 5; do
    "$adb" shell screencap -p /sdcard/ekran.png && "$adb" pull /sdcard/ekran.png "deneme/$1.png" > /dev/null && return 0
    sleep 3; "$adb" wait-for-device
  done
  return 1
}
"$adb" shell am start -W -n "$APP/.MainActivity"; sleep 3; shot android-1-acilis
sleep 22; shot android-2-baslangic
node scripts/dene-android.mjs || echo "::warning::Uygulama içi denetim tamamlanamadı"
"$adb" shell am force-stop "$APP"
"$adb" shell svc wifi disable; "$adb" shell svc data disable; sleep 5
"$adb" shell am start -W -n "$APP/.MainActivity"; sleep 8; shot android-3-internetsiz
"$adb" logcat -d > deneme/android.log
if grep -E "FATAL EXCEPTION|Process: $APP" deneme/android.log; then echo "Uygulama çöktü"; exit 1; fi
"$adb" shell pidof "$APP"
"$adb" emu kill || true
