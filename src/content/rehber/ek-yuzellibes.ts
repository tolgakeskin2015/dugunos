import type { Guide } from "./types";

/** 155. dalga: misafir ve bayram sofrası hamur işleri ve tatlılar — ev baklavası, tel kadayıf, su böreği, pide, un kurabiyesi, salep, cheesecake, tiramisu. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZELLIBES: Guide[] = [
  {
    slug: "ev-baklavasi-tarifi",
    title: "Ev Baklavası Tarifi: Hazır Yufkayla Çıtır Cevizli Baklava",
    metaTitle: "Ev Baklavası Tarifi: Hazır Yufkayla Kolay Cevizli Baklava",
    description: "Hazır baklava yufkasıyla evde cevizli baklava nasıl yapılır? Kat dizme, kesme, tereyağı, şerbet kıvamı ve çıtır kalması için püf noktaları.",
    audience: "cift",
    keywords: ["ev baklavası tarifi", "cevizli baklava", "hazır yufkadan baklava", "bayram baklavası", "baklava şerbeti"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bayram ve misafir sofraları için hazır yufkayla kolay ev baklavası.",
    body: `Baklava, Türk mutfağının bayram ve özel gün tatlılarının başında gelir. Evlilikteki ilk bayramda kendi elinizle yaptığınız bir tepsi baklava, aile büyüklerini ağırlamanın en sıcak yoludur. Hazır baklava yufkası kullanarak açma zahmetine girmeden çıtır bir sonuç elde edebilirsiniz.

## Malzemeler (orta boy tepsi)

- 1 paket hazır baklava yufkası
- 2 su bardağı iri dövülmüş ceviz içi
- 1,5 su bardağı eritilmiş tereyağı
- Şerbet için: 3 su bardağı toz şeker, 3 su bardağı su, birkaç damla limon suyu

## Şerbet

Şeker ve suyu kaynatın. Kaynamaya başladıktan sonra kısık ateşte birkaç dakika daha pişirin, limon suyunu ekleyip ocaktan alın. Şerbeti tamamen soğumaya bırakın. Baklavada kural basittir: sıcak baklavaya soğuk şerbet ya da soğuk baklavaya sıcak şerbet.

## Katları dizme

1. Tepsiyi tereyağıyla yağlayın.
2. Yufkaların yarısını tek tek, her katın üzerine fırçayla tereyağı sürerek dizin. Yufkalar kuruyup kırılmasın diye beklettiğiniz kısmın üzerini nemli bir bezle örtün.
3. Cevizi eşitçe serpin.
4. Kalan yufkaları aynı şekilde, her kata tereyağı sürerek dizin.

## Kesme ve pişirme

Keskin bir bıçakla baklavayı önce şeritlere, sonra kare ya da baklava dilimi şeklinde tabana kadar kesin. Kalan tereyağını kesiklerin arasına gelecek şekilde üzerine gezdirin. Önceden ısıtılmış fırında, üzeri ve altı altın rengi alıp kızarana kadar pişirin. Acele edip erken çıkarmayın; az pişen baklava şerbeti alınca hamurlaşır.

## Şerbetleme

Fırından çıkan sıcak baklavaya soğuk şerbeti kepçeyle, kesik aralarına gelecek şekilde dökün. Şerbeti çekmesi için birkaç saat oda sıcaklığında, üzeri açık bekletin.

## Püf noktaları

- Tereyağını ayırarak eritip köpüğünü almak baklavanın daha parlak ve çıtır olmasını sağlar.
- Ceviz yerine fıstık ya da fındık da kullanılabilir.
- Baklavayı buzdolabında saklamayın; oda sıcaklığında, üzeri hafifçe örtülü tutun.

${NOT_TARIF}`,
    faq: [
      { q: "Baklava neden çıtır olmaz?", a: "Yeterince pişmemesi ya da şerbetin ve baklavanın aynı sıcaklıkta olması en yaygın nedenlerdir. Baklavayı iyice kızartın ve sıcaklık kuralına uyun." },
      { q: "Ev baklavası kaç gün saklanır?", a: "Oda sıcaklığında, üzeri örtülü olarak birkaç gün tazeliğini korur. Bekledikçe şerbeti daha fazla çeker." },
      { q: "Tereyağı yerine sıvı yağ kullanılabilir mi?", a: "Kullanılabilir ama baklavanın tadı ve kokusu değişir. Geleneksel lezzet için tereyağı tercih edilir." },
    ],
    services: MUTFAK,
    related: ["bayram-ikramlari", "sekerpare-tarifi", "gelinin-ilk-bayrami"],
  },
  {
    slug: "tel-kadayif-tarifi",
    title: "Tel Kadayıf Tarifi: Cevizli ve Fıstıklı Şerbetli Tatlı",
    metaTitle: "Tel Kadayıf Tarifi: Evde Çıtır Kadayıf Nasıl Yapılır?",
    description: "Evde tel kadayıf nasıl yapılır? Kadayıfı ayırma, tereyağıyla harmanlama, cevizli iç, fırında kızartma ve şerbet kıvamı için tarif.",
    audience: "cift",
    keywords: ["tel kadayıf tarifi", "cevizli kadayıf", "fıstıklı kadayıf", "şerbetli tatlılar", "bayram tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Baklavadan daha kolay, bir o kadar şık: evde çıtır tel kadayıf.",
    body: `Tel kadayıf, baklavaya göre çok daha kolay hazırlanan ama sofrada en az onun kadar şık duran bir şerbetli tatlıdır. Kat dizme zahmeti olmadığı için ilk kez şerbetli tatlı yapacak yeni evliler için iyi bir başlangıçtır.

## Malzemeler (orta boy tepsi)

- 1 paket tel kadayıf
- 1 su bardağı eritilmiş tereyağı
- 1,5 su bardağı iri dövülmüş ceviz ya da antep fıstığı
- Şerbet için: 2,5 su bardağı toz şeker, 2,5 su bardağı su, birkaç damla limon suyu

## Şerbet

Şeker ve suyu kaynatın, birkaç dakika kısık ateşte pişirip limon suyunu ekleyin. Şerbeti soğumaya bırakın; kadayıf sıcak, şerbet soğuk olmalıdır.

## Kadayıfı hazırlama

Tel kadayıfı geniş bir kaba alın ve parmaklarınızla telleri birbirinden ayırarak kabartın. Uzun telleri elle ya da makasla biraz kısaltabilirsiniz. Eritilmiş tereyağının büyük kısmını üzerine dökün ve tüm tellerin yağla buluşmasını sağlayacak şekilde ellerinizle harmanlayın.

## Tepsiye yerleştirme

1. Tepsiyi tereyağıyla yağlayın.
2. Kadayıfın yarısını tabana serin ve hafifçe bastırarak sıkıştırın.
3. Ceviz ya da fıstığı eşitçe dağıtın.
4. Kalan kadayıfı üzerine serip yine bastırın. Kalan tereyağını üstüne gezdirin.

## Pişirme

Önceden ısıtılmış fırında, üstü altın rengi alana kadar pişirin. Bazı tariflerde kadayıf yarı pişince ters çevrilir; bu, iki yüzünün de eşit kızarmasını sağlar. Bunun için tepsiye bir tepsi kapatıp dikkatlice çevirin ve tekrar fırına verin.

## Şerbetleme ve servis

Fırından çıkan sıcak kadayıfa soğuk şerbeti yavaşça dökün. Şerbeti çekmesi için bekletin ve kare dilimler hâlinde servis edin. Üzerine dövülmüş fıstık serpebilir, yanında kaymak ya da dondurmayla sunabilirsiniz.

## Püf noktaları

- Kadayıfı iyice ayırmak, yağın eşit dağılmasını ve çıtırlığı sağlar.
- Fazla bastırmak tatlıyı ağırlaştırır; hafif sıkıştırmak yeterlidir.
- Şerbeti az az ekleyin; tatlı tamamen ıslanıp yumuşamamalıdır.

${NOT_TARIF}`,
    faq: [
      { q: "Tel kadayıf neden yumuşar?", a: "Şerbet ile kadayıf aynı sıcaklıkta olduğunda ya da fazla şerbet döküldüğünde yumuşar. Soğuk şerbeti sıcak kadayıfa az az dökün." },
      { q: "Kadayıf önceden hazırlanabilir mi?", a: "Tepsiye dizilmiş çiğ kadayıf kısa süre buzdolabında bekletilebilir. Şerbetleme işlemini servis gününe yakın yapmak daha iyi sonuç verir." },
      { q: "Ceviz yerine ne kullanılır?", a: "Antep fıstığı, fındık ya da kaymak gibi farklı iç seçenekleri kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["ev-baklavasi-tarifi", "bayram-ikramlari", "revani-tarifi"],
  },
  {
    slug: "su-boregi-tarifi",
    title: "Su Böreği Tarifi: Hazır Yufkayla Kolay Peynirli Su Böreği",
    metaTitle: "Su Böreği Tarifi: Hazır Yufkadan Kolay Peynirli Börek",
    description: "Hazır yufkayla su böreği nasıl yapılır? Yufkaları haşlama, katları dizme, peynirli iç, tereyağıyla fırınlama ve dinlendirme ipuçları.",
    audience: "cift",
    keywords: ["su böreği tarifi", "hazır yufkadan su böreği", "peynirli su böreği", "misafir böreği", "kahvaltılık börek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Misafir sofralarının yıldızı su böreğini hazır yufkayla evde kolayca yapın.",
    body: `Su böreği, yufkaların haşlanarak kat kat dizilmesiyle yapılan, yumuşak dokusu ve tereyağı kokusuyla sevilen bir börektir. Geleneksel olarak hamuru evde açılır; ancak hazır yufkayla da lezzetli ve pratik bir versiyon hazırlamak mümkündür. Kahvaltı ve çay davetleri için idealdir.

## Malzemeler (orta boy tepsi)

- 4-5 adet hazır yufka
- 2 su bardağı ufalanmış beyaz peynir
- Yarım demet maydanoz
- 3 yumurta
- 1 su bardağı süt
- 1 su bardağı eritilmiş tereyağı
- Haşlama için tuzlu su ve bir kâse soğuk su

## Hazırlık

Peyniri ve kıyılmış maydanozu karıştırın. Yumurta ve sütü ayrı bir kapta çırpın. Yufkaları tepsi boyutunda parçalara kesin; tabana ve en üste gelecek iki parçayı haşlamadan ayırın.

## Yufkaları haşlama

Geniş bir tencerede tuzlu suyu kaynatın. Yufka parçalarını tek tek birkaç saniye kaynar suya bırakın, ardından soğuk suya alın ve hafifçe süzün. Yufkalar çok çabuk yumuşar; uzun süre bekletmeyin, aksi hâlde dağılırlar.

## Dizme

1. Tepsiyi tereyağıyla yağlayın ve haşlanmamış yufkayı tabana serin.
2. Haşlanmış yufkaları kırıştırarak ya da düz biçimde katlar hâlinde dizin. Her katın üzerine tereyağı ve az yumurtalı süt gezdirin.
3. Katların yarısına gelince peynirli harcı yayın.
4. Kalan haşlanmış yufkaları aynı şekilde dizin ve en üste haşlanmamış yufkayı serin.
5. Kalan tereyağı ve yumurtalı sütü üzerine dökün.

## Pişirme ve dinlendirme

Önceden ısıtılmış fırında üzeri altın rengi alana kadar pişirin. Fırından çıkan böreğin üzerini bir bezle örtüp kısa süre dinlendirin; bu, katların yumuşamasını ve kesimin kolaylaşmasını sağlar.

## Püf noktaları

- Yufkaları haşlarken tek tek çalışmak dağılmayı önler.
- Peynirin tuzuna göre haşlama suyunun tuzunu ayarlayın.
- Ispanaklı ya da kıymalı iç ile de hazırlanabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Hazır yufkadan su böreği olur mu?", a: "Olur. Geleneksel açma hamur kadar ince olmasa da hazır yufkayı kısa süre haşlayarak yumuşak ve lezzetli bir su böreği yapılabilir." },
      { q: "Su böreği neden hamur kalır?", a: "Yetersiz pişirme ya da yufkaların fazla haşlanması hamurlaşmaya yol açar. Yufkaları kısa haşlayın ve böreği iyice pişirin." },
      { q: "Su böreği önceden yapılabilir mi?", a: "Pişmiş börek buzdolabında saklanıp servis öncesi ısıtılabilir. En lezzetli hâli ise taze pişmiş olanıdır." },
    ],
    services: MUTFAK,
    related: ["sigara-boregi-tarifi", "pogaca-tarifi", "gozleme-tarifi"],
  },
  {
    slug: "ev-yapimi-pide-tarifi",
    title: "Ev Yapımı Pide Tarifi: Kıymalı ve Kaşarlı Fırın Pidesi",
    metaTitle: "Ev Yapımı Pide Tarifi: Kıymalı ve Kaşarlı Pide Nasıl Yapılır?",
    description: "Evde fırın pidesi nasıl yapılır? Mayalı hamur, kıymalı ve kaşarlı iç, pide şekli verme, ev fırınında çıtır pişirme ve servis önerileri.",
    audience: "cift",
    keywords: ["ev yapımı pide", "kıymalı pide tarifi", "kaşarlı pide", "evde pide", "fırın pidesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Arkadaş akşamları için evde kıymalı ve kaşarlı pide.",
    body: `Pide, kalabalık arkadaş akşamlarının ve hafta sonu sofralarının sevilen lezzetidir. Taş fırın kadar yüksek ısı olmasa da doğru hamur ve teknikle ev fırınında da çıtır kenarlı, lezzetli pideler yapmak mümkündür. Birlikte hamur açmak, yeni evli çiftler için keyifli bir mutfak etkinliğidir.

## Hamur malzemeleri (4-5 pide)

- 1 su bardağı ılık su
- Yarım su bardağı ılık süt
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı tuz
- 2 yemek kaşığı sıvı yağ
- Aldığı kadar un (yaklaşık 3,5 su bardağı)

## Kıymalı iç

- Orta boy bir kâse dolusu kıyma
- 1 kuru soğan, 2 sivri biber, 1 domates
- Yarım demet maydanoz
- Tuz, karabiber, pul biber

Kıymayı rendelenmiş soğan, ince doğranmış biber, kabuğu soyulmuş domates, maydanoz ve baharatlarla çiğ olarak yoğurun. Domatesin suyunu süzmek pidenin hamurunun ıslanmasını önler.

## Kaşarlı iç

Rendelenmiş kaşarı tek başına ya da üzerine kırılan bir yumurtayla kullanabilirsiniz. Sucuk ya da pastırma eklemek de yaygındır.

## Hamur ve şekil

1. Maya, şeker, su ve sütü karıştırıp birkaç dakika bekletin.
2. Un, tuz ve yağı ekleyip yumuşak bir hamur yoğurun ve iki katına çıkana kadar mayalandırın.
3. Hamuru bezelere ayırın ve her birini oval şekilde açın.
4. İç harcı ortaya yayın, kenarlarını içe doğru katlayıp uçlarını sıkıştırarak kayık şekli verin.
5. Kenarlara yumurta sarısı sürün.

## Pişirme

Fırını en yüksek ısıda iyice ısıtın. Mümkünse fırın tepsisini de fırının içinde ısıtıp pideyi sıcak tepsiye alın; bu, tabanın çıtır olmasını sağlar. Pideyi fırının alt rafında, kenarları kızarıp iç pişene kadar pişirin. Fırından çıkınca kenarlarına tereyağı sürün.

## Servis

Pideyi dilimleyip yanında ayran, közlenmiş biber ve mevsim salatasıyla servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "Evde pide neden çıtır olmaz?", a: "Fırının yeterince ısınmaması en yaygın nedendir. Fırını ve tepsiyi önceden iyice ısıtmak tabanın çıtır olmasını sağlar." },
      { q: "Pide hamuru önceden hazırlanabilir mi?", a: "Mayalanan hamur buzdolabında bir gece bekletilebilir. Kullanmadan önce oda sıcaklığına gelmesini bekleyin." },
      { q: "Pide hangi içlerle yapılır?", a: "Kıymalı, kaşarlı, kuşbaşılı, sucuklu ve ıspanaklı pideler yaygındır. İç harcı sulu olmayacak şekilde hazırlamak önemlidir." },
    ],
    services: MUTFAK,
    related: ["pogaca-tarifi", "pisi-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "un-kurabiyesi-tarifi",
    title: "Un Kurabiyesi Tarifi: Ağızda Dağılan Bayram Kurabiyesi",
    metaTitle: "Un Kurabiyesi Tarifi: Ağızda Dağılan Kurabiye Nasıl Yapılır?",
    description: "Ağızda dağılan un kurabiyesi nasıl yapılır? Tereyağlı hamur kıvamı, şekil verme, beyaz kalması için pişirme ısısı ve pudra şekeri ile servis.",
    audience: "cift",
    keywords: ["un kurabiyesi tarifi", "ağızda dağılan kurabiye", "bayram kurabiyesi", "tereyağlı kurabiye", "çay kurabiyesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bayram tabaklarının vazgeçilmezi, ağızda dağılan un kurabiyesi.",
    body: `Un kurabiyesi, az malzemeyle yapılan ama ağızda dağılan dokusuyla bayram tabaklarının ve çay saatlerinin vazgeçilmezidir. Kına gecesi ikramlarında, ilk bayram ziyaretlerinde ve komşuya götürülen tabaklarda sıkça yer alır. Başarısının sırrı hamuru fazla yoğurmamak ve doğru ısıda pişirmektir.

## Malzemeler (yaklaşık 40 adet)

- 1 su bardağı oda sıcaklığında tereyağı (bol)
- Yarım su bardağı sıvı yağ
- 1 su bardağı pudra şekeri
- 1 paket vanilin
- Yarım çay kaşığı kabartma tozu
- Aldığı kadar un (yaklaşık 3 su bardağı)
- Üzeri için pudra şekeri

## Hamur

1. Tereyağı, sıvı yağ ve pudra şekerini bir kapta krema kıvamına gelene kadar karıştırın.
2. Vanilin ve kabartma tozunu ekleyin.
3. Unu azar azar ilave ederek elle yoğurmadan, sadece toparlayarak karıştırın. Hamur ele yapışmayan, yumuşak ve kolay şekil alan bir kıvamda olmalıdır.

Fazla un eklemek ve uzun süre yoğurmak kurabiyenin sertleşmesine yol açar.

## Şekil verme

Hamurdan ceviz büyüklüğünde parçalar koparıp yuvarlayın ve yağlı kâğıt serili tepsiye aralıklı dizin. Üzerlerine parmağınızla hafifçe bastırabilir, bir çatalla desen verebilir ya da ortalarına bir ceviz veya fındık yerleştirebilirsiniz. Kurabiye kalıplarıyla da şekil verebilirsiniz.

## Pişirme

Un kurabiyesi beyaz kalmalıdır. Önceden ısıtılmış fırında orta-düşük ısıda, altları hafifçe renk alana kadar pişirin. Üstleri kızarmamalıdır. Fırından çıkan kurabiyeler çok yumuşaktır; tepsinin üzerinde soğumalarını bekleyin, sıcakken taşımaya çalışmayın.

## Servis

Soğuyan kurabiyelerin üzerine elekten pudra şekeri serpin. Kapalı bir kutuda saklayın.

## Varyasyonlar

- Hamura bir avuç dövülmüş ceviz ya da fındık ekleyebilirsiniz.
- Kakaolu versiyon için unun bir kısmının yerine kakao kullanın.
- Ortasına reçel koyarak renkli kurabiyeler yapabilirsiniz.

## İkram ve hediye fikri

Un kurabiyesi, küçük kutulara ya da kavanozlara konup kurdeleyle bağlandığında güzel bir ev hediyesi olur. Yeni komşularınıza, kayın ailenize ya da bayram ziyaretlerine götürebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Un kurabiyesi neden sert olur?", a: "Hamura fazla un eklemek ya da uzun süre yoğurmak sertliğe yol açar. Hamuru sadece toparlayacak kadar karıştırın." },
      { q: "Un kurabiyesi neden dağılır?", a: "Yağ oranının yüksekliği ya da kurabiyelerin sıcakken taşınması dağılmaya neden olur. Soğumalarını bekleyin." },
      { q: "Un kurabiyesi kaç gün saklanır?", a: "Hava almayan bir kutuda, serin bir yerde birkaç gün tazeliğini korur." },
    ],
    services: MUTFAK,
    related: ["tuzlu-kurabiye-tarifi", "bayram-ikramlari", "kina-gecesi-menusu"],
  },
  {
    slug: "salep-tarifi",
    title: "Salep Tarifi: Evde Kıvamlı Tarçınlı Salep",
    metaTitle: "Salep Tarifi: Evde Kıvamlı Salep Nasıl Yapılır?",
    description: "Evde salep nasıl yapılır? Toz salep ile ya da nişastayla kıvam tutturma, topaklanmayı önleme, tarçın ve süsleme önerileri, kış ikramı fikirleri.",
    audience: "cift",
    keywords: ["salep tarifi", "evde salep", "sıcak içecek tarifi", "kış ikramı", "tarçınlı salep"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış akşamlarını ısıtan, misafirlere ikram edilecek kıvamlı salep.",
    body: `Salep, kış akşamlarının ve soğuk havada misafir ağırlamanın en sıcak içeceğidir. Kış düğünlerinde ve nişanlarda karşılama ikramı olarak da tercih edilir. Evde hazırlamak düşündüğünüzden kolaydır; önemli olan kıvamı tutturmak ve topaklanmayı önlemektir.

## Malzemeler (4 fincan)

- 4 su bardağı süt
- 2 yemek kaşığı toz salep ya da hazır salep karışımı
- 3-4 yemek kaşığı toz şeker (damak tadına göre)
- Süslemek için tarçın, dövülmüş fıstık ya da Hindistan cevizi

## Toz salep ile

Saf toz salep oldukça güçlü bir kıvam verir ve fiyatı yüksek olabilir; bu yüzden az miktarda kullanılır. Şeker ve salebi kuru olarak karıştırmak, süte eklendiğinde topaklanmayı önler.

1. Sütü tencereye alın. Ocağı açmadan önce şekerli salep karışımını soğuk süte azar azar ekleyerek çırpın.
2. Orta ateşte sürekli karıştırarak ısıtın.
3. Süt kaynamaya başladığında ocağı kısın ve kıvam alana dek birkaç dakika daha karıştırın.

## Nişastalı ev usulü alternatif

Toz salep bulamazsanız, iki yemek kaşığı mısır nişastasını biraz soğuk sütle açıp kalan süte ekleyerek benzer bir kıvam elde edebilirsiniz. Bir tutam vanilin ve tarçın, aromayı salebe yaklaştırır. Bu içecek salep değil, salep tadında bir sıcak süttür; misafirlerinize de bu şekilde sunmanız iyi olur.

## Servis

Sıcak salebi fincanlara ya da kupalara paylaştırın ve üzerine bolca tarçın serpin. Dövülmüş fıstık ya da Hindistan cevizi ile süsleyebilirsiniz. Kış düğünlerinde salep köşesi kurulacaksa, organizasyon ya da catering firmanızla termos ve servis düzenini önceden konuşun.

## Püf noktaları

- Karıştırmayı bırakmayın; salep hızla dibe tutar.
- Kalın tabanlı bir tencere kullanmak yanmayı önler.
- Bekledikçe koyulaşır; servis öncesi biraz sıcak sütle açabilirsiniz.

## Evde salep akşamı

Soğuk bir kış akşamında arkadaşlarınızı salep ve kurabiye ile ağırlamak, sade ama samimi bir davet fikridir. Yanına un kurabiyesi ya da tarçınlı kek koyarak küçük bir ikram masası hazırlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Salep neden topaklanır?", a: "Salep doğrudan sıcak süte eklendiğinde topaklanır. Şekerle karıştırıp soğuk süte azar azar eklemek bunu önler." },
      { q: "Salep yerine ne kullanılabilir?", a: "Mısır nişastası ile benzer bir kıvam elde edilebilir. Ancak tadı gerçek salepten farklıdır." },
      { q: "Düğünde salep ikramı yapılır mı?", a: "Kış düğünlerinde karşılama ikramı olarak sık tercih edilir. Servis düzenini catering firmanızla planlayın." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["kis-dugunu-ikramlari", "dugunde-kahve-ve-cay-ikrami", "turk-kahvesi-nasil-pisirilir"],
  },
  {
    slug: "cheesecake-tarifi",
    title: "Cheesecake Tarifi: Evde Fırında Kremsi Cheesecake",
    metaTitle: "Cheesecake Tarifi: Evde Kolay Fırın Cheesecake",
    description: "Evde cheesecake nasıl yapılır? Bisküvili taban, krem peynirli dolgu, çatlamaması için düşük ısı ve fırında dinlendirme, meyve sosu önerileri.",
    audience: "cift",
    keywords: ["cheesecake tarifi", "evde cheesecake", "fırın cheesecake", "kolay cheesecake", "misafir tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kafe tatlısını evinize taşıyın: kremsi ve çatlamayan fırın cheesecake.",
    body: `Cheesecake, kafelerin en sevilen tatlılarından biridir ve evde yapıldığında misafirleri şaşırtır. Bir gün önceden hazırlandığında daha lezzetli olduğu için davet hazırlığında zaman kazandırır. Sırrı sabırdır: düşük ısıda pişirmek ve iyice dinlendirmek.

## Malzemeler (orta boy kelepçeli kalıp)

**Taban için:** 2 su bardağı ufalanmış yulaflı ya da sade bisküvi, 4 yemek kaşığı eritilmiş tereyağı.

**Dolgu için:** 3 su bardağı oda sıcaklığında krem peynir, 1 su bardağı toz şeker, 3 yumurta, 1 su bardağı sıvı krema, 2 yemek kaşığı un, 1 paket vanilin, yarım limonun kabuğu rendesi.

**Sos için:** 2 su bardağı orman meyvesi ya da çilek, 4 yemek kaşığı toz şeker, birkaç damla limon suyu.

## Taban

Bisküvileri ufalayıp tereyağıyla karıştırın. Kalıbın tabanına yayıp bir kaşığın arkasıyla sıkıca bastırın. Tabanı kısa süre fırında pişirip soğumaya bırakın.

## Dolgu

1. Krem peynir ve şekeri pürüzsüz olana kadar düşük hızda karıştırın.
2. Yumurtaları tek tek ekleyin; her birinden sonra yalnızca karışana kadar çırpın.
3. Krema, un, vanilin ve limon kabuğunu ekleyip karıştırın.

Yüksek hızda uzun süre çırpmak karışıma hava katar ve pişerken çatlamaya yol açabilir.

## Pişirme

Dolguyu tabanın üzerine dökün. Kalıbın dışını alüminyum folyoyla sarın ve içinde sıcak su bulunan daha büyük bir tepsiye yerleştirin; bu benmari yöntemi, tatlının nemli ve eşit pişmesini sağlar. Önceden ısıtılmış fırında düşük ısıda, kenarları sertleşip ortası hafif titrek kalana kadar pişirin.

## Dinlendirme

Fırını kapatın ve kapağı aralık şekilde tatlıyı fırının içinde bir saat kadar bekletin. Ani sıcaklık değişimi çatlamaya neden olur. Ardından oda sıcaklığına gelen cheesecake'i buzdolabında en az birkaç saat, mümkünse bir gece dinlendirin.

## Meyve sosu

Meyve, şeker ve limon suyunu tencerede, meyveler dağılıp kıvam alana kadar pişirin. Soğuyan sosu servisten önce cheesecake'in üzerine dökün.

${NOT_TARIF}`,
    faq: [
      { q: "Cheesecake neden çatlar?", a: "Yüksek ısı, fazla çırpma ve ani sıcaklık değişimi çatlamaya yol açar. Düşük ısıda pişirip fırında yavaşça soğutmak çatlamayı önler." },
      { q: "Krem peynir yerine ne kullanılır?", a: "Süzme yoğurt ya da labne ile daha hafif versiyonlar yapılabilir. Doku ve tat biraz farklı olur." },
      { q: "Cheesecake kaç gün saklanır?", a: "Buzdolabında üzeri kapalı olarak birkaç gün saklanabilir. Sosu servisten hemen önce eklemek tazeliğini korur." },
    ],
    services: MUTFAK,
    related: ["trilece-tarifi", "profiterol-tarifi", "misafir-keki-tarifi"],
  },
  {
    slug: "tiramisu-tarifi",
    title: "Tiramisu Tarifi: Evde Pişirmeden Kahveli Tatlı",
    metaTitle: "Tiramisu Tarifi: Evde Kolay Pişmeyen Tiramisu",
    description: "Evde tiramisu nasıl yapılır? Kedi dili bisküvi, kahve ıslatma, krem peynirli ve kremalı dolgu, kakao ile süsleme ve dinlendirme süresi.",
    audience: "cift",
    keywords: ["tiramisu tarifi", "evde tiramisu", "pişmeyen tatlı", "kahveli tatlı", "kolay misafir tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Fırına gerek yok: kahve kokulu, kat kat ev yapımı tiramisu.",
    body: `Tiramisu, kahveye batırılmış bisküvilerin kremalı katlarla buluştuğu, fırın gerektirmeyen bir İtalyan tatlısıdır. Hazırlaması kolaydır, bir gece buzdolabında dinlendiğinde en güzel hâlini alır. Kahve sever bir çift için romantik bir akşam yemeğinin ya da arkadaş davetinin harika finalidir.

## Malzemeler (orta boy kare kap)

- 1 paket kedi dili bisküvi
- 1,5 su bardağı demlenmiş sert filtre kahve ya da sıcak suyla hazırlanmış granül kahve (soğutulmuş)
- 2 su bardağı krem peynir ya da mascarpone peyniri
- 1 su bardağı soğuk sıvı krema
- Yarım su bardağı pudra şekeri
- 1 paket vanilin
- Üzeri için kakao

Geleneksel tarifte çiğ yumurta kullanılır. Bu tarifte gıda güvenliği açısından yumurta yerine krema tercih edilmiştir.

## Dolgu

1. Soğuk kremayı pudra şekeriyle yumuşak tepeler oluşana kadar çırpın.
2. Ayrı bir kapta krem peyniri vanilinle pürüzsüz hâle getirin.
3. Çırpılmış kremayı peynire spatula ile alttan üste doğru, köpüğü söndürmeden karıştırın.

## Kat kat dizme

1. Bisküvileri soğuk kahveye tek tek, bir iki saniyeliğine batırın. Uzun süre bekletirseniz dağılır.
2. Kabın tabanına bir kat bisküvi dizin.
3. Dolgunun yarısını üzerine yayın.
4. İkinci kat bisküviyi aynı şekilde dizin ve kalan dolguyu yayın.

## Dinlendirme ve servis

Kabın üzerini kapatıp buzdolabında en az birkaç saat, ideali bir gece dinlendirin. Servisten hemen önce üzerine elekten kakao serpin; erken serpilen kakao nemlenip koyulaşır. Kare dilimler hâlinde ya da kupalarda porsiyonluk olarak sunabilirsiniz.

## Püf noktaları

- Kahvenin tamamen soğuk olması bisküvilerin dağılmasını önler.
- Kahveyi sevmeyen misafirler için kakaolu süt ile çocuklara uygun bir versiyon hazırlayabilirsiniz.
- Dolgunun kıvamı koyu olmalı; sulu dolgu katların akmasına yol açar.

## Porsiyonluk sunum

Tiramisuyu küçük cam kavanozlarda ya da kupalarda katlar hâlinde hazırlamak hem şık görünür hem de servis kolaylığı sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Tiramisu yumurtasız yapılır mı?", a: "Evet. Krema ve krem peynir ile yumurtasız, gıda güvenliği açısından daha rahat bir tiramisu yapılabilir." },
      { q: "Tiramisu ne kadar dinlenmeli?", a: "En az birkaç saat, mümkünse bir gece buzdolabında dinlendirilmesi katların oturması için önerilir." },
      { q: "Kedi dili yerine ne kullanılır?", a: "Pandispanya dilimleri ya da sade bisküviler de kullanılabilir. Doku biraz farklı olur." },
    ],
    services: MUTFAK,
    related: ["turk-kahvesi-nasil-pisirilir", "evde-romantik-aksam-yemegi", "cheesecake-tarifi"],
  },
];
