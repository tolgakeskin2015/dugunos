import type { Guide } from "./types";

/** Balayı yazıları (3. dalga). Vize ve giriş koşulları değişebildiği için resmî kaynağa yönlendirilir; fiyat verilmez. */
const D = "2026-12-16";

export const EK_BALAYI: Guide[] = [
  {
    slug: "yurt-ici-balayi-rotalari",
    title: "Yurt İçi Balayı Rotaları: Mevsime Göre Türkiye'de Balayı Önerileri",
    metaTitle: "Yurt İçi Balayı Rotaları: Mevsime Göre En Güzel Yerler",
    description: "Türkiye'de balayı nereye gidilir? Ege, Akdeniz, Kapadokya, Karadeniz ve kış rotaları; mevsime göre öneriler, konaklama türleri ve rota planlama ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["yurt içi balayı", "türkiye balayı yerleri", "balayı nereye gidilir", "kapadokya balayı", "ege balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Pasaport ve vize derdi olmadan unutulmaz bir balayı: mevsime göre Türkiye'nin en romantik rotaları.",
    body: `Türkiye, birbirinden farklı coğrafyaları sayesinde yılın her mevsiminde balayı için seçenek sunar. Yurt içi balayı; vize ve uzun uçuş gerektirmemesi, esnek planlama imkânı ve dil kolaylığı nedeniyle birçok çiftin ilk tercihidir.

## Rotanızı belirlemeden önce

Rota seçimini kolaylaştıracak üç soru:

1. **Nasıl bir tatil istiyorsunuz?** Deniz ve dinlenme mi, keşif ve gezi mi, doğa ve sakinlik mi?
2. **Kaç gününüz var?** Kısa bir balayında tek bir bölgede kalmak, uzun bir balayında birden fazla durağı birleştirmek mantıklıdır.
3. **Düğün hangi mevsimde?** Deniz rotaları için yaz ve erken sonbahar, kış rotaları için aralık ile mart arası uygundur.

## Ege kıyıları

Ege, taş evleri, rüzgârlı koyları ve zeytin bahçeleriyle sakin ve romantik bir balayı sunar.

- **Bozcaada ve Ayvalık:** Bağlar, taş sokaklar, butik oteller ve sakin bir tempo.
- **Alaçatı ve Çeşme:** Rüzgâr sörfü, plajlar, canlı akşamlar ve butik konaklama.
- **Bodrum yarımadası:** Koylar, tekne turları, şık oteller ve gece hayatı.

En uygun dönem: geç ilkbahar, yaz ve erken sonbahar. Yaz aylarının yoğun dönemlerinde konaklamayı erken ayırtın.

## Akdeniz kıyıları

Turkuaz koylar, antik kentler ve uzun yaz mevsimiyle Akdeniz, deniz tatili isteyen çiftler için klasik bir tercihtir.

- **Kaş ve Kalkan:** Dalış, kano, koy gezileri ve manzaralı butik oteller.
- **Fethiye ve Ölüdeniz:** Yamaç paraşütü, tekne turları ve doğa yürüyüşleri.
- **Göcek:** Mavi yolculuk ve koylar arası tekne tatili.

Akdeniz'de deniz mevsimi Ege'ye göre daha uzun sürer. Ekim ayında bile denize girilebilen günler olabilir.

## Kapadokya

Peri bacaları, mağara oteller ve sıcak hava balonlarıyla Kapadokya, en çok fotoğraflanan balayı rotalarından biridir.

- Sabah erken saatlerde yapılan balon turları en bilinen deneyimdir. Balon uçuşları hava koşullarına bağlıdır ve iptal olabilir; birkaç günlük bir konaklama planlamak şansınızı artırır.
- Mağara otellerde konaklama, vadilerde yürüyüş ve at turu, yer altı şehirleri ziyareti öne çıkan aktivitelerdir.
- İlkbahar ve sonbahar en ılıman dönemlerdir. Kışın karlı manzaralar ayrı bir güzellik sunar.

## Karadeniz yaylaları

Yeşilin her tonu, serin hava ve yayla evleriyle Karadeniz, sıcaktan kaçmak isteyen çiftler için idealdir.

- **Rize ve Artvin yaylaları:** Ayder, Pokut, Macahel gibi yaylalar doğa ve sakinlik sunar.
- **Trabzon çevresi:** Uzungöl ve Sümela Manastırı en çok ziyaret edilen noktalardandır.

Yaz ayları yayla gezileri için en uygun dönemdir. Karadeniz'de yağmur sık görülür; yanınıza yağmurluk alın.

## Kış balayı rotaları

Kış düğünlerinin ardından kayak merkezleri ve termal oteller iyi bir seçenektir:

- **Kayak merkezleri:** Uludağ, Kartalkaya, Palandöken ve Sarıkamış kış tatili için öne çıkar.
- **Termal oteller:** Afyonkarahisar, Bolu ve çevresindeki termal tesisler dinlendirici bir balayı sunar.
- **Şehir kaçamakları:** İstanbul, Mardin veya Safranbolu gibi tarihi şehirlerde kültür odaklı bir balayı.

## Konaklama seçimi

- **Butik oteller:** Az odalı, kişisel hizmetli ve sakin.
- **Her şey dahil tatil köyleri:** Planlama derdi olmadan dinlenmek isteyenler için.
- **Villa ve bungalov:** Mahremiyet isteyen çiftler için.
- **Mağara ve taş evler:** Bölgeye özgü deneyim arayanlar için.

Otele rezervasyon yaparken balayı çifti olduğunuzu belirtin; bazı oteller balayı çiftlerine küçük sürprizler hazırlar.

Genel planlama için [balayı planlama rehberi](/rehber/balayi-planlama-rehberi), valiz için [balayı valizi listesi](/rehber/balayi-valizi-listesi) yazılarımıza bakın.`,
    faq: [
      { q: "Türkiye'de balayı için en güzel yerler nereleri?", a: "Ege'de Bozcaada, Ayvalık, Alaçatı ve Bodrum; Akdeniz'de Kaş, Kalkan, Fethiye ve Göcek; Kapadokya; Karadeniz yaylaları ve kışın kayak merkezleri en çok tercih edilen rotalar arasındadır." },
      { q: "Kışın yurt içinde balayı nereye gidilir?", a: "Uludağ, Kartalkaya, Palandöken ve Sarıkamış gibi kayak merkezleri, termal oteller ve Kapadokya, Mardin, Safranbolu gibi tarihi şehirler kış balayı için uygundur." },
      { q: "Kapadokya'da balon turu garanti mi?", a: "Hayır. Balon uçuşları hava koşullarına bağlıdır ve rüzgâr veya görüş nedeniyle iptal olabilir. Birkaç günlük konaklama planlamak uçuş şansınızı artırır." },
    ],
    services: [{ label: "Balayı", href: "/kategori/balayi" }, { label: "Villa ve otel", href: "/kategori/villa-ve-otel" }],
    related: ["balayi-planlama-rehberi", "yurt-disi-balayi-planlama", "balayi-valizi-listesi"],
  },
  {
    slug: "yurt-disi-balayi-planlama",
    title: "Yurt Dışı Balayı Planlama: Pasaport, Vize, Sigorta ve Rota Seçimi",
    metaTitle: "Yurt Dışı Balayı Planlama: Pasaport, Vize ve Sigorta Rehberi",
    description: "Yurt dışında balayı planlarken pasaport geçerliliği, vize başvurusu zamanlaması, seyahat sağlık sigortası, soyadı ve bilet uyumu, rota ve mevsim seçimi için kontrol listesi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["yurt dışı balayı", "balayı vize", "balayı pasaport", "balayı seyahat sigortası", "yurt dışı balayı planlama"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Yurt dışı balayında en büyük riskler belge kaynaklıdır. Pasaporttan vizeye, sigortadan bilete kadar planlama listesi.",
    body: `Yurt dışında bir balayı, hayatınızın en güzel seyahatlerinden biri olabilir. Ancak düğün telaşında gözden kaçan bir pasaport tarihi veya gecikmiş bir vize başvurusu planları altüst edebilir. Bu rehber, planlamayı adım adım ilerletmenize yardımcı olur.

> Vize ve giriş koşulları ülkeden ülkeye farklıdır ve değişebilir. Gitmeyi planladığınız ülkenin resmî konsolosluk veya büyükelçilik sayfasından ve T.C. Dışişleri Bakanlığı'nın seyahat bilgilerinden güncel koşulları kontrol edin.

## 1. Pasaport kontrolü

- **Geçerlilik süresi:** Birçok ülke, pasaportun dönüş tarihinden sonra belirli bir süre daha geçerli olmasını şart koşar. Pasaportlarınızın bitiş tarihini hemen kontrol edin.
- **Boş sayfa:** Bazı ülkeler vize ve giriş damgası için boş sayfa ister.
- **Soyadı değişikliği:** Evlilikle soyadınız değişecekse ve balayı nikâhtan hemen sonraysa, biletinizi mevcut pasaportunuzdaki isimle alın. Yeni pasaportun çıkması zaman alabilir. Ayrıntılar için [evlenince soyadı](/rehber/evlenince-soyadi) rehberimize bakın.

## 2. Vize başvurusu

- Vize gerektiren bir ülkeye gidecekseniz başvurunuzu erken yapın. Yoğun sezonlarda randevu bulmak zorlaşabilir.
- Vize başvurusunda istenen belgeler arasında konaklama ve uçuş rezervasyonu, banka hesap dökümü, çalışma belgesi ve seyahat sağlık sigortası olabilir.
- Evlilik cüzdanınız henüz çıkmadıysa bunun başvuruyu nasıl etkileyeceğini konsolosluğa veya vize başvuru merkezine sorun.
- Vize sonucu çıkmadan iade edilemeyen bilet ve konaklama satın almaktan kaçının.

## 3. Seyahat sağlık sigortası

Seyahat sağlık sigortası bazı vize başvurularında zorunludur; zorunlu olmasa da yurt dışında beklenmedik sağlık masraflarına karşı önemlidir. Poliçe seçerken:

- Teminat kapsamını ve limitini okuyun.
- Seyahat iptali, bagaj kaybı ve uçuş gecikmesi teminatlarının olup olmadığını kontrol edin.
- Dalış, kayak veya macera sporları planlıyorsanız bunların kapsamda olduğundan emin olun.

## 4. Rota ve mevsim

Rota seçiminde mevsim belirleyicidir. Bazı tropik bölgelerde yağmur veya kasırga mevsimi vardır; bazı Avrupa şehirleri yazın kalabalık ve sıcak olabilir. Gitmeden önce şunlara bakın:

- Seyahat tarihinizdeki ortalama hava durumu ve yağış
- Bölgenin turizm sezonu (yoğun sezonda fiyatlar ve kalabalık artar)
- Uçuş süresi ve aktarma sayısı; düğün yorgunluğuyla çok uzun yolculuklar zorlayıcı olabilir
- Saat farkı

## 5. Para ve ödeme

- Kartlarınızın yurt dışında kullanıma açık olduğundan emin olun ve bankanıza seyahat tarihlerinizi bildirin.
- Yurt dışı kullanımda uygulanan komisyon ve kur farklarını bankanıza sorun.
- Yanınızda bir miktar nakit bulundurun.
- Takılarınızı yurt dışına çıkarırken gümrük kurallarını kontrol edin.

## 6. Sağlık

- Gideceğiniz ülke için önerilen veya zorunlu aşılar olup olmadığını öğrenin; bu bilgi için bir sağlık kuruluşuna danışın.
- Düzenli kullandığınız ilaçları reçeteleriyle birlikte yanınıza alın.

## Balayı planlama zaman çizelgesi

| Zaman | Adım |
|---|---|
| Düğünden 6 ay önce | Rota ve tarih belirleme, pasaport kontrolü |
| 4-5 ay önce | Vize başvurusu (gerekiyorsa), uçuş ve konaklama |
| 2 ay önce | Seyahat sigortası, aktivite rezervasyonları |
| 2 hafta önce | Döviz, kart bildirimi, belge kopyaları |
| 1 hafta önce | Valiz hazırlığı |

Balayının genel planlaması için [balayı planlama rehberi](/rehber/balayi-planlama-rehberi), valiz için [balayı valizi listesi](/rehber/balayi-valizi-listesi) yazılarımıza bakın.`,
    faq: [
      { q: "Balayı için pasaport ne kadar geçerli olmalı?", a: "Ülkeden ülkeye değişir. Birçok ülke pasaportun dönüş tarihinden sonra belirli bir süre daha geçerli olmasını ister. Gideceğiniz ülkenin resmî kaynaklarından güncel koşulu kontrol edin." },
      { q: "Soyadım değişecekse balayı biletini hangi isimle almalıyım?", a: "Bileti seyahat sırasında kullanacağınız pasaporttaki isimle alın. Yeni pasaportunuz balayından önce çıkmayacaksa mevcut pasaportunuzdaki ismi kullanın." },
      { q: "Balayında seyahat sigortası gerekli mi?", a: "Bazı vize başvurularında zorunludur. Zorunlu olmasa da yurt dışında beklenmedik sağlık masraflarına karşı önerilir. Teminat kapsamını ve limitini dikkatle okuyun." },
    ],
    services: [{ label: "Balayı", href: "/kategori/balayi" }, { label: "VIP transfer", href: "/kategori/vip-transfer" }],
    related: ["balayi-planlama-rehberi", "yurt-ici-balayi-rotalari", "evlilik-sonrasi-resmi-islemler"],
    sources: [{ label: "T.C. Dışişleri Bakanlığı", href: "https://www.mfa.gov.tr" }],
  },
  {
    slug: "balayi-valizi-listesi",
    title: "Balayı Valizi Listesi: Deniz, Şehir ve Kış Balayı İçin Kontrol Listesi",
    metaTitle: "Balayı Valizi Listesi: Ne Götürülür? Eksiksiz Kontrol Listesi",
    description: "Balayı valizine neler konur? Belgeler, kıyafetler, bakım ürünleri, sağlık çantası ve elektronik eşyalar; deniz, şehir ve kış balayı için ayrı ayrı kontrol listeleri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["balayı valizi", "balayı valiz listesi", "balayına ne götürülür", "balayı çantası", "tatil valiz listesi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Düğün yorgunluğunda unutulan şeyleri önlemek için balayı valizi kontrol listesi: belgelerden bakım ürünlerine.",
    body: `Düğünün hemen ardından yola çıkan çiftler için valiz hazırlamak, son dakikaya kalan ve aceleyle yapılan bir iş olabilir. Bu yüzden valizinizi düğünden birkaç gün önce hazırlamanızı ve aşağıdaki listeyi kullanmanızı öneririz.

## Belgeler ve ödeme

- Kimlik kartı ve pasaport (yurt dışı için)
- Vize (gerekiyorsa)
- Uçuş biletleri ve otel rezervasyon belgeleri (çevrim dışı erişilebilir kopyalarıyla)
- Seyahat sağlık sigortası poliçesi
- Ehliyet (araç kiralayacaksanız; yurt dışında uluslararası ehliyet gerekip gerekmediğini kontrol edin)
- Banka kartları ve bir miktar nakit
- Evlilik cüzdanı veya fotokopisi (bazı otellerde balayı avantajları için istenebilir)
- Tüm belgelerin dijital kopyaları

## Kıyafetler

- Gündüz için rahat kıyafetler
- Akşam yemekleri için bir iki şık kıyafet
- Rahat yürüyüş ayakkabısı ve bir çift şık ayakkabı
- Pijama ve iç giyim
- Hırka veya hafif ceket (uçakta ve akşamları serinlik için)
- Balayı fotoğrafları için özel bir kıyafet (isterseniz)

## Deniz balayı için ek liste

- Mayo ve bikini (en az iki takım)
- Plaj havlusu veya peştemal
- Güneş kremi, dudak koruyucu ve güneş sonrası losyon
- Güneş gözlüğü ve şapka
- Su geçirmez telefon kılıfı
- Deniz ayakkabısı (taşlı plajlar için)
- Sinek kovucu

## Şehir balayı için ek liste

- Gün boyu yürümeye uygun ayakkabılar
- Küçük bir sırt çantası veya çapraz çanta
- Taşınabilir şarj cihazı
- Hava durumuna göre şemsiye
- Müze ve dini mekân ziyaretleri için kapalı kıyafetler

## Kış balayı için ek liste

- Termal içlik, kalın çorap ve bere, eldiven, atkı
- Su geçirmez mont ve bot
- Kayak yapacaksanız kayak kıyafeti (bazı merkezlerde kiralanabilir)
- Dudak ve cilt nemlendirici
- Kayak için güneş gözlüğü veya kask

## Bakım ve hijyen

- Diş fırçası ve diş macunu
- Şampuan, saç kremi ve duş jeli (seyahat boyutunda)
- Deodorant ve parfüm
- Cilt bakım ürünleri
- Makyaj malzemeleri ve makyaj temizleyici
- Tıraş malzemeleri
- Tarak ve saç tokaları

Uçakta el bagajında taşınabilecek sıvıların miktarı kurallara tabidir. Seyahat edeceğiniz havayolunun güncel kurallarını kontrol edin.

## Sağlık çantası

- Düzenli kullandığınız ilaçlar (reçeteleriyle birlikte)
- Ağrı kesici ve ateş düşürücü
- Mide ve hazımsızlık için ilaçlar
- Yara bandı
- Deniz tutmasına yatkınsanız buna yönelik önlemler (doktorunuza danışın)

## Elektronik

- Telefon ve şarj cihazı
- Taşınabilir şarj cihazı
- Yurt dışı için priz adaptörü (gideceğiniz ülkenin priz tipini kontrol edin)
- Kulaklık
- Fotoğraf makinesi ve hafıza kartı

## Valiz ipuçları

- Kıyafetleri rulo yaparak katlamak yer kazandırır ve kırışıklığı azaltır.
- Her eşin valizine diğerinin birkaç kıyafetini koymak, valizlerden biri kaybolursa işinizi kolaylaştırır.
- İlk gece için gerekli eşyaları (pijama, bakım ürünleri, şarj cihazı) el bagajında taşıyın.
- Takılarınızı yanınızda taşıyın, bagaja vermeyin.
- Dönüşte alacağınız hediyelikler için valizde yer bırakın.

Balayı planlaması için [balayı planlama rehberi](/rehber/balayi-planlama-rehberi) ve [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazılarımıza bakın.`,
    faq: [
      { q: "Balayı valizi ne zaman hazırlanmalı?", a: "Düğün günü ve öncesi yoğun geçtiği için valizi düğünden birkaç gün önce hazırlamak, unutulan eşya riskini azaltır." },
      { q: "Balayına hangi belgeler götürülmeli?", a: "Kimlik veya pasaport, varsa vize, bilet ve rezervasyon belgeleri, seyahat sigortası poliçesi, banka kartları ve tüm belgelerin dijital kopyaları." },
      { q: "Takılar balayında nerede taşınmalı?", a: "Değerli takıları bagaja vermeyin, el bagajında yanınızda taşıyın. Otelde kasa kullanmak da güvenli bir seçenektir." },
    ],
    services: [{ label: "Balayı", href: "/kategori/balayi" }],
    related: ["balayi-planlama-rehberi", "yurt-disi-balayi-planlama", "gelin-dugun-gunu-cantasi"],
  },
];
