import type { Guide } from "./types";

/** 146. dalga: düğün ve yeni evli mutfağı tarifleri — keşkek, düğün çorbası, düğün pilavı, etli nohut, tuzlu kurabiye, Türk kahvesi, irmik helvası, şekerpare. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Catering", href: "/kategori/catering" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];

export const EK_YUZKIRKALTI: Guide[] = [
  {
    slug: "keskek-tarifi",
    title: "Keşkek Tarifi: Düğün Keşkeği Nasıl Yapılır?",
    metaTitle: "Düğün Keşkeği Tarifi: Evde Keşkek Nasıl Yapılır?",
    description: "Düğün keşkeği nasıl yapılır? Aşurelik buğday ve etle hazırlanan geleneksel keşkek tarifi: malzemeler, adım adım yapılışı, dövme tekniği ve servis önerileri.",
    audience: "cift",
    keywords: ["keşkek tarifi", "düğün keşkeği", "keşkek nasıl yapılır", "etli keşkek", "düdüklü tencerede keşkek"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Anadolu düğünlerinin vazgeçilmezi keşkeği evde hazırlamak için adım adım tarif.",
    body: `Keşkek, Anadolu'nun birçok bölgesinde düğünlerin, bayramların ve kalabalık sofraların vazgeçilmez yemeğidir. Buğday ve etin uzun süre pişirilip dövülmesiyle elde edilen bu lezzet, düğün sabahı kazanlarda hazırlanır ve misafirlere ikram edilir. Aşağıdaki tarif, evde daha küçük ölçüde keşkek yapmak isteyenler içindir.

## Malzemeler (6–8 kişilik)

- 2 su bardağı aşurelik buğday (yarma)
- Kemikli kuzu ya da dana eti (orta boy bir tencereyi dolduracak kadar)
- 1 adet kuru soğan
- 2 yemek kaşığı tereyağı
- Tuz ve karabiber
- Üzeri için tereyağı ve pul biber
- Bol su

## Hazırlık

Buğdayı bir gece önceden bol suda ıslatın. Bu, pişme süresini kısaltır ve buğdayın daha iyi açılmasını sağlar. Eti büyük parçalar halinde bırakın; kemikli et keşkeğe daha zengin bir lezzet verir.

## Yapılışı

1. Eti tencereye alın, üzerini geçecek kadar su ekleyin ve köpüğünü alarak haşlamaya başlayın.
2. Kuru soğanı bütün olarak tencereye ekleyin.
3. Et yumuşamaya başladığında süzdüğünüz buğdayı ekleyin. Gerekirse sıcak su ilave edin.
4. Kısık ateşte, ara ara karıştırarak buğday ve et tamamen yumuşayana kadar pişirin. Bu süre uzundur; sabırlı olmak keşkeğin sırrıdır.
5. Et kemiklerden ayrıldığında kemikleri ve soğanı çıkarın.
6. Tuz ve karabiberi ekleyin.
7. Tahta bir kaşıkla ya da keşkek tokmağıyla buğday ve eti dövün. Eriyip birbirine karışan, uzayan bir kıvam elde edene kadar devam edin.

## Düdüklü tencerede keşkek

Düdüklü tencere pişirme süresini belirgin şekilde kısaltır. Et ve buğdayı birlikte düdüklü tencerede pişirdikten sonra açık tencerede dövme işlemini yapabilirsiniz. Düdüklü tencerenin su seviyesi ve güvenlik kurallarına mutlaka uyun.

## Servis

Keşkeği servis tabağına alın. Tereyağını tavada eritip pul biberi ekleyin, kızdırılmış yağı keşkeğin üzerine gezdirin. Sıcak servis edin.

## Düğün sofrasında keşkek

Kalabalık düğünlerde keşkek genellikle kazanlarda, düğünden bir gün önce ya da sabah erkenden hazırlanır ve dövme işi ekip halinde yapılır. Bu gelenek, düğün hazırlığının eğlenceli bir parçası olarak birçok yörede hâlâ yaşatılıyor. Düğün yemeklerinin yöresel farklılıkları için ayrı rehberimize göz atabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Keşkek hangi buğdayla yapılır?", a: "Geleneksel olarak aşurelik buğday ya da yarma kullanılır. Bir gece önceden ıslatmak pişme süresini kısaltır." },
      { q: "Keşkek tavukla yapılır mı?", a: "Evet, bazı yörelerde tavukla da yapılır. Kemikli tavuk kullanmak lezzeti artırır." },
      { q: "Keşkek neden dövülür?", a: "Dövme işlemi buğday ve etin birbirine karışarak keşkeğe özgü uzayan ve pürüzsüz kıvamı almasını sağlar." },
    ],
    services: MUTFAK,
    related: ["yoresel-dugun-yemekleri", "dugun-corbasi-tarifi", "dugun-pilavi-tarifi", "koy-dugunu"],
  },
  {
    slug: "dugun-corbasi-tarifi",
    title: "Düğün Çorbası Tarifi: Terbiyeli Etli Çorba Nasıl Yapılır?",
    metaTitle: "Düğün Çorbası Tarifi: Terbiyeli Etli Düğün Çorbası",
    description: "Geleneksel düğün çorbası nasıl yapılır? Etli, terbiyeli ve tereyağlı düğün çorbası tarifi: malzemeler, adım adım yapılışı, terbiye ve kesilmemesi için ipuçları.",
    audience: "cift",
    keywords: ["düğün çorbası tarifi", "terbiyeli düğün çorbası", "etli düğün çorbası", "düğün çorbası nasıl yapılır", "geleneksel çorba tarifi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sofralarının klasik başlangıcı terbiyeli etli çorbayı evde yapmak için tarif.",
    body: `Düğün çorbası, adını düğün sofralarında başlangıç olarak sunulmasından alan, etli ve terbiyeli geleneksel bir çorbadır. Yumuşak dokusu, limonlu terbiyesi ve üzerine gezdirilen kırmızı biberli tereyağıyla hem kalabalık sofralarda hem de ev yemeklerinde sevilir.

## Malzemeler (6 kişilik)

- Kemikli kuzu ya da dana eti (küçük bir tencere dolusu)
- 2 yemek kaşığı un
- 1 adet yumurta sarısı
- 1 su bardağı yoğurt (isteğe bağlı)
- Yarım limonun suyu
- 6 su bardağı et suyu ya da su
- Tuz ve karabiber

Üzeri için:
- 2 yemek kaşığı tereyağı
- 1 tatlı kaşığı pul biber

## Yapılışı

1. Eti bol suda, köpüğünü alarak yumuşayana kadar haşlayın.
2. Haşlanan eti çıkarıp kemiklerinden ayırın ve ince didikleyin. Et suyunu süzün.
3. Tencereye didiklenmiş eti ve et suyunu alın, kaynamaya bırakın.
4. Ayrı bir kâsede unu, yumurta sarısını, yoğurdu ve limon suyunu çırpın. Bu karışım terbiyedir.
5. Kaynayan et suyundan birkaç kepçe alıp terbiyeye yavaş yavaş ekleyerek karıştırın. Bu işlem terbiyenin ısısını dengeler.
6. Ilınan terbiyeyi sürekli karıştırarak tencereye ekleyin.
7. Kısık ateşte, karıştırarak birkaç dakika daha pişirin. Tuz ve karabiberini ayarlayın.

## Terbiyenin kesilmemesi için

Terbiyeyi doğrudan kaynar çorbaya eklemek yumurtanın pişip topaklanmasına yol açar. Terbiyeyi önce sıcak et suyuyla ılıtmak ve tencereye eklerken sürekli karıştırmak en önemli adımdır. Terbiye eklendikten sonra çorbayı fokur fokur kaynatmamaya özen gösterin.

## Servis

Tereyağını küçük bir tavada eritin, pul biberi ekleyip hafifçe kızdırın. Çorbayı kâselere alıp üzerine biberli tereyağını gezdirin. Yanında limon dilimleri ve taze ekmek ile servis edin.

## Varyasyonlar

Bazı yörelerde düğün çorbası tavuk etiyle yapılır, bazılarında ise çorbaya pirinç ya da şehriye eklenir. Yoğurt kullanmadan yalnızca yumurta ve limonla hazırlanan terbiyeli versiyonlar da yaygındır.

## Kalabalık sofralar için

Kına, nişan ya da kız isteme gibi aile toplantılarında düğün çorbasını önceden hazırlayıp servis öncesi ısıtabilirsiniz. Isıtırken kısık ateş kullanmak terbiyenin kesilmesini önler.

${NOT_TARIF}`,
    faq: [
      { q: "Düğün çorbası neden kesilir?", a: "Terbiye doğrudan kaynar çorbaya eklendiğinde yumurta pişip topaklanır. Terbiyeyi önce sıcak et suyuyla ılıtmak kesilmeyi önler." },
      { q: "Düğün çorbası tavukla yapılır mı?", a: "Evet, bazı yörelerde tavuk etiyle hazırlanır. Tarifteki adımlar aynıdır." },
      { q: "Düğün çorbası önceden hazırlanabilir mi?", a: "Hazırlanabilir. Servis öncesi kısık ateşte ve karıştırarak ısıtmak terbiyenin kesilmesini önler." },
    ],
    services: MUTFAK,
    related: ["yoresel-dugun-yemekleri", "keskek-tarifi", "kis-dugunu-ikramlari", "yeni-evliler-icin-mutfaga-baslangic"],
  },
  {
    slug: "dugun-pilavi-tarifi",
    title: "Düğün Pilavı Tarifi: Etli ve Nohutlu Tane Tane Pilav",
    metaTitle: "Düğün Pilavı Tarifi: Etli Nohutlu Pilav Nasıl Yapılır?",
    description: "Düğün pilavı nasıl yapılır? Etli ve nohutlu, tane tane geleneksel düğün pilavı tarifi: malzemeler, pirinç hazırlığı, adım adım yapılışı, demleme ipuçları.",
    audience: "cift",
    keywords: ["düğün pilavı tarifi", "etli nohutlu pilav", "düğün pilavı nasıl yapılır", "tane tane pilav", "kalabalık için pilav"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sofralarının klasiği etli ve nohutlu pilavı evde yapmak için adım adım tarif.",
    body: `Düğün pilavı, etli ve nohutlu yapısıyla Türkiye'nin birçok yöresinde düğün ve hayır yemeklerinin baş tacıdır. Tane tane, parlak ve kokulu bir pilav elde etmenin sırrı, pirincin doğru hazırlanması ve sabırla demlenmesidir.

## Malzemeler (6–8 kişilik)

- 3 su bardağı baldo ya da osmancık pirinç
- Kuşbaşı kuzu ya da dana eti (orta boy bir kâse dolusu)
- 1 su bardağı haşlanmış nohut
- 3 yemek kaşığı tereyağı
- 2 yemek kaşığı sıvı yağ
- 1 adet kuru soğan (isteğe bağlı)
- 4,5 su bardağı sıcak et suyu
- Tuz ve karabiber

## Pirinç hazırlığı

Pirinci ılık tuzlu suda bir süre bekletin. Ardından suyu berrak akana kadar yıkayıp iyice süzdürün. Bu işlem fazla nişastayı alır ve pilavın tane tane olmasını sağlar.

## Yapılışı

1. Eti tencereye alın ve suyunu salıp çekene kadar pişirin. Ardından üzerini geçecek kadar sıcak su ekleyip yumuşayana kadar haşlayın. Et suyunu ayırın.
2. Ayrı bir tencerede tereyağı ve sıvı yağı eritin. İsterseniz ince doğranmış soğanı kavurun.
3. Süzdüğünüz pirinci ekleyip pirinçler şeffaflaşana kadar kavurun.
4. Haşlanmış eti ve nohudu ekleyip karıştırın.
5. Sıcak et suyunu, tuzu ve karabiberi ilave edin.
6. Önce yüksek ateşte kaynatın, ardından kısık ateşe alıp suyunu çekene kadar kapağı kapalı pişirin.
7. Ocaktan alın, kapağın altına bir kâğıt havlu ya da temiz bir bez koyarak pilavı demlenmeye bırakın.

## Demleme

Demleme, pilavın tanelerinin birbirinden ayrılması ve yumuşak kalması için önemlidir. Demleme süresince kapağı açmayın. Servis etmeden önce pilavı alttan üste doğru hafifçe karıştırın.

## Kalabalık sofralar için ipuçları

Kalabalık için pilav yaparken geniş tabanlı bir tencere kullanmak pirincin eşit pişmesini sağlar. Pirinç ve su oranını aynı ölçüyle korumak tutarlı sonuç verir. Pilavı önceden hazırlayacaksanız servis öncesi kısık ateşte ya da fırında ısıtın.

## Servis

Düğün pilavı genellikle et yemekleri, kuru fasulye ya da etli nohut ile birlikte servis edilir. Yanında cacık ve turşu iyi gider.

${NOT_TARIF}`,
    faq: [
      { q: "Düğün pilavı için hangi pirinç kullanılır?", a: "Baldo ya da osmancık pirinç tercih edilir. Pirinci ıslatıp yıkamak tane tane olmasını sağlar." },
      { q: "Pilav neden lapa olur?", a: "Fazla su, yıkanmamış pirinç ya da demleme sırasında kapağın açılması pilavın lapa olmasına yol açabilir." },
      { q: "Düğün pilavı önceden yapılabilir mi?", a: "Yapılabilir. Servis öncesi kısık ateşte ya da fırında ısıtarak sunabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["yoresel-dugun-yemekleri", "etli-nohut-tarifi", "keskek-tarifi", "dugun-yemegi-menusu"],
  },
  {
    slug: "etli-nohut-tarifi",
    title: "Etli Nohut Tarifi: Düğün ve Hayır Yemeği Usulü",
    metaTitle: "Etli Nohut Tarifi: Düğün Usulü Nohut Yemeği",
    description: "Düğün usulü etli nohut nasıl yapılır? Kuşbaşı etle hazırlanan, salçalı ve tereyağlı geleneksel nohut yemeği tarifi: nohut ıslatma, yapılışı ve servis.",
    audience: "cift",
    keywords: ["etli nohut tarifi", "düğün nohutu", "etli nohut nasıl yapılır", "nohut yemeği", "düdüklü tencerede nohut"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Pilavın en iyi eşlikçisi düğün usulü etli nohutu evde yapmak için tarif.",
    body: `Etli nohut, düğün pilavının yanında sunulan klasik bir yemektir. Birçok yörede düğün ve hayır yemeklerinin ana çeşitlerinden biridir. Yeni evliler için de hem doyurucu hem de kolay bir akşam yemeği seçeneğidir.

## Malzemeler (4–6 kişilik)

- 2 su bardağı kuru nohut
- Kuşbaşı kuzu ya da dana eti (orta boy bir kâse dolusu)
- 1 adet kuru soğan
- 1 yemek kaşığı domates salçası
- 1 tatlı kaşığı biber salçası (isteğe bağlı)
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı sıvı yağ
- Tuz, karabiber, pul biber
- Sıcak su

## Nohut hazırlığı

Nohutları bir gece önceden bol suda ıslatın. Sabah suyunu süzüp nohutları yıkayın. Nohudu ayrıca haşlamak ya da etle birlikte pişirmek mümkündür; ayrı haşlamak pişme süresini dengeler.

## Yapılışı

1. Tencerede tereyağı ve sıvı yağı ısıtın. Kuşbaşı eti ekleyip suyunu salıp çekene kadar kavurun.
2. İnce doğranmış soğanı ekleyip pembeleşene kadar kavurun.
3. Salçaları ekleyip kokusu çıkana kadar karıştırın.
4. Süzdüğünüz nohutu ekleyip birkaç dakika kavurun.
5. Üzerini geçecek kadar sıcak su ekleyin.
6. Kaynadıktan sonra kısık ateşte nohut ve et yumuşayana kadar pişirin. Gerekirse sıcak su ilave edin.
7. Tuz ve baharatları pişmenin sonuna doğru ekleyin.

## Düdüklü tencerede etli nohut

Düdüklü tencere hem et hem nohut için pişme süresini kısaltır. Kavurma işlemini düdüklü tencerede yapıp suyu ekledikten sonra kapağı kapatarak pişirebilirsiniz. Su miktarını tencerenin kılavuzundaki kurallara göre ayarlayın.

## Kıvam

Etli nohudun suyu çok az ya da çok fazla olmamalıdır. Pilavla birlikte servis edileceği için hafif sulu bir kıvam idealdir. Pişirme sonunda birkaç dakika kapağı açık bırakarak suyu istediğiniz kıvama getirebilirsiniz.

## Servis

Düğün pilavı, cacık ve turşu ile servis edin. Ertesi gün daha da lezzetli olan yemeklerden biridir; buzdolabında kapalı kapta saklayıp ısıtarak tüketebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Nohut ıslatılmadan pişer mi?", a: "Pişer, ancak süre çok uzar ve nohut eşit pişmeyebilir. Bir gece önceden ıslatmak önerilir." },
      { q: "Etli nohut düdüklü tencerede yapılır mı?", a: "Evet, pişirme süresini kısaltır. Su miktarını tencerenin kılavuzuna göre ayarlayın." },
      { q: "Etli nohuda tuz ne zaman eklenir?", a: "Pişmenin sonuna doğru eklemek nohudun daha iyi yumuşamasına yardımcı olur." },
    ],
    services: MUTFAK,
    related: ["dugun-pilavi-tarifi", "yoresel-dugun-yemekleri", "duduklu-tencere-secimi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "tuzlu-kurabiye-tarifi",
    title: "Tuzlu Kurabiye Tarifi: Kız İsteme ve Misafir İkramı İçin",
    metaTitle: "Tuzlu Kurabiye Tarifi: Ağızda Dağılan Misafir Kurabiyesi",
    description: "Kız isteme, nişan ve misafir ikramı için ağızda dağılan tuzlu kurabiye nasıl yapılır? Malzemeler, adım adım yapılışı, şekil verme, saklama ve sunum önerileri.",
    audience: "cift",
    keywords: ["tuzlu kurabiye tarifi", "kız isteme kurabiyesi", "ağızda dağılan tuzlu kurabiye", "misafir kurabiyesi", "çörek otlu kurabiye"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kız isteme ve misafir sofraları için ağızda dağılan tuzlu kurabiye tarifi.",
    body: `Tuzlu kurabiye, kız isteme, nişan ve misafir sofralarında çayın yanına en çok yakışan ikramlardan biridir. Ağızda dağılan dokusu ve kolay yapılışıyla yeni evlilerin ilk misafirlerinde de güvenle hazırlayabileceği bir tariftir.

## Malzemeler (yaklaşık bir tepsi)

- Yarım paket oda sıcaklığında tereyağı
- Yarım su bardağı sıvı yağ
- Yarım su bardağı yoğurt
- 1 adet yumurta (beyazı hamura, sarısı üzerine)
- 1 tatlı kaşığı tuz
- 1 paket kabartma tozu
- Aldığı kadar un (yaklaşık 3 su bardağı)

Üzeri için:
- Yumurta sarısı
- Çörek otu ve susam

## Yapılışı

1. Geniş bir kapta oda sıcaklığındaki tereyağı, sıvı yağ, yoğurt, yumurta beyazı ve tuzu karıştırın.
2. Kabartma tozunu ve unu azar azar ekleyerek yoğurun.
3. Hamur ele yapışmayan, yumuşak ve kulak memesi kıvamında olmalıdır. Fazla un eklemek kurabiyenin sertleşmesine yol açar.
4. Hamurdan ceviz büyüklüğünde parçalar alıp istediğiniz şekli verin. Yuvarlak, oval ya da kalıpla kesilmiş şekiller kullanılabilir.
5. Yağlı kâğıt serili fırın tepsisine aralıklı dizin.
6. Üzerlerine yumurta sarısı sürüp çörek otu ve susam serpin.
7. Önceden ısıtılmış orta ısılı fırında altları ve üzerleri hafif kızarana kadar pişirin.

## Ağızda dağılması için ipuçları

Tereyağının oda sıcaklığında olması, hamurun fazla yoğrulmaması ve unun kontrollü eklenmesi ağızda dağılan doku için en önemli noktalardır. Hamuru dinlendirmek de şekil vermeyi kolaylaştırır.

## Şekil ve sunum

Kız isteme ve nişan sofralarında kurabiyelere küçük ve zarif şekiller vermek, gümüş ya da porselen tabaklarda sunmak şık bir görünüm sağlar. Kalp, çiçek ve yuvarlak kalıplar sık tercih edilir.

## Saklama

Tamamen soğuyan kurabiyeleri kapaklı bir kapta oda sıcaklığında birkaç gün saklayabilirsiniz. Kız isteme ya da nişandan bir iki gün önce hazırlamak, hazırlık telaşını azaltır.

## Varyasyonlar

Hamurun içine rendelenmiş kaşar peyniri, kuru nane ya da kırmızı toz biber ekleyerek farklı lezzetler elde edebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Tuzlu kurabiye neden sert olur?", a: "Fazla un eklemek ve hamuru çok yoğurmak kurabiyenin sertleşmesine yol açar. Hamur yumuşak kalmalıdır." },
      { q: "Tuzlu kurabiye kaç gün saklanır?", a: "Kapaklı bir kapta oda sıcaklığında birkaç gün tazeliğini korur." },
      { q: "Kız isteme için kaç çeşit kurabiye yapılmalı?", a: "Bir tuzlu bir tatlı kurabiye çoğu kız isteme için yeterlidir. Kalabalığa göre miktarı artırabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["kiz-istemede-ikram", "yeni-evde-ilk-misafir-agirlama", "turk-kahvesi-nasil-pisirilir", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "turk-kahvesi-nasil-pisirilir",
    title: "Türk Kahvesi Nasıl Pişirilir? Köpüklü Kahvenin Sırları",
    metaTitle: "Köpüklü Türk Kahvesi Nasıl Pişirilir? Adım Adım",
    description: "Köpüklü Türk kahvesi nasıl pişirilir? Kahve ve su oranı, cezve seçimi, şekerli ve sade kahve, köpük tutma, servis adabı ve kız isteme kahvesi için ipuçları bu rehberde.",
    audience: "gelin",
    keywords: ["türk kahvesi nasıl pişirilir", "köpüklü türk kahvesi", "kız isteme kahvesi", "cezvede kahve", "türk kahvesi servisi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kız isteme ve misafir ağırlamada köpüklü Türk kahvesi pişirmenin incelikleri.",
    body: `Türk kahvesi, misafirperverliğin simgesi ve kız isteme geleneğinin en önemli parçalarından biridir. Bol köpüklü, kıvamında bir kahve pişirmek biraz pratik ister, ama doğru yöntemle herkes ustalaşabilir.

## Malzemeler (1 fincan için)

- 1 fincan soğuk içme suyu (kahve fincanıyla ölçülür)
- 1 tatlı kaşığı tepeleme Türk kahvesi
- Şeker: sade için hiç, az şekerli için yarım, orta için 1, şekerli için 2 küp ya da tatlı kaşığı

## Cezve seçimi

Pişirilecek fincan sayısına uygun büyüklükte bir cezve seçin. Çok büyük bir cezvede tek fincan pişirmek köpüğün dağılmasına yol açar. Bakır cezveler ısıyı eşit dağıttığı için geleneksel olarak tercih edilir.

## Yapılışı

1. Suyu fincanla ölçerek cezveye koyun. Soğuk su kullanmak köpük oluşumuna yardımcı olur.
2. Kahveyi ve isteğe göre şekeri ekleyin.
3. Ocağı yakmadan önce kahve, şeker ve suyu iyice karıştırın. Kahve tamamen suya karışmalıdır.
4. Cezveyi kısık ateşe koyun. Kısık ateş, kahvenin yavaş ısınmasını ve köpüğün oluşmasını sağlar.
5. Kahve ısındıkça yüzeyde köpük oluşur. Köpük kabarmaya başladığında bir kısmını kaşıkla fincanlara paylaştırın.
6. Cezveyi tekrar ocağa alın ve kahve bir kez daha kabarmaya başladığında ocaktan alın.
7. Kahveyi fincanlara yavaşça, köpüğü bozmadan dökün.

## Köpük tutmanın sırları

Taze çekilmiş kahve, soğuk su, kısık ateş ve kahveyi taşırmadan almak bol köpüğün temel kurallarıdır. Kahveyi ocakta karıştırmak köpüğü dağıtır; karıştırma işlemini ocağı yakmadan önce yapın.

## Servis adabı

Türk kahvesi bir bardak su ve lokum ya da çikolata ile servis edilir. Su, kahveden önce içilerek ağzın temizlenmesi için sunulur. Kahve fincanları tabağıyla birlikte, fincan kulpu misafirin sağ eline gelecek şekilde verilir. Büyüklere önce ikram etmek geleneksel bir saygı göstergesidir.

## Kız isteme kahvesi

Kız istemede kahveyi gelin adayı pişirir ve damadın kahvesine şaka amaçlı tuz eklenmesi bazı ailelerde yaşatılan eğlenceli bir gelenektir. Bu geleneğin ayrıntıları için tuzlu kahve rehberimize bakabilirsiniz. Kız istemeden önce birkaç kez deneme yapmak, o gün heyecanı azaltır.

${NOT_TARIF}`,
    faq: [
      { q: "Türk kahvesi neden köpüklü olmaz?", a: "Sıcak su kullanmak, yüksek ateş, kahveyi ocakta karıştırmak ya da bayat kahve köpüğün oluşmamasına yol açabilir." },
      { q: "Türk kahvesi kaç kez kaynatılır?", a: "Kahve kaynatılmaz; kabarmaya başladığında ocaktan alınır. Köpük paylaştırıldıktan sonra bir kez daha kabartılması yeterlidir." },
      { q: "Türk kahvesi neyle servis edilir?", a: "Bir bardak su ve lokum ya da çikolata ile servis edilir." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["tuzlu-kahve-gelenegi", "kiz-istemede-ikram", "cay-ve-kahve-takimi-secimi", "kahve-makinesi-secimi"],
  },
  {
    slug: "irmik-helvasi-tarifi",
    title: "İrmik Helvası Tarifi: Sütlü ve Fıstıklı Geleneksel Helva",
    metaTitle: "İrmik Helvası Tarifi: Sütlü Fıstıklı Helva Nasıl Yapılır?",
    description: "Mevlit, hayır ve misafir sofraları için sütlü irmik helvası nasıl yapılır? Malzemeler, irmik kavurma tekniği, şerbet ya da süt ekleme, dinlendirme ve servis önerileri.",
    audience: "cift",
    keywords: ["irmik helvası tarifi", "sütlü irmik helvası", "mevlit helvası", "fıstıklı helva", "helva nasıl kavrulur"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Mevlit ve misafir sofralarının sevilen tatlısı sütlü irmik helvası için tarif.",
    body: `İrmik helvası, düğün öncesi okutulan mevlitlerde, hayır yemeklerinde ve misafir sofralarında sık hazırlanan geleneksel bir tatlıdır. Sütlü ve fıstıklı hali hem yumuşak hem de hafif bir lezzet sunar. Yeni evlilerin ilk misafirleri için de pratik ve sevilen bir seçenektir.

## Malzemeler (6 kişilik)

- 1 su bardağı irmik
- 3 yemek kaşığı tereyağı
- 1 yemek kaşığı sıvı yağ
- 1 avuç çam fıstığı
- 1 su bardağı şeker
- 1 su bardağı süt
- 1 su bardağı su

## Yapılışı

1. Süt, su ve şekeri bir tencerede karıştırın, şeker eriyene kadar ısıtın. Kaynatmanıza gerek yok, ılık olması yeterlidir.
2. Geniş bir tencerede tereyağı ve sıvı yağı eritin.
3. Çam fıstıklarını ekleyip hafifçe pembeleşene kadar kavurun.
4. İrmiği ekleyin ve kısık ateşte, sürekli karıştırarak kavurun. İrmik açık kahverengi bir renk alana ve kokusu çıkana kadar devam edin.
5. Ocağı kapatın ve ılık süt karışımını dikkatlice irmiğe ekleyin. Karışım fokurdayabilir, yüzünüzü uzak tutun.
6. Ocağı tekrar kısık ateşte açın ve helva suyunu çekene kadar karıştırın.
7. Kapağın altına bir kâğıt havlu koyarak helvayı dinlenmeye bırakın.

## Kavurma tekniği

İrmik helvasının lezzeti büyük ölçüde kavurma süresine bağlıdır. Az kavrulan helva hamurumsu, fazla kavrulan helva ise acı olabilir. Kısık ateş ve sürekli karıştırma eşit bir renk sağlar. Sabırlı olmak en önemli kuraldır.

## Servis

Helvayı küçük bir kâseyle şekillendirerek servis tabağına ters çevirin. Üzerine tarçın ya da dövülmüş fıstık serpebilirsiniz. Sıcak helva ile bir top vanilyalı dondurma, misafirlerin çok sevdiği bir sunumdur.

## Mevlit ve hayır sofraları için

Kalabalık sofralar için helvayı geniş bir tepside hazırlayıp kalıplarla porsiyonlayabilirsiniz. Helva soğuduktan sonra da lezzetini korur, bu yüzden önceden hazırlamak mümkündür.

## Varyasyonlar

Süt yerine yalnızca su ile yapılan şerbetli irmik helvası daha hafif bir lezzet sunar. Fıstık yerine badem ya da fındık kullanabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "İrmik helvası ne kadar kavrulmalı?", a: "İrmik açık kahverengi bir renk alana ve kokusu çıkana kadar kısık ateşte, sürekli karıştırarak kavrulmalıdır." },
      { q: "İrmik helvası sütle mi suyla mı yapılır?", a: "İkisi de olur. Sütlü helva daha yumuşak, sulu helva daha hafif bir lezzet verir; ikisini karıştırmak da yaygındır." },
      { q: "İrmik helvası önceden yapılabilir mi?", a: "Evet. Soğuyunca da lezzetini korur; servis öncesi hafifçe ısıtabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["dugun-oncesi-mevlit", "yeni-evde-ilk-misafir-agirlama", "bayram-ikramlari", "sekerpare-tarifi"],
  },
  {
    slug: "sekerpare-tarifi",
    title: "Şekerpare Tarifi: Yumuşacık Şerbetli Bayram ve Misafir Tatlısı",
    metaTitle: "Şekerpare Tarifi: Yumuşak ve Şerbetini Çeken Şekerpare",
    description: "Yumuşacık şekerpare nasıl yapılır? Malzemeler, hamur kıvamı, şekil verme, şerbet hazırlama, sıcak-soğuk şerbet kuralı ve bayram, nişan ve misafir sofraları için sunum önerileri.",
    audience: "cift",
    keywords: ["şekerpare tarifi", "yumuşak şekerpare", "şerbetli tatlı tarifi", "bayram tatlısı", "kolay şekerpare"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Bayram, nişan ve misafir sofraları için yumuşacık şerbetli şekerpare tarifi.",
    body: `Şekerpare, bayram sabahlarının, nişan ve misafir sofralarının klasik şerbetli tatlısıdır. Yumuşacık dokusu ve şerbetini tam çeken yapısıyla sevilir. Yeni evlilerin ilk bayramında ya da ilk misafir ağırlamasında güvenle hazırlanabilecek kolay bir tatlıdır.

## Malzemeler (yaklaşık bir tepsi)

Hamur için:
- Yarım paket oda sıcaklığında tereyağı
- Yarım su bardağı toz şeker
- 1 adet yumurta
- 2 yemek kaşığı irmik
- 1 paket kabartma tozu
- 1 paket vanilya
- Aldığı kadar un (yaklaşık 2 su bardağı)
- Üzeri için fındık ya da badem

Şerbet için:
- 2 su bardağı toz şeker
- 2 su bardağı su
- Birkaç damla limon suyu

## Şerbet hazırlama

Şeker ve suyu tencereye alıp şeker eriyene kadar karıştırın. Kaynamaya başladıktan sonra kısık ateşte bir süre daha kaynatın ve limon suyunu ekleyin. Şerbeti ocaktan alıp soğumaya bırakın. Şekerpare için şerbet soğuk, tatlı sıcak olmalıdır.

## Yapılışı

1. Tereyağı ve şekeri bir kapta krema kıvamına gelene kadar karıştırın.
2. Yumurtayı ekleyip karıştırmaya devam edin.
3. İrmik, kabartma tozu ve vanilyayı ekleyin.
4. Unu azar azar ekleyerek ele yapışmayan yumuşak bir hamur elde edin.
5. Hamurdan ceviz büyüklüğünde parçalar alıp yuvarlayın ve hafifçe bastırarak yassılaştırın.
6. Yağlanmış bir tepsiye aralıklı dizin ve ortalarına birer fındık ya da badem yerleştirin.
7. Önceden ısıtılmış orta ısılı fırında üzerleri altın rengi alana kadar pişirin.
8. Fırından çıkan sıcak şekerparelerin üzerine soğuk şerbeti gezdirin.

## Şerbetini çekmesi için

Sıcak tatlıya soğuk şerbet kuralı, şekerparenin şerbeti eşit çekmesini ve yumuşak kalmasını sağlar. Şerbeti döktükten sonra tepsinin üzerini kapatıp tatlıyı birkaç saat dinlendirin. Tatlı şerbetini çektikçe daha yumuşak bir doku kazanır.

## Sunum

Şekerpareleri tek tek alıp servis tabağına dizin. Üzerine hindistan cevizi ya da dövülmüş fıstık serpebilirsiniz. Bayram ziyaretlerinde ve nişan sofralarında küçük porsiyonlarda sunmak şık bir görünüm sağlar.

## Saklama

Şekerpare şerbetini çektikten sonra kapalı bir kapta buzdolabında birkaç gün saklanabilir. Servis öncesi oda sıcaklığına getirmek daha lezzetli olur.

${NOT_TARIF}`,
    faq: [
      { q: "Şekerpare neden sert olur?", a: "Fazla un, uzun pişirme ya da şerbetin yanlış sıcaklıkta dökülmesi şekerparenin sert kalmasına yol açabilir." },
      { q: "Şekerpareye şerbet sıcak mı soğuk mu dökülür?", a: "Tatlı sıcakken üzerine soğuk şerbet dökülür. Bu kural şerbetin eşit çekilmesini sağlar." },
      { q: "Şekerpare ne kadar dinlendirilmeli?", a: "Şerbeti döktükten sonra birkaç saat dinlendirmek tatlının şerbetini tam çekmesini sağlar." },
    ],
    services: MUTFAK,
    related: ["bayram-ikramlari", "gelinin-ilk-bayrami", "irmik-helvasi-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
];
