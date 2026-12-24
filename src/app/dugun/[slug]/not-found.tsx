import Link from "next/link";

/** Misafir, yayından kaldırılmış ya da yanlış kopyalanmış davetiye bağlantısını açtığında. */
export default function InvitationNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-5">
      <div className="w-full max-w-md rounded-3xl border border-line bg-white p-8 text-center shadow-soft">
        <h1 className="font-display text-2xl font-semibold text-plum">Bu davetiye şu an açılamıyor</h1>
        <p className="mt-3 text-sm text-muted">Çift davetiyeyi henüz yayınlamamış ya da yayından kaldırmış olabilir. Bağlantının tamamını kopyaladığınızdan emin olun; sorun sürerse davetiyeyi gönderen çiftten yeni bağlantı isteyin.</p>
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-brand hover:underline">DüğünOS ana sayfası</Link>
      </div>
    </main>
  );
}
