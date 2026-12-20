import type { Guide } from "./types";

/** 157. dalga: yurt dışı balayı rotaları 5 — Özbekistan, Tunus, safari, New York, Hindistan, Filipinler, Bora Bora, Küba. */
const D = "2026-12-19";

const NOT_YD = "> **Önemli:** Vize, pasaport ya da kimlikle giriş koşulları, geçerlilik süreleri ve sağlık gereklilikleri ülkeye ve döneme göre değişir. Plan yapmadan önce ilgili ülkenin resmi kaynaklarından ve Dışişleri Bakanlığı'ndan güncel bilgiyi kontrol edin; seyahat sağlık sigortası yaptırmayı unutmayın.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZELLIYEDI: Guide[] = [
  {
    slug: "ozbekistan-balayi",
    title: "Özbekistan Balayı Rehberi: Semerkant, Buhara ve Hive",
    metaTitle: "Özbekistan Balayı: Semerkant, Buhara, Hive Rotası",
    description: "Özbekistan'da balayı için Semerkant'ın mavi kubbeleri, Buhara'nın tarihi çarşıları, Hive'nin sur içi şehri, ulaşım, mevsimler ve rota önerisi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["özbekistan balayı", "semerkant balayı", "buhara gezisi", "hive", "ipek yolu balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "İpek Yolu'nun masalsı şehirlerinde, ortak kültürün izinde bir balayı.",
    body: `Özbekistan, İpek Yolu'nun tarihi şehirleri, çini kaplı medreseleri ve sıcak misafirperverliğiyle son yıllarda Türk çiftlerin ilgisini çeken bir rotadır. Ortak tarih, benzer mutfak ve dil yakınlığı, gezinin rahat geçmesine yardımcı olur. Plaj yerine kültür ve tarih odaklı bir balayı isteyenlere hitap eder.

## Semerkant

Registan Meydanı'nı çevreleyen üç büyük medrese, ülkenin en etkileyici manzarasıdır. Akşam ışıklandırmasıyla meydan romantik bir atmosfere bürünür. Şah-ı Zinde türbeler topluluğunun mavi çinileri ve Bibi Hanım Camii de rotada mutlaka yer almalıdır.

## Buhara

Buhara, yürüyerek gezilebilen sakin tarihi merkeziyle bilinir. Kubbeli çarşılar, eski medreseler ve havuz başındaki çayhaneler, akşamüstü yürüyüşleri için idealdir. Tarihi bir konakta konaklamak deneyimi daha da özel kılar.

## Hive

Surlarla çevrili iç kalesiyle Hive, açık hava müzesi gibidir. Dar sokaklar, minareler ve kerpiç yapılar, adeta zamanda yolculuk hissi verir. Gün batımında surların üzerinden şehri izlemek unutulmaz bir andır.

## Ulaşım ve rota

Başkent Taşkent'ten başlayıp hızlı tren ile Semerkant ve Buhara'ya geçmek yaygın bir plandır. Hive'ye ulaşmak için iç hat uçuşu ya da uzun bir kara yolculuğu gerekir. Bir haftalık bir rota, ana şehirleri rahatça görmek için yeterlidir.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar en uygun dönemlerdir. Yaz aylarında sıcaklık çok yüksek olabilir, kışın ise hava soğuktur.

## Kültür ve mutfak

Pilav, mantı, şaşlık ve taze ekmek Özbek sofrasının temelidir. Dini mekânlarda omuzları ve dizleri kapatan kıyafetler tercih edin.

## Bütçe ve konaklama

Özbekistan, birçok Avrupa rotasına göre daha uygun maliyetli bir destinasyon olarak bilinir. Tarihi şehirlerde butik oteller ve geleneksel avlulu konaklar yaygındır; balayı için sessiz bir avluya bakan oda talep etmek deneyimi güzelleştirir.

## Kimlere uygun?

Tarih, mimari ve yerel mutfakla ilgilenen, yürümekten keyif alan ve kalabalık turizm bölgelerinden uzak durmak isteyen çiftler için idealdir. Deniz ve plaj beklentisi olanlar Özbekistan'ı başka bir rotayla birleştirebilir.

${NOT_YD}`,
    faq: [
      { q: "Özbekistan balayı için uygun mu?", a: "Tarih ve kültür seven çiftler için oldukça uygundur. Plaj tatili arayanlar için ise farklı bir rota düşünmek gerekebilir." },
      { q: "Özbekistan'da kaç gün kalınmalı?", a: "Semerkant, Buhara ve Hive'yi görmek için yaklaşık bir hafta yeterlidir." },
      { q: "Özbekistan'a vize gerekir mi?", a: "Giriş koşulları dönemsel olarak değişebilir. Seyahatten önce resmi kaynaklardan güncel bilgiyi kontrol edin." },
    ],
    services: SERVIS,
    related: ["azerbaycan-baku-balayi", "gurcistan-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "tunus-balayi",
    title: "Tunus Balayı Rehberi: Sidi Bou Said, Kartaca ve Sahra",
    metaTitle: "Tunus Balayı: Sidi Bou Said, Kartaca, Cerbe ve Sahra",
    description: "Tunus'ta balayı için mavi beyaz Sidi Bou Said, antik Kartaca, Cerbe Adası'nın plajları, Sahra çölü turu, mevsimler ve kültürel ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["tunus balayı", "sidi bou said", "kartaca", "cerbe adası", "sahra çölü turu"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Akdeniz kıyısı, antik kentler ve çöl macerasını bir arada sunan rota.",
    body: `Tunus, Akdeniz plajlarını, antik kentleri ve Sahra çölünü tek bir rotada birleştiren bir Kuzey Afrika ülkesidir. Mavi beyaz evleri, renkli çarşıları ve tarihi zenginliğiyle hem dinlendirici hem keşif dolu bir balayı sunar. Fas'a göre daha az kalabalık olması da bazı çiftler için avantajdır.

## Sidi Bou Said

Başkent Tunus'a yakın bu tepe köyü, mavi kapıları ve beyaz duvarlarıyla ülkenin en fotojenik yeridir. Denize bakan kafelerde nane çayı içerek gün batımını izlemek balayının romantik anlarından biri olur.

## Kartaca ve Medine

Antik Kartaca'nın kalıntıları, Akdeniz tarihine meraklı çiftler için önemli bir duraktır. Tunus Medinesi'nin dar sokakları ve çarşıları ise el sanatları ve baharat alışverişi için idealdir.

## Cerbe ve plajlar

Cerbe Adası ve Hammamet gibi sahil bölgeleri, uzun kumsalları ve tatil köyleriyle dinlenme odaklı bir balayı için uygundur.

## Sahra çölü

Güneydeki çöl bölgelerinde deve turu, kum tepelerinde gün batımı ve çöl kampında yıldızlı bir gece, balayına macera katar. Bazı bölgelerde ünlü film setlerinin kalıntıları da ziyaret edilebilir.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar hem sahil hem çöl için en dengeli dönemlerdir. Yaz aylarında çöl turları çok sıcak olabilir.

## Kültürel ipuçları

Tunus misafirperver bir ülkedir. Çarşılarda pazarlık yaygındır. Dini mekânlarda ve kırsalda örtülü kıyafet tercih edin, insanların fotoğrafını çekmeden önce izin isteyin.

## Rota önerisi

Başkentte iki gün geçirip Sidi Bou Said ve Kartaca'yı gezdikten sonra güneye inerek çöl turuna katılmak, ardından Cerbe ya da Hammamet'te birkaç gün dinlenmek dengeli bir plandır. Uzun kara yolculukları için şoförlü araç ya da organize tur tercih edilebilir.

## Kimlere uygun?

Akdeniz iklimini seven, tarih ile deniz tatilini birleştirmek isteyen ve çöl deneyimini merak eden çiftler için uygundur. Kısa uçuş süresi, uzun yolculuktan kaçınanlar için de avantajdır.

${NOT_YD}`,
    faq: [
      { q: "Tunus balayı için nasıl bir yer?", a: "Plaj, tarih ve çölü bir arada sunar. Farklı deneyimleri tek tatilde yaşamak isteyen çiftlere uygundur." },
      { q: "Tunus'ta kaç gün kalınmalı?", a: "Sahil ve şehir için birkaç gün, çöl turuyla birlikte yaklaşık bir hafta önerilir." },
      { q: "Tunus güvenli mi?", a: "Seyahatten önce Dışişleri Bakanlığı'nın güncel seyahat uyarılarını kontrol edin ve tanınmış tur şirketleriyle çalışın." },
    ],
    services: SERVIS,
    related: ["fas-balayi", "kizildeniz-misir-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "safari-balayi-kenya-tanzanya",
    title: "Safari Balayı Rehberi: Kenya, Tanzanya ve Zanzibar Kombinasyonu",
    metaTitle: "Safari Balayı: Kenya ve Tanzanya'da Vahşi Yaşam Turu",
    description: "Kenya ve Tanzanya'da safari balayı için Masai Mara, Serengeti, Ngorongoro, büyük göç dönemi, safari türleri, sağlık hazırlığı ve Zanzibar ile birleştirme.",
    audience: "cift",
    topic: "balayi",
    keywords: ["safari balayı", "kenya safari", "tanzanya safari", "serengeti", "masai mara"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Vahşi doğayla iç içe, ömür boyu unutulmayacak bir safari balayı.",
    body: `Safari balayı, aslanları, filleri ve zürafaları doğal ortamlarında izleme fırsatı sunan, hayat boyu unutulmayacak bir deneyimdir. Kenya ve Tanzanya, Afrika'nın en bilinen safari rotalarıdır. Safariyi ardından birkaç günlük bir plaj tatiliyle tamamlamak, hem macera hem dinlenme isteyen çiftler için ideal bir kombinasyondur.

## Masai Mara (Kenya)

Geniş savanları ve zengin hayvan popülasyonuyla Masai Mara, en bilinen safari bölgelerinden biridir. Belirli aylarda gerçekleşen büyük göç, nehir geçişleriyle doğanın en etkileyici gösterilerinden birini sunar.

## Serengeti ve Ngorongoro (Tanzanya)

Serengeti, uçsuz bucaksız ovalarıyla Masai Mara'nın devamı niteliğindedir. Ngorongoro Krateri ise sınırlı bir alanda yoğun vahşi yaşam izleme imkânı sunar.

## Safari türleri

Açık üstlü araçlarla yapılan oyun sürüşleri en yaygın seçenektir. Sıcak hava balonuyla gün doğumunda savanın üzerinde süzülmek, balayına özel romantik bir deneyim olabilir. Çadır kamplar lüksten sadeye farklı seçenekler sunar.

## Zanzibar ile birleştirme

Tanzanya safarisinin ardından kısa bir uçuşla Zanzibar'a geçip beyaz kumlu plajlarda dinlenmek popüler bir plandır. Zanzibar için ayrı rehberimize bakabilirsiniz.

## Sağlık ve hazırlık

Bölgeye özel aşılar ve sıtma önlemleri gerekebilir. Seyahatten haftalar önce bir sağlık kuruluşuna ya da seyahat sağlığı merkezine danışın. Nötr renkli, katmanlı kıyafetler, şapka ve dürbün safari çantasının temelidir.

## Ne zaman gidilmeli?

Kurak dönemler hayvan izlemek için genellikle en uygun zamandır. Büyük göçün zamanlaması yıldan yıla değişir; tur şirketinizle planlayın.

## Bütçe planlaması

Safari kampları, park giriş ücretleri ve iç hat uçuşları nedeniyle safari balayının maliyeti çoğu plaj tatilinden yüksek olabilir. Kamp seçimini ve safari gün sayısını bütçenize göre ayarlayın, tanınmış ve lisanslı tur şirketleriyle çalışın.

## Kimlere uygun?

Doğa ve fotoğraf tutkunu, erken kalkmaktan çekinmeyen ve macera arayan çiftler için eşsiz bir deneyimdir. Dinlenme ihtiyacını plaj ayağıyla dengelemek balayını tamamlar.

${NOT_YD}`,
    faq: [
      { q: "Safari balayı ne kadar sürer?", a: "Safari için birkaç gün, plaj eklenirse toplamda on gün civarı yaygın bir plandır." },
      { q: "Safari için aşı gerekir mi?", a: "Bölgeye göre bazı aşılar ve önlemler gerekebilir. Mutlaka seyahatten önce bir sağlık kuruluşuna danışın." },
      { q: "Kenya mı Tanzanya mı?", a: "İkisi de çok iyi safari deneyimi sunar. Zanzibar ile birleştirmek istiyorsanız Tanzanya, kısa ve yoğun bir safari için Kenya sık tercih edilir." },
    ],
    services: SERVIS,
    related: ["zanzibar-balayi", "mauritius-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "new-york-balayi",
    title: "New York Balayı Rehberi: Şehir Işıkları ve Romantik Anlar",
    metaTitle: "New York Balayı: Manhattan, Central Park ve Brooklyn",
    description: "New York'ta balayı için Manhattan'ın simge noktaları, Central Park, Brooklyn Köprüsü, gece manzaraları, mevsimler, ulaşım ve şehir balayı ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["new york balayı", "amerika balayı", "manhattan", "central park", "şehir balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Hiç uyumayan şehirde enerjik ve romantik bir şehir balayı.",
    body: `New York, müzeleri, gösterileri, parkları ve gökdelen manzaralarıyla şehir hayatını seven çiftler için eşsiz bir balayı rotasıdır. Her köşesi bir filmi hatırlatan şehir, enerjik bir tempo sunar. Plaj tatili yerine yürüyüş, keşif ve kültür dolu bir balayı isteyenlere hitap eder.

## Manhattan

Times Meydanı'nın ışıkları, Beşinci Cadde'deki mağazalar ve gökdelenlerin seyir terasları ilk ziyaretin olmazsa olmazlarıdır. Gün batımında bir seyir terasından şehri izlemek romantik bir an sunar.

## Central Park

Şehrin ortasındaki bu dev park, bisiklet turu, göl kenarında kayık gezisi ve piknik için idealdir. Mevsime göre renk değiştiren park, her dönemde farklı bir güzellik sunar.

## Brooklyn

Brooklyn Köprüsü'nde yürümek ve karşı yakadan Manhattan silüetini izlemek şehrin en bilinen deneyimlerindendir. Brooklyn'in mahalleleri, kafeleri ve pazarları daha sakin bir gün için uygundur.

## Kültür ve gösteriler

Dünyaca ünlü müzeler, sanat galerileri ve Broadway gösterileri akşam programını zenginleştirir. Popüler gösteriler için biletleri önceden ayırtın.

## Ulaşım

Metro, şehirde dolaşmanın en pratik yoludur. Mahalleler arası yürümek de şehri tanımanın keyifli bir yoludur; rahat ayakkabı şarttır.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar ılıman havasıyla en rahat dönemlerdir. Aralık ayı ise şehir yılbaşı süslemeleriyle büyülü bir atmosfere bürünür ama hava soğuktur.

## Romantik fikirler

Bir akşam nehir üzerinde gün batımı teknesi, sabah erken saatlerde Central Park'ta kahve yürüyüşü ya da gökdelenlerin arasındaki bir çatı restoranında akşam yemeği, şehir balayını özel kılan anlardır. Brooklyn'deki küçük kafeler ve kitapçılar da sakin bir öğleden sonra için iyi bir kaçış sunar.

## Kimlere uygun?

Şehir hayatını, müzeleri, gösterileri ve yeme içme kültürünü seven, yoğun tempodan yorulmayan çiftler için idealdir. Dinlenmek isteyenler New York'u bir plaj durağıyla birleştirebilir.

${NOT_YD}`,
    faq: [
      { q: "New York balayı için kaç gün gerekir?", a: "Ana noktaları görmek için en az beş altı gün önerilir. Daha sakin bir tempo için bir hafta ayırabilirsiniz." },
      { q: "Amerika'ya vize gerekir mi?", a: "Türk vatandaşları için vize başvurusu ve randevu süreçleri uzun sürebilir. Balayı planlamadan çok önce resmi kaynaklardan bilgi alın." },
      { q: "New York pahalı mı?", a: "Konaklama ve yemek giderleri yüksek olabilir. Bütçenizi önceden planlamak ve ücretsiz etkinlikleri değerlendirmek yardımcı olur." },
    ],
    services: SERVIS,
    related: ["londra-balayi", "paris-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "hindistan-balayi",
    title: "Hindistan Balayı Rehberi: Rajasthan Sarayları, Kerala ve Goa",
    metaTitle: "Hindistan Balayı: Rajasthan, Kerala ve Goa Rotaları",
    description: "Hindistan'da balayı için Rajasthan'ın sarayları, Agra'da Tac Mahal, Kerala'nın su kanalları, Goa plajları, mevsimler, sağlık ve kültürel ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["hindistan balayı", "tac mahal", "kerala balayı", "goa balayı", "rajasthan"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Saraylar, renkler ve tropik doğanın buluştuğu egzotik bir balayı.",
    body: `Hindistan, renkleri, sarayları, baharatlı mutfağı ve çeşitliliğiyle sıradışı bir balayı deneyimi sunar. Ülke çok büyük olduğu için tek bir gezide her yeri görmek mümkün değildir; bu yüzden bir ya da iki bölge seçmek en doğru yaklaşımdır. Kültür turu ile tropik dinlenmeyi birleştirmek isteyen çiftler için ilgi çekici bir rotadır.

## Agra ve Tac Mahal

Sevginin simgesi olarak bilinen Tac Mahal, balayı çiftleri için anlamlı bir duraktır. Gün doğumunda ziyaret etmek hem daha az kalabalık hem de daha etkileyici bir ışık sunar.

## Rajasthan

Jaipur, Udaipur ve Jodhpur gibi şehirler, görkemli sarayları, kaleleri ve renkli çarşılarıyla bilinir. Göl kenarındaki Udaipur, romantik atmosferiyle balayı için özellikle tercih edilir. Bazı tarihi saraylar otel olarak hizmet verir.

## Kerala

Güneydeki Kerala, palmiyelerle çevrili su kanallarında geleneksel tekne evlerde konaklama imkânı sunar. Çay plantasyonları ve sakin doğası, yoğun bir şehir turundan sonra dinlendirici bir denge kurar.

## Goa

Batı kıyısındaki Goa, plajları ve rahat atmosferiyle balayının deniz ayağı için uygundur.

## Sağlık ve hazırlık

Bölgeye özel aşılar ve önlemler gerekebilir; seyahatten önce bir sağlık kuruluşuna danışın. Şişe su içmek ve sokak yiyeceklerinde dikkatli olmak önerilir.

## Ne zaman gidilmeli?

Genellikle serin ve kurak aylar en uygun dönemdir. Muson dönemi bazı bölgelerde yoğun yağışa neden olur.

## Rota önerisi

Delhi, Agra ve Jaipur'dan oluşan klasik altın üçgen rotası kuzeyi tanımak için yaygın bir başlangıçtır. Ardından güneye uçarak Kerala'nın su kanallarında ya da Goa'nın plajlarında dinlenmek, yoğun kültür turunun ardından iyi bir denge kurar.

## Kimlere uygun?

Farklı kültürleri deneyimlemekten keyif alan, kalabalık ve gürültüye toleranslı, baharatlı yemekleri seven çiftler için zengin bir balayı sunar. Daha sakin bir tatil isteyenler yalnızca Kerala ya da Goa'yı tercih edebilir.

${NOT_YD}`,
    faq: [
      { q: "Hindistan balayı için uygun mu?", a: "Kültür ve macera seven çiftler için çok zengin bir deneyim sunar. Kalabalık ve yoğun tempo, sakin tatil arayanları zorlayabilir." },
      { q: "Hindistan'da kaç gün kalınmalı?", a: "Bir bölgeyi rahatça görmek için en az bir hafta, iki bölgeyi birleştirmek için on gün ve üzeri önerilir." },
      { q: "Hindistan'a vize gerekir mi?", a: "Vize koşulları ve başvuru yöntemleri değişebilir. Resmi kaynaklardan güncel bilgiyi kontrol edin." },
    ],
    services: SERVIS,
    related: ["sri-lanka-balayi", "maldivler-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "filipinler-balayi",
    title: "Filipinler Balayı Rehberi: Palawan, Boracay ve Bohol",
    metaTitle: "Filipinler Balayı: Palawan, El Nido, Boracay, Bohol",
    description: "Filipinler'de balayı için Palawan ve El Nido lagünleri, Boracay'ın beyaz kumsalı, Bohol'un doğası, ada atlama turları, mevsimler ve ulaşım ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["filipinler balayı", "palawan", "el nido", "boracay", "ada atlama turu"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Turkuaz lagünler ve beyaz kumsallarla tropik bir ada balayı.",
    body: `Filipinler, binlerce adası, turkuaz lagünleri ve beyaz kumsallarıyla tropik bir balayı arayan çiftler için güçlü bir alternatiftir. Ada atlama turları, şnorkel ve dalış imkânları, her günü farklı bir keşfe dönüştürür. Maldivler'e göre daha hareketli ve keşif odaklı bir deneyim sunar.

## Palawan ve El Nido

Kireçtaşı kayalıklar arasındaki gizli lagünler ve sakin koylar, Palawan'ı ülkenin en etkileyici bölgesi yapar. Teknelerle yapılan ada atlama turları, her gün farklı bir plaja ve lagüne ulaşmanızı sağlar.

## Boracay

İnce beyaz kumuyla bilinen uzun sahili, gün batımı yürüyüşleri ve deniz sporları için idealdir. Daha canlı bir atmosfer sunar.

## Bohol

Koni şeklindeki tepeleri, nehir turları ve dünyanın en küçük primatlarından birini doğal ortamında görme imkânıyla Bohol, doğa sever çiftlere hitap eder.

## Neler yapılır?

Şnorkel ve dalış, kano ile lagün keşfi, şelale yürüyüşleri ve plajda dinlenme öne çıkan aktivitelerdir. Deniz ürünleri ağırlıklı yerel mutfak da deneyimin bir parçasıdır.

## Ulaşım

Adalar arası ulaşım iç hat uçuşları ve feribotlarla sağlanır. Uzun yolculuklar nedeniyle rotayı iki üç bölgeyle sınırlamak daha keyifli bir tempo sağlar.

## Ne zaman gidilmeli?

Kurak dönem genellikle en uygun zamandır. Yağmur ve tayfun mevsiminde hava koşulları planları etkileyebilir; seyahat sigortası yaptırın.

## Konaklama seçenekleri

Palawan'da lüks ada tatil köylerinden sade sahil bungalovlarına kadar geniş bir yelpaze bulunur. Bazı tesisler yalnızca tekneyle ulaşılabilen özel adalarda yer alır; bu, balayına özel bir mahremiyet katar. Konaklamayı rotanıza ve bütçenize göre önceden planlayın.

## Kimlere uygun?

Deniz, şnorkel ve doğa aktivitelerini seven, keşfetmekten hoşlanan çiftler için idealdir. Tamamen sakin ve tek bir yerde kalmak isteyenler ise lagün kıyısında bir tatil köyü seçebilir. Uzun uçuş sonrası ilk günü dinlenmeye ayırmak, sonraki günlerin keyfini artırır.

${NOT_YD}`,
    faq: [
      { q: "Filipinler balayı için iyi bir seçim mi?", a: "Tropik doğa ve deniz aktivitelerini seven çiftler için çok uygundur." },
      { q: "Filipinler'de kaç gün kalınmalı?", a: "Uzun uçuş nedeniyle en az on gün önerilir. Bu süre iki üç bölgeyi rahatça görmeye yeter." },
      { q: "Hangi ada daha romantik?", a: "Sakin lagünler ve doğa için Palawan, canlı sahil atmosferi için Boracay öne çıkar." },
    ],
    services: SERVIS,
    related: ["bali-balayi", "tayland-balayi", "maldivler-balayi"],
  },
  {
    slug: "bora-bora-ve-tahiti-balayi",
    title: "Bora Bora ve Tahiti Balayı: Fransız Polinezyası Rehberi",
    metaTitle: "Bora Bora Balayı: Tahiti ve Moorea ile Polinezya Rotası",
    description: "Bora Bora ve Tahiti balayı için su üstü bungalovlar, lagün aktiviteleri, Moorea'nın doğası, uzun uçuş planlaması, mevsimler ve bütçe ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["bora bora balayı", "tahiti balayı", "fransız polinezyası", "su üstü bungalov", "moorea"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Su üstü bungalovlar ve turkuaz lagünlerle hayallerin balayı rotası.",
    body: `Bora Bora ve Tahiti, su üstü bungalovları ve kartpostal gibi lagünleriyle pek çok çiftin hayalindeki balayı rotasıdır. Pasifik Okyanusu'nun ortasındaki bu adalar, uzaklığı nedeniyle uzun bir yolculuk gerektirir; ancak ulaşanlara eşsiz bir sakinlik ve doğa sunar. Ömürde bir kez yapılacak bir balayı için düşünülen yerlerin başındadır.

## Bora Bora

Ortasında yeşil bir dağ yükselen adayı çevreleyen turkuaz lagün, su üstü bungalovlarla ünlüdür. Odanızdan doğrudan denize girmek, kahvaltının kanoyla getirilmesi gibi deneyimler balayına özel anlar yaratır.

## Tahiti

Uluslararası uçuşların indiği ana ada Tahiti, siyah kumlu plajları, şelaleleri ve yerel pazarlarıyla bir iki günlük keşif için uygundur.

## Moorea

Tahiti'ye kısa bir feribot mesafesindeki Moorea, dağlık doğası, yürüyüş parkurları ve sakin koylarıyla Bora Bora'ya göre daha doğa odaklı bir duraktır.

## Lagün aktiviteleri

Şnorkel, tekne turu, köpekbalığı ve vatoz izleme turları, kano ve gün batımı tekne gezileri en popüler aktivitelerdir.

## Uzun yolculuk planlaması

Bu adalara ulaşmak için birden fazla aktarmalı uzun uçuşlar gerekir. Yol yorgunluğunu azaltmak için aktarma noktasında bir gece konaklamayı düşünebilirsiniz. Seyahatin uzunluğu nedeniyle en az on gün ayırmak önerilir.

## Bütçe ve zamanlama

Bölge genel olarak yüksek maliyetli bir destinasyondur. Konaklamanın bir kısmını su üstü bungalovda, bir kısmını kara üstü odalarda geçirmek bütçeyi dengelemeye yardımcı olabilir. Kurak dönem genellikle daha uygun hava sunar.

## Kimlere uygun?

Hayatında bir kez yapacağı özel bir balayı için uzun yolculuğu göze alan, deniz ve sakinliği her şeyin önüne koyan çiftler için eşsizdir. Yoğun şehir gezisi ya da gece hayatı arayanlar için uygun değildir. Daha kısa bir yolculukla benzer bir lagün deneyimi isteyen çiftler Maldivler ve Mauritius gibi rotaları da karşılaştırabilir; ancak Polinezya adalarının dağlık ada manzarası ve Pasifik Okyanusunun sakinliği kendine özgüdür.

${NOT_YD}`,
    faq: [
      { q: "Bora Bora'ya nasıl gidilir?", a: "Genellikle birden fazla aktarmayla Tahiti'ye uçulur, oradan iç hat uçuşuyla Bora Bora'ya geçilir." },
      { q: "Bora Bora balayı için kaç gün gerekir?", a: "Uzun yolculuk nedeniyle en az on gün önerilir." },
      { q: "Bora Bora yerine benzer bir yer var mı?", a: "Maldivler ve Mauritius, su üstü konaklama ve lagün deneyimi için daha kısa uçuşlu alternatiflerdir." },
    ],
    services: SERVIS,
    related: ["maldivler-balayi", "mauritius-balayi", "seyseller-balayi"],
  },
  {
    slug: "kuba-balayi",
    title: "Küba Balayı Rehberi: Havana, Varadero ve Trinidad",
    metaTitle: "Küba Balayı: Havana, Varadero, Trinidad Rotası",
    description: "Küba'da balayı için Havana'nın renkli sokakları ve klasik arabaları, Varadero plajları, Trinidad'ın tarihi dokusu, müzik, mevsimler ve pratik bilgiler.",
    audience: "cift",
    topic: "balayi",
    keywords: ["küba balayı", "havana", "varadero", "trinidad küba", "karayipler balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Renkli sokaklar, müzik ve Karayip plajlarıyla nostaljik bir balayı.",
    body: `Küba, renkli koloni binaları, sokaklarda yankılanan müziği, klasik arabaları ve Karayip plajlarıyla adeta zamanın durduğu bir ülkedir. Nostaljik atmosferi ve canlı kültürü, sıradan bir plaj tatilinden farklı bir balayı isteyen çiftlere hitap eder.

## Havana

Eski Havana'nın renkli sokakları, meydanları ve sahil boyunca uzanan yürüyüş yolu şehrin ruhunu yansıtır. Klasik bir arabayla şehir turu yapmak ve akşamları canlı müzik dinlemek balayının en keyifli anlarından olur.

## Varadero

Uzun beyaz kumsalı ve sakin denizi ile Varadero, balayının dinlenme ayağı için idealdir. Tatil köyleri her şey dahil seçenekler sunar.

## Trinidad

Arnavut kaldırımlı sokakları ve pastel renkli evleriyle Trinidad, ülkenin en iyi korunmuş koloni şehirlerinden biridir. Akşamları meydanlarda müzik ve dans eksik olmaz.

## Viñales Vadisi

Yeşil tepeleri ve tütün tarlalarıyla bu vadi, at turu ve doğa yürüyüşleri için sakin bir duraktır.

## Pratik bilgiler

İnternet erişimi ve kartla ödeme imkânları sınırlı olabilir; seyahatten önce para ve iletişim konusunda güncel bilgi edinin. Pansiyon tarzı ev konaklamaları, yerel kültürü tanımak için iyi bir seçenektir.

## Ne zaman gidilmeli?

Kurak dönem genellikle en rahat zamandır. Kasırga mevsiminde hava koşulları planları etkileyebilir; seyahat sigortası yaptırmayı unutmayın.

## Rota önerisi

Havana'da üç dört gün geçirip Viñales'e günübirlik ya da bir gecelik bir gezi yaptıktan sonra Trinidad'a geçmek ve balayını Varadero'da birkaç günlük dinlenmeyle bitirmek klasik bir plandır. Şehirler arası ulaşım için turist otobüsleri ya da paylaşımlı taksiler kullanılabilir.

## Kimlere uygun?

Müziği, dansı ve tarihi atmosferi seven, konfordan çok deneyime önem veren çiftler için idealdir. Kesintisiz internet ve lüks hizmet beklentisi olanlar beklentilerini buna göre ayarlamalıdır. Sokak müzisyenleri, salsa dersleri ve yerel ailelerle tanışma fırsatları ise bu ülkeyi unutulmaz kılan asıl deneyimlerdir.

${NOT_YD}`,
    faq: [
      { q: "Küba balayı için uygun mu?", a: "Müzik, tarih ve plajı bir arada yaşamak isteyen çiftler için ilgi çekici bir rotadır." },
      { q: "Küba'da kaç gün kalınmalı?", a: "Havana, Trinidad ve bir plaj durağı için en az on gün önerilir." },
      { q: "Küba'da kredi kartı geçer mi?", a: "Kart kullanımı sınırlı olabilir ve koşullar değişebilir. Seyahatten önce güncel bilgi alın ve yanınızda nakit bulundurmayı planlayın." },
    ],
    services: SERVIS,
    related: ["meksika-balayi", "yurt-disi-balayi-planlama", "ispanya-balayi"],
  },
];
