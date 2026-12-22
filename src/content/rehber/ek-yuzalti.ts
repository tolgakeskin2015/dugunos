import type { Guide } from "./types";

/** 106. dalga: "fiyatları neye göre değişir" serisi devam. Rakam verilmez; maliyet kalemleri ve teklif karşılaştırma anlatılır. */
const D = "2026-12-18";
const NOT = "> **Not:** Bu yazıda fiyat verilmez; çünkü fiyatlar şehre, tarihe, firmaya ve döneme göre sürekli değişir. Amaç, teklifleri doğru karşılaştırmanız için fiyatı belirleyen kalemleri anlatmaktır.";

export const EK_YUZALTI: Guide[] = [
  {
    slug: "gelin-arabasi-fiyatlari",
    title: "Gelin Arabası Fiyatları Neye Göre Değişir?",
    metaTitle: "Gelin Arabası Kiralama Fiyatları Neye Göre Değişir?",
    description: "Gelin arabası kiralama fiyatını belirleyen etkenler: araç sınıfı, şoför, kiralama süresi, rota, süsleme, tarih ve ek hizmetler. Teklif karşılaştırma ve tasarruf ipuçları.",
    audience: "damat",
    keywords: ["gelin arabası fiyatları", "gelin arabası kiralama fiyatları", "klasik gelin arabası fiyatı", "şoförlü gelin arabası", "gelin arabası süsleme fiyatı"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Gelin arabası kiralamada fiyatı belirleyen kalemler ve doğru karşılaştırma rehberi.",
    body: `Gelin arabası, düğün gününün hem ulaşım hem de fotoğraf açısından önemli bir parçasıdır. Pek çok ailede bu işi damat ve damat tarafı üstlenir. Kiralama firmalarından alınan tekliflerde farklar görmek doğaldır; bu farkın nedenini bilmek doğru seçim yapmanızı kolaylaştırır. Genel rehber için: [Gelin arabası kiralama](/rehber/gelin-arabasi-kiralama)

${NOT}

## Fiyatı belirleyen etkenler

### Araç sınıfı

Klasik araçlar, üst segment sedanlar, cabrio modeller ve özel araçlar arasında belirgin fark vardır. Klasik araçlar az bulunduğu ve bakım istediği için ayrı değerlendirilir.

### Şoförlü mü, şoförsüz mü?

Şoförlü kiralama, gün boyu güvenli ve rahat bir ulaşım sağlar. Şoförün çalışma süresi ve bekleme ücreti fiyatı etkiler.

### Kiralama süresi

Araç yalnızca gelin alma ve salona ulaşım için mi, yoksa dış çekim dahil gün boyu mu kullanılacak? Saatlik ya da günlük kiralama arasında seçim yapılır.

### Rota ve mesafe

Gelin evi, kuaför, dış çekim mekânı ve düğün salonu arasındaki mesafe ile şehir dışı rotalar fiyatı değiştirir.

### Süsleme

Çiçek süslemesi, kurdele ve plaka süsü pakete dahil olabilir ya da ayrı fiyatlandırılabilir. Fikirler için: [Gelin arabası süsleme](/rehber/gelin-arabasi-susleme)

### Tarih

Yaz ayları, hafta sonları ve özel tarihlerde talep yüksektir; bu da fiyatlara yansıyabilir.

## Teklifleri karşılaştırırken

1. Aracın modelini ve yaşını yazılı isteyin; mümkünse aracı yerinde görün.
2. Şoförün bekleme süresi ve fazla mesai koşullarını sorun.
3. Yakıt, köprü ve otoyol ücretlerinin dahil olup olmadığını öğrenin.
4. Arıza durumunda yedek araç olup olmadığını sorun.
5. Kapora ve iptal koşullarını yazılı alın: [Düğün sözleşmesi nelere dikkat](/rehber/dugun-sozlesmesi-nelere-dikkat)

## Ne zaman kiralamalı?

Özellikle klasik ve özel araçlar sezon içinde erken dolabilir. Düğün tarihi kesinleştikten sonra araç seçimini geciktirmemek, istediğiniz modeli bulma şansınızı artırır. Dış çekim planınızı netleştirip süreyi buna göre hesaplayın.

## Tasarruf ipuçları

- Aracı yalnızca gerekli saatler için kiralamak
- Süslemeyi çiçekçiyle ayrıca konuşup karşılaştırmak
- Aile ya da arkadaş aracını profesyonel süslemeyle kullanmak

Konvoy ve gelenekler için: [Gelin arabası önü kesme](/rehber/gelin-arabasi-onu-kesme)`,
    faq: [
      { q: "Gelin arabası fiyatı neye göre değişir?", a: "Araç sınıfı, şoför hizmeti, kiralama süresi, rota ve mesafe, süsleme ve düğün tarihi fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Gelin arabası süslemesi fiyata dahil mi?", a: "Firmaya göre değişir; bazıları süslemeyi pakete dahil eder, bazıları ayrı fiyatlandırır. Teklif alırken sorun." },
      { q: "Gelin arabasını kim kiralar?", a: "Pek çok ailede damat ve damat tarafı üstlenir; ancak bu aileden aileye değişir ve önceden konuşulması en doğrusudur." },
    ],
    services: [
      { label: "Gelin arabası", href: "/kategori/gelin-arabasi" },
      { label: "VIP transfer", href: "/kategori/vip-transfer" },
    ],
    related: ["gelin-arabasi-kiralama", "gelin-arabasi-susleme", "gelin-arabasi-onu-kesme", "dugun-sozlesmesi-nelere-dikkat"],
  },
  {
    slug: "dugun-videosu-fiyatlari",
    title: "Düğün Videosu ve Klip Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Videosu ve Klip Fiyatları Neye Göre Değişir?",
    description: "Düğün videosu ve klip fiyatını belirleyen etkenler: çekim süresi, ekip sayısı, ekipman, drone, kurgu türü, teslim formatı ve ek hizmetler. Teklif karşılaştırma ipuçları.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün videosu fiyatları", "düğün klibi fiyatları", "düğün video çekimi fiyatı", "drone çekimi fiyatı", "nişan videosu fiyatı"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Düğün videosu ve klip tekliflerinde fiyatı belirleyen kalemler.",
    body: `Düğün videosu, günün seslerini, hareketlerini ve duygularını saklayan en canlı hatıradır. Video ekiplerinin teklifleri birbirinden epey farklı olabilir. Bu yazıda farkın nedenlerini ve paketleri nasıl karşılaştıracağınızı anlatıyoruz. Genel bilgi için: [Düğün klibi ve video](/rehber/dugun-klibi-ve-video)

${NOT}

## Fiyatı belirleyen etkenler

### Çekim süresi

Yalnızca tören ve salon çekimi ile gelin hazırlığından gecenin sonuna kadar süren tam gün çekim arasında süre ve emek farkı vardır.

### Ekip sayısı

Tek kameraman ile birden fazla kameramandan oluşan ekip arasında fark büyüktür. Birden fazla açı, özellikle tören ve dans anlarında daha zengin bir kurgu sağlar.

### Ekipman

Kamera kalitesi, sabitleyici, ışık ve ses kayıt ekipmanı fiyatı etkiler. Konuşma ve yeminlerin net duyulması için ses kaydı ayrıca önemlidir.

### Drone çekimi

Hava çekimi çoğu zaman ek hizmettir ve mekânın uygunluğuna bağlıdır: [Düğün drone çekimi](/rehber/dugun-drone-cekimi)

### Kurgu türü

- **Kısa klip:** Günün öne çıkan anlarının müzikle kurgulandığı kısa film
- **Uzun film:** Törenin ve gecenin daha geniş anlatımı
- **Ham görüntü:** Kurgulanmamış kayıtların teslimi

Birden fazla kurgu türü istemek kurgu süresini ve fiyatı artırır.

### Ek çekimler

Nişan, kına, dış çekim ya da düğün sabahı çekimleri ayrı paketlenebilir.

### Teslim formatı ve süresi

Dijital teslim, bellek, özel kutu ya da hızlı teslim seçenekleri fiyatı değiştirebilir: [Düğün fotoğrafları teslim süresi](/rehber/dugun-fotograflari-teslim-suresi)

## Teklifleri karşılaştırırken

1. Örnek tam bir düğün videosu isteyin; yalnızca kısa tanıtım klipleri yanıltıcı olabilir.
2. Müzik telif durumunu ve sosyal medyada paylaşım koşullarını sorun.
3. Ham görüntülerin teslim edilip edilmeyeceğini öğrenin.
4. Revizyon hakkını yazılı alın.

## Ne zaman ayırtmalı?

İyi video ekiplerinin takvimi yoğun sezonda aylar önceden dolabilir. Tarih ve mekân kesinleştiğinde ekiple görüşmek, istediğiniz ekibi bulma şansınızı artırır. Görüşmede günün akışını paylaşmak, ekibin süreyi ve ekip sayısını doğru planlamasına yardımcı olur.

## Fotoğrafla birlikte mi?

Fotoğraf ve video ekibini aynı firmadan almak koordinasyonu kolaylaştırabilir; ayrı firmalarla çalışıyorsanız iki ekibin birbirinin kadrajına girmemesi için önceden tanışmalarını sağlayın. Fotoğrafçı fiyatları için: [Düğün fotoğrafçısı fiyatları](/rehber/dugun-fotografcisi-fiyatlari)`,
    faq: [
      { q: "Düğün videosu fiyatı neye göre değişir?", a: "Çekim süresi, ekip sayısı, ekipman, drone, kurgu türü, ek çekimler ve teslim formatı fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Drone çekimi pakete dahil mi?", a: "Genellikle ek hizmettir ve mekânın uçuşa uygun olmasına bağlıdır. Teklif alırken ayrıca sorun." },
      { q: "Ham görüntüleri istemeli miyim?", a: "İsterseniz önceden sorun; bazı ekipler ham görüntüleri teslim eder, bazıları yalnızca kurgulanmış videoyu verir." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["dugun-klibi-ve-video", "dugun-drone-cekimi", "dugun-fotografcisi-fiyatlari", "fotografciya-sorulacak-sorular"],
  },
  {
    slug: "dj-ve-orkestra-fiyatlari",
    title: "Düğün DJ ve Orkestra Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün DJ ve Orkestra Fiyatları Neye Göre Değişir?",
    description: "Düğün DJ'i ve orkestra fiyatını belirleyen etkenler: süre, ekip büyüklüğü, ses-ışık sistemi, mekân, tarih, kına ve nişan paketleri ile ek hizmetler. Karşılaştırma ipuçları.",
    audience: "cift",
    keywords: ["düğün dj fiyatları", "düğün orkestrası fiyatları", "dj fiyatı neye göre", "kına gecesi dj fiyatı", "canlı müzik düğün fiyatı"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "DJ ve orkestra tekliflerinde fiyatı belirleyen kalemler.",
    body: `Müzik, düğünün havasını belirleyen en önemli unsurlardan biridir. DJ ve orkestra teklifleri, ekibe ve kapsama göre belirgin biçimde farklılaşır. Bu yazıda farkın kaynağını ve teklifleri nasıl karşılaştıracağınızı anlatıyoruz. DJ mi orkestra mı kararı için: [Düğün müziği: DJ ve orkestra](/rehber/dugun-muzigi-dj-orkestra)

${NOT}

## Fiyatı belirleyen etkenler

### DJ mi, orkestra mı?

Tek bir DJ ile birden fazla müzisyenden oluşan bir orkestra arasında ekip ve ekipman farkı vardır. Bazı çiftler ikisini birleştirir: tören ve yemek sırasında canlı müzik, dans bölümünde DJ.

### Süre

Çalışma süresi ve gece uzarsa uygulanacak fazla mesai koşulları fiyatı etkiler.

### Ekip büyüklüğü

Orkestrada müzisyen ve solist sayısı, DJ hizmetinde ise sunucu ya da ek perküsyon gibi destekler fiyatı değiştirir.

### Ses ve ışık sistemi

Mekânın kendi sistemi yeterliyse ek maliyet azalır. Ekip kendi ses ve ışık sistemini getiriyorsa bu fiyatın önemli bir kalemidir: [Düğün ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi)

### Mekân ve ulaşım

Şehir dışı mekânlar, kurulumu zor alanlar ve konaklama ihtiyacı ek ücret doğurabilir.

### Tarih

Yaz ayları, hafta sonları ve özel tarihlerde talep yüksektir.

### Paketler

Kına, nişan ve düğün için aynı ekiple çalışmak paket avantajı sağlayabilir. Davul zurna gibi geleneksel bölümler ayrıca planlanabilir: [Düğünde davul zurna](/rehber/dugunde-davul-zurna)

## Teklifleri karşılaştırırken

1. Ekibin canlı performans videosunu isteyin.
2. Ses-ışık sisteminin dahil olup olmadığını netleştirin.
3. Kurulum saatini ve mekânın ses sınırlarını konuşun.
4. Şarkı listesine ne kadar müdahale edebileceğinizi sorun: [DJ şarkı listesi hazırlama](/rehber/dj-sarki-listesi-hazirlama)
5. Fazla mesai, iptal ve erteleme koşullarını yazılı alın.

## Mekânla uyum

Bazı mekânlar kendi anlaşmalı müzik ekibiyle çalışır ya da dışarıdan gelen ekiplere ek koşul koyar. Ses sınırı, bitiş saati ve elektrik kapasitesi gibi konuları mekânla önceden konuşup ekibe iletin. Böylece kurulum günü sürprizle karşılaşmazsınız.

## Ne zaman ayırtmalı?

Sevilen DJ ve orkestralar yoğun sezonda erken dolar. Mekân ve tarih kesinleştikten sonra müzik ekibini ayırtmak iyi bir sıralamadır. Sorulacak sorular için: [DJ ve orkestraya sorulacak sorular](/rehber/dj-ve-orkestraya-sorulacak-sorular)`,
    faq: [
      { q: "Düğün DJ fiyatı neye göre değişir?", a: "Çalışma süresi, ses-ışık sisteminin dahil olup olmaması, mekân ve ulaşım, tarih ve paket kapsamı fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Orkestra mı DJ mi daha uygun olur?", a: "Orkestra daha büyük bir ekip ve ekipman gerektirir; DJ genellikle daha esnek bir seçenektir. İkisini birleştirmek de mümkündür." },
      { q: "Kına ve düğün için aynı ekip daha mı avantajlı?", a: "Pek çok ekip birden fazla etkinlik için paket sunar; teklif alırken sorun." },
    ],
    services: [
      { label: "DJ", href: "/kategori/dj" },
      { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" },
      { label: "Ses ve ışık", href: "/kategori/ses-ve-isik-sistemleri" },
    ],
    related: ["dugun-muzigi-dj-orkestra", "dj-ve-orkestraya-sorulacak-sorular", "dugun-ses-ve-isik-sistemi", "dj-sarki-listesi-hazirlama"],
  },
  {
    slug: "catering-fiyatlari",
    title: "Düğün Catering Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Catering Fiyatları Neye Göre Değişir? Rehber",
    description: "Düğün ve nişan catering fiyatını belirleyen etkenler: kişi sayısı, menü, servis türü, personel, ekipman, mekân ve ulaşım. Teklifleri karşılaştırma ve tasarruf ipuçları.",
    audience: "cift",
    topic: "mekan",
    keywords: ["catering fiyatları", "düğün catering fiyatları", "kişi başı catering", "nişan catering fiyatı", "açık büfe catering"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Catering tekliflerinde fiyatı belirleyen kalemler ve doğru karşılaştırma rehberi.",
    body: `Kır düğünü, bahçe düğünü ya da kendi mutfağı olmayan mekânlarda catering hizmeti düğünün en büyük kalemlerinden biri olur. Teklifler çoğu zaman kişi başı verilir; ancak aynı kişi başı fiyatın arkasında çok farklı içerikler olabilir. Seçim rehberi için: [Catering seçimi](/rehber/catering-secimi)

${NOT}

## Fiyatı belirleyen etkenler

### Kişi sayısı

Kişi başı fiyatlandırmada toplam maliyeti en çok belirleyen etken davetli sayısıdır. Bazı firmalar belirli bir kişi sayısının altına hizmet vermez ya da farklı fiyat uygular.

### Menü

Çorba, ara sıcak, ana yemek, tatlı ve meze sayısı ile kullanılan malzemeler fiyatı doğrudan etkiler. Menü fikirleri için: [Düğün yemeği menüsü](/rehber/dugun-yemegi-menusu)

### Servis türü

Masaya servis, açık büfe, kokteyl ya da istasyon servisi arasında personel ve ekipman ihtiyacı farklıdır: [Düğünde yemek servisi türleri](/rehber/dugunde-yemek-servisi-turleri)

### Personel

Garson, aşçı ve servis sorumlusu sayısı hizmet kalitesini ve fiyatı belirler.

### Ekipman

Tabak, bardak, çatal-bıçak, masa örtüsü, ısıtıcı ve büfe ekipmanının dahil olup olmadığı önemlidir.

### İçecekler

Su, meşrubat, çay-kahve ve özel içecekler paket içinde ya da ayrı olabilir: [Düğün içecek menüsü](/rehber/dugun-icecek-menusu)

### Mekân ve ulaşım

Mekânın uzaklığı, mutfak olanakları ve kurulum zorluğu fiyata yansıyabilir.

## Teklifleri karşılaştırırken

1. Kişi başı fiyatın neleri kapsadığını madde madde yazdırın.
2. Tadım yapın: [Düğün menü tadımı](/rehber/dugun-menu-tadimi)
3. Gıda güvenliği belgelerini ve hijyen koşullarını sorun.
4. Kesin kişi sayısını hangi tarihe kadar bildirmeniz gerektiğini öğrenin.
5. Artan yemeklerin ne olacağını ve iptal koşullarını yazılı alın.

## Ne zaman görüşmeli?

Catering firmaları yoğun sezonda erken dolar. Mekân kesinleştiğinde catering firmasıyla görüşmek, menüyü mekânın mutfak olanaklarına göre planlamayı kolaylaştırır. Açık hava düğünlerinde sıcak ve soğuk zincirin nasıl korunacağını mutlaka sorun.

## Tasarruf ipuçları

- Davetli listesini netleştirmek
- Menüyü sade ama kaliteli tutmak
- Mevsim ürünlerine dayalı bir menü seçmek
- Mekânın kendi ekipmanını kullanmak

Özel beslenme ihtiyaçları için: [Düğünde özel beslenme ihtiyaçları](/rehber/dugunde-ozel-beslenme-ihtiyaclari)`,
    faq: [
      { q: "Catering fiyatı neye göre değişir?", a: "Kişi sayısı, menü içeriği, servis türü, personel, ekipman, içecekler ile mekân ve ulaşım fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Catering fiyatına içecekler dahil mi?", a: "Firmaya göre değişir; su, meşrubat ve çay-kahvenin pakete dahil olup olmadığını teklif alırken sorun." },
      { q: "Kesin kişi sayısını ne zaman bildirmeliyim?", a: "Firmalar genellikle düğünden belirli bir süre önce kesin sayı ister; bu tarihi sözleşmede netleştirin." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Kır düğünü", href: "/kategori/kir-dugunu" },
    ],
    related: ["catering-secimi", "dugun-yemegi-menusu", "dugunde-yemek-servisi-turleri", "dugun-menu-tadimi"],
  },
  {
    slug: "dugun-cicegi-fiyatlari",
    title: "Gelin Buketi ve Düğün Çiçeği Fiyatları Neye Göre Değişir?",
    metaTitle: "Gelin Buketi ve Düğün Çiçekleri Fiyatları Neye Göre?",
    description: "Gelin buketi ve düğün çiçeği fiyatını belirleyen etkenler: çiçek türü, mevsim, buket büyüklüğü, canlı ya da yapay, masa ve araba süslemesi, kurulum. Karşılaştırma ipuçları.",
    audience: "gelin",
    keywords: ["gelin buketi fiyatları", "düğün çiçekleri fiyatları", "gelin çiçeği fiyatı", "masa çiçeği fiyatı", "gelin buketi neye göre"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Gelin buketi ve düğün çiçeklerinde fiyatı belirleyen kalemler.",
    body: `Gelin buketi, yaka çiçekleri, masa süslemeleri ve gelin arabası çiçekleri bir araya geldiğinde çiçek, düğün bütçesinde fark edilir bir kalem olur. Çiçekçilerin teklifleri arasındaki farkı anlamak, bütçenizi doğru yönetmenizi sağlar. Genel seçim rehberi: [Düğün çiçekleri seçimi](/rehber/dugun-cicekleri-secimi)

${NOT}

## Fiyatı belirleyen etkenler

### Çiçek türü

Bazı çiçekler daha kolay bulunur, bazıları ise az yetiştirildiği ya da uzaktan geldiği için farklı fiyatlanır. Buket modelleri için: [Gelin buketi seçimi](/rehber/gelin-buketi-secimi)

### Mevsim

Mevsiminde olan çiçekler hem daha taze hem de genellikle daha ulaşılabilirdir. Mevsim dışı çiçek istemek fiyatı artırabilir.

### Büyüklük ve işçilik

Kaskad (şelale) buketler ve yoğun işçilik gerektiren tasarımlar, küçük ve sade buketlerden farklı fiyatlanır.

### Canlı mı, yapay mı?

Yapay buketler saklanabilir ve hava koşullarından etkilenmez; canlı buketler ise doğal görünüm ve koku sunar: [Gelin buketi canlı mı yapay mı?](/rehber/gelin-buketi-canli-mi-yapay-mi)

### Diğer çiçek ihtiyaçları

- Damat yaka çiçeği ve aile yaka çiçekleri
- Nedime buketleri: [Nedime buketi ve çiçekleri](/rehber/nedime-buketi-ve-cicekleri)
- Masa çiçekleri ve nikâh masası süslemesi
- Gelin arabası çiçekleri
- Çiçek taç ve saç çiçekleri

### Kurulum ve teslimat

Mekâna teslimat, kurulum ve gece sonunda toplama hizmeti fiyata eklenebilir.

## Teklifleri karşılaştırırken

1. Önceki işlerinin gerçek fotoğraflarını isteyin.
2. Çiçek türlerini teklifte isim isim yazdırın.
3. İstenen çiçek bulunamazsa hangi alternatifin kullanılacağını konuşun.
4. Buketin teslim saatini ve tazeliğini korumak için önerileri sorun.

## Ne zaman sipariş verilmeli?

Çiçekçinizle düğünden birkaç hafta önce görüşüp renk paleti, çiçek türleri ve teslim saatini netleştirmek en rahat yoldur. Gelinliğinizin fotoğrafını ve kumaş örneğini götürmek, buketin gelinlikle uyumlu olmasını sağlar. Yaz düğünlerinde buketin sıcakta tazeliğini koruması için önerileri de sorun.

## Tasarruf ipuçları

- Mevsim çiçeklerini tercih etmek
- Masa süslemelerinde yeşillik ve mum ağırlıklı tasarımlar kullanmak
- Nikâh masası çiçeklerini düğün salonunda yeniden kullanmak
- Tüm çiçek ihtiyacını tek çiçekçiden paket olarak sormak

Buketin ardından saklamak isterseniz: [Gelin buketi saklama](/rehber/gelin-buketi-saklama)`,
    faq: [
      { q: "Gelin buketi fiyatı neye göre değişir?", a: "Çiçek türü, mevsim, buket büyüklüğü ve işçilik, canlı ya da yapay olması fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Mevsim dışı çiçek kullanılabilir mi?", a: "Kullanılabilir; ancak bulunması zor olabilir ve fiyat farklılaşabilir. Çiçekçinizle alternatifleri konuşun." },
      { q: "Çiçek masraflarını nasıl azaltırım?", a: "Mevsim çiçekleri seçmek, yeşillik ve mum ağırlıklı masa tasarımları kullanmak ve tüm çiçekleri tek çiçekçiden paket olarak almak maliyeti azaltabilir." },
    ],
    services: [
      { label: "Çiçekçi", href: "/kategori/cicekci" },
    ],
    related: ["dugun-cicekleri-secimi", "gelin-buketi-secimi", "gelin-buketi-canli-mi-yapay-mi", "nedime-buketi-ve-cicekleri"],
  },
  {
    slug: "kinalik-ve-bindalli-fiyatlari",
    title: "Kınalık ve Bindallı Fiyatları Neye Göre Değişir?",
    metaTitle: "Kınalık ve Bindallı Fiyatları: Kiralama mı Satın Alma mı?",
    description: "Kınalık ve bindallı fiyatını belirleyenler: kumaş, işleme, el emeği, kiralama ya da satın alma, aksesuarlar, kına duvağı ve tadilat. Teklif karşılaştırma ve tasarruf ipuçları.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kınalık fiyatları", "bindallı fiyatları", "kınalık kiralama fiyatı", "kına kıyafeti fiyatı", "bindallı kiralama"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Kına gecesi kıyafetinde fiyatı belirleyen kalemler ve kiralama ile satın alma karşılaştırması.",
    body: `Kına gecesinin en göz alıcı unsuru gelinin kınalığı ya da bindallısıdır. Mağazalardaki modeller arasında önemli fiyat farkları görebilirsiniz. Bu yazıda farkın nereden geldiğini ve kiralama ile satın alma arasında nasıl karar vereceğinizi anlatıyoruz. Model seçimi için: [Kınalık ve bindallı seçimi](/rehber/kinalik-ve-bindalli-secimi)

${NOT}

## Fiyatı belirleyen etkenler

### Kumaş

Kadife, saten ve ipek gibi kumaşların kalitesi ve dokusu fiyatı etkiler. Kadife bindallıda kumaşın tok duruşu ve rengin canlılığı önemlidir.

### İşleme ve el emeği

Bindallının adını aldığı sırma işlemeler, el işçiliği ya da makine işlemesi olabilir. El işlemesi daha fazla emek ve süre gerektirdiği için farklı fiyatlanır.

### Model

Kaftan, bindallı, modern kınalık ya da tesettür kınalık modellerinde kesim ve detaylar fiyatı değiştirir: [Kına kaftanı seçimi](/rehber/kina-kaftani-secimi)

### Aksesuarlar

Kına duvağı, taç, kemer ve takılar pakete dahil olabilir ya da ayrı fiyatlandırılabilir: [Kına duvağı seçimi](/rehber/kina-duvagi-secimi)

### Kiralama mı, satın alma mı?

- **Kiralama:** Bir gece giyilecek bir kıyafet için bütçeyi rahatlatır. Temizlik ve hasar koşullarını önceden öğrenin.
- **Satın alma:** Kıyafeti saklamak, ileride bir aile büyüğüne ya da kardeşe aktarmak isteyenler için anlamlıdır.

### Tadilat ve teslim

Beden ayarı, boy kısaltma ve hızlı teslim gibi hizmetler ek ücrete tabi olabilir.

## Teklifleri karşılaştırırken

1. Kiralamada kıyafeti hangi tarihte alıp hangi tarihte iade edeceğinizi netleştirin.
2. Temizlik ücretinin dahil olup olmadığını sorun.
3. Aksesuarların pakette olup olmadığını yazılı alın.
4. Kına organizasyonu paketlerinde kıyafet kiralamasının dahil olup olmadığını öğrenin: [Kına organizasyonu fiyatları](/rehber/kina-organizasyonu-fiyatlari)

## Ne zaman bakmaya başlamalı?

Kına gecesinin yoğun olduğu aylarda beğenilen modeller kiralamada erkenden ayrılabilir. Kına tarihi netleştiğinde bakmaya başlamak ve provayı kına gecesinden önce yapmak rahat bir hazırlık sağlar.

## Tasarruf ipuçları

- Kiralamayı kına organizasyonu paketiyle birlikte sormak
- Aile büyüklerinden kalan bir bindallıyı yenileterek kullanmak
- Aksesuarları sade tutmak

Kınaya misafir olarak ne giyileceğini merak edenler için: [Kınaya ne giyilir?](/rehber/kinaya-ne-giyilir)`,
    faq: [
      { q: "Kınalık fiyatı neye göre değişir?", a: "Kumaş, işleme ve el emeği, model, aksesuarlar, kiralama ya da satın alma tercihi ve tadilat fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Kınalık kiralamak mı satın almak mı?", a: "Bir gece giyilecekse kiralama bütçeyi rahatlatır; saklamak ya da aileye aktarmak istiyorsanız satın almak anlamlı olabilir." },
      { q: "Kına organizasyonu paketine kınalık dahil mi?", a: "Bazı firmalar kınalık kiralamasını pakete dahil eder; teklif alırken mutlaka sorun." },
    ],
    services: [
      { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["kinalik-ve-bindalli-secimi", "kina-kaftani-secimi", "kina-duvagi-secimi", "kina-organizasyonu-fiyatlari"],
  },
];
