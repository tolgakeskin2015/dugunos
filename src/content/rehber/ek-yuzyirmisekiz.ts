import type { Guide } from "./types";

/** 128. dalga: yurt içi balayı rotaları 1 — Kapadokya, Bodrum, Fethiye, Kaş ve Kalkan, Alaçatı ve Çeşme, Sapanca, Ayvalık ve Cunda, Bozcaada. */
const D = "2026-12-19";

const NOT_ULASIM = "> **Not:** Ulaşım seçenekleri, tesislerin açık olduğu dönemler, tur programları ve kurallar mevsime ve yıla göre değişebilir. Rezervasyon yapmadan önce güncel bilgiyi tesisten, tur firmasından ya da resmi kaynaklardan teyit edin.";

export const EK_YUZYIRMISEKIZ: Guide[] = [
  {
    slug: "kapadokya-balayi",
    title: "Kapadokya Balayı Rehberi: Balon, Mağara Otel ve Vadiler",
    metaTitle: "Kapadokya Balayı Rehberi: Ne Zaman Gidilir, Ne Yapılır?",
    description: "Kapadokya'da balayı planlayan çiftler için en uygun mevsimler, mağara otel seçimi, balon turu, vadi yürüyüşleri, yeraltı şehirleri ve kaç gün kalınması gerektiği.",
    audience: "cift",
    topic: "balayi",
    keywords: ["kapadokya balayı", "kapadokya balon turu balayı", "kapadokya mağara otel", "kapadokya balayı kaç gün", "kapadokya ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Peri bacaları, balonlar ve mağara otellerle Kapadokya'da romantik bir balayı planlamak için kapsamlı rehber.",
    body: `Kapadokya, peri bacaları, gün doğumunda gökyüzünü dolduran balonlar ve kayalara oyulmuş otelleriyle Türkiye'nin en romantik balayı rotalarından biridir. Deniz tatili yerine farklı bir deneyim arayan çiftler için hem doğa hem tarih sunar.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, yürüyüş ve gezi için en rahat mevsimlerdir. Yaz günleri sıcak geçebilir ama akşamları serinler. Kışın kar altındaki peri bacaları çok etkileyici bir manzara oluşturur; ancak soğuk ve rüzgar nedeniyle bazı aktiviteler yapılamayabilir. Kış balayı için [kış balayı fikirleri](/rehber/kis-balayi-fikirleri) yazısına da bakabilirsiniz.

## Nerede kalınır?

Göreme, Uçhisar ve Ürgüp konaklama için en çok tercih edilen noktalardır. Mağara odalı butik oteller Kapadokya deneyiminin parçasıdır. Balon manzaralı teras, şömine ya da jakuzili oda gibi ayrıntıları önceden sorun. Otel seçimi için [balayı oteli seçimi](/rehber/balayi-oteli-secimi) yazısı yol gösterir.

## Balon turu

Gün doğumunda yapılan balon turu çoğu çiftin listesinin başındadır. Uçuşlar hava koşullarına bağlıdır ve rüzgar nedeniyle iptal edilebilir. Bu yüzden balon turunu kalışınızın ilk günlerine planlamak, iptal olursa başka bir sabah deneme şansı verir. Balona binmek istemeyenler de manzara tepelerinden balonları izleyebilir.

## Neler yapılır?

- Güvercinlik, Kızılçukur ve Aşk Vadisi gibi vadilerde yürüyüş
- Gün batımını vadi manzarasıyla izlemek
- Yeraltı şehirlerini gezmek
- Avanos'ta çömlek atölyesine katılmak
- At ya da ATV turu ile vadileri keşfetmek
- Açık hava müzesi ve kaya kiliselerini görmek

## Kaç gün kalınmalı?

Üç ila dört gece, acele etmeden balon, vadiler ve yeraltı şehirlerini görmek için çoğu çifte yeter. Daha sakin bir tempo isteyenler bir iki gün ekleyebilir.

## Ulaşım

Bölgeye en yakın havalimanları Nevşehir ve Kayseri'dedir; buradan transferle otelinize ulaşabilirsiniz. Bölge içinde gezmek için araç kiralamak ya da günlük turlara katılmak mümkündür.

## Valiz önerisi

Gece ile gündüz arasındaki sıcaklık farkı büyük olabileceği için katmanlı kıyafet, rahat yürüyüş ayakkabısı ve sabah balon izlemek için ince bir mont alın. Liste için [balayı valizi listesi](/rehber/balayi-valizi-listesi) yazısına bakabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Kapadokya balayı için en iyi mevsim hangisi?", a: "İlkbahar ve sonbahar gezmek için en rahat dönemlerdir. Kışın kar manzarası etkileyicidir ama bazı aktiviteler hava nedeniyle yapılamayabilir." },
      { q: "Balon turu iptal olabilir mi?", a: "Evet, uçuşlar rüzgar ve hava koşullarına bağlıdır. Turu kalışınızın ilk günlerine planlamak tekrar deneme şansı verir." },
      { q: "Kapadokya'da kaç gün kalınmalı?", a: "Üç ila dört gece çoğu çift için yeterlidir; sakin bir tempo isteyenler süreyi uzatabilir." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
    ],
    related: ["yurt-ici-balayi-rotalari", "kis-balayi-fikirleri", "balayi-oteli-secimi"],
  },
  {
    slug: "bodrum-balayi",
    title: "Bodrum Balayı Rehberi: Koylar, Gün Batımı ve Tekne Turları",
    metaTitle: "Bodrum Balayı Rehberi: Nerede Kalınır, Ne Yapılır?",
    description: "Bodrum'da balayı yapmak isteyen çiftler için hangi bölgede kalınacağı, sakin ve hareketli koylar, tekne turları, gün batımı noktaları ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["bodrum balayı", "bodrum balayı otelleri", "bodrum'da nerede kalınır", "bodrum tekne turu", "bodrum gün batımı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Bodrum yarımadasında sakin koylardan hareketli marinalara balayı rotası ve planlama önerileri.",
    body: `Bodrum, turkuaz koyları, beyaz badanalı evleri ve canlı akşamlarıyla deniz tatili isteyen çiftlerin ilk aklına gelen yerlerdendir. Yarımadanın farklı bölgeleri birbirinden çok farklı atmosferler sunduğu için doğru bölgeyi seçmek balayının havasını belirler.

## Hangi bölgede kalınmalı?

- **Yalıkavak:** Marina çevresi, şık restoranlar ve canlı bir atmosfer.
- **Türkbükü ve Gölköy:** Denize iskelelerden girilen, butik otelli koylar.
- **Gümüşlük:** Sakin, balıkçı köyü havası ve ünlü gün batımı.
- **Bitez ve Ortakent:** Uzun kumsallar ve daha sakin aile tatili havası.
- **Bodrum merkez:** Kale, çarşı ve gece hayatına yakınlık.

Sessizlik ve romantizm arıyorsanız Gümüşlük ya da küçük koylardaki butik otelleri, hareket arıyorsanız Yalıkavak ve merkezi değerlendirebilirsiniz.

## Ne yapılır?

- Gün boyu tekne turu ile koyları gezmek
- Gümüşlük'te gün batımında akşam yemeği
- Bodrum Kalesi ve Sualtı Arkeoloji Müzesi'ni ziyaret etmek
- Rüzgar sörfü ya da kano denemek
- Yarımadanın köylerini ve el yapımı ürün satan dükkanları gezmek

## Ne zaman gidilmeli?

Haziran başı ve eylül, denizin ılık ve kalabalığın görece az olduğu dönemlerdir. Temmuz ve ağustos en kalabalık aylardır; bu dönemde konaklama ve restoran rezervasyonlarını erken yapmak gerekir.

## Kaç gün kalınmalı?

Bir haftalık bir kalış, hem dinlenmeye hem de yarımadanın farklı köşelerini görmeye yeter. Kısa bir kaçamak için dört beş gece de keyifli olur.

## Ulaşım ve yarımada içinde gezme

Milas-Bodrum Havalimanı yarımadaya en yakın havalimanıdır. Koylar arasında gezmek için araç kiralamak en esnek seçenektir; yoğun sezonda otopark ve trafik sorun olabilir.

## Kimlere uygun?

Bodrum, deniz keyfini şık restoranlar, canlı akşamlar ve tekne turlarıyla birleştirmek isteyen çiftlere uygundur. Daha sakin bir balayı istiyorsanız yarımadanın küçük koylarını seçip akşamları merkeze yalnızca bir iki kez inmek dengeyi kurar.

## Bütçe ipucu

Bodrum'da fiyatlar bölgeye ve sezona göre büyük farklılık gösterir. Sezon başı ya da sonu tercih etmek bütçeyi rahatlatabilir. Genel plan için [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama) yazısına göz atın.

${NOT_ULASIM}`,
    faq: [
      { q: "Bodrum'da balayı için en sakin bölge hangisi?", a: "Gümüşlük ve küçük koylardaki butik oteller daha sakin bir atmosfer sunar." },
      { q: "Bodrum'a balayı için ne zaman gidilmeli?", a: "Haziran başı ve eylül, deniz ılıkken kalabalığın görece az olduğu dönemlerdir." },
      { q: "Bodrum'da araç kiralamak gerekli mi?", a: "Koylar arasında rahat gezmek için araç kiralamak en esnek seçenektir; transfer ve tekne turları da alternatif olabilir." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
    ],
    related: ["yurt-ici-balayi-rotalari", "balayi-butcesi-planlama", "balayinda-yapilacak-aktiviteler"],
  },
  {
    slug: "fethiye-balayi",
    title: "Fethiye Balayı Rehberi: Ölüdeniz, Koylar ve Doğa Rotaları",
    metaTitle: "Fethiye ve Ölüdeniz Balayı Rehberi",
    description: "Fethiye'de balayı yapacak çiftler için Ölüdeniz, Kelebekler Vadisi, tekne turları, yamaç paraşütü, Saklıkent ve Kayaköy rotaları, konaklama ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["fethiye balayı", "ölüdeniz balayı", "fethiye balayı otelleri", "fethiye tekne turu", "fethiye'de ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Ölüdeniz'in turkuaz suları ve Fethiye'nin doğa rotalarıyla macera ve dinlenmeyi birleştiren balayı planı.",
    body: `Fethiye, turkuaz koyları, çam ormanlarıyla çevrili plajları ve doğa rotalarıyla hem dinlenmek hem de biraz macera yaşamak isteyen çiftler için ideal bir balayı adresidir. Ölüdeniz'in kartpostal manzarası bölgenin en bilinen simgesidir.

## Nerede kalınır?

- **Ölüdeniz ve Hisarönü:** Plaja yakın, hareketli ve aktivite seçenekleri bol.
- **Kayaköy çevresi:** Taş evler ve sakin, doğa içinde konaklama.
- **Faralya ve Kabak:** Kelebekler Vadisi manzaralı, daha doğal ve sessiz bungalov tarzı yerler.
- **Fethiye merkez:** Marina, çarşı ve restoranlara yakınlık.

## Neler yapılır?

- Ölüdeniz plajı ve Mavi Lagün'de yüzmek
- Babadağ'dan tandem yamaç paraşütü ile Ölüdeniz'i havadan görmek
- On iki ada tekne turu ile koyları keşfetmek
- Saklıkent Kanyonu'nda serin sularda yürüyüş
- Terk edilmiş taş evleriyle Kayaköy'ü gezmek
- Likya Yolu'nun kısa bir bölümünde yürümek

Yamaç paraşütü ve kanyon gibi aktivitelerde lisanslı ve güvenilir işletmeleri tercih edin.

## Ne zaman gidilmeli?

Mayıs sonu, haziran ve eylül-ekim deniz ve doğa aktiviteleri için en keyifli dönemlerdir. Yaz ortası sıcak ve kalabalık olabilir; yürüyüş rotaları için sabah erken saatleri tercih edin.

## Kaç gün kalınmalı?

Bir hafta, hem plaj keyfi hem de birkaç günlük aktivite için idealdir. Kaş ya da Kalkan ile birleştirerek daha uzun bir rota da yapabilirsiniz: [Kaş ve Kalkan balayı](/rehber/kas-ve-kalkan-balayi)

## Ulaşım

Dalaman Havalimanı bölgeye en yakın havalimanıdır. Koylar ve köyler arasında gezmek için araç kiralamak işinizi kolaylaştırır.

## Kimlere uygun?

Fethiye, plajda dinlenmenin yanında yürüyüş, yamaç paraşütü ve kanyon gibi aktiviteler arayan hareketli çiftler için idealdir. Sakinlik isteyenler Faralya ya da Kayaköy'de kalarak aynı doğayı daha sessiz bir ortamda yaşayabilir.

## Romantik dokunuşlar

Gün batımında tekneyle kısa bir tur, koy manzaralı bir akşam yemeği ya da Kayaköy'de sakin bir gün, balayına özel anlar katar. Daha fazla fikir için [balayında yapılacak aktiviteler](/rehber/balayinda-yapilacak-aktiviteler) yazısına bakabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Fethiye'de balayı için nerede kalınmalı?", a: "Plaj ve aktivite için Ölüdeniz, sakinlik için Kayaköy, doğa ve sessizlik için Faralya ve Kabak tercih edilebilir." },
      { q: "Ölüdeniz'de yamaç paraşütü güvenli mi?", a: "Lisanslı ve deneyimli işletmelerle, hava koşulları uygunken yapıldığında yaygın bir aktivitedir. İşletmenin belgelerini sorun." },
      { q: "Fethiye balayı kaç gün olmalı?", a: "Bir hafta, plaj ve aktiviteleri dengelemek için çoğu çifte yeterlidir." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
    ],
    related: ["yurt-ici-balayi-rotalari", "kas-ve-kalkan-balayi", "balayinda-yapilacak-aktiviteler"],
  },
  {
    slug: "kas-ve-kalkan-balayi",
    title: "Kaş ve Kalkan Balayı Rehberi: Koylar, Dalış ve Villalar",
    metaTitle: "Kaş ve Kalkan Balayı Rehberi",
    description: "Kaş ve Kalkan'da balayı planlayan çiftler için konaklama farkları, havuzlu villa seçenekleri, Kekova ve Kaputaş gibi rotalar, dalış, Patara ve en uygun mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["kaş balayı", "kalkan balayı", "kalkan balayı villası", "kekova tekne turu", "kaş'ta ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Akdeniz'in sakin ve şık iki kasabası Kaş ve Kalkan'da balayı için rota, konaklama ve aktivite önerileri.",
    body: `Kaş ve Kalkan, birbirine yakın ama farklı karakterlere sahip iki Akdeniz kasabasıdır. Berrak denizi, dar sokakları ve manzaralı konaklama seçenekleriyle kalabalıktan uzak, sakin ve romantik bir balayı isteyen çiftler için çok uygundur.

## Kaş mı, Kalkan mı?

- **Kaş:** Daha bohem bir atmosfer, kafeler, küçük pansiyonlar ve dalış merkezleri. Akşamları canlı ama samimi.
- **Kalkan:** Tepelerden denize bakan havuzlu villalar, şık restoranlar ve daha sakin bir tempo.

İki kasaba arasındaki mesafe kısa olduğu için birinde kalıp diğerini günübirlik gezmek kolaydır.

## Havuzlu villa seçeneği

Kalkan ve çevresi, balayı çiftleri için özel havuzlu villalarıyla bilinir. Villa kiralarken havuzun dışarıdan görünüp görünmediğini, merkeze uzaklığı, temizlik hizmetini ve araç gerekip gerekmediğini sorun. Villa ve otel karşılaştırması için [balayı oteli seçimi](/rehber/balayi-oteli-secimi) yazısına göz atabilirsiniz.

## Neler yapılır?

- Kekova'da batık şehir kalıntıları üzerinde tekne turu
- Kaputaş plajında yüzmek
- Kaş'ta dalış ya da şnorkel denemek
- Uzun kumsalıyla Patara plajını ve antik kentini görmek
- Gün batımında kasaba limanında akşam yemeği
- Saklı koylara kano ile gitmek

Patara plajı deniz kaplumbağalarının yumurtlama alanlarındandır; plaj kurallarına ve saatlerine uymak önemlidir.

## Ne zaman gidilmeli?

Mayıs-haziran ve eylül-ekim, denizin keyifli olduğu ve sıcakların görece hafif olduğu dönemlerdir. Temmuz ve ağustos sıcak ve yoğundur.

## Ulaşım

Dalaman ve Antalya havalimanları bölgeye ulaşım için kullanılır; ikisi de araçla birkaç saat mesafededir. Koylar arasında gezmek için araç kiralamak önerilir.

## Kimlere uygun?

Kaş ve Kalkan, kalabalık plaj otelleri yerine manzaralı bir terasta kahvaltı, sakin koylar ve deniz altı keşfi isteyen çiftlere hitap eder. Gece hayatı arayanlar için ise daha sakin kalabilir.

## Rota önerisi

Bir haftalık bir planda üç dört gece Kalkan'da villa, kalan günleri Kaş'ta geçirmek iki atmosferi de yaşamanızı sağlar. Fethiye ile birleştirerek daha uzun bir Likya rotası da yapılabilir: [Fethiye balayı](/rehber/fethiye-balayi)

${NOT_ULASIM}`,
    faq: [
      { q: "Balayı için Kaş mı Kalkan mı daha uygun?", a: "Bohem ve canlı bir atmosfer için Kaş, havuzlu villa ve sakinlik için Kalkan daha uygundur. İkisini birleştirmek de kolaydır." },
      { q: "Kalkan'da villa kiralarken nelere dikkat edilmeli?", a: "Havuzun mahremiyetine, merkeze uzaklığa, temizlik hizmetine ve araç ihtiyacına dikkat edin." },
      { q: "Kaş ve Kalkan'a hangi havalimanından gidilir?", a: "Dalaman ve Antalya havalimanları kullanılabilir; ikisinden de araçla ulaşılır." },
    ],
    services: [
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
      { label: "Balayı", href: "/kategori/balayi" },
    ],
    related: ["fethiye-balayi", "yurt-ici-balayi-rotalari", "balayi-oteli-secimi"],
  },
  {
    slug: "alacati-ve-cesme-balayi",
    title: "Alaçatı ve Çeşme Balayı Rehberi: Taş Evler ve Rüzgarlı Koylar",
    metaTitle: "Alaçatı ve Çeşme Balayı Rehberi",
    description: "Alaçatı ve Çeşme'de balayı için taş evli butik oteller, plajlar, rüzgar sörfü, yel değirmenleri, yemek kültürü, en uygun mevsim ve kalabalıktan kaçma önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["alaçatı balayı", "çeşme balayı", "alaçatı butik otel", "çeşme'de ne yapılır", "alaçatı ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Taş sokakları, butik otelleri ve berrak denizleriyle Alaçatı ve Çeşme'de balayı planlama rehberi.",
    body: `Alaçatı'nın begonvilli taş sokakları ve Çeşme'nin berrak denizi, Ege'de şık ve keyifli bir balayı isteyen çiftler için güçlü bir ikili oluşturur. Yemek kültürü, butik otelleri ve plajlarıyla bölge hem dinlenmeye hem de keşfe uygundur.

## Nerede kalınır?

- **Alaçatı:** Taş evlerden dönüştürülmüş butik oteller, kafeler ve restoranlar.
- **Çeşme merkez:** Kale, liman ve çarşıya yakınlık.
- **Ilıca ve Boyalık:** Sığ ve berrak plajlar, deniz kenarında konaklama.
- **Dalyan ve Ovacık çevresi:** Daha sakin, balık restoranlarıyla bilinen koylar.

Alaçatı'da kalan çiftler gündüz plajlara, akşam taş sokaklara inmeyi tercih eder.

## Neler yapılır?

- Alaçatı sokaklarında yürüyüş ve yel değirmenleri çevresinde fotoğraf
- Rüzgar sörfü ya da uçurtma sörfü dersi almak
- Ilıca'nın sığ ve berrak denizinde yüzmek
- Çeşme Kalesi ve limanını gezmek
- Yarımadadaki koylara gidip sakin bir gün geçirmek
- Ege otları ve zeytinyağlılarla bölge mutfağını tatmak

## Ne zaman gidilmeli?

Haziran ve eylül, deniz ile kalabalık arasında iyi bir denge sunar. Temmuz ve ağustos çok yoğun olabilir; bu dönemde otel ve restoran rezervasyonu şarttır. Bölge rüzgarlı olduğu için akşamlar için ince bir hırka almayı unutmayın.

## Kalabalıktan kaçmak

Yoğun dönemlerde sabah erken saatlerde plaja gitmek, hafta içi günleri tercih etmek ve Alaçatı'nın ana caddeleri yerine ara sokakları keşfetmek daha sakin bir deneyim sağlar.

## Ulaşım

İzmir Adnan Menderes Havalimanı'ndan otoyolla bölgeye ulaşmak kolaydır. Yarımada içinde gezmek için araç kiralamak ya da taksiler kullanılabilir.

## Kimlere uygun?

Alaçatı ve Çeşme, iyi yemek, şık butik oteller ve deniz keyfini bir arada isteyen çiftlere uygundur. Rüzgar sporlarına meraklıysanız bölge, ders almak için de iyi bir fırsat sunar.

## Kısa balayı için uygun

Alaçatı ve Çeşme, iki üç gecelik kısa kaçamaklar için de uygundur. Kısa balayı fikirleri için [mini balayı](/rehber/mini-balayi) yazısına göz atabilirsiniz. Ayvalık ile birleştirerek Ege rotası da oluşturabilirsiniz: [Ayvalık ve Cunda balayı](/rehber/ayvalik-ve-cunda-balayi)

${NOT_ULASIM}`,
    faq: [
      { q: "Alaçatı'da mı Çeşme'de mi kalmalıyız?", a: "Butik otel ve akşam atmosferi için Alaçatı, plaja yakınlık için Ilıca ve Çeşme merkez tercih edilebilir." },
      { q: "Alaçatı balayı için en iyi dönem hangisi?", a: "Haziran ve eylül, denizin keyifli ve kalabalığın görece az olduğu dönemlerdir." },
      { q: "Çeşme'de rüzgar sörfü öğrenilebilir mi?", a: "Evet, bölgede yeni başlayanlar için ders veren sörf okulları bulunur." },
    ],
    services: [
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
      { label: "Balayı", href: "/kategori/balayi" },
    ],
    related: ["ayvalik-ve-cunda-balayi", "mini-balayi", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "sapanca-balayi",
    title: "Sapanca Balayı Rehberi: Göl Kenarında Kısa ve Sakin Kaçamak",
    metaTitle: "Sapanca Balayı: Bungalov, Göl ve Doğa Rehberi",
    description: "Sapanca'da balayı yapmak isteyen çiftler için göl manzaralı otel ve bungalov seçimi, Maşukiye ve Kartepe rotaları, mevsim önerileri ve kısa balayı planı.",
    audience: "cift",
    topic: "balayi",
    keywords: ["sapanca balayı", "sapanca bungalov", "sapanca jakuzili bungalov", "maşukiye", "sapanca'da ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Büyük şehre yakın, göl ve orman manzaralı Sapanca'da kısa ve sakin bir balayı için öneriler.",
    body: `Sapanca, göl manzarası, yeşil ormanları ve şömineli bungalovlarıyla özellikle kısa bir balayı ya da düğün sonrası dinlenme kaçamağı arayan çiftler için popüler bir adrestir. Marmara'daki büyük şehirlere yakınlığı, uzun yolculuk yapmadan doğaya kaçmayı mümkün kılar.

## Konaklama seçenekleri

- **Göl kenarı oteller:** Göl manzarası ve yürüyüş yollarına yakınlık.
- **Bungalovlar:** Ormanın içinde, çoğu zaman şömineli ya da jakuzili küçük evler.
- **Dağ evleri:** Daha yüksek noktalarda, sessiz ve manzaralı seçenekler.

Bungalov seçerken mahremiyet, ısıtma sistemi, kahvaltı servisi ve göle uzaklık gibi ayrıntıları sorun. Görsellerin güncel olup olmadığını da yorumlardan kontrol edebilirsiniz: [düğün firması yorumları nasıl okunur](/rehber/dugun-firmasi-yorumlari-nasil-okunur) yazısındaki ipuçları konaklama yorumları için de geçerlidir.

## Neler yapılır?

- Göl çevresinde yürüyüş ya da bisiklet turu
- Maşukiye'de dere kenarında kahvaltı ve doğa yürüyüşü
- Kartepe'de teleferik ve manzara noktaları, kışın kayak
- Gün batımında göl kenarında oturmak
- Bölgenin kahvaltı kültürünü keşfetmek

## Ne zaman gidilmeli?

Sapanca her mevsim ayrı güzeldir. Sonbahar renkleri ve kış şöminesi romantik bir atmosfer yaratır. İlkbahar ve yaz, yürüyüş ve açık hava için idealdir. Hafta sonları yoğun olabileceği için hafta içi tercih etmek daha sakin bir kalış sağlar.

## Kaç gün kalınmalı?

İki üç gece, Sapanca'da dinlenmek ve çevreyi görmek için yeterlidir. Daha uzun bir balayı planlıyorsanız Sapanca'yı düğünden hemen sonraki dinlenme durağı olarak kullanıp ardından asıl balayı rotanıza geçebilirsiniz.

## Ulaşım

İstanbul ve çevresinden araçla birkaç saatte ulaşılır. Bölgede gezmek için kendi aracınız ya da kiralık araç en pratik çözümdür.

## Romantik ipuçları

Şömine başında sıcak bir içecek, sabah göl kenarında yürüyüş ve kahvaltının odaya servis edilmesi gibi küçük ayrıntılar, kısa kalışı unutulmaz kılar. Bungalovunuza giderken sevdiğiniz bir film listesi ya da kitap almak da sakin akşamlara iyi eşlik eder.

## Kimlere uygun?

Uzun yolculuk yapmak istemeyen, düğün yorgunluğunu sakin bir yerde atmak isteyen ya da bütçesini kontrol etmek isteyen çiftler için uygundur. Daha fazla fikir için [mini balayı](/rehber/mini-balayi) yazısına bakabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Sapanca'da balayı için bungalov mu otel mi?", a: "Mahremiyet ve doğa için bungalov, göl manzarası ve hizmet çeşitliliği için otel tercih edilebilir." },
      { q: "Sapanca balayı kaç gün olmalı?", a: "İki üç gece dinlenmek ve çevreyi görmek için çoğu çifte yeterlidir." },
      { q: "Sapanca'ya kışın gidilir mi?", a: "Evet, şömineli bungalovlar ve yakındaki Kartepe ile kış da keyifli bir dönemdir." },
    ],
    services: [
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
      { label: "Balayı", href: "/kategori/balayi" },
    ],
    related: ["mini-balayi", "kis-balayi-fikirleri", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "ayvalik-ve-cunda-balayi",
    title: "Ayvalık ve Cunda Balayı Rehberi: Taş Sokaklar ve Gün Batımı",
    metaTitle: "Ayvalık ve Cunda Adası Balayı Rehberi",
    description: "Ayvalık ve Cunda Adası'nda balayı için konaklama, taş sokaklar, Şeytan Sofrası gün batımı, koylar, tekne turu, yöresel lezzetler ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["ayvalık balayı", "cunda balayı", "cunda adası otel", "şeytan sofrası", "ayvalık'ta ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Zeytinlikler, taş evler ve gün batımlarıyla Ayvalık ve Cunda'da sakin bir Ege balayı planı.",
    body: `Ayvalık ve hemen karşısındaki Cunda Adası, eski taş evleri, zeytinlikleri ve sakin koylarıyla Ege'nin en huzurlu balayı rotalarındandır. Lüks tatil yerlerinin kalabalığından uzak, otantik bir atmosfer arayan çiftler için çok uygundur.

## Nerede kalınır?

- **Cunda Adası:** Taş evlerden dönüştürülmüş butik oteller, deniz kenarında restoranlar.
- **Ayvalık merkez:** Tarihi sokaklar, çarşı ve kafelere yürüme mesafesi.
- **Sarımsaklı:** Uzun kumsal ve deniz kenarı oteller.

Cunda'da kalan çiftler akşamları ada sokaklarında yürüyüp liman kenarında yemek yiyebilir; Ayvalık merkeze köprüyle kısa sürede ulaşılır.

## Neler yapılır?

- Şeytan Sofrası tepesinden adaları seyrederek gün batımını izlemek
- Ayvalık'ın tarihi sokaklarında ve eski kiliselerden dönüştürülmüş yapılarda gezinti
- Adalar arasında tekne turuna çıkmak
- Sarımsaklı ve çevredeki koylarda yüzmek
- Zeytinyağı fabrikalarından dönüştürülmüş mekanları ve yerel üreticileri ziyaret etmek
- Yöresel tostu ve zeytinyağlıları tatmak

## Ne zaman gidilmeli?

Haziran ve eylül deniz için keyiflidir. İlkbahar ve sonbahar, sokakları ve zeytinlikleri gezmek için daha serin ve sakin bir dönemdir. Ağustos oldukça yoğun geçebilir.

## Kaç gün kalınmalı?

Üç dört gece, hem dinlenmek hem de Ayvalık ve Cunda'yı görmek için yeterlidir. Kuzey Ege rotası oluşturmak isteyenler Assos ya da Bozcaada ile birleştirebilir: [Bozcaada balayı](/rehber/bozcaada-balayi)

## Ulaşım

Edremit Körfezi'ndeki havalimanı ya da İzmir havalimanı ile bölgeye ulaşılabilir. İstanbul ve çevresinden araçla gitmek de yaygın bir seçenektir.

## Kimlere uygun?

Ayvalık ve Cunda, gösterişten çok huzur, iyi yemek ve yürüyerek keşfetmeyi seven çiftlere uygundur. Tarihi dokuyu sevenler için sokaklar başlı başına bir gezi rotasıdır; deniz tatili için ise Sarımsaklı ve çevredeki koylar iyi seçeneklerdir.

## Romantik ipuçları

Gün batımını Şeytan Sofrası'nda izledikten sonra Cunda'da sakin bir akşam yemeği, balayının en güzel akşamlarından biri olabilir. Fotoğraf fikirleri için [balayı fotoğraf fikirleri](/rehber/balayi-fotograf-fikirleri) yazısına göz atın.

${NOT_ULASIM}`,
    faq: [
      { q: "Ayvalık'ta mı Cunda'da mı kalmalı?", a: "Butik otel ve ada havası için Cunda, tarihi sokaklara yakınlık için Ayvalık merkez tercih edilebilir." },
      { q: "Ayvalık balayı için ne zaman gidilmeli?", a: "Deniz için haziran ve eylül, gezi için ilkbahar ve sonbahar keyiflidir." },
      { q: "Şeytan Sofrası'na ne zaman gidilmeli?", a: "Gün batımı manzarası için akşamüstü gitmek en çok tercih edilen zamandır." },
    ],
    services: [
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
      { label: "Balayı", href: "/kategori/balayi" },
    ],
    related: ["bozcaada-balayi", "alacati-ve-cesme-balayi", "balayi-fotograf-fikirleri"],
  },
  {
    slug: "bozcaada-balayi",
    title: "Bozcaada Balayı Rehberi: Bağlar, Rüzgar ve Ada Huzuru",
    metaTitle: "Bozcaada Balayı Rehberi: Ulaşım, Konaklama, Rotalar",
    description: "Bozcaada'da balayı yapmak isteyen çiftler için feribot ulaşımı, taş evli pansiyonlar, bağ rotaları, plajlar, gün batımı noktası, bisiklet turu ve en uygun dönem önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["bozcaada balayı", "bozcaada otel", "bozcaada nasıl gidilir", "bozcaada plajları", "bozcaada'da ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Küçük ama karakterli Bozcaada'da bağlar, plajlar ve gün batımıyla sakin bir ada balayı.",
    body: `Bozcaada, küçük boyutuna rağmen güçlü bir karakteri olan, rüzgarlı ve huzurlu bir Ege adasıdır. Taş evleri, bağları, sakin plajları ve gün batımı manzarasıyla, gösterişten uzak ve samimi bir balayı isteyen çiftler için çok uygundur.

## Ulaşım

Adaya feribotla gidilir; feribotlar anakaradaki iskeleden kalkar. Yaz aylarında araç sırası uzun olabileceği için aracınızı karşıda bırakıp adaya yaya geçmek pratik bir seçenektir. Ada küçük olduğu için bisiklet, scooter ya da kısa taksi yolculuklarıyla rahatça gezilebilir.

## Nerede kalınır?

Ada merkezindeki taş evlerden dönüştürülmüş pansiyonlar ve butik oteller, sokaklara ve limana yürüme mesafesindedir. Bağlar arasındaki konaklama seçenekleri ise daha sessiz bir deneyim sunar. Yaz aylarında konaklama sınırlı olduğu için erken rezervasyon önemlidir.

## Neler yapılır?

- Ayazma ve adanın diğer plajlarında yüzmek
- Polente Feneri çevresinde gün batımını izlemek
- Bağlar arasında bisiklet turu yapmak
- Bozcaada Kalesi'ni gezmek
- Ada sokaklarında kahve molası ve yöresel lezzetler
- Adanın sakin koylarında kitap okuyup dinlenmek

## Ne zaman gidilmeli?

Haziran ve eylül, deniz ile ada huzurunu birlikte yaşamak için uygun dönemlerdir. Temmuz ve ağustos çok yoğun geçebilir. Ada rüzgarlı olduğu için yaz akşamlarında bile ince bir üst almak iyi olur. Kış aylarında bazı işletmeler kapalı olabilir.

## Kaç gün kalınmalı?

İki üç gece, adayı tanımak ve dinlenmek için yeterlidir. Kuzey Ege'de daha uzun bir rota isteyen çiftler Assos ya da Ayvalık ile birleştirebilir: [Ayvalık ve Cunda balayı](/rehber/ayvalik-ve-cunda-balayi)

## Kimlere uygun?

Bozcaada, kalabalık ve gürültüden uzak, ada hayatının yavaş temposunu sevmek isteyen çiftlere hitap eder. Gece hayatı ya da büyük resort otel konforu arayanlar için ise sakin kalabilir; bu durumda adayı daha uzun bir rotanın bir durağı olarak planlamak iyi bir çözümdür.

## Bütçe ve planlama

Ada küçük ve konaklama sınırlı olduğu için yoğun dönemlerde fiyatlar yükselebilir. Sezon başı ya da sonu tercih etmek bütçeyi rahatlatabilir. Genel planlama için [balayı planlama rehberi](/rehber/balayi-planlama-rehberi) yazısına bakabilirsiniz.

${NOT_ULASIM}`,
    faq: [
      { q: "Bozcaada'ya nasıl gidilir?", a: "Anakaradaki iskeleden kalkan feribotlarla gidilir. Yoğun dönemlerde aracı karşıda bırakıp yaya geçmek pratik olabilir." },
      { q: "Bozcaada'da araç gerekir mi?", a: "Ada küçük olduğu için bisiklet, scooter ya da kısa taksi yolculuklarıyla gezilebilir." },
      { q: "Bozcaada balayı kaç gün olmalı?", a: "İki üç gece adayı tanımak ve dinlenmek için çoğu çifte yeterlidir." },
    ],
    services: [
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
      { label: "Balayı", href: "/kategori/balayi" },
    ],
    related: ["ayvalik-ve-cunda-balayi", "balayi-planlama-rehberi", "yurt-ici-balayi-rotalari"],
  },
];
