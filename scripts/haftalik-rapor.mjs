// Canlı sitenin haftalık özetini alır: tek kullanımlık anahtar üretir, "Haftalık rapor" iş akışını
// başlatır, şifreli çıktıyı açıp ekrana yazar. Gereken: yetkili `gh`. Kullanım: node scripts/haftalik-rapor.mjs
import { execFileSync } from "node:child_process";
import { constants, createDecipheriv, generateKeyPairSync, privateDecrypt } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";

const REPO = "repos/tolgakeskin2015/dugunos";
const gh = (...args) => execFileSync("gh", ["api", ...args], { encoding: "utf8", maxBuffer: 64e6 });
const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 3072 });
const spki = publicKey.export({ type: "spki", format: "der" }).toString("base64");

const runs = () => JSON.parse(gh(`${REPO}/actions/workflows/haftalik-rapor.yml/runs?event=workflow_dispatch&per_page=5`)).workflow_runs;
const before = new Set(runs().map((r) => r.id));
gh("-X", "POST", `${REPO}/actions/workflows/haftalik-rapor.yml/dispatches`, "-f", "ref=main", "-f", `inputs[public_key]=${spki}`);

let run;
for (let i = 0; i < 40 && run?.status !== "completed"; i++) {
  await sleep(5000);
  run = runs().find((r) => !before.has(r.id));
}
if (run?.status !== "completed") throw new Error("İş akışı 200 saniyede bitmedi");
const job = JSON.parse(gh(`${REPO}/actions/runs/${run.id}/jobs`)).jobs[0];
const log = gh(`${REPO}/actions/jobs/${job.id}/logs`);
const line = /RAPOR:([A-Za-z0-9+/=]{100,})/.exec(log)?.[1];
if (!line) throw new Error(`Rapor alınamadı (${run.conclusion}): ${run.html_url}`);

const sealed = JSON.parse(Buffer.from(line, "base64").toString("utf8"));
const key = privateDecrypt({ key: privateKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" }, Buffer.from(sealed.key, "base64"));
const data = Buffer.from(sealed.data, "base64");
const d = createDecipheriv("aes-256-gcm", key, Buffer.from(sealed.iv, "base64"));
d.setAuthTag(data.subarray(-16));
console.log(JSON.stringify(JSON.parse(Buffer.concat([d.update(data.subarray(0, -16)), d.final()]).toString("utf8")), null, 2));
