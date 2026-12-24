// Uygulamanın içindeki sayfaya bağlanıp telefon eklentilerinin siteden gerçekten çağrılabildiğini denetler.
import { execFileSync } from "node:child_process";

const adb = `${process.env.ANDROID_HOME}/platform-tools/adb`;
const sh = (...a) => execFileSync(adb, a, { encoding: "utf8" });
const pid = sh("shell", "pidof", "com.dugunos.app").trim();
sh("forward", "tcp:9333", `localabstract:webview_devtools_remote_${pid}`);
const [page] = (await (await fetch("http://127.0.0.1:9333/json")).json()).filter((t) => t.type === "page");
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((ok, bad) => ((ws.onopen = ok), (ws.onerror = bad)));
let id = 0;
const run = (expression) =>
  new Promise((resolve) => {
    const n = ++id;
    const on = (m) => {
      const d = JSON.parse(m.data);
      if (d.id !== n) return;
      ws.removeEventListener("message", on);
      resolve(d.result?.result?.value ?? d.result);
    };
    ws.addEventListener("message", on);
    ws.send(JSON.stringify({ id: n, method: "Runtime.evaluate", params: { expression, awaitPromise: true, returnByValue: true } }));
  });
const out = await run(`(async () => {
  const c = window.Capacitor, call = (p, m, o = {}) => c.nativePromise(p, m, o).catch((e) => "HATA " + (e.message ?? e));
  await call("Preferences", "set", { key: "deneme", value: "tamam" });
  return JSON.stringify({ adres: location.href, uygulama: document.documentElement.dataset.app ?? null, altMenu: !!document.querySelector(".app-tabs"),
    sakla: await call("Preferences", "get", { key: "deneme" }), bildirim: await call("Dugun", "pushConfigured"),
    dosya: await call("Filesystem", "writeFile", { path: "paylas/a.txt", data: "YQ==", directory: "CACHE", recursive: true }),
    eklentiler: (c.PluginHeaders ?? []).map((p) => p.name) });
})()`);
console.log(out);
const plan = { v: 1, savedAt: new Date().toISOString(), title: "Elif & Ahmet", subtitle: "20 Haziran 2027 Pazar · 19:00", date: "2027-06-20", sections: [{ title: "Düğün günü akışı", items: [{ time: "08:00", title: "Kuaför ve makyaj", detail: "Gelin" }, { time: "19:00", title: "Nikâh / tören", detail: "Salon" }] }], phones: [{ name: "Örnek Salon", phone: "0212 000 00 00" }] };
console.log(await run(`window.Capacitor.nativePromise("Preferences", "set", { key: "cevrimdisi-plan", value: ${JSON.stringify(JSON.stringify(plan))} }).then(() => "plan yazıldı")`));
// Bildirim adresi alınabiliyor mu? Adresin kendisi günlüğe yazılmaz (depo herkese açık)
const push = await run(`window.Capacitor.nativePromise("FirebaseMessaging", "getToken", {}).then((r) => "adres uzunluğu " + r.token.length, (e) => "HATA " + e.message)`);
console.log("bildirim:", push);
ws.close();
const r = JSON.parse(out);
if (!r.adres.startsWith("https://dugunos.com/") || r.uygulama !== "android" || !r.altMenu) throw new Error("Site uygulama görünümünde açılmadı: " + r.adres);
if (!r.bildirim?.value || !String(push).startsWith("adres")) throw new Error("Telefon bildirim adresi alamadı");
if (r.sakla?.value !== "tamam" || !r.dosya?.uri) process.exit(1);
