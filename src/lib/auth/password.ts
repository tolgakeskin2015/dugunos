import "server-only";
import { DUMMY_HASH, hashPasswordRaw, verifyPasswordRaw } from "./password-hash";

export { DUMMY_HASH };

export function hashPassword(password: string) {
  return hashPasswordRaw(password);
}

export async function verifyPassword(hashed: string, password: string) {
  try {
    return await verifyPasswordRaw(hashed, password);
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
