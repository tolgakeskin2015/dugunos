import "server-only";
import { createHash } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { accountingConnections } from "@/db/schema";
import type { InternetSale, InvoiceLine } from "@/lib/accounting";
import { decrypt, encrypt } from "@/lib/crypto";
import { env } from "@/lib/env";

/**
 * Paraşüt bağlantısı (OAuth 2, authorization code + PKCE) ve fatura işlemleri.
 * Belgeler: https://devhub.parasut.com/oauth-rehberi ve https://apidocs.parasut.com
 */
const ID = "https://id.parasut.com/realms/parasut/protocol/openid-connect";
const API = "https://api.parasut.com/v4";
export const PARASUT = "parasut";
export const parasutRedirectUri = () => `${env.APP_URL.replace(/\/$/, "")}/yonetim/muhasebe/baglan/donus`;

/**
 * rejected: istek kesin olarak işlenmedi. auth: hesap yeniden bağlanmalı. transient: sonra yeniden denenebilir.
 * Ne rejected ne de başarılı olan bir kayıt isteğinin sonucu bilinmiyor demektir; körlemesine yinelenmez.
 */
export class ParasutError extends Error {
  constructor(
    message: string,
    readonly opts: { rejected?: boolean; auth?: boolean; transient?: boolean; status?: number } = {},
  ) {
    super(message);
  }
}

type Tokens = { access: string; refresh: string; expiresAt: number };

export function parasutAuthUrl(clientId: string, state: string, verifier: string) {
  const q = new URLSearchParams({
    client_id: clientId,
    redirect_uri: parasutRedirectUri(),
    response_type: "code",
    scope: "openid offline_access",
    state,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
    kc_idp_hint: "parasut",
  });
  return `${ID}/auth?${q}`;
}

