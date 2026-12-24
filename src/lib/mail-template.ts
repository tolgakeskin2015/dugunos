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

const linkify = (s: string, color: string) => esc(s).replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${u}" style="color:${color}">${u}</a>`).replace(/\n/g, "<br>");

/** Panelden elle yazılan kurumsal yazışma: sade gövde, altında logolu imza ve (yanıtsa) önceki ileti. */
export function correspondenceHtml(o: { text: string; signature: string; quote?: string; appUrl: string }) {
  const c = BRAND.colors;
  const base = o.appUrl.replace(/\/$/, "");
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:16px;background:#fff;font-family:Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${c.ink}">
<div style="max-width:680px">${linkify(o.text, c.pink)}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;border-top:1px solid ${c.line};padding-top:16px"><tr><td style="padding-top:16px;font-size:14px;line-height:1.5;color:${c.ink}">
${o.signature ? `<div style="margin-bottom:10px">${linkify(o.signature, c.pink)}</div>` : ""}<a href="${base}/"><img src="${base}/brand/logo-primary.png" width="125" height="30" alt="${BRAND.name}" style="display:block;border:0;height:30px;width:auto"></a>
<div style="margin-top:6px;font-size:12px;color:${c.muted}"><a href="${base}/" style="color:${c.muted};text-decoration:none">${BRAND.domain}</a></div></td></tr></table>
${o.quote ? `<blockquote style="margin:24px 0 0;padding-left:12px;border-left:3px solid ${c.powder};color:${c.muted};font-size:14px">${linkify(o.quote.replace(/^> ?/gm, ""), c.muted)}</blockquote>` : ""}</div></body></html>`;
}

/**
 * Firma davet e-postası: üstte görsel davetiye (tıklanınca kişiye özel sayfa), altında metin,
 * buton ve abonelikten çıkış bağlantısı (KVKK / ticari ileti). Görsel yüklenince "açıldı" sayılır.
 */
export function vendorInviteMailHtml(o: { subject: string; appUrl: string; url: string; imageUrl: string; optoutUrl: string; greeting: string; intro: string; benefits: { title: string; text: string }[]; cta: string; senderLine?: string; benefitsTitle?: string; reason?: string }) {
  const c = BRAND.colors;
  const base = o.appUrl.replace(/\/$/, "");
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(o.subject)}</title></head>
<body style="margin:0;padding:0;background:${c.background};font-family:Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:${c.ink}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.background};padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${c.white};border-radius:16px;overflow:hidden;border:1px solid ${c.line}">
<tr><td><a href="${o.url}"><img src="${o.imageUrl}" width="600" alt="${esc(o.subject)}" style="display:block;width:100%;height:auto;border:0"></a></td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.65;color:${c.ink}">
<p style="margin:0 0 12px">${esc(o.greeting)}</p>
<p style="margin:0 0 16px">${esc(o.intro)}</p>
<p style="margin:0 0 8px;font-weight:700;color:${c.plum}">${esc(o.benefitsTitle ?? "Neden DüğünOS?")}</p>
<ul style="margin:0 0 22px;padding-left:20px">${o.benefits.map((b) => `<li style="margin:0 0 4px"><strong>${esc(b.title)}</strong> ${esc(b.text)}</li>`).join("")}</ul>
<a href="${o.url}" style="display:inline-block;background:${c.pink};color:#fff;font-weight:600;text-decoration:none;padding:14px 28px;border-radius:999px">${esc(o.cta)}</a>
<p style="margin:16px 0 0;font-size:13px;color:${c.muted}">Bağlantı açılmazsa: <a href="${o.url}" style="color:${c.pink};word-break:break-all">${o.url}</a></p>
</td></tr>
<tr><td style="padding:18px 28px;background:${c.plum};color:${c.powder};font-size:12px;line-height:1.6"><strong style="font-family:Poppins,Inter,Arial,sans-serif;color:${c.white}">${BRAND.slogan}</strong> · <a href="${base}/" style="color:${c.powder};text-decoration:none">${BRAND.domain}</a><br>
${o.reason ?? "Bu davet, işletmenizi DüğünOS'a eklemeniz için tek seferlik gönderildi."} Benzer davetleri almak istemiyorsanız <a href="${o.optoutUrl}" style="color:${c.white};text-decoration:underline">abonelikten çıkın</a>. <a href="${base}/yasal/kvkk-aydinlatma-metni" style="color:${c.powder}">KVKK Aydınlatma Metni</a>${o.senderLine ? `<br>${esc(o.senderLine)}` : ""}</td></tr>
</table></td></tr></table></body></html>`;
}

/** Firmanın kendi müşterisine (çifte) gönderdiği davet e-postası. Kimin, neden gönderdiği altta açıkça yazar. */
export function customerInviteMailHtml(o: Omit<Parameters<typeof vendorInviteMailHtml>[0], "senderLine" | "benefitsTitle" | "reason"> & { firmName: string; firmUrl: string }) {
  return vendorInviteMailHtml({
    ...o,
    benefitsTitle: "Ücretsiz neler yapabilirsiniz?",
    reason: `Bu daveti, müşterisi olduğunuz <a href="${o.firmUrl}" style="color:${BRAND.colors.white}">${esc(o.firmName)}</a> gönderdi.`,
  });
}
