import type { Guide } from "./types";

/** 171. dalga: tatlılar 3 — künefe, tavuk göğsü, Kemalpaşa, hurma tatlısı, şambali, kalburabastı, krem karamel, ev yapımı dondurma, çikolatalı puding, limonlu kek, çikolatalı sufle, meyveli tart. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZYETMISBIR: Guide[] = [
  {
    slug: "kunefe-tarifi",
    title: "Künefe Tarifi: Evde Tel Kadayıflı Peynirli Künefe",
    metaTitle: "Künefe Tarifi: Evde Çıtır ve Uzayan Peynirli Künefe",
    description: "Evde künefe nasıl yapılır? Tel kadayıfı tereyağıyla ovma, künefe peyniri seçimi ve tuzunu alma, tavada ya da fırında pişirme, şerbet kıvamı ve sıcak servis.",
    audience: "cift",
    keywords: ["künefe tarifi", "evde künefe", "peynirli künefe", "tavada künefe", "hatay künefesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dışı çıtır, içi uzayan peynirli ev yapımı künefe.",
    body: `Künefe, Hatay mutfağıyla özdeşleşmiş, tel kadayıfın arasına eriyen peynir konarak pişirilen ve sıcak servis edilen şerbetli bir tatlıdır. Dışı çıtır ve altın rengi, içi ise sıcacık uzayan peyniriyle unutulmaz bir lezzettir. Evde bakır künefe tavası olmadan da küçük bir döküm tava ya da fırın kabıyla başarılı sonuç alabilirsiniz.

## Malzemeler (2 orta tava)

- Yarım paket tel kadayıf
- Yarım paket tereyağı (eritilmiş)
- 1,5 su bardağı rendelenmiş künefe peyniri ya da tuzsuz taze kaşar
- Şerbet için: 1 su bardağı toz şeker, 1 su bardağı su, birkaç damla limon suyu
- Üzeri için: toz Antep fıstığı

## Şerbeti hazırlama

Şeker ve suyu bir tencerede kaynatın ve birkaç dakika kısık ateşte pişirin. Ocaktan almadan önce limon suyunu ekleyin. Künefe sıcak servis edildiği için şerbetin ılık ya da oda sıcaklığında olması uygundur. Şerbeti önceden hazırlayıp soğutmak zaman kazandırır.

## Kadayıfı hazırlama

Tel kadayıfı geniş bir kaba alın ve ellerinizle ufalayarak telleri birbirinden ayırın. Telleri bıçakla ya da makasla kısaltmak, künefenin daha düzgün ve sıkı olmasını sağlar. Eritilmiş tereyağının büyük kısmını ekleyip kadayıfı iyice ovarak her telin yağla kaplanmasını sağlayın. Tereyağının yeterince sürülmesi, künefenin çıtır ve altın rengi olmasının sırrıdır.

## Peynir seçimi

Hatay'da künefe için tuzsuz, eriyen ve uzayan özel bir künefe peyniri kullanılır. Bulamazsanız tuzsuz taze kaşar ya da mozzarella iyi bir alternatiftir. Peynir tuzluysa bir süre suda bekletip tuzunu almak gerekir. Peyniri rendelemek ya da ince dilimlemek erimeyi kolaylaştırır.

## Pişirme

1. Tavanın tabanına ve kenarlarına tereyağı sürün.
2. Kadayıfın yarısını tavaya yayıp elinizle sıkıca bastırın.
3. Peyniri kenarlardan biraz boşluk bırakarak yayın.
4. Kalan kadayıfı üzerine örtüp bastırın.
5. Kısık ateşte altı kızarana kadar pişirin.
6. Bir tabak yardımıyla ters çevirip diğer yüzünü de kızartın.

Fırında yapıyorsanız orta-yüksek ısıda iki yüzü de kızarana kadar pişirin.

## Şerbetleme ve servis

Pişen sıcak künefenin üzerine ılık şerbeti yavaşça dökün ve birkaç dakika şerbeti çekmesini bekleyin. Üzerine toz Antep fıstığı serpin ve hemen servis edin. Künefe sıcakken yenmelidir; peynir soğudukça sertleşir. Yanında bir top kaymak ya da dondurma ile servis edebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Künefe peyniri yerine ne kullanılır?", a: "Tuzsuz taze kaşar ya da mozzarella kullanılabilir." },
      { q: "Künefe neden çıtır olmaz?", a: "Kadayıfa yeterince tereyağı sürülmediyse ya da ateş çok kısıksa çıtır olmaz." },
      { q: "Künefe önceden hazırlanır mı?", a: "Pişirmeden hazırlayıp buzdolabında bekletebilir, servis öncesi pişirebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["tel-kadayif-tarifi", "ev-baklavasi-tarifi", "gaziantep-ve-halfeti-balayi"],
  },
  {
    slug: "tavuk-gogsu-tatlisi-tarifi",
    title: "Tavuk Göğsü Tatlısı Tarifi: Saray Mutfağından Muhallebi",
    metaTitle: "Tavuk Göğsü Tatlısı Tarifi: Ev Usulü Lifli Muhallebi",
    description: "Tavuk göğsü tatlısı nasıl yapılır? Tavuğu haşlama ve tel tel ayırma, tavuğun kokusunu giderme, pirinç unu ve sütle muhallebi pişirme, kıvam ve servis önerileri.",
    audience: "cift",
    keywords: ["tavuk göğsü tatlısı", "tavuk göğsü tarifi", "saray tatlıları", "sütlü tatlılar", "osmanlı tatlıları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Osmanlı saray mutfağının sürprizli sütlü tatlısı: tavuk göğsü.",
    body: `Tavuk göğsü, Osmanlı saray mutfağından günümüze ulaşan ve tavuk eti içermesiyle ilk duyanları şaşırtan özel bir sütlü tatlıdır. Tel tel ayrılan tavuk lifleri muhallebiye kendine özgü, hafif lifli ve uzayan bir doku verir; tadı ise tamamen tatlıdır. Doğru hazırlandığında tavuk tadı hissedilmez. Misafirlere ikram edildiğinde sohbet konusu olan nadir tatlılardandır.

## Malzemeler (6-8 kişilik)

- Yarım tavuk göğsü
- 5 su bardağı süt
- 1 su bardağı toz şeker
- Yarım su bardağı pirinç unu
- 2 yemek kaşığı nişasta
- 1 paket vanilin
- Üzeri için tarçın

## Tavuğu hazırlama

Tavuk göğsünü derisiz ve kemiksiz olarak haşlayın. Haşlandıktan sonra soğuk suda bekletin ve suyunu birkaç kez değiştirin; bu işlem tavuğun kokusunu ve yağını giderir. Ardından tavuğu çok ince lifler halinde, tel tel ayırın. Lifler ne kadar ince olursa tatlı o kadar pürüzsüz olur. Ayrılan lifleri tekrar soğuk suda bekletip iyice sıkın.

## Liflerin hazırlanması

Bazı ustalar lifleri havanda hafifçe döverek daha ince hale getirir. Lifleri bir miktar süt ile karıştırıp iyice ezmek, muhallebinin içinde eşit dağılmalarını sağlar. Liflerin tamamen kokusuz olduğundan emin olmak için koklayarak kontrol edin.

## Muhallebiyi pişirme

1. Sütün bir su bardağını ayırın, kalanını şekerle birlikte tencereye alın.
2. Ayırdığınız soğuk sütte pirinç unu ve nişastayı topaksız olacak şekilde eritin.
3. Tenceredeki süt ılınınca un karışımını ekleyin.
4. Sürekli karıştırarak orta ateşte pişirin.
5. Muhallebi koyulaşmaya başlayınca tavuk liflerini ekleyin.
6. Karıştırmaya devam ederek muhallebi iyice koyulaşana ve kaşığın arkasını kaplayana kadar pişirin.
7. Ocaktan alıp vanilini ekleyin.

## Çırpma ve kıvam

Muhallebiyi ocaktan aldıktan sonra birkaç dakika güçlüce çırpmak, liflerin muhallebiye iyice karışmasını ve dokunun parlak olmasını sağlar. Tavuk göğsü, kesildiğinde hafifçe uzayan, koyu ve elastik bir kıvamda olmalıdır.

## Servis

Muhallebiyi ıslatılmış bir kaba ya da kâselere dökün ve soğumaya bırakın. Buzdolabında birkaç saat soğutun. Dilimleyerek ya da kâsede, üzerine tarçın serperek servis edin. Tavuk göğsünün tepside altı karamelize edilerek hazırlanan versiyonuna kazandibi denir; kazandibi tarifimize de göz atabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Tavuk göğsü tatlısında tavuk tadı olur mu?", a: "Doğru hazırlandığında tavuk tadı hissedilmez; yalnızca lifli bir doku verir." },
      { q: "Tavuk kokusu nasıl giderilir?", a: "Haşlanan tavuk soğuk suda bekletilip suyu birkaç kez değiştirilerek kokusu giderilir." },
      { q: "Tavuk göğsü ile kazandibi farkı nedir?", a: "Kazandibi, tavuk göğsü muhallebisinin tepside altı yakılarak karamelize edilmiş halidir." },
    ],
    services: MUTFAK,
    related: ["kazandibi-tarifi", "muhallebi-tarifi", "sutlac-tarifi"],
  },
  {
    slug: "kemalpasa-tatlisi-tarifi",
    title: "Kemalpaşa Tatlısı Tarifi: Peynirli Hamur Toplarıyla",
    metaTitle: "Kemalpaşa Tatlısı Tarifi: Ev Yapımı Şerbetli Peynir Tatlısı",
    description: "Ev yapımı Kemalpaşa tatlısı nasıl yapılır? Tuzsuz peynirli irmikli hamur, fırında kurutma, şerbette pişirme, hazır kemalpaşa kullanımı ve kaymakla servis.",
    audience: "cift",
    keywords: ["kemalpaşa tatlısı", "kemalpaşa tarifi", "peynir tatlısı", "şerbetli tatlılar", "bursa tatlıları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bursa'nın meşhur peynirli şerbetli tatlısı: Kemalpaşa.",
    body: `Kemalpaşa tatlısı, adını Bursa'nın ilçesinden alan, tuzsuz peynirle hazırlanan hamur toplarının şerbette pişirilmesiyle yapılan yumuşak ve hafif bir tatlıdır. Marketlerde kurutulmuş hazır halde de bulunur, ancak evde hazırlanan Kemalpaşa çok daha taze ve yumuşak olur. Üzerine kaymak ya da ceviz ile servis edilir.

## Malzemeler (20-24 adet)

- 1 su bardağı tuzsuz lor ya da taze peynir
- 1 yumurta
- Yarım su bardağı irmik
- 1 su bardağı un (gerektiği kadar)
- Yarım paket kabartma tozu
- Şerbet için: 2,5 su bardağı toz şeker, 3 su bardağı su, birkaç damla limon suyu
- Üzeri için: kaymak ya da dövülmüş ceviz

## Hamuru hazırlama

Tuzsuz peyniri bir kapta ezin ve yumurtayı ekleyin. İrmik ve kabartma tozunu ilave edip karıştırın. Unu azar azar ekleyerek ele yapışmayan yumuşak bir hamur elde edin. Peynirin tuzsuz olması çok önemlidir; tuzlu peynir kullanacaksanız bir gece suda bekletip tuzunu alın. Hamuru bir süre dinlendirin.

## Şekillendirme ve kurutma

Hamurdan ceviz büyüklüğünde parçalar koparıp yuvarlayın ve hafifçe bastırarak yassılaştırın. Yağlı kâğıt serili tepsiye dizin. Orta ısıdaki fırında, üzerleri hafif renk alıp sertleşene kadar pişirin. Bu ön pişirme, tatlının şerbette dağılmamasını sağlar.

## Şerbette pişirme

1. Şeker ve suyu geniş bir tencerede kaynatın.
2. Fırından çıkan hamur toplarını kaynayan şerbete ekleyin.
3. Kısık ateşte, toplar şerbeti çekip kabarana ve yumuşayana kadar pişirin.
4. Son dakikalarda limon suyunu ekleyin.

Kemalpaşa tatlıları şerbeti çektikçe şişer; tencerede birbirine yapışmamaları için geniş bir tencere kullanın.

## Hazır Kemalpaşa ile

Hazır kurutulmuş Kemalpaşa kullanıyorsanız paketteki talimata göre kaynayan şerbette pişirin. Hazır tatlılar genellikle daha kısa sürede şerbeti çeker. Tatlıları şerbetle birlikte soğumaya bırakmak yumuşaklığını artırır.

## Servis

Tatlıları servis tabağına alıp üzerine biraz şerbet gezdirin. Ortalarına birer kaşık kaymak koyabilir ya da dövülmüş ceviz serpebilirsiniz. Soğuk ya da ılık servis edilebilir. Hafif yapısıyla bayram sofralarında ve misafir ikramlarında baklavaya güzel bir alternatif sunar.

${NOT_TARIF}`,
    faq: [
      { q: "Kemalpaşa neden dağılır?", a: "Hamur yeterince kurutulmadıysa ya da peynir çok sulu ise şerbette dağılabilir." },
      { q: "Kemalpaşa için hangi peynir kullanılır?", a: "Tuzsuz taze peynir ya da lor peyniri kullanılır." },
      { q: "Kemalpaşa soğuk mu sıcak mı servis edilir?", a: "Hem ılık hem soğuk servis edilebilir." },
    ],
    services: MUTFAK,
    related: ["sekerpare-tarifi", "revani-tarifi", "bayram-ikramlari"],
  },
  {
    slug: "hurma-tatlisi-tarifi",
    title: "Hurma Tatlısı Tarifi: Yumuşak Şerbetli Kurabiye",
    metaTitle: "Hurma Tatlısı Tarifi: Şerbetli ve Yumuşacık Ev Tatlısı",
    description: "Hurma tatlısı nasıl yapılır? İrmikli yumuşak hamur, rende ile desen verme, fırında pişirme, ılık şerbetle şerbetleme, cevizli seçenek ve saklama önerileri.",
    audience: "cift",
    keywords: ["hurma tatlısı tarifi", "şerbetli tatlılar", "ev usulü hurma tatlısı", "bayram tatlıları", "cevizli hurma tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Rende deseniyle süslenen yumuşacık şerbetli hurma tatlısı.",
    body: `Hurma tatlısı, adını şeklinin hurmaya benzemesinden alan, irmikli yumuşak bir hamurdan yapılıp şerbetlenen klasik bir ev tatlısıdır. Rendenin üzerinde bastırılarak verilen desen, tatlının şerbeti daha iyi çekmesini sağlar. Bayram sofralarında ve misafir ikramlarında sıkça tercih edilir.

## Malzemeler (25-30 adet)

- Yarım su bardağı sıvı yağ
- Yarım paket eritilmiş tereyağı
- Yarım su bardağı yoğurt
- Yarım su bardağı pudra şekeri
- Yarım su bardağı irmik
- 1 paket kabartma tozu
- 1 paket vanilin
- 2,5 su bardağı un (aldığı kadar)
- Şerbet için: 2,5 su bardağı toz şeker, 2,5 su bardağı su, birkaç damla limon suyu
- İsteğe göre ceviz içi

## Şerbeti hazırlama

Şeker ve suyu kaynatın, kısık ateşte birkaç dakika pişirin ve limon suyunu ekleyip ocaktan alın. Şerbetin tamamen soğuması gerekir; çünkü hurma tatlısı fırından sıcak çıkacak ve soğuk şerbetle buluşacaktır.

## Hamuru hazırlama

1. Sıvı yağ, eritilmiş tereyağı, yoğurt ve pudra şekerini bir kapta karıştırın.
2. İrmik, kabartma tozu ve vanilini ekleyin.
3. Unu azar azar ilave ederek ele yapışmayan yumuşak bir hamur elde edin.

Hamuru fazla yoğurmayın; yumuşak ve hafif yağlı bir kıvam olmalıdır. Fazla un, tatlının sertleşmesine neden olur.

## Şekillendirme

Hamurdan ceviz büyüklüğünde parçalar alın ve oval şekil verin. İsterseniz ortasına bir parça ceviz içi koyun. Hamuru rendenin ince olmayan tarafına hafifçe bastırarak bir yüzüne desen verin. Desenli yüz yukarı gelecek şekilde yağlı kâğıt serili tepsiye dizin.

## Pişirme

Önceden ısıtılmış orta sıcaklıktaki fırında, tatlıların altı ve üstü hafif altın rengi alana kadar pişirin. Fazla pişirmek tatlının şerbeti çekmesini zorlaştırır.

## Şerbetin kıvamı

Şerbetli tatlılarda en önemli kural sıcaklık dengesidir: sıcak tatlıya soğuk şerbet ya da soğuk tatlıya sıcak şerbet dökülür. İkisi de sıcak olursa tatlı hamurlaşır, ikisi de soğuk olursa şerbeti çekmez. Şerbete birkaç damla limon suyu eklemek şekerlenmesini önler.

## Şerbetleme ve servis

Fırından çıkan sıcak tatlıların üzerine soğuk şerbeti dökün. Tatlıların şerbeti çekmesi için birkaç saat bekletin; arada bir kaşıkla şerbeti üzerlerine gezdirebilirsiniz. Şerbetini çeken hurma tatlısı yumuşacık olur. Servis ederken üzerine dövülmüş ceviz ya da Antep fıstığı serpebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Hurma tatlısı neden sertleşir?", a: "Hamura fazla un eklendiyse ya da fazla pişirildiyse sertleşebilir." },
      { q: "Hurma tatlısı şerbeti nasıl dökülür?", a: "Sıcak tatlının üzerine soğuk şerbet dökülür." },
      { q: "Hurma tatlısı kaç gün saklanır?", a: "Oda sıcaklığında, üzeri kapalı olarak birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["sekerpare-tarifi", "kemalpasa-tatlisi-tarifi", "bayram-ikramlari"],
  },
  {
    slug: "sambali-tarifi",
    title: "Şambali Tarifi: Yoğurtlu İrmik Tatlısı",
    metaTitle: "Şambali Tarifi: Bademli Yoğurtlu Şerbetli İrmik Tatlısı",
    description: "Şambali nasıl yapılır? İrmik ve yoğurtla kolay hamur, bademle süsleme, fırında pişirme, şerbetin sıcaklık dengesi ve revaniden farkı ile servis önerileri.",
    audience: "cift",
    keywords: ["şambali tarifi", "yoğurtlu irmik tatlısı", "şerbetli irmik tatlısı", "bademli tatlı", "kolay tatlılar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bademle süslenen yoğurtlu, şerbetli irmik tatlısı: şambali.",
    body: `Şambali, irmik ve yoğurtla hazırlanan, fırında pişirilip şerbetlenen yumuşak bir tatlıdır. Revaniye benzer, ancak yumurta kullanılmadığı ve yoğurdun daha baskın olduğu için daha yoğun ve nemli bir dokuya sahiptir. Her dilimin üzerine konan badem, tatlıya hem görsel hem de lezzet açısından zenginlik katar.

## Malzemeler (12-16 dilim)

- 2 su bardağı irmik
- 1 su bardağı yoğurt
- 1 su bardağı toz şeker
- Yarım su bardağı sıvı yağ
- 1 paket kabartma tozu
- 1 paket vanilin
- 16 adet çiğ badem
- Şerbet için: 2 su bardağı toz şeker, 2,5 su bardağı su, birkaç damla limon suyu

## Şerbeti hazırlama

Şeker ve suyu kaynatıp kısık ateşte birkaç dakika pişirin. Limon suyunu ekleyip ocaktan alın ve soğumaya bırakın. Şambali sıcak çıkacağı için şerbetin soğuk olması önemlidir.

## Hamuru hazırlama

1. Yoğurt, şeker ve sıvı yağı bir kapta karıştırın.
2. İrmik, kabartma tozu ve vanilini ekleyip iyice karıştırın.
3. Karışımı bir süre dinlendirin; irmik yoğurdun nemini çekerek şişer.

Dinlendirme, şambalinin pişerken daha düzgün kabarmasını sağlar.

## Tepsiye yayma ve süsleme

Orta boy bir fırın kabını yağlayın ve hamuru dökerek düzeltin. Bıçağı ıslatarak hamuru kare ya da baklava dilimi şeklinde çizin. Her dilimin ortasına bir badem yerleştirin. Bademleri önceden sıcak suda bekletip kabuklarını soyabilirsiniz.

## Pişirme

Önceden ısıtılmış orta sıcaklıktaki fırında, üzeri altın rengi alana kadar pişirin. Fırından çıkınca çizgileri bıçakla tekrar üzerinden geçerek belirginleştirin; böylece şerbet dilimlerin arasına daha iyi işler.

## Şerbetin kıvamı

Şerbetli tatlılarda en önemli kural sıcaklık dengesidir: sıcak tatlıya soğuk şerbet ya da soğuk tatlıya sıcak şerbet dökülür. İkisi de sıcak olursa tatlı hamurlaşır, ikisi de soğuk olursa şerbeti çekmez. Şerbete birkaç damla limon suyu eklemek şekerlenmesini önler.

## Şerbetleme ve servis

Sıcak şambalinin üzerine soğuk şerbeti yavaşça ve eşit şekilde dökün. Tatlının şerbeti tamamen çekmesi için birkaç saat bekletin. Dilimleyerek servis edin; yanında kaymak ya da dondurma çok yakışır. Şambali bir gün bekletildiğinde daha da lezzetli olur.

${NOT_TARIF}`,
    faq: [
      { q: "Şambali ile revani farkı nedir?", a: "Revanide yumurta kullanılır ve daha kabarık olur; şambali yoğurtlu ve daha yoğundur." },
      { q: "Şambali neden hamur kalır?", a: "Şerbet ve tatlı ikisi de sıcak olursa hamurlaşabilir. Sıcaklık dengesine dikkat edin." },
      { q: "Badem yerine ne kullanılır?", a: "Fındık ya da ceviz içi kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["revani-tarifi", "hurma-tatlisi-tarifi", "irmik-helvasi-tarifi"],
  },
  {
    slug: "kalburabasti-tarifi",
    title: "Kalburabastı Tarifi: Cevizli Şerbetli Tatlı",
    metaTitle: "Kalburabastı Tarifi: Cevizli Desenli Şerbetli Ev Tatlısı",
    description: "Kalburabastı nasıl yapılır? Cevizli iç hazırlama, yumuşak hamur, kalbur ya da rende ile desen verme, fırında pişirme ve şerbetleme ile bayram tatlısı önerileri.",
    audience: "cift",
    keywords: ["kalburabastı tarifi", "cevizli şerbetli tatlı", "bayram tatlısı", "desenli tatlı", "ev tatlıları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kalburun deseniyle süslenen cevizli şerbetli kalburabastı.",
    body: `Kalburabastı, adını hamurun kalbur üzerinde bastırılarak desen verilmesinden alan cevizli ve şerbetli bir tatlıdır. Hurma tatlısına benzer, ancak içine bolca ceviz konması ve şeklinin farklı olmasıyla ayrılır. Bayram sofralarının ve kalabalık aile buluşmalarının vazgeçilmez tatlılarındandır.

## Malzemeler (20-24 adet)

- Yarım su bardağı sıvı yağ
- Yarım paket eritilmiş tereyağı
- Yarım su bardağı yoğurt
- 1 yumurta
- Yarım su bardağı irmik
- 1 paket kabartma tozu
- 1 paket vanilin
- 2,5-3 su bardağı un
- İç için: 1 su bardağı dövülmüş ceviz, 1 yemek kaşığı toz şeker, yarım çay kaşığı tarçın
- Şerbet için: 2,5 su bardağı toz şeker, 2,5 su bardağı su, birkaç damla limon suyu

## Şerbet ve iç harç

Şerbeti önceden kaynatıp limon suyunu ekleyerek soğumaya bırakın. Dövülmüş cevizi şeker ve tarçınla karıştırarak iç harcı hazırlayın. Ceviz çok ince değil, iri kırık olursa tatlıda daha belirgin bir doku verir.

## Hamuru hazırlama

Sıvı yağ, eritilmiş tereyağı, yoğurt ve yumurtayı karıştırın. İrmik, kabartma tozu ve vanilini ekleyin. Unu azar azar ekleyerek ele yapışmayan, yumuşak bir hamur elde edin. Hamur ne çok sert ne çok yumuşak olmalıdır; desen verildiğinde şeklini korumalıdır.

## Şekillendirme

1. Hamurdan ceviz büyüklüğünden biraz iri parçalar koparın.
2. Avucunuzda yassılaştırıp ortasına bir kaşık cevizli iç koyun.
3. Kenarlarını kapatıp oval şekil verin.
4. Hamuru kalburun ya da rendenin üzerinde hafifçe bastırarak bir yüzüne desen verin.
5. Desenli yüzü yukarı gelecek şekilde yağlı kâğıt serili tepsiye dizin.

## Pişirme

Önceden ısıtılmış orta sıcaklıktaki fırında, tatlıların altı ve üstü altın rengi alana kadar pişirin. Tatlılar arasında boşluk bırakmak eşit pişmelerini sağlar.

## Şerbetin kıvamı

Şerbetli tatlılarda en önemli kural sıcaklık dengesidir: sıcak tatlıya soğuk şerbet ya da soğuk tatlıya sıcak şerbet dökülür. İkisi de sıcak olursa tatlı hamurlaşır, ikisi de soğuk olursa şerbeti çekmez. Şerbete birkaç damla limon suyu eklemek şekerlenmesini önler.

## Şerbetleme ve servis

Fırından çıkan sıcak tatlıların üzerine soğuk şerbeti dökün ve şerbeti çekmeleri için birkaç saat bekletin. Servis ederken üzerine toz Antep fıstığı ya da ceviz serpebilirsiniz. Kalburabastı, birkaç gün bekletildiğinde de yumuşaklığını korur.

${NOT_TARIF}`,
    faq: [
      { q: "Kalburabastı ile hurma tatlısı farkı nedir?", a: "Kalburabastının içine cevizli harç konur ve kalbur üzerinde desen verilir." },
      { q: "Kalbur yoksa ne kullanılır?", a: "Rendenin iri delikli tarafı ya da çatal ile desen verilebilir." },
      { q: "Kalburabastı neden sert olur?", a: "Hamura fazla un eklenmesi ya da fazla pişirilmesi sertleşmeye neden olur." },
    ],
    services: MUTFAK,
    related: ["hurma-tatlisi-tarifi", "ev-baklavasi-tarifi", "bayram-ikramlari"],
  },
  {
    slug: "krem-karamel-tarifi",
    title: "Krem Karamel Tarifi: Evde Pürüzsüz Karamelli Puding",
    metaTitle: "Krem Karamel Tarifi: Evde Pürüzsüz ve Delik Olmayan Krem Karamel",
    description: "Evde krem karamel nasıl yapılır? Karamel sosu yakmadan hazırlama, yumurtalı süt karışımı, benmari usulü fırında pişirme, pürüzsüz doku ve kalıptan çıkarma ipuçları.",
    audience: "cift",
    keywords: ["krem karamel tarifi", "karamelli puding", "benmari tatlı", "evde krem karamel", "sütlü tatlılar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kalıptan çıkınca üzerine akan karamel sosuyla pürüzsüz krem karamel.",
    body: `Krem karamel, karamelize edilmiş şekerin üzerine yumurtalı süt karışımının dökülüp benmari usulü pişirilmesiyle hazırlanan zarif bir tatlıdır. Kalıptan ters çevrildiğinde üzerine akan altın rengi karamel sosu, bu tatlının en etkileyici anıdır. Pürüzsüz ve delik olmayan bir doku için düşük ısıda, sabırla pişirmek gerekir.

## Malzemeler (6 kase)

- Karamel için: Yarım su bardağı toz şeker, 2 yemek kaşığı su
- 3 su bardağı süt
- 4 yumurta
- Yarım su bardağı toz şeker
- 1 paket vanilin

## Karamel sosu

1. Şekeri ve suyu kalın tabanlı küçük bir tencereye alın.
2. Orta ateşte, karıştırmadan şekerin erimesini bekleyin; gerekirse tencereyi hafifçe çevirin.
3. Şeker açık kehribar rengini aldığında hemen ocaktan alın.
4. Karameli hızlıca kaselerin tabanına paylaştırın.

Karamel çok çabuk koyulaşır ve yanabilir; yanmış karamel acı olur. Sıcak karamel ciddi yanıklara neden olabilir, dokunmayın ve dikkatle çalışın.

## Süt karışımı

Sütü ılık olana kadar ısıtın, kaynatmayın. Ayrı bir kapta yumurtaları şeker ve vanilinle köpürtmeden, yalnızca karışana kadar çırpın. Ilık sütü azar azar yumurtalı karışıma ekleyerek karıştırın. Karışımı ince bir süzgeçten geçirmek, kabarcıkları ve pütürleri alır ve pürüzsüz bir doku sağlar.

## Benmari usulü pişirme

Karamelli kaselere süt karışımını paylaştırın. Kaseleri derin bir fırın tepsisine yerleştirin ve tepsiye kaselerin yarısına gelecek kadar sıcak su dökün. Önceden ısıtılmış düşük-orta ısıdaki fırında, tatlının ortası hafifçe titreyecek ama kenarları pişmiş olacak kıvama gelene kadar pişirin. Yüksek ısı tatlının içinde delikler oluşmasına ve sertleşmesine neden olur.

## Soğutma

Kaseleri fırından ve su banyosundan çıkarıp oda sıcaklığına gelene kadar soğutun. Ardından buzdolabında en az birkaç saat, mümkünse bir gece bekletin. Soğuma süresi boyunca karamel sıvılaşarak sosa dönüşür.

## Kalıptan çıkarma ve servis

İnce bir bıçağı kasenin kenarında dolaştırarak tatlıyı ayırın. Kasenin üzerine servis tabağını kapatıp hızlıca ters çevirin. Krem karamel karamel sosuyla birlikte tabağa kayacaktır. Soğuk servis edin; yanında taze meyveler çok yakışır.

${NOT_TARIF}`,
    faq: [
      { q: "Krem karamel neden delikli olur?", a: "Fırın ısısı yüksek olduğunda ya da karışım fazla çırpıldığında delikler oluşur." },
      { q: "Karamel neden acı olur?", a: "Şeker fazla pişip koyulaştığında yanar ve acı tat verir." },
      { q: "Krem karamel kalıptan nasıl çıkar?", a: "Kenarlarını bıçakla ayırıp tabağa ters çevirerek çıkarın." },
    ],
    services: MUTFAK,
    related: ["muhallebi-tarifi", "supangle-tarifi", "evde-romantik-aksam-yemegi"],
  },
  {
    slug: "ev-yapimi-dondurma-tarifi",
    title: "Ev Yapımı Dondurma Tarifi: Makinesiz Sütlü Dondurma",
    metaTitle: "Ev Yapımı Dondurma Tarifi: Makinesiz Kremalı Dondurma",
    description: "Evde makinesiz dondurma nasıl yapılır? Süt ve kremayla temel dondurma, buz kristali oluşmaması için karıştırma aralıkları, meyveli ve çikolatalı çeşitler ve saklama.",
    audience: "cift",
    keywords: ["ev yapımı dondurma", "makinesiz dondurma", "evde dondurma tarifi", "meyveli dondurma", "kremalı dondurma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dondurma makinesi olmadan evde kremalı dondurma.",
    body: `Ev yapımı dondurma, yaz akşamlarının en keyifli tatlılarından biridir. Dondurma makinesi olmadan da kremalı ve yumuşak bir dondurma yapmak mümkündür. Bunun sırrı, donma sürecinde dondurmayı belirli aralıklarla karıştırarak buz kristallerinin oluşmasını önlemektir. Temel tarifi öğrendikten sonra meyve, çikolata ya da kuruyemişlerle sınırsız çeşit üretebilirsiniz.

## Malzemeler (6 kişilik)

- 2 su bardağı tam yağlı süt
- 1 kutu sıvı krema
- Yarım su bardağı toz şeker
- 2 yemek kaşığı nişasta
- 1 paket vanilin
- İsteğe göre: meyve püresi, kakao, damla çikolata ya da kuruyemiş

## Muhallebi tabanı

1. Sütün yarım su bardağını ayırın ve nişastayı bu soğuk sütte eritin.
2. Kalan sütü şekerle birlikte tencereye alıp ısıtın.
3. Nişastalı sütü ekleyip sürekli karıştırarak hafif koyulaşana kadar pişirin.
4. Ocaktan alıp vanilini ekleyin.
5. Üzerine streç film temas ettirerek tamamen soğumaya bırakın.

Nişasta, dondurmanın kristalleşmesini azaltır ve daha kremalı bir doku verir.

## Krema ekleme

Soğumuş muhallebiyi çırpın. Sıvı kremayı ayrı bir kapta yumuşak tepe oluşturana kadar çırpın ve muhallebiye spatulayla katlayarak ekleyin. Çırpılmış krema, dondurmaya hava ve hafiflik katar.

## Dondurma ve karıştırma

Karışımı kapaklı bir kaba alıp dondurucuya koyun. İlk birkaç saat boyunca, belirli aralıklarla dondurucudan çıkarıp çatal ya da mikserle güçlüce karıştırın. Bu işlem, oluşmaya başlayan buz kristallerini kırar ve dondurmanın pürüzsüz olmasını sağlar. Dondurma koyulaşıp karıştırılamaz hale gelince bir gece dondurucuda bekletin.

## Çeşitler

**Meyveli:** Muhallebi tabanına çilek, şeftali ya da muz püresi ekleyin.

**Çikolatalı:** Muhallebiyi pişirirken kakao ekleyin; son karıştırmada damla çikolata ilave edin.

**Kuruyemişli:** Son karıştırmada kavrulmuş fındık, ceviz ya da Antep fıstığı ekleyin.

Meyve ve diğer eklemeler son karıştırmalarda eklenmelidir; erken eklenirse dibe çöker.

## Servis ve saklama

Dondurmayı servis etmeden önce birkaç dakika oda sıcaklığında bekletmek kepçeyle almayı kolaylaştırır. Ev yapımı dondurma, kapaklı kapta dondurucuda birkaç hafta saklanabilir; ancak en lezzetli hali ilk günlerdedir. Waffle, brownie ya da künefe yanında servis edebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Ev yapımı dondurma neden buz tutar?", a: "Donma sırasında yeterince karıştırılmazsa buz kristalleri oluşur." },
      { q: "Dondurma makinesi şart mı?", a: "Hayır. Belirli aralıklarla karıştırarak makinesiz de yapılabilir." },
      { q: "Ev yapımı dondurma kaç gün saklanır?", a: "Dondurucuda birkaç hafta saklanabilir, ancak ilk günlerde daha lezzetlidir." },
    ],
    services: MUTFAK,
    related: ["meyveli-smoothie-tarifi", "waffle-tarifi", "yaz-dugunu-ikramlari"],
  },
  {
    slug: "cikolatali-puding-tarifi",
    title: "Çikolatalı Puding Tarifi: Evde Kakaolu Muhallebi",
    metaTitle: "Çikolatalı Puding Tarifi: Evde Kakaolu ve Bitter Çikolatalı",
    description: "Evde çikolatalı puding nasıl yapılır? Kakaolu ve bitter çikolatalı versiyonlar, topaklanmadan pişirme, kaymak tutmaması için streç film, kâsede servis ve süsleme önerileri.",
    audience: "cift",
    keywords: ["çikolatalı puding", "kakaolu muhallebi", "evde puding", "bitter çikolatalı puding", "kolay tatlılar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yirmi dakikada hazırlanan, yoğun kıvamlı ev yapımı çikolatalı puding.",
    body: `Çikolatalı puding, birkaç basit malzemeyle kısa sürede hazırlanan ve neredeyse herkesin sevdiği bir tatlıdır. Hazır paketlerin yerine evde hazırlanan puding, malzemesini sizin seçtiğiniz, daha yoğun ve doğal bir lezzet sunar. Kakaoyla yapılan klasik versiyonun yanı sıra bitter çikolata eklenerek daha yoğun bir puding elde edebilirsiniz.

## Malzemeler (4-6 kase)

- 3 su bardağı süt
- Yarım su bardağı toz şeker
- 3 yemek kaşığı kakao
- 3 yemek kaşığı nişasta
- 1 yemek kaşığı un
- 1 yemek kaşığı tereyağı
- 1 paket vanilin
- İsteğe göre birkaç parça bitter çikolata

## Topaksız karışım

Tencereye şeker, kakao, nişasta ve unu alıp kuru olarak karıştırın. Sütü azar azar ekleyerek çırpma teliyle topaksız hale gelene kadar karıştırın. Kuru malzemeleri önce kendi aralarında karıştırmak, kakao ve nişastanın topaklanmasını önler.

## Pişirme

1. Tencereyi orta ateşe alın ve sürekli karıştırın.
2. Karışım koyulaşmaya başlayınca ateşi kısın.
3. Puding göz göz kabarcıklar çıkarana ve kaşığın arkasını kaplayana kadar karıştırmaya devam edin.
4. Ocaktan alın; tereyağını, vanilini ve isterseniz doğranmış bitter çikolatayı ekleyip eriyene kadar karıştırın.

Dibi tutmaması için karıştırmayı bırakmayın.

## Pürüzsüz doku

Pişen pudingi birkaç dakika çırpma teliyle ya da mikserle çırpmak dokusunu daha pürüzsüz ve parlak yapar. Ardından kâselere paylaştırın.

## Kaymak tutmaması için

Puding soğurken yüzeyinde ince bir kaymak tabakası oluşur. Bunu önlemek için kâselerin üzerine streç filmi pudingin yüzeyine temas edecek şekilde kapatın. Oda sıcaklığında biraz soğuduktan sonra buzdolabında en az birkaç saat bekletin.

## Servis ve süsleme

Pudingi soğuk olarak, üzerine rendelenmiş çikolata, hindistan cevizi, fındık kırığı ya da taze meyvelerle servis edin. Bisküvili kat kat bir tatlı için pudingi bisküvi katmanlarıyla birlikte cam bir kaba dizebilirsiniz. Misafirler için küçük kâselerde ya da şeffaf bardaklarda sunmak şık bir görüntü sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Puding neden topaklanır?", a: "Kuru malzemeler sütle iyice karıştırılmadan ısıtılırsa topaklanabilir." },
      { q: "Puding neden sulu kalır?", a: "Yeterince pişirilmediyse koyulaşmaz. Göz göz kabarcık çıkana kadar pişirin." },
      { q: "Puding üzerinde kaymak nasıl önlenir?", a: "Streç filmi yüzeye temas ettirerek kapatın." },
    ],
    services: MUTFAK,
    related: ["supangle-tarifi", "muhallebi-tarifi", "brownie-tarifi"],
  },
  {
    slug: "limonlu-kek-tarifi",
    title: "Limonlu Kek Tarifi: Mis Kokulu Limon Soslu",
    metaTitle: "Limonlu Kek Tarifi: Yumuşacık ve Limon Soslu Ev Keki",
    description: "Limonlu kek nasıl yapılır? Limon kabuğu rendesi ve suyuyla aroma, yumurtayı çırpma süresi, kalıp seçimi, pişme kontrolü ve kekin üzerine limon şurubu ya da glaze.",
    audience: "cift",
    keywords: ["limonlu kek tarifi", "limon soslu kek", "yumuşak kek", "çay saati keki", "ev keki"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çay saatlerinin ferah lezzeti: limon soslu yumuşacık kek.",
    body: `Limonlu kek, ferah aroması ve yumuşak dokusuyla çay saatlerinin en sevilen keklerindendir. Limon kabuğu rendesi kekin içine yoğun bir koku katarken, pişirdikten sonra üzerine dökülen limon şurubu ya da glaze keki nemli ve parlak hale getirir. Misafir gelmeden kısa sürede hazırlanabilen pratik bir tariftir.

## Malzemeler (1 baton ya da orta boy kalıp)

- 3 yumurta
- 1 su bardağı toz şeker
- Yarım su bardağı sıvı yağ
- Yarım su bardağı süt
- 1 limonun kabuğu rendesi ve suyu
- 2 su bardağı un
- 1 paket kabartma tozu
- 1 paket vanilin
- Sos için: Yarım su bardağı pudra şekeri ve 2-3 yemek kaşığı limon suyu

## Limonu hazırlama

Limonu iyice yıkayıp kurulayın. Kabuğunun yalnızca sarı kısmını ince rendeyle rendeleyin; beyaz kısım acı tat verir. Ardından limonun suyunu sıkın. Kabuk rendesini şekerle birlikte parmaklarınızla ovmak, limon yağlarının şekere geçmesini ve aromanın güçlenmesini sağlar.

## Kek hamuru

1. Yumurtaları limonlu şekerle birlikte, rengi açılıp hacmi artana kadar birkaç dakika çırpın.
2. Sıvı yağ, süt ve limon suyunu ekleyip karıştırın.
3. Un, kabartma tozu ve vanilini eleyerek ekleyin.
4. Spatulayla, yalnızca un kaybolana kadar karıştırın.

Yumurtanın iyi çırpılması kekin kabarık olmasını sağlar; unu ekledikten sonra fazla karıştırmak ise keki sertleştirir.

## Pişirme

Kalıbı yağlayıp unlayın ya da yağlı kâğıt serin. Hamuru dökün ve önceden ısıtılmış orta ısıdaki fırında pişirin. Fırının kapağını ilk yarım saat açmamak, kekin sönmesini önler. Ortasına batırdığınız kürdan temiz çıkıyorsa kek pişmiştir.

## Limon sosu

Pudra şekerini limon suyuyla, akışkan ama yoğun bir kıvam elde edene kadar karıştırın. Kek ılıyınca sosu üzerine gezdirin. Daha nemli bir kek isterseniz, kek sıcakken üzerine kürdanla delikler açıp biraz şekerli limon şurubu gezdirebilirsiniz.

## Servis ve saklama

Kek tamamen soğuduktan sonra dilimleyin. Üzerine limon kabuğu rendesi serpmek hem görsel hem aroma katar. Kapalı bir kapta oda sıcaklığında birkaç gün saklanabilir. Çay ve kahvenin yanında, misafir ikramlarında ya da nişan ve kına gecesi ikramlarında hafif bir seçenek olarak sunulabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Kek neden söner?", a: "Fırın kapağı erken açılırsa ya da hamur fazla karıştırılırsa kek sönebilir." },
      { q: "Limon kabuğu acı yapar mı?", a: "Beyaz kısmı acı tat verir. Yalnızca sarı kabuğu rendeleyin." },
      { q: "Limonlu kek nemli nasıl olur?", a: "Pişirdikten sonra üzerine limon şurubu gezdirmek keki nemli yapar." },
    ],
    services: MUTFAK,
    related: ["havuclu-kek-tarifi", "islak-kek-tarifi", "misafir-keki-tarifi"],
  },
  {
    slug: "cikolatali-sufle-tarifi",
    title: "Çikolatalı Sufle Tarifi: İçi Akışkan Sıcak Tatlı",
    metaTitle: "Çikolatalı Sufle Tarifi: İçi Akan Sıcak Çikolatalı Sufle",
    description: "Evde çikolatalı sufle nasıl yapılır? Bitter çikolata ve tereyağını eritme, yumurta ile karışım, kalıp hazırlığı, içi akışkan kalması için pişirme süresi ve servis.",
    audience: "cift",
    keywords: ["çikolatalı sufle tarifi", "içi akan sufle", "sıcak çikolatalı tatlı", "evde sufle", "romantik tatlı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kaşığı daldırdığınızda içinden sıcak çikolata akan romantik bir tatlı.",
    body: `Çikolatalı sufle, dışı kek gibi pişmiş, içi ise akışkan sıcak çikolata olan etkileyici bir tatlıdır. Romantik akşam yemeklerinin ve özel kutlamaların gözdesidir. Az malzemeyle hazırlanır, ancak pişirme süresi çok önemlidir: birkaç dakika fazla pişen sufle akışkanlığını kaybeder. İlk denemede fırınınızın sıcaklığını tanımak için bir sufle ile test yapmak iyi bir fikirdir.

## Malzemeler (4 kalıp)

- 1 su bardağı doğranmış bitter çikolata
- Yarım paket tereyağı
- 2 yumurta
- 2 yumurta sarısı
- Yarım su bardağı pudra şekeri
- 3 yemek kaşığı un
- Kalıplar için tereyağı ve kakao
- Servis için pudra şekeri ve dondurma

## Kalıpları hazırlama

Sufle kalıplarının içini tereyağıyla iyice yağlayın ve kakao serperek kaplayın; fazlasını silkeleyin. Bu işlem suflenin kalıptan kolayca çıkmasını sağlar. Kalıpları kullanana kadar buzdolabında bekletmek tereyağının sabitlenmesine yardımcı olur.

## Çikolatayı eritme

Bitter çikolata ve tereyağını benmari usulü, kaynayan bir tencerenin üzerine yerleştirilmiş bir kapta eritin. Kabın tabanı suya değmemeli ve içine su kaçmamalıdır; çikolataya giren su topaklanmaya neden olur. Eriyen karışımı ocaktan alıp biraz ılımaya bırakın.

## Karışımı hazırlama

1. Yumurtaları, yumurta sarılarını ve pudra şekerini rengi açılana kadar çırpın.
2. Ilınmış çikolatalı karışımı ekleyip spatulayla karıştırın.
3. Unu eleyerek ekleyin ve yalnızca birleşene kadar karıştırın.
4. Karışımı kalıplara dörtte üçünü dolduracak şekilde paylaştırın.

## Pişirme

Önceden iyice ısıtılmış yüksek ısıdaki fırında kısa süre pişirin. Suflenin kenarları pişip sertleşmeli, ortası ise hafif titrek ve yumuşak kalmalıdır. Pişirme süresi fırına ve kalıp boyutuna göre değiştiği için ilk denemede bir kalıpla test yapın. Karışımı önceden hazırlayıp buzdolabında bekletebilirsiniz; soğuk karışım biraz daha uzun pişer.

## Servis

Fırından çıkan sufleleri bir dakika bekletin, ardından kenarlarını bıçakla ayırıp tabağa ters çevirin. Üzerine pudra şekeri serpin ve yanına bir top vanilyalı dondurma ile taze meyve koyun. Sıcak sufle ile soğuk dondurmanın buluşması bu tatlının en sevilen anıdır. Hemen servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "Sufle neden akışkan olmaz?", a: "Fazla pişirildiğinde içi tamamen pişer ve akışkanlığını kaybeder." },
      { q: "Sufle önceden hazırlanır mı?", a: "Karışım buzdolabında birkaç saat bekletilebilir, servis öncesi pişirilir." },
      { q: "Sufle kalıptan neden çıkmaz?", a: "Kalıp yeterince yağlanıp kakaolanmadıysa yapışabilir." },
    ],
    services: MUTFAK,
    related: ["brownie-tarifi", "evde-romantik-aksam-yemegi", "ev-yapimi-dondurma-tarifi"],
  },
  {
    slug: "meyveli-tart-tarifi",
    title: "Meyveli Tart Tarifi: Kremalı ve Taze Meyveli",
    metaTitle: "Meyveli Tart Tarifi: Evde Tart Hamuru, Krema ve Meyve",
    description: "Meyveli tart nasıl yapılır? Kıyır kıyır tart hamuru, kör pişirme, pastacı kreması, meyve dizimi, parlatma jölesi ve tartın yumuşamaması için servis ipuçları.",
    audience: "cift",
    keywords: ["meyveli tart tarifi", "tart hamuru", "pastacı kreması", "kremalı tart", "taze meyveli tart"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Vitrinlerden çıkmış gibi: kremalı ve taze meyveli ev tartı.",
    body: `Meyveli tart, kıyır kıyır bir hamur tabanı, pürüzsüz pastacı kreması ve renkli taze meyvelerden oluşan şık bir tatlıdır. Misafir sofralarında, doğum günlerinde ya da nişan ve kına gecesi ikramlarında göz alıcı bir görünüm sağlar. Hamur ve krema önceden hazırlanabildiği için servis günü yalnızca birleştirme yapmak yeterlidir.

## Malzemeler (1 büyük ya da 6 küçük tart)

- Hamur için: Yarım paket soğuk tereyağı, yarım su bardağı pudra şekeri, 1 yumurta, 2 su bardağı un, 1 tutam tuz
- Krema için: 2 su bardağı süt, 2 yumurta sarısı, yarım su bardağı toz şeker, 2 yemek kaşığı nişasta, 1 yemek kaşığı un, 1 yemek kaşığı tereyağı, 1 paket vanilin
- Üzeri için: çilek, kivi, muz, yaban mersini ya da mevsim meyveleri
- Parlatmak için: biraz kayısı reçeli ya da tatlı jölesi

## Tart hamuru

1. Soğuk tereyağını küp doğrayıp un, pudra şekeri ve tuzla parmak uçlarınızla ufalayın.
2. Yumurtayı ekleyip hamuru hızlıca toparlayın; fazla yoğurmayın.
3. Hamuru streç filme sarıp buzdolabında en az yarım saat dinlendirin.

Soğuk tereyağı ve az yoğurma, hamurun kıyır kıyır olmasının sırrıdır. Fazla yoğurulan hamur sertleşir ve fırında çeker.

## Kör pişirme

Dinlenen hamuru unlanmış tezgâhta açıp tart kalıbına yerleştirin ve kenarlarını bastırın. Tabanı çatalla delin ve hamurun üzerine yağlı kâğıt serip içine kuru fasulye ya da nohut doldurun. Bu kör pişirme yöntemi, hamurun kabarmasını önler. Orta ısıdaki fırında kenarlar renk alana kadar pişirin, ardından ağırlıkları alıp tabanı da kızarana kadar birkaç dakika daha pişirin. Tamamen soğumaya bırakın.

## Pastacı kreması

Tencerede süt, şeker, yumurta sarıları, nişasta ve unu topaksız olacak şekilde çırpın. Orta ateşte sürekli karıştırarak koyulaşana kadar pişirin. Ocaktan alıp tereyağı ve vanilini ekleyin. Üzerine streç filmi temas ettirerek soğutun; tamamen soğuduktan sonra mikserle kısa süre çırparak pürüzsüzleştirin.

## Birleştirme

Soğumuş tart tabanına kremayı yayın. Meyveleri yıkayıp iyice kurulayın ve dilimleyin. Kremanın üzerine renklerini dengeleyerek, daireler ya da sıralar halinde dizin. Muz ve elma gibi kararan meyvelere biraz limon suyu sürmek rengini korur.

## Parlatma ve servis

Kayısı reçelini biraz suyla ısıtıp süzün ve fırça ile meyvelerin üzerine ince bir tabaka sürün. Bu işlem meyvelere parlaklık verir ve kurumalarını önler. Tartı servis etmeden önce buzdolabında bir iki saat bekletin. Kremalı tart uzun süre beklediğinde taban yumuşayabilir; servis günü birleştirmek en iyisidir.

${NOT_TARIF}`,
    faq: [
      { q: "Tart hamuru neden kabarır?", a: "Kör pişirme yapılmadığında taban kabarır. Ağırlık kullanarak pişirin." },
      { q: "Tart tabanı neden yumuşar?", a: "Krema ile uzun süre bekletildiğinde yumuşar. Servis günü birleştirin." },
      { q: "Tart hamuru önceden hazırlanır mı?", a: "Evet. Hamur buzdolabında birkaç gün, dondurucuda daha uzun süre saklanabilir." },
    ],
    services: MUTFAK,
    related: ["elmali-turta-tarifi", "kayisi-receli-tarifi", "nisan-yemegi-menusu"],
  },
];