async function tokenRequest(params: Record<string, string>, previousRefresh?: string): Promise<Tokens> {
  let res: Response;
  try {
    res = await fetch(`${ID}/token`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" }, body: new URLSearchParams(params), signal: AbortSignal.timeout(20_000) });
  } catch {
    throw new ParasutError("Paraşüt'e ulaşılamadı.", { transient: true });
  }
  const body = (await res.json().catch(() => null)) as { access_token?: string; refresh_token?: string; expires_in?: number; error?: string } | null;
  const refresh = body?.refresh_token ?? previousRefresh;
  if (res.ok && body?.access_token && refresh) return { access: body.access_token, refresh, expiresAt: Date.now() + (body.expires_in ?? 300) * 1000 };
  if (body?.error === "invalid_client" || body?.error === "unauthorized_client") throw new ParasutError("Paraşüt uygulama kimliği ya da gizli anahtarı kabul etmedi.", { auth: true, rejected: true });
  if (body?.error === "invalid_grant") throw new ParasutError("Paraşüt izninin süresi dolmuş. Hesabı yeniden bağlayın.", { auth: true, rejected: true });
  throw new ParasutError("Paraşüt oturum isteğini kabul etmedi.", { transient: res.status >= 500 || res.status === 429, status: res.status });
}

export function exchangeCode(clientId: string, secret: string, code: string, verifier: string) {
  return tokenRequest({ grant_type: "authorization_code", client_id: clientId, client_secret: secret, code, redirect_uri: parasutRedirectUri(), code_verifier: verifier });
}

export async function getConnection() {
  const [c] = await db.select().from(accountingConnections).where(eq(accountingConnections.provider, PARASUT)).limit(1);
  return c ?? null;
}

const setConnection = (v: Partial<typeof accountingConnections.$inferInsert>) => db.update(accountingConnections).set(v).where(eq(accountingConnections.provider, PARASUT));

/** Geçerli erişim anahtarı. Yenileme anahtarı her kullanımda değiştiği için satır kilitlenir. */
async function accessToken(force = false): Promise<string> {
  try {
    return await db.transaction(async (tx) => {
      const [c] = await tx.select().from(accountingConnections).where(eq(accountingConnections.provider, PARASUT)).for("update");
      if (!c?.tokenEnc) throw new ParasutError("Paraşüt hesabı bağlı değil.", { auth: true, rejected: true });
      const t = JSON.parse(decrypt(c.tokenEnc)) as Tokens;
      if (!force && t.expiresAt > Date.now() + 30_000) return t.access;
      const fresh = await tokenRequest({ grant_type: "refresh_token", client_id: c.clientId, client_secret: decrypt(c.secretEnc), refresh_token: t.refresh }, t.refresh);
      await tx.update(accountingConnections).set({ tokenEnc: encrypt(JSON.stringify(fresh)), tokenAt: new Date() }).where(eq(accountingConnections.provider, PARASUT));
      return fresh.access;
    });
  } catch (e) {
    if (e instanceof ParasutError && e.opts.auth) await setConnection({ status: "error", lastError: e.message });
    throw e;
  }
}

type Resource = { id: string; type: string; attributes: Record<string, unknown>; relationships?: Record<string, { data?: { id: string; type: string } | null }> };
type Doc<T = Resource> = { data: T; included?: Resource[] };

async function call<T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T | null> {
  const send = async (token: string) => {
    try {
      return await fetch(`${API}${path}`, { method, headers: { Authorization: `Bearer ${token}`, Accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}) }, body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(30_000) });
    } catch {
      throw new ParasutError("Paraşüt'ten zamanında yanıt gelmedi.", { transient: true });
    }
  };
  let res = await send(await accessToken());
  if (res.status === 401) res = await send(await accessToken(true));
  if (res.status === 204) return null;
  const json = (await res.json().catch(() => null)) as (T & { errors?: { title?: string; detail?: string }[] }) | null;
  if (res.ok && json) return json;
  const detail = json?.errors?.map((e) => e.detail || e.title).filter(Boolean).join(" ").slice(0, 400);
  if (res.status === 401) {
    const message = "Paraşüt erişimi reddetti. Hesabı yeniden bağlayın.";
    await setConnection({ status: "error", lastError: message });
    throw new ParasutError(message, { auth: true, rejected: true, status: 401 });
  }
  if (res.status === 429) throw new ParasutError("Paraşüt çok sık istek nedeniyle bekletiyor.", { rejected: true, transient: true, status: 429 });
  if (res.status >= 400 && res.status < 500) throw new ParasutError(detail ? `Paraşüt: ${detail}` : `Paraşüt isteği kabul etmedi (${res.status}).`, { rejected: true, status: res.status });
  throw new ParasutError("Paraşüt şu an yanıt vermiyor.", { transient: true, status: res.status });
}

async function base() {
  const c = await getConnection();
  if (!c?.companyId) throw new ParasutError("Paraşüt firma numarası kayıtlı değil.", { auth: true, rejected: true });
  return `/${c.companyId}`;
}
const need = <T,>(v: T | null): T => {
  if (v === null) throw new ParasutError("Paraşüt boş yanıt verdi.", { transient: true });
  return v;
};

/** Kullanıcının erişebildiği firmalar. */
export async function listCompanies(): Promise<{ id: string; name: string }[]> {
  const me = need(await call<Doc>("GET", "/me?include=companies"));
  return (me.included ?? []).filter((x) => x.type === "companies").map((x) => ({ id: x.id, name: String(x.attributes.name ?? x.attributes.legal_name ?? x.id) }));
}
/** Firma numarasına gerçekten erişilebildiğini doğrular. */
export async function checkCompany(companyId: string) {
  await call("GET", `/${companyId}/contacts?page[size]=1`);
}

export type Buyer = { kind: "company" | "person"; name: string; taxNumber: string; taxOffice: string | null; email: string | null; phone: string | null; address: string; city: string; district: string };

