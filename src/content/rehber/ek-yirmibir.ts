import type { Guide } from "./types";

/** 21. dalga: "fiyatları neye göre değişir" yazıları. Rakam verilmez; maliyet kalemleri ve teklif karşılaştırma anlatılır. */
const D = "2026-12-17";
const NOT = "> Bu yazıda fiyat verilmez; çünkü fiyatlar şehre, tarihe, firmaya ve döneme göre sürekli değişir. Amaç, teklifleri doğru karşılaştırmanız için fiyatı belirleyen kalemleri anlatmaktır.";

export const EK_YIRMIBIR: Guide[] = [
  {
    slug: "dugun-salonu-fiyatlari",
    title: "Düğün Salonu Fiyatları Neye Göre Değişir? Teklif Karşılaştırma",
    metaTitle: "Düğün Salonu Fiyatları Neye Göre Değişir? Maliyet Kalemleri",
    description: "Düğün salonu fiyatlarını belirleyen etkenler: tarih, gün, saat, kişi sayısı, menü, paket içeriği ve ek ücretler. Teklifleri doğru karşılaştırmak için kontrol listesi.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün salonu fiyatları", "düğün salonu fiyatları neye göre değişir", "düğün salonu kişi başı", "düğün salonu paket", "düğün salonu teklif"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Aynı şehirde iki salon arasında büyük fiyat farkı olabilir. Fiyatı belirleyen etkenleri ve teklifleri doğru karşılaştırmanın yolunu anlattık.",
    body: `Düğün salonu, düğün bütçesinin en büyük kalemlerinden biridir. Aynı şehirde, hatta aynı semtte iki salon arasında ciddi fiyat farkları olabilir. Bu farkın nedenlerini bilmek, hem pazarlıkta hem de doğru seçim yapmakta size avantaj sağlar.

${NOT}

## Fiyatı belirleyen başlıca etkenler

### Tarih, gün ve saat

- **Sezon:** Yaz ayları ve bayram sonrası dönemler genellikle en yoğun ve en pahalı dönemlerdir.
- **Gün:** Hafta sonları, özellikle cumartesi akşamları en çok talep gören zamanlardır. Hafta içi düğünler çoğu salonda daha uygun fiyatlıdır.
- **Saat:** Bazı salonlar gündüz ve akşam için farklı fiyat uygular.

Tarih seçerken bu etkenleri değerlendirmek için [Düğün tarihi seçimi](/rehber/dugun-tarihi-secimi) yazımıza bakabilirsiniz.

### Kişi sayısı

Birçok salon fiyatı **kişi başı** üzerinden hesaplar. Misafir sayısı arttıkça toplam maliyet de artar. Bazı salonlar ise belirli bir **asgari kişi sayısı** şartı koyar; bu sayının altında kalsanız bile o sayı üzerinden ödeme yaparsınız.

### Menü

- Sadece içecek ve pasta ikramı,
- Kokteyl,
- Akşam yemeği (set menü veya açık büfe).

Menü türü fiyatı doğrudan etkiler. Menü seçenekleri için [Düğün yemeği menüsü](/rehber/dugun-yemegi-menusu) yazımıza göz atın.

### Paket içeriği

Salonların paketleri arasında büyük farklar vardır. Paketin şunları içerip içermediğini sorun:

- Masa ve sandalye giydirme, süsleme,
- Ses ve ışık sistemi, DJ,
- Gelin ve damat odası,
- Pasta ve içecekler,
- Garson ve servis ekibi,
- Otopark ve vale.

### Konum ve salonun nitelikleri

Merkezi konum, manzara, bahçe, kapasite, tavan yüksekliği ve salonun yeniliği fiyatı etkiler.

## Ek ücretler

Teklifte yer almayan ancak sonradan çıkabilecek kalemler:

- Süre uzatma ücreti,
- Dışarıdan pasta, ses sistemi veya organizasyon getirme ücreti,
- Servis ücreti ve vergiler,
- Hafta sonu veya özel gün farkı,
- Konfeti, havai fişek ve özel efekt ücretleri.

## Teklifleri karşılaştırmak için kontrol listesi

1. En az üç salondan **yazılı teklif** alın.
2. Teklifleri aynı kişi sayısı, aynı tarih ve aynı menü üzerinden karşılaştırın.
3. Paket içeriklerini madde madde yan yana yazın.
4. Vergilerin dahil olup olmadığını sorun.
5. İptal ve erteleme koşullarını karşılaştırın. Ayrıntılar için [Düğün firmasıyla sözleşme](/rehber/dugun-sozlesmesi-nelere-dikkat) yazımıza bakın.

## Tasarruf ipuçları

- Hafta içi veya sezon dışı bir tarih seçmek,
- Davetli sayısını gözden geçirmek,
- Gerçekten ihtiyacınız olmayan paket kalemlerini çıkarmak.

Daha fazla öneri için [Düğün masraflarını azaltma](/rehber/dugun-masraflarini-azaltma), salon seçimi için [Düğün salonu seçimi](/rehber/dugun-salonu-secimi) yazılarımıza göz atın.`,
    faq: [
      { q: "Düğün salonu fiyatları neye göre değişir?", a: "Tarih, gün ve saat, kişi sayısı, menü türü, paket içeriği, salonun konumu ve nitelikleri ile ek ücretler fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Hafta içi düğün daha mı uygun?", a: "Çoğu salonda hafta içi düğünler, talebin daha az olması nedeniyle hafta sonuna göre daha uygun fiyatlıdır." },
      { q: "Düğün salonu teklifleri nasıl karşılaştırılır?", a: "Teklifleri aynı kişi sayısı, tarih ve menü üzerinden; paket içerikleri, vergiler, ek ücretler ve iptal koşulları açısından yan yana karşılaştırın." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Düğün mekânları", href: "/kategori/dugun-mekanlari" }],
    related: ["dugun-salonu-secimi", "dugun-masraflarini-azaltma", "dugun-sozlesmesi-nelere-dikkat"],
  },
  {
    slug: "gelinlik-fiyatlari",
    title: "Gelinlik Fiyatları Neye Göre Değişir? Kumaş, İşçilik ve Model",
    metaTitle: "Gelinlik Fiyatları Neye Göre Değişir? Kumaş, Model ve Tasarım",
    description: "Gelinlik fiyatlarını belirleyen etkenler: kumaş, işleme ve taş, hazır ya da özel dikim, tasarımcı, prova ve tadilat, aksesuarlar ve kiralama farkı.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik fiyatları", "gelinlik fiyatları neye göre değişir", "gelinlik kiralama fiyatları", "özel dikim gelinlik", "gelinlik bütçesi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Benzer görünen iki gelinlik arasında büyük fiyat farkı neden olur? Fiyatı belirleyen etkenler ve bütçenize uygun seçimin yolları.",
    body: `Gelinlik seçerken en çok şaşırılan konulardan biri, birbirine benzeyen iki gelinlik arasındaki büyük fiyat farkıdır. Bu farkın nedenlerini bilmek, bütçenize uygun ve kaliteli bir gelinlik seçmenize yardımcı olur.

${NOT}

## Kumaş

- **Doğal kumaşlar:** İpek, ipek saten ve ipek şifon gibi kumaşlar daha pahalıdır.
- **Sentetik kumaşlar:** Polyester saten, tül ve krep gibi kumaşlar daha ekonomik olabilir.
- **Dantel:** El yapımı veya özel üretim danteller fiyatı önemli ölçüde artırır.

Kumaş kalitesini anlamak için gelinliği ışıkta inceleyin, dokunun ve dikiş yerlerine bakın.

## İşleme, taş ve detaylar

- El işi boncuk, inci ve taş işlemeleri büyük emek gerektirir ve fiyatı yükseltir.
- Kristal taşların kalitesi ve miktarı fiyatı etkiler.
- Çok katlı etekler, uzun kuyruklar ve özel kesimler daha fazla kumaş ve işçilik gerektirir.

## Hazır mı, özel dikim mi?

- **Hazır gelinlik:** Belirli ölçülerde üretilir; tadilatla bedeninize uyarlanır.
- **Ölçüye göre dikim:** Mevcut bir modelin sizin ölçülerinize göre dikilmesi.
- **Tamamen özel tasarım:** Sıfırdan size özel tasarlanan gelinlik; en uzun süren ve genellikle en pahalı seçenektir.

## Tasarımcı ve marka

Tanınmış tasarımcıların ve markaların gelinlikleri, tasarım ve marka değeri nedeniyle daha yüksek fiyatlıdır. Daha az bilinen atölyeler benzer kalitede daha uygun seçenekler sunabilir.

## Prova ve tadilat

- Prova sayısı ve tadilat ücretinin fiyata dahil olup olmadığını sorun.
- Bazı mağazalar tadilatı ayrı ücretlendirir.
- Beden değişikliği nedeniyle son dakikada yapılacak büyük tadilatlar ek maliyet doğurabilir.

## Aksesuarlar

Duvak, taç, eldiven, kabarık etek altlığı (jüpon) ve kuşak gibi aksesuarların fiyata dahil olup olmadığını öğrenin. Aksesuarlar için [Duvak ve gelin tacı](/rehber/duvak-ve-gelin-taci) yazımıza bakabilirsiniz.

## Kiralama mı, satın alma mı?

- **Kiralama:** Genellikle satın almaya göre daha ekonomiktir; temizlik çoğu zaman firmaya aittir.
- **Satın alma:** Gelinliği saklamak, ileride satmak veya dönüştürmek isteyenler için uygundur.
- **İkinci el:** Bakımlı ikinci el gelinlikler, kaliteli bir gelinliği daha uygun fiyata edinmenin yoludur.

Ayrıntılar için [Gelinlik kiralama mı satın alma mı](/rehber/gelinlik-kiralama-mi-satin-alma-mi) yazımıza göz atın.

## Teklif alırken sorulacaklar

1. Fiyata prova ve tadilat dahil mi?
2. Aksesuarlar dahil mi?
3. Teslim tarihi ne zaman?
4. Kiralamada temizlik ve hasar koşulları neler?
5. İptal hâlinde kapora iadesi nasıl olur?

Gelinlik seçimi için [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi) yazımıza bakabilirsiniz.`,
    faq: [
      { q: "Gelinlik fiyatları neye göre değişir?", a: "Kumaş, işleme ve taş detayları, hazır ya da özel dikim olması, tasarımcı ve marka, prova ve tadilat ile aksesuarlar fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Gelinlik kiralamak daha mı ucuz?", a: "Genellikle satın almaya göre daha ekonomiktir. Ancak gelinliği saklamak istiyorsanız satın alma veya ikinci el seçenekleri de değerlendirilebilir." },
      { q: "Gelinlik fiyatına tadilat dahil mi?", a: "Mağazadan mağazaya değişir. Bazıları prova ve tadilatı fiyata dahil eder, bazıları ayrı ücretlendirir; teklif alırken mutlaka sorun." },
    ],
    services: [{ label: "Gelinlik", href: "/kategori/gelinlik" }, { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }, { label: "İkinci el ürünler", href: "/kategori/ikinci-el-urunler" }],
    related: ["gelinlik-kiralama-mi-satin-alma-mi", "gelinlik-secimi-rehberi", "duvak-ve-gelin-taci"],
  },
  {
    slug: "dugun-fotografcisi-fiyatlari",
    title: "Düğün Fotoğrafçısı Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Fotoğrafçısı Fiyatları Neye Göre Değişir? Paket Kalemleri",
    description: "Düğün fotoğrafçısı fiyatlarını belirleyen etkenler: çekim süresi, ekip, video ve drone, dış çekim, albüm, teslim süresi ve fotoğrafçının deneyimi. Paketleri karşılaştırma rehberi.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün fotoğrafçısı fiyatları", "düğün fotoğraf paketi", "dış çekim fiyatları", "düğün albümü fiyatı", "düğün video çekimi fiyatları"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Fotoğraf paketleri arasındaki farkları anlamak için fiyatı belirleyen kalemler ve paketleri doğru karşılaştırma rehberi.",
    body: `Düğün fotoğrafları yıllarca bakacağınız anılardır ve fotoğrafçı seçimi bütçenin önemli kalemlerinden biridir. Paketler arasındaki farkları anlamak, hem bütçenize uygun hem de beklentilerinizi karşılayan bir seçim yapmanızı sağlar.

${NOT}

## Fiyatı belirleyen etkenler

### Çekim süresi

Fotoğrafçının kaç saat çalışacağı fiyatı doğrudan etkiler. Hazırlık çekiminden düğünün sonuna kadar tüm günü kapsayan paketler, yalnızca nikâh veya salon çekimini kapsayan paketlerden daha pahalıdır.

### Ekip büyüklüğü

- Tek fotoğrafçı,
- Fotoğrafçı ve asistan,
- Birden fazla fotoğrafçı ve video ekibi.

Kalabalık düğünlerde ikinci bir fotoğrafçı, kaçırılan anların önüne geçer.

### Video, klip ve drone

- Düğün videosu ve kısa klip ayrı birer hizmettir ve fiyatı artırır.
- Drone çekimi için ek ekipman ve izin gerekebilir. Ayrıntılar için [Düğünde drone çekimi](/rehber/dugun-drone-cekimi) yazımıza bakın.

### Dış çekim

Düğün günü öncesinde veya sonrasında yapılan dış çekim, ayrı bir gün ve mekân gerektirdiği için ek ücretlendirilir. Fikirler için [Düğün dış çekim fikirleri](/rehber/dugun-dis-cekim-fikirleri) yazımıza göz atın.

### Albüm ve baskılar

- Albümün türü, sayfa sayısı ve kapak malzemesi,
- Aile albümleri ve ek baskılar,
- Büyük boy tablo ve çerçeveler.

Albüm türleri için [Düğün albümü seçimi](/rehber/dugun-albumu-secimi) yazımıza bakın.

### Dijital teslim

- Düzenlenmiş fotoğraf sayısı,
- Yüksek çözünürlüklü dosyaların teslimi,
- Ham dosyaların verilip verilmediği,
- Teslim süresi; hızlı teslim bazen ek ücrete tabidir.

### Deneyim ve tarz

Deneyimli ve kendine özgü bir tarzı olan fotoğrafçılar genellikle daha yüksek fiyatlıdır. Portföyü inceleyerek tarzın size uyup uymadığına bakın.

### Yol ve konaklama

Şehir dışı düğünlerde fotoğrafçının yol ve konaklama masrafları ayrıca istenebilir.

## Paketleri karşılaştırırken

1. Çekim süresini ve başlangıç-bitiş saatlerini karşılaştırın.
2. Teslim edilecek fotoğraf sayısını ve dosya formatını sorun.
3. Albüm detaylarını yan yana yazın.
4. Video ve dış çekimin dahil olup olmadığını kontrol edin.
5. Yedek fotoğrafçı ve ekipman güvencesini sorun.
6. Fotoğrafların sosyal medyada kullanımı konusundaki izni konuşun.

## Bütçeyi korumanın yolları

- Tüm gün yerine en önemli anları kapsayan saatleri seçin; hazırlık ve nikâh çoğu zaman en değerli karelerdir.
- Dış çekimi düğün günü öğleden sonraya alarak ayrı bir gün ücretinden kaçınmayı konuşun.
- Albüm sayfa sayısını sonradan artırma seçeneğini sorun; önce fotoğrafları görüp sonra karar verin.
- Hafta içi ve sezon dışı tarihlerde esneklik olup olmadığını öğrenin.
- Aile albümleri yerine dijital paylaşım galerisi tercih edilebilir.

Sözleşmede dikkat edilecekler için [Düğün firmasıyla sözleşme](/rehber/dugun-sozlesmesi-nelere-dikkat), fotoğrafçı seçimi için [Düğün fotoğrafçısı nasıl seçilir](/rehber/dugun-fotografcisi-nasil-secilir) yazılarımıza göz atın.`,
    faq: [
      { q: "Düğün fotoğrafçısı fiyatlarını ne belirler?", a: "Çekim süresi, ekip büyüklüğü, video ve drone, dış çekim, albüm ve baskılar, dijital teslim koşulları, fotoğrafçının deneyimi ve yol masrafları." },
      { q: "Dış çekim fiyata dahil mi?", a: "Pakete göre değişir; ayrı bir gün ve mekân gerektirdiği için genellikle ek ücretlendirilir." },
      { q: "Fotoğrafçı paketlerini nasıl karşılaştırmalıyım?", a: "Çekim süresi, teslim edilecek fotoğraf sayısı, albüm detayları, video ve dış çekim, yedek fotoğrafçı güvencesi ve teslim süresini yan yana karşılaştırın." },
    ],
    services: [{ label: "Fotoğrafçı", href: "/kategori/fotografci" }, { label: "Video çekimi", href: "/kategori/video-cekimi" }],
    related: ["dugun-fotografcisi-nasil-secilir", "dugun-albumu-secimi", "dugun-dis-cekim-fikirleri"],
  },
  {
    slug: "kina-organizasyonu-fiyatlari",
    title: "Kına Organizasyonu Fiyatları Neye Göre Değişir?",
    metaTitle: "Kına Organizasyonu Fiyatları Neye Göre Değişir? Paket Kalemleri",
    description: "Kına gecesi organizasyon fiyatlarını belirleyen etkenler: mekân, misafir sayısı, süsleme, kınalık ve bindallı, müzik, ikram ve ek hizmetler. Tasarruf önerileri.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına organizasyonu fiyatları", "kına gecesi fiyatları", "kına paketi", "kına organizasyonu ne kadar", "kına gecesi maliyeti"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına gecesi paketleri neleri kapsar, fiyatı ne belirler? Maliyet kalemleri ve paketleri doğru karşılaştırma rehberi.",
    body: `Kına gecesi, düğün öncesinin en renkli ve duygusal etkinliklerinden biridir. Kına organizasyonu için alınan teklifler arasında büyük farklar olabilir. Bu yazıda fiyatı belirleyen kalemleri ve paketleri nasıl karşılaştıracağınızı anlatıyoruz.

${NOT}

## Fiyatı belirleyen etkenler

### Mekân

- **Ev veya bahçe:** Mekân masrafı yoktur, ancak süsleme ve kiralama ihtiyacı artabilir.
- **Kına salonu veya restoran:** Mekân ücreti ya da kişi başı fiyat uygulanır.
- **Otel ve özel mekânlar:** Genellikle daha yüksek fiyatlıdır.

### Misafir sayısı

Kişi başı ikram ve oturma düzeni fiyatı doğrudan etkiler. Kına gecesi davetli listesini düğün listesinden ayrı ve daha küçük tutmak yaygın bir tasarruf yöntemidir.

### Süsleme ve tema

- Gelin tahtı veya gelin koltuğu,
- Masa süslemeleri, örtüler ve çiçekler,
- Fon, ışık ve balon süslemeleri,
- Tema konsepti (Osmanlı, bohem, modern).

Süsleme fikirleri için [Kına gecesi süsleme](/rehber/kina-gecesi-susleme) yazımıza bakabilirsiniz.

### Kınalık ve bindallı

Kınalık veya bindallı satın alma ya da kiralama ayrı bir kalemdir. Bazı organizasyon paketleri kıyafet kiralamasını içerir. Ayrıntılar için [Kınalık ve bindallı seçimi](/rehber/kinalik-ve-bindalli-secimi) yazımıza göz atın.

### Müzik ve eğlence

- DJ,
- Canlı müzik, darbuka veya davul zurna,
- Kına yakma sırasında ilahi veya türkü okuyan sanatçılar,
- Animasyon ve oyunlar.

### İkram

- Çay, şerbet, kuruyemiş ve tatlılar gibi hafif ikramlar,
- Yemekli kına gecesi.

Menü fikirleri için [Kına gecesi menüsü](/rehber/kina-gecesi-menusu) yazımıza bakın.

### Ek hizmetler

- Kına tepsisi ve kına keseleri,
- Fotoğraf ve video çekimi,
- Misafir hediyeleri,
- Kuaför ve makyaj.

## Paketleri karşılaştırırken

1. Paketin hangi kalemleri içerdiğini madde madde yazın.
2. Kınalık ve bindallının pakete dahil olup olmadığını sorun.
3. Kurulum ve toplama saatlerini netleştirin.
4. Mekân ve organizasyon firmasının ayrı olup olmadığını öğrenin.
5. İptal ve erteleme koşullarını kontrol edin.

## Tasarruf ipuçları

- Kına gecesini evde veya bahçede yapmak,
- Kınalığı satın almak yerine kiralamak,
- Kına tepsisi ve keseleri kendiniz hazırlamak. Ayrıntılar için [Kına tepsisi ve kına keseleri](/rehber/kina-tepsisi-ve-kina-keseleri) yazımıza bakın.

Kına gecesinin genel planlaması için [Kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir) yazımıza göz atabilirsiniz.`,
    faq: [
      { q: "Kına organizasyonu fiyatları neye göre değişir?", a: "Mekân, misafir sayısı, süsleme ve tema, kınalık ve bindallı, müzik ve eğlence, ikram ve ek hizmetler fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Kına paketine kınalık dahil mi?", a: "Pakete göre değişir. Bazı organizasyon firmaları kınalık veya bindallı kiralamasını pakete dahil eder; teklif alırken sorun." },
      { q: "Kına gecesinde nasıl tasarruf edilir?", a: "Evde veya bahçede yapmak, kınalığı kiralamak, kına tepsisini kendiniz hazırlamak ve davetli listesini küçük tutmak maliyeti düşürür." },
    ],
    services: [{ label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["kina-gecesi-nasil-yapilir", "kina-gecesi-susleme", "kinalik-ve-bindalli-secimi"],
  },
  {
    slug: "dugun-organizasyonu-fiyatlari",
    title: "Düğün Organizasyonu Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Organizasyon Firması Fiyatları Neye Göre Değişir?",
    description: "Düğün organizasyon firması fiyatlarını belirleyen etkenler: hizmet kapsamı, planlama mı yalnızca düğün günü koordinasyonu mu, süsleme, tedarikçi yönetimi, ekip ve ek ücretler.",
    audience: "cift",
    keywords: ["düğün organizasyonu fiyatları", "organizasyon firması fiyatları", "düğün planlamacısı ücreti", "düğün koordinasyonu", "düğün organizasyon paketi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Organizasyon firmasına ne için ödüyorsunuz? Hizmet türleri, fiyatı belirleyen kalemler ve teklifleri karşılaştırma rehberi.",
    body: `Düğün organizasyon firmaları, düğün hazırlığının yükünü büyük ölçüde üstlenir. Ancak "organizasyon" kelimesi çok farklı hizmetleri kapsayabilir. Fiyatı doğru değerlendirmek için önce hangi hizmeti aldığınızı netleştirmeniz gerekir.

${NOT}

## Hizmet türleri

- **Tam planlama:** Bütçe planından mekân seçimine, tedarikçi yönetiminden düğün günü koordinasyonuna kadar tüm süreç.
- **Kısmi planlama:** Belirli konularda (mekân, süsleme, tedarikçi seçimi) destek.
- **Düğün günü koordinasyonu:** Planlamayı siz yaparsınız; firma yalnızca düğün günü akışı yönetir.
- **Süsleme ve dekorasyon:** Yalnızca mekân süslemesi, masa düzeni ve fon tasarımı.

Hizmet türü fiyatı en çok etkileyen etkendir.

## Fiyatı belirleyen diğer etkenler

### Düğünün büyüklüğü

Misafir sayısı arttıkça masa süslemesi, ekip büyüklüğü ve koordinasyon ihtiyacı artar.

### Süsleme ve tasarım

- Çiçek miktarı ve türü,
- Masa örtüleri, sandalye giydirme ve masa süslemeleri,
- Fon, kemer, ışık ve özel tasarım öğeleri.

Süsleme fikirleri için [Düğün süsleme fikirleri](/rehber/dugun-susleme-fikirleri) yazımıza bakın.

### Tedarikçi yönetimi

Firma; fotoğrafçı, müzik, catering, gelin arabası gibi tedarikçileri kendisi mi sağlıyor, yoksa sizin seçtiğiniz firmalarla mı koordine ediyor? Bu durum hem fiyatı hem de esnekliğinizi etkiler.

### Ekip

Düğün günü sahada bulunacak koordinatör ve yardımcı sayısı fiyatı etkiler.

### Konum ve tarih

Şehir dışı düğünler, açık hava organizasyonları ve yoğun sezon tarihleri ek maliyet doğurabilir.

## Ek ücretler

- Kurulum ve söküm saatleri dışında çalışma,
- Şehir dışı yol ve konaklama,
- Son dakika değişiklikleri,
- Kiralık ekipmanın hasar bedeli.

## Teklifleri karşılaştırırken

1. Hizmet kapsamını yazılı olarak isteyin.
2. Tedarikçilerin dahil olup olmadığını netleştirin.
3. Düğün günü sahada kaç kişinin bulunacağını sorun.
4. Önceki düğünlerden fotoğraflar ve referanslar isteyin.
5. İptal, erteleme ve B planı koşullarını karşılaştırın.

Organizasyon firması seçimi için [Düğün organizasyon firması seçimi](/rehber/dugun-organizasyon-firmasi-secimi), sözleşme maddeleri için [Düğün firmasıyla sözleşme](/rehber/dugun-sozlesmesi-nelere-dikkat) yazılarımıza göz atın.`,
    faq: [
      { q: "Düğün organizasyonu fiyatlarını ne belirler?", a: "Hizmet türü (tam planlama, kısmi planlama veya düğün günü koordinasyonu), düğünün büyüklüğü, süsleme, tedarikçi yönetimi, ekip, konum ve tarih." },
      { q: "Düğün günü koordinasyonu nedir?", a: "Planlamayı çiftin yaptığı, organizasyon firmasının yalnızca düğün günü akışı yönettiği hizmettir; tam planlamaya göre daha dar kapsamlıdır." },
      { q: "Organizasyon firması teklifleri nasıl karşılaştırılır?", a: "Hizmet kapsamı, dahil olan tedarikçiler, sahadaki ekip, referanslar ve iptal-erteleme koşulları açısından yan yana karşılaştırın." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Çiçekçi", href: "/kategori/cicekci" }],
    related: ["dugun-organizasyon-firmasi-secimi", "dugun-susleme-fikirleri", "dugun-sozlesmesi-nelere-dikkat"],
  },
  {
    slug: "alyans-fiyatlari",
    title: "Alyans Fiyatları Neye Göre Değişir? Ayar, Gram ve İşçilik",
    metaTitle: "Alyans Fiyatları Neye Göre Değişir? Ayar, Gram, Taş ve İşçilik",
    description: "Alyans fiyatını belirleyen etkenler: altın ayarı, gram ağırlığı, işçilik, taş ve pırlanta, metal türü, marka ve güncel altın fiyatı. Alyans alırken dikkat edilecekler ve fatura.",
    audience: "cift",
    keywords: ["alyans fiyatları", "alyans fiyatları neye göre değişir", "14 ayar mı 22 ayar mı alyans", "alyans gramı", "alyans işçilik", "pırlanta alyans"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Alyans fiyatı yalnızca altının gramından ibaret değil. Ayar, işçilik, taş ve marka gibi etkenler ve alyans alırken dikkat edilecekler.",
    body: `Alyans, ömür boyu takılacak bir yüzüktür ve fiyatı birçok etkene bağlıdır. Aynı görünen iki alyans arasında ciddi fiyat farkı olabilir. Bu yazıda alyans fiyatını belirleyen etkenleri ve alışverişte dikkat edilecek noktaları anlatıyoruz.

${NOT}

## Altının güncel fiyatı

Altın alyansların fiyatı, büyük ölçüde altının o günkü piyasa fiyatına bağlıdır. Altın fiyatı gün içinde bile değişebileceği için kuyumcunun verdiği fiyat çoğu zaman yalnızca o gün için geçerlidir.

## Ayar

- **8 ayar:** Daha dayanıklı ve ekonomik, ancak altın oranı düşüktür.
- **14 ayar:** Dayanıklılık ve altın oranı arasında dengeli bir seçenektir; alyanslarda en çok tercih edilen ayarlardan biridir.
- **18 ayar:** Altın oranı daha yüksek, rengi daha canlıdır.
- **22 ayar:** Altın oranı en yüksek olanlardan biridir; daha yumuşak olduğu için çizilmeye daha yatkındır.

Ayar yükseldikçe altın oranı ve genellikle fiyat da artar. Ayar farkları için [Alyans seçimi rehberi](/rehber/alyans-secimi-rehberi) yazımıza bakabilirsiniz.

## Gram ağırlığı

Alyansın genişliği ve kalınlığı arttıkça gram ağırlığı ve dolayısıyla fiyatı artar. Kalın ve geniş alyanslar daha dayanıklıdır, ancak daha ağırdır.

## İşçilik

İşçilik ücreti, alyansın tasarımına ve üretim yöntemine göre değişir:

- Düz ve sade alyanslarda işçilik daha düşüktür.
- Desenli, oymalı, kumlama veya kombine (iki renk) alyanslarda işçilik artar.
- El yapımı ve özel tasarım alyanslar daha yüksek işçilik ücretine sahiptir.

## Taş ve pırlanta

- Taşsız alyanslar en ekonomik seçenektir.
- Zirkon veya diğer taşlar fiyatı az miktarda etkiler.
- Pırlantalı alyanslarda pırlantanın karat, berraklık, renk ve kesim özellikleri fiyatı belirler. Pırlanta özellikleri için [Tek taş yüzük seçimi](/rehber/tek-tas-yuzuk-secimi) yazımıza göz atın.

## Metal türü

- Sarı, beyaz ve rose altın,
- Platin (daha yoğun ve genellikle daha pahalı),
- Gümüş ve diğer metaller (daha ekonomik ancak daha az dayanıklı).

## Marka

Tanınmış markaların alyansları, tasarım ve marka değeri nedeniyle daha yüksek fiyatlıdır.

## Alyans alırken dikkat edilecekler

1. **Fatura ve garanti belgesi** alın; ayar ve gram bilgisinin faturada yazmasına dikkat edin.
2. Alyansın iç kısmındaki **ayar damgasını** kontrol edin.
3. İşçilik ücretini ayrı olarak sorun.
4. İsim ve tarih yazdırmanın ücretli olup olmadığını öğrenin.
5. İleride ölçü değişikliği ve bakım koşullarını sorun.
6. Birden fazla kuyumcudan fiyat alın ve aynı ayar ve gram üzerinden karşılaştırın.

Yüzük ölçüsü için [Yüzük ölçüsü nasıl öğrenilir](/rehber/yuzuk-olcusu-nasil-ogrenilir), yüzüğün hangi ele takılacağı için [Nişan yüzüğü ve alyans hangi ele takılır](/rehber/yuzuk-hangi-ele-takilir) yazılarımıza bakabilirsiniz.`,
    faq: [
      { q: "Alyans fiyatı neye göre belirlenir?", a: "Altının güncel fiyatı, ayar, gram ağırlığı, işçilik, taş veya pırlanta, metal türü ve marka alyans fiyatını belirleyen başlıca etkenlerdir." },
      { q: "Alyans için kaç ayar tercih edilmeli?", a: "14 ayar, dayanıklılık ve altın oranı arasında dengeli olduğu için en çok tercih edilen ayarlardan biridir. 22 ayar daha yumuşak olduğu için çizilmeye daha yatkındır." },
      { q: "Alyans alırken fatura istemeli miyim?", a: "Evet. Ayar ve gram bilgisinin yazdığı fatura ve garanti belgesi, ileride satış veya değişim için önemlidir." },
    ],
    services: [{ label: "Alyans", href: "/kategori/alyans" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["alyans-secimi-rehberi", "tek-tas-yuzuk-secimi", "yuzuk-olcusu-nasil-ogrenilir"],
  },
];
