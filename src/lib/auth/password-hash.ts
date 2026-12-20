import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

/**
 * Şifre özeti: scrypt (node:crypto). Hem Node.js'te hem Cloudflare Workers'ta çalışır;
 * yerel (native) modül gerektirmez. OWASP önerisi: N=2^14, r=8, p=5 (~16 MiB bellek).
 * Biçim: scrypt$<log2N>$<r>$<p>$<tuz base64>$<özet base64>. Parametreler özetle saklanır,
 * böylece ileride yükseltilebilir.
 */
const LOG_N = 14;
const R = 8;
const P = 5;
const KEY_LEN = 32;

function derive(password: string, salt: Buffer, logN: number, r: number, p: number, keyLen: number) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, keyLen, { N: 2 ** logN, r, p, maxmem: 64 * 1024 * 1024 }, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

export async function hashPasswordRaw(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, LOG_N, R, P, KEY_LEN);
  return ["scrypt", LOG_N, R, P, salt.toString("base64"), key.toString("base64")].join("$");
}

export async function verifyPasswordRaw(hashed: string, password: string) {
  const parts = hashed.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [logN, r, p] = parts.slice(1, 4).map(Number);
  if (![logN, r, p].every(Number.isInteger) || logN < 10 || logN > 20 || r < 1 || r > 32 || p < 1 || p > 16) return false;
  const salt = Buffer.from(parts[4], "base64");
  const expected = Buffer.from(parts[5], "base64");
  if (salt.length < 8 || expected.length < 16) return false;
  const key = await derive(password, salt, logN, r, p, expected.length);
  return timingSafeEqual(key, expected);
}

/** Kullanıcı bulunamadığında da aynı süreyi harcamak için sabit bir özet. */
export const DUMMY_HASH = ["scrypt", 14, 8, 5, "c29tZXNhbHRzb21lc2FsdA==", "7oZ1n2kmbVgJtM3zYw6m4w7oZ1n2kmbVgJtM3zYw6m4="].join("$");
