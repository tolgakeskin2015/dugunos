# Destek Hattı

Sitedeki sohbet düğmesi, asistan ve info@ yanıt taslakları. Yönetim: **Yönetim → Destek Hattı** (`admin.support.manage`).

- **Akış:** hazır soru (onaylı metin, yapay zekâsız) → serbest soru (Cloudflare Workers AI) → çözülemezse "Ekibe aktar". Aktarılan sohbete asistan karışmaz; yöneticinin yanıtı pencerede görünür, kişi sitede değilse e-postayla gider.
- **Bilgi kaynağı:** `src/content/destek/index.ts`, panelden öğretilenler (`support_entries`), rehber özeti (`public/destek/rehber.json`, derlemede üretilir) ve gerçek firma araması. Bir özellik değişince ilgili hazır bilgi de güncellenmelidir.
- **Maliyet:** günlük 10.000 nöronluk ücretsiz hakkın 8.000'inde durur (`DAILY_NEURON_CAP`, `ai_daily_usage`). Hak bitince hazır bilgiler ve ekibe aktarma çalışmayı sürdürür.
- **Gizlilik:** e-posta, telefon, kimlik/kart/IBAN ve bilinen adlar modele gitmeden çıkarılır (`redact`). Sohbetler son mesajdan 180 gün sonra silinir.
- **E-posta taslağı:** gelen soruya `mail_drafts.ai = true` taslak yazılır, kendiliğinden gönderilmez. Şikâyet, para, hukuk, bülten ve doğrulanamayan gönderenlerde taslak yoktur.
- **Ayarlar:** sohbet düğmesi ve taslaklar varsayılan olarak kapalıdır; panelden açılır.
