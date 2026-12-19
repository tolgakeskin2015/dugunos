import type { Guide } from "./types";

/** 132. dalga: yurt dışı balayı rotaları 3 — Gürcistan, Balkanlar, Amsterdam, İsviçre, Meksika, Fas, Vietnam, Kuzey Kıbrıs. */
const D = "2026-12-19";

const NOT_YD = "> **Önemli:** Vize, pasaport ya da kimlikle giriş koşulları, geçerlilik süreleri ve sağlık gereklilikleri ülkeye ve döneme göre değişir. Plan yapmadan önce ilgili ülkenin resmi kaynaklarından ve Dışişleri Bakanlığı'ndan güncel bilgiyi kontrol edin; seyahat sağlık sigortası yaptırmayı unutmayın.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZOTUZIKI: Guide[] = [
  {
    slug: "gurcistan-balayi",
    title: "Gürcistan Balayı Rehberi: Tiflis, Kafkas Dağları ve Batum",
    metaTitle: "Gürcistan Balayı Rehberi: Tiflis, Kazbegi, Batum",
    description: "Gürcistan'da balayı için Tiflis'in eski şehri, Kazbegi ve Kafkas dağları, bağ bölgeleri, Batum sahili, ulaşım, mevsimler ve kısa uçuşlu balayı planı.",
    audience: "cift",
    topic: "balayi",
    keywords: ["gürcistan balayı", "tiflis balayı", "batum balayı", "kazbegi", "gürcistan gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Yakın mesafede dağ, şehir ve sahili bir arada sunan Gürcistan'da uygun planlı bir balayı rotası.",
    body: `Gürcistan, kısa uçuş mesafesi, renkli başkenti Tiflis, Kafkas dağlarının etkileyici manzaraları ve misafirperver mutfağıyla yakın ama farklı bir balayı arayan çiftler için güzel bir seçenektir.

## Tiflis

Eski şehrin balkonlu evleri, kükürtlü hamamları, nehir kenarı ve teleferikle çıkılan kale manzarası Tiflis'in öne çıkan yanlarıdır. Akşamları eski şehrin sokaklarında yürüyüş ve yöresel restoranlar balayına keyifli bir başlangıç sağlar.

## Kazbegi ve Kafkas dağları

Tiflis'ten kuzeye uzanan tarihi askeri yol, dağ manzaraları ve küçük köylerden geçer. Kazbegi'de dağların eteğindeki kilise ve çevresindeki yürüyüş rotaları, rotanın en etkileyici durağıdır. Kış aylarında yollar karlı olabileceği için hava durumunu kontrol edin.

## Bağ bölgeleri

Kakheti bölgesi, üzüm bağları ve geleneksel köyleriyle bilinir. Sakin bir gün geçirmek, yerel mutfağı tatmak ve manzaralı tepelerde dolaşmak için uygundur.

## Batum

Karadeniz kıyısındaki Batum, sahil yürüyüş yolu, modern binaları ve canlı atmosferiyle rotanın deniz ayağını oluşturabilir. Türkiye'ye karayoluyla da yakın olduğu için ayrı bir kısa kaçamak olarak da planlanabilir.

## Neler yapılır?

- Tiflis'te eski şehir turu ve hamam deneyimi
- Kazbegi'de dağ yürüyüşü
- Bağ bölgesinde köy gezisi
- Yöresel hamur işleri ve yemekleri tatmak
- Batum'da sahil yürüyüşü

## Ne zaman gidilmeli?

Geç ilkbahar, yaz ve erken sonbahar, dağ yolları ve yürüyüşler için en uygun dönemdir. Sonbahar bağ bozumu dönemi ayrı bir atmosfer yaratır.

## Kaç gün?

Bir hafta, Tiflis, Kazbegi ve bağ bölgesini görmek için yeterlidir; Batum eklemek isteyenler birkaç gün daha ayırabilir.

## Kimlere uygun?

Kısa uçuşla farklı bir kültür, dağ manzarası ve iyi yemek isteyen çiftler için uygundur. Bütçe planlaması için [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Gürcistan balayı kaç gün olmalı?", a: "Tiflis, Kazbegi ve bağ bölgesi için bir hafta yeterlidir; Batum eklemek isteyenler süreyi uzatabilir." },
      { q: "Gürcistan'a ne zaman gidilmeli?", a: "Geç ilkbahar, yaz ve erken sonbahar dağ yolları ve yürüyüşler için en uygun dönemdir." },
      { q: "Kazbegi'ye kışın gidilebilir mi?", a: "Yollar karlı olabilir ve kapanabilir; gitmeden önce yol ve hava durumunu kontrol edin." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "balayi-butcesi-planlama", "balkanlar-balayi"],
  },
  {
    slug: "balkanlar-balayi",
    title: "Balkanlar Balayı Rehberi: Kotor, Mostar, Saraybosna ve Ohri",
    metaTitle: "Balkanlar Balayı Rotası: Karadağ, Bosna, Makedonya",
    description: "Balkanlarda balayı için Karadağ'ın Kotor körfezi, Bosna-Hersek'te Mostar ve Saraybosna, Kuzey Makedonya'da Ohri ve Hırvatistan kıyısı rotası, ulaşım ve mevsimler.",
    audience: "cift",
    topic: "balayi",
    keywords: ["balkan turu balayı", "kotor balayı", "mostar", "saraybosna gezisi", "ohri gölü"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Körfezler, tarihi köprüler ve göl kıyısı kasabalarıyla Balkanlarda araçla yapılabilecek bir balayı rotası.",
    body: `Balkanlar, kısa mesafelerde birbirinden farklı manzaralar sunan, tarihi köprüleri, taş kasabaları, göl ve deniz kıyılarıyla yolculuğun kendisini keyfe dönüştüren bir balayı rotasıdır. Ortak tarihin izlerini taşıyan şehirler, birçok çifte tanıdık ve sıcak gelir.

## Öne çıkan duraklar

- **Kotor ve Budva (Karadağ):** Fiyort benzeri körfez, surlarla çevrili eski şehir ve sahil kasabaları.
- **Mostar (Bosna-Hersek):** Neretva nehri üzerindeki tarihi köprü ve taş sokaklar.
- **Saraybosna:** Çarşı, tarihi yapılar ve farklı kültürlerin izleri.
- **Ohri (Kuzey Makedonya):** Göl kıyısında tarihi kasaba, kiliseler ve gün batımı.
- **Dubrovnik (Hırvatistan):** Surlarla çevrili tarihi şehir ve Adriyatik manzarası.

## Rota önerisi

On günlük bir planda Saraybosna'dan başlayıp Mostar, Kotor ve Budva üzerinden ilerlemek, hem şehir hem deniz keyfi sunar. Ohri ise ayrı bir uçuşla ya da daha uzun bir rotayla eklenebilir.

## Ulaşım

Bu rota için araç kiralamak en esnek seçenektir. Sınır geçişlerinde kiralık aracın yurt dışına çıkış iznini ve sigortasını önceden kontrol edin. Dağ yolları manzaralı ama virajlıdır; sürüş sürelerini cömert planlayın.

## Neler yapılır?

- Kotor surlarına tırmanıp körfez manzarasını izlemek
- Mostar köprüsünde gün batımı
- Saraybosna çarşısında kahve ve yöresel lezzetler
- Ohri gölünde tekne turu
- Adriyatik kıyısında yüzmek

## Ne zaman gidilmeli?

Geç ilkbahar ve erken sonbahar, hem şehir gezisi hem deniz için dengeli dönemlerdir. Yaz ortası kıyı kasabalarında kalabalık ve sıcak olabilir.

## Kaç gün?

On ila on dört gün, birkaç ülkeyi acele etmeden görmek için idealdir.

## Kimlere uygun?

Yolculuk etmeyi, tarihi kasabaları ve farklı manzaraları seven çiftler için uygundur. Araçla seyahat ipuçları için [çiftler için yol seyahati](/rehber/ciftler-icin-yol-seyahati) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Balkan balayı rotası nasıl planlanır?", a: "Saraybosna, Mostar, Kotor ve Budva klasik bir rotadır; araç kiralayarak ilerlemek en esnek seçenektir." },
      { q: "Kiralık araçla sınır geçilebilir mi?", a: "Kiralama şirketinin yurt dışı çıkış iznini ve sigorta kapsamını önceden kontrol etmeniz gerekir." },
      { q: "Balkan turu kaç gün olmalı?", a: "On ila on dört gün birkaç ülkeyi rahatça görmek için idealdir." },
    ],
    services: SERVIS,
    related: ["ciftler-icin-yol-seyahati", "gurcistan-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "amsterdam-balayi",
    title: "Amsterdam Balayı Rehberi: Kanallar, Bisiklet ve Müzeler",
    metaTitle: "Amsterdam Balayı Rehberi",
    description: "Amsterdam'da balayı için kanal kenarı konaklama, müzeler, bisikletle şehir turu, kanal tekne turu, yakın köy ve lale tarlası gezileri, mevsimler ve ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["amsterdam balayı", "amsterdam kanal turu", "hollanda lale tarlaları", "amsterdam'da ne yapılır", "amsterdam balayı otel"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kanal kenarı evleri, müzeleri ve bisiklet kültürüyle Amsterdam'da sakin ve keyifli bir şehir balayı.",
    body: `Amsterdam, kanal kenarındaki dar ve uzun evleri, köprüleri, müzeleri ve bisiklet kültürüyle yürüyerek ya da pedal çevirerek keşfedilecek samimi bir şehirdir. Şehir balayını sakin bir tempoda yaşamak isteyen çiftler için uygundur.

## Nerede kalınır?

Kanal kuşağındaki tarihi binalarda butik oteller, şehrin atmosferini en iyi yaşatan seçeneklerdir. Daha sakin mahalleler ise yerel kafeleri ve pazarlarıyla günlük hayatı tanımanızı sağlar. Merkeze toplu taşıma bağlantısı iyi bir konum seçmek önemlidir.

## Neler yapılır?

- Kanal tekne turu, özellikle akşam ışıklarında
- Sanat müzelerini gezmek (biletleri önceden almak önerilir)
- Bisiklet kiralayıp şehir ve parkları dolaşmak
- Çiçek pazarını ve yerel pazarları gezmek
- Kanal kenarındaki kafelerde mola vermek

## Yakın geziler

- **Lale tarlaları ve bahçeler:** İlkbaharda çiçek açan tarlalar ve ünlü bahçeler.
- **Yel değirmenli köyler:** Geleneksel ahşap evler ve değirmenler.
- **Kıyı kasabaları:** Kuzey Denizi kıyısında kısa bir mola.

## Bisiklet kuralları

Amsterdam'da bisiklet yolları çok yoğundur. Bisiklet yolunda yürümemek, işaretlere uymak ve kilitli park etmek önemlidir. Bisiklet sürmeye alışkın değilseniz önce sakin parklarda deneyin.

## Ne zaman gidilmeli?

İlkbahar, lale mevsimi nedeniyle en çok tercih edilen dönemdir. Yaz günleri uzundur ve şehir canlıdır. Sonbahar ve kış daha serin ve yağışlı olabilir; yağmurluk her mevsim işe yarar.

## Kaç gün?

Üç dört gece şehir ve yakın geziler için yeterlidir. Paris gibi başka bir şehirle birleştirerek daha uzun bir rota oluşturabilirsiniz: [Paris balayı](/rehber/paris-balayi)

## Kimlere uygun?

Müze, sanat, kafe kültürü ve sakin şehir yürüyüşlerini seven çiftler için uygundur. Valiz önerileri için [balayı valizi listesi](/rehber/balayi-valizi-listesi) yazısına bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Amsterdam balayı için en güzel dönem hangisi?", a: "İlkbahar lale mevsimi nedeniyle en çok tercih edilen dönemdir; yaz da uzun günleriyle keyiflidir." },
      { q: "Amsterdam'da bisiklet sürmek zor mu?", a: "Bisiklet yolları yoğundur. Alışkın değilseniz önce sakin parklarda deneyin ve kurallara dikkat edin." },
      { q: "Amsterdam kaç günde gezilir?", a: "Üç dört gece şehir ve yakın geziler için yeterlidir." },
    ],
    services: SERVIS,
    related: ["paris-balayi", "orta-avrupa-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "isvicre-balayi",
    title: "İsviçre Balayı Rehberi: Alpler, Göller ve Manzaralı Trenler",
    metaTitle: "İsviçre Balayı Rehberi",
    description: "İsviçre'de balayı için Alp köyleri, göl kıyısı şehirler, manzaralı tren hatları, mevsime göre aktiviteler, ulaşım kartları ve bütçe planlama ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["isviçre balayı", "isviçre alpleri", "isviçre tren turu", "interlaken", "isviçre kış balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Karlı zirveler, berrak göller ve manzaralı tren yolculuklarıyla İsviçre'de masalsı bir balayı.",
    body: `İsviçre, karlı Alp zirveleri, berrak gölleri, ahşap dağ köyleri ve dakik trenleriyle manzaranın tatilin kendisi olduğu bir balayı rotasıdır. Yazın yürüyüş ve göl keyfi, kışın kar ve kayak sunması nedeniyle her mevsim farklı bir deneyim yaşatır.

## Bölgeler

- **Interlaken ve çevresi:** İki göl arasında, dağ köylerine ve zirvelere ulaşım için merkezi bir konum.
- **Zermatt:** Araç trafiğine kapalı köy ve ünlü zirve manzarası.
- **Luzern:** Göl kıyısında tarihi köprüler ve şehir atmosferi.
- **Cenevre Gölü kıyısı:** Bağlarla kaplı yamaçlar ve kıyı kasabaları.

## Manzaralı trenler

İsviçre'de bazı tren hatları, dağ geçitleri ve buzul manzaraları arasından geçen panoramik yolculuklarıyla başlı başına bir deneyimdir. Bu trenler için koltuk rezervasyonu gerekebilir. Çok duraklı rotalarda ulaşım kartlarının avantajlı olup olmadığını hesaplayın.

## Neler yapılır?

- Teleferik ve dağ trenleriyle zirvelere çıkmak
- Göllerde tekne turu
- Yazın dağ yürüyüşleri, kışın kayak ve kızak
- Dağ köylerinde yerel peynir ve çikolata tadımı
- Göl kıyısında bisiklet turu

## Ne zaman gidilmeli?

Yaz, yürüyüş ve göller için idealdir. Kış, kar ve kayak isteyenler içindir. İlkbahar ve sonbahar geçiş dönemlerinde bazı dağ tesisleri bakım için kapalı olabilir; gitmeden kontrol edin.

## Bütçe

İsviçre, konaklama ve yeme içme açısından yüksek bütçeli bir rota olabilir. Market alışverişi ile pikniği değerlendirmek ve ulaşım kartlarını karşılaştırmak bütçeye yardımcı olur: [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama)

## Kaç gün?

Bir hafta, iki üç bölgeyi görmek için yeterlidir. Yüksek irtifada hava çabuk değişebileceği için katmanlı kıyafet ve güneş kremi alın.

## Kimlere uygun?

Doğa manzaralarını, yürüyüşü ve sakinliği seven çiftler için idealdir. Kış rotaları için [kış balayı fikirleri](/rehber/kis-balayi-fikirleri) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "İsviçre balayı için hangi mevsim uygun?", a: "Yürüyüş ve göller için yaz, kar ve kayak için kış idealdir. Geçiş dönemlerinde bazı dağ tesisleri kapalı olabilir." },
      { q: "İsviçre'de tren kartı almak avantajlı mı?", a: "Çok duraklı rotalarda avantajlı olabilir; planınıza göre bilet ve kart fiyatlarını karşılaştırın." },
      { q: "İsviçre balayı kaç gün olmalı?", a: "Bir hafta, iki üç bölgeyi görmek için yeterlidir." },
    ],
    services: SERVIS,
    related: ["kis-balayi-fikirleri", "balayi-butcesi-planlama", "orta-avrupa-balayi"],
  },
  {
    slug: "meksika-balayi",
    title: "Meksika Balayı Rehberi: Karayip Kıyısı ve Maya Kentleri",
    metaTitle: "Meksika Balayı Rehberi: Cancun ve Yucatan",
    description: "Meksika'da balayı için Cancun, Tulum ve Yucatan yarımadası, Maya kentleri, doğal su çukurları, resort oteller, mevsimler, sağlık ve güvenlik ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["meksika balayı", "cancun balayı", "tulum", "yucatan", "maya kentleri gezisi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Karayip plajları, Maya kalıntıları ve doğal yer altı göletleriyle Meksika'da uzun yolculuğa değecek bir balayı.",
    body: `Meksika'nın Yucatan yarımadası, Karayip Denizi'nin turkuaz suları, Maya uygarlığının etkileyici kalıntıları ve doğal yer altı göletleriyle deniz ile keşfi birleştiren bir balayı rotasıdır.

## Bölgeler

- **Cancun:** Uzun plajlar ve büyük resort oteller.
- **Playa del Carmen:** Yürüyüş caddesi, restoranlar ve yakın adalara ulaşım.
- **Tulum:** Deniz kenarındaki Maya kalıntıları ve butik oteller.
- **Yucatan iç bölgeleri:** Sömürge dönemi kasabaları ve antik kentler.

## Neler yapılır?

- Maya kentlerini ve piramitlerini gezmek
- Cenote adı verilen doğal su çukurlarında yüzmek
- Yakın adalara tekne turu ve şnorkel
- Mercan resiflerinde dalış
- Meksika mutfağını yerel restoranlarda tatmak

## Ne zaman gidilmeli?

Kış ve ilkbahar ayları genellikle daha kuru ve ılıman geçer. Yaz sonu ve sonbahar başı, bölgede tropik fırtına riskinin arttığı dönemdir; bu dönemde seyahat edecekseniz esnek iptal koşullarına dikkat edin. Bazı dönemlerde kıyıya yosun birikebilir; otelden güncel bilgi alın.

## Otel seçimi

Her şey dahil resort oteller yaygındır. Yetişkinlere yönelik tesisler balayı için daha sakin olabilir. Otel dışında gezmeyi planlıyorsanız merkezi bir konum seçmek ulaşımı kolaylaştırır: [balayı oteli seçimi](/rehber/balayi-oteli-secimi)

## Sağlık ve güvenlik

Şişe su tüketmek, güneş kremi ve sivrisinek kovucu kullanmak önerilir. Lisanslı taksi ve tur firmalarını tercih edin, değerli eşyalarınızı otel kasasında saklayın. Gitmeden güncel seyahat uyarılarını kontrol edin.

## Kaç gün?

Uzun uçuş ve saat farkı nedeniyle en az on gün önerilir.

## Kimlere uygun?

Plaj tatilini tarih ve doğa keşfiyle birleştirmek isteyen, uzun yolculuğu göze alan çiftler için uygundur. Genel hazırlık için [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazısına bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Meksika balayı için ne zaman gidilmeli?", a: "Kış ve ilkbahar ayları genellikle daha kuru ve ılımandır. Yaz sonu ve sonbahar başı tropik fırtına riskinin arttığı dönemdir." },
      { q: "Cancun mu Tulum mu?", a: "Büyük resort oteller ve plajlar için Cancun, butik oteller ve sakinlik için Tulum tercih edilebilir." },
      { q: "Meksika balayı kaç gün olmalı?", a: "Uzun uçuş ve saat farkı nedeniyle en az on gün önerilir." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "balayi-oteli-secimi", "maldivler-balayi"],
  },
  {
    slug: "fas-balayi",
    title: "Fas Balayı Rehberi: Marakeş, Çöl ve Atlas Dağları",
    metaTitle: "Fas Balayı Rehberi: Marakeş ve Sahra Çölü",
    description: "Fas'ta balayı için Marakeş'te riad konaklaması, çarşılar, Atlas dağları, çölde kamp, kıyı şehirleri, kültürel kurallar, mevsimler ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["fas balayı", "marakeş balayı", "sahra çölü turu", "riad otel", "fas gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Renkli çarşıları, avlulu riadları ve çöl gecesiyle Fas'ta egzotik ve unutulmaz bir balayı.",
    body: `Fas, renkli çarşıları, iç avlulu geleneksel evleri, Atlas dağları ve Sahra çölündeki yıldızlı geceleriyle egzotik ve kültür dolu bir balayı arayan çiftler için etkileyici bir rotadır.

## Marakeş

Marakeş'in eski şehri, dar sokakları, çarşıları ve büyük meydanıyla rotanın kalbidir. Geleneksel riadlarda konaklamak, iç avludaki havuz ya da çeşme başında sessiz bir sığınak sunar. Eski şehrin sokakları karışık olabileceği için riadın konumunu ve ulaşım tarifini önceden alın.

## Atlas dağları ve çöl

Marakeş'ten Atlas dağlarını aşarak çöle uzanan yolculuk, toprak evli köyler ve vadilerden geçer. Çöl kampında bir gece geçirmek, deve turu ve yıldızların altında akşam yemeği balayının en unutulmaz anlarından biri olabilir. Bu yolculuk uzun sürdüğü için en az iki üç gün ayırın ve güvenilir tur firmalarıyla gidin.

## Kıyı şehirleri

Atlantik kıyısındaki Essaouira, rüzgarlı sahili ve beyaz-mavi evleriyle daha sakin bir mola sunar. Mavi boyalı sokaklarıyla bilinen dağ kasabası Şafşavan da rotaya eklenebilir.

## Neler yapılır?

- Çarşılarda alışveriş ve pazarlık deneyimi
- Geleneksel hamam ve spa
- Yemek kursu
- Çöl kampı ve gün batımı
- Bahçeleri ve tarihi sarayları gezmek

## Kültürel kurallar

Ölçülü giyinmek, özellikle omuz ve dizleri örtmek saygı göstergesidir. İnsanların fotoğrafını çekmeden önce izin isteyin. Çarşılarda pazarlık yaygındır.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar en keyifli dönemlerdir. Yaz aylarında çöl ve iç bölgeler çok sıcak olur; kışın ise çöl geceleri çok soğuk geçebilir.

## Kaç gün?

Bir hafta ile on gün, Marakeş, çöl ve bir kıyı şehrini görmek için yeterlidir.

## Kimlere uygun?

Farklı kültürleri, renkleri ve maceralı yolculukları seven çiftler için uygundur. Benzer bir rota için [Kızıldeniz ve Mısır balayı](/rehber/kizildeniz-misir-balayi) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Fas'ta riad nedir?", a: "İç avlulu geleneksel evlerden dönüştürülmüş küçük otellerdir; sessiz ve otantik bir konaklama sunar." },
      { q: "Çöl turu kaç gün sürer?", a: "Marakeş'ten çöle gidip dönmek uzun sürdüğü için en az iki üç gün ayırmak gerekir." },
      { q: "Fas'a ne zaman gidilmeli?", a: "İlkbahar ve sonbahar en keyifli dönemlerdir; yaz çok sıcak, kış çöl geceleri soğuk olabilir." },
    ],
    services: SERVIS,
    related: ["kizildeniz-misir-balayi", "yurt-disi-balayi-planlama", "dubai-balayi"],
  },
  {
    slug: "vietnam-balayi",
    title: "Vietnam Balayı Rehberi: Ha Long Körfezi, Hoi An ve Plajlar",
    metaTitle: "Vietnam Balayı Rehberi",
    description: "Vietnam'da balayı için Hanoi, Ha Long Körfezi, Hoi An, orta kıyı plajları ve güneydeki adalar rotası, iç ulaşım, mevsimler, sağlık ve kültürel ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["vietnam balayı", "ha long körfezi", "hoi an", "vietnam gezi rotası", "vietnam ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kireçtaşı adacıkları, fenerli kasabaları ve sokak lezzetleriyle Vietnam'da maceralı bir balayı.",
    body: `Vietnam, kuzeyden güneye uzanan ince bir ülke boyunca kireçtaşı adacıklarla dolu körfezler, fenerlerle süslü tarihi kasabalar, pirinç tarlaları ve tropik plajlar sunar. Keşfetmeyi ve yerel mutfağı seven çiftler için zengin bir balayı rotasıdır.

## Rota önerisi

- **Hanoi:** Eski mahalleler, göller ve sokak lezzetleri.
- **Ha Long Körfezi:** Kireçtaşı adacıklar arasında teknede bir gece.
- **Hoi An:** Fenerlerle aydınlanan tarihi kasaba ve terzi dükkanları.
- **Orta kıyı plajları:** Hoi An çevresinde deniz ve dinlenme.
- **Güney adaları:** Tropik plajlar ve sakin resort oteller.

Ülke uzun olduğu için kuzey ile güney arasında iç hat uçuşları zaman kazandırır.

## Ha Long Körfezi tekne turu

Körfezde bir gece konaklamalı tekne turları, gün batımı ve sabah sisinin içinden yükselen adacıklarla çok etkileyicidir. Teknenin güvenlik standartlarını, kabin koşullarını ve hava durumuna bağlı iptal politikasını önceden sorun.

## Neler yapılır?

- Hanoi'de sokak yemekleri turu
- Hoi An'da fener gecesi ve nehir kenarı
- Yemek kursuna katılmak
- Bisikletle köy ve pirinç tarlası turu
- Plajlarda dinlenmek

## Ne zaman gidilmeli?

Kuzey, orta ve güney bölgelerin hava düzenleri farklıdır. Gideceğiniz bölgelere göre yağışlı dönemleri araştırarak rotanızı planlayın; orta kıyı sonbaharda yağışlı olabilir.

## Sağlık

Şişe su tüketmek, sivrisinek kovucu ve güneş koruyucu kullanmak önerilir. Gitmeden önce bir sağlık kuruluşundan aşı ve sağlık önerilerini alın: [balayında sağlık ve sigorta](/rehber/balayinda-saglik-ve-sigorta)

## Kaç gün?

Uzun uçuş ve çok duraklı rota nedeniyle en az on iki gün önerilir.

## Kimlere uygun?

Macera, yemek ve kültür odaklı aktif bir balayı isteyen çiftler için uygundur. Diğer Uzak Doğu rotaları için [Tayland balayı](/rehber/tayland-balayi) ve [Bali balayı](/rehber/bali-balayi) yazılarına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Vietnam balayı kaç gün olmalı?", a: "Uzun uçuş ve çok duraklı rota nedeniyle en az on iki gün önerilir." },
      { q: "Ha Long Körfezi'nde teknede kalmak güvenli mi?", a: "Güvenlik standartları iyi olan tekneleri seçmek ve hava durumuna bağlı iptal politikasını önceden sormak önemlidir." },
      { q: "Vietnam'a ne zaman gidilmeli?", a: "Bölgelerin hava düzeni farklıdır; gideceğiniz yerlere göre yağışlı dönemleri araştırın." },
    ],
    services: SERVIS,
    related: ["tayland-balayi", "bali-balayi", "balayinda-saglik-ve-sigorta"],
  },
  {
    slug: "kuzey-kibris-balayi",
    title: "Kuzey Kıbrıs Balayı Rehberi: Girne, Plajlar ve Tarihi Kaleler",
    metaTitle: "Kuzey Kıbrıs Balayı Rehberi",
    description: "Kuzey Kıbrıs'ta balayı için Girne limanı, otel seçimi, plajlar, Karpaz yarımadası, tarihi kaleler, ulaşım, sol trafik ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["kıbrıs balayı", "girne balayı", "karpaz", "kıbrıs otelleri balayı", "kıbrıs ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kısa uçuşla ulaşılan Kuzey Kıbrıs'ta Girne limanı, sakin plajlar ve tarihi kalelerle balayı planı.",
    body: `Kuzey Kıbrıs, kısa uçuş süresi, uzun deniz sezonu, Girne'nin tarihi limanı ve Karpaz'ın el değmemiş plajlarıyla uzak bir yolculuk yapmadan deniz ve tarih isteyen çiftler için uygun bir balayı adresidir.

## Nerede kalınır?

- **Girne ve çevresi:** Tarihi liman, restoranlar ve otellerin yoğun olduğu bölge.
- **Gazimağusa çevresi:** Tarihi surlar ve uzun kumsallar.
- **Karpaz yarımadası:** Sakin, doğal plajlar ve küçük konaklama seçenekleri.

Girne çevresindeki resort oteller ve tarihi liman yakınındaki butik oteller balayı çiftlerinin sık tercih ettiği seçeneklerdir.

## Neler yapılır?

- Girne limanında akşam yürüyüşü ve yemek
- Dağ üzerindeki tarihi kaleleri ziyaret etmek ve manzara izlemek
- Bellapais çevresinde tarihi yapıları gezmek
- Karpaz'ın uzun ve sakin plajlarında bir gün geçirmek
- Gazimağusa'nın surlarla çevrili eski şehrini görmek
- Yöresel mezeler ve hellim ile bölge mutfağını tatmak

## Ne zaman gidilmeli?

Mayıs-haziran ve eylül-ekim, deniz ile sıcaklık arasında dengeli dönemlerdir. Temmuz ve ağustos çok sıcak geçebilir. Deniz sezonu uzun olduğu için sonbahar sonu da değerlendirilebilir.

## Ulaşım

Ercan Havalimanı'na uçuşlarla ulaşılır. Ada içinde gezmek için araç kiralamak en esnek seçenektir; trafiğin soldan aktığını unutmayın. Karpaz yarımadası merkezden uzaktır, gidiş dönüş için tam gün ayırın.

## Kaç gün?

Dört beş gece, Girne çevresi ve bir iki günlük gezi için yeterlidir. Karpaz'da konaklamak isteyenler bir iki gece ekleyebilir.

## Kimlere uygun?

Kısa yolculukla deniz, tarih ve iyi yemek isteyen, dil konusunda rahat etmek isteyen çiftler için uygundur. Yurt içi alternatifler için [Kaş ve Kalkan balayı](/rehber/kas-ve-kalkan-balayi) yazısına da göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Kuzey Kıbrıs'ta balayı için nerede kalınmalı?", a: "Tarihi liman ve restoranlar için Girne, sakin plajlar için Karpaz yarımadası tercih edilebilir." },
      { q: "Kıbrıs'ta araç kiralamak zor mu?", a: "Trafik soldan akar; alışkın değilseniz ilk günlerde dikkatli sürmek önemlidir." },
      { q: "Kuzey Kıbrıs balayı için ne zaman gidilmeli?", a: "Mayıs-haziran ve eylül-ekim deniz ile sıcaklık arasında dengeli dönemlerdir." },
    ],
    services: SERVIS,
    related: ["kas-ve-kalkan-balayi", "yurt-disi-balayi-planlama", "balayi-oteli-secimi"],
  },
];
