const MAP: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };

export function trLower(s: string) {
  return s.replace(/I/g, "ı").replace(/İ/g, "i").toLocaleLowerCase("tr-TR");
}

export function slugify(input: string): string {
  return trLower(input)
    .replace(/[çğıöşüâîû]/g, (c) => MAP[c] ?? c)
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 160);
}