export async function findOrCreateContact(b: Buyer): Promise<string> {
  const p = await base();
  const list = need(await call<{ data: Resource[] }>("GET", `${p}/contacts?filter[tax_number]=${encodeURIComponent(b.taxNumber)}&filter[account_type]=customer`));
  const hit = list.data.find((x) => String(x.attributes.tax_number) === b.taxNumber);
  if (hit) return hit.id;
  const attributes = { name: b.name, account_type: "customer", contact_type: b.kind, tax_number: b.taxNumber, tax_office: b.taxOffice ?? undefined, email: b.email ?? undefined, phone: b.phone ?? undefined, address: b.address, city: b.city, district: b.district };
  return need(await call<Doc>("POST", `${p}/contacts`, { data: { type: "contacts", attributes } })).data.id;
}

async function findOrCreateProduct(l: InvoiceLine): Promise<string> {
  const p = await base();
  const list = need(await call<{ data: Resource[] }>("GET", `${p}/products?filter[name]=${encodeURIComponent(l.title)}`));
  const hit = list.data.find((x) => x.attributes.name === l.title);
  if (hit) return hit.id;
  return need(await call<Doc>("POST", `${p}/products`, { data: { type: "products", attributes: { name: l.title, vat_rate: l.vatRate, unit: "Adet", inventory_tracking: false } } })).data.id;
}

export type InvoiceInput = { ref: string; contactId: string; buyer: Buyer; issueDate: string; dueDate: string; lines: InvoiceLine[]; note: string | null };

/** Faturayı oluşturmadan önceki hazırlık (müşteri ve hizmet kayıtları). Yinelenmesi zararsızdır. */
export async function prepareLines(lines: InvoiceLine[]) {
  const ids = new Map<string, string>();
  for (const l of lines) if (!ids.has(l.title)) ids.set(l.title, await findOrCreateProduct(l));
  return ids;
}

export async function createInvoice(i: InvoiceInput, products: Map<string, string>): Promise<string> {
  const p = await base();
  const b = i.buyer;
  const doc = await call<Doc>("POST", `${p}/sales_invoices`, {
    data: {
      type: "sales_invoices",
      attributes: { item_type: "invoice", description: i.lines[0].title, issue_date: i.issueDate, due_date: i.dueDate, currency: "TRL", order_no: i.ref, order_date: i.issueDate, billing_address: b.address, billing_phone: b.phone ?? undefined, tax_office: b.taxOffice ?? undefined, tax_number: b.taxNumber, city: b.city, district: b.district, invoice_note: i.note ?? undefined },
      relationships: {
        contact: { data: { id: i.contactId, type: "contacts" } },
        details: {
          data: i.lines.map((l) => ({
            type: "sales_invoice_details",
            attributes: { quantity: l.quantity, unit_price: l.unitPrice / 100, vat_rate: l.vatRate },
            relationships: { product: { data: { id: products.get(l.title)!, type: "products" } } },
          })),
        },
      },
    },
  });
  return need(doc).data.id;
}

/** Yanıtı alınamamış bir kaydı, faturaya yazdığımız referans numarasıyla arar. */
export async function findInvoiceByRef(contactId: string, ref: string): Promise<string | null> {
  const list = need(await call<{ data: Resource[] }>("GET", `${await base()}/sales_invoices?filter[contact_id]=${contactId}&sort=-issue_date&page[size]=25`));
  return list.data.find((x) => x.attributes.order_no === ref)?.id ?? null;
}

export type InvoiceState = { net: number | null; total: number | null; vat: number | null; document: { id: string; type: "e_invoice" | "e_archive"; number: string | null } | null };
const kurus = (v: unknown) => (v === null || v === undefined || !Number.isFinite(Number(v)) ? null : Math.round(Number(v) * 100));

