import type { Guide } from "./types";

/** 144. dalga: yurt içi balayı rotaları 2 — İstanbul, Gökçeada, Akyaka, Göcek, Safranbolu, Mardin, Amasra, Pamukkale. */
const D = "2026-12-19";

const NOT_ULASIM = "> **Not:** Ulaşım seçenekleri, tesislerin açık olduğu dönemler, tur programları ve kurallar mevsime ve yıla göre değişebilir. Rezervasyon yapmadan önce güncel bilgiyi tesisten, tur firmasından ya da resmi kaynaklardan teyit edin.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZKIRKDORT: Guide[] = [
  {
    slug: "istanbul-balayi",
    title: "İstanbul Balayı Rehberi: Boğaz, Tarihi Yarımada ve Adalar",
    metaTitle: "İstanbul Balayı Rehberi: Nerede Kalınır, Ne Yapılır?",
    description: "İstanbul'da balayı planlayan çiftler için Boğaz manzaralı oteller, Tarihi Yarımada, Boğaz turu, Adalar, semt semt keşif, romantik akşamlar ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["istanbul balayı", "istanbul balayı otelleri", "boğaz manzaralı otel", "istanbul'da romantik yerler", "şehir balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Boğaz manzarası, tarihi dokusu ve lezzetleriyle İstanbul'da kısa ve romantik bir şehir balayı.",
    body: `İstanbul, yüzyıllık tarihi, Boğaz manzarası ve zengin mutfağıyla hem kısa bir kaçamak hem de birkaç günlük şehir balayı için güzel bir seçenektir. Düğünün hemen ardından uzun yolculuk istemeyen ya da şehir dışından gelen çiftler için ideal bir rotadır.

## Nerede kalınır?

- **Boğaz kıyısı:** Deniz kenarındaki oteller ve tarihi yalılardan dönüştürülmüş butik tesisler, sabah Boğaz manzarasıyla uyanma imkânı sunar.
- **Tarihi Yarımada:** Tarihi yapılara yürüme mesafesinde, butik ve konak otellerin yoğun olduğu bölge.
- **Beyoğlu ve çevresi:** Sanat galerileri, kafeler ve gece hayatına yakın konaklama.

## Neler yapılır?

- Tarihi Yarımada'da camileri, sarayları ve sarnıçları gezmek
- Boğaz turu ile iki yakayı denizden görmek
- Bir yalı kafede ya da sahil kenarında kahvaltı yapmak
- Adalar'a vapurla gidip bisiklet ya da yürüyüşle gezmek
- Gün batımını bir tepe ya da kule manzarasından izlemek
- Kapalı pazarlarda ve çarşılarda dolaşmak

## Semt semt keşif

Her semtin farklı bir karakteri vardır. Balat'ın renkli sokakları, Kuzguncuk'un sakin atmosferi, Moda'nın sahil yürüyüşü ve Bebek'in Boğaz kıyısı, farklı günlerde keşfedilebilir. Toplu taşımada vapuru tercih etmek, ulaşımı keyifli bir Boğaz gezisine dönüştürür.

## Romantik akşamlar

Boğaz manzaralı restoranlar, teraslı mekânlar ve akşam yapılan özel tekne turları romantik bir gece için iyi seçeneklerdir. Popüler restoranlar için hafta sonları önceden rezervasyon yapın.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, şehir yürüyüşleri için en keyifli dönemlerdir. İlkbaharda lale ve erguvan, sonbaharda ılık hava öne çıkar. Yaz aylarında şehir sıcak ve kalabalık olabilir.

## Kaç gün kalınmalı?

Üç ile beş gün, ana noktaları ve birkaç semti görmek için yeterlidir. Kısa bir mini balayı için de iki gece güzel bir seçenektir.

## Kimlere uygun?

Tarih, kültür ve lezzet odaklı bir şehir balayı isteyen, kısa yolculuk tercih eden çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "İstanbul'da balayı için nerede kalınmalı?", a: "Manzara için Boğaz kıyısı, tarihi yerlere yakınlık için Tarihi Yarımada, canlı atmosfer için Beyoğlu çevresi tercih edilebilir." },
      { q: "İstanbul balayı için kaç gün yeterli?", a: "Üç ile beş gün ana noktaları görmek için yeterlidir; kısa bir kaçamak için iki gece de olur." },
      { q: "İstanbul'da romantik bir akşam için ne önerilir?", a: "Boğaz manzaralı bir restoran ya da akşam yapılan özel bir tekne turu romantik bir gece sunar." },
    ],
    services: SERVIS,
    related: ["mini-balayi", "yurt-ici-balayi-rotalari", "sapanca-balayi", "dugun-gecesi-otel-odasi"],
  },
  {
    slug: "gokceada-balayi",
    title: "Gökçeada Balayı Rehberi: Rum Köyleri, Koylar ve Sakinlik",
    metaTitle: "Gökçeada Balayı Rehberi: Nerede Kalınır, Ne Yapılır?",
    description: "Gökçeada'da balayı için tarihi Rum köyleri, taş evlerde konaklama, sakin koylar, rüzgâr sporları, yerel lezzetler, feribot ulaşımı ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["gökçeada balayı", "gökçeada otelleri", "gökçeada koyları", "rum köyleri", "kuzey ege balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Türkiye'nin en büyük adasında taş köyler ve sakin koylarla huzurlu bir balayı.",
    body: `Gökçeada, Türkiye'nin en büyük adası olmasına rağmen sakin ve doğal atmosferini koruyan bir yerdir. Tarihi Rum köyleri, el değmemiş koyları ve yavaş akan hayatıyla kalabalıktan uzak bir balayı isteyen çiftler için ideal bir rotadır.

## Nerede kalınır?

- **Tarihi köyler:** Zeytinli ve Tepeköy gibi taş evli köylerde butik pansiyonlar, manzara ve huzur sunar.
- **Kaleköy ve çevresi:** Denize yakın, liman manzaralı küçük oteller.
- **Koy kenarı tesisler:** Plaj odaklı, sakin konaklama seçenekleri.

## Neler yapılır?

- Taş köylerin dar sokaklarında yürüyüş yapmak
- Adanın farklı koylarında yüzmek
- Gün batımını tepe köylerinden izlemek
- Rüzgâr sörfü ve uçurtma sörfü denemek
- Yerel zeytinyağı, peynir ve keçi sütü ürünlerini tatmak
- Tuz gölü çevresinde doğa yürüyüşü yapmak

## Koylar

Adanın kıyıları uzun kumlu plajlardan küçük kayalık koylara kadar çeşitlilik gösterir. Bazı koylar rüzgârlı olabilir ve rüzgâr sporları için tercih edilir; daha korunaklı koyları yerel halka sorarak bulabilirsiniz.

## Yerel lezzetler

Gökçeada, organik tarım ve yerel ürünleriyle bilinir. Köy kahvelerinde dibek kahvesi, yerel fırınlarda taze ekmek ve ev yapımı reçeller adanın tadını yansıtır.

## Ne zaman gidilmeli?

Haziran ve eylül, deniz ve sakinlik dengesi için en uygun aylardır. Temmuz ve ağustosta ada daha kalabalık olur. İlkbahar ve sonbahar doğa yürüyüşleri için idealdir, ancak bazı tesisler sezon dışında kapalı olabilir.

## Kaç gün kalınmalı?

Dört ile altı gece, adayı tanımak ve dinlenmek için uygun bir süredir.

## Ulaşım

Adaya Çanakkale'deki Kabatepe ya da Çanakkale merkezden kalkan feribotlarla ulaşılır. Yaz aylarında araçlı feribot için önceden yer ayırtmak gerekebilir. Ada içinde gezmek için araç kiralamak pratik olur.

## Kimlere uygun?

Doğa, sakinlik ve yerel yaşamı seven, gece hayatı yerine uzun yürüyüşleri ve köy kahvaltılarını tercih eden çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Gökçeada'ya nasıl gidilir?", a: "Çanakkale'den kalkan feribotlarla ulaşılır. Yaz aylarında araçlı feribot için önceden yer ayırtmak gerekebilir." },
      { q: "Gökçeada balayı için ne zaman gidilmeli?", a: "Haziran ve eylül deniz ve sakinlik için en uygun aylardır. Yaz ortası daha kalabalık olur." },
      { q: "Gökçeada'da nerede kalınmalı?", a: "Huzur için taş köylerdeki pansiyonlar, denize yakınlık için Kaleköy ve koy kenarı tesisler tercih edilebilir." },
    ],
    services: SERVIS,
    related: ["bozcaada-balayi", "assos-balayi", "yurt-ici-balayi-rotalari", "ayvalik-ve-cunda-balayi"],
  },
  {
    slug: "akyaka-balayi",
    title: "Akyaka Balayı Rehberi: Azmak, Sakin Şehir ve Gökova",
    metaTitle: "Akyaka Balayı Rehberi: Azmak, Gökova, Nerede Kalınır?",
    description: "Akyaka'da balayı için Azmak nehrinde tekne turu, Gökova Körfezi, ahşap mimarili butik oteller, rüzgâr sörfü, çevre koylar, ulaşım ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["akyaka balayı", "akyaka otelleri", "azmak", "gökova", "sakin şehir balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Berrak Azmak nehri ve Gökova Körfezi kıyısında sakin ve doğal bir balayı.",
    body: `Akyaka, Gökova Körfezi'nin kıyısında, çam ormanları ve berrak suyuyla bilinen küçük bir sahil kasabasıdır. Kendine özgü ahşap mimarisi ve sakin atmosferiyle, kalabalık tatil merkezleri yerine huzurlu bir balayı arayan çiftler için idealdir.

## Nerede kalınır?

- **Kasaba merkezi:** Ahşap mimarili butik oteller ve pansiyonlar, sahile ve restoranlara yürüme mesafesinde.
- **Azmak kenarı:** Nehir manzaralı, sakin konaklama seçenekleri.
- **Çevre köyler:** Doğa içinde, daha izole bungalov ve taş evler.

## Azmak

Akyaka'nın simgesi olan Azmak, çok berrak ve soğuk suyuyla bilinen kısa bir nehirdir. Küçük teknelerle yapılan Azmak turu, suyun içindeki bitkileri ve balıkları görmenizi sağlar. Nehir kenarındaki restoranlarda yemek yemek de keyifli bir deneyimdir.

## Gökova Körfezi

Körfezin sakin koyları tekne turlarıyla keşfedilebilir. Çevredeki koylar, kalabalık plajlardan uzak bir yüzme deneyimi sunar.

## Rüzgâr sporları

Akyaka, öğleden sonra esen düzenli rüzgârı sayesinde uçurtma sörfü ve rüzgâr sörfü için tercih edilen bir yerdir. Başlangıç seviyesinde dersler alarak birlikte yeni bir spor denemek, balayına macera katar.

## Neler yapılır?

- Azmak'ta tekne turu
- Gökova koylarında yüzmek
- Rüzgâr sörfü ya da uçurtma sörfü dersi almak
- Çam ormanlarında yürüyüş yapmak
- Gün batımında sahil boyunca yürümek
- Yakındaki Muğla'nın tarihi evlerini gezmek

## Ne zaman gidilmeli?

Haziran ve eylül, deniz ve sakinlik için en uygun aylardır. Temmuz ve ağustos sıcak ve kalabalık olabilir. Azmak'ın suyu yıl boyunca soğuktur.

## Kaç gün kalınmalı?

Üç ile beş gece, Akyaka'yı ve çevresini tanımak için yeterlidir. Marmaris ya da Datça ile birleştirerek uzun bir rota oluşturabilirsiniz.

## Ulaşım

En yakın havalimanları Dalaman ve Bodrum'dur. Havalimanından Akyaka'ya araç kiralayarak ya da transfer hizmetiyle ulaşılabilir.

## Kimlere uygun?

Doğayı, sakinliği ve küçük kasaba atmosferini seven, kalabalık tatil köyleri yerine butik bir deneyim isteyen çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Akyaka'ya nasıl gidilir?", a: "En yakın havalimanları Dalaman ve Bodrum'dur. Havalimanından araç kiralayarak ya da transferle ulaşılabilir." },
      { q: "Azmak'ta yüzülür mü?", a: "Azmak'ın suyu çok soğuktur ve bazı bölümlerde yüzme kısıtlı olabilir. Tekne turu ile keşfetmek en yaygın yöntemdir." },
      { q: "Akyaka balayı için kaç gün yeterli?", a: "Üç ile beş gece, kasabayı ve çevre koyları tanımak için yeterlidir." },
    ],
    services: SERVIS,
    related: ["marmaris-balayi", "datca-balayi", "bodrum-balayi", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "gocek-balayi",
    title: "Göcek Balayı Rehberi: Koylar, Tekne Turları ve Adalar",
    metaTitle: "Göcek Balayı Rehberi: Tekne, Koylar ve Konaklama",
    description: "Göcek'te balayı için 12 Adalar tekne turu, özel tekne ve gulet kiralama, sakin koylar, marina çevresi, butik oteller, ulaşım ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["göcek balayı", "göcek tekne turu", "göcek koyları", "gulet kiralama balayı", "göcek otelleri"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Çam ormanlarıyla çevrili koylar ve tekne turlarıyla Göcek'te denizle iç içe bir balayı.",
    body: `Göcek, çam ormanlarıyla kaplı adaları ve sakin koylarıyla Türkiye'nin en önemli tekne turu merkezlerinden biridir. Denizle iç içe, özel ve sakin bir balayı isteyen çiftler için güzel bir seçenektir.

## Nerede kalınır?

- **Göcek merkezi ve marina:** Marina çevresindeki butik oteller, restoranlara ve tekne turlarına yakın konum.
- **Koy kenarı tesisler:** Denize sıfır, daha izole ve sakin oteller.
- **Tekne üzerinde:** Gulet ya da özel tekne kiralayarak geceleri koylarda geçirmek.

## Tekne turları

Göcek'in asıl güzelliği denizden keşfedilir. Günlük tekne turları ile adalar ve koylar arasında dolaşabilir, berrak sularda yüzebilirsiniz. Kalabalık tur tekneleri yerine küçük gruplu ya da özel tekne turları daha romantik bir deneyim sunar.

## Gulet ve özel tekne kiralama

Birkaç günlük gulet kiralama, balayını tamamen denizde geçirme imkânı sunar. Kaptan ve mürettebatla birlikte kiralanan teknelerde yemekler de genellikle teknede hazırlanır. Rotayı, yemek düzenini ve dahil olan hizmetleri sözleşmede netleştirin.

## Koylar

Bölgedeki koyların birçoğuna yalnızca denizden ulaşılabilir. Bazı koylarda iskeleli restoranlar bulunur ve tekneyle gelen misafirlere hizmet verir. Akşam bir koyda demirleyip gün batımını izlemek, balayının en güzel anlarından biri olabilir.

## Neler yapılır?

- Tekne turu ile adaları ve koyları gezmek
- Şnorkel ve yüzme
- Kano ya da kürek sörfü yapmak
- Marina çevresinde akşam yürüyüşü
- Yakındaki Fethiye ve Dalyan'a günübirlik geziler

## Ne zaman gidilmeli?

Mayıs sonundan ekim başına kadar tekne turları için uygun bir dönemdir. Haziran ve eylül, hem sıcaklık hem de kalabalık açısından dengeli aylardır.

## Kaç gün kalınmalı?

Dört ile yedi gün, karada konaklama ve birkaç tekne gününü birleştirmek için uygundur. Gulet turları genellikle birkaç gün ile bir hafta arasında planlanır.

## Ulaşım

Dalaman Havalimanı'na yakınlığı sayesinde Göcek'e kısa sürede ulaşılır.

## Kimlere uygun?

Denizi, tekneyi ve sakin koyları seven, özel ve doğa içinde bir balayı isteyen çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Göcek'te tekne kiralamak mantıklı mı?", a: "Balayını denizde geçirmek isteyen çiftler için çok keyifli bir seçenektir. Rotayı ve dahil olan hizmetleri sözleşmede netleştirin." },
      { q: "Göcek'e ne zaman gidilmeli?", a: "Mayıs sonundan ekim başına kadar uygundur. Haziran ve eylül en dengeli aylardır." },
      { q: "Göcek'e nasıl ulaşılır?", a: "Dalaman Havalimanı'na yakın olduğu için uçakla gelip kısa bir transferle ulaşmak en pratik yoldur." },
    ],
    services: SERVIS,
    related: ["fethiye-balayi", "marmaris-balayi", "kas-ve-kalkan-balayi", "tekne-dugunu-rehberi"],
  },
  {
    slug: "safranbolu-balayi",
    title: "Safranbolu Balayı Rehberi: Konak Oteller ve Tarihi Çarşı",
    metaTitle: "Safranbolu Balayı Rehberi: Konak Otel ve Gezi Planı",
    description: "Safranbolu'da balayı için tarihi konak otellerde konaklama, Çarşı bölgesi, kanyon ve cam seyir terası, yöresel lezzetler, Amasra ile birleştirme ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["safranbolu balayı", "safranbolu konak otel", "safranbolu gezilecek yerler", "tarihi konak balayı", "karabük gezi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tarihi konaklarda konaklayarak geçmişe yolculuk yapacağınız nostaljik bir balayı.",
    body: `Safranbolu, korunmuş Osmanlı dönemi evleri ve tarihi çarşısıyla zamanın yavaşladığı bir şehirdir. Konak otellerde konaklamak, taş sokaklarda yürümek ve yöresel lezzetleri tatmak isteyen çiftler için nostaljik ve romantik bir balayı rotasıdır.

## Konak otellerde konaklama

Safranbolu'nun en özel deneyimi, restore edilmiş tarihi konaklarda konaklamaktır. Ahşap tavanlar, sedirler ve avlulu bahçeler geçmişin atmosferini yaşatır. Odaların büyüklüğü ve konforu konaktan konağa değiştiği için rezervasyon öncesinde oda fotoğraflarını ve olanakları inceleyin.

## Çarşı bölgesi

Tarihi çarşı, el sanatları dükkânları, demirciler ve bakırcılar, kahvehaneler ve lokum satan dükkânlarla doludur. Akşam saatlerinde sokakların sessizliği romantik bir yürüyüş için idealdir.

## Kanyon ve seyir terası

Şehrin yakınındaki kanyon, doğa yürüyüşü için güzel bir rotadır. Kanyon üzerindeki cam seyir terası etkileyici bir manzara sunar. Rahat ayakkabı ve su almayı unutmayın.

## Hıdırlık tepesi

Şehri yukarıdan gören tepe, gün batımında Safranbolu'nun kırmızı kiremitli çatılarını izlemek için en güzel noktalardan biridir.

## Yöresel lezzetler

Safranbolu lokumu, yöresel hamur işleri ve safranlı tatlılar şehrin öne çıkan lezzetleridir. Konakların bahçelerinde sunulan serpme kahvaltılar da güne güzel bir başlangıç sağlar.

## Neler yapılır?

- Tarihi çarşıda alışveriş ve kahve molası
- Konak müzelerini gezmek
- Kanyon yürüyüşü ve seyir terası
- Hıdırlık tepesinde gün batımı
- Yakındaki Yörük köyünü ziyaret etmek

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, yürüyüş ve gezi için en uygun dönemlerdir. Kış aylarında karla kaplı konaklar ayrı bir güzellik sunar, ancak soğuk olabilir.

## Kaç gün kalınmalı?

İki ile üç gece, şehri tanımak için yeterlidir. Batı Karadeniz kıyısındaki Amasra ile birleştirerek daha uzun bir rota oluşturabilirsiniz.

## Kimlere uygun?

Tarihi atmosferi, nostaljiyi ve sakin şehir gezilerini seven, deniz yerine kültür odaklı bir balayı isteyen çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Safranbolu balayı için kaç gün yeterli?", a: "İki ile üç gece şehri tanımak için yeterlidir. Amasra ile birleştirerek rota uzatılabilir." },
      { q: "Safranbolu'da nerede kalınmalı?", a: "Restore edilmiş tarihi konak oteller, Safranbolu'nun en özel konaklama deneyimini sunar." },
      { q: "Safranbolu'ya hangi mevsimde gidilmeli?", a: "İlkbahar ve sonbahar en uygun dönemlerdir. Kışın karlı manzaralar güzel ama hava soğuk olabilir." },
    ],
    services: SERVIS,
    related: ["amasra-balayi", "abant-ve-bolu-balayi", "yurt-ici-balayi-rotalari", "mini-balayi"],
  },
  {
    slug: "mardin-balayi",
    title: "Mardin Balayı Rehberi: Taş Konaklar ve Mezopotamya Manzarası",
    metaTitle: "Mardin Balayı Rehberi: Taş Otel, Midyat ve Gezi Planı",
    description: "Mardin'de balayı için taş konak otellerde konaklama, Mezopotamya ovası manzarası, tarihi sokaklar, Midyat, Dara antik kenti, yöresel mutfak ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["mardin balayı", "mardin taş otel", "mardin gezilecek yerler", "midyat", "mezopotamya manzarası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Taş konakları ve ova manzarasıyla Mardin'de tarih ve kültür dolu bir balayı.",
    body: `Mardin, bal rengi taş evleri, Mezopotamya ovasına bakan manzarası ve farklı kültürlerin izlerini taşıyan sokaklarıyla Türkiye'nin en etkileyici şehirlerinden biridir. Deniz yerine tarih, mimari ve lezzet odaklı bir balayı arayan çiftler için özel bir rotadır.

## Nerede kalınır?

Eski şehirdeki taş konak oteller, Mardin balayının en özel parçasıdır. Teraslı odalardan ovaya bakan manzara, özellikle gün batımı ve gece ışıklarıyla büyüleyicidir. Oda seçerken manzara ve teras olup olmadığını sorun.

## Tarihi sokaklar

Dar taş sokaklar, kemerli geçitler, çarşılar, medreseler ve tarihi kiliseler Mardin'in dokusunu oluşturur. Şehir yokuşlu olduğu için rahat ayakkabı giymek gerekir. Akşam saatlerinde sokaklarda yürümek ve teraslı bir kafede oturmak keyifli bir deneyimdir.

## Midyat

Mardin'e yakın olan Midyat, taş işçiliği, tarihi konakları ve telkari gümüş işçiliğiyle bilinir. Günübirlik bir geziyle ziyaret edilebilir.

## Dara antik kenti

Şehrin yakınındaki Dara antik kenti, kaya mezarları ve yeraltı sarnıçlarıyla tarih meraklıları için ilgi çekici bir duraktır.

## Yöresel mutfak

Mardin mutfağı, zengin baharatlar ve yöresel yemekleriyle bilinir. Kaburga dolması, içli köfte ve yöresel tatlılar mutlaka denenmelidir. Bölgenin tarihi kahve kültürü de keşfedilmeye değer.

## Neler yapılır?

- Taş konak otelin terasında gün batımını izlemek
- Tarihi çarşı ve sokaklarda yürüyüş
- Müzeleri ve tarihi yapıları gezmek
- Midyat ve Dara'ya günübirlik gezi
- Yöresel yemek ve kahve deneyimi
- Telkari gümüş işi bir hatıra almak

## Ne zaman gidilmeli?

İlkbahar ve sonbahar en uygun dönemlerdir. Yaz aylarında bölge çok sıcak olabilir; bu dönemde gezileri sabah erken ve akşam saatlerine planlayın.

## Kaç gün kalınmalı?

Üç ile dört gece, Mardin ve çevresini tanımak için uygundur.

## Ulaşım

Mardin Havalimanı'na uçakla ulaşıp eski şehre transfer ile geçilebilir. Çevre gezileri için araç kiralamak ya da tur almak pratik olur.

## Kimlere uygun?

Tarih, mimari ve yöresel lezzetleri seven, farklı ve kültürel bir balayı arayan çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Mardin'de balayı için nerede kalınmalı?", a: "Eski şehirdeki teraslı taş konak oteller, ova manzarası ve tarihi atmosferiyle en özel seçenektir." },
      { q: "Mardin'e ne zaman gidilmeli?", a: "İlkbahar ve sonbahar en uygun dönemlerdir. Yazın bölge çok sıcak olabilir." },
      { q: "Mardin balayı için kaç gün yeterli?", a: "Üç ile dört gece, Mardin ve Midyat gibi çevre noktaları görmek için yeterlidir." },
    ],
    services: SERVIS,
    related: ["kapadokya-balayi", "safranbolu-balayi", "yurt-ici-balayi-rotalari", "balayi-fotograf-fikirleri"],
  },
  {
    slug: "amasra-balayi",
    title: "Amasra Balayı Rehberi: Batı Karadeniz'de Sakin Bir Kaçamak",
    metaTitle: "Amasra Balayı Rehberi: Nerede Kalınır, Ne Yapılır?",
    description: "Amasra'da balayı için kale ve iki liman, sahil yürüyüşleri, balık restoranları, Batı Karadeniz kıyı yolu, Safranbolu ile birleştirme, konaklama ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["amasra balayı", "amasra otelleri", "batı karadeniz balayı", "amasra gezilecek yerler", "karadeniz sahil balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tarihi kalesi ve iki limanıyla Amasra'da Batı Karadeniz'in sakin güzelliği.",
    body: `Amasra, Batı Karadeniz kıyısında, tarihi kalesi ve iki küçük limanıyla dikkat çeken sevimli bir sahil kasabasıdır. Ege ve Akdeniz'in kalabalığından uzak, yeşil ve maviyi bir arada sunan sakin bir balayı arayan çiftler için güzel bir seçenektir.

## Kale ve limanlar

Amasra'nın tarihi kalesi, kasabanın simgesidir. Kale surlarından denize bakan manzara ve iki limanı birbirine bağlayan sokaklar, yürüyüş için idealdir. Küçük ada ve kemer köprü de kasabanın en çok fotoğraflanan noktalarıdır.

## Nerede kalınır?

- **Kale içi ve çevresi:** Tarihi dokuyla iç içe pansiyonlar ve butik oteller.
- **Liman kenarı:** Deniz manzaralı, restoranlara yakın konaklama.
- **Çevre koylar:** Daha sakin ve doğa içinde tesisler.

## Balık restoranları

Amasra, Karadeniz'in taze balıklarıyla bilinir. Liman kenarındaki restoranlarda deniz manzarası eşliğinde akşam yemeği, balayının keyifli anlarından biri olur. Amasra salatası da bölgenin yöresel lezzetleri arasındadır.

## Batı Karadeniz kıyı yolu

Amasra'dan doğuya doğru uzanan kıyı yolu, yeşil ormanlar ve denizin buluştuğu manzaralarıyla bilinir. Küçük balıkçı köylerinde mola vererek yapılan bir araba yolculuğu romantik bir gün sunar. Yol virajlı olduğu için acele etmeden sürmek gerekir.

## Neler yapılır?

- Kale surlarında gün batımını izlemek
- Limanlarda tekne turu
- Ahşap el sanatları dükkânlarını gezmek
- Kıyı yolu boyunca araba gezisi
- Çevre koylarda yüzmek

## Safranbolu ile birleştirme

Amasra, Safranbolu'ya yakın olduğu için iki rota kolayca birleştirilebilir. Birkaç gün tarihi konaklarda, birkaç gün deniz kenarında geçirmek dengeli bir balayı programı oluşturur.

## Ne zaman gidilmeli?

Haziran ile eylül arası, deniz ve sahil keyfi için en uygun dönemdir. Karadeniz'de hava değişken olabilir; yaz aylarında bile ince bir hırka bulundurun.

## Kaç gün kalınmalı?

İki ile üç gece Amasra için yeterlidir. Safranbolu ile birlikte dört beş günlük bir rota oluşturulabilir.

## Kimlere uygun?

Sakin sahil kasabalarını, deniz manzarasını ve taze balığı seven, kalabalıktan uzak bir balayı isteyen çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Amasra balayı için ne zaman gidilmeli?", a: "Haziran ile eylül arası deniz ve sahil için en uygun dönemdir. Karadeniz'de hava değişken olabilir." },
      { q: "Amasra ile hangi rota birleştirilebilir?", a: "Yakındaki Safranbolu ile birleştirerek tarihi konaklar ve deniz kenarını bir arada yaşayabilirsiniz." },
      { q: "Amasra balayı için kaç gün yeterli?", a: "İki ile üç gece Amasra için yeterlidir; Safranbolu eklenirse dört beş günlük bir rota olur." },
    ],
    services: SERVIS,
    related: ["safranbolu-balayi", "karadeniz-yayla-balayi", "abant-ve-bolu-balayi", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "pamukkale-balayi",
    title: "Pamukkale Balayı Rehberi: Travertenler, Hierapolis ve Termal",
    metaTitle: "Pamukkale Balayı Rehberi: Termal Otel ve Gezi Planı",
    description: "Pamukkale'de balayı için beyaz travertenler, Hierapolis antik kenti, antik havuz, termal otellerde dinlenme, sıcak hava balonu, çevre gezileri ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["pamukkale balayı", "pamukkale termal otel", "hierapolis", "pamukkale gezilecek yerler", "termal balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Beyaz travertenler, antik kent ve termal otellerle Pamukkale'de dinlendirici bir balayı.",
    body: `Pamukkale, bembeyaz traverten terasları ve hemen yanındaki antik kentiyle dünyada eşi az görülen bir doğa ve tarih harikasıdır. Termal otelleriyle dinlenmeyi de bir arada sunan Pamukkale, özellikle sonbahar ve kış aylarında farklı bir balayı arayan çiftler için güzel bir seçenektir.

## Travertenler

Kalsiyum içeren termal suların yüzyıllar içinde oluşturduğu beyaz teraslar, Pamukkale'nin simgesidir. Travertenlerin korunması için üzerlerinde yalnızca belirlenen alanlarda ve çıplak ayakla yürünmesine izin verilir. Gün batımında travertenlerin rengi değişir ve çok etkileyici bir manzara oluşur.

## Hierapolis antik kenti

Travertenlerin hemen üzerinde yer alan Hierapolis, tiyatrosu, nekropolü ve tarihi caddeleriyle geniş bir antik kenttir. Gezmek için birkaç saat ayırmak gerekir; sıcak aylarda sabah erken saatleri tercih edin.

## Antik havuz

Antik kent içindeki termal havuzda, suyun içindeki antik sütun parçaları arasında yüzmek benzersiz bir deneyimdir. Kalabalık saatlerden kaçınmak için sabah erken gitmek daha keyifli olur.

## Termal otellerde dinlenme

Pamukkale ve Karahayıt çevresindeki termal oteller, kaplıca havuzları ve spa hizmetleriyle düğün yorgunluğunu atmak için idealdir. Termal sulardan yararlanırken süre ve sağlık konusundaki tesis önerilerine uyun.

## Sıcak hava balonu

Pamukkale'de de sıcak hava balonu turları düzenlenir. Sabah erken saatlerde travertenleri ve ovayı yukarıdan görmek romantik bir deneyim sunar. Uçuşlar hava koşullarına bağlıdır.

## Çevre gezileri

Yakındaki Laodikeia antik kenti, Kaklık mağarası ve Denizli'nin yöresel lezzetleri rotaya eklenebilir. Pamukkale, Şirince ve Efes gibi Ege rotalarıyla da birleştirilebilir.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar gezi için en uygun dönemlerdir. Yaz aylarında travertenler çok sıcak ve parlak olabilir; güneş gözlüğü ve şapka gerekir. Kış aylarında termal oteller ayrı bir keyif sunar.

## Kaç gün kalınmalı?

İki ile üç gece, travertenleri, antik kenti gezmek ve termal otelde dinlenmek için yeterlidir.

## Kimlere uygun?

Doğa harikalarını, antik kentleri ve termal dinlenmeyi bir arada isteyen çiftlere uygundur.

${NOT_ULASIM}`,
    faq: [
      { q: "Pamukkale'de travertenlerin üzerinde yürünür mü?", a: "Koruma amacıyla yalnızca belirlenen alanlarda ve çıplak ayakla yürünmesine izin verilir." },
      { q: "Pamukkale balayı için kaç gün yeterli?", a: "İki ile üç gece travertenleri, Hierapolis'i görmek ve termal otelde dinlenmek için yeterlidir." },
      { q: "Pamukkale hangi rotalarla birleştirilebilir?", a: "Şirince, Efes ve diğer Ege rotalarıyla kolayca birleştirilebilir." },
    ],
    services: SERVIS,
    related: ["sirince-ve-efes-balayi", "kapadokya-balayi", "kis-balayi-fikirleri", "yurt-ici-balayi-rotalari"],
  },
];
