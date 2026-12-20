/** schema.org BreadcrumbList. Son öğe (bulunulan sayfa) bağlantısız olabilir; Google buna izin verir. */
export function breadcrumbJsonLd(items: { label: string; href?: string }[], baseUrl: string) {
  const base = baseUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: it.href.startsWith("http") ? it.href : `${base}${it.href.startsWith("/") ? "" : "/"}${it.href}` } : {}),
    })),
  };
}

/** JSON-LD'yi <script> içine güvenle yerleştirir ("</script>" kaçışı). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
