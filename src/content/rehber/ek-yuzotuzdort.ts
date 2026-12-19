import type { Guide } from "./types";

/** 134. dalga: düğün temaları ve renkleri — rustik, minimalist, vintage, bohem temalar; bordo, pudra pembe, zümrüt yeşili, lacivert ve altın renkli düğünler. */
const D = "2026-12-19";

const SERVIS = [
  { label: "Organizasyon", href: "/kategori/organizasyon" },
  { label: "Çiçekçi", href: "/kategori/cicekci" },
];

export const EK_YUZOTUZDORT: Guide[] = [
  {
    slug: "rustik-dugun-temasi",
    title: "Rustik Düğün Teması: Ahşap, Doğal Çiçekler ve Sıcak Işıklar",
    metaTitle: "Rustik Düğün Teması Nasıl Hazırlanır?",
    description: "Rustik düğün teması için mekan seçimi, ahşap ve çuval dokulu süslemeler, kır çiçekleri, aydınlatma, davetiye, gelinlik ve damatlık uyumu, menü ve bütçe dostu fikirler.",
    audience: "cift",
    topic: "mekan",
    keywords: ["rustik düğün", "rustik düğün konsepti", "rustik masa süsleme", "rustik düğün dekorasyonu", "doğal düğün teması"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Ahşap dokular, kır çiçekleri ve sıcak ışıklarla samimi bir rustik düğün kurmak için ayrıntılı rehber.",
    body: `Rustik düğün, doğal malzemeleri, sade süslemeleri ve samimi atmosferiyle özellikle kır, bağ ve bahçe düğünlerinde çok sevilen bir temadır. Gösterişten çok sıcaklık ve doğallık hissi yaratmayı amaçlar.

## Mekan seçimi

Bağ evleri, çiftlik alanları, ağaçlıklı bahçeler ve taş binalar rustik temaya doğal olarak uyar. Kapalı bir salonda da ahşap masalar, doğal ışık ve yeşilliklerle rustik bir hava yaratılabilir. Mekan fikirleri için [bağ evinde düğün](/rehber/bag-evinde-dugun) ve [kır düğünü rehberi](/rehber/kir-dugunu-rehberi) yazılarına bakabilirsiniz.

## Masa ve süsleme

- Örtüsüz ahşap masalar ya da keten masa örtüleri
- Çuval ya da keten dokulu runner'lar
- Cam kavanozlarda kır çiçekleri ve mumlar
- Ahşap kütük kesitleri üzerinde masa numaraları
- Kraft kağıttan isimlikler

## Çiçekler

Papatya, lavanta, okaliptüs, başak ve mevsimin kır çiçekleri rustik temanın vazgeçilmezleridir. Gösterişli ve sıkı buketler yerine serbest ve doğal görünen düzenlemeler tercih edilir. Çiçek seçimi için [düğün çiçekleri seçimi](/rehber/dugun-cicekleri-secimi) yazısına göz atabilirsiniz.

## Aydınlatma

Ağaçlara asılan ampul zincirleri, fenerler ve bol mum, akşam saatlerinde rustik atmosferi tamamlar. Dış mekanda rüzgara karşı korumalı mumluklar kullanmak güvenliği artırır.

## Davetiye ve kağıt ürünler

Kraft kağıt, doğal liflerden kağıtlar, ip ya da kurdele bağlama ve kurutulmuş çiçek detayları rustik davetiyeye uygun seçeneklerdir.

## Gelinlik ve damatlık

Bohem ya da sade kesimli gelinlikler, dantel detaylar ve çiçek taç rustik temaya yakışır. Damat için toprak tonlarında takım elbise, yelek ya da askılı pantolon kombinleri tercih edilebilir.

## Menü ve ikram

Açık büfe ya da paylaşımlı tabaklar, köy ekmekleri, yöresel peynirler ve ev yapımı limonata gibi ikramlar temanın samimiyetini artırır.

## Bütçe dostu fikirler

Kavanozlar, ahşap kasalar ve el yapımı süslemeler bütçeyi rahatlatır. Kendin yap fikirleri için [düğün süsleme fikirleri](/rehber/dugun-susleme-fikirleri) yazısına bakabilirsiniz.`,
    faq: [
      { q: "Rustik düğün için hangi mekan uygun?", a: "Bağ evleri, çiftlikler, ağaçlıklı bahçeler ve taş binalar rustik temaya en çok uyan mekanlardır." },
      { q: "Rustik düğünde hangi çiçekler kullanılır?", a: "Papatya, lavanta, okaliptüs, başak ve mevsimin kır çiçekleri sık tercih edilir." },
      { q: "Salonda rustik düğün yapılır mı?", a: "Evet, ahşap masalar, doğal dokular ve yeşilliklerle kapalı mekanda da rustik bir hava yaratılabilir." },
    ],
    services: SERVIS,
    related: ["dugun-konsepti-fikirleri", "kir-dugunu-susleme", "bag-evinde-dugun"],
  },
  {
    slug: "minimalist-dugun",
    title: "Minimalist Düğün: Az ve Öz Bir Kutlama Nasıl Planlanır?",
    metaTitle: "Minimalist Düğün Teması ve Planlama Rehberi",
    description: "Minimalist düğün için sade renk paleti, az ama etkili süsleme, kısa davetli listesi, modern mekanlar, sade gelinlik ve davetiye, menü ve sadeliğin bütçeye etkisi.",
    audience: "cift",
    topic: "mekan",
    keywords: ["minimalist düğün", "sade düğün", "modern düğün teması", "minimal düğün süsleme", "küçük ve şık düğün"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Gereksiz ayrıntılardan arınmış, sade ama şık bir düğün için tema ve planlama önerileri.",
    body: `Minimalist düğün, "az ama öz" yaklaşımıyla gereksiz ayrıntılardan arınmış, sade ve modern bir kutlamadır. Amaç süslemeyi azaltmak değil, her detayı bilinçli seçerek temiz ve zarif bir bütünlük yaratmaktır.

## Renk paleti

Beyaz, kırık beyaz, gri, bej ve yeşil tonları minimalist temanın temelini oluşturur. Tek bir vurgu rengi seçmek bütünlüğü korur. Palet oluşturmak için [düğün renk paleti](/rehber/dugun-renk-paleti) yazısına göz atabilirsiniz.

## Mekan

Geniş pencereli modern mekanlar, beyaz duvarlı galeriler, çatı katları ya da sade bahçeler minimalist düğüne uygundur. Mekanın kendi mimarisi güçlüyse az süsleme yeterlidir. Ayrıntılar için [teras ve çatı katında düğün](/rehber/teras-ve-cati-katinda-dugun) yazısına bakabilirsiniz.

## Süsleme

- Masalarda tek tür çiçek ya da sadece yeşillikler
- İnce cam vazolar ve sade mumluklar
- Düz ve tek renk masa örtüleri ya da örtüsüz masalar
- Grafik ve sade yazı karakterli isimlikler

## Gelinlik ve damatlık

Temiz kesimli, süslemesiz saten ya da krep gelinlikler, sade bir topuz ve az takı minimalist görünümü tamamlar. Damat için tek renk, iyi oturan bir takım elbise yeterlidir. Model fikirleri için [sade gelinlik modelleri](/rehber/sade-gelinlik-modelleri) yazısına göz atabilirsiniz.

## Davetiye

Beyaz ya da açık tonlu kağıt, sade yazı karakteri ve az bilgi minimalist davetiyenin temel özellikleridir. Dijital davetiye de bu temaya uygun bir seçenektir: [dijital davetiye](/rehber/dijital-davetiye)

## Davetli listesi

Minimalist düğün çoğu zaman daha küçük bir davetli listesiyle birlikte düşünülür. Yakın aile ve arkadaşlarla yapılan bir kutlama, her misafirle daha çok vakit geçirmenizi sağlar: [davetli listesi nasıl kısaltılır](/rehber/davetli-listesi-nasil-kisaltilir)

## Menü

Az sayıda ama özenle hazırlanmış yemekler, sade sunumlar ve tek bir imza tatlı minimalist yaklaşıma uyar.

## Bütçeye etkisi

Daha az süsleme ve küçük davetli listesi bütçeyi rahatlatabilir; ancak kaliteli malzeme ve iyi bir mekan seçimi minimalist düğünde daha belirleyici olur. Tasarruf fikirleri için [düğün masraflarını azaltma](/rehber/dugun-masraflarini-azaltma) yazısına bakabilirsiniz.`,
    faq: [
      { q: "Minimalist düğün nedir?", a: "Gereksiz ayrıntılardan arınmış, sade renklerle ve az ama etkili süslemeyle yapılan modern bir kutlamadır." },
      { q: "Minimalist düğün daha mı ucuz?", a: "Daha az süsleme ve küçük davetli listesi bütçeyi rahatlatabilir, ancak mekan ve malzeme kalitesi daha belirleyici olur." },
      { q: "Minimalist düğüne hangi gelinlik yakışır?", a: "Temiz kesimli, süslemesiz saten ya da krep gelinlikler minimalist temaya en çok uyan modellerdir." },
    ],
    services: SERVIS,
    related: ["dugun-konsepti-fikirleri", "sade-gelinlik-modelleri", "davetli-listesi-nasil-kisaltilir"],
  },
  {
    slug: "vintage-dugun-temasi",
    title: "Vintage Düğün Teması: Nostaljik ve Zarif Bir Atmosfer",
    metaTitle: "Vintage Düğün Teması Nasıl Hazırlanır?",
    description: "Vintage düğün teması için dönem seçimi, antika eşyalar, dantel ve pastel tonlar, nostaljik gelinlik ve damatlık, davetiye, müzik, fotoğraf köşesi ve uygun mekan önerileri.",
    audience: "cift",
    topic: "mekan",
    keywords: ["vintage düğün", "nostaljik düğün", "vintage düğün süsleme", "retro düğün teması", "vintage masa düzeni"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Antika detaylar, dantel dokular ve nostaljik müziklerle vintage bir düğün atmosferi kurmak için rehber.",
    body: `Vintage düğün, geçmiş dönemlerin zarafetini ve nostaljisini bugüne taşıyan bir temadır. Antika eşyalar, dantel detaylar, pastel tonlar ve eski müzikler, misafirlere zamanda yolculuk hissi yaşatır.

## Dönem seçin

Vintage geniş bir kavramdır. Yirmili yılların ışıltılı stili, ellili yılların pastel ve puantiyeli havası ya da yetmişlerin bohem dokusu birbirinden çok farklıdır. Bir dönem seçmek, tüm detaylarda tutarlılık sağlar.

## Mekan

Tarihi konaklar, köşkler, eski binalardan dönüştürülmüş mekanlar ve bahçeler vintage temaya doğal olarak uyar. Ayrıntılar için [tarihi köşk ve konakta düğün](/rehber/tarihi-kosk-ve-konakta-dugun) yazısına bakabilirsiniz.

## Süsleme ve dekor

- Antika şamdanlar, eski kitaplar ve çerçeveler
- Dantel masa örtüleri ve kurdeleler
- Farklı desenlerde eski porselen fincan ve tabaklar
- Eski bavullar, daktilolar ve plakçalarlar gibi dekoratif objeler
- Pastel tonlarda güller ve şakayıklar

Antika objeleri kiralama firmalarından ya da aile büyüklerinden temin etmek hem bütçe hem anlam açısından değerlidir.

## Gelinlik ve damatlık

Dantel, uzun kollu ya da düşük omuzlu gelinlikler, inci aksesuarlar ve kısa tül duvaklar vintage görünüme yakışır. Damat için yelekli takımlar, papyon ve cep saati gibi detaylar uyumlu olur. Model fikirleri için [vintage gelinlik](/rehber/vintage-gelinlik) yazısına göz atabilirsiniz.

## Davetiye

Mühür mumu, eski yazı karakterleri, kurdeleler ve dokulu kağıtlar vintage davetiyenin öne çıkan detaylarıdır.

## Müzik ve eğlence

Seçtiğiniz dönemin müzikleri, canlı müzik grubu ya da eski şarkıların yeni yorumları atmosferi tamamlar. Müzik planlaması için [düğün müziği, DJ ve orkestra](/rehber/dugun-muzigi-dj-orkestra) yazısına bakabilirsiniz.

## Fotoğraf köşesi

Eski bir koltuk, çerçeveler ve antika objelerle hazırlanmış bir fotoğraf köşesi misafirlerin en sevdiği alan olabilir: [düğün fotoğraf köşesi](/rehber/dugun-fotograf-kosesi)

## Dikkat edilecekler

Çok fazla obje kalabalık bir görüntü yaratabilir. Her masada birkaç seçilmiş parça kullanmak daha zarif bir sonuç verir.`,
    faq: [
      { q: "Vintage düğün için hangi mekan uygun?", a: "Tarihi konaklar, köşkler, eski binalardan dönüştürülmüş mekanlar ve bahçeler vintage temaya en uygun yerlerdir." },
      { q: "Vintage düğün süslemesi için antika eşya nereden bulunur?", a: "Kiralama firmaları, antikacılar ve aile büyüklerinin eşyaları iyi kaynaklardır." },
      { q: "Vintage gelinlik nasıl olmalı?", a: "Dantel, uzun kollu ya da düşük omuzlu modeller ve inci aksesuarlar vintage temaya yakışır." },
    ],
    services: SERVIS,
    related: ["dugun-konsepti-fikirleri", "vintage-gelinlik", "tarihi-kosk-ve-konakta-dugun"],
  },
  {
    slug: "bohem-dugun-temasi",
    title: "Bohem Düğün Teması: Özgür Ruhlu ve Doğal Bir Kutlama",
    metaTitle: "Bohem Düğün Teması Nasıl Hazırlanır?",
    description: "Bohem düğün teması için mekan, makrome ve pampas otu süslemeler, yer minderleri, toprak tonları, bohem gelinlik ve çiçek taç, davetiye ve rahat bir kutlama için öneriler.",
    audience: "cift",
    topic: "mekan",
    keywords: ["bohem düğün", "boho düğün", "bohem düğün süsleme", "pampas otu düğün", "makrome düğün"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Makrome, pampas otu ve toprak tonlarıyla özgür ruhlu bir bohem düğün kurmak için öneriler.",
    body: `Bohem düğün, kurallardan çok rahatlığı, doğallığı ve kişisel tarzı ön plana çıkaran özgür ruhlu bir temadır. Toprak tonları, el yapımı detaylar ve rahat oturma alanlarıyla misafirlere festival havasında bir kutlama yaşatır.

## Mekan

Sahil, orman açıklığı, bağ, bahçe ya da çadır kurulan açık alanlar bohem temaya çok uygundur. Ayrıntılar için [sahil düğünü rehberi](/rehber/sahil-dugunu-rehberi) ve [çadır düğünü](/rehber/cadir-dugunu) yazılarına bakabilirsiniz.

## Süsleme

- Makrome perdeler ve nikah kemeri
- Pampas otu ve kurutulmuş çiçekler
- Yer halıları, minderler ve alçak masalar
- Hasır ve rattan sepetler
- Ağaçlara asılan fenerler ve ampul zincirleri

## Renkler

Bej, kum, terrakota, hardal, adaçayı yeşili ve kahve tonları bohem paletin temelini oluşturur. Kurutulmuş çiçekler bu tonlarla çok uyumludur.

## Gelinlik ve aksesuar

Hafif ve akışkan kumaşlı, dantel detaylı gelinlikler, düşük topuz ya da açık dalgalı saç ve çiçek taç bohem gelinin klasik görünümüdür. Model fikirleri için [bohem gelinlik](/rehber/bohem-gelinlik) ve [çiçek taç modelleri](/rehber/cicek-tac-modelleri) yazılarına göz atabilirsiniz.

## Damat

Keten takım, açık renk gömlek ve kravatsız rahat kombinler bohem temaya uygundur. Toprak tonlarında yelek ya da askı da şık bir detay olabilir.

## Oturma düzeni

Klasik yuvarlak masalar yerine uzun ahşap masalar, yer minderleriyle lounge alanları ve farklı oturma köşeleri misafirlerin daha rahat sohbet etmesini sağlar. Yaşlı misafirler için mutlaka rahat sandalyeler de bulundurun: [düğünde yaşlı ve engelli misafirler](/rehber/dugunde-yasli-ve-engelli-misafirler)

## Davetiye

Kraft kağıt, el yazısı karakterler, kurutulmuş çiçek ve toprak tonları bohem davetiyenin özelliklerindendir.

## Dış mekan planlaması

Açık alanda yapılan bohem düğünlerde hava koşulları için bir yedek plan şarttır: [düğünde yağmur B planı](/rehber/dugunde-yagmur-b-plani)`,
    faq: [
      { q: "Bohem düğün nasıl olur?", a: "Toprak tonları, makrome, pampas otu, yer minderleri ve rahat bir atmosferle yapılan özgür ruhlu bir kutlamadır." },
      { q: "Bohem düğüne hangi gelinlik yakışır?", a: "Hafif, akışkan kumaşlı ve dantel detaylı gelinlikler ile çiçek taç bohem temaya uygundur." },
      { q: "Bohem düğünde oturma düzeni nasıl olmalı?", a: "Uzun ahşap masalar ve lounge alanları tercih edilebilir; yaşlı misafirler için rahat sandalyeler bulundurulmalıdır." },
    ],
    services: SERVIS,
    related: ["dugun-konsepti-fikirleri", "bohem-gelinlik", "cicek-tac-modelleri"],
  },
  {
    slug: "bordo-dugun-temasi",
    title: "Bordo Düğün Teması: Sonbahar ve Kış İçin Asil Bir Renk",
    metaTitle: "Bordo Düğün Teması: Süsleme ve Renk Uyumu",
    description: "Bordo renkli düğün için yakışan renk kombinasyonları, çiçekler, masa süsleme, davetiye, nedime elbisesi, damat aksesuarları, kına ve mevsim uyumu önerileri.",
    audience: "cift",
    keywords: ["bordo düğün", "bordo düğün süsleme", "bordo beyaz düğün", "bordo gold düğün", "bordo nedime elbisesi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Bordo rengini düğününüzün ana rengi yapmak için kombinasyon, çiçek ve süsleme önerileri.",
    body: `Bordo, derinliği ve sıcaklığıyla özellikle sonbahar ve kış düğünlerinde asil ve romantik bir atmosfer yaratır. Doğru tonlarla birleştirildiğinde hem klasik hem modern düğünlere uyum sağlar.

## Bordo ile yakışan renkler

- **Bordo ve beyaz:** Temiz ve klasik bir kontrast.
- **Bordo ve altın:** Işıltılı ve görkemli bir akşam düğünü.
- **Bordo ve pudra:** Yumuşak ve romantik bir geçiş.
- **Bordo ve koyu yeşil:** Doğal ve kışa uygun bir palet.
- **Bordo ve lacivert:** Derin ve modern bir kombinasyon.

## Çiçekler

Bordo güller, koyu kırmızı şakayıklar, dalya ve ranunculus bordo temanın sık kullanılan çiçekleridir. Okaliptüs ve koyu yeşil yapraklar düzenlemeleri dengeler. Çiçek anlamları için [gelin buketi çiçek anlamları](/rehber/gelin-buketi-cicek-anlamlari) yazısına göz atabilirsiniz.

## Masa süsleme

Beyaz ya da krem masa örtüsü üzerinde bordo peçeteler, altın çatal bıçak ve mumlar zarif bir görünüm sağlar. Kadife runner'lar kış düğünlerine sıcaklık katar. Daha fazla fikir için [düğün masa süsleme](/rehber/dugun-masa-susleme) yazısına bakabilirsiniz.

## Nedime ve damat

Bordo nedime elbiseleri, damatta bordo papyon, kravat ya da cep mendili temayı kıyafetlere taşır. Damat aksesuarları için [damat aksesuarları](/rehber/damat-aksesuarlari) yazısına göz atabilirsiniz.

## Davetiye

Krem kağıt üzerine bordo yazı, altın varak detaylar ya da bordo zarf temayı ilk andan misafirlere hissettirir.

## Mevsim uyumu

Bordo, sonbahar yaprakları ve kış ışıklarıyla çok uyumludur. Yaz düğünlerinde ise bordoyu yalnızca vurgu rengi olarak kullanıp açık tonlarla dengelemek daha ferah bir görünüm sağlar. Mevsim fikirleri için [kış düğünü rehberi](/rehber/kis-dugunu-rehberi) yazısına bakabilirsiniz.

## Kına gecesi

Bordo ve kırmızı tonlar kına gecesine de çok yakışır. Kına ve düğün paletlerini birbirine bağlamak bütünlük sağlar.

## Dikkat edilecekler

Bordo koyu bir renk olduğu için kapalı ve az ışıklı mekanlarda çok fazla kullanmak ortamı ağırlaştırabilir. Açık tonlar ve iyi aydınlatmayla dengelemek önemlidir.`,
    faq: [
      { q: "Bordo hangi renklerle yakışır?", a: "Beyaz, altın, pudra, koyu yeşil ve lacivert bordo ile çok uyumludur." },
      { q: "Bordo düğün hangi mevsime uygun?", a: "Sonbahar ve kış için idealdir; yazın bordoyu vurgu rengi olarak kullanmak daha ferah olur." },
      { q: "Bordo temada hangi çiçekler kullanılır?", a: "Bordo güller, koyu kırmızı şakayıklar, dalya ve ranunculus sık tercih edilir." },
    ],
    services: SERVIS,
    related: ["dugun-renk-paleti", "dugun-masa-susleme", "kis-dugunu-rehberi"],
  },
  {
    slug: "pudra-pembe-dugun-temasi",
    title: "Pudra Pembe Düğün Teması: Romantik ve Yumuşak Bir Palet",
    metaTitle: "Pudra Pembe Düğün Teması ve Süsleme Fikirleri",
    description: "Pudra pembe düğün teması için yakışan renk kombinasyonları, çiçekler, masa süsleme, davetiye, nedime elbiseleri, pasta, mevsim uyumu ve aşırıya kaçmama önerileri.",
    audience: "cift",
    keywords: ["pudra pembe düğün", "pudra düğün süsleme", "pembe beyaz düğün", "pudra gold düğün", "pudra nedime elbisesi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Pudra pembeyi romantik ve zarif bir düğün paletine dönüştürmek için kombinasyon ve süsleme önerileri.",
    body: `Pudra pembe, yumuşak ve romantik etkisiyle düğünlerin en sevilen renklerinden biridir. Doğru kombinasyonlarla hem zarif hem modern bir atmosfer yaratır; ancak tek başına fazla kullanıldığında tatlı ve çocuksu bir görüntüye kayabilir.

## Pudra ile yakışan renkler

- **Pudra ve beyaz:** Ferah ve romantik.
- **Pudra ve altın ya da rose gold:** Işıltılı ve şık.
- **Pudra ve adaçayı yeşili:** Doğal ve modern.
- **Pudra ve gri:** Sakin ve sofistike.
- **Pudra ve bordo:** Derinlik katan bir vurgu.

## Çiçekler

Pudra güller, şakayıklar, ranunculus, kır çiçekleri ve beyaz ortanca pudra temasının sık kullanılan çiçekleridir. Okaliptüs ve gümüşi yeşillikler pembeyi dengeler. Gelin buketi fikirleri için [gelin buketi seçimi](/rehber/gelin-buketi-secimi) yazısına göz atabilirsiniz.

## Masa süsleme

Beyaz masa örtüsü üzerine pudra peçeteler, altın detaylı tabaklar ve cam vazolarda çiçekler zarif bir görünüm sağlar. Masa numaralarında ve isimliklerde pudra tonlarını tekrar etmek bütünlük yaratır.

## Nedime elbiseleri

Pudra nedime elbiseleri gelinlikle yumuşak bir uyum yakalar. Nedimelerin farklı tonlarda pudra elbiseler giymesi de modern bir görünüm sağlar: [nedime elbisesi seçimi](/rehber/nedime-elbisesi-secimi)

## Davetiye ve pasta

Pudra zarflar, altın yaldızlı yazılar ve sade tasarımlar davetiyede temayı yansıtır. Pastada pudra kremalar ve taze çiçek süslemeleri uyumlu bir sonuç verir: [düğün pastası seçimi](/rehber/dugun-pastasi-secimi)

## Mevsim uyumu

Pudra pembe ilkbahar ve yaz düğünlerine çok yakışır. Sonbahar ve kış düğünlerinde bordo, koyu yeşil ya da gri ile birleştirerek daha derin bir palet oluşturabilirsiniz. Mevsim fikirleri için [ilkbahar ve sonbahar düğünü](/rehber/ilkbahar-ve-sonbahar-dugunu) yazısına bakabilirsiniz.

## Aşırıya kaçmamak

Her detayın pembe olması yerine pudrayı ana renk, beyazı ve yeşili destek renkleri olarak kullanmak daha dengeli bir görünüm sağlar. Palet kurma ilkeleri için [düğün renk paleti](/rehber/dugun-renk-paleti) yazısına göz atabilirsiniz.

## Gelin ve damat

Pudra temada damat için açık gri ya da bej takım, pudra kravat veya cep mendili şık bir uyum sağlar.`,
    faq: [
      { q: "Pudra pembe hangi renklerle yakışır?", a: "Beyaz, altın, rose gold, adaçayı yeşili, gri ve bordo pudra ile uyumludur." },
      { q: "Pudra düğün hangi mevsime uygun?", a: "İlkbahar ve yaz için idealdir; sonbahar ve kışta daha koyu renklerle birleştirilebilir." },
      { q: "Pudra temada damat ne giymeli?", a: "Açık gri ya da bej takım ve pudra kravat veya cep mendili şık bir uyum sağlar." },
    ],
    services: SERVIS,
    related: ["dugun-renk-paleti", "gelin-buketi-secimi", "nedime-elbisesi-secimi"],
  },
  {
    slug: "zumrut-yesili-dugun-temasi",
    title: "Zümrüt Yeşili Düğün Teması: Doğal ve Görkemli Bir Renk",
    metaTitle: "Zümrüt Yeşili Düğün Teması ve Süsleme Fikirleri",
    description: "Zümrüt yeşili düğün teması için yakışan renkler, yeşillik ağırlıklı süslemeler, kadife ve altın detaylar, nedime elbiseleri, davetiye ve mevsime göre kullanım önerileri.",
    audience: "cift",
    keywords: ["zümrüt yeşili düğün", "yeşil düğün teması", "zümrüt gold düğün", "yeşil beyaz düğün süsleme", "zümrüt nedime elbisesi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Zümrüt yeşilini düğününüzün ana rengi yapmak için kombinasyon, süsleme ve kıyafet önerileri.",
    body: `Zümrüt yeşili, hem doğanın canlılığını hem de mücevherlerin görkemini çağrıştıran güçlü bir renktir. Düğünlerde doğru kullanıldığında şık, sofistike ve akılda kalıcı bir atmosfer yaratır.

## Zümrüt ile yakışan renkler

- **Zümrüt ve altın:** Görkemli ve ışıltılı bir akşam düğünü.
- **Zümrüt ve beyaz:** Ferah ve temiz bir görünüm.
- **Zümrüt ve pudra:** Romantik bir yumuşaklık.
- **Zümrüt ve lacivert:** Derin ve modern bir palet.
- **Zümrüt ve bordo:** Kış düğünlerine uygun zengin bir kombinasyon.

## Yeşillik ağırlıklı süsleme

Zümrüt temada çiçeklerden çok yeşillikler ön plana çıkabilir. Okaliptüs, eğrelti otu, sarmaşık ve monstera yaprakları masaları ve nikah alanını doğal bir şekilde süsler. Beyaz çiçeklerle yeşillik kombinasyonu temiz ve zarif bir sonuç verir. Çiçek seçimi için [düğün çiçekleri seçimi](/rehber/dugun-cicekleri-secimi) yazısına bakabilirsiniz.

## Kadife ve altın detaylar

Zümrüt kadife runner'lar, sandalye kurdeleleri ve altın şamdanlar özellikle kış düğünlerinde lüks bir hava yaratır. Altın çatal bıçak takımları ve cam bardaklar temayı tamamlar.

## Nedime ve damat

Zümrüt yeşili nedime elbiseleri gelinlikle güçlü bir kontrast oluşturur. Damat için koyu yeşil takım elbise, zümrüt kravat ya da cep mendili cesur ama şık bir seçenektir.

## Davetiye

Koyu yeşil zarf, altın varak yazılar ve beyaz kağıt temayı davetiyeye taşır. Yaprak desenleri de doğal bir detay ekler.

## Mevsim uyumu

Zümrüt yeşili kış ve sonbahar düğünlerinde kadife ve altınla, ilkbahar ve yaz düğünlerinde ise beyaz ve açık tonlarla birlikte kullanılabilir. Bahçe düğünlerinde doğal yeşilliklerle bütünleşir: [evin bahçesinde düğün](/rehber/evin-bahcesinde-dugun)

## Takılar

Zümrüt yeşili temada gelin için yeşil taşlı küpe ya da kolye gibi küçük bir detay, temayı gelin görünümüne de taşır. Takı seçimi için [gelin takıları seçimi](/rehber/gelin-takilari-secimi) yazısına göz atabilirsiniz.

## Dikkat edilecekler

Koyu yeşil, az ışıklı mekanlarda ortamı karartabilir. İyi aydınlatma ve beyaz detaylarla dengelemek önemlidir. Palet ilkeleri için [düğün renk paleti](/rehber/dugun-renk-paleti) yazısına bakabilirsiniz.`,
    faq: [
      { q: "Zümrüt yeşili hangi renklerle yakışır?", a: "Altın, beyaz, pudra, lacivert ve bordo zümrüt yeşiliyle uyumludur." },
      { q: "Zümrüt temada hangi çiçekler kullanılır?", a: "Beyaz çiçekler ve okaliptüs, eğrelti otu, sarmaşık gibi bol yeşillik zümrüt temaya yakışır." },
      { q: "Zümrüt yeşili hangi mevsime uygun?", a: "Kış ve sonbaharda kadife ve altınla, ilkbahar ve yazda beyaz ve açık tonlarla kullanılabilir." },
    ],
    services: SERVIS,
    related: ["dugun-renk-paleti", "dugun-cicekleri-secimi", "gelin-takilari-secimi"],
  },
  {
    slug: "lacivert-ve-altin-dugun-temasi",
    title: "Lacivert ve Altın Düğün Teması: Gece Mavisi Bir Zarafet",
    metaTitle: "Lacivert ve Altın Düğün Teması",
    description: "Lacivert ve altın renkli düğün için masa süsleme, çiçekler, yıldız ve gece teması, davetiye, damatlık, nedime elbiseleri, aydınlatma ve mevsim önerileri.",
    audience: "cift",
    keywords: ["lacivert düğün", "lacivert gold düğün", "gece mavisi düğün", "lacivert masa süsleme", "lacivert damatlık"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Gece mavisi ve altın ışıltısıyla zarif bir akşam düğünü kurmak için süsleme ve kıyafet önerileri.",
    body: `Lacivert ve altın, gece göğü ile yıldızları çağrıştıran, zarif ve zamansız bir renk ikilisidir. Özellikle akşam düğünlerinde mumların ve altın detayların lacivertle buluşması etkileyici bir atmosfer yaratır.

## Renk dengesi

Laciverti ana renk, altını vurgu rengi ve beyazı ferahlatıcı renk olarak kullanmak dengeli bir palet oluşturur. Çok fazla altın görüntüyü ağırlaştırabilir; az ve seçilmiş altın detaylar daha şık durur.

## Masa süsleme

- Lacivert masa örtüsü ya da runner, beyaz tabaklar
- Altın çatal bıçak takımı ve altın kenarlı bardaklar
- Beyaz çiçeklerle altın şamdanlar
- Lacivert peçeteler ve altın yazılı isimlikler

Masa düzeni fikirleri için [düğün masa süsleme](/rehber/dugun-masa-susleme) yazısına bakabilirsiniz.

## Çiçekler

Beyaz güller, ortancalar, mavi tonlarda çiçekler ve okaliptüs lacivert temaya uyumludur. Mavi çiçekler mevsime göre bulunabilirliği değişebileceği için çiçekçinizle önceden konuşun.

## Gece ve yıldız teması

Tavandan sarkan küçük ışıklar, yıldız figürleri ve mum ışığı lacivert temayı gece göğüne dönüştürür. Dış mekanda yapılan akşam düğünlerinde gerçek gökyüzüyle de bütünleşir.

## Damat ve nedimeler

Lacivert damatlık, bu temanın en doğal parçasıdır ve çoğu ten rengine yakışır. Nedimeler için lacivert ya da koyu mavi elbiseler şık bir bütünlük sağlar. Renk seçenekleri için [damatlık renkleri](/rehber/damatlik-renkleri) yazısına göz atabilirsiniz.

## Davetiye

Lacivert zarf ve altın yazı, yıldız detayları ya da altın varak, temayı davetiyede yansıtmanın en etkili yollarıdır. Davetiye fikirleri için [davetiye modelleri](/rehber/davetiye-modelleri) yazısına bakabilirsiniz.

## Mevsim uyumu

Lacivert ve altın, kış ve sonbahar düğünlerinde sıcak bir görkem, yaz akşamlarında ise beyazla birleşerek ferah bir zarafet sunar.

## Aydınlatma

Lacivert tonlar az ışıkta çok koyu görünebilir. Sıcak tonlu aydınlatma, mumlar ve altın yansımaları ortamı dengeler. Işık planlaması için [düğün ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi) yazısına göz atabilirsiniz.`,
    faq: [
      { q: "Lacivert ve altın düğün nasıl dengelenir?", a: "Laciverti ana renk, altını vurgu, beyazı ferahlatıcı renk olarak kullanmak dengeli bir palet sağlar." },
      { q: "Lacivert temaya hangi çiçekler yakışır?", a: "Beyaz güller, ortancalar, mavi tonlu çiçekler ve okaliptüs uyumludur." },
      { q: "Lacivert damatlık kimlere yakışır?", a: "Lacivert çoğu ten rengine yakışan klasik bir damatlık rengidir." },
    ],
    services: SERVIS,
    related: ["dugun-renk-paleti", "damatlik-renkleri", "dugun-masa-susleme"],
  },
];
