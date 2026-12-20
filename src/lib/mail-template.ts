import { BRAND } from "@/lib/brand";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Düz metin e-postayı kurumsal kimlikli HTML'e sarar (logo, renkler, alt bilgi).
 * Metin olduğu gibi kalır; yalnızca bağlantılar tıklanabilir yapılır. E-posta istemcileri SVG göstermediği için PNG logo kullanılır.
 */
export function brandedMailHtml(text: string, subject: string, appUrl: string) {
  const c = BRAND.colors;
  const base = appUrl.replace(/\/$/, "");
  const body = esc(text)
    .replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${u}" style="color:${c.pink};font-weight:600;text-decoration:none;word-break:break-all">${u}</a>`)
    .replace(/\n/g, "<br>");
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:${c.background};font-family:Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:${c.ink}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.background};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${c.white};border-radius:16px;overflow:hidden;border:1px solid ${c.line}">
<tr><td style="padding:24px 28px;border-bottom:1px solid ${c.powder}"><a href="${base}/"><img src="${base}/brand/logo-primary.png" width="150" height="36" alt="${BRAND.name}" style="display:block;border:0;height:36px;width:auto"></a></td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.65;color:${c.ink}">${body}</td></tr>
<tr><td style="padding:18px 28px;background:${c.plum};color:${c.powder};font-size:12px;line-height:1.5"><strong style="font-family:Poppins,Inter,Arial,sans-serif;color:${c.white}">${BRAND.slogan}</strong><br><a href="${base}/" style="color:${c.powder};text-decoration:none">${BRAND.domain}</a></td></tr>
</table></td></tr></table></body></html>`;
}
