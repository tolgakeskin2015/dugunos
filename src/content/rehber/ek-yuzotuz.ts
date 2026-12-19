import type { Guide } from "./types";

/** 130. dalga: yurt dışı balayı rotaları 1 — Maldivler, Bali, Paris, İtalya, Yunan adaları, Dubai, Tayland, Orta Avrupa başkentleri. */
const D = "2026-12-19";

const NOT_YD = "> **Önemli:** Vize, pasaport geçerlilik süresi, giriş koşulları ve sağlık gereklilikleri ülkeye ve döneme göre değişir. Plan yapmadan önce ilgili ülkenin resmi kaynaklarından ve Dışişleri Bakanlığı'ndan güncel bilgiyi kontrol edin; seyahat sağlık sigortası yaptırmayı unutmayın.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZOTUZ: Guide[] = [
  {
    slug: "maldivler-balayi",
    title: "Maldivler Balayı Rehberi: Su Üstü Villalar ve Mercan Adaları",
    metaTitle: "Maldivler Balayı Rehberi: Ne Zaman, Nasıl, Nerede?",
    description: "Maldivler'de balayı planlayan çiftler için ada ve otel seçimi, su üstü villa mı plaj villası mı, transfer türleri, yeme içme planları, mevsimler ve aktiviteler.",
    audience: "cift",
    topic: "balayi",
    keywords: ["maldivler balayı", "maldivler su üstü villa", "maldivler ne zaman gidilir", "maldivler balayı kaç gün", "maldivler ada seçimi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Turkuaz lagünler ve su üstü villalarla Maldivler'de hayalinizdeki balayını planlamak için rehber.",
    body: `Maldivler, beyaz kumsallı küçük adaları, berrak lagünleri ve su üstü villalarıyla dünyanın en bilinen balayı rotalarındandır. Bu rotada tatilin büyük kısmı tek bir ada otelinde geçtiği için doğru adayı seçmek, balayının neredeyse tamamını belirler.

## Ada ve otel seçimi

Maldivler'de çoğu otel kendi adasının tamamını kaplar. Ada seçerken şunlara bakın:

- Havalimanına uzaklık ve transfer türü
- Ev resifinin (adanın çevresindeki mercan alanı) şnorkel için uygunluğu
- Restoran sayısı ve çeşitliliği
- Yetişkinlere yönelik mi, aile oteli mi
- Spa, dalış merkezi ve aktivite seçenekleri

## Su üstü villa mı, plaj villası mı?

Su üstü villalar lagün manzarası ve doğrudan denize iniş imkanıyla en çok tercih edilen seçenektir. Plaj villaları ise kumsala doğrudan erişim ve daha fazla gölge sunar. Bazı çiftler kalışı ikiye bölerek iki villa tipini de deneyimler.

## Transfer türleri

Adalara havalimanından sürat teknesi, deniz uçağı ya da iç hat uçuşu ile ulaşılır. Deniz uçağı manzarası etkileyicidir ama gün ışığında çalışır; geç saatte inen uçuşlarda bir gece başka bir yerde konaklamak gerekebilir. Transfer süresini ve koşullarını otelden mutlaka sorun.

## Yeme içme planı

Adada tek seçenek otel restoranları olduğu için yarım pansiyon, tam pansiyon ya da her şey dahil planlar arasındaki farkı iyi değerlendirin. Balayı paketlerinde özel akşam yemeği gibi ikramlar olabilir.

## Ne zaman gidilmeli?

Kurak dönem genellikle kış ve ilkbahar aylarını kapsar ve en yoğun sezondur. Yağışlı dönemde fiyatlar daha uygun olabilir ama kısa süreli sağanaklar görülebilir.

## Neler yapılır?

- Ev resifinde şnorkel, mercan ve renkli balıklar
- Gün batımı tekne turu
- Spa ve çift masajı
- Kum adacığında piknik
- Dalış eğitimi

## Kaç gün?

Uzun yolculuk nedeniyle en az beş altı gece önerilir. Genel bütçe planlaması için [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama) yazısına bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Maldivler'de su üstü villa mı plaj villası mı seçilmeli?", a: "Lagün manzarası ve denize doğrudan iniş için su üstü villa, kumsala erişim ve gölge için plaj villası tercih edilir. İkisini birleştirmek de mümkündür." },
      { q: "Maldivler'de adaya nasıl gidilir?", a: "Sürat teknesi, deniz uçağı ya da iç hat uçuşu ile. Deniz uçakları gündüz çalıştığı için uçuş saatinizi buna göre planlayın." },
      { q: "Maldivler balayı kaç gün olmalı?", a: "Uzun yolculuk nedeniyle en az beş altı gece önerilir." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "balayi-butcesi-planlama", "balayi-oteli-secimi"],
  },
  {
    slug: "bali-balayi",
    title: "Bali Balayı Rehberi: Pirinç Terasları, Tapınaklar ve Plajlar",
    metaTitle: "Bali Balayı Rehberi: Bölgeler ve Rota Önerisi",
    description: "Bali'de balayı planlayan çiftler için Ubud, Seminyak, Uluwatu ve Nusa Dua farkları, havuzlu villa seçimi, rota önerisi, mevsimler ve kültürel saygı ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["bali balayı", "bali villa balayı", "ubud", "bali ne zaman gidilir", "bali balayı rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Orman içi villalar, pirinç terasları ve okyanus manzaralı uçurumlarla Bali'de balayı planı.",
    body: `Bali, yemyeşil pirinç terasları, tapınakları, okyanus manzaralı uçurumları ve özel havuzlu villalarıyla hem doğa hem kültür arayan çiftler için zengin bir balayı rotasıdır. Adanın farklı bölgeleri birbirinden çok farklı deneyimler sunar.

## Hangi bölge?

- **Ubud:** Ormanlar, pirinç terasları, yoga ve sanat atölyeleri; adanın kültürel kalbi.
- **Seminyak:** Plaj kulüpleri, restoranlar ve canlı bir atmosfer.
- **Uluwatu:** Okyanusa bakan uçurumlar, gün batımı ve sörf plajları.
- **Nusa Dua:** Sakin plajlar ve büyük resort oteller.

Pek çok çift kalışını ikiye bölerek önce Ubud'da doğa ve kültür, ardından sahilde dinlenmeyi tercih eder.

## Havuzlu villa

Bali, balayı çiftlerine özel havuzlu villalarıyla bilinir. Villanın konumunu, trafiğe uzaklığı, kahvaltı ve transfer hizmetlerini önceden sorun. Ada içinde mesafeler kısa görünse de trafik nedeniyle yolculuklar uzun sürebilir.

## Neler yapılır?

- Pirinç teraslarında yürüyüş
- Tapınakları ziyaret etmek ve gün batımı törenlerini izlemek
- Şelalelere gitmek
- Yemek ya da yoga atölyesine katılmak
- Yakındaki Nusa adalarına tekne turu
- Okyanus kenarında gün batımı

## Kültürel saygı

Tapınak ziyaretlerinde omuzları ve dizleri örten kıyafetler giymek ve gerekirse sarong kullanmak beklenir. Yerel törenlere ve kurallara saygı göstermek önemlidir.

## Ne zaman gidilmeli?

Kurak dönem genellikle ilkbahar sonundan sonbahar başına kadar sürer ve en çok tercih edilen dönemdir. Yağışlı dönemde de seyahat edilebilir ama ani sağanaklar görülebilir.

## Kaç gün?

Uzun yolculuk ve farklı bölgeler nedeniyle en az bir hafta, ideal olarak on gün önerilir. Uzun uçuş için [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazısındaki ipuçlarına göz atın.

## Sağlık ve hijyen

Musluk suyu yerine şişe su tüketmek, güneş koruyucu ve sivrisinek kovucu bulundurmak önerilir. Seyahat öncesi gerekli aşılar için bir sağlık kuruluşuna danışın: [balayında sağlık ve sigorta](/rehber/balayinda-saglik-ve-sigorta)

${NOT_YD}`,
    faq: [
      { q: "Bali'de balayı için hangi bölge seçilmeli?", a: "Doğa ve kültür için Ubud, gün batımı ve uçurumlar için Uluwatu, sakin plajlar için Nusa Dua tercih edilebilir; ikisini birleştirmek yaygındır." },
      { q: "Bali balayı kaç gün olmalı?", a: "En az bir hafta, farklı bölgeleri görmek için ideal olarak on gün önerilir." },
      { q: "Bali'de tapınaklara nasıl giyinilmeli?", a: "Omuzları ve dizleri örten kıyafetler giyilmeli, gerekirse sarong kullanılmalıdır." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "balayinda-saglik-ve-sigorta", "maldivler-balayi"],
  },
  {
    slug: "paris-balayi",
    title: "Paris Balayı Rehberi: Romantik Şehirde Planlama Önerileri",
    metaTitle: "Paris Balayı Rehberi: Ne Yapılır, Nerede Kalınır?",
    description: "Paris'te balayı yapacak çiftler için konaklama semtleri, müzeler, Seine nehri, romantik akşamlar, günübirlik geziler, ulaşım, mevsim ve bütçe ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["paris balayı", "paris'te ne yapılır", "paris balayı otel", "paris romantik yerler", "paris balayı kaç gün"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kafeleri, müzeleri ve nehir kenarı yürüyüşleriyle Paris'te romantik bir şehir balayı planı.",
    body: `Paris, kafeleri, müzeleri, nehir kenarı yürüyüşleri ve ışıl ışıl akşamlarıyla şehir balayı denince ilk akla gelen yerlerden biridir. Deniz tatili yerine sanat, mimari ve yemek kültürü arayan çiftler için zengin bir program sunar.

## Nerede kalınır?

- **Le Marais:** Tarihi sokaklar, butikler ve kafeler.
- **Saint-Germain-des-Prés:** Edebi kafeler ve şık bir atmosfer.
- **Montmartre:** Sanatçı semti havası ve şehir manzarası.
- **Eyfel Kulesi çevresi:** Manzaralı oteller ve nehre yakınlık.

Metro durağına yakın bir otel seçmek, şehirde gezmeyi çok kolaylaştırır.

## Neler yapılır?

- Eyfel Kulesi'ni gün batımında ve akşam ışıklarıyla görmek
- Louvre ve Orsay gibi müzeleri gezmek
- Seine nehrinde tekne turu
- Montmartre'ın dik sokaklarında yürüyüş
- Bir kafede uzun bir kahvaltı ve fırın lezzetleri
- Lüksemburg Bahçeleri'nde piknik

## Günübirlik geziler

Versailles Sarayı, Giverny'deki bahçeler ya da yakın şato rotaları şehir programına güzel bir mola sağlar.

## İpuçları

- Popüler müzeler için biletleri önceden çevrim içi almak sırada beklemeyi azaltır.
- Kalabalık alanlarda yankesicilere karşı dikkatli olun.
- Rahat yürüyüş ayakkabısı Paris'te en önemli valiz parçasıdır.
- Restoranlarda akşam yemeği için rezervasyon yapmak iyi olur.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, şehri yürüyerek gezmek için en keyifli dönemlerdir. Yaz kalabalık ve sıcak olabilir; kışın ise yılbaşı süslemeleri ayrı bir atmosfer yaratır.

## Kaç gün?

Dört beş gece, şehrin öne çıkan noktalarını acele etmeden görmek için yeterlidir. Avrupa'da birkaç şehri birleştirmek isterseniz [Orta Avrupa balayı](/rehber/orta-avrupa-balayi) yazısına göz atabilirsiniz.

## Bütçe

Şehir balayılarında konaklama, müze biletleri ve yemek en büyük kalemlerdir. Plan için [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama) yazısına bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Paris'te balayı için hangi semtte kalınmalı?", a: "Le Marais, Saint-Germain ve Montmartre romantik atmosferleriyle sık tercih edilir; metroya yakınlık önemlidir." },
      { q: "Paris balayı kaç gün olmalı?", a: "Dört beş gece şehrin öne çıkan noktalarını görmek için yeterlidir." },
      { q: "Paris'te müze biletleri önceden alınmalı mı?", a: "Popüler müzeler için çevrim içi önceden bilet almak sırada beklemeyi azaltır." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "orta-avrupa-balayi", "italya-balayi"],
  },
  {
    slug: "italya-balayi",
    title: "İtalya Balayı Rehberi: Roma, Floransa, Venedik ve Sahiller",
    metaTitle: "İtalya Balayı Rehberi: Rota ve Planlama",
    description: "İtalya'da balayı planlayan çiftler için Roma, Floransa, Venedik ve Amalfi kıyısı rotası, şehirler arası tren yolculuğu, konaklama, yemek kültürü ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["italya balayı", "italya balayı rotası", "venedik balayı", "amalfi balayı", "roma floransa venedik turu"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tarihi şehirler, kanallar ve kıyı köyleriyle İtalya'da çok duraklı bir balayı rotası.",
    body: `İtalya, tarihi şehirleri, sanat eserleri, kanalları, kıyı köyleri ve mutfağıyla balayında birkaç farklı deneyimi tek bir rotada birleştirmek isteyen çiftler için çok uygundur. Şehirler arasındaki hızlı tren bağlantıları çok duraklı bir planı kolaylaştırır.

## Klasik rota

- **Roma:** Antik kalıntılar, meydanlar ve çeşmeler.
- **Floransa:** Rönesans sanatı, köprüler ve Toskana manzaraları.
- **Venedik:** Kanallar, gondollar ve dar sokaklar.
- **Amalfi kıyısı ya da Cinque Terre:** Renkli kıyı köyleri ve deniz manzarası.

İki haftadan kısa bir balayında üç durak, acele etmeden gezmek için idealdir.

## Şehirler arası ulaşım

İtalya'da büyük şehirler arasında hızlı trenler sık sefer yapar. Biletleri önceden almak genellikle daha avantajlıdır. Kıyı köylerine ulaşım için bölgesel trenler, otobüsler ya da feribotlar kullanılır.

## Neler yapılır?

- Roma'da tarihi meydanlarda akşam yürüyüşü
- Floransa'da müzeler ve gün batımında şehir manzarası
- Venedik'te gondol turu ve kanallar arasında kaybolmak
- Toskana'da bağ ve köy gezisi
- Kıyı köylerinde tekne turu ve deniz keyfi
- Yemek kursuna katılmak

## Yemek kültürü

Turistik meydanlardan biraz uzaklaşmak, daha samimi ve yerel restoranları keşfetmenizi sağlar. Öğle ve akşam yemeği saatleri ülkemizden farklı olabilir; restoranların açık olduğu saatleri kontrol edin.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, şehir gezileri için en keyifli dönemlerdir. Yaz sıcak ve kalabalıktır ama kıyı rotaları için uygundur.

## Kaç gün?

On ila on dört gün, üç dört durağı rahatça görmek için idealdir. Daha kısa bir plan için iki şehir yeterlidir.

## Konaklama

Tarihi merkezlere yakın küçük oteller yürüyerek gezmeyi kolaylaştırır. Venedik'te bavulla köprülerden geçeceğinizi unutmayın; hafif valiz büyük kolaylık sağlar: [balayı valizi listesi](/rehber/balayi-valizi-listesi)

${NOT_YD}`,
    faq: [
      { q: "İtalya balayı için en iyi rota hangisi?", a: "Roma, Floransa ve Venedik klasik rotadır; deniz isteyenler Amalfi kıyısı ya da Cinque Terre'yi ekleyebilir." },
      { q: "İtalya'da şehirler arası nasıl gezilir?", a: "Büyük şehirler arasında hızlı trenler en pratik seçenektir; biletleri önceden almak avantajlı olabilir." },
      { q: "İtalya balayı kaç gün olmalı?", a: "Üç dört durak için on ila on dört gün idealdir." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "paris-balayi", "yunan-adalari-balayi"],
  },
  {
    slug: "yunan-adalari-balayi",
    title: "Yunan Adaları Balayı Rehberi: Santorini, Mikonos ve Ötesi",
    metaTitle: "Yunan Adaları Balayı Rehberi",
    description: "Yunan adalarında balayı için Santorini, Mikonos, Naksos, Milos ve Girit farkları, ada hoplama rotası, feribotlar, konaklama, mevsimler ve kalabalıktan kaçma ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["yunan adaları balayı", "santorini balayı", "mikonos balayı", "ada hoplama rotası", "yunan adaları feribot"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Beyaz evler, mavi kubbeler ve ada hoplama rotalarıyla Yunan adalarında balayı planlama rehberi.",
    body: `Yunan adaları, beyaz badanalı evleri, mavi kubbeleri, berrak koyları ve gün batımlarıyla balayı çiftlerinin listesinde üst sıralarda yer alır. Her adanın farklı bir karakteri olduğu için iki üç adayı birleştiren bir rota, balayını zenginleştirir.

## Hangi ada?

- **Santorini:** Kaldera manzarası, gün batımı ve uçurum kenarı oteller; romantizmin simgesi.
- **Mikonos:** Canlı gece hayatı, şık plajlar ve hareketli sokaklar.
- **Naksos ve Paros:** Daha sakin, uzun plajlar ve köy havası.
- **Milos:** Farklı kaya oluşumları ve saklı koylarıyla tekne turlarına uygun.
- **Girit:** Büyük bir ada; doğa, tarih ve plajları bir arada sunar.

## Ada hoplama

Adalar arasında feribotlarla geçilir. Yaz aylarında seferler sıktır ama hava koşulları nedeniyle gecikmeler olabilir. Feribot saatlerini ve süreleri önceden kontrol edin, dönüş uçuşunuzdan önceki günü ada değiştirmeye ayırmamaya çalışın.

## Konaklama

Santorini'de kaldera manzaralı ve özel jakuzili odalar en çok tercih edilen seçeneklerdir ancak yoğun dönemde erken rezervasyon gerekir. Merdivenli yollar nedeniyle bavul taşımayı ve otele ulaşımı sorun.

## Neler yapılır?

- Kalderada gün batımını izlemek
- Koylarda tekne turu
- Plajlarda dinlenmek
- Ada köylerinde yürüyüş ve yerel lezzetler
- Tarihi alanları gezmek

## Kalabalıktan kaçmak

Gün batımı noktaları çok kalabalık olabilir. Gün batımını otel terasından ya da daha sakin bir köyden izlemek, sabah erken saatlerde gezmek ve sezon başı veya sonunu tercih etmek daha huzurlu bir deneyim sağlar.

## Ne zaman gidilmeli?

Haziran başı ve eylül, deniz ile kalabalık arasında iyi bir denge sunar. Temmuz ve ağustos en yoğun dönemdir. Kışın birçok işletme kapalı olabilir.

## Kaç gün?

Bir hafta ile on gün, iki üç adayı rahatça görmek için yeterlidir. Kaş'tan Meis'e kısa bir geçiş gibi yakın ada fikirleri için [Kaş ve Kalkan balayı](/rehber/kas-ve-kalkan-balayi) yazısına da bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Balayı için hangi Yunan adası en uygun?", a: "Romantizm ve gün batımı için Santorini, sakinlik için Naksos ve Paros, tekne turları için Milos tercih edilir. Birkaç adayı birleştirmek yaygındır." },
      { q: "Yunan adaları arasında nasıl geçilir?", a: "Feribotlarla geçilir. Hava koşulları nedeniyle gecikmeler olabileceği için saatleri önceden kontrol edin." },
      { q: "Yunan adalarına ne zaman gidilmeli?", a: "Haziran başı ve eylül, deniz ile kalabalık arasında iyi bir denge sunar." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "italya-balayi", "balayi-oteli-secimi"],
  },
  {
    slug: "dubai-balayi",
    title: "Dubai Balayı Rehberi: Lüks Oteller, Çöl ve Şehir Manzarası",
    metaTitle: "Dubai Balayı Rehberi: Ne Zaman Gidilir, Ne Yapılır?",
    description: "Dubai'de balayı planlayan çiftler için otel bölgeleri, çöl safarisi, şehir manzaraları, alışveriş, plajlar, kültürel kurallar ve en uygun mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["dubai balayı", "dubai balayı otelleri", "dubai çöl safarisi", "dubai ne zaman gidilir", "dubai'de ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Gökdelenler, çöl turları ve plaj otelleriyle Dubai'de şehir ve deniz balayını birleştirme rehberi.",
    body: `Dubai, gökdelenleri, lüks otelleri, çöl turları ve plajlarıyla şehir ile deniz tatilini birleştiren bir balayı rotasıdır. Görece kısa uçuş süresi, uzun yolculuk yapmadan farklı bir deneyim isteyen çiftler için avantaj sağlar.

## Nerede kalınır?

- **Downtown:** Şehrin simge yapılarına ve büyük alışveriş merkezlerine yakınlık.
- **Dubai Marina:** Deniz kenarında gökdelenler, restoranlar ve yürüyüş yolu.
- **Palm Jumeirah:** Plajlı resort oteller.
- **Eski Dubai:** Geleneksel çarşılar ve tarihi semtler.

## Neler yapılır?

- Şehrin en yüksek binalarından manzara izlemek
- Çöl safarisi ve gün batımında kum tepeleri
- Geleneksel çarşılarda baharat ve altın pazarlarını gezmek
- Dubai Creek'te geleneksel teknelerle karşıya geçmek
- Plajlarda ve otel havuzlarında dinlenmek
- Akşam gösterileri ve fıskiye şovlarını izlemek

## Kültürel kurallar

Kamusal alanlarda ölçülü giyinmek, ibadet yerlerinde örtünme kurallarına uymak ve kamusal alanda aşırı yakınlık göstermekten kaçınmak beklenir. Ramazan ayında farklı kurallar uygulanabilir. Güncel kuralları gitmeden önce kontrol edin.

## Ne zaman gidilmeli?

Kasım ile mart arası, hava sıcaklığının görece ılıman olduğu ve dış mekan aktivitelerinin keyifli olduğu dönemdir. Yaz ayları çok sıcak geçer; bu dönemde günün büyük kısmı kapalı mekanlarda geçebilir.

## Kaç gün?

Dört beş gece, şehir, çöl ve plajı birleştirmek için yeterlidir. Aktarmalı uzun bir rotanın durağı olarak da kullanılabilir.

## İpuçları

- Çöl safarisinde güneş kremi, şapka ve rahat kıyafet alın.
- Şehir içi ulaşımda metro ve taksiler pratiktir.
- Bazı restoran ve mekanlarda kıyafet kuralı olabilir.

Valiz hazırlığı için [balayı valizi listesi](/rehber/balayi-valizi-listesi) yazısına bakabilirsiniz.

## Kimlere uygun?

Lüks konaklama, alışveriş, şehir manzaraları ve deniz keyfini birlikte isteyen çiftlere uygundur. Daha doğal ve sakin bir balayı arayanlar için ise [Maldivler balayı](/rehber/maldivler-balayi) gibi ada rotaları daha uygun olabilir.

${NOT_YD}`,
    faq: [
      { q: "Dubai balayı için en uygun dönem hangisi?", a: "Kasım ile mart arası, havanın görece ılıman olduğu ve dış mekan aktivitelerinin keyifli olduğu dönemdir." },
      { q: "Dubai'de kıyafet kuralı var mı?", a: "Kamusal alanlarda ölçülü giyinmek ve ibadet yerlerinde kurallara uymak beklenir. Güncel kuralları gitmeden önce kontrol edin." },
      { q: "Dubai balayı kaç gün olmalı?", a: "Dört beş gece şehir, çöl ve plajı birleştirmek için yeterlidir." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "maldivler-balayi", "balayi-valizi-listesi"],
  },
  {
    slug: "tayland-balayi",
    title: "Tayland Balayı Rehberi: Adalar, Tapınaklar ve Uzak Doğu",
    metaTitle: "Tayland Balayı Rehberi: Phuket, Krabi ve Ötesi",
    description: "Tayland'da balayı planlayan çiftler için Bangkok, Phuket, Krabi ve Koh Samui farkları, ada rotası, mevsimler, kültürel kurallar, sağlık ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["tayland balayı", "phuket balayı", "krabi balayı", "koh samui", "tayland ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kireçtaşı kayalıkları, turkuaz denizi ve tapınaklarıyla Tayland'da çok duraklı bir balayı planı.",
    body: `Tayland, kireçtaşı kayalıklarıyla çevrili koyları, tropik adaları, tapınakları ve sokak lezzetleriyle macera ile dinlenmeyi birleştirmek isteyen çiftler için heyecan verici bir balayı rotasıdır.

## Bölgeler

- **Bangkok:** Tapınaklar, pazarlar, nehir kenarı ve canlı şehir hayatı. Rotanın ilk ya da son durağı olarak iyi bir seçimdir.
- **Phuket:** Plajlar, otel seçenekleri ve çevre adalara tekne turları.
- **Krabi:** Kireçtaşı kayalıkları, sakin koylar ve tırmanış rotaları.
- **Koh Samui:** Körfezdeki sakin ada, resort oteller.
- **Chiang Mai:** Kuzeyde dağlar, tapınaklar ve kültürel deneyimler.

## Rota önerisi

On ila on dört günlük bir balayında Bangkok'ta iki üç gün, ardından Krabi ya da Phuket'te ve bir adada dinlenmek dengeli bir plan olur. Andaman Denizi ve Tayland Körfezi'nin farklı mevsim düzenleri olduğunu unutmayın.

## Neler yapılır?

- Ada turları ve şnorkel
- Tapınak ziyaretleri
- Tay yemek kursuna katılmak
- Gece pazarlarını gezmek
- Geleneksel masaj ve spa
- Gün batımında tekne turu

## Kültürel kurallar

Tapınaklarda omuz ve dizleri örten kıyafetler giyilir ve ayakkabılar çıkarılır. Kraliyet ailesine ve dini sembollere saygı göstermek önemlidir.

## Ne zaman gidilmeli?

Kurak dönem genellikle kış aylarını kapsar ve en çok tercih edilen dönemdir. Yağışlı mevsim bölgeye göre farklı aylara denk gelir; gideceğiniz kıyıya göre hava durumunu araştırın.

## Sağlık

Şişe su tüketmek, sivrisinek kovucu kullanmak ve güneşten korunmak önemlidir. Seyahat öncesi aşı ve sağlık önerileri için bir sağlık kuruluşuna danışın: [balayında sağlık ve sigorta](/rehber/balayinda-saglik-ve-sigorta)

## Kaç gün?

Uzun uçuş nedeniyle en az on gün önerilir. Uzak doğu rotalarını karşılaştırmak için [Bali balayı](/rehber/bali-balayi) yazısına da bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Tayland balayı için hangi bölge seçilmeli?", a: "Şehir için Bangkok, plaj ve tekne turları için Phuket ve Krabi, sakin ada için Koh Samui tercih edilebilir; birkaç bölgeyi birleştirmek yaygındır." },
      { q: "Tayland'a ne zaman gidilmeli?", a: "Kurak dönem genellikle kış aylarıdır. Yağışlı mevsim kıyıya göre değiştiği için gideceğiniz bölgeyi araştırın." },
      { q: "Tayland balayı kaç gün olmalı?", a: "Uzun uçuş nedeniyle en az on gün önerilir." },
    ],
    services: SERVIS,
    related: ["bali-balayi", "yurt-disi-balayi-planlama", "balayinda-saglik-ve-sigorta"],
  },
  {
    slug: "orta-avrupa-balayi",
    title: "Orta Avrupa Balayı Rehberi: Prag, Viyana ve Budapeşte",
    metaTitle: "Prag, Viyana, Budapeşte Balayı Rotası",
    description: "Prag, Viyana ve Budapeşte'yi birleştiren balayı rotası için şehirler arası tren yolculuğu, her şehirde yapılacaklar, konaklama, mevsimler ve bütçe ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["prag balayı", "viyana balayı", "budapeşte balayı", "orta avrupa turu", "avrupa şehir balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tarihi köprüleri, sarayları ve nehir manzaralarıyla Orta Avrupa'nın üç başkentinde balayı rotası.",
    body: `Prag, Viyana ve Budapeşte, birbirine trenle birkaç saat mesafede olan, tarihi dokusu, saray ve köprüleriyle masalsı bir atmosfer sunan üç başkenttir. Şehir balayını farklı duraklarla zenginleştirmek isteyen çiftler için çok uygun bir rotadır.

## Prag

Eski Şehir Meydanı, Karl Köprüsü ve şato bölgesi Prag'ın simgeleridir. Sabah erken saatlerde köprüde yürümek kalabalıktan uzak, romantik bir deneyim sunar. Dar Arnavut kaldırımlı sokaklar yürüyerek keşfetmeye çok uygundur.

## Viyana

Saraylar, müzeler, klasik müzik konserleri ve tarihi kahvehaneleriyle Viyana daha zarif ve sakin bir atmosfere sahiptir. Bir akşamı konser ya da opera gösterisine ayırmak balayına özel bir an katar.

## Budapeşte

Tuna Nehri'nin iki yakasına kurulu Budapeşte, gece ışıklandırılan parlamento binası, köprüleri ve termal kaplıcalarıyla bilinir. Akşam nehir turu ve kaplıcada bir gün rotanın en keyifli anlarından olabilir.

## Şehirler arası ulaşım

Üç şehir arasında doğrudan tren ve otobüs seferleri bulunur. Tren yolculukları hem rahat hem de manzaralıdır. Biletleri önceden almak çoğu zaman avantajlıdır.

## Rota önerisi

Yaklaşık on günlük bir balayında her şehre üç gece ayırmak dengeli bir plan olur. Uçuş seçeneklerinize göre rotayı Prag'dan ya da Budapeşte'den başlatabilirsiniz.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, şehirleri yürüyerek gezmek için en keyifli dönemlerdir. Aralık ayında kurulan yılbaşı pazarları kış balayı için büyüleyici bir atmosfer yaratır ama hava soğuk olur: [kış balayı fikirleri](/rehber/kis-balayi-fikirleri)

## İpuçları

- Para birimleri şehirden şehre farklı olabilir; kart ve nakit planınızı buna göre yapın.
- Tarihi merkezlere yakın konaklama yürüyerek gezmeyi kolaylaştırır.
- Rahat ayakkabı ve katmanlı kıyafet alın.

## Kimlere uygun?

Tarih, mimari, müzik ve kafe kültürünü seven çiftler için idealdir. Tek bir şehir isteyenler için [Paris balayı](/rehber/paris-balayi) yazısına da göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Prag, Viyana ve Budapeşte arasında nasıl gezilir?", a: "Şehirler arasında doğrudan tren ve otobüs seferleri vardır; tren yolculukları rahat ve manzaralıdır." },
      { q: "Bu rota için kaç gün gerekir?", a: "Her şehre üç gece ayıran yaklaşık on günlük bir plan dengeli olur." },
      { q: "Orta Avrupa'ya ne zaman gidilmeli?", a: "İlkbahar ve sonbahar en keyifli dönemlerdir; aralıktaki yılbaşı pazarları da kış için büyüleyicidir." },
    ],
    services: SERVIS,
    related: ["paris-balayi", "kis-balayi-fikirleri", "yurt-disi-balayi-planlama"],
  },
];
