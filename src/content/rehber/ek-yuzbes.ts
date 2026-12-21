import type { Guide } from "./types";

/** 105. dalga: "fiyatları neye göre değişir" serisinin devamı. Rakam verilmez; maliyet kalemleri ve teklif karşılaştırma anlatılır. */
const D = "2026-12-18";
const NOT = "> **Not:** Bu yazıda fiyat verilmez; çünkü fiyatlar şehre, tarihe, firmaya ve döneme göre sürekli değişir. Amaç, teklifleri doğru karşılaştırmanız için fiyatı belirleyen kalemleri anlatmaktır.";

export const EK_YUZBES: Guide[] = [
  {
    slug: "nisan-organizasyonu-fiyatlari",
    title: "Nişan Organizasyonu Fiyatları Neye Göre Değişir?",
    metaTitle: "Nişan Organizasyonu Fiyatları Neye Göre Değişir?",
    description: "Nişan organizasyonu fiyatını belirleyenler: evde mi salonda mı, misafir sayısı, süsleme, nişan tepsisi, ikram, müzik ve fotoğraf. Paketleri karşılaştırma ve tasarruf önerileri.",
    audience: "cift",
    keywords: ["nişan organizasyonu fiyatları", "nişan fiyatları", "evde nişan organizasyonu fiyatı", "nişan paketi", "nişan süsleme fiyatları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Nişan paketleri neleri kapsar, fiyatı ne belirler? Teklifleri doğru karşılaştırma rehberi.",
    body: `Nişan için organizasyon firmasından teklif aldığınızda aynı gibi görünen paketler arasında büyük farklar görebilirsiniz. Bu farkın nedeni çoğu zaman paketin içeriğindedir. Bu yazıda nişan organizasyonu fiyatını belirleyen kalemleri ve teklifleri nasıl karşılaştıracağınızı anlatıyoruz.

${NOT}

## Fiyatı belirleyen etkenler

### Nerede yapılacak?

- **Evde nişan:** Mekân masrafı yoktur; süsleme, masa-sandalye ve ikram ihtiyacı öne çıkar. Ayrıntılar: [Evde nişan nasıl yapılır?](/rehber/evde-nisan-nasil-yapilir)
- **Nişan salonu ya da restoran:** Mekân ücreti ya da kişi başı fiyat uygulanır.
- **Otel ve özel mekânlar:** Hizmet kapsamı genişledikçe fiyat da değişir.

Mekân seçimi için: [Nişan mekânı seçimi](/rehber/nisan-mekani-secimi)

### Misafir sayısı

İkram, oturma düzeni ve servis personeli kişi sayısına bağlıdır. Nişan davetli listesini düğün listesinden küçük tutmak en etkili tasarruf yöntemlerinden biridir.

### Süsleme

- Nişan masası ve arka fon
- Balon, çiçek ve ışık süslemeleri
- Masa örtüleri, isimlikler ve tema detayları

Fikirler için: [Nişan süsleme fikirleri](/rehber/nisan-susleme-fikirleri)

### Nişan tepsisi ve detaylar

Yüzük tepsisi, kurdele, makas ve nişan çikolatası gibi kalemler pakete dahil olabilir ya da ayrı fiyatlandırılabilir.

### İkram

Pasta, çay ve hafif ikramlar ile yemekli nişan arasındaki fark bütçeyi doğrudan etkiler: [Nişan yemeği menüsü](/rehber/nisan-yemegi-menusu)

### Müzik, fotoğraf ve video

DJ, canlı müzik, fotoğrafçı ve video çekimi çoğu zaman ayrı hizmetlerdir. Paketle birlikte mi, ayrı mı alındığını netleştirin.

## Teklifleri karşılaştırırken

1. Her teklifteki kalemleri tek bir tabloda yan yana yazın.
2. Kurulum ve toplama saatlerinin dahil olup olmadığını sorun.
3. Kiralanan ürünlerin (masa, sandalye, fon) hasar ve iade koşullarını öğrenin.
4. Ulaşım ve kurulum ücretinin ayrıca alınıp alınmadığını sorun.
5. İptal ve erteleme koşullarını yazılı alın: [Düğün sözleşmesi nelere dikkat](/rehber/dugun-sozlesmesi-nelere-dikkat)

## Ne zaman teklif almalı?

Nişan tarihi netleştikten hemen sonra birkaç firmadan teklif almak, karşılaştırma için zaman kazandırır. Yoğun sezonda iyi firmaların takvimi erken dolabilir. Teklifleri aynı kapsamla istemek, karşılaştırmayı adil kılar. DüğünOS'ta tek talep oluşturup birden fazla firmadan [teklif toplayabilir](/panel/teklifler) ve teklifleri yan yana karşılaştırabilirsiniz.

## Tasarruf ipuçları

- Nişanı evde ya da bahçede yapmak
- Süslemenin bir kısmını kendiniz hazırlamak
- Hafta içi ya da gündüz saatlerini tercih etmek
- Yemek yerine pasta ve hafif ikram sunmak`,
    faq: [
      { q: "Nişan organizasyonu fiyatı neye göre değişir?", a: "Mekân, misafir sayısı, süsleme kapsamı, nişan tepsisi ve detaylar, ikram türü ile müzik, fotoğraf ve video hizmetleri fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Evde nişan organizasyonu daha mı uygun olur?", a: "Mekân ücreti olmadığı için genellikle daha esnek bir bütçe sağlar; ancak süsleme, kiralama ve ikram ihtiyacını da hesaba katın." },
      { q: "Nişan paketine nişan tepsisi dahil mi?", a: "Firmaya göre değişir. Tepsi, kurdele, makas ve çikolata gibi kalemlerin dahil olup olmadığını teklif alırken sorun." },
    ],
    services: [
      { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["evde-nisan-nasil-yapilir", "nisan-susleme-fikirleri", "nisan-mekani-secimi", "kina-organizasyonu-fiyatlari"],
  },
  {
    slug: "damatlik-fiyatlari",
    title: "Damatlık Fiyatları Neye Göre Değişir?",
    metaTitle: "Damatlık Fiyatları Neye Göre Değişir? Seçim Rehberi",
    description: "Damatlık fiyatını belirleyen etkenler: hazır mı ısmarlama mı, kumaş, kalıp, takımın parçaları, aksesuarlar, tadilat ve kiralama seçeneği. Teklif karşılaştırma ve tasarruf ipuçları.",
    audience: "damat",
    keywords: ["damatlık fiyatları", "damatlık fiyatı neye göre", "ısmarlama damatlık", "damatlık kiralama fiyatı", "smokin fiyatları"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Damatlık fiyatını belirleyen kalemler ve doğru seçim için karşılaştırma rehberi.",
    body: `Damatlık bakmaya başladığınızda birbirine çok benzeyen modeller arasında belirgin fiyat farkları görebilirsiniz. Bu farkı anlamak, bütçenize uygun ve kaliteli bir seçim yapmanızı kolaylaştırır. Genel seçim rehberi için: [Damatlık seçimi rehberi](/rehber/damatlik-secimi-rehberi)

${NOT}

## Fiyatı belirleyen etkenler

### Hazır mı, ısmarlama mı?

- **Hazır damatlık:** Standart beden ve kalıplarda üretilir; genellikle küçük tadilatlarla uyarlanır.
- **Ölçüye göre (ısmarlama) damatlık:** Vücut ölçülerinize göre dikilir; birden fazla prova gerektirir ve süre uzar.

### Kumaş

Yün oranı, kumaşın dokusu, ağırlığı ve kökeni fiyatı etkileyen en önemli unsurlardandır. Kumaş türleri için: [Damatlık kumaşları](/rehber/damatlik-kumaslari)

### Model ve parçalar

Takım elbise, smokin ya da yelekli üçlü takım arasında parça sayısı ve işçilik farkı vardır. Saten yaka, özel düğme ve astar detayları da fiyatı etkiler: [Damat takım elbise ve smokin](/rehber/damat-takim-elbise-ve-smokin)

### Aksesuarlar

Gömlek, kravat ya da papyon, kol düğmesi, kemer ve ayakkabı bazı mağazalarda pakete dahildir, bazılarında ayrı satılır: [Damat aksesuarları](/rehber/damat-aksesuarlari)

### Tadilat

Paça, kol boyu ve bel daraltma gibi tadilatların ücretsiz mi, ücretli mi olduğunu sorun.

### Kiralama

Damatlık kiralamak, özellikle bir kez giyilecek smokinlerde bütçeyi rahatlatabilir: [Damatlık kiralama](/rehber/damatlik-kiralama)

## Teklifleri karşılaştırırken

1. Fiyatın hangi parçaları kapsadığını yazılı olarak isteyin.
2. Kumaşın içeriğini etiketten kontrol edin.
3. Prova sayısını ve teslim tarihini netleştirin.
4. Tadilat ve sonradan yapılacak düzeltmelerin koşullarını sorun.
5. İade ve değişim koşullarını öğrenin.

## Ne zaman almalı?

Ismarlama damatlıkta prova ve dikim süresini hesaba katarak düğünden birkaç ay önce başlamak rahat bir süreç sağlar. Hazır damatlıkta bile tadilat için zaman bırakmak gerekir. Son haftalarda yapılan alışveriş, hem seçenekleri daraltır hem de aceleyle karar vermeye yol açar. Kilo değişimi bekliyorsanız son provayı düğüne yakın bir tarihe planlayın.

## Kalite nasıl anlaşılır?

Dikişlerin düzgünlüğü, astarın kalitesi, yaka ve omuz oturuşu ile düğmelerin sağlamlığı kaliteye dair ipuçları verir. Ceketi giyip kollarınızı kaldırarak ve oturarak deneyin; rahat hareket edebilmeniz önemlidir.

## Tasarruf ipuçları

- Düğünden sonra da giyebileceğiniz klasik bir takım seçmek
- Aksesuarları farklı yerlerden karşılaştırarak almak
- Sezon sonu dönemlerini takip etmek
- Smokin gibi özel parçalarda kiralamayı değerlendirmek

Sık yapılan hatalar için: [Damatlık seçerken yapılan hatalar](/rehber/damatlik-secerken-yapilan-hatalar)`,
    faq: [
      { q: "Damatlık fiyatı neye göre değişir?", a: "Hazır ya da ısmarlama olması, kumaş, model ve parça sayısı, aksesuarlar, tadilat ve kiralama seçeneği fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Damatlık kiralamak mı, satın almak mı?", a: "Bir kez giyilecek smokin gibi özel parçalarda kiralama, düğünden sonra da giyilecek klasik takımlarda satın alma daha mantıklı olabilir." },
      { q: "Damatlık fiyatına aksesuarlar dahil mi?", a: "Mağazaya göre değişir; gömlek, kravat, kol düğmesi ve ayakkabının dahil olup olmadığını sorun." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["damatlik-secimi-rehberi", "damatlik-kumaslari", "damat-takim-elbise-ve-smokin", "damatlik-kiralama"],
  },
  {
    slug: "gelin-basi-fiyatlari",
    title: "Gelin Başı ve Makyaj Fiyatları Neye Göre Değişir?",
    metaTitle: "Gelin Başı ve Gelin Makyajı Fiyatları Neye Göre Değişir?",
    description: "Gelin başı ve gelin makyajı fiyatını belirleyen etkenler: kuaför ya da makyaj sanatçısı, deneme, saç modeli, tesettür gelin başı, adrese gelme hizmeti, paketler ve ek ücretler.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["gelin başı fiyatları", "gelin makyajı fiyatları", "gelin başı fiyatı", "tesettür gelin başı fiyatı", "gelin kuaför fiyatları"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelin saçı ve makyajı için alınan tekliflerde fiyatı belirleyen kalemler.",
    body: `Gelin başı ve gelin makyajı, düğün gününün en çok emek isteyen hazırlıklarındandır. Kuaför ve makyaj sanatçıları arasında fiyatlar belirgin biçimde farklılaşır. Bu yazıda farkın nereden geldiğini ve teklifleri nasıl karşılaştıracağınızı anlatıyoruz. Genel rehber için: [Gelin saç ve makyaj rehberi](/rehber/gelin-sac-ve-makyaj-rehberi)

${NOT}

## Fiyatı belirleyen etkenler

### Kim yapıyor?

Salon kuaförü, bağımsız makyaj sanatçısı ya da tanınmış bir ekip arasında deneyim ve talep farkı vardır. Seçim için: [Gelin kuaförü seçimi](/rehber/gelin-kuaforu-secimi) ve [Gelin makyajcısı seçimi](/rehber/gelin-makyajcisi-secimi)

### Deneme (prova)

Deneme makyajı ve saç provası bazı paketlere dahildir, bazılarında ayrı ücretlendirilir: [Gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi)

### Saç modeli ve teknik

Topuz, dalgalı açık saç, örgü modeller ve kaynak ya da postiş kullanımı süreyi ve emeği değiştirir. Tesettür gelin başında şal ve tülün düzenlenmesi ayrı bir ustalık gerektirir: [Tesettür gelin başı](/rehber/tesettur-gelin-basi)

### Makyaj türü ve ürünler

Doğal makyaj, yoğun gece makyajı, takma kirpik ve kalıcılığı artıran ürünler fiyatı etkileyebilir.

### Adrese gelme hizmeti

Kuaförün ya da makyajcının evinize, otelinize veya mekâna gelmesi çoğu zaman ek ücrete tabidir. Erken saat ve uzak mesafe bu ücreti etkiler.

### Ek kişiler

Gelin annesi, kayınvalide, nedime ya da kardeşlerin de hazırlanması paket fiyatını değiştirir.

### Tarih ve saat

Yoğun sezon, hafta sonu ve bayram dönemlerinde talep artar; bu da fiyatlara yansıyabilir.

## Teklifleri karşılaştırırken

1. Denemenin dahil olup olmadığını sorun.
2. Gün içinde rötuş için ekibin kalıp kalmayacağını öğrenin.
3. Ulaşım ve erken saat ücretlerini netleştirin.
4. Kapora ve iptal koşullarını yazılı alın.
5. Ek kişilerin fiyatını ayrı ayrı yazdırın.

## Ne zaman rezervasyon yapmalı?

İyi kuaför ve makyaj sanatçılarının takvimi, özellikle yaz ve hafta sonları için aylar önceden dolabilir. Tarihiniz kesinleştiğinde rezervasyon yapmak ve denemeyi düğünden birkaç hafta önceye planlamak en rahat yoldur. Denemeye gelinlik yakanıza benzer bir üst ve duvak ya da aksesuar fikrinizle gitmek, sonucu daha gerçekçi görmenizi sağlar.

## Tasarruf ipuçları

- Kına ve düğün için paket hizmet sormak
- Hazırlığı salonda yapmak, adrese gelme ücretinden kaçınmak
- Ek kişi sayısını sınırlı tutmak

Sık yapılan hatalar için: [Gelin makyajında yapılan hatalar](/rehber/gelin-makyajinda-yapilan-hatalar)`,
    faq: [
      { q: "Gelin başı fiyatı neye göre değişir?", a: "Kuaförün deneyimi, deneme provası, saç modelinin zorluğu, kaynak kullanımı, adrese gelme hizmeti, ek kişiler ve tarih fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Gelin makyajına deneme dahil mi?", a: "Pakete göre değişir; bazı makyaj sanatçıları denemeyi dahil eder, bazıları ayrı ücret alır. Teklif alırken sorun." },
      { q: "Tesettür gelin başı neden farklı fiyatlandırılır?", a: "Şal, tül ve aksesuarların düzenlenmesi ayrı bir teknik ve süre gerektirdiği için bazı kuaförler ayrı fiyat uygular." },
    ],
    services: [
      { label: "Kuaför", href: "/kategori/kuafor" },
      { label: "Makyaj", href: "/kategori/makyaj" },
    ],
    related: ["gelin-sac-ve-makyaj-rehberi", "gelin-kuaforu-secimi", "gelin-makyajcisi-secimi", "gelin-makyaj-denemesi"],
  },
  {
    slug: "dugun-pastasi-fiyatlari",
    title: "Düğün Pastası Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Pastası Fiyatları Neye Göre Değişir? Rehber",
    description: "Düğün ve nişan pastası fiyatını belirleyen etkenler: kat sayısı, kişi sayısı, şeker hamuru mu krema mı, süsleme, tasarım, teslimat ve kurulum. Teklif karşılaştırma ipuçları.",
    audience: "cift",
    keywords: ["düğün pastası fiyatları", "nişan pastası fiyatları", "katlı pasta fiyatı", "düğün pastası neye göre", "şeker hamurlu pasta fiyatı"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün pastası tekliflerinde fiyatı belirleyen kalemler ve karşılaştırma rehberi.",
    body: `Düğün pastası hem törenin hem de fotoğrafların önemli bir parçasıdır. Pastanelerden alınan tekliflerde fiyatlar oldukça farklı olabilir. Bu fark çoğunlukla boyut, malzeme ve işçilikten kaynaklanır. Pasta seçimi için genel rehber: [Düğün pastası seçimi](/rehber/dugun-pastasi-secimi)

${NOT}

## Fiyatı belirleyen etkenler

### Kişi sayısı ve kat sayısı

Pastanın kaç kişiye servis edileceği ve kaç katlı olacağı en temel etkendir. Gösterişli bir katlı pasta ile daha küçük bir servis pastasını birlikte kullanmak bazı çiftlerin tercih ettiği bir yöntemdir.

### Kaplama türü

- **Krema kaplama:** Daha yumuşak ve doğal bir görünüm sunar.
- **Şeker hamuru kaplama:** Pürüzsüz bir yüzey ve detaylı süsleme imkânı verir; işçilik süresi artabilir.
- **Çıplak (naked) pasta:** Sade ve doğal bir görünüm sağlar.

### Süsleme ve tasarım

El yapımı şeker çiçekleri, altın varak, figürler ve kişiye özel tasarımlar işçiliği ve dolayısıyla fiyatı artırır. Taze çiçek süslemesi için çiçekçiyle de koordinasyon gerekebilir.

### Tat ve iç malzeme

Kullanılan krema, meyve, çikolata ve özel dolgu seçenekleri fiyatı etkiler. Farklı katlarda farklı tatlar istemek de işçiliği değiştirebilir.

### Teslimat ve kurulum

Katlı pastaların mekâna taşınması ve kurulumu özen gerektirir. Teslimat ücretinin ve kurulumun dahil olup olmadığını sorun.

### Ek kalemler

Pasta standı, pasta bıçağı, pasta üstü figür ve servis hizmeti ayrıca fiyatlandırılabilir. Pasta kesme töreni için: [Düğün pastası kesme](/rehber/dugun-pastasi-kesme)

## Teklifleri karşılaştırırken

1. Kaç kişilik servis yapılacağını netleştirin.
2. Tadım imkânı olup olmadığını sorun.
3. Mekânın dışarıdan pasta kabul edip etmediğini ve servis ücreti alıp almadığını öğrenin.
4. Teslimat saatini ve kurulumu yazılı hale getirin.

## Ne zaman sipariş verilmeli?

Özel tasarım ve katlı pastalar hazırlık süresi gerektirir. Pastaneyle düğünden birkaç hafta önce görüşüp tadım yapmak, tasarımı netleştirmek ve teslimat saatini yazılı almak sürprizleri önler. Yaz düğünlerinde pastanın sıcakta nasıl korunacağını da mutlaka konuşun; kremalı pastalar sıcak ve açık havada daha hassastır.

## Tasarruf ipuçları

- Sade bir tasarım seçip süslemeyi taze çiçekle tamamlamak
- Gösteriş pastası küçük, servis pastası ayrı yaptırmak
- Alternatif tatlı seçeneklerini değerlendirmek: [Düğün pastası alternatifleri](/rehber/dugun-pastasi-alternatifleri)`,
    faq: [
      { q: "Düğün pastası fiyatı neye göre değişir?", a: "Kişi ve kat sayısı, kaplama türü, süsleme ve tasarım, iç malzeme, teslimat ve kurulum ile ek kalemler fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Şeker hamurlu pasta neden farklı fiyatlandırılır?", a: "Şeker hamuru kaplama ve el yapımı süslemeler daha fazla işçilik ve süre gerektirebildiği için fiyat farklılaşabilir." },
      { q: "Salona dışarıdan pasta getirilebilir mi?", a: "Mekânın kuralına bağlıdır; bazı mekânlar kabul etmez ya da servis ücreti isteyebilir. Önceden sorun." },
    ],
    services: [
      { label: "Düğün pastası", href: "/kategori/dugun-pastasi" },
      { label: "Çiçekçi", href: "/kategori/cicekci" },
    ],
    related: ["dugun-pastasi-secimi", "dugun-pastasi-kesme", "dugun-pastasi-alternatifleri", "nisan-pastasi-secimi"],
  },
  {
    slug: "davetiye-fiyatlari",
    title: "Davetiye Fiyatları Neye Göre Değişir?",
    metaTitle: "Düğün Davetiyesi Fiyatları Neye Göre Değişir?",
    description: "Düğün ve nişan davetiyesi fiyatını belirleyenler: adet, kâğıt, baskı tekniği, zarf, özel tasarım, aksesuarlar ve dijital davetiye seçeneği. Karşılaştırma ve tasarruf ipuçları.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["davetiye fiyatları", "düğün davetiyesi fiyatları", "davetiye fiyatı neye göre", "nişan davetiyesi fiyatları", "davetiye baskı fiyatı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Davetiye tekliflerinde fiyatı belirleyen kalemler ve doğru karşılaştırma rehberi.",
    body: `Davetiye, misafirlerinizin düğününüzle ilk temas ettiği şeydir. Davetiyecilerin kataloglarında aynı görünen modeller arasında bile fiyat farkları olabilir. Bu yazıda farkın nedenlerini ve tekliflerin nasıl karşılaştırılacağını anlatıyoruz. Genel rehber için: [Davetiye rehberi](/rehber/davetiye-rehberi)

${NOT}

## Fiyatı belirleyen etkenler

### Adet

Davetiye fiyatları genellikle adete göre kademelendirilir. Önce doğru adedi hesaplayın: [Davetiye kaç adet bastırılmalı?](/rehber/davetiye-kac-adet-bastirilmali)

### Kâğıt ve malzeme

Kâğıdın kalınlığı, dokusu ve türü (sedefli, geri dönüştürülmüş, kalın karton) fiyatı etkiler. Ahşap, akrilik ya da kumaş gibi farklı malzemeler de seçilebilir.

### Baskı tekniği

- Dijital baskı
- Varak (yaldız) baskı
- Kabartma ve gofre
- Lazer kesim

Teknik detaylandıkça işçilik ve süre artabilir. Model fikirleri için: [Davetiye modelleri](/rehber/davetiye-modelleri)

### Zarf ve aksesuarlar

Zarf türü, mühür, kurdele, iç kart ve LCV kartı gibi ek parçalar toplam maliyete eklenir.

### Tasarım

Katalogdan seçilen bir model ile kişiye özel tasarım arasında süre ve emek farkı vardır.

### İsim yazdırma ve teslimat

Zarflara isim yazdırma, kargo ve teslimat hizmetleri ayrıca fiyatlandırılabilir: [Davetiye zarfı nasıl yazılır?](/rehber/davetiye-zarfi-nasil-yazilir)

## Dijital davetiye seçeneği

Dijital davetiye, baskı ve dağıtım maliyetini azaltır. Basılı davetiyeyi yalnızca büyükler ve yakın akrabalar için bastırıp diğer misafirlere dijital göndermek pek çok çiftin tercih ettiği bir yöntemdir: [Dijital davetiye](/rehber/dijital-davetiye)

## Teklifleri karşılaştırırken

1. Fiyatın zarf ve iç kartı kapsayıp kapsamadığını sorun.
2. Baskı öncesi taslak onayı ve düzeltme hakkını öğrenin.
3. Teslim süresini davetiye gönderim tarihinize göre planlayın: [Davetiye ne zaman gönderilir?](/rehber/davetiye-ne-zaman-gonderilir)
4. Yedek davetiye için ek adet fiyatını sorun.

## Sık yapılan hatalar

Baskıdan önce isimleri, tarihi, saati ve adresi birden fazla kişinin kontrol etmesi gerekir. Hatalı baskı, yeni bir baskı maliyeti demektir. Teslim süresini kısa tutmak da aceleyle karar vermeye yol açar. Diğer hatalar için: [Davetiyede yapılan hatalar](/rehber/davetiyede-yapilan-hatalar)

Ücretsiz [davetiye metni oluşturucu](/araclar) aracımızla metninizi önceden hazırlayabilirsiniz.`,
    faq: [
      { q: "Davetiye fiyatı neye göre değişir?", a: "Adet, kâğıt ve malzeme, baskı tekniği, zarf ve aksesuarlar, özel tasarım, isim yazdırma ve teslimat fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Davetiye maliyetini nasıl düşürebilirim?", a: "Adedi doğru hesaplamak, sade baskı tekniği seçmek ve basılı davetiyeyi yakınlara ayırıp diğer misafirlere dijital davetiye göndermek maliyeti azaltır." },
      { q: "Yedek davetiye bastırmalı mıyım?", a: "Evet, unutulan misafirler ve hatalı yazımlar için birkaç yedek bastırmak faydalıdır; ek adet fiyatını önceden sorun." },
    ],
    services: [
      { label: "Davetiye", href: "/kategori/davetiye" },
    ],
    related: ["davetiye-rehberi", "davetiye-modelleri", "davetiye-kac-adet-bastirilmali", "dijital-davetiye"],
  },
  {
    slug: "nikah-sekeri-fiyatlari",
    title: "Nikâh Şekeri Fiyatları Neye Göre Değişir?",
    metaTitle: "Nikâh Şekeri Fiyatları Neye Göre Değişir? Rehber",
    description: "Nikâh şekeri fiyatını belirleyen etkenler: adet, içerik, ambalaj, kutu ya da kese, kişiye özel etiket, hazır mı el yapımı mı ve teslimat. Karşılaştırma ve tasarruf önerileri.",
    audience: "cift",
    keywords: ["nikah şekeri fiyatları", "nikah şekeri fiyatı neye göre", "kişiye özel nikah şekeri", "nikah şekeri kutusu", "nikah hediyelik fiyatları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh şekeri tekliflerinde fiyatı belirleyen kalemler ve tasarruf yolları.",
    body: `Nikâh şekeri, misafirlerinizin evine götürdüğü küçük bir hatıradır. Adetle çarpıldığında küçük fiyat farkları bile bütçede belirgin bir toplam oluşturur. Bu yüzden fiyatı belirleyen kalemleri bilmek önemlidir. Fikirler için: [Nikâh şekeri fikirleri](/rehber/nikah-sekeri-fikirleri)

${NOT}

## Fiyatı belirleyen etkenler

### Adet

Toplam maliyeti en çok etkileyen kalem adettir. Kaç adet gerektiğini doğru hesaplayın: [Nikâh şekeri kaç adet?](/rehber/nikah-sekeri-kac-adet)

### İçerik

Badem şekeri, çikolata, lokum, kolonya, sabun, tohum ya da küçük bir hediyelik eşya gibi içerik seçenekleri arasında belirgin farklar vardır.

### Ambalaj

- Tül ya da kumaş kese
- Karton ya da pleksi kutu
- Cam kavanoz ya da şişe
- Ahşap ve özel malzemeler

Ambalaj, içerik kadar fiyatı belirleyebilir.

### Kişiye özel detaylar

İsim ve tarih etiketi, özel baskı, kurdele, mühür ve süslemeler fiyatı artırabilir. Etiket yazısı fikirleri için: [Nikâh şekeri yazıları](/rehber/nikah-sekeri-yazilari)

### Hazır mı, el yapımı mı?

Hazır paketler genellikle daha hızlı teslim edilir. El yapımı ve özel tasarım ürünler daha fazla emek ve süre gerektirebilir.

### Teslimat ve sunum

Mekâna teslimat, sunum tepsisi ya da stant hizmeti ayrıca fiyatlandırılabilir: [Nikâh şekeri dağıtımı](/rehber/nikah-sekeri-dagitimi)

## Teklifleri karşılaştırırken

1. Birim fiyatın etiket ve kurdeleyi kapsayıp kapsamadığını sorun.
2. Örnek ürün isteyin; fotoğraf ile gerçek ürün farklı olabilir.
3. Teslim tarihini düğün tarihinden önce bırakın.
4. Gıda içeren şekerlerde son kullanma tarihini kontrol edin.

## Hangisi daha çok beğenilir?

Misafirlerin büyük kısmı nikâh şekerini birkaç gün içinde tüketir ya da kullanır. Bu yüzden kullanışlı ya da lezzetli ürünler, yalnızca dekoratif olanlardan daha çok hatırlanır. Küçük bir kolonya, kaliteli bir çikolata ya da tohum paketi gibi seçenekler hem anlamlı hem işlevseldir. Etikette isimleriniz ve tarih yer aldığında şeker bir hatıraya dönüşür.

## Tasarruf ipuçları

- Paketlemeyi aile ve arkadaşlarla birlikte yapmak: [Kendin yap nikâh şekeri](/rehber/kendin-yap-nikah-sekeri)
- Sade ambalaj ve şık bir etiketle yetinmek
- Şeker yerine bağış seçeneğini değerlendirmek: [Nikâh şekeri yerine bağış](/rehber/nikah-sekeri-yerine-bagis)`,
    faq: [
      { q: "Nikâh şekeri fiyatı neye göre değişir?", a: "Adet, içerik, ambalaj türü, kişiye özel etiket ve süslemeler, hazır ya da el yapımı olması ve teslimat fiyatı belirleyen başlıca etkenlerdir." },
      { q: "Nikâh şekeri maliyetini nasıl düşürebilirim?", a: "Adedi doğru hesaplamak, sade ambalaj seçmek ve paketlemeyi kendiniz yapmak maliyeti azaltır." },
      { q: "Nikâh şekeri siparişini ne zaman vermeliyim?", a: "Özel tasarım ürünler daha uzun sürebileceği için siparişi düğünden yeterince önce verin ve teslim tarihini yazılı alın." },
    ],
    services: [
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
    ],
    related: ["nikah-sekeri-fikirleri", "nikah-sekeri-kac-adet", "nikah-sekeri-yazilari", "kendin-yap-nikah-sekeri"],
  },
];