export async function readInvoice(id: string): Promise<InvoiceState> {
  const doc = need(await call<Doc>("GET", `${await base()}/sales_invoices/${id}?include=active_e_document`));
  const a = doc.data.attributes;
  const ref = doc.data.relationships?.active_e_document?.data;
  const type = ref?.type === "e_invoices" ? "e_invoice" : ref?.type === "e_archives" ? "e_archive" : null;
  const inc = doc.included?.find((x) => x.type === ref?.type && x.id === ref?.id)?.attributes;
  const number = [inc?.invoice_number, inc?.external_id, a.invoice_no].find((x) => typeof x === "string" && x) as string | undefined;
  // Paraşüt'te net_total ödenecek tutar, gross_total KDV hariç tutardır
  return { net: kurus(a.gross_total), total: kurus(a.net_total), vat: kurus(a.total_vat), document: ref && type ? { id: ref.id, type, number: number ?? null } : null };
}

/** Alıcı e-Fatura mükellefiyse posta kutusu adresi, değilse null (e-Arşiv kesilir). */
export async function eInvoiceAddress(taxNumber: string): Promise<string | null> {
  const list = need(await call<{ data: Resource[] }>("GET", `${await base()}/e_invoice_inboxes?filter[vkn]=${taxNumber}`));
  const hit = list.data.find((x) => String(x.attributes.vkn) === taxNumber && x.attributes.e_invoice_address);
  return hit ? String(hit.attributes.e_invoice_address) : null;
}

/** Resmî belgeyi başlatır; Paraşüt işlemi arka planda yürütür ve izleme kimliği döner. */
export async function startDocument(invoiceId: string, address: string | null, sale: InternetSale | null): Promise<string> {
  const p = await base();
  const rel = { data: { id: invoiceId, type: "sales_invoices" } };
  const doc = address
    ? await call<Doc>("POST", `${p}/e_invoices`, { data: { type: "e_invoices", attributes: { scenario: "basic", to: address }, relationships: { invoice: rel } } })
    : await call<Doc>("POST", `${p}/e_archives`, {
        data: {
          type: "e_archives",
          attributes: sale ? { internet_sale: { url: env.APP_URL, payment_type: sale.paymentType, payment_platform: sale.platform, payment_date: sale.paymentDate } } : {},
          relationships: { sales_invoice: rel },
        },
      });
  return need(doc).data.id;
}

export async function readJob(jobId: string): Promise<{ state: "running" | "done" | "error" | "unknown"; error?: string }> {
  try {
    const { attributes: a } = need(await call<Doc>("GET", `${await base()}/trackable_jobs/${encodeURIComponent(jobId)}`)).data;
    if (a.status === "done") return { state: "done" };
    if (a.status === "error") return { state: "error", error: (Array.isArray(a.errors) ? a.errors : []).map(String).join(" ").slice(0, 400) || "Paraşüt belgeyi oluşturamadı." };
    return { state: "running" };
  } catch (e) {
    // İzleme kimliği 15 dakika geçerlidir
    if (e instanceof ParasutError && e.opts.status === 404) return { state: "unknown" };
    throw e;
  }
}

/** Belgenin PDF'i; henüz hazır değilse null. */
export async function documentPdf(type: "e_invoice" | "e_archive", id: string): Promise<Buffer | null> {
  const doc = await call<Doc>("GET", `${await base()}/${type}s/${id}/pdf`);
  const url = String(doc?.data?.attributes?.url ?? "");
  if (!url.startsWith("https://")) return null;
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) }).catch(() => null);
  if (!res?.ok) return null;
  return Buffer.from(await res.arrayBuffer());
}

/** Kullanılmayan izin 30 günde düştüğü için arada yenilenir. */
export async function keepAlive() {
  const c = await getConnection();
  if (c?.status === "connected" && c.tokenAt && c.tokenAt.getTime() < Date.now() - 7 * 864e5) await accessToken(true);
}

export async function saveTokens(t: Tokens, userId: string) {
  await setConnection({ tokenEnc: encrypt(JSON.stringify(t)), tokenAt: new Date(), status: "waiting", lastError: null, updatedBy: userId });
}
