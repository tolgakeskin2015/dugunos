import type { Guide } from "./types";

/** 158. dalga: yeni evli mutfağı 4 — et, tavuk, sebze ve balık ana yemekleri. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZELLISEKIZ: Guide[] = [
  {
    slug: "tas-kebabi-tarifi",
    title: "Tas Kebabı Tarifi: Lokum Gibi Yumuşak Etli Yemek",
    metaTitle: "Tas Kebabı Tarifi: Yumuşacık Et Nasıl Pişirilir?",
    description: "Tas kebabı nasıl yapılır? Kuşbaşı eti mühürleme, soğan ve salçayla kısık ateşte pişirme, yumuşak et için püf noktaları ve pilavla servis önerisi.",
    audience: "cift",
    keywords: ["tas kebabı tarifi", "kuşbaşı et yemeği", "yumuşak et nasıl pişirilir", "etli yemekler", "misafir yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kısık ateşte saatlerce pişen, lokum gibi yumuşak tas kebabı.",
    body: `Tas kebabı, kuşbaşı etin soğan ve salçayla kısık ateşte uzun süre pişirilmesiyle hazırlanan, Türk mutfağının en sevilen et yemeklerinden biridir. Malzemesi sade, lezzeti derindir. Asıl sırrı sabırdır: acele etmeden pişen et, çatalla kolayca dağılacak kadar yumuşar. Aile büyüklerini ağırlayacağınız bir akşam için güvenilir bir ana yemektir.

## Malzemeler (4-6 kişilik)

- Orta boy iki kâse dolusu kuşbaşı dana ya da kuzu eti
- 2 kuru soğan
- 3 diş sarımsak
- 1 yemek kaşığı domates salçası
- 1 yemek kaşığı biber salçası
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı sıvı yağ
- 1 tatlı kaşığı kekik
- Tuz, karabiber
- Sıcak su

## Eti mühürleme

Tencerede yağı iyice ısıtın ve eti ekleyin. Et önce suyunu salacak, ardından bu suyu çekecektir. Suyunu çekip hafifçe kızarana kadar ara ara karıştırarak kavurun. Bu aşama etin lezzetini içinde tutar ve yemeğe derin bir renk verir.

## Pişirme

1. Doğranmış soğanı ve sarımsağı ekleyip soğanlar yumuşayana kadar kavurun.
2. Salçaları ekleyin ve kokusu çıkana dek birkaç dakika çevirin.
3. Etin üzerini geçecek kadar sıcak su ekleyin. Soğuk su eti sertleştirebilir.
4. Kapağı kapatıp en kısık ateşte et iyice yumuşayana kadar pişirin. Gerekirse arada az sıcak su ekleyin.
5. Tuz ve karabiberi pişmenin sonuna doğru ekleyin; erken eklenen tuz etin suyunu çekebilir.
6. Ocaktan almadan önce tereyağını ve kekiği ilave edin.

## Kıvam

Tas kebabının suyu ne çok sulu ne de tamamen çekilmiş olmalıdır. Pilavın üzerine dökülecek kadar sosu kalması idealdir. Suyu fazla kaldıysa kapağı açık birkaç dakika kaynatabilirsiniz.

## Servis

Tas kebabını pirinç ya da bulgur pilavıyla, yanında cacık veya mevsim salatasıyla servis edin. Patates püresi de çok yakışır.

## Püf noktaları

- Etin yağlı kısımları, uzun pişirmede daha yumuşak ve lezzetli sonuç verir.
- Düdüklü tencere süreyi kısaltır ama kısık ateşte yavaş pişen etin tadı daha derindir.
- Bir gün önceden pişirilen tas kebabı, dinlendikçe daha lezzetli olur.

${NOT_TARIF}`,
    faq: [
      { q: "Tas kebabı neden sert olur?", a: "Yetersiz pişirme ve soğuk su eklemek etin sertleşmesine neden olur. Kısık ateşte uzun süre ve sıcak suyla pişirin." },
      { q: "Tas kebabı için hangi et kullanılır?", a: "Dana ya da kuzu kuşbaşı kullanılabilir. Biraz yağlı kısımlar daha yumuşak sonuç verir." },
      { q: "Tas kebabı önceden yapılabilir mi?", a: "Evet. Bir gün önceden pişirip buzdolabında saklayabilir, servis öncesi kısık ateşte ısıtabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["hunkar-begendi-tarifi", "dugun-pilavi-tarifi", "bulgur-pilavi-tarifi"],
  },
  {
    slug: "orman-kebabi-tarifi",
    title: "Orman Kebabı Tarifi: Sebzeli ve Bezelyeli Et Yemeği",
    metaTitle: "Orman Kebabı Tarifi: Patatesli, Bezelyeli Et Yemeği",
    description: "Orman kebabı nasıl yapılır? Kuşbaşı et, patates, havuç ve bezelyeyle tencerede pişirme, sebzelerin dağılmaması ve kıvamlı sos için ipuçları.",
    audience: "cift",
    keywords: ["orman kebabı tarifi", "sebzeli et yemeği", "bezelyeli et", "patatesli et yemeği", "tencere yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Et ve sebzeyi tek tencerede buluşturan doyurucu orman kebabı.",
    body: `Orman kebabı, kuşbaşı etin patates, havuç, bezelye ve arpacık soğanla birlikte pişirildiği doyurucu bir tencere yemeğidir. Et ve sebzeyi tek bir yemekte buluşturduğu için hem pratik hem besleyicidir. Hafta içi akşamları için de, misafir sofrası için de uygun bir seçenektir.

## Malzemeler (4-6 kişilik)

- Orta boy bir buçuk kâse dolusu kuşbaşı et
- 2 orta boy patates
- 1 havuç
- 1 su bardağı bezelye
- 10-12 arpacık soğan ya da 1 kuru soğan
- 2 diş sarımsak
- 1 yemek kaşığı domates salçası
- 2 yemek kaşığı sıvı yağ
- 1 yemek kaşığı tereyağı
- 1 defne yaprağı (isteğe bağlı)
- Tuz, karabiber, kekik
- Sıcak su

## Eti pişirme

Yağı tencerede ısıtıp eti ekleyin ve suyunu çekip kızarana kadar kavurun. Arpacık soğanları ve sarımsağı ekleyip birkaç dakika çevirin. Salçayı ilave edin, kokusu çıkınca etin üzerini geçecek kadar sıcak su ve defne yaprağını ekleyin. Kapağı kapalı, kısık ateşte et yarı yumuşayana kadar pişirin.

## Sebzeleri ekleme

1. Havucu halka ya da küp doğrayıp ilk olarak ekleyin; pişmesi en uzun süren sebzedir.
2. Küp doğranmış patatesleri ekleyin.
3. Gerekirse az sıcak su ilave edin; sebzelerin yarısına gelmesi yeterlidir.
4. Patatesler yumuşamaya yakınken bezelyeyi ekleyin. Dondurulmuş bezelye kullanıyorsanız son birkaç dakikada eklemek rengini korur.
5. Tuz, karabiber ve kekiği ekleyip sebzeler yumuşayana kadar pişirin.
6. Ocaktan alırken tereyağını ekleyin.

## Sebzelerin dağılmaması

Yemeği pişirirken sık sık kaşıkla karıştırmak patatesleri dağıtır. Bunun yerine tencereyi ara ara sallamak yeterlidir. Sebzeleri eşit büyüklükte doğramak da aynı anda pişmelerini sağlar.

## Servis

Orman kebabı kendi başına doyurucu bir yemektir. Yanına pilav, taze ekmek ve yoğurt koyabilirsiniz. Yeşil salata ile hafif bir denge kurulur.

## Püf noktaları

- Defne yaprağını servis öncesi çıkarın.
- Mantar eklemek yemeğe orman adına yakışan bir aroma katar.
- Fırın versiyonu için tüm malzemeleri güveçte birleştirip fırında da pişirebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Orman kebabında hangi sebzeler kullanılır?", a: "Geleneksel olarak patates, havuç, bezelye ve arpacık soğan kullanılır. Mantar da sık eklenir." },
      { q: "Orman kebabı fırında yapılır mı?", a: "Evet. Önceden kavrulmuş et ve sebzeler güveçte fırında pişirilebilir." },
      { q: "Orman kebabı kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir. Isıtırken az su eklemek kıvamı korur." },
    ],
    services: MUTFAK,
    related: ["tas-kebabi-tarifi", "etli-nohut-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "et-sote-tarifi",
    title: "Et Sote Tarifi: Biberli ve Domatesli Pratik Et Sote",
    metaTitle: "Et Sote Tarifi: Yumuşak ve Sulu Et Sote Nasıl Yapılır?",
    description: "Et sote nasıl yapılır? İnce doğranmış eti yüksek ateşte soteleme, biber ve domatesle pişirme, yumuşak kalması için ipuçları ve servis önerileri.",
    audience: "cift",
    keywords: ["et sote tarifi", "biberli et sote", "pratik et yemeği", "kuşbaşı sote", "akşam yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yarım saatte sofrada: biberli, domatesli pratik et sote.",
    body: `Et sote, ince doğranmış etin yüksek ateşte hızla pişirilip sebzelerle buluşturulduğu pratik bir yemektir. Tas kebabına göre çok daha kısa sürede hazırlanır; bu yüzden hafta içi akşam yemekleri için idealdir. Doğru et seçimi ve yüksek ateş, sotenin başarısını belirler.

## Malzemeler (4 kişilik)

- Orta boy bir kâse dolusu ince doğranmış bonfile ya da antrikot
- 1 kuru soğan
- 2 sivri biber
- 1 kırmızı kapya biber
- 2 domates
- 2 diş sarımsak
- 1 yemek kaşığı biber salçası (isteğe bağlı)
- 3 yemek kaşığı sıvı yağ
- Tuz, karabiber, kekik, pul biber

## Eti hazırlama

Sote için yumuşak ve hızlı pişen bir kısım seçmek önemlidir. Eti ince şeritler ya da küçük küpler hâlinde doğrayın. Pişirmeden önce eti oda sıcaklığına getirmek eşit pişmesini sağlar.

## Soteleme

1. Geniş bir tavayı yağla birlikte iyice ısıtın.
2. Eti tavaya tek kat olacak şekilde, gerekirse iki seferde ekleyin. Tava kalabalık olursa et haşlanır ve sertleşir.
3. Etin her yüzü kızarana kadar yüksek ateşte çevirin ve tavadan alın.
4. Aynı tavada doğranmış soğanı, biberleri ve sarımsağı birkaç dakika soteleyin.
5. Salça kullanacaksanız ekleyip kavurun.
6. Kabuğu soyulmuş, küp doğranmış domatesleri ekleyin ve suyunu biraz çekene kadar pişirin.
7. Eti tavaya geri alın, baharatları ekleyip birkaç dakika birlikte pişirin.

## Neden yüksek ateş?

Yüksek ateş etin dış yüzeyini hızla kızartarak suyunu içinde tutar. Düşük ateşte pişen ince et ise suyunu salar ve kuru kalır. Sotenin kısa ve hızlı pişirilmesi bu yüzden önemlidir.

## Servis

Et soteyi pilav, bulgur, patates püresi ya da lavaş ile servis edebilirsiniz. Üzerine kıyılmış maydanoz serpmek renk katar.

## Püf noktaları

- Mantar eklemek soteye farklı bir lezzet verir.
- Tuzu eti tavaya geri aldıktan sonra ekleyin.
- Sert etler sote için uygun değildir; uzun pişen yemeklerde kullanın.

${NOT_TARIF}`,
    faq: [
      { q: "Et sote neden sert olur?", a: "Uygun olmayan et seçimi, tavayı kalabalık doldurmak ve düşük ateşte pişirmek sertleşmeye yol açar." },
      { q: "Et sote için hangi et seçilmeli?", a: "Bonfile, antrikot gibi yumuşak ve hızlı pişen kısımlar idealdir." },
      { q: "Et sote önceden yapılabilir mi?", a: "En lezzetli hâli taze pişmiş olanıdır. Isıtıldığında et biraz sertleşebilir." },
    ],
    services: MUTFAK,
    related: ["tavuk-sote-tarifi", "tas-kebabi-tarifi", "bulgur-pilavi-tarifi"],
  },
  {
    slug: "tavuk-sis-tarifi",
    title: "Tavuk Şiş Tarifi: Yoğurtlu Marine ile Sulu Tavuk Şiş",
    metaTitle: "Tavuk Şiş Tarifi: Yoğurtlu Marine, Mangal ve Fırın",
    description: "Tavuk şiş nasıl yapılır? Yoğurtlu ve salçalı marine sosu, şişe dizme, mangalda, ızgarada ya da fırında pişirme ve sulu kalması için ipuçları.",
    audience: "cift",
    keywords: ["tavuk şiş tarifi", "tavuk şiş marine", "mangalda tavuk şiş", "fırında tavuk şiş", "piknik yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mangal keyfinin vazgeçilmezi, yoğurtla marine edilmiş sulu tavuk şiş.",
    body: `Tavuk şiş, arkadaş mangallarının ve piknik günlerinin vazgeçilmezidir. Yoğurtlu bir marine sosu, tavuk göğsünün bile sulu ve yumuşak kalmasını sağlar. Mangal yoksa ızgara tava ya da fırında da başarılı sonuç alabilirsiniz.

## Malzemeler (4 kişilik)

- 2 adet tavuk göğsü ya da kemiksiz but
- Yarım su bardağı yoğurt
- 1 yemek kaşığı domates salçası
- 1 yemek kaşığı biber salçası
- 3 yemek kaşığı zeytinyağı
- 2 diş sarımsak
- Yarım limonun suyu
- 1 tatlı kaşığı kekik, pul biber, karabiber
- Tuz
- Şiş için biber, soğan ve domates (isteğe bağlı)

## Marine

Tavuğu orta büyüklükte küpler hâlinde doğrayın. Yoğurt, salçalar, zeytinyağı, ezilmiş sarımsak, limon suyu ve baharatları bir kapta karıştırın. Tavukları sosa ekleyip her parçanın kaplandığından emin olun. Kabın üzerini kapatıp buzdolabında en az birkaç saat, mümkünse bir gece dinlendirin. Tuzu pişirmeden hemen önce eklemek tavuğun suyunu korur.

## Şişe dizme

Ahşap şiş kullanacaksanız yanmaması için önceden suda bekletin. Tavukları sebzelerle dönüşümlü olarak şişlere dizin. Parçaları çok sıkıştırmayın; aralarında az boşluk kalması eşit pişmeyi sağlar.

## Pişirme yöntemleri

**Mangalda:** Közlerin alevi geçmiş ve beyazlaşmış olması gerekir. Şişleri ara ara çevirerek her yüzü kızarana kadar pişirin.

**Izgara tavada:** Tavayı iyice ısıtın, şişleri yağlayıp her yüzünü birkaç dakika pişirin.

**Fırında:** Şişleri ızgara teline ya da yağlı kâğıt serili tepsiye dizin ve önceden ısıtılmış fırında, yarı pişince çevirerek pişirin.

## Pişip pişmediğini anlama

Tavuğun içi beyaz olmalı ve pembe kısım kalmamalıdır. Büyük bir parçayı ortadan kesip kontrol edin. Tavuğun tam pişmesi gıda güvenliği açısından önemlidir.

## Servis

Tavuk şişi lavaş, közlenmiş biber ve domates, sumaklı soğan ve bulgur pilavıyla servis edin. Yanına cacık ya da ayran çok yakışır.

${NOT_TARIF}`,
    faq: [
      { q: "Tavuk şiş neden kuru olur?", a: "Marine edilmeden ya da uzun süre pişirildiğinde kurur. Yoğurtlu marine ve kontrollü pişirme sulu kalmasını sağlar." },
      { q: "Tavuk şiş ne kadar marine edilmeli?", a: "En az birkaç saat önerilir. Bir gece bekletmek daha yumuşak sonuç verir." },
      { q: "Tavuk but mu göğüs mü?", a: "Kemiksiz but daha sulu kalır; göğüs ise marine ile yumuşak ve hafif bir seçenek olur." },
    ],
    services: MUTFAK,
    related: ["acili-ezme-tarifi", "cacik-tarifi", "ciftler-icin-kamp-ve-doga-tatili"],
  },
  {
    slug: "patates-oturtma-tarifi",
    title: "Patates Oturtma Tarifi: Fırında Kıymalı Patates",
    metaTitle: "Patates Oturtma Tarifi: Fırında Kıymalı Patates Yemeği",
    description: "Patates oturtma nasıl yapılır? Patatesleri kızartma ya da fırınlama, kıymalı harç, salçalı sos ile fırında pişirme ve pilavla servis önerisi.",
    audience: "cift",
    keywords: ["patates oturtma tarifi", "kıymalı patates", "fırında patates yemeği", "oturtma yemeği", "ekonomik yemekler"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ekonomik ve doyurucu: fırında kıymalı patates oturtma.",
    body: `Patates oturtma, dilimlenmiş patateslerin üzerine kıymalı harç konularak fırında pişirildiği, ekonomik ve doyurucu bir ev yemeğidir. Malzemeleri çoğu mutfakta bulunur ve büyük bir tepside hazırlandığı için kalabalık sofralara uygundur. Çocuklu ailelerin de sevdiği bir yemektir.

## Malzemeler (4-6 kişilik)

- 5-6 orta boy patates
- Orta boy bir kâse dolusu kıyma
- 1 kuru soğan
- 2 sivri biber
- 1 domates
- 1 yemek kaşığı domates salçası
- 2 yemek kaşığı sıvı yağ
- Tuz, karabiber, pul biber
- Sos için: 1 yemek kaşığı salça, 1,5 su bardağı sıcak su
- Üzeri için domates ve biber dilimleri

## Patatesleri hazırlama

Patatesleri soyup parmak kalınlığında halkalar hâlinde kesin. Geleneksel tarifte patatesler kızartılır; daha hafif bir versiyon için yağlanmış tepside fırında yarı yumuşayana kadar pişirebilirsiniz.

## Kıymalı harç

Yağı tavada ısıtıp ince doğranmış soğanı kavurun. Kıymayı ekleyip suyunu çekene kadar pişirin. Doğranmış biberleri, salçayı ve rendelenmiş domatesi ekleyip birkaç dakika daha pişirin. Tuz ve baharatlarla tatlandırın.

## Tepsiye dizme

1. Patatesleri fırın kabına tek kat olacak şekilde dizin.
2. Her patatesin üzerine bir kaşık kıymalı harç koyun ya da harcı patateslerin üzerine eşitçe yayın.
3. Üzerlerine domates ve biber dilimleri yerleştirin.
4. Salçayı sıcak suyla açıp kabın kenarından dökün.

## Pişirme

Önceden ısıtılmış fırında, patatesler tamamen yumuşayıp üzeri hafifçe kızarana kadar pişirin. Sosun bir kısmı çekilmeli ama kabın tabanında bir miktar kalmalıdır. Kurursa az sıcak su ekleyin.

## Servis ve püf noktaları

Patates oturtmayı pirinç pilavı ve cacık ya da yoğurtla servis edin.

- Patatesleri eşit kalınlıkta kesmek aynı sürede pişmelerini sağlar.
- Patlıcanla da aynı yöntemle oturtma yapılabilir.
- Üzerine kaşar rendesi ekleyerek farklı bir lezzet elde edebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Patates oturtma kızartmadan yapılır mı?", a: "Evet. Patatesleri fırında yarı pişirerek daha hafif bir versiyon hazırlayabilirsiniz." },
      { q: "Patates oturtma önceden hazırlanabilir mi?", a: "Tepsiye dizilmiş hâlde birkaç saat buzdolabında bekletip pişirme öncesi sosunu ekleyebilirsiniz." },
      { q: "Patates oturtmanın yanına ne gider?", a: "Pirinç pilavı, cacık, yoğurt ve mevsim salatası iyi eşlikçilerdir." },
    ],
    services: MUTFAK,
    related: ["karniyarik-tarifi", "firinda-tavuk-ve-patates-tarifi", "yeni-evliler-icin-tasarruf"],
  },
  {
    slug: "turlu-tarifi",
    title: "Türlü Tarifi: Fırında Mevsim Sebzeleriyle Türlü",
    metaTitle: "Türlü Tarifi: Etli ve Etsiz Fırında Sebze Türlüsü",
    description: "Türlü nasıl yapılır? Patlıcan, kabak, biber, patates ve fasulye gibi mevsim sebzeleriyle etli ya da etsiz türlü, tencerede ve güveçte pişirme.",
    audience: "cift",
    keywords: ["türlü tarifi", "sebze türlüsü", "fırında türlü", "etli türlü", "yaz sebze yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yazın bütün sebzeleri bir arada: fırında renkli türlü.",
    body: `Türlü, adını içindeki çeşit çeşit sebzeden alan, yaz mevsiminin bereketini tek tencerede buluşturan bir yemektir. Etli ya da etsiz yapılabilir; tencerede, fırında ya da güveçte pişirilebilir. Pazardan alınan sebzeleri değerlendirmenin en lezzetli yollarından biridir.

## Malzemeler (4-6 kişilik)

- 1 patlıcan
- 1 kabak
- 1 patates
- Bir avuç taze fasulye
- 2 sivri biber, 1 kapya biber
- 1 kuru soğan, 2 diş sarımsak
- 2 domates
- Etli için: bir kâse kuşbaşı et
- 1 yemek kaşığı domates salçası
- Yarım su bardağı zeytinyağı ya da sıvı yağ
- Tuz, karabiber, pul biber
- 1 su bardağı sıcak su

## Sebzeleri hazırlama

Patlıcanı alacalı soyup küp doğrayın ve acılığının çıkması için tuzlu suda bekletin. Kabak, patates ve biberleri benzer büyüklükte doğrayın. Fasulyelerin uçlarını kesip ikiye bölün. Eşit büyüklükte doğramak sebzelerin aynı anda pişmesini sağlar.

## Etli türlü için

Etli yapacaksanız eti önce tencerede suyunu çekip kızarana kadar kavurun, ardından az sıcak su ekleyip yarı yumuşayana dek pişirin. Sebzeleri bu aşamada ekleyeceksiniz.

## Pişirme

1. Soğan ve sarımsağı yağda kavurun, salçayı ekleyin.
2. Pişmesi uzun süren sebzeleri, yani fasulye ve patatesi önce ekleyin.
3. Ardından süzülmüş patlıcanı, kabağı ve biberleri ilave edin.
4. Küp doğranmış domatesleri en üste yayın.
5. Tuz, baharatlar ve sıcak suyu ekleyip kapağı kapalı, kısık ateşte sebzeler yumuşayana kadar pişirin.

Fırın ya da güveç versiyonu için kavrulmuş soğan ve salçayı sebzelerle birlikte güvece alın, sıcak suyu ekleyip üzerini folyoyla kapatarak fırında pişirin. Son aşamada folyoyu açıp üzerinin kızarmasını sağlayın.

## Servis

Türlüyü sıcak ya da ılık olarak pilav ve yoğurtla servis edin. Etsiz versiyonu zeytinyağıyla hazırlandığında ılık olarak da çok lezzetlidir.

## Püf noktaları

- Türlüyü sık karıştırmayın; sebzeler dağılır.
- Mevsime göre bamya, bezelye ya da havuç da ekleyebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Türlüde hangi sebzeler kullanılır?", a: "Patlıcan, kabak, biber, patates, taze fasulye ve domates en yaygın olanlardır. Mevsime göre farklı sebzeler eklenebilir." },
      { q: "Türlü etsiz yapılır mı?", a: "Evet. Zeytinyağıyla hazırlanan etsiz türlü hafif ve lezzetli bir seçenektir." },
      { q: "Türlü fırında mı tencerede mi?", a: "İkisi de olur. Fırın ve güveç, sebzelerin daha kontrollü pişmesini ve üzerinin hafif kızarmasını sağlar." },
    ],
    services: MUTFAK,
    related: ["zeytinyagli-taze-fasulye-tarifi", "imam-bayildi-tarifi", "balkonda-sebze-yetistirme"],
  },
  {
    slug: "mantar-sote-tarifi",
    title: "Mantar Sote Tarifi: Tereyağlı ve Kekikli Mantar",
    metaTitle: "Mantar Sote Tarifi: Su Salmayan Tereyağlı Mantar",
    description: "Mantar sote nasıl yapılır? Mantarı yıkamadan temizleme, su salmaması için yüksek ateş, tereyağı, sarımsak ve kekikle soteleme, garnitür önerileri.",
    audience: "cift",
    keywords: ["mantar sote tarifi", "tereyağlı mantar", "su salmayan mantar", "mantar nasıl pişirilir", "garnitür"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dakikalar içinde hazır, tereyağı kokulu mantar sote.",
    body: `Mantar sote, birkaç dakikada hazırlanan, hem garnitür hem de hafif bir ana yemek olabilen pratik bir tariftir. Çoğu kişinin mantar pişirirken yaşadığı sorun, mantarın su salıp haşlanmış gibi kalmasıdır. Birkaç basit kurala uyarak mantarların kızarmış, aromalı ve lezzetli olmasını sağlayabilirsiniz.

## Malzemeler (2-3 kişilik)

- Orta boy bir kâse dolusu kültür mantarı
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı zeytinyağı
- 2 diş sarımsak
- 1 sivri biber (isteğe bağlı)
- Yarım çay kaşığı kekik
- Tuz, karabiber
- Kıyılmış maydanoz

## Mantarı temizleme

Mantarlar sünger gibi su çeker. Bu yüzden bol suda bekletmeyin. Nemli bir bez ya da kâğıt havluyla toprağını silmek en iyi yöntemdir. Yıkamanız gerekiyorsa hızla durulayıp hemen kurulayın. Mantarları dilimleyin ya da dörde bölün.

## Soteleme

1. Geniş bir tavayı zeytinyağıyla iyice ısıtın, ardından tereyağını ekleyin.
2. Mantarları tavaya tek kat olacak şekilde yayın. Tava kalabalıksa iki seferde pişirin.
3. İlk birkaç dakika karıştırmadan bekleyin; mantarların alt yüzü kızarsın.
4. Ardından karıştırarak diğer yüzlerini de kızartın.
5. Sarımsak ve biberi ekleyip kokusu çıkana kadar çevirin.
6. Tuzu en sonda ekleyin; erken eklenen tuz mantarın su salmasına neden olur.
7. Kekik ve karabiberle tatlandırıp ocaktan alın.

## Neden su salar?

Kalabalık tava, düşük ateş ve erken tuz mantarın su salmasının üç temel nedenidir. Yüksek ateş ve geniş tava, suyun hızla buharlaşmasını sağlar.

## Servis

Mantar soteyi et ya da tavuk yemeklerinin yanında garnitür olarak, kızarmış ekmek üzerinde başlangıç olarak ya da makarna ile birleştirerek ana yemek olarak sunabilirsiniz. Üzerine maydanoz serpin.

## Varyasyonlar

- Biraz krema ekleyerek kremalı mantar sos yapabilirsiniz.
- Kaşar rendesiyle fırında gratine edebilirsiniz.
- İstiridye ya da kestane mantarı gibi farklı türlerle de deneyebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Mantar neden su salar?", a: "Tavanın kalabalık olması, düşük ateş ve tuzun erken eklenmesi mantarın su salmasına neden olur." },
      { q: "Mantar yıkanır mı?", a: "Bol suda bekletilmemelidir. Nemli bir bezle silmek ya da hızla durulayıp kurulamak önerilir." },
      { q: "Mantar sote neyin yanında servis edilir?", a: "Et, tavuk, makarna ve kahvaltı tabaklarıyla iyi uyum sağlar." },
    ],
    services: MUTFAK,
    related: ["et-sote-tarifi", "tavuk-sote-tarifi", "evde-romantik-aksam-yemegi"],
  },
  {
    slug: "pirasa-yemegi-tarifi",
    title: "Pırasa Yemeği Tarifi: Zeytinyağlı Havuçlu Pırasa",
    metaTitle: "Zeytinyağlı Pırasa Tarifi: Havuçlu ve Pirinçli Pırasa",
    description: "Zeytinyağlı pırasa nasıl yapılır? Pırasayı temizleme, havuç ve pirinçle pişirme, limonla tatlandırma, soğuk servis ve kıymalı versiyon ipuçları.",
    audience: "cift",
    keywords: ["pırasa yemeği tarifi", "zeytinyağlı pırasa", "havuçlu pırasa", "kış sebze yemekleri", "zeytinyağlılar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarının hafif zeytinyağlısı: limonlu, havuçlu pırasa.",
    body: `Pırasa, kış aylarının en bereketli sebzelerinden biridir ve zeytinyağlı olarak pişirildiğinde hafif, lezzetli bir yemek olur. Havuç ve az pirinçle hazırlanan bu klasik tarif, limonla tatlandırıldığında çok ferah bir tat kazanır. Pırasayı sevmediğini söyleyenlerin bile beğendiği bir yemektir.

## Malzemeler (4 kişilik)

- 3-4 adet pırasa
- 1 havuç
- 1 kuru soğan
- 2 yemek kaşığı pirinç
- Yarım su bardağı zeytinyağı
- 1 tatlı kaşığı toz şeker
- Yarım limonun suyu
- Tuz
- 1,5 su bardağı sıcak su

## Pırasayı temizleme

Pırasanın kök kısmını ve koyu yeşil, sert yapraklarını kesin. Yaprakların arasında toprak kalabileceği için pırasayı boyuna ikiye bölüp akan suyun altında katlarını açarak iyice yıkayın. Ardından parmak boyu ya da halka şeklinde doğrayın.

## Pişirme

1. Zeytinyağını tencerede ısıtıp ince doğranmış soğanı kavurun.
2. Halka ya da yarım ay doğranmış havucu ekleyip birkaç dakika çevirin.
3. Pırasaları ekleyin ve hafifçe sönene kadar kavurun.
4. Yıkanmış pirinci, şekeri ve tuzu ekleyin.
5. Sıcak suyu ilave edip kapağı kapalı, kısık ateşte pırasa ve pirinç yumuşayana kadar pişirin.
6. Ocaktan almadan önce limon suyunu ekleyin.

## Soğuk servis

Zeytinyağlı pırasa, tencerede soğutulup oda sıcaklığında ya da soğuk olarak servis edilir. Bir gece dinlendiğinde lezzeti daha da oturur. Servis tabağına alırken yanına limon dilimi koyun.

## Kıymalı versiyon

Sıcak bir ana yemek isterseniz zeytinyağı yerine sıvı yağ kullanın ve soğanla birlikte bir avuç kıymayı kavurun. Bir yemek kaşığı salça ekleyip aynı şekilde pişirin. Kıymalı pırasa sıcak ve yoğurtla servis edilir.

## Püf noktaları

- Pırasayı uzun süre pişirmek rengini soldurur; yumuşayınca ocaktan alın.
- Pırasa yaprakları arasındaki toprağı iyi temizlemek yemeğin tadını korur.

${NOT_TARIF}`,
    faq: [
      { q: "Pırasa nasıl temizlenir?", a: "Boyuna ikiye bölüp katlarını açarak akan suyun altında yıkamak toprağın tamamen gitmesini sağlar." },
      { q: "Zeytinyağlı pırasa sıcak yenir mi?", a: "Geleneksel olarak soğuk ya da oda sıcaklığında servis edilir. Kıymalı versiyon ise sıcak yenir." },
      { q: "Pırasa yemeği kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["zeytinyagli-enginar-tarifi", "ispanak-yemegi-tarifi", "zeytinyagli-taze-fasulye-tarifi"],
  },
  {
    slug: "zeytinyagli-barbunya-tarifi",
    title: "Zeytinyağlı Barbunya Tarifi: Taze ve Kuru Barbunya",
    metaTitle: "Zeytinyağlı Barbunya Tarifi: Taze ve Kuru Barbunya Pilaki",
    description: "Zeytinyağlı barbunya nasıl yapılır? Taze ya da kuru barbunya hazırlama, havuç ve patatesle pişirme, kıvamı tutturma ve soğuk servis için tarif.",
    audience: "cift",
    keywords: ["zeytinyağlı barbunya", "barbunya pilaki", "taze barbunya", "kuru barbunya", "zeytinyağlı yemekler"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Meze sofralarının sevilen zeytinyağlısı: havuçlu barbunya pilaki.",
    body: `Zeytinyağlı barbunya, meze sofralarının ve öğle yemeklerinin sevilen zeytinyağlılarındandır. Yaz aylarında taze barbunya ile, diğer mevsimlerde ise kuru barbunya ile yapılabilir. Havuç ve patatesle zenginleşen bu yemek, soğuk servis edildiği için önceden hazırlanabilir.

## Malzemeler (4-6 kişilik)

- 2 su bardağı kuru barbunya ya da orta boy bir kâse taze barbunya
- 1 kuru soğan
- 3 diş sarımsak
- 1 havuç
- 1 patates
- 1 domates ya da 1 yemek kaşığı domates salçası
- Yarım su bardağı zeytinyağı
- 1 tatlı kaşığı toz şeker
- Tuz
- Yarım demet maydanoz
- Sıcak su

## Barbunyayı hazırlama

Kuru barbunya kullanıyorsanız bir gece önceden bol suda ıslatın. Ertesi gün suyunu değiştirerek yarı yumuşayana kadar haşlayın ve süzün. Taze barbunyayı ise kabuklarından ayıklayıp yıkamanız yeterlidir; ön haşlama gerekmez.

## Pişirme

1. Zeytinyağında doğranmış soğanı ve sarımsağı kavurun.
2. Küp doğranmış havuç ve patatesi ekleyip birkaç dakika çevirin.
3. Rendelenmiş domatesi ya da salçayı ekleyin.
4. Barbunyaları ilave edin.
5. Şeker, tuz ve barbunyaların üzerini hafifçe geçecek kadar sıcak su ekleyin.
6. Kapağı kapalı, kısık ateşte barbunya ve sebzeler yumuşayana kadar pişirin.

Suyu fazla kalırsa kapağı açık birkaç dakika pişirerek kıvamı ayarlayın. Pilakinin hafif sulu ama koyu kıvamlı olması idealdir.

## Soğutma ve servis

Yemeği tencerede soğumaya bırakın, ardından servis tabağına alıp üzerine bol kıyılmış maydanoz serpin. Limon dilimiyle servis edin. Buzdolabında bir gece dinlendiğinde lezzeti daha da güzelleşir.

## Püf noktaları

- Kuru barbunyayı tam yumuşatmadan haşlamak, zeytinyağlı pişirme sırasında dağılmasını önler.
- Zeytinyağının kalitesi yemeğin tadını doğrudan etkiler.
- Patates eklemek istemezseniz yalnızca havuçla da hazırlayabilirsiniz.

## Taze mi kuru mu?

Taze barbunya daha hafif ve tatlı bir lezzet verir, mevsiminde tercih edilir. Kuru barbunya ise yıl boyu bulunur ve daha doyurucu bir yemek olur.

${NOT_TARIF}`,
    faq: [
      { q: "Kuru barbunya ne kadar ıslatılmalı?", a: "Bir gece önceden bol suda ıslatmak yeterlidir. Islatma pişme süresini kısaltır." },
      { q: "Barbunya pilaki sıcak mı yenir?", a: "Zeytinyağlı barbunya genellikle soğuk ya da oda sıcaklığında servis edilir." },
      { q: "Barbunya kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["kuru-fasulye-tarifi", "zeytinyagli-taze-fasulye-tarifi", "pirasa-yemegi-tarifi"],
  },
  {
    slug: "tavuklu-guvec-tarifi",
    title: "Tavuklu Güveç Tarifi: Fırında Sebzeli Tavuk",
    metaTitle: "Tavuklu Güveç Tarifi: Fırında Sebzeli Tavuk Güveç",
    description: "Tavuklu güveç nasıl yapılır? Tavuk but ya da göğüs, mantar, biber ve domatesle güveçte fırınlama, kaşarlı versiyon ve güveç kabı kullanım ipuçları.",
    audience: "cift",
    keywords: ["tavuklu güveç tarifi", "fırında tavuk güveç", "sebzeli tavuk", "kaşarlı tavuk güveç", "güveç yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tek kapta hazırlanan, fırından mis kokular yayan tavuklu güveç.",
    body: `Tavuklu güveç, tavuk ve sebzelerin tek bir kapta, fırında yavaşça pişirildiği pratik bir yemektir. Hazırlığı kısa, bulaşığı azdır. Çeyizde gelen güveç kaplarınızı kullanmak için de güzel bir fırsattır. Porsiyonluk küçük güveçlerde hazırlandığında misafir sofralarında şık bir sunum sağlar.

## Malzemeler (4 kişilik)

- 3 adet kemiksiz tavuk but ya da 2 tavuk göğsü
- Bir avuç kültür mantarı
- 1 kuru soğan
- 2 sivri biber, 1 kapya biber
- 2 domates
- 2 diş sarımsak
- 1 yemek kaşığı domates salçası
- 3 yemek kaşığı sıvı yağ
- Tuz, karabiber, kekik, pul biber
- Yarım su bardağı sıcak su
- İsteğe göre kaşar rendesi

## Güveç kabı hakkında

Toprak güveçler ani ısı değişimine hassastır. Soğuk güveci doğrudan sıcak fırına koymayın; güveci soğuk fırına yerleştirip fırınla birlikte ısıtın. İlk kullanımdan önce güveçleri bir süre suda bekletmek, toprak kabın çatlamasını önlemeye yardımcı olabilir. Üretici önerilerine mutlaka göz atın.

## Hazırlık

Tavukları kuşbaşı doğrayın. Mantarları dilimleyin, soğan ve biberleri doğrayın, domateslerin kabuğunu soyup küp küp kesin.

## Pişirme

1. Bir tavada yağı ısıtıp tavukları hafifçe mühürleyin. Bu adım isteğe bağlıdır ama lezzeti artırır.
2. Soğan, biber ve sarımsağı ekleyip birkaç dakika çevirin.
3. Salçayı ekleyin ve kokusu çıkınca mantar ve domatesleri ilave edin.
4. Baharatları ve tuzu ekleyip karıştırın.
5. Karışımı güveç kabına ya da porsiyonluk güveçlere paylaştırın, sıcak suyu ekleyin.
6. Güveçleri soğuk fırına yerleştirin ve fırını açarak tavuklar pişip sos koyulaşana kadar pişirin.
7. Kaşarlı yapacaksanız son birkaç dakikada üzerine kaşar serpin ve eriyip kızarana kadar bekleyin.

## Servis

Güveçleri fırından dikkatle çıkarın; toprak kap uzun süre sıcak kalır. Ahşap bir altlık üzerinde sofraya getirin. Yanına pilav ya da taze ekmek koyun.

## Püf noktaları

- Kemiksiz but daha sulu kalır.
- Patates ya da patlıcan ekleyerek yemeği zenginleştirebilirsiniz.
- Sıcak güveci ıslak ya da soğuk bir zemine koymayın.

${NOT_TARIF}`,
    faq: [
      { q: "Güveç kabı nasıl kullanılır?", a: "Toprak güveci soğuk fırına koyup fırınla birlikte ısıtmak çatlamayı önler. Üreticinin kullanım önerilerine bakın." },
      { q: "Tavuklu güveç tencerede yapılır mı?", a: "Evet. Aynı malzemelerle tencerede de pişirilebilir; fırın daha yoğun bir aroma verir." },
      { q: "Tavuklu güveç önceden hazırlanabilir mi?", a: "Malzemeler güveçlere paylaştırılıp birkaç saat buzdolabında bekletilebilir. Pişirmeden önce oda sıcaklığına gelmelerini bekleyin." },
    ],
    services: MUTFAK,
    related: ["tavuk-sote-tarifi", "mantar-sote-tarifi", "yemek-takimi-secimi"],
  },
  {
    slug: "kuzu-incik-tarifi",
    title: "Kuzu İncik Tarifi: Fırında Yumuşacık Kuzu İncik",
    metaTitle: "Kuzu İncik Tarifi: Fırında ve Tencerede Kemikten Ayrılan Et",
    description: "Kuzu incik nasıl pişirilir? Mühürleme, sebze ve salçalı sosla tencerede ya da fırında uzun pişirme, kemikten ayrılan et için ipuçları ve püre ile servis.",
    audience: "cift",
    keywords: ["kuzu incik tarifi", "fırında kuzu incik", "kuzu eti yemekleri", "özel gün yemeği", "misafir yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Özel günlerin şık ana yemeği: kemiğinden ayrılan kuzu incik.",
    body: `Kuzu incik, uzun süre pişirildiğinde kemiğinden kendiliğinden ayrılan, yumuşacık bir et yemeğidir. Restoranlarda özel gün menülerinde sıkça yer alır ama evde de yapılması zor değildir; yalnızca zaman ister. Evlilik yıl dönümü ya da aile büyüklerini ağırlayacağınız özel bir akşam için iddialı bir ana yemektir.

## Malzemeler (4 kişilik)

- 4 adet kuzu incik
- 2 kuru soğan
- 1 havuç
- 4 diş sarımsak
- 1 yemek kaşığı domates salçası
- 2 domates
- 3 yemek kaşığı sıvı yağ
- 1 yemek kaşığı tereyağı
- 2 defne yaprağı
- Birkaç dal biberiye ya da kekik
- Tuz, karabiber
- Sıcak su

## Mühürleme

İncikleri kâğıt havluyla kurulayın. Geniş ve kalın tabanlı bir tencerede yağı iyice ısıtıp inciklerin her yüzünü kızarana kadar mühürleyin. Bu aşama hem renk hem de lezzet için önemlidir. Mühürlenen incikleri tencereden alın.

## Sos

Aynı tencerede iri doğranmış soğanı, havucu ve sarımsakları kavurun. Salçayı ekleyip kokusu çıkana kadar çevirin, ardından rendelenmiş domatesleri ekleyin. Defne yaprağı ve biberiyeyi ilave edin.

## Uzun pişirme

**Tencerede:** İncikleri sosun içine yerleştirin, yarısına gelecek kadar sıcak su ekleyin. Kapağı kapalı, en kısık ateşte et kemikten ayrılana kadar uzun süre pişirin. Ara ara inciklerin yönünü çevirin ve gerekirse sıcak su ekleyin.

**Fırında:** Sosla birlikte incikleri fırın kabına alın, sıcak suyu ekleyin ve kabın üzerini sıkıca folyoyla kapatın. Önceden ısıtılmış fırında düşük-orta ısıda uzun süre pişirin. Son aşamada folyoyu açıp üzerinin kızarmasını sağlayın.

Tuzu pişmenin ikinci yarısında ekleyin.

## Servis

Etin pişip pişmediğini çatalla anlayabilirsiniz; et kolayca ayrılmalıdır. İncikleri patates püresi, beğendi ya da bulgur pilavının üzerinde, tencerede kalan sosu gezdirerek servis edin. Sosu süzüp tereyağıyla birkaç dakika kaynatarak daha parlak bir sos elde edebilirsiniz.

## Püf noktaları

- Acele etmeyin; inciğin yumuşaması zaman alır.
- Bir gün önceden pişirilip ertesi gün ısıtılan incik daha lezzetli olabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Kuzu incik neden sert kalır?", a: "Yeterince uzun pişirilmediğinde sert kalır. Kısık ateşte sabırla pişirmek gerekir." },
      { q: "Kuzu incik düdüklüde pişer mi?", a: "Düdüklü tencere süreyi kısaltır. Ancak yavaş pişen inciğin lezzeti genellikle daha derindir." },
      { q: "Kuzu inciğin yanına ne gider?", a: "Patates püresi, beğendi, bulgur pilavı ve közlenmiş sebzeler iyi eşlikçilerdir." },
    ],
    services: MUTFAK,
    related: ["hunkar-begendi-tarifi", "tas-kebabi-tarifi", "evlilik-yildonumu-kutlama-fikirleri"],
  },
  {
    slug: "firinda-balik-tarifi",
    title: "Fırında Balık Tarifi: Sebzeli ve Limonlu Fırın Balık",
    metaTitle: "Fırında Balık Tarifi: Levrek, Çipura ve Somon Nasıl Pişirilir?",
    description: "Fırında balık nasıl yapılır? Levrek, çipura ya da somon seçimi, kâğıtta ve sebze yatağında pişirme, limon ve otlarla tatlandırma, kokusuz pişirme ipuçları.",
    audience: "cift",
    keywords: ["fırında balık tarifi", "fırında levrek", "fırında çipura", "kâğıtta balık", "fırında somon"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hafif ve şık bir akşam yemeği için sebze yatağında fırın balık.",
    body: `Fırında balık, hem hafif hem de şık bir akşam yemeğidir. Tava ya da ızgaraya göre daha az koku yapar ve sebzelerle birlikte tek tepside pişirildiği için hazırlığı kolaydır. Levrek, çipura ya da somon fileto ile başarılı sonuç alabilirsiniz. Romantik bir akşam yemeği için de iyi bir seçimdir.

## Malzemeler (2 kişilik)

- 2 adet temizlenmiş levrek ya da çipura veya 2 dilim somon fileto
- 2 patates
- 1 kuru soğan
- 1 kapya biber
- 1 domates
- 1 limon
- 3 yemek kaşığı zeytinyağı
- 2 diş sarımsak
- Birkaç dal dereotu ya da biberiye
- Tuz, karabiber, pul biber

## Balık seçimi

Taze balığın gözleri parlak, solungaçları kırmızı ve eti sıkı olmalıdır. Balıkçınızdan balığı temizlemesini isteyebilirsiniz. Bütün balık kullanıyorsanız gövdesine birkaç çizik atmak eşit pişmesini sağlar.

## Sebze yatağı

Patatesleri ince dilimleyin ve tepsiye serin. Üzerine halka doğranmış soğan, biber ve domates dilimlerini yerleştirin. Zeytinyağı, tuz ve karabiberle tatlandırın. Patatesler balıktan daha uzun pişeceği için tepsiyi önce sebzelerle birlikte fırına verip yarı yumuşatabilirsiniz.

## Balığı hazırlama ve pişirme

1. Balığın içine ve üzerine tuz, karabiber, ezilmiş sarımsak ve zeytinyağı sürün.
2. Karnına limon dilimleri ve otları yerleştirin.
3. Balığı sebze yatağının üzerine koyun.
4. Önceden ısıtılmış fırında balık pişene kadar pişirin. Bütün balık, filetodan daha uzun sürer.

Balığın eti çatalla kolayca ayrılıyor ve opak bir görünüm almışsa pişmiştir. Fazla pişirmek balığı kurutur.

## Kâğıtta balık

Yağlı kâğıdın ortasına sebzeleri ve balığı yerleştirip kenarlarını kıvırarak bir paket hâline getirin. Balık kendi buharında pişer, sulu ve kokusuz kalır. Paketi sofrada açmak şık bir sunum sağlar.

## Servis

Fırında balığı yanında roka salatası, limon ve isteğe göre tahinli sos ile servis edin. Balık kemiklerine dikkat edin; misafirleriniz için fileto tercih etmek pratik olabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Fırında balık kaç dakika pişer?", a: "Balığın türüne, büyüklüğüne ve fırına göre değişir. Etin opak olması ve kolayca ayrılması piştiğini gösterir." },
      { q: "Balık kokusu nasıl önlenir?", a: "Kâğıtta pişirmek ve limon, otlar kullanmak kokuyu azaltır. Pişirdikten sonra evi havalandırın." },
      { q: "Fırında balığın yanına ne gider?", a: "Roka salatası, közlenmiş sebzeler, pilav ve tahinli sos iyi uyum sağlar." },
    ],
    services: MUTFAK,
    related: ["evde-romantik-aksam-yemegi", "patates-salatasi-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
];
