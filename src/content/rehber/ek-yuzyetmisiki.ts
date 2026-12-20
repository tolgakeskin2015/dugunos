import type { Guide } from "./types";

/** 172. dalga: kahvaltılık ve atıştırmalıklar — sucuklu yumurta, kuymak, yumurta haşlama, yulaf lapası, granola, fırında patates, patlamış mısır, kaşarlı mantar, kanepe, sandviç, tuzlu kek, acuka. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZYETMISIKI: Guide[] = [
  {
    slug: "sucuklu-yumurta-tarifi",
    title: "Sucuklu Yumurta Tarifi: Sahanda Pazar Kahvaltısı",
    metaTitle: "Sucuklu Yumurta Tarifi: Sucuk Yağı Yakmadan Sahanda Yumurta",
    description: "Sucuklu yumurta nasıl yapılır? Sucuğu doğrama ve yağını salmasını sağlama, yumurtayı kırma zamanı, sarısını akışkan bırakma, bakır sahan ve servis önerileri.",
    audience: "cift",
    keywords: ["sucuklu yumurta tarifi", "sahanda sucuklu yumurta", "pazar kahvaltısı", "sucuklu yumurta nasıl yapılır", "kahvaltı tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Pazar kahvaltılarının klasiği: sahanda sucuklu yumurta.",
    body: `Sucuklu yumurta, Türk kahvaltısının en sevilen sıcak tabaklarından biridir. Özellikle pazar sabahları, demli çay ve taze ekmekle birlikte sofraya gelen sucuklu yumurta, birkaç dakikada hazırlanır. Lezzetin sırrı, sucuğun yağını yanmadan salması ve yumurtanın tam kıvamında pişirilmesidir.

## Malzemeler (2 kişilik)

- Yarım halka sucuk
- 4 yumurta
- 1 tatlı kaşığı tereyağı (isteğe bağlı)
- Pul biber
- Tuz (sucuk tuzlu olduğu için az)

## Sucuğu hazırlama

Sucuğun dış zarını soyun ve ince halkalar ya da yarım ay şeklinde doğrayın. İnce doğranan sucuk daha çabuk yağını salar ve kıtır olur. Bazı sucuklar çok yağlı, bazıları daha kuru olabilir; kuru bir sucuk kullanıyorsanız tavaya biraz tereyağı eklemek iyi olur.

## Pişirme

1. Sahanı ya da küçük bir tavayı orta ateşte ısıtın.
2. Sucukları ekleyip yağlarını salıp hafif kızarana kadar çevirin.
3. Sucuklar kızardığında yumurtaları aralara kırın.
4. Ateşi kısın ve yumurta beyazı pişene kadar bekleyin.
5. Sarıların akışkan kalmasını istiyorsanız kapak kapatmadan pişirin; sarıların üstünün de pişmesini istiyorsanız tavanın kapağını kısa süre kapatın.

Yüksek ateş sucuğu yakar ve acı bir tat bırakır.

## Tuz ve baharat

Sucuk zaten tuzlu ve baharatlı olduğu için yumurtaya çok az tuz eklemek ya da hiç eklememek yeterlidir. Servis ederken üzerine pul biber serpebilirsiniz. Kekik ve kimyon da tercih edilen baharatlardandır.

## Farklı versiyonlar

Sucuklu yumurtayı çırpılmış yumurtayla da yapabilirsiniz; bu durumda yumurtaları sucukların üzerine döküp karıştırarak pişirin. Kaşar sevenler yumurtayı kırdıktan sonra üzerine rendelenmiş kaşar serpip kapağı kapatarak eritebilir. Domates ve biber ekleyerek sucuklu menemen de hazırlanabilir.

## Servis

Sucuklu yumurtayı sahanında, sıcak olarak sofraya getirin. Yanına taze ekmek, domates, salatalık, peynir ve zeytin ile tam bir kahvaltı sofrası oluşturabilirsiniz. Ekmeği sucuk yağına banmak bu kahvaltının en sevilen anlarındandır.

${NOT_TARIF}`,
    faq: [
      { q: "Sucuklu yumurtaya yağ konur mu?", a: "Sucuk yağlıysa gerek yoktur. Kuru sucuklarda biraz tereyağı eklenebilir." },
      { q: "Sucuk neden acı olur?", a: "Yüksek ateşte yandığında acı bir tat verir." },
      { q: "Sucuklu yumurtaya tuz konur mu?", a: "Sucuk tuzlu olduğu için çok az ya da hiç tuz eklenmez." },
    ],
    services: MUTFAK,
    related: ["menemen-tarifi", "kahvalti-sofrasi-hazirlama", "cilbir-tarifi"],
  },
  {
    slug: "kuymak-tarifi",
    title: "Kuymak Tarifi: Karadeniz Usulü Uzayan Mıhlama",
    metaTitle: "Kuymak (Mıhlama) Tarifi: Peyniri Uzayan Karadeniz Kahvaltısı",
    description: "Karadeniz usulü kuymak nasıl yapılır? Mısır unu kavurma, tereyağı ve su oranı, uzayan peynir seçimi, peynirin yağ salması ve sıcak servis için ipuçları.",
    audience: "cift",
    keywords: ["kuymak tarifi", "mıhlama tarifi", "karadeniz kahvaltısı", "uzayan peynirli mıhlama", "mısır unlu kahvaltı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Peyniri ipek gibi uzayan Karadeniz kahvaltısı: kuymak.",
    body: `Kuymak ya da Karadeniz'in bazı bölgelerinde bilinen adıyla mıhlama, mısır unu, tereyağı ve eriyen peynirle hazırlanan, sıcak servis edilen doyurucu bir kahvaltı yemeğidir. Kaşıkla aldığınızda peynirin ipek gibi uzaması, iyi bir kuymağın işaretidir. Yayla kahvaltılarının ve kış sabahlarının vazgeçilmezidir.

## Malzemeler (2-3 kişilik)

- 3 yemek kaşığı tereyağı
- 3 yemek kaşığı mısır unu
- 1,5 su bardağı su
- 1 su bardağı rendelenmiş tel peyniri, çeçil, kolot ya da taze kaşar
- Tuz (peynirin tuzuna göre)

## Peynir seçimi

Kuymağın uzaması için eriyen ve uzayan peynirler kullanılmalıdır. Karadeniz'de bunun için kolot peyniri, telli peynir ya da çeçil tercih edilir. Bulamazsanız taze kaşar iyi bir alternatiftir. Eski kaşar ve tuzlu beyaz peynir yeterince uzamaz. Peyniri rendelemek ya da küçük doğramak erimeyi kolaylaştırır.

## Mısır ununu kavurma

1. Sahanı ya da küçük bir tavayı kısık ateşe alın ve tereyağını eritin.
2. Mısır ununu ekleyip sürekli karıştırarak kavurun.
3. Un kokusu çıkıp hafif renk değiştirmeye başlayınca suyu ekleyin.

Mısır ununu iyice kavurmak, kuymağın çiğ un tadı vermemesini sağlar.

## Pişirme

Suyu ekledikten sonra karışımı sürekli karıştırarak koyulaşana kadar pişirin. Kıvam hafif akışkan bir lapa gibi olmalıdır. Rendelenmiş peyniri ekleyin ve karıştırmadan erimesini bekleyin. Peynir eriyip uzamaya başlayınca karıştırın. Bir süre sonra tereyağı kenarlardan ayrılarak yüzeye çıkar; bu, kuymağın hazır olduğunun işaretidir.

## Kıvam sorunları

Kuymak sulu kalırsa biraz daha pişirin; çok koyulaşırsa az sıcak su ekleyin. Peynirin uzamaması genellikle peynirin türünden kaynaklanır. Kuymak soğudukça sertleşir, bu yüzden servis anında hazırlamak en iyisidir.

## Servis

Kuymağı sahanında sıcak olarak, taze mısır ekmeği ya da köy ekmeğiyle servis edin. Ekmek parçalarını kuymağa batırarak yemek gelenektir. Yanına demli çay, turşu ve yeşillik çok yakışır. Kalabalık kahvaltılarda birkaç sahanda ayrı ayrı hazırlamak, herkesin sıcak yemesini sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Kuymak neden uzamaz?", a: "Uzamayan peynir kullanıldığında kuymak uzamaz. Kolot, çeçil ya da taze kaşar tercih edin." },
      { q: "Kuymak ile mıhlama aynı mı?", a: "Bölgeye göre adı değişir; temelde benzer şekilde hazırlanır." },
      { q: "Kuymak hangi unla yapılır?", a: "Geleneksel olarak mısır unuyla yapılır." },
    ],
    services: MUTFAK,
    related: ["misir-ekmegi-tarifi", "karadeniz-yayla-balayi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "yumurta-nasil-haslanir",
    title: "Yumurta Nasıl Haşlanır? Rafadan, Kayısı ve Tam Pişmiş",
    metaTitle: "Yumurta Kaç Dakikada Haşlanır? Rafadan, Kayısı, Katı Kıvam",
    description: "Yumurta nasıl haşlanır? Rafadan, kayısı kıvamı ve tam pişmiş yumurta için süre rehberi, çatlamasını önleme, kolay soyma, yeşil halka oluşmaması ve saklama.",
    audience: "cift",
    keywords: ["yumurta nasıl haşlanır", "rafadan yumurta", "kayısı kıvamında yumurta", "haşlanmış yumurta kaç dakika", "yumurta kolay soyma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Her sabah tam istediğiniz kıvamda haşlanmış yumurta için rehber.",
    body: `Haşlanmış yumurta, kahvaltının en temel ama en çok tartışılan tabaklarından biridir. Kimi sarısının akmasını, kimi kayısı kıvamında yumuşak kalmasını, kimi de tamamen katılaşmasını ister. İstediğiniz kıvamı yakalamak için birkaç basit kural yeterlidir. Yeni evde eşinizin nasıl sevdiğini öğrenmek de güzel bir başlangıçtır.

## Malzemeler (Kişi başı 1-2 yumurta)

- Yumurta (oda sıcaklığında)
- Su
- 1 tutam tuz
- Buzlu su (soğutmak için)

## Başlamadan önce

Yumurtaları haşlamadan önce buzdolabından çıkarıp bir süre oda sıcaklığında bekletin. Soğuk yumurta sıcak suya girdiğinde ani ısı farkıyla çatlayabilir. Suya bir tutam tuz eklemek, yumurta çatlarsa beyazın hızla pıhtılaşmasını sağlar ve dışarı akmasını azaltır.

## Kaynar suya atma yöntemi

1. Bir tencerede suyu kaynatın.
2. Yumurtaları bir kaşık yardımıyla yavaşça kaynar suya bırakın.
3. Ateşi orta seviyeye düşürüp istediğiniz kıvama göre bekletin.

Yaklaşık olarak: rafadan için birkaç dakika, kayısı kıvamı için biraz daha uzun ve tam pişmiş yumurta için on dakika civarı yeterlidir. Süreler yumurtanın büyüklüğüne, ocağa ve tencereye göre değiştiği için ilk denemelerde kendi süre ölçünüzü bulun.

## Soğuk sudan başlama yöntemi

Yumurtaları tencereye yerleştirip üzerini geçecek kadar soğuk su ekleyin. Su kaynamaya başladıktan sonra süre tutmaya başlayın. Bu yöntem yumurtanın daha yavaş ve dengeli pişmesini sağlar ve çatlama riskini azaltır, ancak süre kontrolü kaynar su yöntemine göre biraz daha az kesindir.

## Buzlu su ve kolay soyma

Haşlanan yumurtaları hemen buzlu suya alın. Bu işlem pişmeyi durdurur, kıvamı korur ve kabuğun kolay soyulmasını sağlar. Yumurtayı tezgâha hafifçe vurup çatlatın ve geniş taraftaki hava boşluğundan soymaya başlayın. Çok taze yumurtalar daha zor soyulur; birkaç günlük yumurtalar daha kolay soyulur.

## Yeşil halka ve saklama

Tam pişmiş yumurtanın sarısının çevresinde oluşan yeşilimsi halka, fazla pişirmenin işaretidir. Zararsızdır, ancak görüntüyü bozar ve tadı hafif kükürtlü yapar. Önlemek için süreyi aşmayın ve hemen soğutun. Kabuklu haşlanmış yumurta buzdolabında birkaç gün saklanabilir; soyulmuş yumurtayı aynı gün tüketmek en iyisidir.

${NOT_TARIF}`,
    faq: [
      { q: "Rafadan yumurta kaç dakika haşlanır?", a: "Kaynar suya atıldıktan sonra birkaç dakika yeterlidir; süre yumurtanın büyüklüğüne göre değişir." },
      { q: "Yumurta neden çatlar?", a: "Soğuk yumurta kaynar suya atıldığında ani ısı farkı nedeniyle çatlayabilir." },
      { q: "Haşlanmış yumurta nasıl kolay soyulur?", a: "Hemen buzlu suya alıp soğutun ve geniş taraftan soymaya başlayın." },
    ],
    services: MUTFAK,
    related: ["cilbir-tarifi", "kahvalti-sofrasi-hazirlama", "gelin-kahvaltisi"],
  },
  {
    slug: "yulaf-lapasi-tarifi",
    title: "Yulaf Lapası Tarifi: Sıcak ve Gece Bekletilmiş Yulaf",
    metaTitle: "Yulaf Lapası Tarifi: Sıcak Yulaf ve Gece Bekletilmiş Yulaf",
    description: "Yulaf lapası nasıl yapılır? Süt ya da suyla sıcak yulaf, gece bekletilmiş soğuk yulaf, meyve ve kuruyemişle zenginleştirme, kıvam ayarı ve pratik kahvaltı önerileri.",
    audience: "cift",
    keywords: ["yulaf lapası tarifi", "overnight oats", "gece bekletilmiş yulaf", "sıcak yulaf", "pratik kahvaltı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yoğun sabahların pratik ve doyurucu kahvaltısı: yulaf lapası.",
    body: `Yulaf lapası, hızlı hazırlanan, doyurucu ve kişiselleştirmeye çok açık bir kahvaltıdır. Kış sabahlarında sıcak olarak, yaz aylarında ise bir gece önceden hazırlanan soğuk versiyonuyla tüketilebilir. İşe yetişmeye çalışan yeni evli çiftler için, akşamdan hazırlanıp sabah buzdolabından alınan bir kavanoz yulaf büyük kolaylık sağlar.

## Malzemeler (1 kişilik)

- Yarım su bardağı yulaf ezmesi
- 1 su bardağı süt ya da su (sıcak yulaf için)
- Yarım su bardağı süt ve yarım su bardağı yoğurt (gece bekletilmiş yulaf için)
- 1 tatlı kaşığı bal ya da pekmez
- 1 tutam tarçın
- Üzeri için: muz, elma, çilek, ceviz, fındık ya da kuru üzüm

## Sıcak yulaf lapası

1. Yulafı ve sütü küçük bir tencereye alın.
2. Orta ateşte, sürekli karıştırarak pişirin.
3. Yulaf sütü çekip koyulaşmaya başlayınca ateşi kısın.
4. İstediğiniz kıvama gelene kadar birkaç dakika daha pişirin.
5. Ocaktan alıp tarçın ve bal ekleyin.

Daha akışkan bir kıvam için biraz daha süt ekleyebilirsiniz.

## Gece bekletilmiş yulaf

Bir kavanoza yulaf, süt ve yoğurdu koyun, bal ve tarçın ekleyip karıştırın. Kapağını kapatıp buzdolabında bir gece bekletin. Sabah yulaf, sıvıyı çekerek yumuşak ve kremamsı bir kıvam alır. Üzerine meyve ve kuruyemiş ekleyerek doğrudan kavanozdan tüketebilirsiniz.

## Yulaf çeşitleri

İnce yulaf ezmesi daha kısa sürede pişer ve daha yumuşak bir kıvam verir. Kalın yulaf ise daha belirgin bir doku sağlar ve pişmesi biraz daha uzun sürer. Gece bekletilmiş yulaf için kalın yulaf daha iyi sonuç verir; ince yulaf fazla yumuşayabilir.

## Zenginleştirme fikirleri

- **Elmalı tarçınlı:** Rendelenmiş elma, tarçın ve ceviz
- **Muzlu:** Ezilmiş muz ve biraz kakao
- **Meyveli:** Çilek, yaban mersini ve bal
- **Kuruyemişli:** Fındık, badem ve kuru üzüm

Tatlandırıcı olarak bal, pekmez ya da ezilmiş olgun muz kullanabilirsiniz. Meyvelerin doğal tatlılığı ek şeker ihtiyacını azaltır.

## Pratik ipuçları

Hafta başında birkaç kavanoz gece bekletilmiş yulaf hazırlayıp buzdolabında saklayabilirsiniz; genellikle birkaç gün içinde tüketilmesi önerilir. Meyveleri yemeden hemen önce eklemek tazeliğini korur. Sıcak yulafı mikrodalgada da hazırlayabilirsiniz; taşmaması için geniş bir kâse kullanın ve kısa aralıklarla karıştırın.

${NOT_TARIF}`,
    faq: [
      { q: "Yulaf lapası suyla mı sütle mi yapılır?", a: "İkisi de olur. Süt daha kremamsı, su daha hafif bir kıvam verir." },
      { q: "Gece bekletilmiş yulaf kaç gün dayanır?", a: "Buzdolabında birkaç gün saklanabilir. Meyveleri yemeden önce eklemek tazeliği korur." },
      { q: "Yulaf lapasına ne eklenir?", a: "Meyve, kuruyemiş, bal, pekmez ve tarçın sık kullanılan eklemelerdir." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-granola-tarifi", "meyveli-smoothie-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "ev-yapimi-granola-tarifi",
    title: "Ev Yapımı Granola Tarifi: Fırında Çıtır Yulaf",
    metaTitle: "Ev Yapımı Granola Tarifi: Ballı, Kuruyemişli Fırın Granola",
    description: "Ev yapımı granola nasıl yapılır? Yulaf, kuruyemiş ve tohumlarla karışım, bal ya da pekmezle bağlama, fırında çıtır kızartma, kuru meyve ekleme ve saklama ipuçları.",
    audience: "cift",
    keywords: ["ev yapımı granola", "granola tarifi", "fırında granola", "ballı granola", "kahvaltılık granola"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yoğurdun ve sütün yanına: ballı, kuruyemişli ev granolası.",
    body: `Granola, yulafın kuruyemişler, tohumlar ve bal ile karıştırılıp fırında kızartılmasıyla hazırlanan çıtır bir kahvaltılıktır. Hazır granolalar genellikle şeker oranı yüksek olabilir; evde yapılan granolada içeriği ve tatlılığı kendiniz belirlersiniz. Bir kez hazırlayıp kavanozda saklayarak haftalarca kahvaltılarda kullanabilirsiniz.

## Malzemeler (1 büyük kavanoz)

- 3 su bardağı kalın yulaf ezmesi
- 1 su bardağı karışık kuruyemiş (ceviz, fındık, badem)
- Yarım su bardağı ay çekirdeği ya da kabak çekirdeği
- 3 yemek kaşığı bal ya da pekmez
- 3 yemek kaşığı sıvı yağ ya da eritilmiş hindistan cevizi yağı
- 1 tatlı kaşığı tarçın
- 1 tutam tuz
- Yarım su bardağı kuru üzüm, kuru kayısı ya da kuru dut (pişirdikten sonra)

## Karışımı hazırlama

Geniş bir kapta yulaf, iri doğranmış kuruyemişler, çekirdekler, tarçın ve tuzu karıştırın. Küçük bir tencerede bal ve yağı hafifçe ısıtarak akışkan hale getirin. Bu karışımı yulafların üzerine dökün ve tüm malzemeler eşit şekilde kaplanana kadar iyice karıştırın.

## Fırında kızartma

1. Fırın tepsisine yağlı kâğıt serin.
2. Granola karışımını tepsiye ince ve eşit bir tabaka halinde yayın.
3. Önceden ısıtılmış düşük-orta ısıdaki fırında pişirin.
4. Pişme süresinin ortasında bir kez karıştırın.
5. Granola altın rengi alıp kokusu çıkınca fırından çıkarın.

Kenarlar daha hızlı kızarır; karıştırmak eşit pişmeyi sağlar. Kuruyemişler çabuk yanabilir, son dakikalarda dikkatli olun.

## Kümelenmiş granola

İri parçalar halinde granola seviyorsanız, karışımı tepsiye yaydıktan sonra spatulayla bastırın ve pişirme sırasında karıştırmayın. Fırından çıktıktan sonra tamamen soğuyana kadar dokunmayın; soğurken sertleşir. Ardından elinizle iri parçalara bölün.

## Kuru meyve ekleme

Kuru meyveleri granola fırından çıkıp soğuduktan sonra ekleyin. Fırında pişirilen kuru meyveler sertleşir ve yanabilir. Küçük doğranmış kuru kayısı, kuru dut ve kuru üzüm, granolaya doğal bir tatlılık katar.

## Saklama ve servis

Tamamen soğuyan granolayı hava almayan bir cam kavanozda saklayın. Nem almaması için kavanozu kuru ve serin bir yerde tutun. Yoğurdun, sütün ya da meyveli bir kasenin üzerine serpebilirsiniz. Küçük kavanozlara doldurulup etiketlenen ev yapımı granola, yeni ev ziyaretleri için güzel bir hediye olabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Granola neden yumuşak kalır?", a: "Yeterince pişirilmediyse ya da soğumadan kavanoza konduysa yumuşak kalır." },
      { q: "Granolaya şeker eklemek gerekir mi?", a: "Bal ya da pekmez yeterli tatlılık verir; ek şeker gerekmez." },
      { q: "Granola kaç hafta saklanır?", a: "Hava almayan kavanozda birkaç hafta saklanabilir." },
    ],
    services: MUTFAK,
    related: ["yulaf-lapasi-tarifi", "kahvalti-sofrasi-hazirlama", "mutfak-saklama-kaplari"],
  },
  {
    slug: "firinda-patates-kizartmasi",
    title: "Fırında Patates Kızartması: Az Yağla Çıtır Patates",
    metaTitle: "Fırında Patates Kızartması: Az Yağlı ve Çıtır Ev Patatesi",
    description: "Fırında çıtır patates kızartması nasıl yapılır? Patates seçimi, nişastasını alma, kurulama, az yağ ve baharatla harmanlama, tepsiye dizme ve fırın ısısı ipuçları.",
    audience: "cift",
    keywords: ["fırında patates kızartması", "az yağlı patates", "çıtır fırın patates", "baharatlı patates", "patates nasıl çıtır olur"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kızgın yağa gerek kalmadan fırında çıtır patates.",
    body: `Patates kızartması herkesin sevdiği bir yan yemektir, ancak derin yağda kızartmak hem zahmetli hem de ağırdır. Fırında patates kızartması, çok daha az yağla dışı çıtır içi yumuşak patatesler elde etmenin pratik bir yoludur. Doğru patates seçimi, nişastanın alınması ve patateslerin iyice kurulanması çıtırlığın anahtarıdır.

## Malzemeler (4 kişilik)

- 4 orta boy patates
- 3 yemek kaşığı zeytinyağı ya da sıvı yağ
- 1 tatlı kaşığı tuz
- 1 tatlı kaşığı toz kırmızı biber
- Yarım tatlı kaşığı kekik
- Yarım tatlı kaşığı sarımsak tozu (isteğe bağlı)
- 1 yemek kaşığı nişasta ya da mısır unu (isteğe bağlı)

## Patates seçimi ve kesim

Nişastası yüksek, unlu patatesler fırında daha çıtır olur. Patatesleri soyabilir ya da iyice yıkayıp kabuğuyla kullanabilirsiniz. Parmak şeklinde ya da elma dilim şeklinde, mümkün olduğunca eşit kalınlıkta kesin. Eşit kesilen patatesler aynı sürede pişer.

## Nişastayı alma

Kesilen patatesleri soğuk suda bir süre bekletin. Suyun bulanıklaştığını göreceksiniz; bu, patatesin yüzeyindeki nişastadır. Suyu birkaç kez değiştirip berrak olana kadar durulayın. Bu işlem patateslerin birbirine yapışmasını önler ve daha çıtır olmalarını sağlar.

## Kurulama

Patatesleri süzün ve temiz bir bez ya da kâğıt havluyla iyice kurulayın. Islak patatesler fırında kızarmak yerine buharda pişer ve yumuşak kalır. Kurulama, çıtır patatesin en önemli adımıdır.

## Harmanlama ve pişirme

1. Kurulanmış patatesleri geniş bir kaba alın.
2. Yağı ve baharatları ekleyip patateslerin her yüzü kaplanana kadar karıştırın.
3. Daha çıtır bir yüzey için nişastayı ekleyip tekrar karıştırın.
4. Yağlı kâğıt serili tepsiye patatesleri tek kat ve aralarında boşluk bırakarak dizin.
5. Önceden ısıtılmış yüksek ısıdaki fırında, pişme süresinin ortasında bir kez çevirerek kızarana kadar pişirin.

Tepsiyi kalabalık doldurmak patateslerin buharda pişmesine neden olur.

## Servis

Fırından çıkan patateslere isterseniz biraz daha tuz serpin. Ev yapımı hamburger, köfte, tavuk ya da balık yanında servis edebilirsiniz. Yanında yoğurtlu sarımsaklı sos ya da ketçap ve mayonez sunabilirsiniz. Yeni evde film gecelerinin pratik atıştırmalığıdır.

${NOT_TARIF}`,
    faq: [
      { q: "Fırında patates neden çıtır olmaz?", a: "Patatesler iyice kurulanmadıysa ya da tepsi kalabalıksa buharda pişer ve yumuşak kalır." },
      { q: "Patatesi suda bekletmek şart mı?", a: "Zorunlu değildir, ancak nişastayı almak patatesleri daha çıtır yapar." },
      { q: "Fırında patates kaç dakika pişer?", a: "Patatesin kalınlığına ve fırına göre değişir; kızarana kadar pişirin ve ortasında çevirin." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-hamburger-tarifi", "izgara-kofte-tarifi", "evde-sinema-gecesi"],
  },
  {
    slug: "evde-patlamis-misir",
    title: "Evde Patlamış Mısır: Tencerede Tuzlu ve Tatlı",
    metaTitle: "Evde Patlamış Mısır Nasıl Yapılır? Tencerede, Tuzlu ve Karamelli",
    description: "Evde patlamış mısır nasıl yapılır? Tencerede mısır patlatma, yanmadan patlatma ipuçları, tereyağlı tuzlu, karamelli ve baharatlı seçenekler, film gecesi için servis.",
    audience: "cift",
    keywords: ["evde patlamış mısır", "tencerede patlamış mısır", "karamelli patlamış mısır", "film gecesi atıştırmalık", "patlamış mısır nasıl yapılır"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Film gecelerinin vazgeçilmezi: tencerede ev yapımı patlamış mısır.",
    body: `Patlamış mısır, film gecelerinin ve arkadaş buluşmalarının en sevilen atıştırmalığıdır. Hazır mikrodalga paketleri yerine tencerede patlatılan mısır, hem daha ekonomik hem de malzemesini sizin belirlediğiniz bir lezzet sunar. Birkaç dakikada hazırlanır ve tuzlu, tatlı ya da baharatlı olarak kişiselleştirilebilir.

## Malzemeler (4 kişilik)

- Yarım su bardağı patlatmalık mısır
- 3 yemek kaşığı sıvı yağ
- Tuzlu için: 2 yemek kaşığı eritilmiş tereyağı ve tuz
- Karamelli için: Yarım su bardağı toz şeker, 2 yemek kaşığı tereyağı, 2 yemek kaşığı su

## Tencere seçimi

Patlamış mısır için kalın tabanlı, geniş ve kapaklı bir tencere kullanın. Kalın taban ısıyı dengeli dağıtır ve mısırın yanmasını önler. Tencere yeterince büyük olmalıdır; mısır patladıkça hacmi çok artar.

## Tencerede patlatma

1. Tencereye yağı ve test için üç dört mısır tanesi koyun, kapağı kapatıp orta-yüksek ateşte ısıtın.
2. Test taneleri patladığında yağ hazırdır; kalan mısırları ekleyin.
3. Kapağı kapatın ve tencereyi ara ara sallayın.
4. Patlama sesleri arasındaki süre birkaç saniyeye çıktığında ocağı kapatın.
5. Kapağı hemen açmayın; kalan taneler birkaç saniye daha patlayabilir.

Kapağı hafif aralık bırakmak buharın çıkmasını sağlar ve mısırların daha çıtır olmasına yardımcı olur. Sıcak yağ ve buhar yanıklara neden olabilir; kapağı açarken yüzünüzü uzak tutun.

## Tuzlu tereyağlı

Patlayan mısırı geniş bir kaba alın. Eritilmiş tereyağını üzerine gezdirip tuzu serpin ve kabı sallayarak karıştırın. Tuzun mısıra daha iyi tutunması için ince toz tuz kullanın.

## Karamelli

Küçük bir tencerede şekeri ve suyu karıştırmadan eritin. Şeker açık kehribar rengini aldığında tereyağını ekleyip hızlıca karıştırın. Karameli hemen patlamış mısırın üzerine dökün ve tahta kaşıkla hızlıca karıştırın. Yağlı kâğıda yayıp soğumaya bırakın. Sıcak karamel ciddi yanıklara neden olabilir; dikkatli çalışın.

## Baharatlı seçenekler ve servis

Tereyağlı mısırın üzerine toz kırmızı biber, kekik, sarımsak tozu ya da rendelenmiş eski kaşar serpebilirsiniz. Tatlı sevenler için tarçın ve pudra şekeri de güzel bir alternatiftir. Patlamış mısırı kâğıt külahlarda ya da kâselerde servis ederek ev sinemasına keyifli bir atmosfer katabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Patlamış mısır neden yanar?", a: "Ateş çok yüksekse ya da tencere sallanmazsa dipteki taneler yanabilir." },
      { q: "Patlamayan taneler neden kalır?", a: "Yağ yeterince ısınmadıysa ya da mısır eski ise bazı taneler patlamaz." },
      { q: "Patlamış mısır yağsız yapılır mı?", a: "Bazı özel aletlerle sıcak havayla yağsız patlatılabilir." },
    ],
    services: MUTFAK,
    related: ["evde-sinema-gecesi", "firinda-patates-kizartmasi", "sicak-cikolata-tarifi"],
  },
  {
    slug: "kanepe-tarifleri",
    title: "Kanepe Tarifleri: Davetler İçin Pratik Atıştırmalıklar",
    metaTitle: "Kanepe Tarifleri: Ev Davetleri İçin Kolay ve Şık Kanepeler",
    description: "Ev davetleri için kolay kanepe tarifleri: ekmek ve kraker tabanlar, peynirli, sebzeli, deniz ürünlü ve tatlı kanepeler, önceden hazırlama ve sunum önerileri.",
    audience: "cift",
    keywords: ["kanepe tarifleri", "kolay kanepe", "davet atıştırmalıkları", "kokteyl kanepeleri", "nişan ikramları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ev davetlerinizi şıklaştıracak pratik kanepe fikirleri.",
    body: `Kanepeler, tek lokmada yenebilen, küçük ama şık atıştırmalıklardır. Ev davetlerinde, nişan ve söz törenlerinde, kına gecelerinde ya da yeni evde ilk misafir ağırlamada sofraya zarif bir hava katar. Birkaç temel taban ve çeşitli malzemelerle kısa sürede renkli bir kanepe tabağı hazırlayabilirsiniz.

## Malzemeler (30-40 adet)

- Taban için: Baget ekmek, tost ekmeği, kraker ya da salatalık dilimleri
- Peynirli: Labne, beyaz peynir, krem peynir, dereotu ve ceviz
- Sebzeli: Cherry domates, közlenmiş biber, zeytin, roka ve fesleğen
- Diğer: Füme somon ya da ton balığı, haşlanmış yumurta, turşu
- Tatlı: Kraker, krem peynir, bal, incir ve ceviz
- Süslemek için: Taze otlar, pul biber, susam

## Tabanları hazırlama

Baget ekmeği ince dilimleyip üzerine biraz zeytinyağı sürün ve fırında hafifçe kızartın. Kızarmış ekmek, malzemelerin nemini çekip yumuşamasını geciktirir. Tost ekmeklerini kalıplarla yuvarlak ya da kare şekillerde kesip kızartabilirsiniz. Daha hafif bir seçenek için kalın salatalık dilimlerini taban olarak kullanın.

## Peynirli kanepeler

Labne ya da krem peyniri ince kıyılmış dereotu ve biraz limon kabuğu rendesiyle karıştırın. Kızarmış ekmeklerin üzerine sürüp üzerine bir parça ceviz ya da cherry domates koyun. Beyaz peyniri ezip zeytinyağı ve kekikle karıştırarak farklı bir sürülebilir peynir hazırlayabilirsiniz.

## Sebzeli ve zeytinli kanepeler

Közlenmiş biberi ince şeritler halinde kesip krem peynirli tabanın üzerine yerleştirin. Cherry domates, zeytin ve fesleğen yapraklarını kürdana dizerek mini şişler hazırlayabilirsiniz. Közlenmiş patlıcan salatası ya da muhammara gibi mezeleri de kanepe malzemesi olarak kullanabilirsiniz.

## Deniz ürünlü ve tatlı kanepeler

Salatalık dilimlerinin üzerine krem peynir sürüp ince füme somon ya da ton balığı ve dereotu yerleştirin. Tatlı kanepeler için kraker üzerine krem peynir, bir dilim taze ya da kuru incir ve biraz bal gezdirin. Tatlı ve tuzlu kanepeleri aynı tabakta sunmak, misafirlere zengin bir seçenek sunar.

## Önceden hazırlama ve sunum

Tabanları ve sürülebilir karışımları birkaç saat önceden hazırlayabilirsiniz, ancak kanepeleri servise yakın birleştirin; aksi halde tabanlar yumuşar. Kanepeleri geniş bir servis tabağına renklerine göre sıralı dizmek şık bir görünüm sağlar. Kişi başı birkaç kanepe hesaplayın; kanepeler ana yemek öncesi ikram ediliyorsa daha az, yemeğin yerine sunuluyorsa daha fazla hazırlayın. Alerjisi olan misafirler için malzemeleri belirtmek nazik bir dokunuştur.

${NOT_TARIF}`,
    faq: [
      { q: "Kanepeler ne kadar önceden hazırlanır?", a: "Malzemeler önceden hazırlanabilir, ancak birleştirme servise yakın yapılmalıdır." },
      { q: "Kanepe tabanı neden yumuşar?", a: "Nemli malzemeler uzun süre beklediğinde taban yumuşar. Kızarmış ekmek kullanın." },
      { q: "Kişi başı kaç kanepe hazırlanır?", a: "Kanepelerin rolüne göre değişir; ana yemek öncesi ikram için daha az yeterlidir." },
    ],
    services: MUTFAK,
    related: ["yeni-evde-ilk-misafir-agirlama", "karsilama-kokteyli-menusu", "nisan-yemegi-menusu"],
  },
  {
    slug: "sandvic-cesitleri",
    title: "Sandviç Çeşitleri: Kahvaltı, Okul ve Piknik İçin",
    metaTitle: "Sandviç Çeşitleri: Pratik, Doyurucu ve Taze Sandviç Fikirleri",
    description: "Pratik sandviç çeşitleri: kahvaltılık, tavuklu, ton balıklı, sebzeli ve sıcak sandviçler, ekmeğin ıslanmasını önleme, paketleme ve piknik için saklama önerileri.",
    audience: "cift",
    keywords: ["sandviç çeşitleri", "pratik sandviç", "piknik sandviçleri", "tavuklu sandviç", "işe götürülecek yemek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "İşe, pikniğe ve yolculuğa: pratik ve doyurucu sandviç fikirleri.",
    body: `Sandviç, işe götürülecek öğle yemeklerinin, piknik sepetlerinin ve yolculuk atıştırmalıklarının en pratik çözümüdür. Doğru ekmek, dengeli malzemeler ve birkaç basit püf noktasıyla saatler sonra bile taze ve lezzetli kalan sandviçler hazırlayabilirsiniz. Aşağıdaki fikirler, evdeki malzemelerle kolayca uyarlanabilir.

## Malzemeler (4 sandviç)

- Tam buğday ekmeği, baget, ciabatta ya da sandviç ekmeği
- Tereyağı, labne ya da krem peynir
- Beyaz peynir, kaşar, haşlanmış yumurta
- Haşlanmış ya da ızgara tavuk, ton balığı
- Domates, salatalık, marul, roka, közlenmiş biber
- Turşu, zeytin ezmesi, hardal ya da yoğurtlu sos

## Ekmeğin ıslanmasını önleme

Ekmeğin iç yüzüne ince bir tabaka tereyağı, labne ya da krem peynir sürmek, sulu malzemelerin ekmeği ıslatmasını önleyen bir bariyer oluşturur. Domates ve salatalık gibi sulu sebzeleri ekmekle doğrudan temas ettirmeyin; peynir ya da yeşilliğin arasına yerleştirin. Piknik ya da iş için hazırlıyorsanız domatesi ayrı taşımak da bir seçenektir.

## Kahvaltılık sandviç

Tam buğday ekmeğine labne sürün, beyaz peynir, salatalık dilimleri, domates ve birkaç yaprak nane ya da roka ekleyin. Haşlanmış yumurta dilimleri ve zeytin ezmesi de kahvaltılık sandviçlere çok yakışır. Hızlı sabahlarda akşamdan hazırlanıp buzdolabında bekletilebilir.

## Tavuklu ve ton balıklı

Haşlanmış ya da ızgara tavuğu didikleyip yoğurt, biraz mayonez, hardal ve dereotuyla karıştırarak tavuk salatası hazırlayın. Ton balığını süzüp mısır, turşu ve yoğurtla karıştırarak ton balıklı harç yapabilirsiniz. Bu harçları marul yaprağıyla birlikte ekmeğe yerleştirin. Tavuk ve balık içeren sandviçleri uzun süre sıcakta bekletmeyin; soğuk çanta kullanın.

## Sebzeli ve sıcak sandviçler

Közlenmiş biber, patlıcan ve kabağı peynirle birlikte baget ekmeğe yerleştirip tost makinesinde ya da tavada bastırarak sıcak bir sandviç hazırlayabilirsiniz. Kaşar ve domatesli klasik sıcak sandviç, kahvaltıdan akşam yemeğine her zaman pratik bir seçenektir.

## Paketleme ve saklama

Sandviçleri yağlı kâğıda ya da folyoya sıkıca sararak ortadan kesin; böylece dağılmaz ve yemek kolaylaşır. Sosları küçük kaplarda ayrı taşımak ekmeğin ıslanmasını önler. Piknik ve iş için hazırlanan sandviçleri buz aküsüyle birlikte soğuk çantada taşımak, özellikle yaz aylarında gıda güvenliği için önemlidir.

${NOT_TARIF}`,
    faq: [
      { q: "Sandviç ekmeği neden ıslanır?", a: "Sulu malzemeler doğrudan ekmekle temas ettiğinde ıslanır. Ekmeğe ince bir tabaka yağ ya da peynir sürün." },
      { q: "Sandviç önceden hazırlanır mı?", a: "Bir gece önceden hazırlanıp buzdolabında saklanabilir. Sulu sebzeleri ayrı tutmak tazeliği korur." },
      { q: "Piknikte sandviç nasıl taşınır?", a: "Soğuk çantada, buz aküsüyle birlikte taşınmalıdır." },
    ],
    services: MUTFAK,
    related: ["tavuk-wrap-tarifi", "tost-makinesi-secimi", "yumurta-nasil-haslanir"],
  },
  {
    slug: "zeytinli-peynirli-tuzlu-kek",
    title: "Zeytinli Peynirli Tuzlu Kek: Çay Saatine Pratik",
    metaTitle: "Tuzlu Kek Tarifi: Zeytinli, Peynirli ve Dereotlu Kek",
    description: "Zeytinli peynirli tuzlu kek nasıl yapılır? Yumurta, yoğurt ve yağ oranı, beyaz peynir ve zeytin seçimi, dereotu ve sebzeli seçenekler, pişirme ve saklama ipuçları.",
    audience: "cift",
    keywords: ["tuzlu kek tarifi", "zeytinli kek", "peynirli kek", "dereotlu kek", "çay saati tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Misafir gelmeden önce hazırlanan pratik zeytinli peynirli kek.",
    body: `Tuzlu kek, çay saatlerinin ve misafir ikramlarının en pratik seçeneklerinden biridir. Beyaz peynir, zeytin ve dereotuyla hazırlanan bu kek, dilimlendiğinde renkli görünür ve hem sıcak hem soğuk servis edilebilir. Kahvaltı sofralarında, pikniklerde ve okul ya da iş beslenmelerinde de rahatlıkla kullanılabilir.

## Malzemeler (1 baton kalıp)

- 3 yumurta
- Yarım su bardağı sıvı yağ
- Yarım su bardağı yoğurt
- Yarım su bardağı süt
- 1 su bardağı ufalanmış beyaz peynir
- Yarım su bardağı rendelenmiş kaşar
- Yarım su bardağı çekirdeği çıkarılmış doğranmış zeytin
- Yarım demet dereotu
- 2 su bardağı un
- 1 paket kabartma tozu
- Yarım tatlı kaşığı tuz (peynirin tuzuna göre)
- Üzeri için çörek otu ve susam

## Islak malzemeler

Yumurtaları bir kapta çırpın. Sıvı yağ, yoğurt ve sütü ekleyip karıştırın. Yoğurt kekin yumuşak ve nemli kalmasını sağlar. Tatlı keklerden farklı olarak yumurtaları uzun süre köpürtmeye gerek yoktur; karışması yeterlidir.

## Peynir ve zeytin

Beyaz peyniri ufalayın, zeytinleri çekirdeklerini çıkarıp doğrayın ve dereotunu ince kıyın. Beyaz peynir ve zeytin tuzlu olduğu için kekin tuzunu buna göre ayarlayın; çok tuzlu peynir kullanıyorsanız tuzu hiç eklemeyebilirsiniz. Zeytinlerin suyunu iyice süzmek, kekin içinin hamur kalmasını önler.

## Hamuru hazırlama

1. Un ve kabartma tozunu eleyerek ıslak malzemelere ekleyin.
2. Spatulayla yalnızca birleşene kadar karıştırın.
3. Peynir, kaşar, zeytin ve dereotunu ekleyip hamura dağıtın.
4. Yağlanmış kalıba dökün, üzerine çörek otu ve susam serpin.

Hamuru fazla karıştırmak kekin sertleşmesine neden olur.

## Pişirme

Önceden ısıtılmış orta ısıdaki fırında üzeri altın rengi alana ve ortasına batırılan kürdan temiz çıkana kadar pişirin. Fırının kapağını ilk yarım saat açmamak kekin sönmesini önler. Pişen keki kalıpta birkaç dakika bekletip ardından tel ızgaraya alın.

## Farklı seçenekler ve saklama

Zeytin yerine közlenmiş kırmızı biber, mısır, ıspanak ya da havuç rendesi kullanabilirsiniz. Dereotu yerine maydanoz ya da taze nane de güzel bir aroma verir. Tuzlu kek oda sıcaklığında, üzeri kapalı olarak bir gün, buzdolabında birkaç gün saklanabilir. Dilimleyip dondurarak beslenme çantaları için pratik porsiyonlar hazırlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Tuzlu kek neden hamur kalır?", a: "Zeytin ve peynirin suyu süzülmediyse ya da yeterince pişirilmediyse içi hamur kalabilir." },
      { q: "Tuzlu kekte hangi peynir kullanılır?", a: "Beyaz peynir ve kaşar karışımı dengeli bir lezzet verir." },
      { q: "Tuzlu kek dondurulur mu?", a: "Evet. Dilimleyip dondurabilir, ihtiyaç halinde çözdürebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["misafir-keki-tarifi", "pogaca-tarifi", "tuzlu-kurabiye-tarifi"],
  },
  {
    slug: "acuka-tarifi",
    title: "Acuka Tarifi: Cevizli Kahvaltılık Biber Ezmesi",
    metaTitle: "Acuka Tarifi: Cevizli, Salçalı Kahvaltılık Ezme",
    description: "Acuka nasıl yapılır? Biber salçası, ceviz, galeta unu ve baharatlarla kahvaltılık ezme, kıvam ve acılık ayarı, kahvaltı ve meze olarak servis ve saklama önerileri.",
    audience: "cift",
    keywords: ["acuka tarifi", "kahvaltılık ezme", "cevizli biber ezmesi", "kahvaltılık sos", "pratik meze"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvaltı sofralarının acılı yıldızı: cevizli acuka.",
    body: `Acuka, biber salçası, ceviz ve baharatlarla hazırlanan, Kafkas mutfağından Türk kahvaltı sofralarına geçmiş lezzetli bir ezmedir. Pişirme gerektirmez, birkaç dakikada hazırlanır ve buzdolabında birkaç gün saklanabilir. Kahvaltıda ekmeğe sürülerek, akşam sofrasında ise meze olarak servis edilebilir.

## Malzemeler (1 orta kâse)

- 2 yemek kaşığı biber salçası
- 1 yemek kaşığı domates salçası
- Yarım su bardağı iri dövülmüş ceviz
- 3 yemek kaşığı galeta unu ya da bayat ekmek içi
- 2 diş sarımsak
- 3 yemek kaşığı zeytinyağı
- 1 tatlı kaşığı nar ekşisi (isteğe bağlı)
- 1 tatlı kaşığı kimyon
- 1 tatlı kaşığı pul biber
- 1 tatlı kaşığı kuru nane
- Yarım demet maydanoz
- Tuz (salçanın tuzuna göre)

## Hazırlık

Cevizleri iri parçalar halinde dövün ya da bıçakla doğrayın; acukada cevizin belirgin olması hoş bir doku verir. Sarımsakları ezin ve maydanozu ince kıyın. Bayat ekmek içi kullanıyorsanız ufalayın; galeta unu kullanıyorsanız doğrudan ekleyebilirsiniz.

## Karıştırma

1. Biber ve domates salçasını bir kaseye alın.
2. Zeytinyağı ve nar ekşisini ekleyip salçayı açın.
3. Ezilmiş sarımsak ve baharatları ilave edin.
4. Galeta unu ve cevizi ekleyip karıştırın.
5. Son olarak maydanozu ekleyin.

Karışım koyu ama sürülebilir bir kıvamda olmalıdır. Çok koyuysa biraz zeytinyağı ya da bir iki kaşık su ekleyin.

## Acılık ve tuz ayarı

Acı biber salçası kullanırsanız daha acı bir ezme elde edersiniz. Tatlı biber salçası ile hazırlayıp pul biberle acılığı ayarlamak daha kontrollüdür. Salçalar tuzlu olabileceği için tuzu en son, tadına bakarak ekleyin.

## Dinlendirme

Acukayı hazırladıktan sonra bir süre buzdolabında dinlendirmek, galeta ununun salçanın nemini çekmesini ve tatların birbirine karışmasını sağlar. Dinlenen acuka daha yoğun ve dengeli bir lezzete sahip olur.

## Servis ve saklama

Acukayı servis tabağına alıp üzerine biraz zeytinyağı gezdirin ve ceviz parçalarıyla süsleyin. Kahvaltıda taze ekmek ya da simitle, akşam sofrasında ise diğer mezelerle birlikte servis edin. Kapalı bir kavanozda buzdolabında birkaç gün saklanabilir. Acuka, kahvaltı sofralarına renk katarken misafir ağırlamada da pratik bir ikram olur.

${NOT_TARIF}`,
    faq: [
      { q: "Acuka pişirilir mi?", a: "Hayır. Acuka pişirmeden, malzemelerin karıştırılmasıyla hazırlanır." },
      { q: "Acuka ile muhammara farkı nedir?", a: "İkisi de biber ve cevizle yapılır; muhammara genellikle közlenmiş biberle, acuka ise salçayla hazırlanır." },
      { q: "Acuka kaç gün saklanır?", a: "Buzdolabında kapalı kavanozda birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["muhammara-tarifi", "biber-salcasi-tarifi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "kasarli-mantar-tarifi",
    title: "Fırında Kaşarlı Mantar Tarifi: Pratik Sıcak Meze",
    metaTitle: "Fırında Kaşarlı Mantar Tarifi: Tereyağlı Sıcak Meze",
    description: "Fırında kaşarlı mantar nasıl yapılır? Mantarı yıkamadan temizleme, sapını çıkarıp doldurma, tereyağlı harç, kaşar ile gratine etme ve sıcak meze olarak servis.",
    audience: "cift",
    keywords: ["kaşarlı mantar tarifi", "fırında mantar", "mantar dolması", "sıcak meze", "tereyağlı mantar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Davet sofralarının hızlı ve sevilen sıcak mezesi: kaşarlı mantar.",
    body: `Fırında kaşarlı mantar, birkaç malzemeyle kısa sürede hazırlanan ve sofraya sıcak gelen pratik bir mezedir. Mantar kapaklarının içine tereyağlı bir harç konup üzerine kaşar rendesi serpilerek fırınlanır. Davet sofralarında, film gecelerinde ya da akşam yemeklerinde başlangıç olarak sunulabilir.

## Malzemeler (4 kişilik)

- 16-20 adet orta boy kültür mantarı
- 2 yemek kaşığı tereyağı
- 1 diş sarımsak
- Yarım su bardağı rendelenmiş kaşar
- Yarım demet maydanoz
- Tuz, karabiber, pul biber
- İsteğe göre biraz kekik

## Mantarı temizleme

Mantarlar suyu sünger gibi çeker; bu nedenle bol suda yıkamak yerine nemli bir bezle ya da kâğıt havluyla silerek temizleyin. Gerekirse çok kısa süre durulayıp hemen kurulayın. Mantarların saplarını nazikçe çevirerek çıkarın ve kapakları bütün bırakın. Sapları atmayın; harçta kullanacaksınız.

## Harç hazırlama

1. Mantar saplarını ince ince doğrayın.
2. Küçük bir tavada tereyağının yarısını eritip ezilmiş sarımsağı ekleyin.
3. Doğranmış sapları ekleyip suyunu salıp çekene kadar soteleyin.
4. Tuz, karabiber ve kekik ekleyip ocaktan alın.
5. Soğuyunca maydanozu ve kaşarın yarısını karıştırın.

## Doldurma

Mantar kapaklarını çukur tarafları yukarı gelecek şekilde fırın kabına dizin. Kalan tereyağını eritip her kapağın içine birkaç damla gezdirin. Hazırladığınız harcı kapaklara paylaştırın ve üzerlerine kalan kaşar rendesini serpin. Mantarları kaba sık dizmek pişerken devrilmelerini önler.

## Pişirme

Önceden ısıtılmış orta-yüksek ısıdaki fırında, kaşarlar eriyip üzeri hafif kızarana kadar pişirin. Mantarlar pişerken su salar; uzun süre fırında kalırsa büzüşür ve sertleşir. Kaşarın kızarması yeterlidir.

## Servis

Kaşarlı mantarları sıcak olarak, üzerine pul biber ve maydanoz serperek servis edin. Küçük güveç kaplarında ayrı ayrı pişirmek, sunumu daha şık hale getirir. Yanında taze ekmek ve yeşil salata ile hafif bir akşam yemeği de olabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Mantar yıkanır mı?", a: "Bol suda yıkamak yerine nemli bezle silmek önerilir; mantar suyu çabuk çeker." },
      { q: "Kaşarlı mantar önceden hazırlanır mı?", a: "Mantarları doldurup buzdolabında bekletebilir, servis öncesi fırınlayabilirsiniz." },
      { q: "Kaşar yerine ne kullanılır?", a: "Mozzarella ya da eski kaşar kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["mantar-sote-tarifi", "kanepe-tarifleri", "evde-romantik-aksam-yemegi"],
  },
];
