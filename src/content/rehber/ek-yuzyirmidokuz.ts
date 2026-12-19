import type { Guide } from "./types";

/** 129. dalga: yurt içi balayı rotaları 2 — Assos, Marmaris, Datça, Antalya, Karadeniz yaylaları, Abant ve Bolu, Uludağ, Şirince ve Efes. */
const D = "2026-12-19";

const NOT_ULASIM = "> **Not:** Ulaşım seçenekleri, tesislerin açık olduğu dönemler, tur programları ve kurallar mevsime ve yıla göre değişebilir. Rezervasyon yapmadan önce güncel bilgiyi tesisten, tur firmasından ya da resmi kaynaklardan teyit edin.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZYIRMIDOKUZ: Guide[] = [
  {
    slug: "assos-balayi",
    title: "Assos Balayı Rehberi: Antik Kent, Taş Oteller ve Kaz Dağları",
    metaTitle: "Assos Balayı Rehberi: Nerede Kalınır, Ne Yapılır?",
    description: "Assos'ta balayı planlayan çiftler için Behramkale ve iskele farkı, taş oteller, Athena Tapınağı'nda gün batımı, Kaz Dağları köyleri, koylar ve en uygun dönem.",
    audience: "cift",
    topic: "balayi",
    keywords: ["assos balayı", "assos otelleri", "behramkale", "kaz dağları balayı", "assos'ta ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Antik kent manzarası, taş oteller ve Kaz Dağları'nın doğasıyla Assos'ta sakin bir balayı planı.",
    body: `Assos, Ege'nin kuzeyinde antik kent kalıntıları, taş evleri ve Kaz Dağları'nın yeşiliyle çevrili küçük ve büyüleyici bir yerdir. Deniz, tarih ve doğayı aynı rotada isteyen, kalabalıktan uzak bir balayı arayan çiftler için çok uygundur.

## Behramkale mi, iskele mi?

- **Behramkale köyü:** Tepede, antik kente yakın, taş evli ve manzaralı pansiyonlar.
- **Assos iskelesi:** Deniz kenarında, taş otellerden oluşan küçük bir liman. Akşamları deniz kenarında yemek için ideal.
- **Kadırga ve çevre koylar:** Plaj odaklı, daha geniş tesisler.

İskele ile köy arasındaki yol dik ve virajlıdır; araçla gezmeyi planlıyorsanız bunu göz önünde bulundurun.

## Neler yapılır?

- Athena Tapınağı kalıntılarından gün batımını izlemek
- İskelede deniz kenarında akşam yemeği
- Kadırga koyunda ve çevre plajlarda yüzmek
- Kaz Dağları'ndaki köyleri ve şelaleleri gezmek
- Yerel zeytinyağı ve otlarla hazırlanan yemekleri tatmak
- Adatepe gibi taş köylerde sakin bir gün geçirmek

## Ne zaman gidilmeli?

Haziran ve eylül deniz için, ilkbahar ve sonbahar ise doğa yürüyüşü ve köy gezileri için keyiflidir. Bölge rüzgarlı olabilir; akşamlar için ince bir hırka almayı unutmayın.

## Kaç gün kalınmalı?

Üç dört gece, Assos'u ve Kaz Dağları'nı tanımak için yeterlidir. Bozcaada ya da Ayvalık ile birleştirerek Kuzey Ege rotası oluşturabilirsiniz: [Bozcaada balayı](/rehber/bozcaada-balayi)

## Ulaşım

Bölgeye İstanbul ve çevresinden araçla ulaşmak yaygındır. Çanakkale ve Edremit Körfezi çevresindeki havalimanları da kullanılabilir.

## Rezervasyon ipuçları

Assos'taki taş oteller küçük ve oda sayıları sınırlıdır. Yaz aylarında ve bayram dönemlerinde erken rezervasyon yapmak, deniz manzaralı oda bulma şansınızı artırır. Otelin otopark durumunu ve iskeleye araçla inilip inilemediğini de sorun.

## Kimlere uygun?

Tarih ve doğa meraklısı, sakin akşamları ve deniz kenarında uzun sohbetleri seven çiftlere uygundur. Gece hayatı ve büyük otel konforu arayanlar için ise sakin kalabilir. Benzer rotalar için [yurt içi balayı rotaları](/rehber/yurt-ici-balayi-rotalari) yazısına göz atabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Assos'ta nerede kalınmalı?", a: "Manzara ve antik kente yakınlık için Behramkale, deniz kenarı akşamları için iskeledeki taş oteller tercih edilebilir." },
      { q: "Assos balayı için ne zaman gidilmeli?", a: "Deniz için haziran ve eylül, doğa yürüyüşleri için ilkbahar ve sonbahar uygundur." },
      { q: "Assos'u başka hangi yerlerle birleştirebiliriz?", a: "Bozcaada, Ayvalık ve Kaz Dağları köyleri ile Kuzey Ege rotası oluşturulabilir." },
    ],
    services: SERVIS,
    related: ["bozcaada-balayi", "ayvalik-ve-cunda-balayi", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "marmaris-balayi",
    title: "Marmaris Balayı Rehberi: Koylar, Mavi Yolculuk ve Doğa",
    metaTitle: "Marmaris Balayı Rehberi",
    description: "Marmaris'te balayı yapmak isteyen çiftler için konaklama bölgeleri, İçmeler ve Turunç, tekne turları, mavi yolculuk, Bozburun yarımadası ve en uygun mevsim.",
    audience: "cift",
    topic: "balayi",
    keywords: ["marmaris balayı", "marmaris balayı otelleri", "mavi yolculuk balayı", "turunç", "marmaris'te ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Çam ormanlarıyla çevrili koyları ve mavi yolculuk imkanıyla Marmaris'te balayı planlama rehberi.",
    body: `Marmaris, çam ormanlarının denize indiği koyları, marinası ve tekne turlarıyla Akdeniz ile Ege'nin buluştuğu noktada canlı bir balayı adresidir. Hem her şey dahil otel konforu hem de sakin koylarda tekne keyfi arayan çiftlere seçenek sunar.

## Nerede kalınır?

- **Marmaris merkez:** Marina, çarşı ve restoranlara yakınlık; hareketli bir atmosfer.
- **İçmeler:** Deniz kenarında oteller, merkeze göre biraz daha sakin.
- **Turunç:** Dağlarla çevrili küçük bir koy, sessiz ve romantik.
- **Bozburun ve Selimiye:** Yarımadanın sakin köyleri, butik konaklama ve balıkçı havası.

## Mavi yolculuk

Marmaris, mavi yolculuk rotalarının önemli başlangıç noktalarındandır. Birkaç gün boyunca bir gulette koydan koya geçmek, balayı için çok özel bir deneyim olabilir. Kabin büyüklüğü, tekne paylaşımı ya da özel kiralama, yemek düzeni ve rota gibi ayrıntıları önceden sorun. Deniz tutması yaşayanlar için kısa günlük turlar daha uygun olabilir.

## Neler yapılır?

- Günlük tekne turu ile koyları gezmek
- Marmaris Kalesi ve eski çarşıda yürüyüş
- Bozburun yarımadasının köylerini araçla keşfetmek
- Dalış ve şnorkel denemek
- Marinada gün batımında akşam yemeği

## Ne zaman gidilmeli?

Mayıs sonundan ekim başına kadar deniz keyiflidir. Temmuz ve ağustos sıcak ve yoğundur; mavi yolculuk için haziran ve eylül genellikle daha rahat bir dönemdir.

## Kaç gün kalınmalı?

Bir hafta, birkaç gün otelde dinlenip birkaç gün tekneyle koyları gezmek için idealdir. Datça ile birleştirerek daha sakin bir yarımada rotası oluşturabilirsiniz: [Datça balayı](/rehber/datca-balayi)

## Ulaşım

Dalaman Havalimanı bölgeye en yakın havalimanlarından biridir. Yarımada köylerine gitmek için araç kiralamak işinizi kolaylaştırır.

## Kimlere uygun?

Deniz, tekne ve canlı bir tatil atmosferini seven çiftler için uygundur. Sakinlik isteyenler Turunç, Selimiye ya da Bozburun'u tercih edebilir. Tekne konaklaması için [tekne düğünü rehberi](/rehber/tekne-dugunu-rehberi) yazısındaki güvenlik ipuçları da işinize yarayabilir.

${NOT_ULASIM}`,
    faq: [
      { q: "Marmaris'te balayı için sakin bir yer var mı?", a: "Turunç, Selimiye ve Bozburun yarımadanın daha sakin ve romantik köyleridir." },
      { q: "Mavi yolculuk balayı için uygun mu?", a: "Evet, koydan koya geçen birkaç günlük bir tekne turu çok özel bir deneyim olabilir. Kabin ve rota ayrıntılarını önceden sorun." },
      { q: "Marmaris'e hangi havalimanından gidilir?", a: "Dalaman Havalimanı bölgeye en yakın havalimanlarından biridir." },
    ],
    services: SERVIS,
    related: ["datca-balayi", "yurt-ici-balayi-rotalari", "balayinda-yapilacak-aktiviteler"],
  },
  {
    slug: "datca-balayi",
    title: "Datça Balayı Rehberi: Sakin Koylar, Badem Ağaçları ve Rüzgar",
    metaTitle: "Datça Balayı Rehberi: Eski Datça, Koylar ve Knidos",
    description: "Datça'da balayı için Eski Datça'nın taş sokakları, saklı koylar, Knidos antik kenti, Palamutbükü, yöresel lezzetler, ulaşım ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["datça balayı", "eski datça otel", "knidos", "palamutbükü", "datça koyları"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kalabalıktan uzak koyları, taş evleri ve antik kentiyle Datça yarımadasında huzurlu bir balayı.",
    body: `Datça, iki denizin arasında uzanan ince bir yarımadadır. Saklı koyları, badem ve zeytin ağaçları, taş evleri ve sakin temposuyla kalabalık tatil merkezlerinden uzaklaşmak isteyen çiftler için huzurlu bir balayı adresidir.

## Nerede kalınır?

- **Eski Datça:** Begonvilli taş sokaklar, butik oteller ve pansiyonlar.
- **Datça merkez:** Liman, restoranlar ve plajlara yakınlık.
- **Palamutbükü ve Mesudiye:** Deniz kenarında sakin, balıkçı köyü havasında konaklama.

## Neler yapılır?

- Eski Datça'nın sokaklarında yürüyüş ve kahve molası
- Yarımadanın ucundaki Knidos antik kentini gezmek ve gün batımını izlemek
- Palamutbükü, Ovabükü ve diğer koylarda yüzmek
- Badem, bal ve zeytinyağı gibi yerel ürünleri tatmak
- Tekneyle koylara gitmek

## Ne zaman gidilmeli?

Haziran ve eylül deniz ve sakinlik için idealdir. İlkbahar, badem çiçekleri ve doğa yürüyüşleri için güzel bir dönemdir. Yarımada rüzgarlı olabileceği için akşamlar serin geçebilir.

## Kaç gün kalınmalı?

Dört beş gece, yarımadanın farklı koylarını görmek ve dinlenmek için yeterlidir. Marmaris ile birleştirerek daha hareketli günler de ekleyebilirsiniz: [Marmaris balayı](/rehber/marmaris-balayi)

## Ulaşım

Datça'ya karayoluyla ulaşılır; yol virajlıdır ve dikkatli sürüş gerektirir. Yaz aylarında Bodrum ile Datça arasında deniz bağlantısı da olabilir; güncel seferleri önceden kontrol edin.

## Rezervasyon ipuçları

Datça'daki butik oteller ve pansiyonlar az sayıda odaya sahiptir. Yaz aylarında erken rezervasyon yapmak önemlidir. Koylar arasında rahat gezmek için araç kiralamak ve plaj günlerini sabah erken saatlere planlamak daha sakin bir deneyim sağlar.

## Kimlere uygun?

Gösterişli tesisler yerine sade, doğal ve sessiz bir tatil isteyen çiftler için çok uygundur. Kitap okumak, uzun yürüyüşler yapmak ve koylarda vakit geçirmek isteyenler Datça'yı sever.

## Romantik ipuçları

Knidos'ta gün batımı, Eski Datça'da yıldızların altında bir akşam yemeği ve sabah erken saatlerde boş bir koyda yüzmek balayınıza özel anlar katar. Fotoğraf fikirleri için [balayı fotoğraf fikirleri](/rehber/balayi-fotograf-fikirleri) yazısına göz atabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Datça'da balayı için nerede kalınmalı?", a: "Taş sokak atmosferi için Eski Datça, deniz kenarında sakinlik için Palamutbükü ve Mesudiye tercih edilebilir." },
      { q: "Datça'ya nasıl gidilir?", a: "Karayoluyla ulaşılır. Yaz aylarında deniz bağlantısı da olabilir; güncel seferleri kontrol edin." },
      { q: "Datça'da kaç gün kalınmalı?", a: "Dört beş gece koyları görmek ve dinlenmek için çoğu çifte yeterlidir." },
    ],
    services: SERVIS,
    related: ["marmaris-balayi", "balayi-fotograf-fikirleri", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "antalya-balayi",
    title: "Antalya Balayı Rehberi: Her Şey Dahil Oteller ve Kaleiçi",
    metaTitle: "Antalya Balayı Rehberi: Bölgeler, Oteller, Rotalar",
    description: "Antalya'da balayı yapacak çiftler için Kemer, Belek, Side ve Lara farkları, her şey dahil otel seçimi, Kaleiçi, şelaleler, antik kentler ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["antalya balayı", "antalya balayı otelleri", "kemer balayı", "belek balayı", "her şey dahil balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Her şey dahil otellerden Kaleiçi'nin tarihi sokaklarına Antalya'da balayı planlamak için rehber.",
    body: `Antalya, geniş otel seçenekleri, uzun yaz sezonu ve ulaşım kolaylığıyla Türkiye'de en çok tercih edilen balayı bölgelerinden biridir. Her şey dahil konforla dinlenmek isteyen çiftler kadar tarih ve doğa gezisi yapmak isteyenler için de seçenek sunar.

## Hangi bölge?

- **Kemer:** Dağlarla denizin buluştuğu, çam ormanlı koylar ve doğa rotaları.
- **Belek:** Geniş tesisler, golf sahaları ve uzun kumsallar.
- **Side:** Antik kentin içinde ve çevresinde konaklama, tarih ile deniz bir arada.
- **Lara:** Şehre ve havalimanına yakın, büyük resort oteller.
- **Kaleiçi:** Tarihi konaklarda butik oteller ve şehir atmosferi.

## Her şey dahil otel seçimi

Balayı çiftleri için yetişkinlere yönelik oteller ya da sessiz bölümleri olan tesisler daha huzurlu olabilir. Oda tipini, balayı ikramlarını, à la carte restoran rezervasyon koşullarını ve denize uzaklığı önceden sorun. Ayrıntılı öneriler için [balayı oteli seçimi](/rehber/balayi-oteli-secimi) yazısına bakabilirsiniz.

## Neler yapılır?

- Kaleiçi'nin dar sokaklarında yürüyüş ve eski limanda akşam yemeği
- Düden ve Kurşunlu gibi şelaleleri görmek
- Side, Perge ya da Aspendos gibi antik kentleri gezmek
- Kemer'den tekne turu ve Olimpos çevresinde doğa günü
- Teleferikle dağ manzarasına çıkmak

## Ne zaman gidilmeli?

Antalya'da deniz sezonu uzundur; mayıs ve ekim, sıcakların daha hafif olduğu ve kalabalığın azaldığı dönemlerdir. Temmuz ve ağustos çok sıcak geçebilir.

## Kaç gün kalınmalı?

Bir hafta, birkaç gün otelde dinlenip birkaç gün çevreyi gezmek için uygundur. Kaş ve Kalkan ile birleştirerek daha sakin bir koy rotası da ekleyebilirsiniz: [Kaş ve Kalkan balayı](/rehber/kas-ve-kalkan-balayi)

## Ulaşım

Antalya Havalimanı birçok şehirden doğrudan uçuşla ulaşılabilen büyük bir havalimanıdır. Oteller genellikle transfer hizmeti sunar.

## Kimlere uygun?

Dinlenmeyi ön planda tutan, her şey dahil konforu seven ve gezileri kendi temposunda yapmak isteyen çiftler için uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Antalya'da balayı için hangi bölge seçilmeli?", a: "Doğa için Kemer, geniş tesisler için Belek, tarih için Side, şehir atmosferi için Kaleiçi tercih edilebilir." },
      { q: "Her şey dahil otelde balayı nasıl daha huzurlu olur?", a: "Yetişkinlere yönelik ya da sessiz bölümleri olan otelleri tercih edin ve balayı ikramlarını önceden sorun." },
      { q: "Antalya balayı için en uygun aylar hangileri?", a: "Mayıs ve ekim, sıcakların hafif ve kalabalığın daha az olduğu dönemlerdir." },
    ],
    services: SERVIS,
    related: ["balayi-oteli-secimi", "kas-ve-kalkan-balayi", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "karadeniz-yayla-balayi",
    title: "Karadeniz Yayla Balayı Rehberi: Bulutların Üstünde Bir Rota",
    metaTitle: "Karadeniz Yayla Balayı Rehberi",
    description: "Karadeniz'de yayla balayı planlayan çiftler için rota önerileri, ahşap dağ evleri, yayla yürüyüşleri, yöresel lezzetler, hava koşulları, yolculuk ve en uygun dönem.",
    audience: "cift",
    topic: "balayi",
    keywords: ["karadeniz balayı", "karadeniz yayla turu balayı", "ayder balayı", "uzungöl balayı", "karadeniz dağ evi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Yeşil yaylalar, ahşap dağ evleri ve sisli manzaralarla Karadeniz'de farklı bir balayı rotası.",
    body: `Deniz tatili yerine yemyeşil doğa, serin hava ve sisli dağ manzaraları isteyen çiftler için Karadeniz yaylaları çok farklı bir balayı deneyimi sunar. Ahşap dağ evleri, dere kenarında kahvaltılar ve bulutların üstünde yürüyüşler bu rotanın simgeleridir.

## Rota fikirleri

- **Rize yaylaları:** Ayder ve çevresindeki yaylalar, kaplıcalar ve dağ evleri.
- **Trabzon çevresi:** Uzungöl ve Sümela Manastırı gibi bilinen noktalar.
- **Artvin:** Şavşat, Macahel ve Karagöl gibi daha sakin ve doğal bölgeler.
- **Giresun ve Ordu yaylaları:** Daha az kalabalık, geleneksel yayla hayatı.

Tek bir noktada kalmak yerine iki üç durak belirleyip araçla ilerlemek, bölgenin çeşitliliğini görmenizi sağlar.

## Konaklama

Ahşap dağ evleri, bungalovlar ve küçük butik oteller yayla balayının en sevilen konaklama seçenekleridir. Isınma, sıcak su, ulaşım yolu ve kahvaltı gibi ayrıntıları önceden sorun. Bazı yayla yollarının kış aylarında kapanabileceğini unutmayın.

## Neler yapılır?

- Yayla yürüyüşleri ve şelale rotaları
- Dere kenarında yöresel kahvaltı
- Kaplıcalarda dinlenmek
- Çay bahçelerini ve köyleri gezmek
- Sabah sisin içinden yükselen dağları izlemek

## Ne zaman gidilmeli?

Haziran sonundan eylül başına kadar yaylalar en canlı dönemindedir. Bölgede yağmur her mevsim görülebilir; yağmurluk ve su geçirmez ayakkabı mutlaka alın.

## Kaç gün kalınmalı?

Bir hafta, iki üç farklı yaylayı acele etmeden görmek için idealdir.

## Ulaşım

Trabzon ve Rize-Artvin havalimanları bölgeye ulaşım için kullanılır. Yaylalara ulaşmak için araç kiralamak ya da yerel turlara katılmak gerekir; dağ yollarında dikkatli sürüş önemlidir.

## Yöresel lezzetler

Mıhlama, hamsi, karalahana çorbası ve yayla tereyağıyla hazırlanan kahvaltılar rotanın vazgeçilmezleridir. Yolculuk sırasında küçük köy lokantalarında mola vermek, bölgenin mutfağını tanımanın en keyifli yoludur.

## Kimlere uygun?

Doğa yürüyüşünü, serin havayı ve sade yaşamı seven çiftler için uygundur. Kamp ve doğa tatili ipuçları için [çiftler için kamp ve doğa tatili](/rehber/ciftler-icin-kamp-ve-doga-tatili) yazısına göz atabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Karadeniz yayla balayı için en iyi zaman nedir?", a: "Haziran sonundan eylül başına kadar yaylalar en canlı dönemindedir." },
      { q: "Yaylalara araçla gitmek zor mu?", a: "Dağ yolları virajlı ve dar olabilir. Dikkatli sürüş önemlidir; yerel turlar da bir seçenektir." },
      { q: "Karadeniz balayına ne giyilir?", a: "Katmanlı kıyafetler, yağmurluk ve su geçirmez yürüyüş ayakkabısı mutlaka alınmalıdır." },
    ],
    services: SERVIS,
    related: ["ciftler-icin-kamp-ve-doga-tatili", "yurt-ici-balayi-rotalari", "balayi-valizi-listesi"],
  },
  {
    slug: "abant-ve-bolu-balayi",
    title: "Abant ve Bolu Balayı Rehberi: Göller, Orman ve Şömine",
    metaTitle: "Abant ve Bolu Balayı Rehberi",
    description: "Abant, Yedigöller, Gölcük ve Mudurnu ile Bolu'da balayı yapmak isteyen çiftler için konaklama, doğa yürüyüşleri, mevsim farkları ve kısa balayı planı.",
    audience: "cift",
    topic: "balayi",
    keywords: ["abant balayı", "bolu balayı", "yedigöller", "mudurnu", "bolu dağ evi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Göl kenarı yürüyüşleri, ormanlar ve şömineli konaklamalarla Abant ve Bolu'da kısa ve sakin bir balayı.",
    body: `Bolu, Abant Gölü, Yedigöller ve yoğun ormanlarıyla doğanın içinde kısa ve sakin bir balayı isteyen çiftler için güzel bir seçenektir. Büyük şehirlere görece yakın olması, uzun yolculuk yapmadan dinlenmeyi mümkün kılar.

## Nerede kalınır?

- **Abant Gölü çevresi:** Göl manzaralı oteller ve yürüyüş yollarına yakınlık.
- **Bolu merkez ve çevresi:** Bungalovlar ve dağ evleri.
- **Mudurnu:** Tarihi konaklarda butik konaklama.

## Neler yapılır?

- Abant Gölü çevresinde yürüyüş, bisiklet ya da fayton turu
- Yedigöller'de göller arasında doğa yürüyüşü
- Gölcük Tabiat Parkı'nda piknik
- Mudurnu'nun tarihi çarşısını ve konaklarını gezmek
- Yöresel yemekleri tatmak

## Mevsim farkları

- **Sonbahar:** Yedigöller ve Abant'ın en renkli dönemi, fotoğraf için çok güzel.
- **Kış:** Karlı manzaralar ve şömine keyfi; yakındaki kayak merkezleri de değerlendirilebilir.
- **İlkbahar ve yaz:** Yürüyüş, piknik ve açık hava için ideal.

Kış aylarında bazı yolların karlı olabileceğini ve Yedigöller'e ulaşımın kısıtlanabileceğini unutmayın.

## Kaç gün kalınmalı?

İki üç gece, Abant ve çevresini görmek için yeterlidir. Kayak eklemek isteyenler süreyi uzatabilir. Kayak ve kış balayı için [Uludağ balayı](/rehber/uludag-balayi) yazısına da bakabilirsiniz.

## Ulaşım

Bolu, İstanbul ve Ankara arasındaki otoyola yakın olduğu için araçla kolayca ulaşılır. Bölge içinde gezmek için kendi aracınız en pratik seçenektir.

## Kimlere uygun?

Düğün sonrası yorgunluğu doğada atmak isteyen, kısa bir kaçamak planlayan ya da bütçesini kontrol etmek isteyen çiftler için uygundur. Kısa balayı fikirleri için [mini balayı](/rehber/mini-balayi) yazısına göz atabilirsiniz.

## Rezervasyon ipuçları

Hafta sonları ve sonbahar renklerinin en canlı olduğu haftalar Abant ve Yedigöller'in en kalabalık zamanlarıdır. Hafta içi gitmek ve konaklamayı önceden ayırmak hem fiyat hem de sakinlik açısından avantaj sağlar.

## Romantik ipuçları

Sonbaharda göl kenarında sabah yürüyüşü, kışın şömine başında sıcak bir içecek ve ormanda piknik, kısa bir kalışı unutulmaz kılar.

${NOT_ULASIM}`,
    faq: [
      { q: "Abant'a balayı için hangi mevsimde gidilmeli?", a: "Sonbahar renkleri ve kış manzaraları en romantik dönemlerdir; ilkbahar ve yaz ise yürüyüş için idealdir." },
      { q: "Yedigöller'e kışın gidilebilir mi?", a: "Kar nedeniyle ulaşım kısıtlanabilir. Gitmeden önce yol durumunu kontrol edin." },
      { q: "Bolu balayı kaç gün olmalı?", a: "İki üç gece çoğu çift için yeterlidir." },
    ],
    services: SERVIS,
    related: ["mini-balayi", "uludag-balayi", "kis-balayi-fikirleri"],
  },
  {
    slug: "uludag-balayi",
    title: "Uludağ Balayı Rehberi: Kayak, Kar ve Dağ Oteli Keyfi",
    metaTitle: "Uludağ Kış Balayı Rehberi",
    description: "Uludağ'da kış balayı planlayan çiftler için otel seçimi, kayak dersi, kayak yapmayanlar için aktiviteler, teleferik, Bursa şehir gezisi ve hazırlık önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["uludağ balayı", "kayak balayı", "uludağ otelleri", "kış balayı", "uludağ teleferik"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Karlı yamaçlar, kayak ve şömineli dağ otelleriyle Uludağ'da kış balayı planlama rehberi.",
    body: `Kışın evlenen çiftler için kar, kayak ve şömine başında akşamlar çok romantik bir balayı fikri olabilir. Uludağ, hem kayak pistleri hem de dağ otelleriyle Türkiye'nin bilinen kış balayı noktalarındandır ve Bursa şehir gezisiyle birleştirilebilir.

## Otel seçimi

Uludağ'daki oteller genellikle pistlere yakın konumdadır. Balayı için oda tipini, manzarayı, spa ve havuz imkanlarını, kayak ekipmanı kiralama ve kayak dersi hizmetlerini önceden sorun. Hafta sonları ve yarıyıl tatili dönemleri çok yoğun olabilir.

## Kayak bilmeyenler için

Daha önce hiç kayak yapmadıysanız eğitmen eşliğinde başlangıç dersleri almak hem güvenli hem keyiflidir. Snowboard denemek isteyenler için de dersler bulunur. Birlikte öğrenmek, balayında eğlenceli bir ortak deneyim olur.

## Kayak dışında neler yapılır?

- Spa ve havuzda dinlenmek
- Karda yürüyüş ve kızak keyfi
- Teleferikle dağ manzarasına çıkmak
- Şömine başında sıcak içecekler
- Bursa'da tarihi çarşıları, camileri ve yöresel lezzetleri keşfetmek

## Hazırlık

- Su geçirmez mont ve pantolon, termal içlik
- Eldiven, bere, atkı ve güneş gözlüğü
- Yüksek koruma faktörlü güneş kremi (kar güneşi yansıtır)
- Dudak koruyucu ve nemlendirici

Kış balayı listesi için [balayı valizi listesi](/rehber/balayi-valizi-listesi) yazısına bakabilirsiniz.

## Ne zaman gidilmeli?

Kayak sezonu genellikle kar durumuna bağlı olarak kışın başlar ve ilkbaharın başına kadar sürer. Sezonun başı ve sonu daha sakin olabilir; kar durumunu gitmeden önce kontrol edin.

## Kaç gün kalınmalı?

Üç dört gece, kayak dersleri ve dinlenme için yeterlidir. Bursa'da bir gün geçirmek isterseniz süreyi uzatabilirsiniz.

## Ulaşım

Uludağ'a Bursa üzerinden karayolu ya da teleferikle ulaşılır. Karlı havalarda zincir gerekebilir ve yol koşulları değişebilir.

## Kimlere uygun?

Kışı seven, kar ve dağ havasında aktif bir balayı isteyen çiftler için uygundur. Daha fazla kış fikri için [kış balayı fikirleri](/rehber/kis-balayi-fikirleri) yazısına göz atabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Kayak bilmeden Uludağ'da balayı yapılır mı?", a: "Evet. Başlangıç dersleri alınabilir; kayak yapmayanlar için spa, kızak ve teleferik gibi seçenekler de vardır." },
      { q: "Uludağ'a ne zaman gidilmeli?", a: "Kayak sezonu kar durumuna bağlıdır. Sezon başı ve sonu daha sakin olabilir; gitmeden kar durumunu kontrol edin." },
      { q: "Uludağ için ne giymeliyiz?", a: "Su geçirmez mont ve pantolon, termal içlik, eldiven, bere ve güneş gözlüğü almanız önerilir." },
    ],
    services: SERVIS,
    related: ["kis-balayi-fikirleri", "abant-ve-bolu-balayi", "balayi-valizi-listesi"],
  },
  {
    slug: "sirince-ve-efes-balayi",
    title: "Şirince ve Efes Balayı Rehberi: Tarih, Köy Havası ve Ege",
    metaTitle: "Şirince ve Efes Balayı Rehberi",
    description: "Şirince ve Efes'i balayı rotasına eklemek isteyen çiftler için taş evli konaklama, Efes antik kenti gezisi, Meryem Ana Evi, yakın plajlar ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["şirince balayı", "efes gezisi", "selçuk otelleri", "şirince taş ev otel", "efes ne zaman gezilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Taş evli Şirince köyü ve Efes antik kentiyle tarih ve Ege havasını birleştiren bir balayı rotası.",
    body: `Şirince'nin taş evleri ve dar sokakları, hemen yakınındaki Efes antik kentiyle birleşince tarih ve köy huzurunu bir arada sunan bir balayı rotası ortaya çıkar. Deniz tatilini kültürel bir gezi ile birleştirmek isteyen çiftler için çok uygundur.

## Nerede kalınır?

- **Şirince:** Taş evlerden dönüştürülmüş butik oteller ve pansiyonlar, sakin köy akşamları.
- **Selçuk:** Efes ve çevresindeki tarihi alanlara yakınlık.
- **Kuşadası ve çevresi:** Plaj ve otel seçeneklerinin bol olduğu sahil bölgesi.

Şirince'de kalıp gündüzleri Efes ve sahillere gitmek, hem huzurlu akşamlar hem de dolu dolu günler sağlar.

## Efes antik kenti

Efes, iyi korunmuş yapılarıyla Türkiye'nin en bilinen antik kentlerindendir. Celsus Kütüphanesi ve büyük tiyatro en çok ziyaret edilen noktalardır. Yaz aylarında sabah erken ya da akşamüstü saatlerinde gezmek sıcaktan korunmanızı sağlar. Rahat ayakkabı, şapka ve su almayı unutmayın.

## Neler yapılır?

- Efes antik kentini ve Efes Müzesi'ni gezmek
- Meryem Ana Evi'ni ziyaret etmek
- Şirince sokaklarında yürüyüş ve yöresel ürünler
- Selçuk'taki tarihi yapıları görmek
- Yakındaki plajlarda denize girmek

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, antik kent gezisi için en rahat dönemlerdir. Yaz aylarında sıcak nedeniyle gezileri sabah ya da akşamüstüne planlayın. Şirince hafta sonları kalabalık olabilir.

## Kaç gün kalınmalı?

İki üç gece Şirince ve Efes için yeterlidir. Alaçatı ve Çeşme ile birleştirerek bir haftalık Ege rotası oluşturabilirsiniz: [Alaçatı ve Çeşme balayı](/rehber/alacati-ve-cesme-balayi)

## Ulaşım

İzmir Adnan Menderes Havalimanı bölgeye en yakın havalimanıdır. Şirince ile Selçuk arasında araçla kısa sürede ulaşım sağlanır.

## Kimlere uygun?

Tarihi yerleri gezmeyi seven, sakin köy akşamlarını ve deniz keyfini birleştirmek isteyen çiftler için uygundur. Benzer rotalar için [yurt içi balayı rotaları](/rehber/yurt-ici-balayi-rotalari) yazısına bakabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Şirince'de mi Selçuk'ta mı kalmalı?", a: "Sakin köy atmosferi için Şirince, tarihi alanlara yakınlık için Selçuk tercih edilebilir." },
      { q: "Efes'i gezmek ne kadar sürer?", a: "Antik kenti acele etmeden gezmek birkaç saat sürer; müze ve diğer alanlarla birlikte bir günü ayırmak iyi olur." },
      { q: "Şirince ve Efes balayı için ne zaman gidilmeli?", a: "İlkbahar ve sonbahar en rahat dönemlerdir; yazın gezileri sabah ya da akşamüstüne planlayın." },
    ],
    services: SERVIS,
    related: ["alacati-ve-cesme-balayi", "yurt-ici-balayi-rotalari", "balayi-planlama-rehberi"],
  },
];
