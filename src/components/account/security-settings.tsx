"use client";
import { useActionState } from "react";
import { confirmTotp, disableTotp, startTotpSetup } from "@/server/actions/account";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";

export function TwoFactorSettings({ enabled }: { enabled: boolean }) {
  const [setup, start, pending] = useActionState(startTotpSetup, undefined);
  if (enabled)
    return (
      <div>
        <p className="text-sm text-success">İki aşamalı doğrulama etkin.</p>
        <ActionForm action={disableTotp} className="mt-3 flex flex-wrap items-end gap-3">
          <Field label="Kapatmak için şifreniz" name="password"><Input name="password" type="password" autoComplete="current-password" /></Field>
          <SubmitButton variant="outline">Kapat</SubmitButton>
          <div className="w-full"><FormAlert /></div>
        </ActionForm>
      </div>
    );
  const data = setup?.data as { qr: string; secret: string } | undefined;
  return (
    <div>
      <p className="text-sm text-muted">Giriş yaparken şifrenize ek olarak doğrulama uygulamanızdaki (Google Authenticator, Microsoft Authenticator vb.) kod istenir.</p>
      {!data ? (
        <form action={start} className="mt-3">
          {setup?.error && <p role="alert" className="mb-2 text-sm text-red-700">{setup.error}</p>}
          <button disabled={pending} className="brand-gradient h-10 rounded-full px-5 text-sm font-semibold text-white">{pending ? "Hazırlanıyor…" : "Kurulumu Başlat"}</button>
        </form>
      ) : (
        <div className="mt-3 flex flex-wrap items-start gap-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={data.qr} alt="İki aşamalı doğrulama QR kodu" className="size-40 rounded-xl border border-line" />
          <ActionForm action={confirmTotp} className="min-w-60 flex-1 space-y-3">
            <p className="text-sm">QR kodu uygulamanızla tarayın veya anahtarı elle girin:</p>
            <code className="block rounded-lg bg-stone-100 px-2 py-1 text-xs break-all">{data.secret}</code>
            <Field label="Uygulamadaki 6 haneli kod" name="code"><Input name="code" inputMode="numeric" maxLength={6} /></Field>
            <FormAlert />
            <SubmitButton>Etkinleştir</SubmitButton>
          </ActionForm>
        </div>
      )}
    </div>
  );
}
