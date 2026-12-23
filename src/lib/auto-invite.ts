/** Sıralı firma daveti: sunucu ve ekranın ortak kuralları. */

export const AUTO_INVITE_KEY = "tanitim.davet";
/** Günlük tavan; Resend ücretsiz paketindeki 100 e-postada sistem iletilerine yer kalsın. */
export const AUTO_INVITE_MAX_DAILY = 60;
/** İYS sonucu bu süreden eskiyse adres yeniden denetlenmeden gönderilmez (ret bildirimi en geç 3 iş gününde uygulanmalıdır). */
export const IYS_VALID_DAYS = 3;

export type InviteSender = { title: string; mersis: string };
export type AutoInviteSettings = {
  /** Varsayılan kapalıdır; yalnızca yönetici açar. */
  enabled: boolean;
  daily: number;
  /** Türkiye saatiyle gönderim aralığı, hafta içi */
  from: number;
  to: number;
  sender: InviteSender;
  /** Uyarıların gideceği yönetici (ayarı son kaydeden) */
  ownerId: string | null;
};

const int = (v: unknown, min: number, max: number, def: number) => (Number.isInteger(v) && (v as number) >= min && (v as number) <= max ? (v as number) : def);

export function parseAutoInviteSettings(v: unknown): AutoInviteSettings {
  const o = (v ?? {}) as Partial<AutoInviteSettings>;
  const from = int(o.from, 8, 19, 10);
  const sender = { title: String(o.sender?.title ?? "").trim(), mersis: String(o.sender?.mersis ?? "").trim() };
  return { enabled: o.enabled === true && companyReady(sender), daily: int(o.daily, 1, AUTO_INVITE_MAX_DAILY, 20), from, to: Math.max(from + 1, int(o.to, 9, 20, 17)), sender, ownerId: typeof o.ownerId === "string" ? o.ownerId : null };
}

export const isMersis = (v: string) => /^\d{16}$/.test(v);
export const companyReady = (s: InviteSender) => s.title.length > 2 && isMersis(s.mersis);
/** Ticari iletide bulunması zorunlu gönderen bilgisi. */
export const senderLine = (s: InviteSender) => (companyReady(s) ? `Gönderen: ${s.title} · MERSİS: ${s.mersis}` : "");

const TR_OFFSET = 3 * 3600_000;
export const trDayStart = (now: Date) => new Date(Math.floor((now.getTime() + TR_OFFSET) / 86_400_000) * 86_400_000 - TR_OFFSET);

/** Bu turda en fazla kaç davet gidebilir: günlük sayı, gönderim saatlerine eşit yayılır. */
export function invitesDueNow(s: Pick<AutoInviteSettings, "daily" | "from" | "to">, sentToday: number, now: Date, perRun = 3): number {
  const tr = new Date(now.getTime() + TR_OFFSET);
  const day = tr.getUTCDay();
  if (day === 0 || day === 6) return 0;
  const hour = tr.getUTCHours() + tr.getUTCMinutes() / 60;
  if (hour < s.from || hour >= s.to) return 0;
  const target = Math.min(s.daily, Math.floor(((hour - s.from) / (s.to - s.from)) * s.daily) + 1);
  return Math.max(0, Math.min(perRun, target - sentToday));
}

export type IysRow = { email: string; status: "onay" | "ret" };

/**
 * İYS'den indirilen listeyi okur. Sütun sırasına güvenilmez: her satırda e-posta ve açık bir ONAY / RET değeri aranır.
 * Onay satırında izin tarihi de aranır; böylece panelden indirilip İYS'ye yüklenecek dosya yanlışlıkla geri yüklenirse onay sayılmaz.
 * Aynı adres için ret varsa ret kazanır. Bireysel alıcı kaydındaki onay, tacir kaydının yerine geçmez.
 */
export function parseIysResult(rows: string[][]): { rows: IysRow[]; ignored: number } {
  const out = new Map<string, "onay" | "ret">();
  let ignored = 0;
  for (const cells of rows) {
    const values = cells.map((c) => c.trim());
    const email = values.map((c) => c.toLowerCase()).find((c) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c));
    if (!email) continue;
    const up = values.map((c) => c.toLocaleUpperCase("tr-TR"));
    const status = up.some((c) => c === "RET" || c === "RED") ? "ret" : up.includes("ONAY") ? "onay" : null;
    const personal = up.some((c) => c === "BIREYSEL" || c === "BİREYSEL");
    const dated = values.some((c) => /^\d{4}-\d{2}-\d{2}|^\d{1,2}[./]\d{1,2}[./]\d{4}|^4\d{4}(\.\d+)?$/.test(c));
    if (!status || (status === "onay" && (personal || !dated))) ignored++;
    else if (out.get(email) !== "ret") out.set(email, status);
  }
  return { rows: Array.from(out, ([email, status]) => ({ email, status })), ignored };
}

const trStamp = (d: Date) => new Date(d.getTime() + TR_OFFSET).toISOString().slice(0, 19).replace("T", " ");
/** İYS toplu yükleme satırı: izin türü, izin kaynağı, alıcı, durum, tarih, alıcı tipi. */
export const iysLine = (email: string, status: "ONAY" | "RET", at: Date | null) => ["EPOSTA", status === "RET" ? "HS_EPOSTA" : "", email, status, at ? trStamp(at) : "", "TACIR"].join(",");
