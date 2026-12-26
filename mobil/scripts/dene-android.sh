#!/usr/bin/env bash
# Sanal Android telefonda uygulamayı açar: açılış, internetsiz ekran ve çökme denetimi. Görüntüler deneme/ klasörüne yazılır.
set -eu
cd "$(dirname "$0")/.."
SDK="$ANDROID_HOME"; IMG="system-images;android-34;google_apis;x86_64"; APP=com.dugunos.app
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
"$SDK/emulator/emulator" -avd tel -no-window -no-audio -no-boot-anim -gpu swangle_indirect -no-snapshot -memory 4096 > deneme/emulator.log 2>&1 &
# swangle: varsayılan çizici (SwiftShader GLES) ekran kartı olmayan makinede WebView açılınca çöküyor
# Sanal telefon kapanırsa adb sonsuza kadar bekler; her komutun süresi sınırlıdır
adb() { timeout "${SURE:-120}" "$SDK/platform-tools/adb" "$@"; }
adim=acilis; SURE=120 adb wait-for-device
for _ in $(seq 100); do [ "$(adb shell getprop sys.boot_completed | tr -d '\r')" = 1 ] && break; sleep 3; done
sleep 20
adb shell settings put global window_animation_scale 0
adim=yukleme; SURE=180 adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell pm grant "$APP" android.permission.POST_NOTIFICATIONS
adb logcat -c
shot() { # sanal telefon meşgulken bağlantı kopabilir
  for _ in 1 2 3 4 5; do
    adb shell screencap -p /sdcard/ekran.png && adb pull /sdcard/ekran.png "deneme/$1.png" > /dev/null && return 0
    sleep 3; adb wait-for-device
  done
  return 1
}
adim=uygulama; adb shell am start -n "$APP/.MainActivity"; sleep 6; shot android-1-acilis
sleep 40; shot android-2-baslangic
adim=uygulama-ici; timeout 90 node scripts/dene-android.mjs
adb shell am force-stop "$APP"
adim=internetsiz; adb shell svc wifi disable; adb shell svc data disable; sleep 5
adb shell am start -n "$APP/.MainActivity"; sleep 20; shot android-3-internetsiz
adim=cokme-denetimi
acik_mi() {
  adb shell pidof "$APP" && return 0
  # Yeni açılmış sanal telefonda Google Play hizmetleri kendini yenileyip yeniden başlar; Android o sırada ona bağlı
  # uygulamaları da kapatır ("depends on provider com.google.android.gms"). Yalnızca bu neden yazıyorsa yeniden açılır.
  adb logcat -d | grep -E "Killing [0-9]+:$APP|am_kill.*$APP|Process $APP .*has died" | tail -5 | tee deneme/kapanma.txt
  if [ "${1:-}" != son ] && grep -q "depends on provider com.google.android.gms" deneme/kapanma.txt; then
    echo "Google Play hizmetleri yeniden başladığı için kapandı; yeniden açılıyor"
    sleep 15; adb shell am start -n "$APP/.MainActivity"; sleep 15; acik_mi son; return
  fi
  echo "Uygulama ekranda değil; telefonun günlüğü:"
  adb logcat -d | grep -E "ActivityManager|ActivityTaskManager|AndroidRuntime|DEBUG|com.dugunos.app|Zygote|lowmemorykiller" | grep -vi token | tail -60 | cut -c1-300
  return 1
}
acik_mi
# İnternetsiz açılış bir denemede kapanmıştı; tekrar tekrar açılır
for i in 1 2 3 4; do
  adb shell am force-stop "$APP"; sleep 1
  adb shell am start -n "$APP/.MainActivity"; sleep 12; echo "internetsiz açılış $i"; acik_mi
done
adb logcat -d > deneme/android.log
if grep -E "FATAL EXCEPTION|Process: $APP" deneme/android.log; then echo "Uygulama çöktü"; exit 1; fi
