/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text -- Satori (next/og) yalnızca düz <img> kullanır */
import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { ImageResponse } from "next/og";
import { db } from "@/db";
import * as s from "@/db/schema";
import { BRAND } from "@/lib/brand";
import { COUPLE_BENEFITS, customerInviteCopy, customerInviteShortLink, customerInviteUrl, type CustomerInviteView } from "@/lib/customer-invite";
import { env } from "@/lib/env";
import { INVITE_SIZES, type InviteSize } from "@/lib/vendor-invite";
import { readStored } from "@/server/storage";
import { Check, QrSvg, dataUri, inviteFonts, nameSize } from "@/server/vendor-invite-image";

const C = BRAND.colors;

/** Firma logosu; Satori yalnızca PNG ve JPEG okur, büyük dosya Worker belleğini zorlar. Uygun değilse baş harf gösterilir. */
export async function inviteLogo(assetId: string | null): Promise<string | null> {
  if (!assetId) return null;
  const [a] = await db.select().from(s.mediaAssets).where(and(eq(s.mediaAssets.id, assetId), isNull(s.mediaAssets.deletedAt))).limit(1);
  if (!a || a.accessLevel !== "public" || !["image/png", "image/jpeg"].includes(a.mimeType) || a.sizeBytes > 1_500_000) return null;
  const body = await readStored(a.storageKey).catch(() => null);
  return body ? `data:${a.mimeType};base64,${body.toString("base64")}` : null;
}

function FirmMark({ name, logo, size }: { name: string; logo: string | null; size: number }) {
  if (logo) return <img src={logo} width={size} height={size} style={{ borderRadius: size / 4, objectFit: "contain", background: "#fff" }} />;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: size, height: size, borderRadius: size / 4, background: C.powder, color: C.pink, fontFamily: "Poppins", fontWeight: 700, fontSize: size * 0.5 }}>
      {name.trim().slice(0, 1).toLocaleUpperCase("tr")}
    </div>
  );
}

/** Müşteri daveti görseli: üstte firma, ortada çiftin adı, altta ücretsiz araçlar ve QR. */
export async function renderCustomerInviteImage(iv: CustomerInviteView, size: InviteSize, opts: { photoPath: string; logo?: string | null; headers?: Record<string, string> }) {
  const { w, h } = INVITE_SIZES[size];
  const v = h > w;
  const [mark, photo, fonts] = await Promise.all([dataUri("/og/logo-primary.png", "image/png"), dataUri(opts.photoPath, "image/jpeg"), inviteFonts()]);
  const c = customerInviteCopy(iv);
  const url = customerInviteUrl(env.APP_URL, iv.code);
  const ph = v ? 860 : 440;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: C.background, fontFamily: "Inter", color: C.ink }}>
        <div style={{ display: "flex", position: "relative", width: w, height: ph }}>
          <img src={photo} width={w} height={ph} style={{ objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
          <div style={{ position: "absolute", top: 0, left: 0, width: w, height: ph, display: "flex", backgroundImage: "linear-gradient(180deg, rgba(36,27,43,0.05) 35%, rgba(90,0,91,0.7) 100%)" }} />
          <div style={{ position: "absolute", left: v ? 60 : 44, top: v ? 60 : 38, display: "flex", alignItems: "center", gap: 20, background: "#fff", padding: v ? "20px 32px 20px 20px" : "14px 26px 14px 14px", borderRadius: 28, maxWidth: w - 120 }}>
            <FirmMark name={iv.firmName} logo={opts.logo ?? null} size={v ? 104 : 80} />
            <div style={{ display: "flex", flexDirection: "column", maxWidth: w - 330 }}>
              <div style={{ display: "flex", fontFamily: "Poppins", fontWeight: 700, fontSize: nameSize(iv.firmName, v ? 44 : 34), lineHeight: 1.15, color: C.plum }}>{iv.firmName}</div>
              {c.meta && <div style={{ display: "flex", marginTop: 4, fontSize: v ? 26 : 20, color: C.muted }}>{c.meta}</div>}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1, margin: v ? "-110px 50px 50px" : "-90px 40px 36px", background: "#fff", borderRadius: 36, padding: v ? "60px 60px 50px" : "32px 44px 28px", boxShadow: "0 24px 60px -30px rgba(90,0,91,0.4)" }}>
          <div style={{ display: "flex", alignSelf: "flex-start", background: C.powder, color: C.pink, fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 24 : 18, letterSpacing: 3, padding: v ? "12px 22px" : "8px 16px", borderRadius: 999 }}>{c.badge}</div>
          <div style={{ display: "flex", marginTop: v ? 24 : 10, fontFamily: "Poppins", fontWeight: 700, fontSize: nameSize(c.title, v ? 80 : 58), lineHeight: 1.1, color: C.plum }}>{c.title}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: v ? 26 : 10, fontSize: v ? 34 : 24, lineHeight: 1.42 }}>
            <div style={{ display: "flex" }}>{c.message}</div>
            <div style={{ display: "flex", fontWeight: 700, color: C.pink }}>{c.highlight}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: v ? 30 : 14, marginTop: v ? 48 : 20 }}>
            {COUPLE_BENEFITS.map((b) => (
              <div key={b.title} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: v ? 33 : 24 }}>
                <Check size={v ? 38 : 27} color={C.plum} />
                <div style={{ display: "flex", fontWeight: 700 }}>{b.title}:</div>
                <div style={{ display: "flex", marginLeft: -6 }}>{b.text}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `2px dashed ${C.line}`, paddingTop: v ? 34 : 16 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <img src={mark} height={v ? 60 : 42} width={Math.round((v ? 60 : 42) * (2000 / 481))} />
              <div style={{ display: "flex", alignSelf: "flex-start", marginTop: v ? 18 : 12, background: C.pink, color: "#fff", fontFamily: "Poppins", fontWeight: 600, fontSize: v ? 28 : 21, padding: v ? "16px 30px" : "10px 22px", borderRadius: 999 }}>{customerInviteShortLink(env.APP_URL, iv.code)}</div>
            </div>
            <QrSvg text={url} size={v ? 190 : 124} color={C.plum} />
          </div>
        </div>
      </div>
    ),
    { width: w, height: h, fonts, headers: opts.headers },
  );
}
