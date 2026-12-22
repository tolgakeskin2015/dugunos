import type { Metadata } from "next";
import Link from "next/link";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { SONG_FIELDS, songText } from "@/lib/songs";
import { submitSongs } from "@/server/actions/songs";
import { songsByToken } from "@/server/songs";

export const metadata: Metadata = { title: "Şarkı listesi", robots: { index: false, follow: false }, referrer: "no-referrer" };

/** Müzik ekibinin çifte gönderdiği sayfa. */
export default async function SongsPublicPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const v = await songsByToken(token);
  if (!v)
    return (
      <main className="grid min-h-screen place-items-center bg-ivory px-5 text-center">
        <div className="max-w-sm space-y-2">
          <Icon name="Music" className="mx-auto size-8 text-brand" />
          <h1 className="font-display text-2xl font-semibold text-plum">Bu bağlantı açık değil</h1>
          <p className="text-muted">Bağlantı yenilenmiş olabilir. Müzik ekibinizden güncel bağlantıyı isteyin.</p>
        </div>
      </main>
    );
  const { list } = v;
  const songs = songText(list.data);

  return (
    <main className="min-h-screen bg-ivory pb-16">
      <header className="border-b border-line bg-white px-5 py-8 text-center">
        <p className="text-sm font-semibold text-brand">{v.business}</p>
        <h1 className="mx-auto mt-1 max-w-2xl font-display text-2xl font-semibold text-plum sm:text-3xl">Düğününüzde ne çalalım?</h1>
        <p className="mt-2 text-muted">{v.title} · {formatDate(v.startsAt)}</p>
      </header>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        {list.isLocked ? (
          <section className="rounded-2xl bg-white p-5 ring-1 ring-line sm:p-8">
            <h2 className="font-display text-xl font-semibold text-plum">Listeniz kesinleşti</h2>
            <p className="mt-1 text-sm text-muted">Değişiklik için müzik ekibinize yazın.</p>
            <dl className="mt-4 divide-y divide-line">{songs.map((x) => <div key={x.label} className="py-3"><dt className="text-sm text-muted">{x.label}</dt><dd className="font-medium break-words whitespace-pre-line text-ink">{x.text}</dd></div>)}</dl>
          </section>
        ) : (
          <ActionForm action={submitSongs} keepValues className="space-y-5 rounded-2xl bg-white p-5 ring-1 ring-line sm:p-8">
            <input type="hidden" name="token" value={token} />
            <p className="text-sm text-muted">Hepsini doldurmanız gerekmez. {list.submittedAt ? "Listeniz ekibinize ulaştı, isterseniz değiştirip yeniden gönderebilirsiniz." : "Gönderdikten sonra da bu sayfadan değiştirebilirsiniz."}</p>
            {SONG_FIELDS.map((f) => (
              <Field key={f.key} label={f.label} name={f.key}>
                {f.long ? <Textarea name={f.key} rows={4} maxLength={3000} defaultValue={list.data[f.key] ?? ""} placeholder={f.placeholder} /> : <Input name={f.key} maxLength={300} defaultValue={list.data[f.key] ?? ""} placeholder={f.placeholder} />}
              </Field>
            ))}
            <FormAlert />
            <SubmitButton className="w-full" pendingText="Gönderiliyor…">{list.submittedAt ? "Değişiklikleri gönder" : "Müzik ekibine gönder"}</SubmitButton>
          </ActionForm>
        )}
      </div>
      <p className="px-5 text-center text-xs text-muted">Bu sayfa size özeldir. <Link href="/" className="font-semibold text-brand">DüğünOS</Link></p>
    </main>
  );
}
