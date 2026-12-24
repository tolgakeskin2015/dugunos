"use client";
import Link from "next/link";
import {
  ActionForm,
  Field,
  FieldError,
  FormAlert,
  Input,
  SubmitButton,
  Textarea,
} from "@/components/ui/form";
import { submitRsvp } from "@/server/actions/wedding-site";

const OPTIONS = [
  { v: "yes", label: "Katılacağım" },
  { v: "maybe", label: "Henüz emin değilim" },
  { v: "no", label: "Katılamayacağım" },
] as const;

export type RsvpEvent = {
  id: string;
  title: string;
  when: string | null;
  status: string | null;
};

export function RsvpForm({
  slug,
  token,
  partySize,
  current,
  closed,
  events = [],
}: {
  slug: string;
  token: string;
  partySize: number;
  current: {
    status: string;
    attending: number | null;
    meal: string | null;
    message: string | null;
  };
  closed: boolean;
  events?: RsvpEvent[];
}) {
  if (closed)
    return (
      <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Yanıt süresi doldu. Değişiklik için lütfen çiftle doğrudan iletişime
        geçin.
      </p>
    );
  return (
    <ActionForm action={submitRsvp} className="space-y-4">
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="token" value={token} />
      {events.length > 0 ? (
        <fieldset className="space-y-3">
          <legend className="mb-2 text-sm font-medium">
            Hangi etkinliklere katılacaksınız?
          </legend>
          {events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-2xl border border-line bg-white p-3"
            >
              <p className="text-sm font-semibold text-ink">
                {ev.title}
                {ev.when && (
                  <span className="ml-2 font-normal text-muted">{ev.when}</span>
                )}
              </p>
              <div
                className="mt-2 grid gap-2 sm:grid-cols-3"
                role="radiogroup"
                aria-label={ev.title}
              >
                {OPTIONS.map((o) => (
                  <label
                    key={o.v}
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-semibold has-checked:border-brand has-checked:bg-brand-50 has-checked:text-brand"
                  >
                    <input
                      type="radio"
                      name={`ev_${ev.id}`}
                      value={o.v}
                      defaultChecked={ev.status === o.v}
                      className="accent-brand"
                      required
                    />
                    {o.label}
                  </label>
                ))}
              </div>
              <FieldError name={`ev_${ev.id}`} />
            </div>
          ))}
        </fieldset>
      ) : (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">
            Katılım durumunuz
          </legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {OPTIONS.map((o) => (
              <label
                key={o.v}
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-line bg-white px-3 py-3 text-sm font-semibold has-checked:border-brand has-checked:bg-brand-50 has-checked:text-brand"
              >
                <input
                  type="radio"
                  name="status"
                  value={o.v}
                  defaultChecked={current.status === o.v}
                  className="accent-brand"
                  required
                />
                {o.label}
              </label>
            ))}
          </div>
          <FieldError name="status" />
        </fieldset>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Kaç kişi geleceksiniz?"
          name="attending"
          hint={
            partySize > 1
              ? `Davetiyeniz ${partySize} kişiliktir`
              : "Davetiyeniz 1 kişiliktir"
          }
        >
          <Input
            name="attending"
            type="number"
            min={1}
            max={partySize}
            defaultValue={
              current.attending && current.attending > 0
                ? current.attending
                : partySize
            }
          />
        </Field>
        <Field label="Yemek tercihi (isteğe bağlı)" name="meal">
          <Input
            name="meal"
            maxLength={64}
            defaultValue={current.meal ?? ""}
            placeholder="ör. vejetaryen"
          />
        </Field>
      </div>
      <Field label="Çifte notunuz (isteğe bağlı)" name="message">
        <Textarea
          name="message"
          rows={3}
          maxLength={500}
          defaultValue={current.message ?? ""}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton pendingText="Gönderiliyor…">
          {current.status === "pending"
            ? "Yanıtımı gönder"
            : "Yanıtımı güncelle"}
        </SubmitButton>
        <FormAlert />
      </div>
      <p className="text-xs text-muted">
        Yanıtınız çiftle ve çiftin yetki verdiği kişilerle paylaşılır, düğün
        planlaması dışında kullanılmaz.{" "}
        <Link
          href="/yasal/misafir-aydinlatma-metni"
          target="_blank"
          className="underline"
        >
          Aydınlatma metni
        </Link>
      </p>
    </ActionForm>
  );
}
