import type { Guide } from "./types";

/** 156. dalga: yeni evli mutfağı 3 — dolma, çorba, sebze, köfteler, çiğ köfte, lahmacun, mezeler ve kış tatlıları. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZELLIALTI: Guide[] = [
  {
    slug: "biber-dolmasi-tarifi",
    title: "Biber Dolması Tarifi: Zeytinyağlı ve Etli Dolma",
    metaTitle: "Biber Dolması Tarifi: Zeytinyağlı ve Kıymalı Dolma Nasıl Yapılır?",
    description: "Biber dolması nasıl yapılır? Zeytinyağlı pirinçli iç, etli kıymalı iç, biberleri hazırlama, tencereye dizme ve pişirme için adım adım tarif.",
    audience: "cift",
    keywords: ["biber dolması tarifi", "zeytinyağlı biber dolması", "etli biber dolması", "dolma nasıl yapılır", "dolmalık biber"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hem soğuk meze hem sıcak ana yemek olabilen klasik biber dolması.",
    body: `Biber dolması, Türk mutfağının en köklü yemeklerinden biridir. Zeytinyağlı versiyonu soğuk servis edilen bir meze, kıymalı versiyonu ise sıcak bir ana yemek olarak sofraya gelir. İki versiyon da önceden hazırlanabildiği için misafir davetlerinde büyük kolaylık sağlar.

## Malzemeler (10-12 biber)

- 10-12 adet dolmalık biber
- 1,5 su bardağı pirinç
- 3 kuru soğan
- Zeytinyağlı için: yarım su bardağı zeytinyağı, 2 yemek kaşığı dolmalık fıstık, 2 yemek kaşığı kuş üzümü, 1 tatlı kaşığı yenibahar ve tarçın, 1 tatlı kaşığı şeker
- Etli için: orta boy bir kâse dolusu kıyma, 1 yemek kaşığı domates salçası, yarım demet maydanoz, kuru nane, pul biber
- Tuz, karabiber, sıcak su

## Biberleri hazırlama

Biberlerin sap kısmını kapak gibi keserek ayırın ve çekirdeklerini temizleyin. Kapakları atmayın; dolmaların üzerini kapatmak için kullanacaksınız. Biberleri yıkayıp ters çevirerek suyunu süzdürün.

## Zeytinyağlı iç

Soğanları ince doğrayıp zeytinyağında pembeleşene dek kavurun. Fıstığı ekleyip rengi dönene kadar çevirin. Yıkanmış pirinci ekleyip birkaç dakika kavurun. Üzüm, baharatlar, şeker, tuz ve yarım su bardağı sıcak suyu ekleyip pirinç suyunu çekene kadar kısık ateşte pişirin. İç tamamen pişmemeli, dolma tenceresinde pişmeye devam edecektir.

## Etli iç

Kıyma, yıkanmış pirinç, rendelenmiş soğan, salça, maydanoz, baharatlar ve biraz sıvı yağı çiğ olarak yoğurun.

## Doldurma ve pişirme

Biberleri, pirinç şişeceği için ağız kısmında biraz boşluk kalacak şekilde doldurun ve kapaklarını kapatın. Tencereye dik olarak sıkıca dizin. Biberlerin yarısına gelecek kadar sıcak su ekleyin; etli dolmada suya biraz salça katabilirsiniz. Üzerine ters bir tabak kapatıp kısık ateşte pirinç iyice pişene dek pişirin.

## Servis

Zeytinyağlı dolmayı tencerede soğutup limonla, etli dolmayı ise sıcak olarak sarımsaklı yoğurtla servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "Biber dolması neden pişmez?", a: "Su yetersiz kaldığında ya da ateş fazla yüksek olduğunda pirinç dışta pişip içte çiğ kalabilir. Kısık ateşte, kapağı kapalı ve yeterli suyla pişirin." },
      { q: "Zeytinyağlı dolma kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir. Bir gece dinlendiğinde lezzeti daha da oturur." },
      { q: "Dolmalık biber yerine ne kullanılır?", a: "Kabak, domates ve patlıcan da aynı içle doldurulabilir. Pişme süreleri sebzeye göre değişir." },
    ],
    services: MUTFAK,
    related: ["yaprak-sarma-tarifi", "lahana-sarmasi-tarifi", "imam-bayildi-tarifi"],
  },
  {
    slug: "tavuk-corbasi-tarifi",
    title: "Tavuk Çorbası Tarifi: Terbiyeli ve Şehriyeli Seçenekler",
    metaTitle: "Tavuk Çorbası Tarifi: Terbiyeli Tavuk Suyu Çorbası Nasıl Yapılır?",
    description: "Tavuk çorbası nasıl yapılır? Tavuk haşlama, berrak tavuk suyu, şehriyeli ve terbiyeli versiyonlar, limon ve yumurta terbiyesinin kesilmemesi için ipuçları.",
    audience: "cift",
    keywords: ["tavuk çorbası tarifi", "terbiyeli tavuk çorbası", "şehriyeli tavuk çorbası", "tavuk suyu çorbası", "şifalı çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Soğuk kış günlerinde içinizi ısıtan, ev usulü terbiyeli tavuk çorbası.",
    body: `Tavuk çorbası, hem kış akşamlarının hem de evde biri hastalandığında akla gelen ilk yemektir. Tavuğu kendiniz haşlayıp hazırladığınız çorba, hazır bulyonlarla yapılanlardan çok daha lezzetlidir. Yeni evli çiftler için bir kez haşlanan tavuğun hem çorbada hem başka yemeklerde değerlendirilmesi tasarruf da sağlar.

## Malzemeler (4-6 kişilik)

- 1 adet tavuk göğsü ya da kemikli tavuk butları
- 1 havuç
- 1 kuru soğan
- 2 yemek kaşığı tereyağı
- 2 yemek kaşığı un
- Yarım su bardağı tel şehriye ya da pirinç (isteğe bağlı)
- 1 yumurta sarısı
- Yarım limonun suyu
- Tuz, karabiber
- Bol su

## Tavuğu haşlama

Tavuğu, soyulmuş havuç ve bütün soğanla birlikte tencereye alın, üzerini geçecek kadar su ekleyin. Kaynamaya başlayınca yüzeyde oluşan köpüğü kaşıkla alın. Kısık ateşte tavuk iyice yumuşayana dek haşlayın. Tavuğu çıkarıp soğuyunca didikleyin, suyu süzün.

## Çorbayı pişirme

1. Tereyağını eritip unu ekleyin ve kokusu çıkana kadar kavurun.
2. Süzülmüş tavuk suyunu azar azar ekleyerek topaklanmadan karıştırın.
3. Şehriye ya da pirinç kullanacaksanız ekleyip yumuşayana dek pişirin.
4. Didiklenmiş tavuğu ekleyin, tuz ve karabiberle tatlandırın.

## Terbiye

Yumurta sarısını limon suyuyla bir kâsede çırpın. Kaynayan çorbadan birkaç kepçeyi yavaşça, sürekli çırparak terbiyeye ekleyin; bu, yumurtanın ısıya alışmasını sağlar. Ilınan terbiyeyi çorbaya ekleyin, karıştırın ve bir taşım kaynatıp ocaktan alın. Terbiye eklendikten sonra çorbayı uzun süre kaynatmayın; kesilebilir.

## Servis

Çorbayı kâselere paylaştırın, üzerine karabiber ve isteğe göre kıyılmış maydanoz serpin. Yanına limon dilimi koyun.

## Püf noktaları

- Kemikli tavuk, çorbaya daha yoğun bir tat verir.
- Fazla tavuk suyunu buz kalıplarında dondurup pilav ve sebze yemeklerinde kullanabilirsiniz.

## Haşlanan tavuğu değerlendirmek

Çorbadan artan didiklenmiş tavuğu ertesi gün salata, sandviç ya da pilav üstü olarak kullanabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Terbiye neden kesilir?", a: "Yumurta doğrudan kaynar çorbaya eklendiğinde kesilir. Önce sıcak çorbayla ılıtıp sonra eklemek bunu önler." },
      { q: "Tavuk suyu dondurulabilir mi?", a: "Evet. Soğuyan tavuk suyunu kapalı kaplarda ya da buz kalıplarında dondurup sonra kullanabilirsiniz." },
      { q: "Tavuk çorbası hastalıkta iyi gelir mi?", a: "Pek çok kişi için sıcak ve hafif bir seçenektir. Sağlık durumunuzla ilgili konularda doktorunuza danışın." },
    ],
    services: MUTFAK,
    related: ["mercimek-corbasi-tarifi", "ezogelin-corbasi-tarifi", "yayla-corbasi-tarifi"],
  },
  {
    slug: "ispanak-yemegi-tarifi",
    title: "Ispanak Yemeği Tarifi: Kıymalı ve Pirinçli Ispanak",
    metaTitle: "Ispanak Yemeği Tarifi: Kıymalı ve Zeytinyağlı Ispanak",
    description: "Ispanak yemeği nasıl yapılır? Ispanağı temizleme ve yıkama, kıymalı ve pirinçli versiyonlar, rengini koruma ve yoğurtla servis için ipuçları.",
    audience: "cift",
    keywords: ["ıspanak yemeği tarifi", "kıymalı ıspanak", "pirinçli ıspanak", "zeytinyağlı ıspanak", "kış sebze yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarının sağlıklı ve pratik sebze yemeği: kıymalı ıspanak.",
    body: `Ispanak, kış aylarında bol bulunan ve kısa sürede pişen pratik bir sebzedir. Kıymalı versiyonu doyurucu bir ana yemek, zeytinyağlı ve pirinçli versiyonu ise hafif bir akşam yemeği olur. Yanına bir kâse yoğurt eklendiğinde tam bir öğün hâline gelir.

## Malzemeler (4 kişilik)

- 1 büyük demet ıspanak (ya da 2 orta demet)
- 1 kuru soğan
- Kıymalı için: bir avuç kıyma
- Pirinçli için: 3 yemek kaşığı pirinç
- 1 yemek kaşığı domates salçası
- 3 yemek kaşığı sıvı yağ ya da zeytinyağı
- Tuz, pul biber
- 1 su bardağı sıcak su

## Ispanağı temizleme

Ispanak topraklı bir sebzedir ve iyi yıkanması gerekir. Köklerini kesin, sararmış yaprakları ayıklayın. Geniş bir kapta bol suda yaprakları bekletip elinizle karıştırın, suyu değiştirerek toprak tamamen gidene kadar birkaç kez tekrarlayın. Ardından iri iri doğrayın.

## Pişirme

1. Yağı tencerede ısıtıp ince doğranmış soğanı kavurun.
2. Kıymalı yapacaksanız kıymayı ekleyip suyunu çekene kadar pişirin.
3. Salçayı ekleyip kokusu çıkana kadar kavurun.
4. Pirinçli versiyonda yıkanmış pirinci bu aşamada ekleyin.
5. Doğranmış ıspanağı ekleyin. İlk başta tencere dolu görünür ama ıspanak hızla söner.
6. Sıcak suyu ve tuzu ekleyip kapağı kapalı, kısık ateşte ıspanak ve pirinç yumuşayana dek pişirin.

## Rengini korumak

Ispanağı uzun süre pişirmek rengini koyulaştırır ve tadını ağırlaştırır. Pişer pişmez ocaktan almak, yemeğin taze yeşil rengini korur.

## Servis

Ispanak yemeğini ılık ya da sıcak olarak, üzerine sarımsaklı yoğurt ve pul biberli tereyağı gezdirerek servis edebilirsiniz. Yanına taze ekmek çok yakışır.

## Püf noktaları

- Yumurtalı versiyon için piştikten sonra ıspanağın üzerine yumurta kırıp kapağı kapalı pişirebilirsiniz.
- Ispanak saplarını atmayın; ince doğrayıp yemeğe ekleyebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Ispanak yemeği neden acı olur?", a: "Uzun süre pişirildiğinde ıspanak acımsı bir tat alabilir. Kısa süre pişirip hemen ocaktan alın." },
      { q: "Ispanak nasıl yıkanır?", a: "Bol suda bekletip suyu birkaç kez değiştirerek yıkayın. Toprak tamamen gidene kadar tekrarlayın." },
      { q: "Ispanak yemeği ısıtılarak yenir mi?", a: "Buzdolabında saklanan ıspanak yemeği tekrar ısıtılarak yenebilir. Tazeliği için kısa sürede tüketin." },
    ],
    services: MUTFAK,
    related: ["kuru-fasulye-tarifi", "zeytinyagli-taze-fasulye-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "kadinbudu-kofte-tarifi",
    title: "Kadınbudu Köfte Tarifi: Pirinçli Yumurtaya Bulanmış Köfte",
    metaTitle: "Kadınbudu Köfte Tarifi: Yumuşacık Pirinçli Köfte Nasıl Yapılır?",
    description: "Kadınbudu köfte nasıl yapılır? Kıymanın yarısını kavurma, pirinçli harç, yumurtaya bulayıp kızartma ve dağılmaması için püf noktaları.",
    audience: "cift",
    keywords: ["kadınbudu köfte tarifi", "pirinçli köfte", "yumurtalı köfte", "misafir köftesi", "klasik türk köftesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "İçi yumuşacık, dışı çıtır: saray mutfağından kadınbudu köfte.",
    body: `Kadınbudu köfte, Osmanlı mutfağından günümüze gelen, içi yumuşacık, dışı yumurtaya bulanıp kızartılmış özel bir köftedir. Kıymanın bir kısmının pişirilip bir kısmının çiğ bırakılması ona kendine özgü dokusunu verir. Misafir sofralarında sıradan köftelerden farklı bir lezzet sunmak isteyenler için idealdir.

## Malzemeler (yaklaşık 15 adet)

- Orta boy bir kâse dolusu orta yağlı kıyma
- Yarım su bardağı pirinç
- 1 kuru soğan
- Yarım demet maydanoz
- 1 yumurta (harca)
- 2 yumurta (bulamak için)
- Yarım su bardağı un
- Tuz, karabiber, kimyon
- Kızartmak için sıvı yağ

## Pirinci haşlama

Pirinci yıkayıp bol suda yumuşayana dek haşlayın ve süzün. Soğuması için bir kenara alın.

## Harç

1. Kıymanın yarısını ince doğranmış soğanla birlikte tavada, suyunu salıp çekene kadar kavurun ve soğutun.
2. Kavrulmuş kıymayı, çiğ kıymayı, haşlanmış pirinci, kıyılmış maydanozu, yumurtayı ve baharatları bir kapta birleştirin.
3. Harcı iyice yoğurun. Kıvamı yumuşak ama şekil tutan bir hâlde olmalıdır.

## Şekil verme

Elinizi ıslatarak harçtan yumurta büyüklüğünde parçalar alın ve oval, hafif yassı köfteler şekillendirin.

## Kızartma

1. Köfteleri önce una bulayın.
2. Ardından çırpılmış yumurtaya batırın.
3. Kızgın yağda her iki yüzü altın rengi olana kadar kızartın.
4. Kâğıt havlu serili tabağa alarak fazla yağını süzdürün.

Önceden pişmiş kıyma ve pirinç kullanıldığı için köftelerin içi kısa sürede pişer; amaç dışının kızarması ve yumurta kaplamanın oturmasıdır.

## Servis

Kadınbudu köfteyi sıcak olarak, yanında patates püresi, pilav ya da mevsim salatasıyla servis edin.

## Püf noktaları

- Harç çok yumuşaksa köfteler dağılabilir; az miktarda galeta unu ekleyebilirsiniz.
- Yağın yeterince kızgın olması, yumurta kaplamanın yağ çekmesini önler.

## Önceden hazırlık

Harcı bir gün önceden hazırlayıp buzdolabında bekletebilir, misafir geldiğinde yalnızca kızartma aşamasını yapabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Kadınbudu köfte neden dağılır?", a: "Harç çok yumuşak olduğunda ya da yağ yeterince kızgın olmadığında dağılabilir. Harcı iyice yoğurun ve yağı iyi ısıtın." },
      { q: "Kadınbudu köfte fırında yapılır mı?", a: "Kızartma yerine fırında da pişirilebilir. Doku biraz farklı olur ama daha hafif bir sonuç verir." },
      { q: "Kadınbudu adı nereden gelir?", a: "Köftenin yumuşak ve oval şeklinden geldiği anlatılır. Osmanlı mutfağından günümüze ulaşmış bir yemektir." },
    ],
    services: MUTFAK,
    related: ["izmir-kofte-tarifi", "mercimek-koftesi-tarifi", "hunkar-begendi-tarifi"],
  },
  {
    slug: "dalyan-kofte-tarifi",
    title: "Dalyan Köfte Tarifi: Fırında Yumurtalı ve Sebzeli Köfte",
    metaTitle: "Dalyan Köfte Tarifi: Fırında Kolay Yumurtalı Rulo Köfte",
    description: "Dalyan köfte nasıl yapılır? Kıymalı harcı açma, haşlanmış yumurta ve sebzeli iç, rulo yapma, fırında pişirme ve dilimleyerek servis.",
    audience: "cift",
    keywords: ["dalyan köfte tarifi", "fırında köfte", "rulo köfte", "yumurtalı köfte", "misafir yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dilimlendiğinde şık görünen, fırında kolayca pişen dalyan köfte.",
    body: `Dalyan köfte, içine haşlanmış yumurta, havuç ve bezelye konulan, rulo şeklinde fırında pişirilen bir köftedir. Dilimlendiğinde ortaya çıkan renkli görüntüsüyle misafir sofralarında çok şık durur. Tek tek köfte şekillendirmek zorunda kalmadığınız için kalabalık davetlerde işinizi kolaylaştırır.

## Malzemeler (6 kişilik)

- Orta boy iki kâse dolusu orta yağlı kıyma
- 1 kuru soğan
- 2 dilim bayat ekmek içi
- 1 yumurta (harca)
- Yarım demet maydanoz
- Tuz, karabiber, kimyon
- İç için: 3 haşlanmış yumurta, 1 haşlanmış havuç, yarım su bardağı haşlanmış bezelye
- Üzeri için: 1 yemek kaşığı domates salçası, yarım su bardağı sıcak su, 2 patates (isteğe bağlı)

## Harç

Ekmek içini biraz suyla ıslatıp sıkın. Kıymayı rendelenmiş soğan, ekmek içi, yumurta, kıyılmış maydanoz ve baharatlarla birlikte en az birkaç dakika yoğurun. İyi yoğrulan harç, rulonun dağılmamasını sağlar.

## Rulo yapma

1. Tezgâha streç film serin ve harcı dikdörtgen şeklinde, parmak kalınlığında yayın.
2. Haşlanmış yumurtaları uzunlamasına, ortaya sıra hâlinde dizin.
3. Küp doğranmış havuç ve bezelyeyi yumurtaların çevresine serpin.
4. Streç filmin yardımıyla harcı yumurtaların üzerine kapatarak sıkı bir rulo yapın. Kenarlarını bastırarak kapatın.

## Pişirme

Ruloyu streç filmden ayırarak yağlanmış fırın kabına alın. İsteğe göre çevresine elma dilim patatesler dizin. Salçayı sıcak suyla açıp kabın tabanına dökün. Önceden ısıtılmış fırında, köftenin üzeri kızarıp içi pişene kadar pişirin. Pişerken bir iki kez tabandaki sosla üzerini yağlayabilirsiniz.

## Dilimleme ve servis

Fırından çıkan köfteyi birkaç dakika dinlendirin; sıcakken kesmek dağılmasına neden olabilir. Keskin bir bıçakla kalın dilimler hâlinde kesin. Pilav ya da püre ile servis edin.

## Püf noktaları

- Yumurtaları iyi soğutmak, kabuklarının kolay soyulmasını ve şekillerinin korunmasını sağlar.
- Harca bir yemek kaşığı galeta unu eklemek kıvamı sıkılaştırır.

${NOT_TARIF}`,
    faq: [
      { q: "Dalyan köfte neden dağılır?", a: "Harç yeterince yoğrulmadığında ya da rulo sıcakken kesildiğinde dağılır. Harcı iyice yoğurup köfteyi dinlendirdikten sonra kesin." },
      { q: "Dalyan köfte önceden hazırlanabilir mi?", a: "Rulo hâline getirilmiş çiğ köfte buzdolabında birkaç saat bekletilebilir. Pişirmeden hemen önce fırına verin." },
      { q: "Dalyan köftenin içine ne konur?", a: "Geleneksel olarak haşlanmış yumurta, havuç ve bezelye konur. Kaşar peyniri de eklenebilir." },
    ],
    services: MUTFAK,
    related: ["kadinbudu-kofte-tarifi", "izmir-kofte-tarifi", "firinda-tavuk-ve-patates-tarifi"],
  },
  {
    slug: "etsiz-cig-kofte-tarifi",
    title: "Etsiz Çiğ Köfte Tarifi: Evde Yoğurarak Bulgurlu Çiğ Köfte",
    metaTitle: "Etsiz Çiğ Köfte Tarifi: Evde Çiğ Köfte Nasıl Yoğrulur?",
    description: "Evde etsiz çiğ köfte nasıl yapılır? İnce bulgur, isot ve salça ile yoğurma, kıvam ayarı, marul ve nar ekşisiyle dürüm servis için tarif.",
    audience: "cift",
    keywords: ["etsiz çiğ köfte tarifi", "evde çiğ köfte", "bulgurlu çiğ köfte", "isotlu çiğ köfte", "arkadaş ikramı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Arkadaş toplantılarının vazgeçilmezi: evde yoğrulan etsiz çiğ köfte.",
    body: `Etsiz çiğ köfte, ince bulgurun baharatlar ve salçayla uzun süre yoğrulmasıyla hazırlanır. Arkadaş toplantıları, maç akşamları ve kalabalık sohbetlerin en sevilen ikramlarından biridir. Yoğurma işi emek ister; bu yüzden çiftlerin birlikte, sohbet ederek hazırlaması geleneğe de uygundur.

## Malzemeler (kalabalık bir tepsi)

- 2 su bardağı çiğ köftelik ince bulgur
- 1 su bardağı sıcak su
- 2 yemek kaşığı biber salçası
- 1 yemek kaşığı domates salçası
- 2 yemek kaşığı isot ya da pul biber
- 1 kuru soğan ve 3 diş sarımsak (isteğe bağlı)
- 1 tatlı kaşığı kimyon, karabiber, tuz
- 3 yemek kaşığı nar ekşisi
- Yarım su bardağı zeytinyağı
- 1 demet maydanoz, 5-6 dal taze soğan
- Servis için marul, limon, nar ekşisi

## Bulguru hazırlama

Bulguru geniş bir kaba alın, sıcak suyu ekleyip karıştırın ve üzerini örterek bulgur suyu çekene kadar bekletin.

## Yoğurma

1. Bulgura salçaları, isot, baharatlar ve tuzu ekleyin.
2. Soğan ve sarımsak kullanacaksanız rendeleyip ekleyin.
3. Eldiven takarak karışımı avuç içiyle bastırarak uzun süre yoğurun. Yoğurdukça bulgur yumuşar ve harç birbirine bağlanır.
4. Kıvam sertleşirse elinizi hafifçe suyla ıslatarak yoğurmaya devam edin.
5. Nar ekşisi ve zeytinyağını ekleyip birkaç dakika daha yoğurun.
6. İnce kıyılmış maydanoz ve taze soğanı en son ekleyin ve harcın içine dağıtın.

## Şekil verme

Harçtan küçük parçalar alıp avucunuzda sıkarak parmak izli klasik şeklini verin. Servis tabağına dizin.

## Servis

Çiğ köfteleri marul yaprakları, limon dilimleri ve nar ekşisi ile servis edin. Lavaş ekmeğiyle dürüm yaparak da sunabilirsiniz. Yanına ayran ya da şalgam iyi gider.

## Püf noktaları

- Yoğurma süresi, çiğ köftenin kıvamını belirleyen en önemli adımdır; acele etmeyin.
- Acı seviyesini isot ve biber salçasının oranıyla ayarlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Çiğ köfte neden dağılır?", a: "Yeterince yoğrulmadığında bulgur birbirine bağlanmaz. Uzun süre yoğurmak ve gerekirse az su eklemek dağılmayı önler." },
      { q: "Etsiz çiğ köfte kaç gün saklanır?", a: "Buzdolabında kapalı kapta kısa süre saklanabilir. Yeşillikler eklendiyse tazeliği daha çabuk kaybolur." },
      { q: "Çiğ köfte makinesiz yoğrulur mu?", a: "Evet. Geleneksel olarak elle yoğrulur. Süre uzun olsa da sonuç oldukça lezzetlidir." },
    ],
    services: MUTFAK,
    related: ["mercimek-koftesi-tarifi", "kisir-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "ev-yapimi-lahmacun-tarifi",
    title: "Ev Yapımı Lahmacun Tarifi: İnce Hamurlu Fırın Lahmacunu",
    metaTitle: "Ev Yapımı Lahmacun Tarifi: Evde Çıtır Lahmacun Nasıl Yapılır?",
    description: "Evde lahmacun nasıl yapılır? İnce açılan mayasız hamur, kıymalı iç harç, ev fırınında çıtır pişirme ve maydanoz, limonla servis için tarif.",
    audience: "cift",
    keywords: ["ev yapımı lahmacun", "evde lahmacun tarifi", "lahmacun harcı", "fırında lahmacun", "ince hamur"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hafta sonu sofralarının sevilen lezzeti lahmacunu evde yapın.",
    body: `Lahmacun, ince açılmış hamurun üzerine yayılan kıymalı harçla yapılan ve genellikle dürüm şeklinde yenen bir lezzettir. Ev fırınında taş fırın kadar çıtır olmasa da doğru teknikle oldukça başarılı lahmacunlar çıkarmak mümkündür. Arkadaş akşamlarında birlikte hazırlamak için de keyifli bir tariftir.

## Hamur malzemeleri (8-10 adet)

- 3 su bardağı un
- 1 su bardağı ılık su
- 1 tatlı kaşığı tuz
- 1 çay kaşığı kuru maya (isteğe bağlı, daha yumuşak hamur için)
- 2 yemek kaşığı sıvı yağ

## İç harç

- Orta boy bir kâse dolusu yağlı kıyma
- 1 kuru soğan, 2 domates, 2 sivri biber, 1 kırmızı biber
- Yarım demet maydanoz, 2 diş sarımsak
- 1 yemek kaşığı biber salçası, 1 yemek kaşığı domates salçası
- Tuz, karabiber, pul biber, isot

Sebzeleri robotta ya da bıçakla çok ince doğrayın. Kıyma, salçalar ve baharatlarla iyice yoğurun. Domateslerin suyunu süzmek harcın sulanmasını önler.

## Hamur

Un, tuz, maya, su ve yağı yoğurup pürüzsüz bir hamur elde edin. Üzerini örterek kısa bir süre dinlendirin. Hamuru bezelere ayırın.

## Açma ve harç yayma

Her bezeyi merdaneyle olabildiğince ince, yuvarlak ya da oval şekilde açın. Harcı elinizi ıslatarak hamurun üzerine ince bir tabaka hâlinde, kenarlara kadar yayın. Kalın harç, hamurun pişmesini zorlaştırır.

## Pişirme

Fırını en yüksek ısıya ayarlayıp iyice ısıtın. Fırın tepsisini de önceden ısıtmak tabanın çıtır olmasına yardımcı olur. Lahmacunu sıcak tepsiye alıp fırının alt rafında, kenarları kızarıp harç pişene kadar kısa süre pişirin. Fırından çıkanları üst üste koyarak bekletmek hamurun yumuşamasını sağlar.

## Servis

Lahmacunun üzerine maydanoz, soğan, domates ve limon sıkarak dürüm yapın. Yanına ayran çok yakışır.

${NOT_TARIF}`,
    faq: [
      { q: "Evde lahmacun neden kuru olur?", a: "Uzun süre pişirmek hamuru kurutur. Yüksek ısıda kısa sürede pişirip üst üste koyarak bekletmek yumuşaklığı korur." },
      { q: "Lahmacun hamuru mayalı mı olur?", a: "Geleneksel olarak mayasız yapılır. Az miktarda maya hamuru daha yumuşak ve kolay açılır hâle getirir." },
      { q: "Lahmacun dondurulabilir mi?", a: "Pişmiş lahmacunlar arasına yağlı kâğıt koyarak dondurulabilir. Tavada ya da fırında ısıtarak tüketebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-pide-tarifi", "etsiz-cig-kofte-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "cacik-tarifi",
    title: "Cacık Tarifi: Salatalıklı ve Naneli Ferah Cacık",
    metaTitle: "Cacık Tarifi: Yoğurtlu Salatalık Cacık Nasıl Yapılır?",
    description: "Cacık nasıl yapılır? Yoğurt kıvamı, salatalık doğrama ya da rendeleme, sarımsak ve nane, buzla servis ve meze olarak koyu cacık hazırlama.",
    audience: "cift",
    keywords: ["cacık tarifi", "salatalıklı cacık", "naneli cacık", "yoğurtlu meze", "yaz ikramı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz sofralarının en ferah eşlikçisi, birkaç dakikada hazır cacık.",
    body: `Cacık, yoğurt, salatalık ve sarımsakla hazırlanan, yaz sofralarının en ferah eşlikçisidir. Köfteden pilava, kuru fasulyeden börekte kadar pek çok yemeğin yanına yakışır. Birkaç dakikada hazırlandığı için beklenmedik misafirlerde de kurtarıcıdır. Sulu versiyonu içecek gibi, koyu versiyonu ise meze olarak sunulur.

## Malzemeler (4 kişilik)

- 3 su bardağı yoğurt
- 2 orta boy salatalık
- 1-2 diş sarımsak
- 1 tatlı kaşığı kuru nane ya da birkaç dal taze nane veya dereotu
- 2 yemek kaşığı zeytinyağı
- Tuz
- Soğuk su ve buz (sulu cacık için)

## Salatalığı hazırlama

Salatalıkları yıkayın; kabukları ince ise soymadan, kalınsa alacalı soyarak kullanın. Küçük küp doğramak cacığa çıtır bir doku verir. Rendelemek ise daha yumuşak ve homojen bir kıvam sağlar; rendelediyseniz suyunu hafifçe sıkın, aksi hâlde cacık sulanır.

## Sulu cacık

1. Yoğurdu bir kapta pürüzsüz olana kadar çırpın.
2. Ezilmiş sarımsak ve tuzu ekleyin.
3. İstediğiniz kıvama gelene kadar soğuk suyla açın.
4. Salatalıkları ve naneyi ekleyip karıştırın.
5. Servis kâselerine paylaştırıp üzerine birkaç buz küpü ve zeytinyağı gezdirin.

## Koyu meze cacık

Süzme yoğurt kullanın ve su eklemeyin. Rendelenmiş ve suyu iyice sıkılmış salatalığı, sarımsak ve dereotuyla karıştırın. Üzerine zeytinyağı gezdirip meze tabağında servis edin. Bu versiyon, meze sofralarında haydari ve şakşukanın yanında çok yakışır.

## Servis önerileri

Cacığı servisten hemen önce hazırlamak tazeliğini korur. Bekledikçe salatalık su salar ve kıvam değişir. Yaz düğünlerinde ve kalabalık sofralarda büyük bir kâsede kepçeyle servis etmek pratik bir çözümdür.

## Püf noktaları

- Sarımsağı tuzla ezmek tadının yoğurda daha iyi dağılmasını sağlar.
- Taze nane ya da dereotu cacığa daha canlı bir aroma katar.

${NOT_TARIF}`,
    faq: [
      { q: "Cacık neden sulanır?", a: "Salatalığın bekledikçe su salması cacığı sulandırır. Servise yakın hazırlamak ya da rendelenmiş salatalığın suyunu sıkmak bunu önler." },
      { q: "Cacık ile tzatziki aynı mı?", a: "Benzer malzemelerle yapılır. Tzatziki genellikle daha koyu olur; koyu meze cacık ona yakındır." },
      { q: "Cacık önceden hazırlanabilir mi?", a: "Yoğurtlu karışım önceden hazırlanabilir. Salatalığı servisten hemen önce eklemek daha iyi sonuç verir." },
    ],
    services: MUTFAK,
    related: ["haydari-tarifi", "saksuka-tarifi", "yaz-dugunu-ikramlari"],
  },
  {
    slug: "acili-ezme-tarifi",
    title: "Acılı Ezme Tarifi: Kebapçı Usulü Domates Biber Ezmesi",
    metaTitle: "Acılı Ezme Tarifi: Kebapçı Usulü Ezme Nasıl Yapılır?",
    description: "Kebapçı usulü acılı ezme nasıl yapılır? Domates, biber ve soğanı ince kıyma, nar ekşisi, isot ve zeytinyağıyla tatlandırma, sulanmaması için ipuçları.",
    audience: "cift",
    keywords: ["acılı ezme tarifi", "kebapçı ezmesi", "domates biber ezmesi", "acılı meze", "mangal mezeleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mangal ve kebap sofralarının vazgeçilmez mezesi acılı ezme.",
    body: `Acılı ezme, ince kıyılmış domates, biber ve soğanın nar ekşisi ve baharatlarla buluştuğu, kebap ve mangal sofralarının vazgeçilmez mezesidir. Hazırlaması kolaydır ama asıl püf noktası sebzeleri bıçakla çok ince kıymak ve suyunu iyi süzmektir. Arkadaşlarla yapılan mangal akşamlarında sofraya renk katar.

## Malzemeler (4-6 kişilik)

- 3 orta boy domates
- 2 sivri biber
- 1 kırmızı kapya biber
- 1 küçük kuru soğan
- Yarım demet maydanoz
- Birkaç dal taze nane (isteğe bağlı)
- 1 yemek kaşığı biber salçası
- 2 yemek kaşığı nar ekşisi
- 3 yemek kaşığı zeytinyağı
- 1 tatlı kaşığı isot ya da pul biber
- Tuz, bir tutam sumak

## Sebzeleri hazırlama

Domateslerin kabuğunu soyun ve çekirdekli sulu kısımlarını ayırın. Biberlerin çekirdeklerini temizleyin. Soğanı ince doğrayıp tuzla ovun ve birkaç dakika sonra yıkayıp süzün; bu, sert kokusunu yumuşatır.

## Kıyma tekniği

Kebapçı ezmesinin dokusu, sebzelerin geniş bir kesme tahtasında, büyük ve keskin bir bıçakla çok ince kıyılmasıyla elde edilir.

1. Önce biberleri ve soğanı ince ince kıyın.
2. Domatesleri ekleyip birlikte kıymaya devam edin.
3. Maydanoz ve naneyi ekleyip tüm karışımı birkaç dakika daha kıyın.

Robot kullanacaksanız kısa aralıklarla çalıştırın; aksi hâlde sebzeler püreye dönüşür ve ezme sulanır.

## Tatlandırma

Kıyılmış sebzeleri bir süzgece alıp fazla suyunu süzdürün. Ardından bir kaba alıp biber salçası, nar ekşisi, zeytinyağı, isot, tuz ve sumakla karıştırın. Buzdolabında kısa süre dinlendirmek tatların birleşmesini sağlar.

## Servis

Acılı ezmeyi meze tabağında, üzerine biraz daha zeytinyağı ve nane yaprağı ekleyerek servis edin. Kebap, köfte, lahmacun ya da sıcak lavaşla çok yakışır.

## Püf noktaları

- Acı seviyesini biber türü ve isot miktarıyla ayarlayın.
- Ezmeyi servise yakın hazırlamak sulanmasını önler.

${NOT_TARIF}`,
    faq: [
      { q: "Acılı ezme neden sulanır?", a: "Domatesin çekirdekli kısmı ve robotta fazla çekmek ezmeyi sulandırır. Çekirdekleri ayırıp bıçakla kıymak ve süzmek sulanmayı önler." },
      { q: "Acılı ezme kaç gün saklanır?", a: "Buzdolabında kapalı kapta kısa süre saklanabilir. En lezzetli hâli taze hazırlandığı gündür." },
      { q: "Nar ekşisi yerine ne kullanılır?", a: "Limon suyu ile bir miktar şeker karışımı kullanılabilir. Tat biraz farklı olur." },
    ],
    services: MUTFAK,
    related: ["etsiz-cig-kofte-tarifi", "ev-yapimi-lahmacun-tarifi", "haydari-tarifi"],
  },
  {
    slug: "zeytinyagli-enginar-tarifi",
    title: "Zeytinyağlı Enginar Tarifi: Bahar Sofrasının İncisi",
    metaTitle: "Zeytinyağlı Enginar Tarifi: Enginar Nasıl Temizlenir ve Pişirilir?",
    description: "Zeytinyağlı enginar nasıl yapılır? Enginarı temizleme ve kararmasını önleme, bezelye, havuç ve patatesle pişirme, dereotuyla soğuk servis.",
    audience: "cift",
    keywords: ["zeytinyağlı enginar tarifi", "enginar nasıl temizlenir", "enginar yemeği", "bahar zeytinyağlıları", "zeytinyağlı yemekler"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bahar sofralarının zarif zeytinyağlısı: dereotlu, sebzeli enginar.",
    body: `Zeytinyağlı enginar, baharın gelişini müjdeleyen zarif bir yemektir. Ege ve İstanbul mutfağında özellikle sevilir. Soğuk servis edildiği için davet öncesi hazırlanabilir ve sofraya bir restoran şıklığı katar. Enginarı temizlemek ilk başta zor görünse de birkaç denemede kolaylaşır.

## Malzemeler (4 kişilik)

- 4-6 adet enginar (ya da temizlenmiş hazır enginar çanağı)
- 1 havuç
- 1 patates
- Yarım su bardağı bezelye
- 6-8 adet arpacık soğan ya da 1 kuru soğan
- Yarım su bardağı zeytinyağı
- 1 limon
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı un
- Yarım demet dereotu
- Tuz, sıcak su

## Enginarı temizleme

Enginar kesildiği anda kararmaya başlar. Bu yüzden önce geniş bir kaba su, limon suyu ve bir tatlı kaşığı un koyarak karışım hazırlayın.

1. Enginarın sert dış yapraklarını, yumuşak açık renkli yapraklara ulaşana kadar koparın.
2. Üst kısmını keskin bir bıçakla kesin.
3. Sapını kısaltıp dış kabuğunu soyun.
4. Bir kaşıkla ortadaki tüylü kısmı kazıyarak çıkarın.
5. Temizlediğiniz her enginarı hemen limonlu suya bırakın ve üzerine limon sürün.

## Pişirme

1. Zeytinyağını geniş bir tencerede ısıtıp arpacık soğanları hafifçe kavurun.
2. Küp doğranmış havuç ve patatesi ekleyip birkaç dakika çevirin.
3. Enginarları çanak kısmı yukarı gelecek şekilde tencereye dizin, sebzeleri içlerine ve aralarına yerleştirin.
4. Bezelyeyi ekleyin.
5. Şeker, tuz, yarım limonun suyu ve sebzelerin yarısına gelecek kadar sıcak suyu ekleyin.
6. Üzerine yağlı kâğıt ya da ters bir tabak kapatıp kısık ateşte enginarlar yumuşayana dek pişirin.

## Servis

Enginarları tencerede soğumaya bırakın; zeytinyağlılar kendi tenceresinde soğurken lezzetini alır. Servis tabağına alıp üzerine bol kıyılmış dereotu serpin.

## Püf noktaları

- Zeytinyağlıları kendi tenceresinde soğutmak sebzelerin dağılmasını önler.
- Enginar sapları da soyulup küp doğranarak yemeğe eklenebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Enginar neden kararır?", a: "Kesilen enginar hava ile temas edince kararır. Hemen limonlu ve unlu suya bırakmak kararmayı önler." },
      { q: "Hazır enginar çanağı kullanılabilir mi?", a: "Evet. Temizlenmiş enginar çanakları zamandan tasarruf sağlar; pişme süresi biraz daha kısa olabilir." },
      { q: "Zeytinyağlı enginar sıcak yenir mi?", a: "Geleneksel olarak soğuk ya da oda sıcaklığında servis edilir." },
    ],
    services: MUTFAK,
    related: ["zeytinyagli-taze-fasulye-tarifi", "imam-bayildi-tarifi", "yaprak-sarma-tarifi"],
  },
  {
    slug: "kabak-tatlisi-tarifi",
    title: "Kabak Tatlısı Tarifi: Tahinli ve Cevizli Balkabağı Tatlısı",
    metaTitle: "Kabak Tatlısı Tarifi: Şerbetsiz Balkabağı Tatlısı Nasıl Yapılır?",
    description: "Kabak tatlısı nasıl yapılır? Balkabağını kesme, şekerle bekletme, kendi suyunda pişirme, tahin ve cevizle servis ve kıvamın tutturulması.",
    audience: "cift",
    keywords: ["kabak tatlısı tarifi", "balkabağı tatlısı", "tahinli kabak tatlısı", "sonbahar tatlıları", "kolay tatlı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sonbahar ve kış sofralarının hafif tatlısı: tahinli, cevizli kabak tatlısı.",
    body: `Kabak tatlısı, balkabağının şekerle birlikte kendi suyunda pişirilmesiyle yapılan, sonbahar ve kış aylarının en sevilen tatlılarından biridir. Şerbet hazırlamak gerekmez, fırına da ihtiyaç duymaz. Tahin ve ceviz ile servis edildiğinde hem görünüşü hem tadıyla misafir sofralarına yakışır.

## Malzemeler (6 kişilik)

- Orta boy bir balkabağının yarısı
- 1,5 su bardağı toz şeker
- Yarım su bardağı su (gerekirse)
- Servis için: tahin, dövülmüş ceviz, isteğe göre kaymak

## Kabağı hazırlama

Balkabağının kabuğunu keskin bir bıçakla soyun ve çekirdekli lifli kısmını kaşıkla temizleyin. Kabağı parmak kalınlığında, eşit büyüklükte dilimlere ya da kare parçalara kesin. Eşit kesmek, tüm parçaların aynı sürede pişmesini sağlar.

## Şekerle bekletme

Kabak dilimlerini geniş bir tencereye yan yana dizin. Aralarına ve üzerlerine şekeri eşit şekilde serpin. Tencerenin kapağını kapatıp birkaç saat, mümkünse bir gece bekletin. Bu sürede kabak şekerle birlikte suyunu salar ve kendi şerbetini oluşturur.

## Pişirme

1. Tencereyi kapağı kapalı olarak kısık ateşe alın.
2. Kabak yeterince su salmadıysa yarım su bardağı su ekleyin.
3. Ara ara tencereyi sallayarak, kabakları kırmadan pişirin. Kaşıkla karıştırmak dilimleri dağıtabilir.
4. Kabaklar yumuşayıp şerbetini çekene ve parlak bir görünüm alana kadar pişirin.

## Soğutma ve servis

Kabak tatlısını tencerede soğumaya bırakın, ardından servis tabağına alın. Buzdolabında dinlendirildiğinde daha lezzetli olur. Servis ederken üzerine tahin gezdirin ve dövülmüş ceviz serpin. İsterseniz yanına bir kaşık kaymak koyabilirsiniz.

## Püf noktaları

- Balkabağının olgun ve tatlı olması, daha az şeker kullanmanıza imkân verir.
- Fazla pişirmek kabağı lapa hâline getirir; yumuşayınca ocaktan alın.
- Kabak suyunu yeterince salmadıysa bekletme süresini uzatın.

## Kabak çekirdeklerini değerlendirmek

Temizlerken çıkan çekirdekleri yıkayıp kurutun, az tuzla fırında kavurarak çerez olarak tüketebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Kabak tatlısı neden sert kalır?", a: "Yeterince pişmediğinde ya da şekerle yeterince bekletilmediğinde sert kalabilir. Bekletme süresini uzatıp kısık ateşte pişirin." },
      { q: "Kabak tatlısına su eklenir mi?", a: "Kabak genellikle kendi suyunu salar. Yeterli su çıkmazsa az miktarda su ekleyebilirsiniz." },
      { q: "Kabak tatlısı kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir. Tahin ve cevizi servisten hemen önce ekleyin." },
    ],
    services: MUTFAK,
    related: ["ayva-tatlisi-tarifi", "asure-tarifi", "sutlac-tarifi"],
  },
  {
    slug: "ayva-tatlisi-tarifi",
    title: "Ayva Tatlısı Tarifi: Kaymaklı ve Karanfilli Ayva Tatlısı",
    metaTitle: "Ayva Tatlısı Tarifi: Tencerede Kırmızı Renkli Ayva Tatlısı",
    description: "Ayva tatlısı nasıl yapılır? Ayvayı ikiye bölme, çekirdekleriyle pişirerek kırmızı renk elde etme, karanfil aroması ve kaymakla servis için tarif.",
    audience: "cift",
    keywords: ["ayva tatlısı tarifi", "kaymaklı ayva tatlısı", "tencerede ayva tatlısı", "kış tatlıları", "meyve tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarının zarif meyve tatlısı: kırmızı renkli, kaymaklı ayva tatlısı.",
    body: `Ayva tatlısı, kış aylarının en zarif meyve tatlılarından biridir. Uzun süre kısık ateşte pişen ayvanın aldığı derin kırmızı renk ve üzerine konan kaymak, sofrada göz alıcı bir görüntü oluşturur. Bir gün önceden hazırlanabilmesi, misafir hazırlığında rahatlık sağlar.

## Malzemeler (4 kişilik)

- 2 adet büyük ayva
- 1 su bardağı toz şeker
- 2 su bardağı su
- 4-5 adet karanfil
- Yarım limonun suyu
- Servis için kaymak ve dövülmüş ceviz ya da antep fıstığı

## Ayvaları hazırlama

Ayvaları yıkayıp tüylerini bir bezle silin. Kabuklarını soyun ama atmayın. Ayvaları ikiye bölün ve çekirdek yataklarını bir kaşıkla oyarak çıkarın. Çekirdekleri de saklayın; tatlının kırmızı rengini almasına yardımcı olurlar.

## Pişirme

1. Geniş bir tencerenin tabanına ayva kabuklarını serin.
2. Ayva yarımlarını oyuk kısımları yukarı gelecek şekilde kabukların üzerine dizin.
3. Oyukların içine biraz şeker koyun ve kalan şekeri çevresine serpin.
4. Karanfilleri ve ayva çekirdeklerini tencereye ekleyin.
5. Suyu kenardan dökün ve tencerenin kapağını kapatın.
6. Kısık ateşte, ayvalar yumuşayıp kırmızımsı bir renk alana kadar pişirin. Bu süre ayvanın büyüklüğüne göre uzun olabilir; acele etmeyin.
7. Son aşamada limon suyunu ekleyin ve şerbet koyulaşana dek pişirmeye devam edin.

## Renk konusunda

Ayva tatlısının kırmızı rengi, uzun ve kısık ateşte pişirme ile çekirdeklerin etkisinden gelir. Bazı tariflerde renk için az miktarda gıda boyası ya da vişne suyu kullanılsa da sabırla pişirilen ayva doğal olarak güzel bir renk alır.

## Servis

Ayvaları soğumaya bırakın ve şerbetiyle birlikte servis tabağına alın. Oyukların içine bir kaşık kaymak koyun ve üzerine dövülmüş ceviz ya da fıstık serpin.

## Püf noktaları

- Ayvaların kararmaması için soyduktan sonra limonlu suya bırakabilirsiniz.
- Şerbet çok koyulaşırsa biraz sıcak su ekleyin.

${NOT_TARIF}`,
    faq: [
      { q: "Ayva tatlısı neden kırmızı olmaz?", a: "Kısa sürede ya da yüksek ateşte pişirildiğinde renk açık kalır. Kısık ateşte uzun süre ve çekirdekleriyle pişirmek rengi koyulaştırır." },
      { q: "Ayva tatlısı fırında yapılır mı?", a: "Evet. Fırında da pişirilebilir. Tencere yöntemi ise daha kontrollü bir şerbet kıvamı sağlar." },
      { q: "Kaymak yerine ne kullanılır?", a: "Dondurma, krema ya da süzme yoğurt da iyi bir eşlikçi olur." },
    ],
    services: MUTFAK,
    related: ["kabak-tatlisi-tarifi", "kazandibi-tarifi", "asure-tarifi"],
  },
];
