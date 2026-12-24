/** Telefon uygulaması, tarayıcı kimliğinin sonuna "DugunOSApp/<sürüm> (android|ios)" ekler (mobil/capacitor.config.ts). */
const MARK = /DugunOSApp\/([\d.]+) \((android|ios)\)/;
export type NativeApp = { version: string; platform: "android" | "ios" };

export function parseNativeApp(userAgent: string | null | undefined): NativeApp | null {
  const m = userAgent?.match(MARK);
  return m ? { version: m[1], platform: m[2] as NativeApp["platform"] } : null;
}

/** Sayfa çizilmeden <html data-app="android|ios"> yazar; uygulamaya özel görünüm (globals.css, app: öneki) buna bağlıdır. */
export const NATIVE_APP_SCRIPT = `(function(){var m=navigator.userAgent.match(/DugunOSApp\\/[\\d.]+ \\((android|ios)\\)/);if(m)document.documentElement.dataset.app=m[1]})()`;
