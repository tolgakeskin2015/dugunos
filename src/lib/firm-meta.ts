/** Firma sayfasının Google açıklaması: firmanın kendi yazısı yeterince uzunsa o, değilse sayfada gerçekten bulunan bilgilerle tamamlanır. */
export function firmMetaDescription(f: { name: string; category: string; district: string; city: string; description?: string | null }): string {
  const own = f.description?.replace(/\s+/g, " ").trim() ?? "";
  if (own.length > 160) return `${own.slice(0, 159).replace(/\s+\S*$/, "").replace(/[\s,;:.–-]+$/, "")}…`;
  if (own.length >= 70) return own;
  const rest = `${f.name}, ${f.district}/${f.city}: ${f.category.toLocaleLowerCase("tr")} hizmeti. Hizmetleri inceleyin, tarih sorun, ücretsiz teklif isteyin.`;
  return own ? `${own.replace(/[.!?…]*$/, "")}. ${rest}` : rest;
}
