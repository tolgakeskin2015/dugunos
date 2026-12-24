# Cloudflare Workers'ta yayın

DüğünOS canlıda Cloudflare Workers (Workers Paid, aylık 5$) üzerinde, [OpenNext](https://opennext.js.org/cloudflare) adaptörüyle çalışır. Veritabanı Supabase (Frankfurt), dosyalar Supabase Storage, e-posta Resend.

## Neden bu ayarlar
- **Şifre özeti scrypt (node:crypto):** Argon2 kütüphanesi yerel (native) modül olduğu için Workers'ta çalışmaz. Yeni özet biçimi `scrypt$14$8$5$<tuz>$<özet>`.
- **Veritabanı istemcisi istek başına:** Workers'ta bir isteğin açtığı bağlantı başka istekte kullanılamaz. `src/db/index.ts` Workers'ta her istek için ayrı istemci açar; `HYPERDRIVE` bağlaması varsa onu kullanır.
- **Worker veritabanının yanında çalışır:** `wrangler.jsonc` → `placement.region` (Frankfurt). Yanıttaki `cf-placement` başlığı (ör. `remote-FRA`) nerede çalıştığını gösterir. Statik dosyalar ziyaretçiye en yakın merkezden gelir. Bu yüzden Hyperdrive şart değildir.
- **Hazır tutulan sayfalar:** beş dakikalık zamanlanmış görev `cloudflare/edge-cache.ts` → `WARM_PATHS` listesindeki sayfaları açar; önbellek ve Worker uyanık kalır.
- **E-posta HTTP ile:** `RESEND_API_KEY` tanımlıysa e-postalar Resend API'siyle gider (SMTP gerekmez).
- **Derleme gizli değişken istemez:** `next build` sırasında `src/lib/env.ts` yer tutucu değerler kullanır ve canlı ortam denetimlerini atlar. Denetimler çalışma anında uygulanır.
- **Görseller:** `images.unoptimized` (görseller zaten WebP).

## Yerelde deneme
```bash
cp .dev.vars.example .dev.vars   # yerel veritabanı adresini yazın
npm run cf:preview               # http://localhost:8787
```

## İlk kurulum (Cloudflare paneli)
1. **Workers Paid** planı: Compute → Workers plans → Paid.
2. **Worker'ı GitHub'a bağlama:** Workers & Pages → Create → Import a repository → `tolgakeskin2015/dugunos`, dal `main`.
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
   - Worker adı `dugunos` (wrangler.jsonc ile aynı olmalı).
3. **Gizli değişkenler** (Worker → Settings → Variables and Secrets → Secret):
   - `DATABASE_URL`: Supabase işlem havuzu adresi (6543), bkz. proje dosyası `supabase/baglanti-bilgileri.md`
   - `DATA_ENCRYPTION_KEY`: `openssl rand -base64 32` (ayrıca güvenli yerde saklayın)
   - `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`: Supabase → Storage → S3 Configuration
   - `RESEND_API_KEY`: Resend → API Keys
   - (İsteğe bağlı) `ANTHROPIC_API_KEY`
   Gizli olmayan ayarlar `wrangler.jsonc` içindeki `vars` bölümündedir.
4. **(Önerilir) Hyperdrive:** Storage & databases → Hyperdrive → Supabase oturum havuzu adresi (5432). Oluşan kimliği `wrangler.jsonc` içindeki `hyperdrive` satırına yazın.
5. **Alan adı:** dugunos.com Cloudflare'e eklenir, Natro'da DNS sunucuları Cloudflare'in verdiği iki adresle değiştirilir. Ardından Worker → Settings → Domains & Routes → Custom domain: `dugunos.com` ve `www.dugunos.com`.
6. **Resend:** dugunos.com alan adını ekleyin; verdiği DNS kayıtlarını (SPF, DKIM, DMARC) Cloudflare DNS'e girin.
7. İlk yönetici: yerelde `DATABASE_URL=<oturum havuzu 5432> ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run admin:create`.

## Sonraki göçler
Göçler Cloudflare'den bağımsızdır: `DATABASE_URL_DIRECT` (5432) ile `npm run db:migrate`.

## Zamanlanmış görev
`wrangler.jsonc` → `triggers.crons` beş dakikada bir `cloudflare/worker.ts` içindeki `scheduled` işlevini çalıştırır; o da
imzalı bir istekle `/api/v1/sosyal/cron` adresini çağırır. Ek gizli anahtar gerekmez. Ayrıntı: [SOSYAL-MEDYA.md](SOSYAL-MEDYA.md).

## Gelen e-posta (info@dugunos.com)
Cloudflare **Email Routing** iletiyi `cloudflare/worker.ts` içindeki `email` işlevine verir; panelde **E-posta Merkezi**'ne düşer.
Kural: Email Service → Email Routing → dugunos.com → Routing rules → `info@dugunos.com` → *Send to a Worker* → `dugunos`.
Yeni bir adres (ör. `destek@`) için aynı kuralı eklemek yeterlidir. Kayıt başarısız olursa Cloudflare geçici hata döner ve gönderen
sunucu yeniden dener. Yanıtlar Resend ile `info@dugunos.com` adresinden gider. İsteğe bağlı yedek kopya adresi panelden ayarlanır ve
Cloudflare'de "Destination addresses" bölümünde doğrulanmış olmalıdır. Kök alan adının SPF kaydında `_spf.mx.cloudflare.net` kalmalıdır.
