import type { CapacitorConfig } from "@capacitor/cli";

const VERSION = "1.0.0";

/**
 * Uygulama, telefonun içindeki www/index.html ile açılır ve internet varsa dugunos.com/uygulama'ya geçer.
 * Bağlantı kurulamazsa www/hata.html, telefonda saklanan planı gösterir.
 * Site uygulamayı tarayıcı kimliğindeki "DugunOSApp/<sürüm> (<platform>)" ekinden tanır (src/lib/native-app.ts).
 */
const config: CapacitorConfig = {
  appId: "com.dugunos.app",
  appName: "DüğünOS",
  webDir: "www",
  backgroundColor: "#ffffff",
  loggingBehavior: "debug",
  server: { allowNavigation: ["dugunos.com"], errorPath: "hata.html" },
  android: { appendUserAgent: `DugunOSApp/${VERSION} (android)` },
  ios: { appendUserAgent: `DugunOSApp/${VERSION} (ios)` },
  plugins: {
    SystemBars: { style: "LIGHT", insetsHandling: "native" },
    SplashScreen: { launchAutoHide: true, launchShowDuration: 400, launchFadeOutDuration: 200, backgroundColor: "#ffffff" },
    FirebaseMessaging: { presentationOptions: ["banner", "list", "sound", "badge"] },
  },
};

export default config;
