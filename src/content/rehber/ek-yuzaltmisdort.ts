import type { Guide } from "./types";

/** 164. dalga: yeni evde bakım 3 — ocak, davlumbaz, klima, süpürge, parke, taş tezgâh, ahşap ve deri mobilya, beyaz çamaşır, yün, ayakkabı, havlu. */
const D = "2026-12-19";

const NOT_TEMIZLIK = "> **Önemli:** Temizlik ürünlerini birbirine karıştırmayın; çamaşır suyu ile asit ya da amonyak içeren ürünlerin karışması zararlı gaz oluşturabilir. Ürün etiketindeki kullanım ve güvenlik talimatlarına, kumaş ya da yüzey üreticisinin bakım önerilerine uyun ve ortamı havalandırın.";

const BEYAZ = [
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];
const TEKSTIL = [
  { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISDORT: Guide[] = [
  {
    slug: "ocak-ve-set-ustu-temizligi",
    title: "Ocak ve Set Üstü Temizliği: Gazlı, Cam Seramik ve İndüksiyon",
    metaTitle: "Ocak Temizliği: Gazlı, Cam Seramik ve İndüksiyon Ocak",
    description: "Ocak nasıl temizlenir? Gazlı ocak ızgaraları ve bekleri, cam seramik ve indüksiyon yüzeylerde yanık lekeleri, kazıyıcı kullanımı ve günlük bakım ipuçları.",
    audience: "cift",
    keywords: ["ocak temizliği", "gazlı ocak temizliği", "cam seramik ocak temizliği", "indüksiyon ocak temizliği", "yanık leke çıkarma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Her gün kullanılan ocağınızı ilk günkü gibi tutmanın yolları.",
    body: `Ocak, mutfağın en çok kirlenen yüzeylerinden biridir. Taşan çorbalar, sıçrayan yağlar ve yanmış şeker lekeleri zamanla inatçı bir tabakaya dönüşür. Ocağın türüne göre doğru temizlik yöntemini bilmek hem yüzeyi korur hem de temizliği kolaylaştırır. Yeni evinizde ocağı her gün kısa bir silmeyle bakımlı tutmak, büyük temizlik ihtiyacını azaltır.

## Önce güvenlik

Temizliğe başlamadan önce ocağın tamamen soğuduğundan emin olun. Gazlı ocaklarda gaz vanasını kapatın, elektrikli ve indüksiyon ocaklarda cihazın kapalı olduğunu kontrol edin. Sıcak yüzeye su ya da temizlik ürünü uygulamak hem yanık riskine hem de yüzey hasarına yol açabilir.

## Gazlı ocak

Izgaraları ve bek kapaklarını çıkarın. Sıcak su ve bulaşık deterjanıyla dolu bir kapta bir süre bekletin, ardından yumuşak bir fırçayla temizleyin. İnatçı yağlar için karbonat ve su karışımından hazırlanan macunu uygulayıp bekletin. Bek deliklerini ince bir iğne ya da kürdanla açın. Parçaları iyice kurutmadan yerine takmayın; nemli bek düzgün yanmayabilir.

## Cam seramik ocak

Cam seramik yüzeyler çizilmeye hassastır. Önce kuru bir bezle kırıntıları alın. Yanmış lekeler için üreticinin önerdiği cam ocak kazıyıcısını düşük bir açıyla kullanın. Ardından cam ocak temizleyicisi ya da hafif nemli bir mikrofiber bezle silin. Çelik yün ve aşındırıcı süngerlerden kaçının.

## İndüksiyon ocak

İndüksiyon ocaklarda yüzey çok ısınmadığı için lekeler genellikle daha kolay çıkar. Hafif nemli bir bezle silip kuru bir bezle parlatmak çoğu zaman yeterlidir. Şeker ve süt taşmalarını soğumadan önce, cihaz kapalıyken dikkatle silmek yapışmasını önler.

## Günlük bakım

- Her pişirmeden sonra ocak soğuyunca nemli bir bezle silin.
- Taşmaları beklemeden temizleyin; yanan lekeler zamanla sertleşir.
- Ocak çevresindeki duvar ve tezgâhı da haftalık temizliğe dahil edin.
- Ankastre ocaklarda kontrol düğmelerinin çevresini fazla ıslatmayın.

## Temizlik malzemeleri

Ocak temizliği için yumuşak süngerler, mikrofiber bezler, cam ocak kazıyıcısı ve karbonat çoğu zaman yeterlidir. Mutfak dolabınızda bu malzemeleri bir arada tutmak işi hızlandırır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Cam ocaktaki yanık lekeler nasıl çıkar?", a: "Üreticinin önerdiği kazıyıcıyla dikkatlice kazıyıp cam ocak temizleyicisiyle silmek genellikle etkilidir." },
      { q: "Gazlı ocak bekleri nasıl açılır?", a: "İnce bir iğne ya da kürdanla bek delikleri temizlenebilir. Parçaları kurutmadan yerine takmayın." },
      { q: "Ocak ne sıklıkla temizlenmeli?", a: "Her kullanımdan sonra kısa bir silme ve haftada bir kapsamlı temizlik önerilir." },
    ],
    services: BEYAZ,
    related: ["firin-ve-ocak-secimi", "firin-temizligi-nasil-yapilir", "davlumbaz-filtresi-temizligi"],
  },
  {
    slug: "davlumbaz-filtresi-temizligi",
    title: "Davlumbaz Filtresi Temizliği: Yağ ve Koku Giderme",
    metaTitle: "Davlumbaz Filtresi Nasıl Temizlenir? Metal ve Karbon Filtre",
    description: "Davlumbaz ve aspiratör filtresi nasıl temizlenir? Metal yağ filtresini sıcak su ve karbonatla yıkama, karbon filtre değişimi, gövde ve ışık temizliği.",
    audience: "cift",
    keywords: ["davlumbaz filtresi temizliği", "aspiratör temizliği", "davlumbaz yağ temizliği", "karbon filtre değişimi", "mutfak temizliği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mutfaktaki yağlı havayı temizleyen davlumbazın da bakıma ihtiyacı var.",
    body: `Davlumbaz, pişirme sırasında oluşan yağlı buharı ve kokuyu tutar. Bu yüzden filtreleri zamanla yoğun bir yağ tabakasıyla kaplanır. Temizlenmeyen filtreler hem çekiş gücünü azaltır hem de mutfakta koku kalmasına neden olur. Düzenli bakım, davlumbazınızın verimli ve sessiz çalışmasını sağlar.

## Filtre türünü tanıyın

Çoğu davlumbazda metal yağ filtresi bulunur; bu filtreler yıkanabilir. Bazı modellerde, özellikle dışarıya hava atmayan sistemlerde, ayrıca karbon filtre bulunur. Karbon filtreler genellikle yıkanmaz, belirli aralıklarla değiştirilir. Hangi filtreye sahip olduğunuzu ve değişim aralığını kullanım kılavuzundan kontrol edin.

## Metal filtreyi yıkama

1. Davlumbazın elektriğini kapatın ve filtreyi kılavuzdaki gibi çıkarın.
2. Lavaboyu ya da geniş bir kabı çok sıcak suyla doldurun.
3. Suya bulaşık deterjanı ve birkaç yemek kaşığı karbonat ekleyin.
4. Filtreyi bu suda bir süre bekletin; yağ yumuşayacaktır.
5. Yumuşak bir fırçayla her iki yüzünü fırçalayın.
6. Sıcak suyla durulayıp tamamen kurumaya bırakın.

Bazı metal filtreler bulaşık makinesinde yıkanabilir; bunu kılavuzdan teyit edin.

## Gövde ve ışıklar

Davlumbazın dış gövdesini ve iç yüzeyini ılık sabunlu suyla nemlendirilmiş bir bezle silin. Paslanmaz çelik yüzeylerde çizik bırakmamak için bezi yüzeyin desen yönünde hareket ettirin. Işık kapaklarını temizlerken lambaların soğuk olduğundan emin olun.

## Ne sıklıkla?

Kızartma ve kavurma sıklığınıza göre metal filtreyi düzenli aralıklarla yıkamak gerekir. Filtrenin üzerinde parlak bir yağ tabakası görüyorsanız temizlik zamanı gelmiştir. Karbon filtreler ise üreticinin önerdiği süreye göre değiştirilmelidir.

## Verimli kullanım

- Pişirmeye başlamadan birkaç dakika önce davlumbazı açın ve pişirme bittikten sonra bir süre daha çalıştırın.
- Yüksek ateşte kızartma yaparken davlumbazı yüksek kademede kullanın.
- Filtreyi yerine taktıktan sonra sağlam oturduğundan emin olun.

## Koku için ek ipuçları

Balık ya da kızartma gibi yoğun kokulu yemeklerden sonra davlumbazı bir süre daha çalıştırın ve mümkünse pencereyi aralayın. Karbon filtre süresi dolduğunda koku tutma kapasitesi belirgin şekilde düşer; mutfakta koku kalıyorsa filtrenin değişim zamanını kontrol edin.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Davlumbaz filtresi bulaşık makinesinde yıkanır mı?", a: "Bazı metal filtreler yıkanabilir. Kullanım kılavuzunu kontrol edin." },
      { q: "Karbon filtre yıkanır mı?", a: "Genellikle yıkanmaz ve belirli aralıklarla değiştirilmesi gerekir." },
      { q: "Davlumbaz neden az çeker?", a: "Yağla tıkanmış filtreler çekiş gücünü azaltır. Filtreyi temizledikten sonra sorun sürerse servise başvurun." },
    ],
    services: BEYAZ,
    related: ["davlumbaz-ve-aspirator-secimi", "ocak-ve-set-ustu-temizligi", "firin-temizligi-nasil-yapilir"],
  },
  {
    slug: "klima-temizligi",
    title: "Klima Temizliği: Filtre Yıkama ve Kötü Koku Giderme",
    metaTitle: "Klima Filtresi Nasıl Temizlenir? Evde Kolay Bakım",
    description: "Klima filtresi nasıl temizlenir? Filtreyi çıkarma ve yıkama, iç ünite yüzeyini silme, kötü koku nedenleri, sezon öncesi bakım ve servis gereken durumlar.",
    audience: "cift",
    keywords: ["klima temizliği", "klima filtresi temizleme", "klima kötü koku", "klima bakımı", "yaz öncesi klima"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz gelmeden klimanızın filtresini temizleyin, daha temiz hava soluyun.",
    body: `Klimalar havadaki tozu ve partikülleri filtrelerinde tutar. Temizlenmeyen filtreler hem soğutma verimini düşürür hem de çalıştırıldığında kötü kokuya neden olabilir. Kullanıcının evde yapabileceği basit filtre temizliği, klimanızın daha verimli çalışmasını ve daha temiz hava üflemesini sağlar.

## Güvenlik

Temizliğe başlamadan önce klimayı kapatın ve fişini çekin ya da sigortasını indirin. Yüksekte duran iç ünite için sağlam bir merdiven kullanın ve dengenizi kaybetmemeye özen gösterin. Dış üniteye ve iç ünitenin iç aksamına müdahale etmeyin; bu işler yetkili servis tarafından yapılmalıdır.

## Filtreyi çıkarma ve yıkama

1. İç ünitenin ön kapağını kılavuzda gösterildiği şekilde açın.
2. Filtreleri yavaşça çekerek çıkarın.
3. Önce elektrik süpürgesinin fırça ucuyla yüzeydeki tozu alın.
4. Ardından ılık su ve az miktarda bulaşık deterjanıyla yumuşak bir fırça kullanarak yıkayın.
5. Filtreyi bol suyla durulayın.
6. Gölgede tamamen kurumaya bırakın; güneşte ya da sıcak havayla kurutmak filtreyi deforme edebilir.
7. Kuruyan filtreyi yerine takıp kapağı kapatın.

## Dış yüzey

İç ünitenin dış gövdesini ve hava çıkış kanatlarını hafif nemli bir bezle silin. Kanatçıkları zorlamayın; kırılabilir. Kumandanın pillerini de sezon başında kontrol edin.

## Kötü koku nedenleri

Klimadan gelen kötü koku genellikle kirli filtreler ya da iç ünitede biriken nem ve küften kaynaklanır. Filtre temizliğinden sonra koku devam ediyorsa iç ünitenin profesyonel olarak temizlenmesi gerekebilir. Bu durumda yetkili servise başvurun. Kullanım sonrası klimayı birkaç dakika fan modunda çalıştırmak iç ünitenin kurumasına yardımcı olabilir.

## Ne sıklıkla?

Yoğun kullanım dönemlerinde filtreleri düzenli aralıklarla kontrol edin. Kesin süre için kullanım kılavuzuna bakın. Yaz ve kış sezonlarından önce bir kez filtre temizliği yapmak, ayrıca belirli aralıklarla profesyonel bakım yaptırmak iyi bir alışkanlıktır.

## Enerji verimliliği

Temiz filtreli bir klima daha az enerji harcayarak aynı serinliği sağlar. Odanın kapı ve pencerelerini kapalı tutmak ve sıcaklığı makul bir seviyeye ayarlamak hem faturayı hem cihazın yükünü azaltır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Klima filtresi ne sıklıkla temizlenmeli?", a: "Kullanım yoğunluğuna göre değişir. Kılavuzdaki öneriye uyun ve yoğun dönemlerde sık kontrol edin." },
      { q: "Klimadan neden kötü koku gelir?", a: "Kirli filtreler ve iç ünitede biriken nem kötü kokuya neden olabilir." },
      { q: "Klima iç ünitesini kendim temizleyebilir miyim?", a: "Filtre ve dış yüzey temizliği yapılabilir. İç aksam ve dış ünite için yetkili servise başvurun." },
    ],
    services: BEYAZ,
    related: ["klima-secimi", "yeni-ev-bakim-takvimi", "yeni-evde-nem-ve-kuf"],
  },
  {
    slug: "elektrik-supurgesi-bakimi",
    title: "Elektrik Süpürgesi Bakımı: Filtre, Toz Haznesi ve Fırçalar",
    metaTitle: "Elektrik Süpürgesi Bakımı: Filtre ve Fırça Temizliği",
    description: "Elektrik süpürgesi bakımı nasıl yapılır? Toz torbası ve haznesi, filtre temizliği, fırçaya dolanan saçları temizleme, çekiş kaybı ve koku sorunları.",
    audience: "cift",
    keywords: ["elektrik süpürgesi bakımı", "süpürge filtresi temizliği", "süpürge çekmiyor", "süpürge kötü koku", "şarjlı süpürge bakımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Süpürgeniz eskisi gibi çekmiyorsa çoğu zaman sorun filtrede.",
    body: `Elektrik süpürgesi, evin en çok kullanılan cihazlarından biridir. Zamanla dolan toz haznesi, tıkanan filtreler ve fırçaya dolanan saçlar çekiş gücünü belirgin şekilde azaltır. Basit ve düzenli bir bakım, süpürgenizin performansını korur ve ömrünü uzatır.

## Toz torbası ve hazne

Torbalı süpürgelerde torbayı tamamen dolmadan değiştirin; dolu torba çekiş gücünü azaltır. Torbasız modellerde toz haznesini her kullanımdan sonra ya da belirli bir seviyeye geldiğinde boşaltın. Hazneyi çöp kutusunun içinde boşaltmak tozun etrafa yayılmasını önler. Yıkanabilir haznelerin tamamen kuruduktan sonra takılması gerekir.

## Filtre temizliği

Süpürgelerde genellikle bir ya da birden fazla filtre bulunur. Yıkanabilir filtreleri ılık suyla durulayıp tamamen kurumaya bırakın; nemli filtre takmak motora zarar verebilir. Yıkanamayan filtreleri hafifçe silkeleyerek ya da yumuşak bir fırçayla temizleyin. Filtre türü ve değişim aralığı için kullanım kılavuzuna bakın.

## Fırça ve başlıklar

Döner fırçalara dolanan saç ve iplikler fırçanın dönmesini engeller. Fişi çektikten sonra makasla dikkatlice keserek temizleyin. Başlıkların tekerleklerini ve hortumu da tıkanıklık açısından kontrol edin. Hortumda tıkanıklık varsa uzun ve esnek bir çubukla dikkatlice açabilirsiniz.

## Koku sorunu

Süpürgeden gelen kötü koku genellikle hazne ya da torbada bekleyen kir ve nemden kaynaklanır. Islak bir yüzeyi süpürmek bu sorunu artırır. Hazneyi ve filtreleri temizlemek çoğu zaman kokuyu giderir.

## Şarjlı ve robot süpürgeler

Şarjlı süpürgelerde bataryanın ömrünü korumak için üreticinin şarj önerilerine uyun. Robot süpürgelerde fırçalar, sensörler ve tekerlekler düzenli olarak temizlenmelidir. Sensörlerin üzerindeki toz, cihazın yön bulmasını zorlaştırabilir.

## Bakım takvimi önerisi

Hazneyi her kullanımdan sonra boşaltmak, fırçaları haftalık kontrol etmek ve filtreleri kullanım yoğunluğuna göre düzenli aralıklarla temizlemek pratik bir düzendir. Bu küçük işleri haftalık ev temizlik planınıza eklerseniz unutmazsınız. Süpürgeden yanık kokusu geliyor, motor alışılmadık ses çıkarıyor ya da kablo hasarlıysa kullanmayı bırakıp yetkili servise başvurun; bu durumlar evde onarılmamalıdır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Süpürge neden çekmiyor?", a: "Dolu hazne, tıkalı filtre ya da hortum en yaygın nedenlerdir. Bunları kontrol edip temizleyin." },
      { q: "Süpürge filtresi ne sıklıkla temizlenmeli?", a: "Kullanım sıklığına göre değişir. Kılavuzdaki önerilere uyun." },
      { q: "Süpürge filtresi yıkanır mı?", a: "Bazı filtreler yıkanabilir. Kılavuzu kontrol edin ve tamamen kurumadan takmayın." },
    ],
    services: BEYAZ,
    related: ["elektrik-supurgesi-secimi", "robot-supurge-secimi", "haftalik-ev-temizligi-plani"],
  },
  {
    slug: "parke-bakimi",
    title: "Parke Bakımı: Laminat ve Ahşap Parke Nasıl Temizlenir?",
    metaTitle: "Parke Temizliği ve Bakımı: Laminat ve Masif Parke",
    description: "Parke nasıl temizlenir? Laminat ve masif ahşap parke için doğru paspas, az su kuralı, çizik ve leke önleme, keçe ayak kullanımı ve dikkat edilecekler.",
    audience: "cift",
    keywords: ["parke bakımı", "laminat parke temizliği", "ahşap parke temizliği", "parke çizik önleme", "parke nasıl silinir"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Parkelerinizi uzun yıllar ilk günkü gibi korumak için bakım rehberi.",
    body: `Parke, sıcak görünümü ve kolay kullanımıyla yeni evlerde en çok tercih edilen zemin türlerinden biridir. Ancak fazla su, çizikler ve yanlış temizlik ürünleri parkeye kalıcı zarar verebilir. Laminat ve ahşap parkenin doğru bakımı, zeminin uzun yıllar boyunca güzel görünmesini sağlar.

## Parke türünü bilin

Laminat parke, üst yüzeyi koruyucu bir tabakayla kaplı, ahşap görünümlü bir malzemedir. Masif ya da lamine ahşap parke ise gerçek ahşaptan yapılır ve suya karşı daha hassastır. Her iki türde de en büyük düşman fazla sudur. Evinizdeki parke türünü ve üreticinin bakım önerilerini öğrenmek ilk adımdır.

## Günlük temizlik

Toz ve kumu düzenli olarak süpürün ya da mikrofiber bir mop ile alın. Kum ve küçük taşlar, üzerine basıldıkça parkeyi çizer. Elektrik süpürgesi kullanırken parke başlığını ya da yumuşak fırçalı ucu tercih edin.

## Silme

Parkeyi silerken iyice sıkılmış, yalnızca hafif nemli bir mop kullanın. Zeminde su birikintisi bırakmamak önemlidir; su birleşim yerlerinden içeri sızarak parkenin şişmesine neden olabilir. Parkeye uygun, pH dengeli temizlik ürünleri tercih edin. Çamaşır suyu, sirke ve aşındırıcı ürünler yüzey kaplamasına zarar verebilir. Buharlı temizleyici kullanmadan önce üreticinin önerisini kontrol edin.

## Çizik ve lekeleri önleme

- Mobilyaların ayaklarına keçe pedler yapıştırın.
- Giriş kapısına paspas koyarak kum ve kirin içeri taşınmasını azaltın.
- Sandalyeleri sürüklemek yerine kaldırarak taşıyın.
- Dökülen sıvıları beklemeden silin.
- Güneş gören alanlarda perde ya da halı kullanmak renk solmasını azaltır.

## Küçük çizikler

Hafif çizikler için parke rengine uygun rötuş kalemleri ya da dolgu ürünleri kullanılabilir. Derin hasarlarda ya da masif parkenin yenilenmesi gerektiğinde bir uzmana başvurun.

## Mevsimsel dikkat

Ahşap parke nem değişimlerine tepki verir. Kışın kaloriferlerin havayı aşırı kurutması küçük aralıklar oluşmasına, yazın yüksek nem ise hafif şişmelere neden olabilir. Evin nem dengesini korumak parkenin ömrünü uzatır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Parke ıslak paspasla silinir mi?", a: "Hayır. Yalnızca iyice sıkılmış, hafif nemli bir mop kullanılmalıdır." },
      { q: "Parkede sirke kullanılır mı?", a: "Sirke bazı parke kaplamalarına zarar verebilir. Üreticinin önerdiği ürünleri tercih edin." },
      { q: "Parkede çizik nasıl önlenir?", a: "Keçe pedler, giriş paspası ve düzenli süpürme çizikleri önlemeye yardımcı olur." },
    ],
    services: TEKSTIL,
    related: ["haftalik-ev-temizligi-plani", "yeni-ev-hali-secimi", "elektrik-supurgesi-bakimi"],
  },
  {
    slug: "mermer-ve-granit-tezgah-bakimi",
    title: "Mermer ve Granit Tezgâh Bakımı: Leke ve Çizik Önleme",
    metaTitle: "Mermer ve Granit Tezgâh Temizliği ve Bakımı",
    description: "Mermer, granit ve kuvars tezgâh nasıl temizlenir? Asitli ürünlerden kaçınma, günlük silme, leke önleme, yalıtım koruma ve sıcak tencere uyarıları.",
    audience: "cift",
    keywords: ["mermer tezgah temizliği", "granit tezgah bakımı", "kuvars tezgah temizliği", "mermer leke çıkarma", "mutfak tezgahı bakımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mutfak tezgâhınızı lekeden ve çizikten korumanın yolları.",
    body: `Mermer, granit ve kuvars gibi doğal ya da kompozit taş tezgâhlar mutfağa şıklık katar. Ancak her biri farklı hassasiyetlere sahiptir. Özellikle mermer, asitli maddelere karşı çok hassastır ve yanlış temizlik ürünleriyle kolayca matlaşabilir. Doğru bakım, tezgâhınızın yıllarca güzel kalmasını sağlar.

## Malzemeyi tanıyın

Mermer, gözenekli ve yumuşak bir doğal taştır; limon, sirke ve domates gibi asitli maddeler yüzeyinde mat lekeler bırakabilir. Granit daha sert ve dayanıklıdır ama yine de gözeneklidir. Kuvars kompozit tezgâhlar genellikle daha az gözeneklidir ancak yüksek ısıya karşı hassas olabilir. Tezgâhınızın türünü ve üreticinin önerilerini bilmek ilk adımdır.

## Günlük temizlik

Tezgâhı ılık su ve birkaç damla nötr bulaşık deterjanıyla nemlendirilmiş yumuşak bir bezle silin. Ardından kuru bir bezle kurulayın. Su lekesi kalmaması için kurulamak önemlidir. Bu basit rutin, çoğu taş tezgâh için yeterlidir.

## Kaçınılması gerekenler

- Sirke, limon ve asit içeren temizlik ürünlerini mermer ve granit üzerinde kullanmayın.
- Çamaşır suyu ve aşındırıcı tozlar yüzeyi matlaştırabilir.
- Çelik yün ve sert süngerler çizik bırakabilir.
- Sıcak tencereleri doğrudan tezgâha koymayın; nihale kullanın.
- Doğrudan tezgâh üzerinde bıçakla kesim yapmayın; kesme tahtası kullanın.

## Leke önleme

Kahve, şarap, yağ ve meyve suyu gibi dökülmeleri beklemeden silin. Gözenekli taşlar sıvıları emerek kalıcı lekeler oluşturabilir. Doğal taş tezgâhlarda belirli aralıklarla yapılan yalıtım uygulaması, lekelere karşı koruma sağlar. Bu uygulamanın gerekip gerekmediğini ve sıklığını tezgâhınızı yapan firmaya danışın.

## İnatçı lekeler

Yağ lekeleri için taş yüzeylere uygun özel temizleyiciler kullanılabilir. Mermerde oluşan mat lekeler ve derin hasarlar genellikle profesyonel cilalama gerektirir. Ev yapımı karışımları denemeden önce görünmeyen küçük bir alanda test edin.

## Mutfakta küçük alışkanlıklar

Limon sıkarken, domates doğrarken ya da sirkeli salata hazırlarken kesme tahtası ve tabak kullanmak mermer tezgâhı korumanın en kolay yoludur. Yağ şişelerinin altına küçük bir altlık koymak da halka şeklinde yağ lekelerinin oluşmasını önler.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Mermer tezgâhta sirke kullanılır mı?", a: "Hayır. Sirke ve limon gibi asitli maddeler mermerde mat lekeler bırakabilir." },
      { q: "Granit tezgâh nasıl parlatılır?", a: "Kuru bir mikrofiber bezle silmek parlaklığı korur. Uygun ürünler için üreticiye danışın." },
      { q: "Tezgâhın üzerine sıcak tencere konur mu?", a: "Doğrudan koymak yerine nihale kullanmak yüzeyi korur." },
    ],
    services: BEYAZ,
    related: ["mutfak-tezgahi-duzenleme", "ocak-ve-set-ustu-temizligi", "ev-temizlik-malzemeleri-listesi"],
  },
  {
    slug: "ahsap-mobilya-bakimi",
    title: "Ahşap Mobilya Bakımı: Toz, Leke ve Su İzlerine Çözüm",
    metaTitle: "Ahşap Mobilya Nasıl Temizlenir? Bakım ve Leke Rehberi",
    description: "Ahşap mobilya nasıl temizlenir ve korunur? Toz alma, nemli bez kuralı, su ve bardak izleri, çizikler, güneş ve nemden koruma, cila ve yağ bakımı.",
    audience: "cift",
    keywords: ["ahşap mobilya bakımı", "ahşap mobilya temizliği", "bardak izi çıkarma", "mobilya cilası", "yemek masası bakımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yemek odası takımınızı ve ahşap mobilyalarınızı yıllarca korumak için.",
    body: `Ahşap mobilyalar, evin en değerli ve uzun ömürlü parçalarıdır. Yemek masası, büfe, gardırop ve sehpalar doğru bakımla yıllarca ilk günkü güzelliğini korur. Ancak su, sıcak, güneş ve yanlış temizlik ürünleri ahşap yüzeylerde kalıcı izler bırakabilir. Basit alışkanlıklarla mobilyalarınızı koruyabilirsiniz.

## Toz alma

Ahşap yüzeylerdeki tozu düzenli olarak kuru ya da çok hafif nemli bir mikrofiber bezle alın. Toz zamanla yüzeyde çizik oluşturabilir. Bezi ahşabın damar yönünde hareket ettirmek daha temiz bir sonuç verir. Oymalı ve detaylı yüzeylerde yumuşak bir fırça kullanabilirsiniz.

## Temizlik

Kirli yüzeyler için ılık suya birkaç damla nötr sabun ekleyin, bezi iyice sıkın ve yüzeyi silin. Ardından hemen kuru bir bezle kurulayın. Ahşabın su ile uzun süre temas etmesi şişme ve renk değişimine neden olabilir. Çok amaçlı sprey temizleyiciler ve aşındırıcı ürünler kaplamaya zarar verebilir.

## Su ve bardak izleri

Soğuk bardakların bıraktığı beyaz halkalar genellikle cila tabakasına işleyen nemden kaynaklanır. Bu izleri önlemenin en iyi yolu bardak altlığı kullanmaktır. Oluşan hafif izler için çeşitli ev yöntemleri önerilse de bunlar her kaplamada işe yaramayabilir ve yüzeye zarar verebilir. Değerli bir mobilyada önce görünmeyen bir alanda deneyin ya da bir mobilya ustasına danışın.

## Koruma

- Sıcak tabak ve tencereler için nihale, bardaklar için altlık kullanın.
- Mobilyaları doğrudan güneş ışığından uzak tutun; güneş ahşabın rengini soldurur.
- Kalorifer ve sobaya çok yakın yerleştirmeyin; ahşap kuruyup çatlayabilir.
- Masa örtüsü ve runner kullanmak günlük çizik ve lekeleri azaltır.

## Cila ve yağ

Mobilyanızın kaplama türüne göre belirli aralıklarla mobilya cilası ya da ahşap bakım yağı uygulanabilir. Lake ve boyalı yüzeylerde yağ kullanılmaz. Hangi ürünün uygun olduğunu mobilyayı aldığınız firmaya danışın. Az miktarda ürünü yumuşak bir bezle, damar yönünde sürmek yeterlidir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Ahşap mobilya ıslak bezle silinir mi?", a: "Çok iyi sıkılmış, hafif nemli bir bezle silinip hemen kurulanabilir. Islak bez zarar verebilir." },
      { q: "Masadaki bardak izi nasıl çıkar?", a: "Hafif izler için çeşitli yöntemler vardır ama kaplamaya göre risklidir. Değerli mobilyalarda bir ustaya danışın." },
      { q: "Ahşap mobilya ne sıklıkla cilalanmalı?", a: "Kaplama türüne ve kullanıma göre değişir. Üreticinin önerisine uyun." },
    ],
    services: TEKSTIL,
    related: ["yemek-odasi-takimi-secimi", "yemek-masasi-secimi", "masa-ortusu-ve-mutfak-tekstili"],
  },
  {
    slug: "deri-koltuk-bakimi",
    title: "Deri Koltuk Bakımı: Temizlik, Nemlendirme ve Leke",
    metaTitle: "Deri Koltuk Nasıl Temizlenir? Bakım ve Leke Rehberi",
    description: "Deri koltuk nasıl temizlenir? Gerçek ve suni deriyi ayırt etme, toz alma, nemli bez temizliği, deri bakım kremi, mürekkep ve yağ lekeleri, güneşten koruma.",
    audience: "cift",
    keywords: ["deri koltuk bakımı", "deri koltuk temizliği", "suni deri temizliği", "deri leke çıkarma", "deri bakım kremi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Deri koltuk takımınızı çatlamadan ve lekesiz korumak için bakım ipuçları.",
    body: `Deri koltuklar şık görünümleri ve dayanıklılıklarıyla uzun yıllar kullanılabilir. Ancak deri, nefes alan doğal bir malzemedir ve kurumaya, güneşe ve lekelere karşı bakım ister. Suni deri ise farklı bir yapıya sahiptir ve temizliği de farklıdır. Doğru bakımla koltuk takımınız ilk günkü yumuşaklığını korur.

## Gerçek mi suni mi?

Temizliğe başlamadan önce koltuğunuzun gerçek deri mi, suni deri mi olduğunu öğrenin. Ürün etiketi ya da satın aldığınız firma bu bilgiyi verecektir. Gerçek deri nemlendirme ister; suni deri ise genellikle yalnızca silinerek temizlenir ve deri bakım kremlerine ihtiyaç duymaz.

## Düzenli temizlik

Tozu kuru ve yumuşak bir bezle ya da elektrik süpürgesinin yumuşak fırçalı ucuyla alın. Dikiş yerleri ve minderlerin arası toz ve kırıntı biriktirir. Ardından çok iyi sıkılmış, hafif nemli bir bezle yüzeyi silin ve kuru bir bezle kurulayın. Deriyi ıslatmaktan kaçının.

## Nemlendirme

Gerçek deri zamanla kuruyarak çatlayabilir. Belirli aralıklarla deriye uygun bir bakım kremi ya da losyonu yumuşak bir bezle ince bir tabaka hâlinde sürmek deriyi besler. Ürünü önce görünmeyen küçük bir alanda deneyin. Hangi ürünün koltuğunuza uygun olduğunu üreticiye danışmak en güvenli yoldur.

## Lekeler

Dökülen sıvıları ovmadan, kâğıt havluyla bastırarak hemen emdirin. Yağ lekelerinde suyla müdahale etmek lekeyi yayabilir; deri için özel leke çıkarıcılar tercih edin. Mürekkep ve inatçı lekelerde ev yöntemleri deriye kalıcı zarar verebilir; profesyonel deri temizleme hizmetine başvurmak daha güvenlidir.

## Koruma

- Koltuğu doğrudan güneş ışığından uzak tutun; güneş deriyi soldurur ve kurutur.
- Kalorifer ve sobaya yakın yerleştirmeyin.
- Evcil hayvanların tırnakları deride çizik bırakabilir; koltuk örtüsü kullanmayı düşünün.
- Kot pantolon gibi boya veren kumaşlar açık renkli deride iz bırakabilir.

## Profesyonel destek

Yırtık, derin çizik ya da renk kaybı gibi hasarlarda deri tamir ve boya hizmeti veren uzmanlara başvurmak en iyi sonucu verir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Deri koltuk ıslak bezle silinir mi?", a: "Çok iyi sıkılmış, hafif nemli bir bezle silinip hemen kurulanabilir. Islatmaktan kaçının." },
      { q: "Suni deri nasıl temizlenir?", a: "Genellikle ılık su ve az sabunla nemlendirilmiş bir bezle silinir. Etiketteki önerilere uyun." },
      { q: "Deri koltuk ne sıklıkla nemlendirilmeli?", a: "Kullanıma ve ortam koşullarına göre değişir. Üreticinin önerisine uyun." },
    ],
    services: TEKSTIL,
    related: ["koltuk-ve-kanepe-temizligi", "koltuk-takimi-secimi", "evcil-hayvanla-ortak-eve-gecmek"],
  },
  {
    slug: "beyaz-camasir-sararmasi",
    title: "Beyaz Çamaşır Neden Sararır? Beyazları Korumanın Yolları",
    metaTitle: "Beyaz Çamaşır Sararması: Nedenleri ve Çözüm Önerileri",
    description: "Beyaz çamaşırlar neden sararır ve grileşir? Yanlış ayırma, fazla deterjan, ter ve deodorant lekeleri, sıcaklık seçimi, ağartıcı kullanımı ve kurutma ipuçları.",
    audience: "cift",
    keywords: ["beyaz çamaşır sararması", "beyazlar nasıl beyazlatılır", "grileşen çamaşır", "gömlek yaka sararması", "çamaşır beyazlatma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çeyizden gelen bembeyaz havlu ve nevresimleri ilk günkü gibi korumak için.",
    body: `Çeyizden gelen bembeyaz nevresimler, havlular ve gömlekler zamanla sararabilir ya da grileşebilir. Bunun nedeni çoğu zaman yanlış yıkama alışkanlıklarıdır. Birkaç basit kurala uyarak beyazlarınızın parlaklığını uzun süre koruyabilirsiniz.

## Sararmanın nedenleri

- **Yanlış ayırma:** Beyazları renkli çamaşırlarla yıkamak, zamanla gri bir ton bırakır.
- **Fazla deterjan:** Durulanmayan deterjan kalıntıları kumaşta birikerek sararma yapar.
- **Ter ve deodorant:** Özellikle koltuk altı ve yaka bölgelerinde sarı lekeler oluşturur.
- **Sert su:** Mineraller kumaşta birikerek donukluğa neden olabilir.
- **Saklama:** Uzun süre kapalı ve nemli ortamda bekleyen beyazlar sararabilir.

## Doğru yıkama

Beyazları her zaman ayrı yıkayın. Kumaş etiketinin izin verdiği en uygun sıcaklığı seçin; pamuklu beyazlar genellikle daha yüksek sıcaklıklara dayanır. Deterjanı ölçülü kullanın ve makineyi aşırı doldurmayın; çamaşırların suyla serbestçe hareket etmesi temizliği artırır.

## Lekeler için ön işlem

Yaka ve koltuk altı gibi sararmaya yatkın bölgelere yıkamadan önce sıvı deterjan ya da leke çıkarıcı sürüp kısa süre bekletin. Ter lekelerini beklemeden yıkamak kalıcı hâle gelmelerini önler. Leke çıkarma için ayrı rehberimize de göz atabilirsiniz.

## Ağartıcılar

Oksijenli ağartıcılar pek çok beyaz kumaş için daha nazik bir seçenektir. Çamaşır suyu ise yalnızca etiketin izin verdiği pamuklu beyazlarda ve talimatlara uygun şekilde kullanılmalıdır. Çamaşır suyunu asla sirke ya da başka temizlik ürünleriyle karıştırmayın. Fazla kullanılan çamaşır suyu kumaşı yıpratabilir ve paradoksal olarak sararmaya neden olabilir.

## Kurutma ve saklama

Beyazları mümkünse açık havada kurutmak tazelik hissi verir; ancak uzun süre yoğun güneşte bırakmak bazı kumaşları yıpratabilir. Saklarken beyazları tamamen kuru olduklarından emin olarak, havalanan bir dolapta tutun. Plastik poşet yerine pamuklu torbalar tercih edin.

## Çeyiz beyazları için

Uzun süre kullanılmadan saklanan çeyiz nevresimleri ve masa örtüleri kendiliğinden sararabilir. Bu parçaları yılda bir kez havalandırmak, gerekirse yıkayıp tamamen kuruttuktan sonra yeniden kaldırmak sararmayı önler.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Beyaz çamaşırlar neden grileşir?", a: "Renkli çamaşırlarla birlikte yıkanmak ve deterjan kalıntıları grileşmenin yaygın nedenleridir." },
      { q: "Çamaşır suyu her beyaza kullanılır mı?", a: "Hayır. Yalnızca etiketin izin verdiği kumaşlarda ve talimatlara uygun şekilde kullanılmalıdır." },
      { q: "Yaka sararması nasıl önlenir?", a: "Yıkamadan önce leke çıkarıcıyla ön işlem yapmak ve gömlekleri beklemeden yıkamak yardımcı olur." },
    ],
    services: TEKSTIL,
    related: ["camasir-yikama-rehberi", "kiyafet-lekesi-cikarma", "havlu-yumusatma"],
  },
  {
    slug: "yun-ve-kazak-bakimi",
    title: "Yün ve Kazak Bakımı: Tüylenme, Çekme ve Saklama",
    metaTitle: "Kazak Bakımı: Tüylenme ve Çekmeyi Önleme Rehberi",
    description: "Yün kazak nasıl yıkanır? Elde ve makinede yıkama, çekmeyi önleme, tüylenmeyi giderme, sermeden kurutma, güveye karşı saklama ve katlama ipuçları.",
    audience: "cift",
    keywords: ["kazak bakımı", "yün kazak yıkama", "kazak tüylenmesi", "kazak çekmesi", "yünlü saklama"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kışlık kazaklarınızı çekmeden ve tüylenmeden korumak için.",
    body: `Yün ve triko kazaklar kış gardırobunun en sıcak parçalarıdır. Ancak yanlış yıkama ve kurutma, kazakların çekmesine, şeklinin bozulmasına ve tüylenmesine neden olabilir. Doğru bakımla en sevdiğiniz kazakları uzun yıllar kullanabilirsiniz.

## Etiketi okuyun

Yün, kaşmir ve karışımlı triko kumaşların bakım koşulları birbirinden farklıdır. Bazıları yalnızca kuru temizleme, bazıları elde yıkama, bazıları ise makinede yün programında yıkanabilir. Etiketi okumak, kazağınızı korumanın ilk adımıdır.

## Elde yıkama

1. Lavaboyu ya da bir leğeni ılık değil, serin suyla doldurun.
2. Yünlüler için uygun hafif bir deterjan ekleyin.
3. Kazağı suya batırın ve ovmadan, hafifçe bastırarak yıkayın.
4. Kısa süre bekletip temiz suyla aynı sıcaklıkta durulayın.
5. Kazağı bükmeden, avuçlarınızla bastırarak suyunu alın.

Sıcak su ve ovma, yün liflerinin birbirine kenetlenerek çekmesine neden olur.

## Makinede yıkama

Etiket izin veriyorsa makinenin yün ya da hassas programını seçin. Kazağı ters çevirip bir çamaşır filesine koymak sürtünmeyi azaltır. Düşük devirli sıkma tercih edin.

## Kurutma

Kazağı asla askıya asmayın; ağırlığıyla uzar ve şekli bozulur. Bir havlunun üzerine yayıp havluyla birlikte rulo yaparak fazla suyunu alın. Ardından düz bir yüzeye, şeklini düzelterek serin ve kurumaya bırakın. Doğrudan güneşten ve kaloriferden uzak tutun. Kurutma makinesi çoğu yünlü için uygun değildir.

## Tüylenme ve saklama

Sürtünme bölgelerinde oluşan küçük tüy topları için tüy alma makinesi ya da tarağı nazikçe kullanılabilir. Kazakları katlayarak saklayın. Sezon sonunda temiz ve tamamen kuru olarak, nefes alan torbalarda saklayın. Lavanta keseleri ya da sedir parçaları güveye karşı kullanılabilir.

## Ne sıklıkla yıkanmalı?

Yün kazaklar her giyişten sonra yıkanmak zorunda değildir. Yün doğal olarak kokuyu daha az tutar. Giydikten sonra kazağı havalandırmak, küçük lekeleri nokta temizliğiyle gidermek ve yalnızca gerektiğinde yıkamak hem kumaşı korur hem de enerji tasarrufu sağlar. Kaşmir ve ince trikolar için bu kural daha da önemlidir; her yıkama lifleri biraz daha yıpratır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Çeken kazak eski hâline gelir mi?", a: "Hafif çekmelerde bazı yöntemler işe yarayabilir ama yün lifleri kalıcı olarak kenetlendiyse genellikle tamamen geri dönmez." },
      { q: "Kazak neden tüylenir?", a: "Sürtünme ve liflerin kırılması tüylenmeye neden olur. Ters yıkamak ve file kullanmak azaltır." },
      { q: "Kazak askıda saklanır mı?", a: "Hayır. Askıda uzar ve şekli bozulur; katlanarak saklanmalıdır." },
    ],
    services: TEKSTIL,
    related: ["camasir-yikama-rehberi", "kis-dugunune-ne-giyilir", "ceyiz-saklama"],
  },
  {
    slug: "ayakkabi-temizligi",
    title: "Ayakkabı Temizliği: Spor, Deri ve Süet Ayakkabı Bakımı",
    metaTitle: "Ayakkabı Nasıl Temizlenir? Spor, Deri ve Süet Rehberi",
    description: "Ayakkabı nasıl temizlenir? Beyaz spor ayakkabı, deri ve rugan, süet ve nubuk için yöntemler, koku giderme, kurutma, yağmur sonrası bakım ve saklama.",
    audience: "cift",
    keywords: ["ayakkabı temizliği", "beyaz spor ayakkabı temizleme", "süet ayakkabı temizliği", "deri ayakkabı bakımı", "ayakkabı kokusu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Spor ayakkabıdan düğün ayakkabısına, her ayakkabı için doğru bakım.",
    body: `Ayakkabılar, doğru bakımla çok daha uzun ömürlü olur. Spor ayakkabılar, deri ayakkabılar ve süet botlar farklı malzemelerden yapıldığı için her birinin temizlik yöntemi de farklıdır. Düğün ayakkabılarınızı ve günlük ayakkabılarınızı korumak için temel bilgiler işinizi kolaylaştırır.

## Beyaz spor ayakkabı

Bağcıkları ve tabanlıkları çıkarın. Ilık su ve az bulaşık deterjanıyla nemlendirdiğiniz yumuşak bir fırçayla dış yüzeyi ve tabanı fırçalayın. Kenar lastiklerindeki kirler için karbonat ve su macunu etkili olabilir. Bağcıkları ayrıca yıkayın. Bazı spor ayakkabılar makinede yıkanabilir; üretici etiketini kontrol edin ve bir çamaşır filesi içinde, düşük sıcaklıkta yıkayın.

## Deri ve rugan

Deri ayakkabıların tozunu yumuşak bir bezle alın, ardından hafif nemli bir bezle silin. Tamamen kuruduktan sonra ayakkabının rengine uygun boya ya da krem sürüp parlatın. Rugan ayakkabılar için yumuşak bir bez ve özel rugan temizleyicileri yeterlidir. Düğün ayakkabılarınızı kullandıktan sonra bu şekilde temizleyip saklayabilirsiniz.

## Süet ve nubuk

Süet suya karşı çok hassastır. Kuru temizlik yapın: süet fırçası ve süet silgisiyle tozu ve lekeleri hafifçe alın. Fırçayı tüylerin yönünde hareket ettirmek dokuyu korur. Süet ayakkabılar için koruyucu sprey kullanmak su ve lekelere karşı koruma sağlar.

## Koku giderme

Ayakkabı içine karbonat serpip bir gece bekletmek ve ertesi gün silkelemek kokuyu azaltır. Tabanlıkları düzenli olarak yıkayın ya da değiştirin. Ayakkabıları her gün aynı çifti giymek yerine dönüşümlü kullanmak, kurumaları için zaman tanır.

## Kurutma ve saklama

Islanan ayakkabıların içine gazete kâğıdı doldurarak oda sıcaklığında kurutun. Kalorifer ya da saç kurutma makinesi deriyi çatlatabilir ve yapıştırıcıları gevşetebilir. Saklarken ayakkabıları temiz ve kuru olarak, havalanan bir dolapta, mümkünse kutularında ya da kalıplarıyla tutun.

## Düğün ayakkabısı için

Düğün ayakkabılarınızı törenden sonra yumuşak bir bezle temizleyip tamamen kuruttuktan sonra kutusunda saklayın. Saten ve kumaş ayakkabılardaki lekeler için profesyonel temizleme hizmeti daha güvenlidir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Spor ayakkabı makinede yıkanır mı?", a: "Bazı modeller yıkanabilir. Üretici etiketini kontrol edin ve düşük sıcaklıkta, file içinde yıkayın." },
      { q: "Süet ayakkabı suyla temizlenir mi?", a: "Genellikle hayır. Süet fırçası ve silgisiyle kuru temizlik önerilir." },
      { q: "Islanan ayakkabı nasıl kurutulur?", a: "İçine gazete doldurarak oda sıcaklığında, ısı kaynağından uzak kurutun." },
    ],
    services: TEKSTIL,
    related: ["ayakkabilik-ve-portmanto-secimi", "gelin-ayakkabisi-secimi", "damat-ayakkabisi-secimi"],
  },
  {
    slug: "havlu-yumusatma",
    title: "Havlu Yumuşatma: Sertleşen Havlular Nasıl Yumuşar?",
    metaTitle: "Sert Havlu Nasıl Yumuşatılır? Yıkama ve Kurutma Rehberi",
    description: "Havlular neden sertleşir ve nasıl yumuşatılır? Fazla deterjan ve yumuşatıcı etkisi, sirke ile durulama, sıcaklık seçimi, kurutma ve havlu ömrünü uzatma.",
    audience: "cift",
    keywords: ["havlu yumuşatma", "sert havlu", "havlu nasıl yumuşar", "havlu yıkama", "çeyiz havlusu bakımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çeyiz havlularınızı ilk günkü gibi yumuşak ve emici tutmak için.",
    body: `Çeyizden gelen yumuşacık havlular zamanla sertleşip emiciliğini kaybedebilir. Bunun en yaygın nedeni, şaşırtıcı biçimde fazla deterjan ve yumuşatıcı kullanımıdır. Birkaç basit değişiklikle havlularınızı yeniden yumuşak ve emici hâle getirebilirsiniz.

## Havlular neden sertleşir?

- **Fazla deterjan:** Durulanmayan deterjan kalıntıları liflerde birikir ve havluyu sertleştirir.
- **Yumuşatıcı:** Paradoksal olarak yumuşatıcı, liflerin üzerini kaplayarak zamanla emiciliği azaltır.
- **Sert su:** Suyun içindeki mineraller liflerde birikebilir.
- **Yanlış kurutma:** Güneşte uzun süre kuruyan ya da kalorifer üzerinde kurutulan havlular sertleşir.

## Doğru yıkama

Deterjanı ölçülü kullanın; çoğu zaman önerilenden biraz az deterjan yeterlidir. Havluları makineyi aşırı doldurmadan, diğer çamaşırlardan ayrı yıkayın. Etiketin izin verdiği sıcaklığı seçin. Ekstra durulama programı kullanmak kalıntıları azaltır.

## Yumuşatıcı yerine

Yumuşatıcıyı tamamen bırakmak ya da her yıkamada kullanmamak havluların emiciliğini korur. Bazı kişiler yumuşatıcı haznesine bir miktar beyaz sirke koyarak kalıntıları azaltmayı tercih eder. Sirkeyi çamaşır suyu ya da başka ürünlerle asla birlikte kullanmayın ve makinenizin kullanım kılavuzunda sirke kullanımına izin verildiğinden emin olun.

## Kurutma

Kurutma makinesi kullanıyorsanız, makine topları havlu liflerini kabartarak yumuşaklık sağlar. Açık havada kurutacaksanız havluları asmadan önce silkeleyerek lifleri açın. Uzun süre yoğun güneşte bırakmayın. Kalorifer üzerinde kurutmak havluyu sertleştirir.

## Yeni havluların ilk yıkaması

Yeni havlular, üretimden kalan kaplamalar nedeniyle ilk başta az emici olabilir. Kullanmadan önce bir iki kez yıkamak emiciliklerini artırır. Renkli havluları ilk yıkamalarda ayrı yıkayın; boya verebilirler.

## Havlu ömrünü uzatmak

Havluları her kullanımdan sonra asarak kurumalarını sağlayın; nemli havlu kötü koku yapar ve lifleri yıpratır. Banyo havlularını düzenli aralıklarla değiştirmek ve yıkamak hijyen açısından da önemlidir. Fermuarlı, cırt cırtlı ya da metal parçalı kıyafetlerle birlikte yıkamamak havluların iplik çekmesini önler. Yeni bir havlu takımı aldığınızda, eski havluları temizlik bezi olarak değerlendirebilirsiniz.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Yumuşatıcı havluyu sertleştirir mi?", a: "Uzun vadede liflerin üzerini kaplayarak emiciliği azaltabilir. Her yıkamada kullanmamak önerilir." },
      { q: "Yeni havlu neden su emmiyor?", a: "Üretimden kalan kaplamalar emiciliği azaltabilir. Bir iki yıkamadan sonra düzelir." },
      { q: "Havlular hangi sıcaklıkta yıkanmalı?", a: "Etiketteki öneriye uyun. Pamuklu havlular genellikle daha yüksek sıcaklıklara dayanır." },
    ],
    services: TEKSTIL,
    related: ["havlu-ve-bornoz-secimi", "camasir-yikama-rehberi", "beyaz-camasir-sararmasi"],
  },
];
