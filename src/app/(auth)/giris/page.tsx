import Link from "next/link";
import type { Metadata } from "next";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { login } from "@/server/actions/auth";

export const metadata: Metadata = { title: "Giriş Yap", robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; sifre?: string; eposta?: string; hesap?: string }> }) {
  const sp = await searchParams;
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-plum">Tekrar hoş geldiniz</h1>
      <p className="mt-2 text-muted">Hesabınıza giriş yapın. Çiftler ve işletmeler aynı giriş ekranını kullanır.</p>
      {sp.hesap === "kapatildi" && <p role="status" className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-success">Hesabınız kapatıldı ve oturumunuz sonlandırıldı. Kişisel verileriniz en geç 30 gün içinde silinir.</p>}
      {sp.sifre === "yenilendi" && <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-success">Şifreniz yenilendi. Yeni şifrenizle giriş yapabilirsiniz.</p>}
      {sp.eposta === "dogrulandi" && <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm text-success">E-posta adresiniz doğrulandı. Teşekkürler!</p>}
      {sp.eposta === "gecersiz" && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">Doğrulama bağlantısı geçersiz ya da süresi dolmuş. Giriş yaptıktan sonra panelinizden yeni bağlantı isteyebilirsiniz.</p>}
      <ActionForm action={login} className="mt-8 space-y-4">
        <FormAlert />
        <input type="hidden" name="next" value={sp.next ?? ""} />
        <Field label="E-posta" name="email">
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <Field label="Şifre" name="password">
          <Input name="password" type="password" autoComplete="current-password" required />
        </Field>
        <div className="flex items-center justify-between text-sm">
          <Link href="/sifremi-unuttum" className="font-medium text-brand hover:underline">
            Şifremi unuttum
          </Link>
        </div>
        <SubmitButton size="lg" className="w-full" pendingText="Giriş yapılıyor…">
          Giriş Yap
        </SubmitButton>
      </ActionForm>
      <p className="mt-6 text-center text-sm text-muted">
        Hesabınız yok mu?{" "}
        <Link href={`/kayit${sp.next ? `?next=${encodeURIComponent(sp.next)}` : ""}`} className="font-semibold text-brand hover:underline">
          Ücretsiz kayıt olun
        </Link>
      </p>
    </>
  );
}
