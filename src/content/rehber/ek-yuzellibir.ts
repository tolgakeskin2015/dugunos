import type { Guide } from "./types";

/** 151. dalga: misafir sofrası ana yemek ve tatlı tarifleri — hünkâr beğendi, imam bayıldı, lahana sarması, kazandibi, aşure, lokma, profiterol, trileçe. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZELLIBIR: Guide[] = [
  {
    slug: "hunkar-begendi-tarifi",
    title: "Hünkâr Beğendi Tarifi: Közlenmiş Patlıcan Beğendi ve Et",
    metaTitle: "Hünkâr Beğendi Tarifi: Beğendi Sosu ve Et Nasıl Yapılır?",
    description: "Hünkâr beğendi nasıl yapılır? Patlıcan közleme, kıvamlı beğendi sosu, yumuşak et yahnisi ve misafir sofrasında servis önerileri.",
    audience: "cift",
    keywords: ["hünkar beğendi tarifi", "beğendi nasıl yapılır", "patlıcan beğendi", "misafir yemeği", "et yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Saray mutfağından gelen, misafir sofralarının gözdesi hünkâr beğendi.",
    body: `Hünkâr beğendi, közlenmiş patlıcanla hazırlanan beğendi sosu ve üzerine konan yumuşak et yahnisinden oluşur. Kayınvalide ya da aile büyükleri ilk kez yemeğe geldiğinde sofrayı taçlandıran, emek isteyen ama sonucu her zaman takdir toplayan bir yemektir. İki aşamalı olduğu için eti bir gün önceden hazırlamak işinizi kolaylaştırır.

## Malzemeler (4-6 kişilik)

**Et için:** Kuşbaşı dana eti (orta boy bir kâse dolusu), 2 kuru soğan, 2 diş sarımsak, 1 yemek kaşığı domates salçası, 2 domates, 2 yemek kaşığı sıvı yağ, tuz, karabiber, sıcak su.

**Beğendi için:** 5-6 adet bostan patlıcanı, 2 yemek kaşığı tereyağı, 2 yemek kaşığı un, 2 su bardağı süt, rendelenmiş kaşar (yarım su bardağı), tuz, karabiber, az muskat.

## Et yahnisi

1. Eti yağda suyunu çekip kızarana kadar kavurun.
2. Doğranmış soğanı ve sarımsağı ekleyip pembeleşene dek çevirin.
3. Salçayı ve rendelenmiş domatesi ilave edin; birkaç dakika kavurun.
4. Etin üzerini geçecek kadar sıcak su ekleyin, kapağı kapalı kısık ateşte et yumuşayana dek pişirin. Tuz ve karabiberi en sonda ekleyin.

## Patlıcanları közleme

Patlıcanları çatalla birkaç yerinden delin ve ocak ateşinde ya da fırının ızgarasında her yanı yumuşayana kadar çevirerek közleyin. Kabuklarını soyup limonlu suda birkaç dakika bekletin; bu, kararmayı önler. Ardından süzüp bıçakla ince ince doğrayın.

## Beğendi sosu

1. Tereyağını eritip unu ekleyin, kokusu çıkana kadar kavurun.
2. Soğuk sütü azar azar ekleyerek çırpın; topaklanmaması için sürekli karıştırın.
3. Koyulaşınca patlıcanları ekleyin ve ezerek karıştırın.
4. Ocaktan almadan kaşarı, tuzu, karabiberi ve muskatı ekleyin.

## Servis

Beğendiyi servis tabağına yayın, ortasını hafif çukurlaştırıp et yahnisini yerleştirin. Üzerine kıyılmış maydanoz serpin. Yanına pirinç pilavı ve mevsim salatası çok yakışır.

## Püf noktaları

- Beğendiyi servisten hemen önce hazırlayın; bekledikçe koyulaşır. Koyulaşırsa biraz sıcak süt ekleyerek açabilirsiniz.
- Patlıcanların suyunu iyice süzmek sosun sulanmasını engeller.
- Et yahnisi bir gün önceden yapılıp buzdolabında saklanabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Hünkâr beğendi için hangi et kullanılır?", a: "Genellikle dana ya da kuzu kuşbaşı kullanılır. Kısık ateşte uzun pişirilen yağlı kısımlar daha yumuşak sonuç verir." },
      { q: "Beğendi neden topaklanır?", a: "Süt sıcak una birden eklendiğinde topaklanma olur. Sütü soğuk ve azar azar ekleyip sürekli çırpmak bunu önler." },
      { q: "Hünkâr beğendi önceden hazırlanabilir mi?", a: "Et yahnisi bir gün önceden hazırlanabilir. Beğendi sosu ise en lezzetli hâlini taze yapıldığında verir." },
    ],
    services: MUTFAK,
    related: ["izmir-kofte-tarifi", "bulgur-pilavi-tarifi", "karniyarik-tarifi"],
  },
  {
    slug: "imam-bayildi-tarifi",
    title: "İmam Bayıldı Tarifi: Zeytinyağlı Patlıcan Yemeği",
    metaTitle: "İmam Bayıldı Tarifi: Zeytinyağlı Patlıcan Nasıl Yapılır?",
    description: "İmam bayıldı nasıl yapılır? Patlıcanları hazırlama, soğanlı domatesli iç harç, fırında ya da tencerede pişirme ve soğuk servis.",
    audience: "cift",
    keywords: ["imam bayıldı tarifi", "zeytinyağlı patlıcan", "zeytinyağlı yemekler", "patlıcan yemeği", "misafir sofrası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Soğuk servis edilen, misafir sofralarının vazgeçilmezi zeytinyağlı imam bayıldı.",
    body: `İmam bayıldı, zeytinyağlı yemeklerin en bilinenlerinden biridir. Karnıyarığa benzer ama içinde kıyma yoktur; bol soğan, domates ve sarımsakla hazırlanan harç, patlıcanın tadıyla birleşir. Soğuk servis edildiği için misafir gelmeden önceden hazırlanabilir, bu da yeni evliler için büyük kolaylıktır.

## Malzemeler (4 kişilik)

- 4 adet orta boy kemer patlıcan
- 3 kuru soğan
- 4 diş sarımsak
- 3 domates
- 2 sivri biber
- Yarım demet maydanoz
- Yarım su bardağı zeytinyağı
- 1 tatlı kaşığı toz şeker
- Tuz
- Yarım su bardağı sıcak su

## Patlıcanların hazırlanması

1. Patlıcanları alacalı soyun ve ortasından boyuna derin bir yarık açın; iki ucunu kesmeyin.
2. Tuzlu suda yarım saat bekletin, bu acılığını alır. Sonra iyice kurulayın.
3. Az zeytinyağında her yanını hafifçe kızartın ya da yağlanmış tepside fırında yumuşatın. Fırın yöntemi daha hafif bir sonuç verir.

## İç harç

1. Soğanları ince piyazlık doğrayın, zeytinyağında yumuşayana kadar kavurun.
2. Sarımsak ve doğranmış biberi ekleyin.
3. Kabuğu soyulmuş, küp doğranmış domatesleri ekleyin; suyunu biraz çekene kadar pişirin.
4. Şeker, tuz ve kıyılmış maydanozu ekleyip ocaktan alın.

## Pişirme

Patlıcanları geniş bir tencereye ya da fırın kabına dizin. Yarıklarını hafifçe açıp iç harcı doldurun. Üzerlerine birer dilim domates ve biber koyabilirsiniz. Kalan zeytinyağını ve sıcak suyu kenardan ekleyin. Tencerede kapağı kapalı kısık ateşte ya da fırında patlıcanlar iyice yumuşayana dek pişirin.

## Servis ve saklama

İmam bayıldı soğuk ya da oda sıcaklığında servis edilir. Pişince tencerede soğumaya bırakın, ardından buzdolabına alın. Bir gece dinlendiğinde lezzeti daha da oturur. Yanına sarımsaklı yoğurt ve taze ekmek koyabilirsiniz.

## Püf noktaları

- Patlıcanları kızartırken yağ çekmemesi için tuzlu suda bekletip iyice kurulayın.
- Soğanı acele etmeden, tatlanana kadar kavurmak yemeğin lezzetini belirler.
- Zeytinyağlı yemekler kendi tenceresinde soğutulursa dağılmaz.

${NOT_TARIF}`,
    faq: [
      { q: "İmam bayıldı ile karnıyarık arasındaki fark nedir?", a: "Karnıyarık kıymalı harçla yapılır ve sıcak servis edilir. İmam bayıldı ise etsiz, zeytinyağlı bir yemektir ve soğuk servis edilir." },
      { q: "Patlıcanlar kızartılmadan yapılabilir mi?", a: "Evet. Patlıcanları fırında yağlanmış tepside yumuşatmak daha hafif bir yemek sağlar." },
      { q: "İmam bayıldı kaç gün saklanır?", a: "Kapalı kapta buzdolabında birkaç gün saklanabilir. Kokusu ya da görünümü değişirse tüketmeyin." },
    ],
    services: MUTFAK,
    related: ["karniyarik-tarifi", "zeytinyagli-taze-fasulye-tarifi", "yaprak-sarma-tarifi"],
  },
  {
    slug: "lahana-sarmasi-tarifi",
    title: "Lahana Sarması Tarifi: Etli ve Zeytinyağlı Seçenekler",
    metaTitle: "Lahana Sarması Tarifi: Yaprak Haşlama ve Sarma Tekniği",
    description: "Lahana sarması nasıl yapılır? Lahana yapraklarını haşlama, etli ya da zeytinyağlı iç hazırlama, sarma tekniği ve pişirme ipuçları.",
    audience: "cift",
    keywords: ["lahana sarması tarifi", "etli lahana sarması", "zeytinyağlı lahana sarması", "kış yemekleri", "karadeniz mutfağı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarının sıcak yemeği lahana sarması; etli ve zeytinyağlı versiyonlarıyla.",
    body: `Lahana sarması, özellikle kış aylarında Karadeniz ve Marmara sofralarının baş tacıdır. Yaprak sarmaya göre daha iri sarılır, bu yüzden daha hızlı hazırlanır. Etli versiyonu sıcak ana yemek olarak, zeytinyağlı versiyonu ise soğuk meze olarak servis edilir.

## Malzemeler (4-6 kişilik)

- 1 orta boy beyaz lahana
- 1 su bardağı pirinç
- Etli versiyon için orta boy bir kâse dolusu yağlı kıyma
- 2 kuru soğan
- 1 yemek kaşığı domates salçası
- Yarım demet maydanoz ve dereotu
- 1 tatlı kaşığı kuru nane, pul biber, karabiber
- Tuz
- Yarım su bardağı sıvı yağ ya da zeytinyağı
- Sıcak su

## Lahana yapraklarını haşlama

1. Lahananın sap kısmını bıçakla derince oyun.
2. Büyük bir tencerede kaynayan tuzlu suya lahanayı bütün olarak koyun.
3. Dış yapraklar yumuşadıkça maşayla tek tek ayırın ve süzgece alın.
4. Yaprakların kalın orta damarlarını bıçakla inceltin ya da çıkarın; büyük yaprakları ikiye bölün.

## İç harç

Pirinci yıkayıp süzün. Etli versiyon için kıyma, rendelenmiş soğan, salça, yeşillikler, baharatlar, tuz ve biraz yağla iyice yoğurun. Zeytinyağlı versiyonda kıyma yerine bol soğanı zeytinyağında kavurup pirinç, kuş üzümü, dolmalık fıstık ve baharatlarla birleştirin.

## Sarma tekniği

Yaprağın damarlı yüzü dışa gelecek şekilde, alt kısmına bir kaşık harç koyun. Önce alt kısmı harcın üzerine kapatın, ardından iki yanı içe katlayın ve sıkıca rulo yapın. Çok sıkı sarmayın; pirinç pişerken şişer.

## Pişirme

Tencerenin dibine haşlamada kalan sert yaprakları serin, bu dibin tutmasını önler. Sarmaları ağzı alta gelecek şekilde sık sık dizin. Üzerine biraz salçalı sıcak su ve yağ ekleyin. Üstüne ters bir tabak kapatıp kısık ateşte pirinç iyice pişene dek pişirin.

## Servis

Etli lahana sarması sıcak, yanında sarımsaklı yoğurtla servis edilir. Zeytinyağlı versiyonu tencerede soğutup limon dilimleriyle sunun.

${NOT_TARIF}`,
    faq: [
      { q: "Lahana yaprakları neden yırtılır?", a: "Yeterince haşlanmayan yapraklar sert kalır ve sarılırken kırılır. Yapraklar esneyene kadar haşlayın, kalın damarları inceltin." },
      { q: "Hangi lahana kullanılır?", a: "Beyaz lahana yaygındır. Karadeniz'de kara lahana ile de sarma yapılır; tadı ve pişme süresi farklıdır." },
      { q: "Lahana sarması dondurulabilir mi?", a: "Pişmemiş sarmalar tepsiye dizilip dondurulabilir. Pişirirken doğrudan tencereye dizip suyunu ekleyebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["yaprak-sarma-tarifi", "etli-nohut-tarifi", "kuru-fasulye-tarifi"],
  },
  {
    slug: "kazandibi-tarifi",
    title: "Kazandibi Tarifi: Evde Karamelize Sütlü Tatlı",
    metaTitle: "Kazandibi Tarifi: Evde Kolay Kazandibi Nasıl Yapılır?",
    description: "Evde kazandibi nasıl yapılır? Muhallebi kıvamı, tepside karamelize etme, rulo şeklinde kesme ve servis için adım adım tarif.",
    audience: "cift",
    keywords: ["kazandibi tarifi", "evde kazandibi", "sütlü tatlılar", "muhallebi tarifi", "kolay tatlı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dibi yanık, karamel tadıyla sütlü tatlıların en özeli: kazandibi.",
    body: `Kazandibi, muhallebinin tepsinin dibinde kontrollü biçimde yakılmasıyla elde edilen, karamel tadı veren geleneksel bir sütlü tatlıdır. Pastanelerde bakır tepsilerde yapılsa da evde yapışmaz bir tavayla da başarılı sonuç almak mümkündür. Hafif olduğu için ağır bir yemeğin ardından misafirlere ikram etmek için idealdir.

## Malzemeler (6 kişilik)

- 5 su bardağı süt
- 1 su bardağı toz şeker
- Yarım su bardağı pirinç unu
- 3 yemek kaşığı buğday nişastası
- 1 paket vanilin
- 1 yemek kaşığı tereyağı
- Tepsi için 3 yemek kaşığı toz şeker ve tarçın

## Muhallebiyi pişirme

1. Sütün bir kısmını ayırıp pirinç unu ve nişastayla pürüzsüzce çırpın.
2. Kalan sütü şekerle birlikte tencereye alıp ısıtın.
3. Ilınınca nişastalı karışımı ekleyin ve sürekli karıştırarak koyulaşana kadar pişirin.
4. Kıvam alıp kaynayınca birkaç dakika daha karıştırın, ocaktan alıp vanilin ve tereyağını ekleyin.

## Tepsiyi yakma

Yapışmaz ve ocağa uygun bir tava ya da tepsinin içini hafifçe yağlayın. Tabana toz şekeri ve az tarçını eşitçe serpin. Muhallebinin bir kısmını ince bir tabaka hâlinde yayın. Tepsiyi orta ateşte, ocağın üzerinde gezdirerek tabanın her yeri eşit biçimde kızarana dek tutun. Kenardan bir kaşıkla kontrol edin; koyu karamel rengi aldığında tamamdır, siyahlaşmasına izin vermeyin.

## Kalan muhallebi ve soğutma

Tabanı yakılan tavaya kalan muhallebiyi dökün ve düzeltin. Oda sıcaklığına gelince buzdolabına alın ve en az birkaç saat dinlendirin. Tatlı tamamen soğuyup sertleşmeden kesmeyin.

## Kesme ve servis

Kazandibini dikdörtgen parçalara kesin. Bir spatula yardımıyla her parçayı yakık yüzü dışarı gelecek şekilde rulo yaparak servis tabağına alın. Üzerine isteğe göre tarçın serpebilirsiniz. Yanına bir fincan Türk kahvesi çok yakışır.

## Püf noktaları

- Tabanı yakarken tavayı sürekli gezdirmek, bir noktanın fazla yanmasını önler.
- Muhallebiyi topaklanmaması için sürekli aynı yönde karıştırın.
- Pirinç unu, kazandibine kendine özgü dokusunu verir; atlamayın.

${NOT_TARIF}`,
    faq: [
      { q: "Kazandibi neden tavadan çıkmıyor?", a: "Taban yeterince yakılmadığında ya da tatlı tam soğumadan kesildiğinde yapışır. Yapışmaz tava kullanmak ve iyice dinlendirmek işi kolaylaştırır." },
      { q: "Kazandibi fırında yapılabilir mi?", a: "Bazı tariflerde taban fırının üst ızgarasında karamelize edilir. Ocakta yakma yöntemi kontrolü daha kolay olduğu için evde sık tercih edilir." },
      { q: "Kazandibi kaç gün saklanır?", a: "Sütlü bir tatlı olduğu için buzdolabında üzeri kapalı olarak birkaç gün içinde tüketilmelidir." },
    ],
    services: MUTFAK,
    related: ["sutlac-tarifi", "irmik-helvasi-tarifi", "turk-kahvesi-nasil-pisirilir"],
  },
  {
    slug: "asure-tarifi",
    title: "Aşure Tarifi: Komşulara Dağıtılan Bereket Tatlısı",
    metaTitle: "Aşure Tarifi: Evde Aşure Nasıl Yapılır, Nasıl Dağıtılır?",
    description: "Aşure nasıl yapılır? Buğday ve bakliyatları ıslatma, haşlama, kıvam tutturma, süsleme ve yeni evde komşulara dağıtma geleneği.",
    audience: "cift",
    keywords: ["aşure tarifi", "aşure nasıl yapılır", "aşure dağıtmak", "komşuya aşure", "geleneksel tatlılar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evde komşularla tanışmanın en güzel yolu: kendi elinizle yaptığınız aşure.",
    body: `Aşure, buğday, nohut, fasulye ve kuru meyvelerle hazırlanan, paylaşmanın simgesi olan bir tatlıdır. Pek çok bölgede Muharrem ayında pişirilip komşulara dağıtılır. Yeni taşınan çiftler için de komşularla tanışmanın sıcak bir yoludur. Bol miktarda yapıldığı için en büyük tencerenizi hazırlayın.

## Malzemeler (kalabalık bir tencere için)

- 1 su bardağı aşurelik buğday
- Yarım su bardağı nohut
- Yarım su bardağı kuru fasulye
- Yarım su bardağı pirinç
- 1 su bardağı kuru kayısı
- 1 su bardağı kuru incir
- Yarım su bardağı kuş üzümü
- 2-3 su bardağı toz şeker (damak tadına göre)
- Portakal kabuğu rendesi
- Süslemek için ceviz, fındık, nar taneleri, tarçın, Hindistan cevizi

## Bir gün önceden

Buğday, nohut ve fasulyeyi ayrı kaplarda bol suda bir gece ıslatın. Ertesi gün nohut ve fasulyeyi ayrı ayrı haşlayıp süzün; böylece buğdayın rengi bozulmaz.

## Pişirme

1. Buğdayı geniş bir tencerede bol suyla, buğdaylar çatlayıp yumuşayana dek kısık ateşte pişirin.
2. Pirinci ekleyip pişmeye devam edin.
3. Haşlanmış nohut ve fasulyeyi ilave edin.
4. Küp doğranmış kayısı, incir ve üzümü ekleyin.
5. Şekeri ekleyin ve dibi tutmaması için ara ara karıştırarak kıvam alana dek pişirin. Portakal kabuğu rendesini en son ekleyin.

Aşure sıcakken sulu görünür, soğudukça koyulaşır. Bu yüzden çok koyu pişirmeyin.

## Kâselere paylaştırma ve süsleme

Sıcak aşureyi kâselere paylaştırın ve soğumaya bırakın. Üzeri hafif kabuk bağlayınca ceviz, fındık, nar taneleri, tarçın ve Hindistan ceviziyle süsleyin.

## Komşulara dağıtma

Aşureyi kapaklı kâselerde ya da üzeri streç filmle kapatılmış kaplarda dağıtın. Kendinizi kısaca tanıtıp "yeni taşındık, afiyet olsun" demek yeterlidir. Geleneğe göre kâse boş iade edilmez; komşunuz bir gün içini doldurarak geri getirebilir.

## Püf noktaları

- Bakliyatları ayrı haşlamak, aşurenin rengini ve berraklığını korur.
- Şekeri azar azar ekleyip tadına bakarak ilerleyin.
- Dibi tutmaması için kalın tabanlı tencere kullanın.

${NOT_TARIF}`,
    faq: [
      { q: "Aşure ne zaman yapılır?", a: "Geleneksel olarak Muharrem ayında pişirilir. Bununla birlikte yeni eve taşınma gibi paylaşma anlarında da yapılabilir." },
      { q: "Aşure kaç gün saklanır?", a: "Buzdolabında üzeri kapalı olarak birkaç gün saklanabilir. Süslemeyi servisten hemen önce yapmak tazeliğini korur." },
      { q: "Aşure kâsesi boş mu iade edilir?", a: "Gelenekte kâsenin boş iade edilmemesi tercih edilir. Komşular genellikle içine bir ikram koyarak geri verir." },
    ],
    services: MUTFAK,
    related: ["yeni-ev-tebrik-mesajlari", "sutlac-tarifi", "irmik-helvasi-tarifi"],
  },
  {
    slug: "lokma-tarifi",
    title: "Lokma Tarifi: Evde Çıtır Şerbetli Lokma",
    metaTitle: "Lokma Tarifi: Evde Çıtır Lokma ve Şerbeti Nasıl Yapılır?",
    description: "Evde lokma nasıl yapılır? Mayalı akışkan hamur, şerbet kıvamı, kaşıkla ya da elle sıkarak kızartma ve lokma döktürme geleneği.",
    audience: "cift",
    keywords: ["lokma tarifi", "evde lokma", "şerbetli tatlılar", "lokma döktürmek", "hayır lokması"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dışı çıtır, içi yumuşak şerbetli lokma; evde küçük kalabalıklar için tarif.",
    body: `Lokma, mayalı akışkan bir hamurun kızgın yağda kızartılıp şerbete batırılmasıyla yapılan bir tatlıdır. Düğün, mevlit ya da açılış gibi özel günlerde "lokma döktürmek" bir hayır geleneği olarak sürer. Evde küçük bir kalabalık için de rahatlıkla hazırlanabilir.

## Malzemeler

**Şerbet için:** 2 su bardağı toz şeker, 2 su bardağı su, birkaç damla limon suyu.

**Hamur için:** 2 su bardağı un, 1,5 su bardağı ılık su, 1 paket kuru maya, 1 tatlı kaşığı toz şeker, yarım çay kaşığı tuz, 1 yemek kaşığı nişasta.

**Kızartmak için:** Bol sıvı yağ.

## Şerbet

Şeker ve suyu tencereye alıp kaynatın. Kaynadıktan sonra birkaç dakika daha pişirin, limon suyunu ekleyip ocaktan alın ve tamamen soğumaya bırakın. Lokmanın çıtır kalması için şerbetin soğuk, lokmanın sıcak olması gerekir.

## Hamur

1. Ilık su, maya ve şekeri karıştırıp birkaç dakika bekletin.
2. Un, nişasta ve tuzu ekleyip pürüzsüz, akışkan bir hamur olana dek çırpın. Kıvamı koyu boza gibi olmalıdır.
3. Üzerini örtüp ılık bir yerde hamur kabarıp yüzeyi kabarcıklanana kadar mayalandırın.

## Kızartma

Yağı derin bir tencerede kızdırın. Elinizi suya batırıp avucunuza hamur alın; başparmak ile işaret parmağı arasından küçük toplar sıkın ve ıslak bir çay kaşığıyla kopararak yağa bırakın. Kaşıkla da şekil verebilirsiniz. Lokmaları çevirerek her yanı altın rengi olana kadar kızartın.

## Şerbetleme ve servis

Kızaran lokmaları kevgirle alıp birkaç saniye yağını süzün ve doğrudan soğuk şerbete atın. Kısa süre bekletip servis tabağına alın. Üzerine isteğe göre tarçın ya da dövülmüş fıstık serpebilirsiniz.

## Lokma döktürme geleneği

Düğün öncesi ya da bir hayır vesilesiyle lokma döktürmek isteyen aileler genellikle bu işi yapan ekiplerle çalışır. Ekip ve izin gibi konuları organizasyon firmanızla ya da yerel yönetiminizle önceden konuşun.

## Püf noktaları

- Yağ yeterince kızgın değilse lokma yağ çeker; çok kızgınsa dışı yanar, içi çiğ kalır.
- Hamur yeterince mayalanmazsa lokmalar kabarmaz.

${NOT_TARIF}`,
    faq: [
      { q: "Lokma neden yumuşak kalır?", a: "Şerbet ılık ya da sıcak olduğunda lokma çıtırlığını kaybeder. Sıcak lokmayı soğuk şerbete batırmak çıtırlığı korur." },
      { q: "Lokma hamuru ne kadar mayalanmalı?", a: "Hamur kabarıp yüzeyinde belirgin kabarcıklar oluşana kadar bekletilmelidir. Süre ortam sıcaklığına göre değişir." },
      { q: "Düğünde lokma döktürmek nasıl organize edilir?", a: "Genellikle bu işi yapan ekiplerle anlaşılır. Yer, kalabalık ve izin konularını önceden organizasyon firmanızla planlayın." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["dugun-oncesi-mevlit", "sekerpare-tarifi", "revani-tarifi"],
  },
  {
    slug: "profiterol-tarifi",
    title: "Profiterol Tarifi: Evde Kolay Çikolata Soslu Profiterol",
    metaTitle: "Profiterol Tarifi: Hamur, Krema ve Çikolata Sosu",
    description: "Evde profiterol nasıl yapılır? Kabaran choux hamuru, vanilyalı krema, parlak çikolata sosu ve hamurun sönmemesi için ipuçları.",
    audience: "cift",
    keywords: ["profiterol tarifi", "evde profiterol", "çikolata sosu", "choux hamuru", "misafir tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Misafirleri etkileyen, düşündüğünüzden kolay ev yapımı profiterol.",
    body: `Profiterol, içi kremalı küçük hamur toplarının çikolata sosuyla buluştuğu bir tatlıdır. Pastane tatlısı gibi görünse de doğru teknikle evde de başarılı olur. Önceden hazırlanabildiği için misafir davetleri ve kına sonrası ev toplantıları için iyi bir seçimdir.

## Malzemeler

**Hamur için:** 1 su bardağı su, 1 yemek kaşığı tereyağı (bol), 1 su bardağı un, 3 yumurta, bir tutam tuz.

**Krema için:** 2 su bardağı süt, yarım su bardağı toz şeker, 2 yemek kaşığı un, 1 yemek kaşığı nişasta, 1 yumurta sarısı, 1 paket vanilin, 1 yemek kaşığı tereyağı.

**Sos için:** 1 su bardağı süt, 3 yemek kaşığı toz şeker, 2 yemek kaşığı kakao, 1 yemek kaşığı nişasta, yarım su bardağı doğranmış bitter çikolata.

## Hamur

1. Su, tereyağı ve tuzu tencerede kaynatın.
2. Ocağı kısıp unu bir seferde ekleyin ve hamur tencerenin kenarlarından ayrılıp top olana kadar hızla karıştırın.
3. Ocaktan alıp ılınmaya bırakın. Yumurtaları tek tek ekleyin; her yumurtadan sonra hamur yumurtayı tamamen alana dek çırpın. Kıvam parlak ve kaşıktan şerit gibi akan bir hâl almalıdır.

## Pişirme

Hamuru sıkma torbasıyla ya da iki kaşıkla yağlı kâğıt serili tepsiye ceviz büyüklüğünde, aralıklı olarak sıkın. Önceden ısıtılmış fırında kabarıp altın rengi alana dek pişirin. Pişme süresince fırın kapağını açmayın; ani ısı kaybı hamuru söndürür. Pişince fırını kapatıp kapağı aralık birkaç dakika bekletin.

## Krema

Süt dışındaki krema malzemelerini tencerede çırpın, sütü ekleyip karıştırarak koyulaşana dek pişirin. Ocaktan alıp vanilin ve tereyağını ekleyin, üzerini streç filmle kapatıp soğutun. Soğuyan kremayı sıkma torbasıyla hamurların altından açtığınız küçük delikten doldurun.

## Çikolata sosu

Süt, şeker, kakao ve nişastayı çırparak koyulaşana dek pişirin. Ocaktan alıp çikolatayı ekleyin ve parlaklaşana dek karıştırın.

## Servis

Kremalı topları servis kâsesine dizin, ılık sosu üzerlerine dökün. Buzdolabında birkaç saat dinlendirip soğuk servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "Profiterol hamuru neden söner?", a: "Fırın kapağı erken açıldığında ya da hamur yeterince pişmeden çıkarıldığında söner. Kapağı açmadan, iyice kızarana dek pişirin." },
      { q: "Profiterol önceden hazırlanabilir mi?", a: "Hamur topları önceden pişirilip kapalı kapta saklanabilir. Krema doldurma ve sos dökme işlemini servis gününe bırakmak daha iyidir." },
      { q: "Krema yerine ne kullanılabilir?", a: "Vanilyalı muhallebi kreması yaygındır. Çırpılmış krema da tercih edilebilir; daha hafif bir tat verir." },
    ],
    services: MUTFAK,
    related: ["misafir-keki-tarifi", "revani-tarifi", "kazandibi-tarifi"],
  },
  {
    slug: "trilece-tarifi",
    title: "Trileçe Tarifi: Üç Sütlü Karamelli Tatlı",
    metaTitle: "Trileçe Tarifi: Evde Üç Sütlü Trileçe Nasıl Yapılır?",
    description: "Trileçe nasıl yapılır? Kabarık pandispanya, üç sütlü ıslatma karışımı, karamel sosu ve tatlının dağılmadan dinlendirilmesi için tarif.",
    audience: "cift",
    keywords: ["trileçe tarifi", "üç sütlü tatlı", "karamelli trileçe", "kolay tatlı", "misafir tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sütle ıslanan pandispanya ve karamel sosu: hafif ve hep sevilen trileçe.",
    body: `Trileçe, adını üç farklı sütle ıslatılmasından alan, Balkan mutfağından gelip sevilen bir tatlıdır. Hafif yapısı ve karamel sosuyla özellikle kalabalık yemeklerden sonra iyi gider. Bir gün önceden yapıldığında daha lezzetli olduğu için misafir hazırlığında zaman kazandırır.

## Malzemeler (orta boy tepsi)

**Kek için:** 4 yumurta, 1 su bardağı toz şeker, 1 su bardağı un, 1 paket kabartma tozu, 1 paket vanilin.

**Islatma için:** 2 su bardağı süt, 1 su bardağı sıvı krema, yarım su bardağı tatlandırılmış koyulaştırılmış süt (ya da yerine 1 su bardağı süt ve 3 yemek kaşığı şeker).

**Karamel için:** 1 su bardağı toz şeker, 1 su bardağı sıvı krema, 1 yemek kaşığı tereyağı.

## Pandispanya

1. Yumurta ve şekeri mikserle rengi açılıp hacmi iki katına çıkana kadar uzun süre çırpın. Bu adım kekin kabarıklığı için önemlidir.
2. Elenmiş un, kabartma tozu ve vanilini spatula ile alttan üste doğru, köpüğü söndürmeden ekleyin.
3. Yağlı kâğıt serili tepsiye dökün ve önceden ısıtılmış fırında kürdan temiz çıkana kadar pişirin.

## Islatma

Üç sütü bir kapta karıştırın. Kek ılıyınca çatalla her yerini delin ve süt karışımını yavaş yavaş, kek emdikçe dökün. Tepside az miktarda süt kalabilir; dinlendikçe çeker.

## Karamel sosu

Şekeri kuru bir tavada karıştırmadan, kenarlarından sallayarak eritin. Kehribar rengi alınca ocağı kısın ve ılık kremayı dikkatle, azar azar ekleyin; karışım köpürür. Tereyağını ekleyip pürüzsüz olana dek karıştırın ve ılıtın.

## Birleştirme ve dinlendirme

Karameli kekin üzerine ince bir tabaka hâlinde yayın. Tepsiyi buzdolabında en az birkaç saat, mümkünse bir gece dinlendirin. Kare dilimler hâlinde soğuk servis edin.

## Püf noktaları

- Kek kurumadan, ılıkken ıslatılırsa sütü eşit emer.
- Karamel yaparken sıcak şekere soğuk krema eklemeyin; sıçrayabilir.
- Dilimleri ıslak bıçakla kesmek temiz görünüm sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Trileçe neden sulu kalır?", a: "Kek yeterince kabarmadığında ya da tatlı yeterince dinlendirilmediğinde süt emilmeden kalır. Yumurtayı iyice çırpmak ve bir gece bekletmek yardımcı olur." },
      { q: "Karamel yerine ne kullanılabilir?", a: "Çikolata sosu ya da meyve sosu tercih edilebilir. Klasik trileçede karamel kullanılır." },
      { q: "Trileçe kaç gün saklanır?", a: "Sütlü bir tatlı olduğu için buzdolabında üzeri kapalı olarak birkaç gün içinde tüketilmelidir." },
    ],
    services: MUTFAK,
    related: ["misafir-keki-tarifi", "sutlac-tarifi", "profiterol-tarifi"],
  },
];
