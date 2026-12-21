import { CardDownloadButton } from "@/components/wedding/card-download-button";
import { Envelope } from "@/components/wedding/envelope";
import { InvitationCardSvg } from "@/components/wedding/invitation-card";
import { isDark, mix } from "@/lib/card-art";
import { cardLayout, parseCardDesign } from "@/lib/invitation-card";

/** Misafirin sayfasının en üstündeki davetiye kartı (çift açtıysa zarfın içinden çıkar). */
export function CardBanner({ invitation, guestName, photoSrc }: { invitation: { title: string; card: unknown }; guestName: string; photoSrc: (id: string) => string }) {
  const card = parseCardDesign(invitation.card);
  if (!card?.attach) return null;
  // Kişiye özel bağlantıda karekod gösterilmez (misafir zaten sayfada)
  const layout = cardLayout({ ...card, qr: false }, { guestName, photo: card.photo ? { ...card.photo, src: photoSrc(card.photo.id) } : null });
  const svg = <InvitationCardSvg layout={layout} className="w-full rounded-2xl shadow-card" title={`${invitation.title} davetiyesi`} />;
  const full = (
    <div className="text-center">
      {svg}
      <p className="mt-4"><CardDownloadButton layout={layout} names={{ name1: card.name1, name2: card.name2 }} /></p>
    </div>
  );
  const { bg, accent } = card.colors;
  const dark = isDark(bg);
  const initials = [card.name1, card.name2].filter(Boolean).map((n) => n[0].toLocaleUpperCase("tr-TR")).join("&");
  const seal = isDark(accent) ? accent : mix(accent, "#4A1022", 0.35);
  return (
    <div className="mx-auto max-w-lg px-5 pt-8 pb-10">
      {card.envelope ? (
        <Envelope preview={<InvitationCardSvg layout={layout} className="w-full" />} initials={initials} paper={dark ? mix(bg, accent, 0.22) : mix(bg, accent, 0.28)} liner={dark ? mix(bg, "#000000", 0.25) : mix(bg, accent, 0.55)} seal={seal} sealInk={mix(seal, "#FFFFFF", 0.85)} guestName={guestName}>
          {full}
        </Envelope>
      ) : (
        full
      )}
    </div>
  );
}
