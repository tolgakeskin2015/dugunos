import "server-only";
import { hash, verify } from "@node-rs/argon2";

// OWASP önerisi: Argon2id, m=19 MiB, t=2, p=1
const OPTS = { memoryCost: 19456, timeCost: 2, parallelism: 1 } as const;

export function hashPassword(password: string) {
  return hash(password, OPTS);
}

export async function verifyPassword(hashed: string, password: string) {
  try {
    return await verify(hashed, password);
  } catch {
    return false;
  }
}

/** En az 10 karakter, harf ve rakam içermeli. */
export function passwordProblems(pw: string): string | null {
  if (pw.length < 10) return "Şifre en az 10 karakter olmalıdır.";
  if (pw.length > 128) return "Şifre en fazla 128 karakter olabilir.";
  if (!/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(pw) || !/\d/.test(pw)) return "Şifre en az bir harf ve bir rakam içermelidir.";
  return null;
}
