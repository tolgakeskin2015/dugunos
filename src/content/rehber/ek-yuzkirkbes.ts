import type { Guide } from "./types";

/** 145. dalga: fiyatı belirleyen kalemler — abiye, söz organizasyonu, otel düğünü, tekne düğünü, misafir servisi ve transfer. */
const D = "2026-12-19";

const NOT = "> **Not:** Bu yazıda fiyat verilmez; çünkü fiyatlar şehre, tarihe, firmaya ve döneme göre sürekli değişir. Amaç, teklifleri doğru karşılaştırmanız için fiyatı belirleyen kalemleri anlatmaktır.";

export const EK_YUZKIRKBES: Guide[] = [
  {
    slug: "abiye-fiyatlari",
    title: "Abiye Fiyatları Neye Göre Değişir? Satın Alma ve Kiralama",
    metaTitle: "Abiye Fiyatları Neye Göre Değişir? Kiralama ve Satın Alma",
    description: "Abiye fiyatını belirleyen etkenler: kumaş, işleme ve taş, tasarım ve marka, hazır ya da ölçüye dikim, kiralama, tadilat ve aksesuar. Teklif karşılaştırma ve bütçe ipuçları.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["abiye fiyatları", "abiye kiralama fiyatları", "nişan abiyesi fiyatı", "kına kıyafeti fiyatı", "abiye neye göre fiyatlanır"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Abiye satın alırken ya da kiralarken fiyatı belirleyen kalemler ve karşılaştırma ipuçları.",
    body: `Nişan, kına, söz ya da bir yakınınızın düğünü için abiye ararken aynı görünen iki elbise arasında büyük fiyat farkları görebilirsiniz. Bu farkın nedenlerini bilmek, bütçenize uygun ve kaliteli bir seçim yapmanızı kolaylaştırır.

## Fiyatı belirleyen etkenler

### Kumaş

Saten, krep, kadife, şifon ve tül gibi kumaşların kalitesi fiyatı doğrudan etkiler. Aynı kumaş türünün de farklı kalitede üretimleri vardır. Kumaşın dökümü, astarı ve dikiş kalitesi elbisenin hem görünüşünü hem ömrünü belirler.

### İşleme, taş ve payet

El işi işlemeler, yoğun taş ve payet kullanımı abiye fiyatını en çok artıran kalemlerdendir. Makine işlemesi ile el işçiliği arasında hem görünüm hem fiyat farkı bulunur.

### Tasarım ve marka

Tasarımcı koleksiyonları, butik üretimler ve seri üretim mağaza ürünleri farklı fiyat aralıklarında yer alır. Yeni sezon modeller genellikle önceki sezonlara göre daha yüksek fiyatlıdır.

### Hazır mı, ölçüye dikim mi?

Hazır abiyeler daha hızlı ve çoğu zaman daha ekonomik bir seçenektir. Ölçüye dikim abiyelerde kişiye özel kalıp, kumaş seçimi ve prova süreci fiyatı artırır, ancak tam oturan ve size özel bir elbise elde edersiniz.

### Kiralama

Bir kez giyeceğiniz bir abiye için kiralama, satın almaya göre bütçeyi rahatlatabilir. Kiralama fiyatı elbisenin değerine, kiralama süresine ve temizlik ücretinin dahil olup olmamasına göre değişir.

### Tadilat

Boy kısaltma, bel daraltma ve askı ayarı gibi tadilatlar bazı mağazalarda fiyata dahildir, bazılarında ayrıca ücretlendirilir.

### Aksesuar

Şal, bolero, kemer ve takı gibi tamamlayıcı parçalar toplam maliyete eklenir.

## Teklifleri karşılaştırırken

Fiyatın tadilatı, temizliği ve varsa aksesuarı kapsayıp kapsamadığını sorun. Kiralamada depozito, teslim ve iade tarihleri ile hasar durumunda uygulanacak kuralları yazılı olarak alın.

## Bütçeyi korumanın yolları

Sezon sonu indirimlerini takip etmek, birden fazla davette giyebileceğiniz sade bir model seçmek ve aksesuarla farklı görünümler oluşturmak bütçeyi korur. Abiye kiralama mı satın alma mı kararı için ayrı rehberimize de bakabilirsiniz.

${NOT}`,
    faq: [
      { q: "Abiye kiralamak satın almaktan ucuz mu?", a: "Bir kez giyilecek bir abiye için çoğu zaman daha ekonomiktir. Ancak depozito, temizlik ve hasar kurallarını da hesaba katın." },
      { q: "Abiye fiyatını en çok ne artırır?", a: "El işi işlemeler, yoğun taş ve payet kullanımı, tasarımcı koleksiyonları ve ölçüye dikim fiyatı en çok artıran etkenlerdir." },
      { q: "Tadilat abiye fiyatına dahil mi?", a: "Mağazaya göre değişir. Bazı mağazalar küçük tadilatları fiyata dahil eder, bazıları ayrıca ücretlendirir." },
    ],
    services: [
      { label: "Abiye", href: "/kategori/abiye" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["abiye-kiralama-mi-satin-alma-mi", "nisan-elbisesi-secimi", "dugune-ne-giyilir", "gelinlik-fiyatlari"],
  },
  {
    slug: "soz-organizasyonu-fiyatlari",
    title: "Söz Organizasyonu Fiyatları Neye Göre Değişir?",
    metaTitle: "Söz Organizasyonu Fiyatları ve Maliyet Kalemleri",
    description: "Söz organizasyonu fiyatını belirleyen etkenler: evde mi mekânda mı, misafir sayısı, süsleme ve masa düzeni, ikram, fotoğraf, müzik ve söz tepsisi. Tasarruf ipuçları.",
    audience: "cift",
    topic: "kina",
    keywords: ["söz organizasyonu fiyatları", "söz süsleme fiyatı", "evde söz organizasyonu", "söz masası süsleme", "söz maliyeti"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Söz merasimi için organizasyon bütçesini belirleyen kalemler ve karşılaştırma ipuçları.",
    body: `Söz, genellikle nişana göre daha küçük ve samimi bir merasimdir. Ancak süsleme, ikram ve fotoğraf gibi kalemler bir araya geldiğinde bütçede yer tutar. Söz organizasyonu tekliflerini doğru karşılaştırmak için fiyatı belirleyen etkenleri bilmek gerekir.

## Fiyatı belirleyen etkenler

### Evde mi, mekânda mı?

Sözlerin çoğu kız evinde yapılır. Evde yapılan bir sözde mekân kirası olmaz, ancak süsleme ve ikram için daha fazla hazırlık gerekebilir. Restoran, kafe ya da küçük bir salonda yapılan sözlerde mekân ücreti ve menü fiyatları belirleyici olur.

### Misafir sayısı

Söz genellikle yakın aile ile yapılır. Misafir sayısı arttıkça ikram, masa ve sandalye ihtiyacı da artar.

### Süsleme ve masa düzeni

Söz masası, balon ve çiçek süslemeleri, arka fon panoları ve isimlikler organizasyon fiyatının önemli bir bölümünü oluşturur. Canlı çiçek kullanımı yapay çiçeğe göre maliyeti artırabilir. Hazır paketler ile kişiye özel tasarımlar arasında da fiyat farkı bulunur.

### Söz tepsisi ve hediyeler

Yüzüklerin sunulduğu söz tepsisi, kurdele, çikolata ve hediyelik ürünler ayrı kalemler olarak düşünülmelidir. Bazı organizasyon firmaları bunları paketine dahil eder.

### İkram

Evde yapılan sözlerde ikramlar genellikle aile tarafından hazırlanır. Catering ya da pastaneden sipariş verildiğinde kişi başı ikram maliyeti eklenir. Söz pastası da ayrı bir kalemdir.

### Fotoğraf ve video

Profesyonel bir fotoğrafçı ile çalışmak, merasimin hatıralarını kalıcı hale getirir. Çekim süresi ve teslim edilecek fotoğraf sayısı fiyatı etkiler.

### Müzik

Söz merasimlerinde genellikle hafif bir arka plan müziği yeterlidir. Canlı müzik ya da DJ hizmeti alınacaksa bu ayrıca ücretlendirilir.

## Teklifleri karşılaştırırken

Paketin hangi süslemeleri, kurulum ve toplama hizmetini, ulaşımı ve hediyelik ürünleri içerdiğini yazılı olarak isteyin. Evde yapılacak kurulumlar için firmanın eve ne kadar süre önce geleceğini ve evde nasıl bir düzenleme yapılacağını konuşun.

## Tasarruf ipuçları

Söz, nişan ve düğüne göre daha sade bir merasimdir. Sade bir masa süslemesi, ailenin hazırladığı ikramlar ve yakın aile ile sınırlı bir misafir listesi bütçeyi korur.

${NOT}`,
    faq: [
      { q: "Söz organizasyonu evde mi yapılmalı?", a: "Sözlerin çoğu kız evinde yapılır ve bu bütçeyi rahatlatır. Kalabalık sözlerde küçük bir mekân tercih edilebilir." },
      { q: "Söz organizasyonu paketinde neler olur?", a: "Firmaya göre değişir; genellikle masa süslemesi, arka fon, balon ve çiçekler, bazen söz tepsisi ve hediyelikler yer alır." },
      { q: "Söz için fotoğrafçı gerekli mi?", a: "Zorunlu değildir, ama merasimin hatıralarını kalıcı hale getirmek için tercih edilir. Kısa bir çekim paketi yeterli olabilir." },
    ],
    services: [
      { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["nisan-ve-soz-organizasyonu", "nisan-organizasyonu-fiyatlari", "nisan-tepsisi-susleme", "soz-kiyafeti"],
  },
  {
    slug: "otel-dugunu-fiyatlari",
    title: "Otel Düğünü Fiyatları Neye Göre Değişir?",
    metaTitle: "Otel Düğünü Fiyatları ve Maliyet Kalemleri Rehberi",
    description: "Otel düğünü fiyatını belirleyen etkenler: balo salonu, kişi başı menü, içecek paketi, tarih ve gün, süsleme, konaklama, ses ve ışık, ek hizmetler. Teklif karşılaştırma ipuçları.",
    audience: "cift",
    topic: "mekan",
    keywords: ["otel düğünü fiyatları", "otelde düğün maliyeti", "otel balo salonu fiyatı", "otel düğün paketi", "otelde nikah fiyatı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Otel düğünlerinde fiyatı belirleyen kalemler ve paketleri karşılaştırma ipuçları.",
    body: `Otel düğünleri; hazır altyapısı, profesyonel servisi ve konaklama imkânıyla birçok çiftin tercihidir. Ancak otel teklifleri farklı kalemlerden oluşur ve doğru karşılaştırma yapmak için her kalemi ayrı ayrı incelemek gerekir.

## Fiyatı belirleyen etkenler

### Kişi başı menü

Otel düğünlerinde fiyat genellikle kişi başı menü üzerinden hesaplanır. Menünün içeriği, servis şekli ve yemek çeşitliliği fiyatı doğrudan etkiler. Kokteyl, akşam yemeği ve gece yarısı ikramı gibi bölümlerin her biri ayrı fiyatlandırılabilir.

### İçecek paketi

Alkolsüz içecek paketleri ile içerikli paketler arasında belirgin fiyat farkı olabilir. Paketin süresini ve hangi içecekleri kapsadığını netleştirin.

### Balo salonu ve kapasite

Salonun büyüklüğü, manzarası ve konumu fiyata yansır. Bazı oteller belirli bir misafir sayısının altında salon kirası ya da minimum harcama şartı uygular.

### Tarih, gün ve saat

Yaz ayları, hafta sonları ve özel tarihler en yoğun dönemlerdir ve fiyatlar genellikle daha yüksektir. Hafta içi ve sezon dışı tarihlerde daha uygun paketler bulunabilir.

### Süsleme ve dekor

Otelin standart süsleme paketi ile dış bir organizasyon firmasının özel tasarımı arasında fark vardır. Bazı oteller dışarıdan gelen firmalar için ek ücret ya da kural uygular.

### Ses, ışık ve sahne

Otelin kendi ses ve ışık sistemi pakete dahil olabilir ya da ayrıca ücretlendirilebilir. DJ, orkestra ve özel ışık tasarımı ek kalemlerdir.

### Konaklama

Gelin ve damat için balayı odası birçok pakette hediye olarak sunulur. Şehir dışından gelen misafirler için oda bloku ayırmak, indirimli konaklama imkânı sağlayabilir.

### Ek hizmetler

Vale, vestiyer, gelin hazırlık odası, nikâh masası kurulumu ve servis personeli sayısı gibi hizmetlerin pakete dahil olup olmadığını kontrol edin.

## Teklifleri karşılaştırırken

Tüm teklifleri aynı misafir sayısı ve aynı içerikle karşılaştırın. Servis ücreti ve vergilerin fiyata dahil olup olmadığını, kapora ve iptal koşullarını, son misafir sayısının ne zaman bildirileceğini yazılı olarak isteyin.

## Tasarruf ipuçları

Hafta içi ya da sezon dışı bir tarih seçmek, otelin hazır süsleme paketini kullanmak ve içecek paketini ihtiyaca göre sınırlamak bütçeyi korur.

${NOT}`,
    faq: [
      { q: "Otel düğünü fiyatı neye göre hesaplanır?", a: "Çoğu otelde fiyat kişi başı menü üzerinden hesaplanır. İçecek paketi, salon, süsleme ve ek hizmetler toplam fiyatı etkiler." },
      { q: "Otel düğününde konaklama dahil mi?", a: "Birçok pakette gelin ve damat için oda sunulur. Misafir konaklaması için oda bloku ayrıca konuşulmalıdır." },
      { q: "Otelde dışarıdan organizasyon firması çalışabilir mi?", a: "Otele göre değişir. Bazı oteller izin verir, bazıları ek ücret ya da kural uygular; önceden sorun." },
    ],
    services: [
      { label: "Otel düğünü", href: "/kategori/otel-dugunu" },
      { label: "Düğün mekanları", href: "/kategori/dugun-mekanlari" },
    ],
    related: ["otel-dugunu-rehberi", "dugun-salonu-fiyatlari", "dugun-sozlesmesi-nelere-dikkat", "otel-dugunune-ne-giyilir"],
  },
  {
    slug: "tekne-dugunu-fiyatlari",
    title: "Tekne Düğünü Fiyatları Neye Göre Değişir?",
    metaTitle: "Tekne Düğünü Fiyatları ve Maliyet Kalemleri Rehberi",
    description: "Tekne düğünü fiyatını belirleyen etkenler: tekne büyüklüğü ve kapasite, süre ve rota, menü ve içecek, süsleme, müzik, liman ve izinler, hava planı.",
    audience: "cift",
    topic: "mekan",
    keywords: ["tekne düğünü fiyatları", "teknede düğün maliyeti", "yat kiralama düğün", "teknede nişan fiyatı", "tekne düğün paketi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Tekne ve yat düğünlerinde fiyatı belirleyen kalemler ve teklifleri karşılaştırma ipuçları.",
    body: `Tekne düğünleri, deniz manzarası ve farklı atmosferiyle unutulmaz bir deneyim sunar. Ancak tekne kiralama, menü, süsleme ve izinler gibi kalemler, salon düğünlerinden farklı bir bütçe planlaması gerektirir.

## Fiyatı belirleyen etkenler

### Tekne büyüklüğü ve kapasite

Teknenin büyüklüğü, kapasitesi ve konforu fiyatın ana belirleyicisidir. Küçük bir tekne yakın aile ile yapılan bir nikâh ya da nişan için yeterliyken, kalabalık düğünler için büyük tekneler gerekir. Teknenin taşıyabileceği yolcu sayısı resmi olarak belirlenmiştir; bu sınırın aşılmaması gerekir.

### Süre ve rota

Tekne kiralama genellikle saatlik ya da paket süre üzerinden fiyatlandırılır. Teknenin limanda mı kalacağı yoksa bir rota üzerinde mi seyredeceği, yakıt ve mürettebat maliyetini etkiler.

### Menü ve içecek

Teknede sunulacak yemekler genellikle teknenin kendi mutfağından ya da anlaşmalı catering firmalarından gelir. Kişi başı menü ve içecek paketi fiyatları toplam bütçeyi belirler. Teknede mutfak alanı sınırlı olabileceği için menü seçenekleri de buna göre şekillenir.

### Süsleme

Tekne üzerindeki süslemeler, rüzgâr ve hareket nedeniyle salon süslemelerinden farklı planlanmalıdır. Sabitlenebilen çiçek düzenlemeleri, ışıklandırma ve nikâh alanı kurulumu ek kalemlerdir.

### Müzik ve ses

Teknede kullanılacak ses sisteminin kapasitesi ve DJ ya da canlı müzik hizmeti fiyatı etkiler. Bazı bölgelerde denizde müzik ve ses seviyesi konusunda kurallar bulunabilir.

### Fotoğraf ve video

Tekne düğünlerinde fotoğrafçının teknede bulunması gerekir. Çekim süresi tekne turunun süresine göre belirlenir. Drone çekimi gibi ek hizmetler için izin gerekip gerekmediğini kontrol edin.

### Liman ve izinler

Bazı limanlarda iskele kullanımı, misafirlerin biniş noktası ve otopark için ek ücretler uygulanabilir. Teknede nikâh kıyılacaksa nikâh memurunun tekneye gelmesi ve ilgili belediyenin kuralları önceden öğrenilmelidir.

### Hava koşulları planı

Kötü hava nedeniyle teknenin kalkamaması durumunda tarih değişikliği, iade ya da kapalı alternatif mekân seçeneğinin sözleşmede yer alması önemlidir.

## Teklifleri karşılaştırırken

Fiyatın tekne kirası, mürettebat, yakıt, menü, içecek, süsleme ve ses sistemini kapsayıp kapsamadığını sorun. Sigorta ve güvenlik ekipmanları hakkında bilgi alın.

## Tasarruf ipuçları

Hafta içi ya da sezon başı ve sonu tarihleri, daha kısa bir tekne turu ve yakın aileyle sınırlı bir misafir listesi bütçeyi rahatlatır. Nikâhı teknede, kalabalık kutlamayı karada yapmak da sık tercih edilen bir orta yoldur.

${NOT}`,
    faq: [
      { q: "Tekne düğünü salon düğününden pahalı mı?", a: "Teknenin büyüklüğüne, süresine ve menüye göre değişir. Küçük ve kısa süreli tekne organizasyonları bazen salon düğünlerine yakın bütçelerle yapılabilir." },
      { q: "Teknede nikâh kıyılabilir mi?", a: "Bazı belediyeler nikâh memurunun dış mekâna gelmesine izin verir. İlgili belediyenin kurallarını önceden öğrenin." },
      { q: "Kötü havada tekne düğünü ne olur?", a: "Sözleşmede tarih değişikliği, iade ya da kapalı alternatif mekân seçeneği bulunmalıdır." },
    ],
    services: [
      { label: "Tekne düğünü", href: "/kategori/tekne-dugunu" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["tekne-dugunu-rehberi", "sahil-ve-tekne-dugunune-ne-giyilir", "salon-disinda-nikah", "dugunde-yagmur-b-plani"],
  },
  {
    slug: "misafir-servisi-ve-transfer-fiyatlari",
    title: "Düğün Misafir Servisi ve Transfer Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Misafir Servisi ve VIP Transfer Fiyatları",
    description: "Düğünde misafir servisi ve VIP transfer fiyatını belirleyen etkenler: araç türü ve kapasite, mesafe ve süre, sefer sayısı, bekleme, gece dönüşü, şehir dışı ve havalimanı transferi.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün misafir servisi", "düğün transfer fiyatları", "vip transfer düğün", "düğün otobüs kiralama", "misafir ulaşımı düğün"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Misafirleri düğüne güvenle ulaştırmak için servis ve transfer bütçesini belirleyen kalemler.",
    body: `Şehir dışındaki bir mekânda, kır düğününde ya da otoparkı sınırlı bir salonda yapılan düğünlerde misafir servisi büyük kolaylık sağlar. Yaşlı misafirler, şehir dışından gelenler ve araç kullanmak istemeyenler için güvenli bir ulaşım sunar.

## Fiyatı belirleyen etkenler

### Araç türü ve kapasite

Minibüs, midibüs, otobüs ve VIP araçlar farklı fiyat aralıklarındadır. Misafir sayınıza uygun kapasitede araç seçmek, gereksiz maliyeti önler. VIP araçlar genellikle aile büyükleri ya da özel misafirler için tercih edilir.

### Mesafe ve süre

Kalkış noktası ile düğün mekânı arasındaki mesafe ve yolculuk süresi fiyatı doğrudan etkiler. Trafik yoğunluğu olan saatlerde süre uzayabilir.

### Sefer sayısı

Tek seferlik gidiş ile gidiş ve dönüşü kapsayan hizmetler farklı fiyatlandırılır. Düğün sonunda misafirlerin farklı saatlerde ayrılacağını düşünerek birden fazla dönüş seferi planlamak gerekebilir.

### Bekleme süresi

Aracın düğün boyunca mekânda bekleyip beklemeyeceği önemlidir. Bekleme süresi uzadıkça ek ücret uygulanabilir.

### Gece dönüşü

Gece geç saatlerde yapılan dönüş seferleri bazı firmalarda farklı fiyatlandırılır. Şoförün çalışma süresi ve dinlenme kuralları da planlamayı etkiler.

### Şehir dışı ve havalimanı transferi

Şehir dışından gelen misafirler için havalimanı ya da otogar transferi ayrı bir hizmet olarak düşünülmelidir. Uçuş saatlerine göre esnek bir plan yapmak gerekir.

## Firma seçerken

Firmanın yetki belgelerini, araçların sigortasını ve bakım durumunu sorun. Şoförün deneyimi ve güzergâhı önceden bilmesi, düğün günü sorun yaşanmasını önler. Sözleşmede araç türü, kapasite, saatler, güzergâh, bekleme ve iptal koşulları yer almalıdır.

## Misafirlere bilgi vermek

Servis saatlerini, kalkış noktalarını ve dönüş seferlerini davetiyeye ya da düğün sitesine eklemek misafirlerin planlama yapmasını kolaylaştırır. Düğün günü bir koordinatör telefon numarası paylaşmak da iyi bir uygulamadır.

## Tasarruf ipuçları

Misafirlerin toplanacağı birkaç merkezi nokta belirlemek, araç sayısını azaltır. Yakın aileyi ve yaşlı misafirleri önceliklendirerek servis kapasitesini ihtiyaca göre planlayabilirsiniz.

${NOT}`,
    faq: [
      { q: "Düğünde misafir servisi gerekli mi?", a: "Şehir dışındaki mekânlarda, kır düğünlerinde ve otoparkı sınırlı salonlarda misafirlerin rahat ve güvenli ulaşımı için çok faydalıdır." },
      { q: "Servis aracı düğün boyunca bekler mi?", a: "Firmaya ve sözleşmeye göre değişir. Bekleme süresi uzadıkça ek ücret uygulanabilir; önceden netleştirin." },
      { q: "Transfer firması seçerken neye dikkat edilmeli?", a: "Yetki belgeleri, araç sigortası, bakım durumu, şoför deneyimi ve sözleşme koşulları en önemli kontrol noktalarıdır." },
    ],
    services: [
      { label: "VIP transfer", href: "/kategori/vip-transfer" },
      { label: "Gelin arabası", href: "/kategori/gelin-arabasi" },
    ],
    related: ["dugunde-misafir-ulasimi-ve-otopark", "sehir-disi-misafir-konaklama", "gelin-arabasi-fiyatlari", "dugunde-yasli-ve-engelli-misafirler"],
  },
];
