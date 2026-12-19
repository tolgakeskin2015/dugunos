import type { Guide } from "./types";

/** 84. dalga (aile ve yeni hayat): akrabalık isimleri, yas varken düğün, gelinin ilk yemeği, ilk iftar daveti, komşularla tanışma, kol düğmesi. */
const D = "2026-12-18";

const ORG = [
  { label: "Organizasyon", href: "/kategori/organizasyon" },
  { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
];

const EV = [
  { label: "Çeyiz", href: "/kategori/ceyiz" },
  { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
];

export const EK_SEKSENDORT: Guide[] = [
  {
    slug: "evlilikle-gelen-akrabalik-isimleri",
    title: "Baldız, Bacanak, Elti, Görümce: Evlilikle Gelen Akrabalar",
    metaTitle: "Baldız, Bacanak, Elti, Görümce Kimdir? Akrabalık Adları",
    description: "Baldız kimdir, bacanak ne demek, elti ile görümce arasındaki fark ne? Evlilikle gelen akrabalık isimleri, kime nasıl hitap edildiği ve kısa bir tablo bu rehberde.",
    audience: "cift",
    keywords: ["baldız kimdir", "bacanak ne demek", "elti kimdir", "görümce kimdir", "kayınço ne demek", "evlilikle gelen akrabalık isimleri"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evlilikle hayatınıza giren akrabaların adları ve aralarındaki farklar.",
    body: `Evlenince yalnızca bir eş değil, kalabalık bir aile de kazanırsınız. Türkçede bu akrabalıkların her birinin ayrı bir adı vardır ve "Elti mi, görümce mi?" sorusu en sık karıştırılanlar arasındadır. Bu rehber, evlilikle gelen akrabalık isimlerini sade bir dille özetler. Yeni ailenizle ilişkiler için: [Görümce ve elti ile ilişki](/rehber/gorumce-ve-elti-ile-iliski)

## Eşin anne ve babası

- **Kayınvalide (kaynana):** Eşin annesi.
- **Kayınpeder:** Eşin babası.

Hitap konusunda ailelerin alışkanlıkları farklıdır; bu konuyu ayrıca ele aldık: [Kayınvalideye nasıl hitap edilir?](/rehber/kayinvalideye-nasil-hitap-edilir)

## Kadının eşi tarafından kazandığı akrabalar

- **Görümce:** Kocanın kız kardeşi.
- **Kayınbirader (kayın, kayınço):** Eşin erkek kardeşi. Hem kadın hem erkek için kullanılır.
- **Elti:** İki kardeşle evli olan kadınların birbirine göre adı. Yani kocanızın erkek kardeşinin eşi sizin eltinizdir.

## Erkeğin eşi tarafından kazandığı akrabalar

- **Baldız:** Karının kız kardeşi.
- **Kayınbirader:** Karının erkek kardeşi.
- **Bacanak:** İki kız kardeşle evli olan erkeklerin birbirine göre adı. Yani eşinizin kız kardeşinin kocası sizin bacanağınızdır.

## Kardeşlerin eşleri

- **Yenge:** Erkek kardeşin, amcanın ya da dayının eşi. Düğün geleneklerinde yengenin ayrı bir rolü vardır: [Yenge görevleri](/rehber/yenge-gorevleri)
- **Enişte:** Kız kardeşin, halanın ya da teyzenin eşi.

## İki aile arasında

- **Dünür:** Çocukları birbiriyle evlenen ailelerin birbirine göre adı. Gelinin annesi ile damadın annesi birbirinin dünürüdür. Dünür ziyareti için: [Dünür ziyareti](/rehber/dunur-ziyareti)
- **Gelin:** Oğlun eşi; aynı zamanda ailenin diğer üyelerine göre de "gelin" denir.
- **Damat (güvey):** Kızın eşi.

## Kısa tablo

| Akraba | Kimdir? |
| --- | --- |
| Görümce | Kocanın kız kardeşi |
| Baldız | Karının kız kardeşi |
| Kayınbirader | Eşin erkek kardeşi |
| Elti | Kardeşlerin eşi olan kadınlar birbirine |
| Bacanak | Kız kardeşlerin eşi olan erkekler birbirine |
| Dünür | Çocukları evlenen aileler birbirine |

## Yöresel farklılıklar

Bazı yörelerde aynı akrabalığa farklı isimler verilir ya da hitapta abla, abi, yenge gibi sözcükler tercih edilir. En doğrusu, yeni ailenizin alışkanlığını gözlemlemek ve emin değilseniz eşinize sormaktır. Ailelerin tanışma süreci için: [Ailelerin ilk tanışması](/rehber/ailelerin-ilk-tanismasi)`,
    faq: [
      { q: "Elti ile görümce arasındaki fark nedir?", a: "Görümce kocanın kız kardeşidir. Elti ise iki kardeşle evli olan kadınların birbirine göre adıdır; kocanızın erkek kardeşinin eşi eltinizdir." },
      { q: "Bacanak ne demek?", a: "İki kız kardeşle evli olan erkekler birbirinin bacanağıdır." },
      { q: "Baldız kimdir?", a: "Bir erkeğin eşinin kız kardeşine baldız denir." },
    ],
    services: ORG,
    related: ["gorumce-ve-elti-ile-iliski", "kayinvalide-ile-iliski", "yenge-gorevleri", "dunur-ziyareti"],
  },
  {
    slug: "ailede-vefat-varken-dugun",
    title: "Ailede Vefat Olunca Düğün Yapılır mı? Yas ve Düğün Rehberi",
    metaTitle: "Yas Varken Düğün Yapılır mı? Erteleme ve Sade Düğün",
    description: "Ailede vefat olunca düğün ertelenir mi, ne kadar beklenir, düğün sade mi yapılmalı? Yas dönemi gelenekleri, ailelerle konuşma, erteleme ve sade kutlama seçenekleri bu rehberde.",
    audience: "cift",
    keywords: ["ailede vefat olunca düğün", "yas varken düğün yapılır mı", "cenaze sonrası düğün ne zaman", "düğün öncesi vefat", "yaslı aile düğün"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün hazırlığı sırasında ailede kayıp yaşandığında nasıl bir yol izlenebilir?",
    body: `Düğün hazırlığı sürerken ailede bir kayıp yaşanması, çiftler ve aileler için çok zor bir durumdur. Bir yanda yas, diğer yanda önceden planlanmış bir kutlama vardır. Bu rehber, bu hassas dönemde sakin kararlar vermenize yardımcı olacak genel bir çerçeve sunar.

> **Önemli:** Yas dönemine ilişkin gelenekler aileden aileye, yöreden yöreye ve inanç anlayışına göre büyük farklılık gösterir. Kesin bir kural yoktur. Bu rehber genel bilgi amaçlıdır; en doğru karar, yası tutan aileyle birlikte verilen karardır.

## Önce aileyi dinleyin

İlk adım, yas tutan aile üyeleriyle, özellikle kaybı en yakından yaşayan kişilerle konuşmaktır. Bazı aileler düğünün planlandığı gibi yapılmasını, hatta kaybettikleri yakınlarının bunu isteyeceğini düşünür. Bazıları ise bir süre beklenmesini tercih eder. Bu konuşmayı aceleye getirmemek, kararı ortak vermek ilişkileri korur.

## Yaygın yaklaşımlar

- **Düğünü ertelemek:** Özellikle kayıp çok yakın bir akrabaysa ve tarih yakınsa sık tercih edilir. Erteleme adımları için: [Düğünü ertelemek](/rehber/dugunu-ertelemek)
- **Nikâhı yapıp kutlamayı ertelemek:** Resmî nikâh planlandığı gibi, yalnızca yakın aile ile sade şekilde kıyılır; düğün kutlaması daha sonraya bırakılır. Nikâh tarihi değişikliği için: [Nikâh tarihini değiştirmek](/rehber/nikah-tarihini-degistirmek)
- **Sade bir düğün:** Müzik, eğlence ve kına gibi bölümler sadeleştirilir; tören ve yemek korunur: [Küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi)
- **Planlandığı gibi devam etmek:** Aile bunu istiyorsa düğün yapılır; gün içinde kaybedilen kişi anılır.

## Ne kadar beklenir?

Bu konuda herkes için geçerli bir süre yoktur. Bazı ailelerde kırkı ya da elli ikinci günü beklemek, bazılarında yılı doldurmak gelenektir; bazı aileler ise böyle bir bekleme yapmaz. Dinî konularda merak ettikleriniz için ailenizin danıştığı din görevlisine sorabilirsiniz.

## Kaybedilen kişiyi anmak

Düğün yapılacaksa, kaybedilen yakını incelikli bir şekilde anmak duygusal bir denge sağlayabilir:

- Törende kısa bir saygı anı ya da dua
- Masada bir fotoğraf ve çiçek
- Gelin buketine ya da damadın yakasına küçük bir hatıra
- Düğün öncesi mevlit ya da anma: [Düğün öncesi mevlit](/rehber/dugun-oncesi-mevlit)

## Tedarikçiler ve misafirler

Ertelemeye karar verdiyseniz salon, fotoğrafçı, müzik ve diğer tedarikçilerle sözleşmelerinizdeki tarih değişikliği koşullarını kontrol edin. Misafirlere kısa ve sade bir mesajla bilgi vermek yeterlidir; ayrıntı paylaşmak zorunda değilsiniz.

## Kendinize ve birbirinize iyi bakın

Bu dönemde çiftlerin birbirine destek olması çok önemlidir. Kararlar üzerine anlaşmazlık yaşarsanız ara verin, aileleri dinleyin ve gerekirse güvendiğiniz bir büyükten ya da uzmandan destek alın.`,
    faq: [
      { q: "Ailede vefat olunca düğün ertelenmeli mi?", a: "Kesin bir kural yoktur. Kaybın yakınlığına, aile geleneklerine ve yası tutan kişilerin isteğine göre erteleme, sade düğün ya da planlandığı gibi devam etme seçenekleri değerlendirilir." },
      { q: "Yas varken nikâh kıyılabilir mi?", a: "Birçok aile resmî nikâhı sade şekilde yapıp kutlamayı ertelemeyi tercih eder. Kararı aileyle birlikte vermek en doğrusudur." },
      { q: "Düğünde vefat eden yakın nasıl anılır?", a: "Kısa bir saygı anı, masada fotoğraf ve çiçek ya da buket veya yaka çiçeğinde küçük bir hatıra sık tercih edilen incelikli yollardır." },
    ],
    services: ORG,
    related: ["dugunu-ertelemek", "nikah-tarihini-degistirmek", "kucuk-dugun-ve-nikah-yemegi", "dugun-oncesi-mevlit"],
  },
  {
    slug: "yeni-gelinin-ilk-yemegi",
    title: "Yeni Gelinin İlk Yemeği: Gelenek ve Kolay Menü Önerileri",
    metaTitle: "Gelinin İlk Yemeği: Ne Pişirilir? Gelenek ve Menü",
    description: "Yeni gelinin ilk yemeği geleneği nedir, ilk davette ne pişirilir? Kolay ve güvenli menü önerileri, hazırlık planı, aile büyüklerine ikram ve heyecanı azaltma ipuçları bu rehberde.",
    audience: "gelin",
    keywords: ["gelinin ilk yemeği", "yeni gelin ne pişirir", "gelin ilk davet menüsü", "yeni evli ilk yemek", "kayınvalideye ilk yemek"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evde ilk aile davetinde ne pişirilir, nasıl hazırlanılır?",
    body: `Birçok ailede yeni gelinin evinde ilk kez yemek hazırlayıp aile büyüklerini ağırlaması özel bir an olarak görülür. Bazı yörelerde bu ana küçük gelenekler eşlik eder; gelinin pişirdiği ilk yemeğin tadına bakılır, geline hediye verilir. Günümüzde bu davet çoğu zaman gelin ve damadın birlikte hazırladığı keyifli bir buluşmaya dönüşmüştür. Misafir ağırlama için: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)

## Bu bir sınav değil

İlk yemek konusunda en önemli şey heyecanı yönetmektir. Mükemmel bir menü değil, sıcak bir ortam ve özen hatırlanır. Damadın mutfakta aktif rol alması da artık çok doğal karşılanıyor: [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi)

## Kolay ve güvenli menü önerileri

Daha önce denediğiniz yemekleri seçmek en güvenli yoldur. Klasik bir Türk sofrası için örnek bir kurgu:

- **Çorba:** Mercimek, ezogelin ya da yayla çorbası
- **Ana yemek:** Fırında tavuk ve patates, etli kuru fasulye ya da karnıyarık
- **Yanında:** Pilav ya da bulgur pilavı
- **Zeytinyağlı:** Taze fasulye ya da yaprak sarma (önceden hazırlanabilir)
- **Salata:** Çoban salata ya da mevsim salatası
- **Tatlı:** Sütlaç, irmik helvası ya da revani

## Hazırlık planı

| Ne zaman? | Ne yapılır? |
| --- | --- |
| 2-3 gün önce | Menüyü kesinleştirin, alışveriş listesini çıkarın |
| 1 gün önce | Zeytinyağlı, tatlı ve çorba gibi bekletilebilir yemekleri hazırlayın |
| Davet sabahı | Ana yemeği ve pilavı pişirin, sofrayı kurun |
| Misafirler gelmeden | Salatayı hazırlayın, mutfağı toplayın |

Sofra düzeni için: [Sofra nasıl kurulur?](/rehber/sofra-nasil-kurulur)

## Aile tariflerine saygı

Kayınvalidenizin ya da annenizin bilinen bir tarifini sormak hem güzel bir jest hem de güvenli bir seçimdir. Kayınvalidenizden tarif istemek çoğu zaman yakınlaşmanın tatlı bir yoludur: [Kayınvalide ile ilişki](/rehber/kayinvalide-ile-iliski)

## Özel durumlar

Misafirler arasında diyet, alerji ya da sağlık nedeniyle özel beslenen biri varsa önceden öğrenin ve en az bir uygun seçenek hazırlayın. Tuzu ve baharatı ölçülü tutmak büyükler için genellikle iyi bir tercihtir.

## Sonrası

Yemekten sonra çay ve kahve ikramı, meyve tabağı sofrayı tamamlar. Bazı ailelerde geline ilk yemek için küçük bir hediye verilir; bu tamamen ailenin geleneğine bağlıdır. Haftalık yemek düzeni kurmak için: [Yeni evliler için haftalık yemek planı](/rehber/yeni-evliler-icin-haftalik-yemek-plani)`,
    faq: [
      { q: "Yeni gelin ilk davette ne pişirmeli?", a: "Daha önce denediğiniz, kolay ve klasik yemekler en güvenli seçimdir: bir çorba, bir ana yemek, pilav, bir zeytinyağlı, salata ve sütlaç gibi sade bir tatlı." },
      { q: "Gelinin ilk yemeği geleneği nedir?", a: "Bazı ailelerde yeni gelinin evinde ilk kez yemek hazırlayıp büyükleri ağırlamasıdır. Bazı yörelerde geline bu vesileyle küçük bir hediye verilir." },
      { q: "İlk yemekte heyecan nasıl azaltılır?", a: "Bekletilebilir yemekleri bir gün önce hazırlamak, yeni tarif denememek ve eşinizle işleri paylaşmak heyecanı büyük ölçüde azaltır." },
    ],
    services: EV,
    related: ["yeni-evde-ilk-misafir-agirlama", "sofra-nasil-kurulur", "yeni-evliler-icin-haftalik-yemek-plani", "kayinvalide-ile-iliski"],
  },
  {
    slug: "yeni-evlilerin-ilk-iftar-daveti",
    title: "Yeni Evlilerin İlk İftar Daveti: Menü ve Hazırlık Rehberi",
    metaTitle: "İlk İftar Daveti: Yeni Evliler İçin Menü ve Plan",
    description: "Yeni evlilerin ilk iftar daveti nasıl planlanır? Davetli listesi, iki aileyi ağırlama, iftar menüsü önerileri, zamanlama, sofra düzeni ve hazırlık takvimi bu rehberde.",
    audience: "cift",
    keywords: ["ilk iftar daveti", "yeni evli iftar menüsü", "iftar davet menüsü", "iftara aileyi çağırmak", "iftar sofrası hazırlama"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evde ilk iftar davetini iki aileyle keyifle geçirmek için plan.",
    body: `Evliliğin ilk ramazanında iki aileyi iftara davet etmek, birçok çift için güzel bir gelenektir. Bu davet yeni evinizi ailelerinize göstermenin ve iki aileyi aynı sofrada buluşturmanın sıcak bir yoludur. Ramazan döneminde düğün planlıyorsanız: [Ramazanda düğün](/rehber/ramazanda-dugun)

## Davetli listesi ve tarih

- İlk iftarda yalnızca iki aileyi (anne, baba, kardeşler) çağırmak yönetilebilir bir başlangıçtır.
- Kalabalık bir aileniz varsa iftarları birkaç akşama bölebilirsiniz: bir akşam kız tarafı, bir akşam erkek tarafı, bir akşam iki aile birlikte.
- Davet gününü ailelerin kendi programlarıyla çakışmayacak şekilde önceden konuşun.

## Zamanlama

İftar saati her gün değiştiği için davet gününün iftar vaktini önceden kontrol edin. Misafirlerin iftardan biraz önce gelmesi, sofraya oturmadan kısa bir sohbet fırsatı sağlar. Ezan okunduğu anda sofranın hazır olması için ana yemeği zamanlamaya göre planlayın.

## Örnek iftar menüsü

- **Açılış:** Hurma, su, zeytin, peynir ve iftariyelik tabağı
- **Çorba:** Mercimek ya da ezogelin
- **Ara sıcak:** Fırında börek ya da pide
- **Ana yemek:** Fırında et ya da tavuk, yanında pilav
- **Zeytinyağlı ve salata:** Mevsim salatası, yaprak sarma
- **Tatlı:** Güllaç ya da sütlü bir tatlı
- **Sonrası:** Çay ve meyve

Oruçlu misafirler için ağır ve çok yağlı yemekler yerine dengeli bir menü daha iyi karşılanır.

## Hazırlık takvimi

| Ne zaman? | Ne yapılır? |
| --- | --- |
| Bir hafta önce | Davet, menü ve alışveriş listesi |
| İki gün önce | Kuru alışveriş, sofra takımlarının kontrolü |
| Bir gün önce | Tatlı, zeytinyağlı ve börek hamuru |
| Davet günü | Çorba ve ana yemek; sofra kurulumu |

Sofra düzeni için: [Sofra nasıl kurulur?](/rehber/sofra-nasil-kurulur). Yemek takımı yeterli değilse: [Yemek takımı seçimi](/rehber/yemek-takimi-secimi)

## Oruç tutan ev sahipleri için

Siz de oruçluysanız yemeğin tadına bakmak zorlaşabilir. Daha önce denediğiniz tarifleri seçmek ve işleri eşinizle paylaşmak günü çok kolaylaştırır. Ana yemeği ve tatlıyı bir gün önceden hazırlamak, iftar öncesi telaşı azaltır.

## İftardan sonra

Teravih namazına gidecek misafirler olabilir; programı onlara göre esnek tutun. Bayram yaklaşırken aile ziyaretlerini planlamak için: [Bayramda hangi aileye gidilir?](/rehber/bayramda-hangi-aileye-gidilir) ve [Gelinin ilk bayramı](/rehber/gelinin-ilk-bayrami)`,
    faq: [
      { q: "Yeni evliler ilk iftara kimleri çağırmalı?", a: "Genellikle iki ailenin anne, baba ve kardeşleriyle başlamak yönetilebilir bir başlangıçtır. Kalabalık ailelerde iftarlar birkaç akşama bölünebilir." },
      { q: "İftar davetinde ne ikram edilir?", a: "Hurma ve iftariyelik tabağı, çorba, börek ya da pide, ana yemek ve pilav, salata ile güllaç ya da sütlü bir tatlı klasik bir menü oluşturur." },
      { q: "İftar davetine nasıl hazırlanılır?", a: "Menüyü bir hafta önce belirleyin, tatlı ve zeytinyağlıyı bir gün önce hazırlayın, davet günü çorba ve ana yemeğe odaklanın." },
    ],
    services: EV,
    related: ["ramazanda-dugun", "sofra-nasil-kurulur", "yeni-evde-ilk-misafir-agirlama", "gelinin-ilk-bayrami"],
  },
  {
    slug: "yeni-evde-komsularla-tanisma",
    title: "Yeni Evde Komşularla Tanışma: Yeni Evliler İçin İpuçları",
    metaTitle: "Yeni Evde Komşularla Tanışma ve İyi Komşuluk",
    description: "Yeni evde komşularla tanışma ipuçları: ilk selam, kapıya ikram götürme geleneği, apartman kuralları, gürültü, ortak alanlar ve iyi komşuluk bu rehberde.",
    audience: "cift",
    keywords: ["yeni evde komşularla tanışma", "komşuya ikram götürmek", "yeni taşınan komşu", "apartman kuralları", "iyi komşuluk"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizde komşularla iyi bir başlangıç yapmanın yolları.",
    body: `Yeni eve taşınmak, yeni bir çevreye de adım atmak demektir. Komşularla kurulan iyi ilişkiler günlük hayatı kolaylaştırır, güvenlik duygusunu artırır ve bazen ömür boyu sürecek dostluklara dönüşür. Taşınma süreci için: [Yeni eve taşınma](/rehber/yeni-eve-tasinma)

## Taşınma gününde nezaket

- Taşınma saatlerini apartman yönetimine önceden bildirin; asansör ve merdiven kullanımı için izin gerekebilir.
- Erken sabah, gece ve hafta sonu öğle saatlerinde gürültülü işlerden kaçının.
- Ortak alanlarda bıraktığınız koli ve ambalajları aynı gün toplayın.
- Montaj ve delme işleri öncesi yakın komşulara kısa bir not bırakmak anlayışı artırır.

## İlk tanışma

Türk kültüründe yeni taşınanların komşularına ya da komşuların yeni taşınanlara küçük bir ikram götürmesi güzel bir gelenektir. Bir tabak kurabiye, börek ya da lokum, kendinizi tanıtmanın sıcak bir yoludur. Ziyaret uzun olmak zorunda değildir: Kapıda kısa bir tanışma ve "Bir ihtiyacınız olursa buradayız" demek yeterlidir.

Komşunuz size bir tabakla ikram getirdiyse, tabağı boş değil, içine küçük bir ikram koyarak iade etmek yaygın bir inceliktir.

## Apartman ve site kuralları

- Aidat, ortak gider ve toplantı düzenini yönetimden öğrenin.
- Çöp saatleri, otopark ve depo kullanımı gibi kuralları sorun.
- Evcil hayvanınız varsa ortak alan kurallarını öğrenin: [Düğünde evcil hayvan](/rehber/dugunde-evcil-hayvan)
- Balkon kullanımında komşulara rahatsızlık vermemeye dikkat edin: [Balkon düzenleme](/rehber/kucuk-balkon-duzenleme)

## Gürültü ve misafirler

Yeni evliler ilk aylarda sık misafir ağırlar. Geç saatlere uzayan davetlerde sesi kontrol etmek, kalabalık bir ev davetini önceden yakın komşulara söylemek iyi ilişkiyi korur: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)

## Güvenlik ve dayanışma

Güvendiğiniz bir komşuyla telefon numarası paylaşmak, tatilde ya da balayındayken eve göz kulak olunmasını sağlayabilir. Kargo teslimatlarında da komşuluk işinizi kolaylaştırır. Ev güvenliği için: [Yeni evde güvenlik](/rehber/yeni-evde-guvenlik)

## Sorun çıkarsa

Gürültü ya da ortak alan kaynaklı bir anlaşmazlıkta önce yüz yüze, sakin bir dille konuşmak çoğu sorunu çözer. Çözülemeyen konular için apartman yönetimine başvurulabilir.`,
    faq: [
      { q: "Yeni taşınınca komşulara ikram götürülür mü?", a: "Türk kültüründe yeni taşınanların komşularına kurabiye, börek ya da lokum gibi küçük bir ikram götürmesi güzel ve yaygın bir gelenektir." },
      { q: "Komşudan gelen tabak boş mu iade edilir?", a: "Yaygın incelik, tabağı boş değil içine küçük bir ikram koyarak iade etmektir." },
      { q: "Taşınırken komşulara haber vermek gerekir mi?", a: "Taşınma ve montaj saatlerini yönetime ve yakın komşulara önceden bildirmek, asansör ve gürültü konusunda anlayış sağlar." },
    ],
    services: [
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["yeni-eve-tasinma", "yeni-evde-ilk-misafir-agirlama", "yeni-evde-guvenlik", "yeni-eve-tasinirken-yapilan-hatalar"],
  },
  {
    slug: "damat-kol-dugmesi",
    title: "Damat Kol Düğmesi: Nasıl Seçilir, Nasıl Takılır?",
    metaTitle: "Kol Düğmesi Seçimi ve Takılışı: Damat Rehberi",
    description: "Damat kol düğmesi nasıl seçilir ve takılır? Fransız manşetli gömlek, kol düğmesi türleri, saat ve yüzükle uyum, kişiye özel kol düğmesi ve hediye fikirleri bu rehberde.",
    audience: "damat",
    keywords: ["kol düğmesi nasıl takılır", "damat kol düğmesi", "fransız manşet gömlek", "kol düğmesi seçimi", "kişiye özel kol düğmesi"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Damatlıkta kol düğmesi seçimi, takılışı ve uyum ipuçları.",
    body: `Kol düğmesi, damatlığın küçük ama göze çarpan detaylarından biridir. Özellikle nikâh masasında imza atarken ve yüzük takılırken bilekler sık sık objektife girer. Diğer aksesuarlar için: [Damat aksesuarları](/rehber/damat-aksesuarlari)

## Kol düğmesi için hangi gömlek?

Kol düğmesi, **Fransız (duble) manşetli** ya da kol düğmesi deliği olan gömleklerle kullanılır. Fransız manşet, ucu geriye katlanarak iki katlı olur ve iki yanından kol düğmesiyle tutturulur. Standart düğmeli gömleklerde kol düğmesi kullanılamaz. Bu yüzden gömleği seçerken bu ayrıntıya dikkat edin: [Damat gömleği seçimi](/rehber/damat-gomlegi-secimi)

## Kol düğmesi türleri

- **Çubuk (T) mekanizmalı:** En yaygın tür; arkasındaki çubuk çevrilerek sabitlenir. Takması kolaydır.
- **Zincirli:** İki yüzü zincirle bağlıdır; klasik ve zarif bir görünüm verir.
- **Sabit arkalı:** Hareketli parçası yoktur; manşet deliği uygun olmalıdır.
- **İpek düğüm:** Gündelik ve sade bir seçenektir; düğün için genellikle metal modeller tercih edilir.

## Nasıl takılır?

1. Gömleği giyin ve manşeti geriye katlayın; iki kat kumaşın delikleri üst üste gelsin.
2. Manşetin iki ucunu, iç yüzleri birbirine bakacak şekilde bir araya getirin.
3. Kol düğmesini dış taraftan deliklerden geçirin.
4. Arka çubuğu çevirerek sabitleyin.

Tören sabahı ilk denemeyi yapmak yerine birkaç gün önce prova etmek iyi olur. Sağdıç ya da bir yakınınızın yardım etmesi işi hızlandırır.

## Uyum kuralları

- **Metal rengi:** Kol düğmesi, saat, kemer tokası ve alyansın metal tonlarının uyumlu olması bütünlük sağlar.
- **Takım rengi:** Lacivert ve gri takımlarla gümüş tonları, koyu ve sıcak tonlarla altın tonları sık tercih edilir.
- **Ölçü:** Küçük ve sade modeller her zaman güvenli seçimdir; çok büyük ve gösterişli modeller dikkat dağıtabilir.
- **Kravat ya da papyonla:** Aynı renk ailesinden bir detay görünümü tamamlar: [Papyon mu kravat mı?](/rehber/papyon-mu-kravat-mi)

## Kişiye özel kol düğmesi

Baş harfler, düğün tarihi ya da kısa bir yazı işlenmiş kol düğmeleri, gelinden damada ya da damattan sağdıca anlamlı bir hediye olabilir. Birbirinize hediye fikirleri için: [Gelin ve damadın birbirine hediyesi](/rehber/gelin-ve-damat-birbirine-hediye)

## Kısa kontrol listesi

- Gömleğin Fransız manşetli olduğundan emin olun
- Metal rengini saat ve alyansla eşleştirin
- Birkaç gün önce takma provası yapın
- Yedek bir kol düğmesini acil durum çantasına koyun: [Damat acil durum çantası](/rehber/damat-acil-durum-cantasi)`,
    faq: [
      { q: "Kol düğmesi her gömleğe takılır mı?", a: "Hayır. Kol düğmesi Fransız (duble) manşetli ya da kol düğmesi deliği olan gömleklerle kullanılır; standart düğmeli gömleklere takılmaz." },
      { q: "Kol düğmesi nasıl takılır?", a: "Manşeti geriye katlayın, iki ucu iç yüzleri birbirine bakacak şekilde birleştirin, düğmeyi dış taraftan deliklerden geçirip arka çubuğu çevirerek sabitleyin." },
      { q: "Kol düğmesi saatle uyumlu olmalı mı?", a: "Metal tonlarının (gümüş ya da altın) saat, kemer tokası ve alyansla uyumlu olması bütünlüklü bir görünüm sağlar." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kuyumcu", href: "/kategori/kuyumcu" },
    ],
    related: ["damat-aksesuarlari", "damat-gomlegi-secimi", "papyon-mu-kravat-mi", "damat-acil-durum-cantasi"],
  },
];
