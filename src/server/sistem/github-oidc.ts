import "server-only";

/**
 * Siteyi çağıran GitHub iş akışının (haftalık rapor, fotoğraf kopyaları, firma rehberi) kimliğini doğrular. GitHub her çalışmaya kısa ömürlü,
 * imzalı bir belge verir; böylece hiçbir yerde kalıcı şifre saklanmaz.
 */
const ISSUER = "https://token.actions.githubusercontent.com";
type Workflow = { audience: string; file: string };
const REPORT_WORKFLOW: Workflow = { audience: "dugunos-haftalik-rapor", file: "haftalik-rapor.yml" };
export const PHOTO_WORKFLOW: Workflow = { audience: "dugunos-fotograf-kopyalari", file: "fotograf-kopyalari.yml" };
export const DIRECTORY_WORKFLOW: Workflow = { audience: "dugunos-firma-rehberi", file: "firma-rehberi.yml" };
const REPOSITORY_ID = "1499317573";

type Jwk = JsonWebKey & { kid?: string };
const json = (part: string) => JSON.parse(Buffer.from(part, "base64url").toString("utf8")) as Record<string, unknown>;

let cached: { keys: Jwk[]; at: number } | null = null;

/** Anahtarlar 10 dakika bellekte tutulur: fotoğraf işi arka arkaya çok istek gönderir. */
async function githubKeys(kid: unknown): Promise<Jwk[]> {
  if (cached && Date.now() - cached.at < 600_000 && cached.keys.some((k) => k.kid === kid)) return cached.keys;
  const res = await fetch(`${ISSUER}/.well-known/jwks`, { cache: "no-store" });
  if (!res.ok) throw new Error(`GitHub anahtarları alınamadı: ${res.status}`);
  cached = { keys: ((await res.json()) as { keys: Jwk[] }).keys, at: Date.now() };
  return cached.keys;
}

export const verifyReportToken = (token: string) => verifyWorkflowToken(token, REPORT_WORKFLOW);

/** Belge yalnızca bu deponun main dalındaki, adı verilen iş akışına aitse geçerlidir. */
export async function verifyWorkflowToken(token: string, workflow: Workflow, now = Date.now()): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  let header: Record<string, unknown>, claims: Record<string, unknown>;
  try {
    [header, claims] = [json(parts[0]), json(parts[1])];
  } catch {
    return false;
  }
  const t = now / 1000;
  const valid =
    header.alg === "RS256" &&
    claims.iss === ISSUER &&
    claims.aud === workflow.audience &&
    claims.repository_id === REPOSITORY_ID &&
    claims.ref === "refs/heads/main" &&
    claims.workflow_ref === `tolgakeskin2015/dugunos/.github/workflows/${workflow.file}@refs/heads/main` &&
    typeof claims.exp === "number" && claims.exp > t &&
    typeof claims.nbf === "number" && claims.nbf <= t + 60;
  if (!valid) return false;
  const jwk = (await githubKeys(header.kid)).find((k) => k.kid === header.kid);
  if (!jwk) return false;
  const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  return crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, Buffer.from(parts[2], "base64url"), Buffer.from(`${parts[0]}.${parts[1]}`));
}

/** Raporu yalnızca isteyenin açabileceği şekilde kapatır: GitHub günlükleri herkese açıktır. */
export async function sealFor(publicKeyBase64: string, value: unknown) {
  const pub = await crypto.subtle.importKey("spki", Buffer.from(publicKeyBase64, "base64"), { name: "RSA-OAEP", hash: "SHA-256" }, false, ["encrypt"]);
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aes = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
  const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, new TextEncoder().encode(JSON.stringify(value)));
  const key = await crypto.subtle.encrypt({ name: "RSA-OAEP" }, pub, raw);
  const b64 = (b: ArrayBuffer | Uint8Array) => Buffer.from(b as ArrayBuffer).toString("base64");
  return { key: b64(key), iv: b64(iv), data: b64(data) };
}
