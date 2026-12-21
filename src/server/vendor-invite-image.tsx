/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text -- Satori (next/og) yalnızca düz <img> kullanır */
import "server-only";
import { ImageResponse } from "next/og";
import QRCode from "qrcode";
import { BRAND } from "@/lib/brand";
import { env } from "@/lib/env";
import { INVITE_BENEFITS, INVITE_SIZES, inviteCopy, inviteShortLink, inviteUrl, type InviteSize, type InviteView } from "@/lib/vendor-invite";

/**
 * Görsel davetiye (PNG) — sunucuda, ücretsiz (next/og: Satori + Resvg).
 * Yazı tipleri ve görseller public/og/ altındadır; Cloudflare Workers'ta ASSETS bağlamasından,
 * Node.js'te diskten okunur (Worker kendi alan adına istek atamaz).
 */

type CfContext = { env: { ASSETS?: { fetch: (r: Request) => Promise<Response> } } };
const cfContextSymbol = Symbol.for("__cloudflare-context__");
const cache = new Map<string, Promise<ArrayBuffer>>();

function loadAsset(path: string): Promise<ArrayBuffer> {
  let p = cache.get(path);
  if (!p) {
    p = (async () => {
      const cf = (globalThis as Record<symbol, CfContext | undefined>)[cfContextSymbol];
      if (cf?.env.ASSETS) {
        const res = await cf.env.ASSETS.fetch(new Request(`https://assets.local${path}`));
        if (!res.ok) throw new Error(`Varlık bulunamadı: ${path}`);
        return res.arrayBuffer();
      }
      const { readFile } = await import("node:fs/promises");
      const buf = await readFile(`${process.cwd()}/public${path}`);
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
    })();
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return p;
}

async function dataUri(path: string, mime: string) {
  return `data:${mime};base64,${Buffer.from(await loadAsset(path)).toString("base64")}`;
}

async function fonts() {
  const list = [
    ["Poppins", 500], ["Poppins", 600], ["Poppins", 700], ["Poppins", 800],
    ["Inter", 400], ["Inter", 500], ["Inter", 600], ["Inter", 700],
  ] as const;
  return Promise.all(
    list.map(async ([name, weight]) => ({ name, weight, style: "normal" as const, data: await loadAsset(`/og/fonts/${name.toLowerCase()}-${weight}.ttf`) })),
  );
}

/** Kategori görseli: /images/kategori/x.webp → /og/kategori/x.jpg (Satori webp okuyamaz). */
const KNOWN_PHOTOS = ["balayi", "beyaz-esya", "ceyiz", "fotograf", "gelin-arabasi", "gelinlik", "kir-dugunu", "kuyumcu", "mobilya", "organizasyon", "salon", "transfer", "villa"];
export function categoryPhoto(imageUrl: string | null | undefined) {
  const m = imageUrl?.match(/\/images\/kategori\/([a-z-]+)\.webp$/);
  return `/og/kategori/${m && KNOWN_PHOTOS.includes(m[1]) ? m[1] : "salon"}.jpg`;
}

function QrSvg({ text, size, color }: { text: string; size: number; color: string }) {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) d += `M${x} ${y}h1v1h-1z`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`} shapeRendering="crispEdges">
      <path d={d} fill={color} />
    </svg>
  );
}

function Check({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
      <circle cx="12" cy="12" r="12" fill={color} />
      <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const C = BRAND.colors;
/** Uzun firma adlarında yazı boyunu küçültür. */
const nameSize = (name: string, base: number) => Math.round(base * Math.min(1, Math.max(0.62, 20 / Math.max(name.length, 1))));

type Assets = { logo: string; logoWhite: string; symbol: string; symbolWhite: string; photo: string };

function Benefits({ v, size, gap, color, textColor, boxed }: { v: boolean; size: number; gap: number; color: string; textColor: string; boxed?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap }}>
      {INVITE_BENEFITS.map((b) => (
        <div
          key={b.title}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: size,
            color: textColor,
            ...(boxed ? { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,230,241,0.22)", borderRadius: 18, padding: v ? "20px 26px" : "14px 20px" } : {}),
          }}
        >
          <Check size={Math.round(size * 1.15)} color={color} />
          <div style={{ display: "flex", fontWeight: 700 }}>{b.title}</div>
          <div style={{ display: "flex", fontWeight: 400, marginLeft: -6 }}>{b.text}</div>
        </div>
      ))}
    </div>
  );
}

function Pudra({ iv, v, a, short, url }: { iv: InviteView; v: boolean; a: Assets; short: string; url: string }) {
  const c = inviteCopy(iv);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: C.powder, padding: v ? 70 : 52, fontFamily: "Inter" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", background: "#fff", borderRadius: 44, padding: v ? "90px 80px 70px" : "50px 64px 44px", position: "relative", boxShadow: "0 30px 80px -40px rgba(90,0,91,0.35)" }}>
        <div style={{ position: "absolute", top: 18, left: 18, right: 18, bottom: 18, border: `2px solid ${C.powder}`, borderRadius: 32, display: "flex" }} />
        <img src={a.logo} height={v ? 74 : 56} width={Math.round((v ? 74 : 56) * (2000 / 481))} />
        <div style={{ display: "flex", marginTop: v ? 76 : 28, fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 26 : 21, letterSpacing: 8, color: C.pink }}>{c.badge}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: v ? 22 : 12 }}>
          <div style={{ width: v ? 90 : 70, height: 2, background: C.pinkSoft, display: "flex" }} />
          <img src={a.symbol} width={v ? 44 : 34} height={v ? 44 : 34} />
          <div style={{ width: v ? 90 : 70, height: 2, background: C.pinkSoft, display: "flex" }} />
        </div>
        <div style={{ display: "flex", marginTop: v ? 40 : 18, fontSize: v ? 30 : 23, color: C.muted }}>Sayın</div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 8, fontFamily: "Poppins", fontWeight: 700, fontSize: nameSize(iv.businessName, v ? 82 : 64), lineHeight: 1.1, color: C.plum }}>{iv.businessName}</div>
        {c.meta && <div style={{ display: "flex", marginTop: v ? 22 : 12, fontFamily: "Poppins", fontWeight: 500, fontSize: v ? 30 : 23, color: C.pink }}>{c.meta}</div>}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: v ? 50 : 22, fontSize: v ? 34 : 25, lineHeight: 1.45, color: C.ink, maxWidth: v ? 820 : 800 }}>
          <div style={{ display: "flex", textAlign: "center" }}>{c.message}</div>
          <div style={{ display: "flex", fontWeight: 700, color: C.plum }}>{c.highlight}</div>
        </div>
        <div style={{ display: "flex", marginTop: v ? 56 : 24 }}>
          <Benefits v={v} size={v ? 31 : 23} gap={v ? 22 : 11} color={C.pink} textColor={C.ink} />
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", flexDirection: v ? "column" : "row", gap: v ? 40 : 30 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", background: C.pink, color: "#fff", fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 34 : 26, padding: v ? "26px 56px" : "18px 40px", borderRadius: 999 }}>{c.cta}</div>
            <div style={{ display: "flex", marginTop: 10, fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 28 : 21, color: C.plum }}>{short}</div>
          </div>
          <div style={{ display: "flex", background: "#fff", border: `2px solid ${C.powder}`, borderRadius: 22, padding: 14 }}>
            <QrSvg text={url} size={v ? 190 : 128} color={C.plum} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Murdum({ iv, v, a, short, url }: { iv: InviteView; v: boolean; a: Assets; short: string; url: string }) {
  const c = inviteCopy(iv);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", position: "relative", background: C.plum, color: "#fff", padding: v ? "100px 90px 90px" : "64px 76px", fontFamily: "Inter" }}>
      <div style={{ position: "absolute", display: "flex", width: v ? 900 : 700, height: v ? 900 : 700, right: v ? -380 : -330, top: v ? -300 : -330, borderRadius: 9999, backgroundImage: "radial-gradient(circle, rgba(255,0,94,0.55) 0%, rgba(255,0,94,0) 65%)" }} />
      <div style={{ position: "absolute", display: "flex", width: 600, height: 600, left: -300, bottom: -300, borderRadius: 9999, backgroundImage: "radial-gradient(circle, rgba(255,95,163,0.35) 0%, rgba(255,95,163,0) 65%)" }} />
      <img src={a.symbolWhite} width={v ? 620 : 480} height={v ? 620 : 480} style={{ position: "absolute", right: v ? -120 : -90, top: v ? 260 : 180, opacity: 0.09 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <img src={a.logoWhite} height={v ? 70 : 56} width={Math.round((v ? 70 : 56) * (2000 / 481))} />
        <div style={{ display: "flex", border: "2px solid rgba(255,230,241,0.5)", color: C.powder, fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 24 : 19, letterSpacing: 4, padding: v ? "14px 26px" : "10px 20px", borderRadius: 999 }}>{c.badge}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", marginTop: v ? 190 : 64 }}>
        <div style={{ display: "flex", fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 30 : 24, color: C.pinkSoft }}>{c.kicker}</div>
        <div style={{ display: "flex", marginTop: v ? 20 : 10, fontFamily: "Poppins", fontWeight: 800, fontSize: nameSize(iv.businessName, v ? 104 : 78), lineHeight: 1.04, letterSpacing: -1 }}>{iv.businessName}</div>
        {c.meta && (
          <div style={{ display: "flex", alignSelf: "flex-start", marginTop: v ? 30 : 18, background: "rgba(255,230,241,0.14)", color: C.powder, fontFamily: "Poppins", fontWeight: 500, fontSize: v ? 30 : 23, padding: v ? "14px 26px" : "10px 22px", borderRadius: 14 }}>{c.meta}</div>
        )}
        <div style={{ display: "flex", marginTop: v ? 56 : 26, fontSize: v ? 38 : 28, lineHeight: 1.42, color: C.powder, maxWidth: v ? 880 : 860 }}>{c.message}</div>
        <div style={{ display: "flex", marginTop: v ? 56 : 26 }}>
          <Benefits v={v} size={v ? 32 : 24} gap={v ? 20 : 13} color={C.pink} textColor="#fff" boxed={v} />
        </div>
      </div>
      <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", color: C.ink, borderRadius: 32, padding: v ? "40px 44px" : "26px 30px" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Poppins", fontWeight: 700, fontSize: v ? 40 : 30, color: C.plum }}>Profiliniz ücretsiz</div>
          <div style={{ display: "flex", marginTop: 4, fontSize: v ? 26 : 20, color: C.muted }}>Üyelik ücreti yok, kredi kartı istenmez.</div>
          <div style={{ display: "flex", alignSelf: "flex-start", marginTop: v ? 22 : 14, background: C.pink, color: "#fff", fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 28 : 22, padding: v ? "18px 34px" : "13px 26px", borderRadius: 999 }}>{short}</div>
        </div>
        <QrSvg text={url} size={v ? 210 : 150} color={C.plum} />
      </div>
    </div>
  );
}

function Foto({ iv, v, a, short, url }: { iv: InviteView; v: boolean; a: Assets; short: string; url: string }) {
  const c = inviteCopy(iv);
  const ph = v ? 820 : 430;
  const W = 1080;
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: C.background, fontFamily: "Inter", position: "relative" }}>
      <div style={{ display: "flex", position: "relative", height: ph, width: W }}>
        <img src={a.photo} width={W} height={ph} style={{ objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: W, height: ph, display: "flex", backgroundImage: "linear-gradient(180deg, rgba(36,27,43,0.05) 40%, rgba(90,0,91,0.75) 100%)" }} />
        <div style={{ position: "absolute", left: v ? 70 : 56, top: v ? 64 : 44, display: "flex", background: "#fff", padding: v ? "18px 26px" : "12px 20px", borderRadius: 20 }}>
          <img src={a.logo} height={v ? 64 : 50} width={Math.round((v ? 64 : 50) * (2000 / 481))} />
        </div>
        <div style={{ position: "absolute", left: v ? 70 : 56, bottom: v ? 140 : 96, display: "flex", color: "#fff", fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 34 : 26, letterSpacing: 2 }}>{BRAND.slogan}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, margin: v ? "-100px 50px 50px" : "-76px 40px 40px", background: "#fff", borderRadius: 36, padding: v ? "60px 60px 54px" : "34px 44px 32px", boxShadow: "0 24px 60px -30px rgba(90,0,91,0.4)" }}>
        <div style={{ display: "flex", alignSelf: "flex-start", background: C.powder, color: C.pink, fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 24 : 18, letterSpacing: 3, padding: v ? "12px 22px" : "8px 16px", borderRadius: 999 }}>{c.badge}</div>
        <div style={{ display: "flex", marginTop: v ? 24 : 12, fontFamily: "Poppins", fontWeight: 700, fontSize: nameSize(iv.businessName, v ? 78 : 56), lineHeight: 1.08, color: C.plum }}>{iv.businessName}</div>
        {c.meta && <div style={{ display: "flex", marginTop: v ? 14 : 6, fontFamily: "Poppins", fontWeight: 500, fontSize: v ? 30 : 22, color: C.muted }}>{c.meta}</div>}
        <div style={{ display: "flex", flexDirection: "column", marginTop: v ? 34 : 14, fontSize: v ? 33 : 23, lineHeight: 1.45, color: C.ink }}>
          <div style={{ display: "flex" }}>{c.message}</div>
          <div style={{ display: "flex", fontWeight: 700, color: C.pink }}>{c.highlight}</div>
        </div>
        <div style={{ display: "flex", marginTop: v ? 34 : 16 }}>
          <Benefits v={v} size={v ? 30 : 22} gap={v ? 18 : 9} color={C.plum} textColor={C.ink} />
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `2px dashed ${C.line}`, paddingTop: v ? 34 : 18 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Poppins", fontWeight: 700, fontSize: v ? 36 : 26, color: C.ink }}>Hemen ücretsiz katılın</div>
            <div style={{ display: "flex", alignSelf: "flex-start", marginTop: 8, background: C.pink, color: "#fff", fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 28 : 21, padding: v ? "16px 30px" : "11px 22px", borderRadius: 999 }}>{short}</div>
          </div>
          <QrSvg text={url} size={v ? 180 : 116} color={C.plum} />
        </div>
      </div>
    </div>
  );
}

export async function renderInviteImage(iv: InviteView, size: InviteSize, opts: { photoPath?: string; headers?: Record<string, string> } = {}) {
  const { w, h } = INVITE_SIZES[size];
  const v = h > w;
  const [logo, logoWhite, symbol, symbolWhite, photo, fontList] = await Promise.all([
    dataUri("/og/logo-primary.png", "image/png"),
    dataUri("/og/logo-white.png", "image/png"),
    dataUri("/og/symbol.png", "image/png"),
    dataUri("/og/symbol-white.png", "image/png"),
    iv.design === "foto" ? dataUri(opts.photoPath ?? "/og/kategori/salon.jpg", "image/jpeg") : Promise.resolve(""),
    fonts(),
  ]);
  const a: Assets = { logo, logoWhite, symbol, symbolWhite, photo };
  const url = inviteUrl(env.APP_URL, iv.code);
  const short = inviteShortLink(env.APP_URL, iv.code);
  const Design = iv.design === "pudra" ? Pudra : iv.design === "foto" ? Foto : Murdum;
  return new ImageResponse(<Design iv={iv} v={v} a={a} short={short} url={url} />, { width: w, height: h, fonts: fontList, headers: opts.headers });
}
