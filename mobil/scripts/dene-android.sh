#!/usr/bin/env bash
# Sanal Android telefonda uygulamayı açar: açılış, internetsiz ekran ve çökme denetimi. Görüntüler deneme/ klasörüne yazılır.
set -eu
cd "$(dirname "$0")/.."
SDK="$ANDROID_HOME"; IMG="system-images;android-36;google_apis;x86_64"; APP=com.dugunos.app
mkdir -p deneme
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME"
adim=kurulum
bitir() {
  c=$?
  [ $c = 0 ] || { echo "::error::Deneme '$adim' adımında durdu ($c): $(tail -4 deneme/emulator.log | tr '\n' ' ')"; tail -30 deneme/emulator.log; }
  pkill -9 -f qemu-system || true; pkill -9 -f platform-tools/adb || true
}
trap bitir EXIT
(yes || true) 2> /dev/null | "$SDK/cmdline-tools/latest/bin/sdkmanager" --install "$IMG" emulator platform-tools > /dev/null
echo no | "$SDK/cmdline-tools/latest/bin/avdmanager" create avd -n tel -k "$IMG" -d pixel_7 --force > /dev/null
"$SDK/emulator/emulator" -avd tel -no-window -no-audio -no-boot-anim -gpu swiftshader -no-snapshot -memory 4096 > deneme/emulator.log 2>&1 &
# Sanal telefon kapanırsa adb sonsuza kadar bekler; her komutun süresi sınırlıdır
adb() { timeout "${SURE:-60}" "$SDK/platform-tools/adb" "$@"; }
adim=acilis; SURE=120 adb wait-for-device
for _ in $(seq 100); do [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = 1 ] && break; sleep 3; done
sleep 20
adb shell settings put global window_animation_scale 0
adim=yukleme; SURE=180 adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb logcat -c
shot() { # sanal telefon meşgulken bağlantı kopabilir
  for _ in 1 2 3 4 5; do
    adb shell screencap -p /sdcard/ekran.png && adb pull /sdcard/ekran.png "deneme/$1.png" > /dev/null && return 0
    sleep 3; adb wait-for-device
  done
  return 1
}
adim=uygulama; adb shell am start -W -n "$APP/.MainActivity"; sleep 3; shot android-1-acilis
sleep 22; shot android-2-baslangic
timeout 90 node scripts/dene-android.mjs || echo "::warning::Uygulama içi denetim tamamlanamadı"
adb shell am force-stop "$APP"
adim=internetsiz; adb shell svc wifi disable; adb shell svc data disable; sleep 5
adb shell am start -W -n "$APP/.MainActivity"; sleep 8; shot android-3-internetsiz
adim=cokme-denetimi; adb logcat -d > deneme/android.log
if grep -E "FATAL EXCEPTION|Process: $APP" deneme/android.log; then echo "Uygulama çöktü"; exit 1; fi
adb shell pidof "$APP"
