import type { Guide } from "./types";

/** Mekân türleri, sezon ve organizasyon kümesi. Kural: uydurma rakam/fiyat yok. */
const D = "2026-12-16";

export const EK_MEKAN: Guide[] = [
  {
    slug: "kir-dugunu-rehberi",
    title: "Kır Düğünü Rehberi: Mekân, Hava Planı ve Organizasyon",
    metaTitle: "Kır Düğünü Rehberi: Mekân Seçimi, Hava Planı ve Süsleme",
    description: "Kır düğünü nasıl planlanır? Kır düğünü mekânı seçimi, yağmur ve rüzgâr planı, elektrik ve ses altyapısı, ulaşım, süsleme, kıyafet ve misafir konforu için eksiksiz rehber.",
    audience: "cift",
    topic: "mekan",
    keywords: ["kır düğünü", "kır düğünü mekanları", "kır düğünü organizasyonu", "açık hava düğünü", "bahçe düğünü"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Doğanın içinde romantik bir düğün: mekân seçimi, yağmur planı, teknik altyapı ve misafir konforu için bilmeniz gerekenler.",
    body: `Kır düğünü, açık havada, bahçede veya doğal bir alanda yapılan; samimi ve romantik atmosferiyle öne çıkan bir düğün türüdür. Güzelliği kadar planlama gerektiren detayları da vardır.

## Mekân seçerken

- **Kapasite ve düzen:** Davetli sayınız için masa düzeni, dans pisti ve sahne alanı.
- **Zemin:** Çim, taş veya ahşap platform; topuklu ayakkabılar ve sandalyeler için önemli.
- **Kapalı alternatif:** Yağmur veya rüzgâr durumunda kullanılabilecek kapalı alan veya çadır.
- **Gelin odası:** Hazırlık ve rötuş için.
- **Tuvalet sayısı ve temizliği**
- **Ses kısıtlaması:** Yerleşim yerlerine yakın mekânlarda müzik saati sınırlanabilir.

Düğün salonu sorularının tam listesi için [düğün salonu seçerken sorulacak 25 soru](/rehber/dugun-salonu-secimi) yazımıza bakın.

## Hava planı (B planı)

Kır düğününün en önemli konusu havadır:

- Mekânın yağmur planını **yazılı** alın: çadır, kapalı salon veya tente.
- Çadır kurulacaksa kim kuracak, ücreti kime ait?
- Sıcak havalarda gölge alanlar, su ikramı ve vantilatör.
- Serin akşamlar için battaniye veya ısıtıcı.
- Rüzgâr için masa süslemelerini ve mumları sabitleyin.

## Teknik altyapı

- Elektrik kapasitesi ses, ışık ve ikram ekipmanları için yeterli mi? Jeneratör var mı?
- Akşam aydınlatması: zincir lambalar, fenerler, spot ışıklar.
- Ses sistemi açık alanda yeterli mi?

## Ulaşım ve otopark

- Şehir dışındaki mekânlarda misafirler için servis planlayın.
- Mekânın konumunu davetiyeye karekodla ekleyin.
- Gece dönüşü için ulaşım saatlerini belirleyin.

## Kıyafet ve konfor

- Gelin ve misafirler için kalın topuklu veya düz ayakkabı ([gelin ayakkabısı](/rehber/gelin-ayakkabisi-secimi)).
- Uzun kuyruklu gelinlikler çimde kirlenebilir; toplama çözümü isteyin.
- Böcek kovucu, güneş kremi ve şemsiye köşesi misafirler için güzel bir jest.

## Süsleme

Kır düğünlerinde doğal malzemeler öne çıkar: ahşap masalar, kır çiçekleri, keten örtüler, fenerler. Organizasyon firmasıyla kurulum ve söküm saatlerini mekânla birlikte netleştirin.

## Zamanlama

Gün batımı saatine göre tören zamanı belirleyin; ışık fotoğraflar için en güzel bu saatlerde olur. Akış için [düğün günü akışı](/rehber/dugun-gunu-akisi).`,
    faq: [
      { q: "Kır düğününde yağmur yağarsa ne olur?", a: "Mekânın yazılı bir yağmur planı olmalıdır: çadır, tente veya kapalı alan. Çadırın kim tarafından kurulacağını ve ücretini önceden netleştirin." },
      { q: "Kır düğünü için en uygun mevsim hangisi?", a: "Genellikle ilkbahar sonu, yaz ve sonbahar başı tercih edilir. Bölgenizin iklimine ve gün batımı saatine göre karar verin; her durumda bir hava planı yapın." },
    ],
    services: [{ label: "Kır düğünü mekânları", href: "/kategori/kir-dugunu" }, { label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Ses ve ışık", href: "/kategori/ses-ve-isik-sistemleri" }],
    related: ["dugun-salonu-secimi", "dugun-salonu-mu-kir-dugunu-mu", "dugun-gunu-akisi"],
  },
  {
    slug: "otel-dugunu-rehberi",
    title: "Otel Düğünü Rehberi: Avantajlar, Paketler ve Sorulacaklar",
    metaTitle: "Otel Düğünü Rehberi: Paketler, Avantajlar ve Sorular",
    description: "Otel düğünü nasıl planlanır? Otel düğününün avantajları, balo salonu ve bahçe seçenekleri, paket içerikleri, misafir konaklaması, gelin odası ve sözleşmede dikkat edilecekler.",
    audience: "cift",
    topic: "mekan",
    keywords: ["otel düğünü", "otel düğün paketleri", "otelde düğün", "balo salonu düğün", "otel nikah"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Yemek, konaklama ve hizmet tek çatı altında: otel düğününün avantajları ve teklif alırken sormanız gerekenler.",
    body: `Otel düğünleri, mekân, ikram, servis ve konaklamayı tek bir yerde sunmasıyla öne çıkar. Özellikle şehir dışından misafiri olan çiftler için pratik bir seçimdir.

## Avantajları

- **Tek muhatap:** Yemek, servis, teknik altyapı ve konaklama aynı yerden.
- **Konaklama:** Gelin-damat süiti ve misafirler için oda bloku.
- **Profesyonel servis:** Deneyimli banket ekipleri.
- **Hava bağımsızlığı:** Balo salonları kapalı; bahçe alternatifi olan oteller esneklik sunar.

## Dikkat edilecekler

- Bazı otellerde dışarıdan tedarikçi (fotoğrafçı, organizasyon, pasta) getirmek kısıtlanabilir veya ek ücrete tabi olabilir.
- Aynı gün otelde başka etkinlikler olabilir; giriş alanları ve otopark paylaşılabilir.
- Paket içeriği ile "ekstra" kalemleri net ayırın.

## Teklif alırken sorulacaklar

1. Paket kişi başı mı? Minimum kişi sayısı var mı?
2. Menü seçenekleri neler, tadım yapılabiliyor mu?
3. Pasta, süsleme, ses-ışık, sahne ve dans pisti pakete dahil mi?
4. Gelin-damat süiti dahil mi? Misafirler için indirimli oda bloku var mı?
5. Otopark ve vale ücretsiz mi?
6. Dışarıdan tedarikçi getirme kuralları neler?
7. Etkinlik saat kaçta bitmeli, süre aşımı ücreti nedir?
8. Kapora, ödeme planı ve iptal koşulları neler?

## Misafir konaklaması

- Oda bloku için son rezervasyon tarihini öğrenin ve davetiyeye ekleyin.
- Şehir dışı misafirlere havalimanı/otogar transferi organize edilebilir.
- Ertesi gün için bir veda kahvaltısı düşünülebilir.

## Nikâh

Birçok otel nikâh töreni için bahçe, teras veya ayrı bir salon sunar. Evlendirme memurunun otele gelmesi için belediyeyle ayrıca görüşmeniz gerekir ([nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler)).

Mekân sorularının genel listesi için [düğün salonu seçimi](/rehber/dugun-salonu-secimi).`,
    faq: [
      { q: "Otel düğününde nelere dikkat edilmeli?", a: "Paket içeriği ile ekstra kalemleri, dışarıdan tedarikçi getirme kurallarını, minimum kişi sayısını, süre aşımı ücretini ve iptal koşullarını yazılı alın." },
      { q: "Otel düğününde nikâh kıyılabilir mi?", a: "Evet. Birçok otel nikâh için bahçe, teras veya ayrı bir salon sunar; evlendirme memurunun otele gelmesi için belediyeyle ayrıca görüşmeniz gerekir." },
    ],
    services: [{ label: "Otel düğünü", href: "/kategori/otel-dugunu" }, { label: "VIP transfer", href: "/kategori/vip-transfer" }],
    related: ["dugun-salonu-secimi", "kucuk-dugun-ve-nikah-yemegi", "dugun-yemegi-menusu"],
  },
  {
    slug: "tekne-dugunu-rehberi",
    title: "Tekne Düğünü Rehberi: Kapasite, Güvenlik ve Organizasyon",
    metaTitle: "Tekne Düğünü Rehberi: Kapasite, Güvenlik ve Organizasyon",
    description: "Tekne düğünü nasıl yapılır? Tekne kapasitesi ve ruhsat, güvenlik, hava ve deniz durumu planı, biniş iskelesi, ikram, müzik, kıyafet ve misafir konforu için rehber.",
    audience: "cift",
    topic: "mekan",
    keywords: ["tekne düğünü", "teknede düğün", "tekne düğünü organizasyonu", "boğazda düğün", "yat düğünü"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Deniz üstünde bir düğün: tekne seçimi, güvenlik, hava planı ve misafir konforu için kontrol listesi.",
    body: `Tekne düğünleri, manzarası ve farklı atmosferiyle unutulmaz bir deneyim sunar. Ancak denizde olmak; kapasite, güvenlik ve hava konularında ek planlama gerektirir.

## Tekne seçimi

- **Kapasite:** Teknenin **ruhsatlı yolcu kapasitesini** sorun ve davetli sayınızın bunu aşmamasına dikkat edin.
- **Ruhsat ve sigorta:** Teknenin ticari yolcu taşıma belgeleri ve sigortası güncel mi?
- **Alanlar:** Kapalı salon, açık güverte, gelin odası ve tuvalet sayısı.
- **Mutfak:** İkram teknede mi hazırlanıyor, yoksa catering mi geliyor?

## Güvenlik

- Can yelekleri ve güvenlik ekipmanlarının yeterliliğini sorun.
- Çocuklar ve yaşlı misafirler için güverte kenarlarında dikkatli olunmalı.
- Alkol servisi yapılacaksa güvenlik önlemleri daha da önem kazanır.

## Hava ve deniz durumu

- Rüzgâr ve dalga nedeniyle sefer iptal veya rota değişikliği olabilir. **İptal ve erteleme koşullarını** yazılı alın.
- Tekne demirli mi kalacak, tur mu atacak? Deniz tutmasına yatkın misafirler için demirli düğün daha rahat olabilir.
- Akşam serinliği için şal veya battaniye bulundurun.

## Biniş ve ulaşım

- Biniş iskelesinin adresi, otoparkı ve erişilebilirliği.
- Misafirlerin biniş saatini net bildirin; tekne kalktıktan sonra katılım mümkün olmayabilir.
- Dönüş saati ve iniş noktası.

## İkram ve müzik

- Sınırlı mutfak alanı nedeniyle menü seçenekleri daha az olabilir.
- Ses sistemi ve elektrik kapasitesini sorun; bazı bölgelerde ses sınırlamaları olabilir.

## Kıyafet

- Gelinlik için hafif kumaşlar ve kısa kuyruk.
- Topuklu ayakkabılar güvertede kayabilir ve zemine zarar verebilir; düz veya kalın topuklu ayakkabılar tercih edin.
- Rüzgâra karşı saç modeli ve duvak seçimi önemli ([gelin saçı modelleri](/rehber/gelin-saci-modelleri)).`,
    faq: [
      { q: "Tekne düğününde kaç kişi olur?", a: "Teknenin ruhsatlı yolcu kapasitesi kadar. Bu kapasiteyi mutlaka sorun ve davetli sayınızın aşmamasına dikkat edin." },
      { q: "Tekne düğünü hava kötü olursa iptal olur mu?", a: "Rüzgâr ve dalga nedeniyle sefer iptal veya rota değişikliği olabilir. İptal ve erteleme koşullarını sözleşmeye yazdırın." },
    ],
    services: [{ label: "Tekne düğünü", href: "/kategori/tekne-dugunu" }, { label: "Catering", href: "/kategori/catering" }, { label: "DJ", href: "/kategori/dj" }],
    related: ["kir-dugunu-rehberi", "dugun-salonu-secimi", "kucuk-dugun-ve-nikah-yemegi"],
  },
  {
    slug: "kis-dugunu-rehberi",
    title: "Kış Düğünü Rehberi: Avantajlar, Kıyafet ve Konsept",
    metaTitle: "Kış Düğünü Rehberi: Avantajlar, Kıyafet ve Konsept",
    description: "Kış düğünü nasıl planlanır? Sezon dışı tarihlerin avantajları, kış gelinliği ve damatlık, ulaşım ve hava riski, kış konsepti, ikram ve misafir konforu önerileri.",
    audience: "cift",
    topic: "mekan",
    keywords: ["kış düğünü", "kışın düğün", "kış gelinliği", "kış düğünü konsepti", "sezon dışı düğün"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Sezon dışı tarih, sıcak bir atmosfer ve şık kıyafetler: kış düğününün avantajları ve dikkat edilmesi gerekenler.",
    body: `Kış düğünleri, yaz sezonunun yoğunluğundan uzak, sıcak ve samimi bir atmosfer sunar. Doğru planlamayla hem şık hem de bütçe açısından avantajlı olabilir.

## Kış düğününün avantajları

- **Müsaitlik:** Popüler mekânlar ve tedarikçilerde tarih bulmak genellikle daha kolaydır.
- **Fiyat:** Birçok tedarikçi sezon dışı tarihler için farklı fiyatlar uygulayabilir; mutlaka sorun.
- **Atmosfer:** Mumlar, sıcak ışıklar ve kadife dokularla romantik bir ortam.

## Riskler ve önlemler

- **Hava ve ulaşım:** Kar, buzlanma ve yağmur ulaşımı etkileyebilir. Şehir dışından gelen misafirler için alternatif plan yapın.
- **Kısa gün:** Hava erken karardığı için dış çekimi öğle saatlerine veya düğünden önceki bir güne planlayın.
- **Hastalık sezonu:** Düğün haftasında kendinizi koruyun; yeterli uyku ve dinlenme.

## Kıyafet

- **Gelin:** Uzun kollu gelinlikler, saten ve mikado gibi yapılı kumaşlar; dış çekim için kürk etkili bolero, pelerin veya şık bir manto.
- **Damat:** Yünlü kumaştan takım veya smokin; dış çekim için palto.
- **Misafirler:** Davetiyede vestiyer bilgisi vermek iyi bir jest.

## Kış konsepti

- Renkler: bordo, zümrüt yeşili, gece mavisi, altın, beyaz-gümüş
- Mumlar ve sıcak ışık
- Kadife masa örtüleri, kozalak ve kış yeşillikleri
- Sıcak içecek köşesi (salep, sıcak çikolata, çay)

## İkram

Kış menüsünde sıcak çorba, fırın yemekleri ve sıcak tatlılar misafirlerin hoşuna gider ([düğün yemeği menüsü](/rehber/dugun-yemegi-menusu)).

## Mekân

Kapalı, iyi ısıtılan ve vestiyeri olan mekânlar tercih edin. Otel düğünleri, misafir konaklaması nedeniyle kış için pratik bir seçenektir ([otel düğünü](/rehber/otel-dugunu-rehberi)).`,
    faq: [
      { q: "Kış düğünü daha mı uygun maliyetli?", a: "Birçok tedarikçi sezon dışı tarihler için farklı fiyatlar uygulayabilir; ancak bu her tedarikçide geçerli değildir. Fiyat farkını mutlaka sorun." },
      { q: "Kış düğününde dış çekim ne zaman yapılır?", a: "Hava erken karardığı için öğle saatlerinde veya düğünden önceki bir günde yapılması önerilir." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Otel düğünü", href: "/kategori/otel-dugunu" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["otel-dugunu-rehberi", "dugun-butcesi-nasil-hazirlanir", "dugun-salonu-secimi"],
  },
  {
    slug: "kucuk-dugun-ve-nikah-yemegi",
    title: "Küçük Düğün ve Nikâh Yemeği: Samimi Bir Kutlama Planı",
    metaTitle: "Küçük Düğün ve Nikâh Yemeği Nasıl Planlanır?",
    description: "Küçük düğün ve nikâh yemeği nasıl planlanır? Davetli listesini daraltma, restoran ve butik mekân seçimi, menü, nikâh sonrası program, fotoğraf ve bütçe ipuçları.",
    audience: "cift",
    topic: "mekan",
    keywords: ["küçük düğün", "nikah yemeği", "nikah sonrası yemek", "samimi düğün", "butik düğün"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kalabalık yerine samimiyet: küçük bir düğün veya nikâh yemeği için mekân, menü ve program önerileri.",
    body: `Giderek daha fazla çift, büyük bir düğün yerine yakın aile ve arkadaşlarla küçük bir kutlamayı tercih ediyor. Küçük düğünler daha az stresli, daha kişisel ve çoğu zaman daha esnek bir planlama sunar.

## Davetli listesini belirlemek

- "Son bir yılda görüştüğümüz kişiler" gibi net bir kural koymak listeyi daraltmayı kolaylaştırır.
- İki ailenin beklentisini erkenden konuşun.
- Davet edemediğiniz yakınlara nazik bir haber mesajı gönderebilirsiniz.

Ayrıntılı yöntem için [davetli listesi nasıl hazırlanır](/rehber/davetli-listesi-nasil-hazirlanir).

## Mekân seçenekleri

- **Restoran (özel salon veya kapatma):** Menü ve servis hazır.
- **Butik otel veya bahçe:** Nikâh ve yemek aynı yerde.
- **Tarihi konak veya bağ evi:** Karakterli bir atmosfer.
- **Ev veya bahçe:** En samimi seçenek; catering ile desteklenebilir ([catering seçimi](/rehber/catering-secimi)).

## Program örneği

1. Belediye veya mekânda nikâh
2. Aile ve arkadaşlarla fotoğraf
3. Kokteyl ve tanışma
4. Akşam yemeği, kısa konuşmalar ([düğün konuşması](/rehber/dugun-konusmasi-ornekleri))
5. Pasta ve kutlama, isteğe bağlı küçük bir dans

## Küçük düğünde öne çıkan detaylar

- Kişiye özel menü kartları ve isim kartları
- Her misafir için el yazısı teşekkür notu
- Uzun tek bir masa: herkesin birbirini gördüğü sıcak bir düzen
- Kaliteli bir fotoğrafçı: küçük düğünlerde her kare daha kişisel

## Bütçe

Küçük bir düğün, kişi başı harcamayı artırma özgürlüğü verebilir: daha iyi bir menü, daha özel bir mekân veya daha uzun bir balayı. Önceliklerinizi [düğün bütçesi rehberindeki](/rehber/dugun-butcesi-nasil-hazirlanir) yöntemle belirleyin.`,
    faq: [
      { q: "Küçük düğün nasıl yapılır?", a: "Davetli listesini net bir kuralla daraltın, restoran, butik otel veya bahçe gibi samimi bir mekân seçin, nikâh sonrası kokteyl ve akşam yemeğinden oluşan sade bir program planlayın." },
      { q: "Nikâh sonrası yemek nerede yapılır?", a: "Restoranların özel salonları, butik oteller, tarihi konaklar veya catering desteğiyle ev ve bahçeler sık tercih edilen seçeneklerdir." },
    ],
    services: [{ label: "Düğün salonları ve mekânlar", href: "/kategori/dugun-mekanlari" }, { label: "Catering", href: "/kategori/catering" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["nikah-elbisesi-secimi", "davetli-listesi-nasil-hazirlanir", "catering-secimi"],
  },
  {
    slug: "dugun-salonu-mu-kir-dugunu-mu",
    title: "Düğün Salonu mu, Kır Düğünü mü, Otel mi? Karşılaştırma",
    metaTitle: "Düğün Salonu mu Kır Düğünü mü Otel mi? Karşılaştırma",
    description: "Düğün salonu, kır düğünü, otel ve tekne düğünü karşılaştırması: atmosfer, hava riski, kapasite, hizmet kapsamı, esneklik ve misafir konforu açısından hangi mekân türü size uygun?",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün salonu mu kır düğünü mü", "düğün mekanı türleri", "düğün mekanı karşılaştırma", "hangi düğün mekanı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Dört mekân türünü yan yana koyduk: hangisi sizin davetli sayınıza, tarzınıza ve önceliklerinize uygun?",
    body: `Mekân türü, düğünün atmosferini, bütçesini ve planlama yükünü belirler. Aşağıdaki karşılaştırma, kendi önceliklerinize göre karar vermenize yardım eder.

## Karşılaştırma tablosu

| Kriter | Düğün salonu | Kır / bahçe | Otel | Tekne |
|---|---|---|---|---|
| Atmosfer | Klasik, geniş | Doğal, romantik | Şık, profesyonel | Manzaralı, farklı |
| Hava riski | Yok | Yüksek (B planı şart) | Düşük | Yüksek (deniz durumu) |
| Kapasite | Geniş | Mekâna göre geniş | Orta-geniş | Ruhsatla sınırlı |
| Hizmet kapsamı | Genellikle paket | Değişken, ek tedarikçi gerekebilir | Geniş paket | Sınırlı mutfak |
| Konaklama | Yok | Bazı mekânlarda | Var | Yok |
| Esneklik | Orta | Yüksek | Orta | Düşük |

## Düğün salonu kimler için?

- Kalabalık davetli listesi olanlar
- Hava riskini sıfırlamak isteyenler
- Paket hizmet ve tek muhatap tercih edenler

## Kır düğünü kimler için?

- Doğal ve romantik bir atmosfer isteyenler
- Konsept ve süslemede esneklik isteyenler
- B planı ve ek organizasyon yükünü kabul edenler ([kır düğünü rehberi](/rehber/kir-dugunu-rehberi))

## Otel düğünü kimler için?

- Şehir dışından çok misafiri olanlar
- Profesyonel servis ve konaklamayı bir arada isteyenler ([otel düğünü rehberi](/rehber/otel-dugunu-rehberi))

## Tekne düğünü kimler için?

- Daha küçük davetli listesi olanlar
- Farklı ve manzaralı bir deneyim isteyenler ([tekne düğünü rehberi](/rehber/tekne-dugunu-rehberi))

## Karar vermek için üç soru

1. Davetli sayımız kaç?
2. Hava riskini ne kadar göze alabiliriz?
3. Paket hizmet mi, esneklik mi istiyoruz?

Bu üç soruya verdiğiniz cevaplar seçenekleri hızla daraltır. Mekân görüşmelerinde sorulacak sorular için [düğün salonu seçimi](/rehber/dugun-salonu-secimi).`,
    faq: [
      { q: "Düğün salonu mu kır düğünü mü daha iyi?", a: "Tek bir doğru yoktur. Kalabalık davetli listesi ve hava riskini sıfırlamak isteyenler için düğün salonu, doğal atmosfer ve esneklik isteyenler için kır düğünü öne çıkar." },
      { q: "Şehir dışından çok misafirim var, hangi mekân uygun?", a: "Konaklama ve profesyonel servisi bir arada sunduğu için otel düğünleri bu durumda pratik bir seçenektir." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Kır düğünü", href: "/kategori/kir-dugunu" }, { label: "Otel düğünü", href: "/kategori/otel-dugunu" }, { label: "Tekne düğünü", href: "/kategori/tekne-dugunu" }],
    related: ["dugun-salonu-secimi", "kir-dugunu-rehberi", "otel-dugunu-rehberi"],
  },
  {
    slug: "nisan-mekani-secimi",
    title: "Nişan Mekânı Seçimi: Ev, Restoran mı Salon mu?",
    metaTitle: "Nişan Mekânı Seçimi: Ev, Restoran ve Salon Karşılaştırma",
    description: "Nişan nerede yapılır? Evde, bahçede, restoranda ve nişan salonunda nişan karşılaştırması; kapasite, süsleme, ikram, müzik ve organizasyon firmasıyla çalışma ipuçları.",
    audience: "cift",
    topic: "mekan",
    keywords: ["nişan mekanı", "nişan salonu", "evde nişan", "nişan nerede yapılır", "restoranda nişan"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Evde samimi bir nişan mı, restoranda şık bir davet mi? Nişan mekânı seçerken bilmeniz gerekenler.",
    body: `Nişan mekânı, davetli sayısına, ailelerin geleneklerine ve bütçeye göre seçilir. Her seçeneğin kendine özgü avantajları ve dikkat edilecek yanları vardır.

## Seçenekler

| Mekân | Artıları | Dikkat |
|---|---|---|
| Ev | Samimi, ekonomik, aile ortamı | Alan, ikram ve temizlik yükü |
| Bahçe / teras | Ferah, fotoğraf dostu | Hava planı, aydınlatma |
| Restoran | Menü ve servis hazır | Süre, müzik ve süsleme kısıtı |
| Nişan / davet salonu | Düzen, ses sistemi, kapasite | Paket içeriği, minimum kişi |

## Evde nişan için ipuçları

- Mobilyaları yeniden düzenleyerek yüzük takma alanı ve fotoğraf köşesi oluşturun.
- İkramı ailede paylaştırın veya [catering](/rehber/catering-secimi) desteği alın.
- Komşulara önceden haber verin.

## Restoranda nişan

- Özel salon veya kapatma seçeneklerini sorun.
- Yüzük takma ve kurdele kesme için uygun bir alan olup olmadığını konuşun.
- Pasta getirme ve süsleme kurallarını öğrenin.

## Nişan salonunda

- Paket içeriğini yazılı alın: süsleme, nişan tepsisi, masa düzeni, müzik, ikram, süre.
- Kurulum ve söküm saatlerini netleştirin.
- Mekânın dışarıdan fotoğrafçı kabul edip etmediğini sorun.

## Organizasyon firması

Organizasyon firması, mekân ne olursa olsun süsleme, nişan tepsisi, müzik ve akış konusunda yükü alabilir. Teklifleri kalem kalem karşılaştırın.

Nişanın akışı ve gelenekler için [söz ve nişan rehberi](/rehber/nisan-ve-soz-organizasyonu), görünüm için [nişan makyajı ve saçı](/rehber/nisan-makyaji-ve-saci).`,
    faq: [
      { q: "Nişan nerede yapılır?", a: "Davetli sayısına ve bütçeye göre ev, bahçe, restoran veya nişan salonunda yapılabilir. Kalabalık nişanlar için salon veya restoran, samimi nişanlar için ev tercih edilir." },
      { q: "Evde nişan nasıl yapılır?", a: "Mobilyalar yeniden düzenlenerek yüzük takma alanı oluşturulur, ikram aile içinde paylaştırılır veya catering desteği alınır ve süsleme için organizasyon firmasıyla çalışılabilir." },
    ],
    services: [{ label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" }, { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" }, { label: "Catering", href: "/kategori/catering" }],
    related: ["nisan-ve-soz-organizasyonu", "nisan-makyaji-ve-saci", "catering-secimi"],
  },
  {
    slug: "dugun-yemegi-menusu",
    title: "Düğün Yemeği Menüsü: Servis Tipleri ve Menü Planlama",
    metaTitle: "Düğün Yemeği Menüsü: Servis Tipleri ve Menü Planlama",
    description: "Düğün yemeği menüsü nasıl planlanır? Servisli, açık büfe ve kokteyl seçenekleri, menü dengesi, çocuk ve diyet menüleri, menü tadımı ve sözleşmede dikkat edilecekler.",
    audience: "cift",
    keywords: ["düğün yemeği", "düğün menüsü", "düğün yemeği menüsü", "düğünde ne yemek verilir", "düğün açık büfe"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Servisli mi, açık büfe mi, kokteyl mi? Düğün menüsünü misafirlerinize, saate ve bütçeye göre planlamanın yolu.",
    body: `Düğün yemeği, misafirlerin düğünden en çok hatırladığı şeylerden biridir. Menü; düğünün saati, misafir profili, mekânın olanakları ve bütçeyle birlikte planlanmalıdır.

## Servis tipleri

| Tip | Artıları | Dikkat |
|---|---|---|
| Servisli (masaya) | Düzenli, şık, misafir yerinden kalkmaz | Daha fazla servis personeli gerekir |
| Açık büfe | Çeşitlilik, esnek | Kuyruk oluşabilir, porsiyon kontrolü zor |
| Kokteyl (ayakta ikram) | Sosyal, rahat, kısa süreli davetler | Tam yemek beklentisini karşılamayabilir |
| Aile usulü (paylaşım tabakları) | Samimi, bol | Masa alanı gerekir |

## Menü dengesi

Klasik bir servisli düğün menüsü genellikle şu bölümlerden oluşur:

1. Soğuk başlangıç veya meze tabağı
2. Çorba veya ara sıcak
3. Ana yemek (et, tavuk veya balık) ve garnitür
4. Tatlı ve düğün pastası
5. Meyve, çay ve kahve

Düğünün saatine göre menüyü hafifletebilir veya zenginleştirebilirsiniz.

## Özel ihtiyaçlar

- **Çocuk menüsü:** Sade ve çocukların seveceği seçenekler.
- **Vejetaryen / vegan:** Davetiye katılım teyidinde sorulabilir.
- **Alerjiler:** Fındık, gluten gibi alerjenler için mutfakla önceden konuşun.
- **Dinî hassasiyetler:** Menü ve içecekler misafir profilinize uygun olmalı.

## Menü tadımı

- Tadımı karar verdiğiniz menünün tamamıyla yapın.
- Porsiyon büyüklüğünü ve sunumu görün.
- Değişiklikleri yazılı olarak not alın.

## Sözleşmede olması gerekenler

- Menünün tam içeriği ve porsiyonlar
- Kişi başı fiyat, KDV ve servis ücreti
- Kesin kişi sayısının bildirilme tarihi
- İçecek paketleri ve sınırları
- Servis personeli sayısı

Mekân yemek sunmuyorsa [catering seçimi](/rehber/catering-secimi) rehberimize bakın.`,
    faq: [
      { q: "Düğünde servisli mi açık büfe mi tercih edilmeli?", a: "Servisli yemek daha düzenli ve şık, açık büfe daha çeşitli ve esnektir. Misafir sayısı, mekânın olanakları ve düğünün tarzına göre karar verin." },
      { q: "Düğün menüsünde neler olur?", a: "Klasik bir menü genellikle soğuk başlangıç, çorba veya ara sıcak, ana yemek ve garnitür, tatlı ve pasta ile meyve, çay ve kahveden oluşur." },
    ],
    services: [{ label: "Catering", href: "/kategori/catering" }, { label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Düğün pastası", href: "/kategori/dugun-pastasi" }],
    related: ["catering-secimi", "dugun-salonu-secimi", "dugun-pastasi-secimi"],
  },
  {
    slug: "catering-secimi",
    title: "Düğün Catering Firması Nasıl Seçilir?",
    metaTitle: "Düğün Catering Firması Nasıl Seçilir? Sorulacaklar",
    description: "Düğün için catering firması seçerken nelere dikkat edilir? Gıda güvenliği belgeleri, menü ve tadım, ekipman ve personel, mekân koordinasyonu ve sözleşmede olması gerekenler.",
    audience: "cift",
    keywords: ["catering", "düğün catering", "catering firması seçimi", "kır düğünü catering", "evde düğün yemeği"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kır düğünü, evde nişan veya kendi yemeğini sunmayan bir mekân: catering firmasını seçerken sorulacaklar.",
    body: `Kendi mutfağı olmayan kır düğünü mekânları, ev ve bahçe davetleri veya dışarıdan ikram kabul eden mekânlarda catering firmasıyla çalışılır. Doğru firma, yemeğin kalitesi kadar organizasyonun sorunsuz geçmesini de sağlar.

## Gıda güvenliği

- Firmanın gerekli işletme kayıt ve izin belgelerini sorun.
- Yemeklerin hazırlandığı mutfağı ziyaret edip edemeyeceğinizi öğrenin.
- Taşıma sırasında **soğuk ve sıcak zincirin** nasıl korunduğunu sorun.
- Personelin hijyen kurallarına uyumu (bone, eldiven, kıyafet).

## Menü ve tadım

- Menü seçeneklerini ve kişi başı porsiyonları yazılı alın.
- Tadım imkânı olup olmadığını sorun.
- Çocuk, vejetaryen ve alerji ihtiyaçları için alternatifler ([düğün yemeği menüsü](/rehber/dugun-yemegi-menusu)).

## Ekipman ve personel

- Masa, sandalye, örtü, tabak, bardak ve servis ekipmanı dahil mi?
- Servis personeli sayısı davetli sayısına uygun mu?
- Mekânda pişirme mi yapılacak, hazır mı getirilecek? Elektrik ve su ihtiyacı nedir?

## Mekân koordinasyonu

- Mekânın catering firmalarına yönelik kurallarını öğrenin (mutfak kullanımı, kurulum saati, atık).
- Catering ile mekân ve organizasyon firmasının kurulum saatlerini birlikte planlayın.

## Sözleşmede olması gerekenler

- Menü içeriği ve porsiyonlar
- Kişi başı fiyat, ekipman ve personel ücretleri
- Kesin kişi sayısı bildirme tarihi
- Servis başlangıç ve bitiş saatleri
- Kurulum, temizlik ve atık sorumluluğu
- Kapora, ödeme ve iptal koşulları`,
    faq: [
      { q: "Catering firması seçerken nelere dikkat edilmeli?", a: "Gıda güvenliği belgeleri ve uygulamaları, menü ve tadım imkânı, ekipman ve personel kapsamı, mekânla koordinasyon ve sözleşme koşulları en önemli kriterlerdir." },
      { q: "Kır düğününde yemek nasıl hazırlanır?", a: "Kendi mutfağı olmayan mekânlarda catering firması yemekleri kendi mutfağında hazırlayıp getirir veya mekânda kurduğu ekipmanla pişirir. Elektrik ve su ihtiyacını önceden konuşun." },
    ],
    services: [{ label: "Catering", href: "/kategori/catering" }, { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }],
    related: ["dugun-yemegi-menusu", "kir-dugunu-rehberi", "kina-gecesi-menusu"],
  },
  {
    slug: "davetli-listesi-nasil-hazirlanir",
    title: "Düğün Davetli Listesi Nasıl Hazırlanır?",
    metaTitle: "Düğün Davetli Listesi Nasıl Hazırlanır? Adım Adım",
    description: "Düğün davetli listesi nasıl hazırlanır? Liste sınırını belirleme, aileler arası paylaşım, A ve B listesi yöntemi, çocuklar ve artı bir kişi kararları, katılım teyidi takibi.",
    audience: "cift",
    keywords: ["davetli listesi", "düğün davetli listesi", "düğün misafir listesi", "davetli sayısı nasıl belirlenir"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Bütçeyi ve mekânı belirleyen liste: davetli sayısını belirleme, aileler arası paylaşım ve katılım takibi.",
    body: `Davetli listesi, düğün planlamasının en hassas ama en belirleyici adımıdır. Mekân kapasitesi, yemek, davetiye ve bütçenin büyük kısmı bu sayıya bağlıdır.

## 1. Üst sınırı belirleyin

Önce mekân kapasitesi ve bütçe açısından **en fazla kaç kişi** ağırlayabileceğinizi belirleyin. Liste bu sınırın altında kalmalıdır.

## 2. Herkes kendi listesini yapsın

- Gelin, damat ve iki aile ayrı listeler hazırlar.
- Listeler birleştirilir, tekrar eden isimler çıkarılır.
- Hangi tarafın ne kadar yer kullanacağı önceden konuşulur.

## 3. Önceliklendirin

- **A listesi:** Mutlaka davet edilecekler (yakın aile, en yakın arkadaşlar).
- **B listesi:** Yer olursa davet edilecekler.

A listesindeki davetlilerden olumsuz cevap geldikçe B listesinden davet gönderilebilir; ancak bunun zamanlamasına dikkat edin.

## 4. Zor kararlar

- **Çocuklar:** Davet edilecek mi? Davetiyede açıkça belirtin.
- **Artı bir kişi:** Evli ve nişanlı çiftler birlikte; bekâr misafirler için net bir kural koyun.
- **İş arkadaşları:** Tüm ekip mi, yalnızca yakın olanlar mı?

Kurallar herkese eşit uygulandığında tartışma azalır.

## 5. Bilgileri toplayın

Her davetli için ad-soyad, taraf (gelin/damat/ortak), grup (aile, arkadaş, iş), adres veya telefon, katılım durumu ve özel ihtiyaçlar (diyet, erişilebilirlik).

## 6. Katılım teyidini takip edin

- Davetiyede yanıt için son tarih belirtin ([davetiye rehberi](/rehber/davetiye-rehberi)).
- Yanıt vermeyenleri son tarihten sonra nazikçe arayın.
- Kesin sayıyı mekâna zamanında bildirin.

## Dijital takip

DüğünOS çift hesabındaki **misafir listesi** ile davetlileri gruplara ayırabilir, katılım durumlarını takip edebilir ve gelin-damat olarak listeyi birlikte yönetebilirsiniz. Oturma planı için [oturma planı nasıl yapılır](/rehber/oturma-plani-nasil-yapilir).`,
    faq: [
      { q: "Düğün davetli listesi nasıl hazırlanır?", a: "Önce mekân ve bütçeye göre üst sınırı belirleyin, gelin, damat ve ailelerin listelerini birleştirin, A ve B listesi olarak önceliklendirin ve katılım teyitlerini takip edin." },
      { q: "Düğüne çocuklar davet edilmeli mi?", a: "Bu çiftin kararıdır. Hangi kararı verirseniz verin davetiyede açıkça belirtin ve kuralı herkese eşit uygulayın." },
    ],
    services: [{ label: "Davetiye", href: "/kategori/davetiye" }, { label: "Düğün salonları", href: "/kategori/dugun-salonlari" }],
    related: ["oturma-plani-nasil-yapilir", "davetiye-rehberi", "dugun-butcesi-nasil-hazirlanir"],
  },
  {
    slug: "oturma-plani-nasil-yapilir",
    title: "Düğün Oturma Planı Nasıl Yapılır?",
    metaTitle: "Düğün Oturma Planı Nasıl Yapılır? Pratik Rehber",
    description: "Düğün oturma planı nasıl yapılır? Masa düzeni, gelin-damat masası, aile ve arkadaş grupları, yaşlı ve çocuklu misafirler, masa kartları ve son dakika değişiklikleri için ipuçları.",
    audience: "cift",
    keywords: ["oturma planı", "düğün oturma planı", "düğün masa düzeni", "masa planı düğün", "masa isim kartı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kim nereye oturacak? Masa düzeni, grup yerleşimi ve hassas durumlar için pratik bir oturma planı rehberi.",
    body: `Oturma planı, misafirlerin rahat etmesini ve gecenin akışının düzenli olmasını sağlar. Kesin katılım sayısı belli olduktan sonra, genellikle düğünden **birkaç hafta önce** hazırlanır.

## Masa düzenini öğrenin

Mekândan salon planını isteyin: masa sayısı, masa başına kişi, sahne, dans pisti, giriş ve çıkışlar.

## Gelin-damat masası

- **Ayrı masa (sweetheart):** Yalnızca gelin ve damat; dans pistine bakan bir konumda.
- **Uzun baş masa:** Gelin, damat ve en yakınları.
- Anne-babaların masası gelin-damat masasına yakın olmalı.

## Grup yerleşimi

1. Önce aileleri yerleştirin: yakın aile ön masalara.
2. Arkadaş gruplarını birbirini tanıyanlarla oturtun.
3. İş arkadaşlarını kendi aralarında gruplayın.
4. Kimseyi tanımadığı bir masaya tek başına koymamaya çalışın.

## Hassas durumlar

- **Yaşlı misafirler:** Hoparlörlerden uzak, girişe ve tuvalete yakın masalar.
- **Çocuklu aileler:** Çıkışa yakın; gerekirse çocuk masası.
- **Engelli misafirler:** Erişimi kolay masalar.
- **Ayrı yaşayan ebeveynler veya gergin ilişkiler:** Ayrı ama eşit derecede önemli masalar.

## Masa kartları ve yönlendirme

- Girişte alfabetik isim listesi veya masa yerleşim panosu
- Masalarda numara veya isim (masaları şehir, çiçek veya anlamlı yer adlarıyla adlandırmak eğlenceli bir detay)
- İsteğe bağlı kişiye özel isim kartları

## Son dakika değişiklikleri

- Yedek birkaç sandalye için mekânla anlaşın.
- Planın güncel halini mekân sorumlusuna ve düğün koordinatörünüze verin.

DüğünOS çift hesabındaki misafir listesinden grup ve katılım bilgilerini kullanarak oturma planınızı daha kolay hazırlayabilirsiniz ([davetli listesi](/rehber/davetli-listesi-nasil-hazirlanir)).`,
    faq: [
      { q: "Oturma planı ne zaman yapılır?", a: "Kesin katılım sayısı belli olduktan sonra, genellikle düğünden birkaç hafta önce hazırlanır." },
      { q: "Gelin ve damadın anne-babası nereye oturur?", a: "Genellikle gelin-damat masasına en yakın masalara oturtulur." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["davetli-listesi-nasil-hazirlanir", "dugun-gunu-akisi", "dugun-salonu-secimi"],
  },
  {
    slug: "dugun-muzigi-dj-orkestra",
    title: "Düğün Müziği: DJ mi Orkestra mı? Seçim ve Çalma Listesi",
    metaTitle: "Düğün Müziği: DJ mi Orkestra mı? Seçim Rehberi",
    description: "Düğünde DJ mi orkestra mı tercih edilmeli? Müzik ekibi seçimi, çalma listesi planlama, giriş ve ilk dans şarkısı, ses-ışık altyapısı ve sözleşmede dikkat edilecekler.",
    audience: "cift",
    keywords: ["düğün müziği", "düğün dj", "düğün orkestrası", "dj mi orkestra mı", "düğün çalma listesi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "DJ'in esnekliği mi, canlı müziğin enerjisi mi? Müzik ekibi seçimi ve gecenin çalma listesini planlama rehberi.",
    body: `Müzik, düğünün enerjisini belirler. Misafirlerin pistte kalması, ilk dansın duygusu ve geleneksel anların atmosferi büyük ölçüde müzik ekibine bağlıdır.

## DJ mi, orkestra mı?

| | DJ | Canlı müzik / orkestra |
|---|---|---|
| Repertuvar | Çok geniş, orijinal kayıtlar | Ekibin repertuvarıyla sınırlı |
| Atmosfer | Modern, dans odaklı | Canlı, sıcak, etkileyici |
| Alan ihtiyacı | Az | Sahne ve ekipman alanı |
| Esneklik | Anlık istek kolay | Daha planlı |

Birçok çift ikisini birleştiriyor: nikâh ve yemek sırasında canlı müzik, dans bölümünde DJ.

## Müzik ekibi seçerken

- Daha önce çaldıkları düğünlerden video isteyin.
- Mekândaki ses ve ışık sistemini kimin sağlayacağını netleştirin.
- Geleneksel müzikler (halay, yöresel oyunlar) için repertuvarlarını sorun.
- Mikrofon ve sunuculuk (anons) hizmeti verip vermediklerini öğrenin.

## Çalma listesi planlama

- **Karşılama:** Hafif, arka plan müziği.
- **Giriş şarkısı:** Gelin ve damadın salona girişi.
- **İlk dans:** Önceden belirlenmiş şarkı ve versiyon ([ilk dans hazırlığı](/rehber/ilk-dans-hazirligi)).
- **Yemek:** Sohbeti bölmeyen müzik.
- **Takı töreni:** Uzun sürebileceği için uygun bir liste.
- **Pasta kesimi**
- **Dans:** Misafir profiline göre farklı türler.
- **Kapanış şarkısı**

Mutlaka çalınmasını istediğiniz ve **asla çalınmamasını** istediğiniz şarkıların listesini verin.

## Sözleşmede olması gerekenler

- Çalma süresi, mola sayısı, süre aşımı ücreti
- Ekip sayısı ve ekipman listesi
- Kurulum saati ve elektrik ihtiyacı
- Kapora ve iptal koşulları

Akış için [düğün günü akışı](/rehber/dugun-gunu-akisi).`,
    faq: [
      { q: "Düğünde DJ mi orkestra mı daha iyi?", a: "DJ geniş repertuvar ve esneklik, canlı müzik ise sıcak ve etkileyici bir atmosfer sunar. Birçok çift yemek bölümünde canlı müzik, dans bölümünde DJ tercih ederek ikisini birleştirir." },
      { q: "Düğün DJ'ine hangi bilgiler verilmeli?", a: "Giriş, ilk dans ve kapanış şarkıları, mutlaka çalınacak ve asla çalınmayacak şarkıların listesi ile düğün günü akış planı verilmelidir." },
    ],
    services: [{ label: "DJ", href: "/kategori/dj" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "Ses ve ışık sistemleri", href: "/kategori/ses-ve-isik-sistemleri" }],
    related: ["ilk-dans-hazirligi", "dugun-gunu-akisi", "kina-gecesi-oyunlari"],
  },
];
