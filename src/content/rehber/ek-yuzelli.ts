import type { Guide } from "./types";

/** 150. dalga: hafta sonu kahvaltısı ve meze tarifleri — pişi, krep, gözleme, yumurtalı ekmek, çılbır, şakşuka, haydari, humus. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZELLI: Guide[] = [
  {
    slug: "pisi-tarifi",
    title: "Pişi Tarifi: Kabarık ve Yumuşak Kahvaltı Pişisi",
    metaTitle: "Pişi Tarifi: Kabarık Mayalı Pişi Nasıl Yapılır?",
    description: "Kabarık ve yumuşak pişi nasıl yapılır? Mayalı hamur hazırlama, mayalanma, açma ve kızartma, yağ çekmemesi için ipuçları.",
    audience: "cift",
    keywords: ["pişi tarifi", "mayalı pişi", "kabarık pişi", "kahvaltılık hamur işi", "hafta sonu kahvaltısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hafta sonu kahvaltılarına sıcaklık katan kabarık pişi tarifi.",
    body: `Pişi, sıcak sıcak yenildiğinde kahvaltı sofrasının en sevilen lezzeti olur. Peynir, reçel ya da bal ile servis edilen bu kabarık hamur işi, hafta sonu kahvaltılarına keyif katar. Yeni evliler için birlikte hazırlanacak güzel bir kahvaltı tarifidir.

## Malzemeler (yaklaşık 10 adet)

- 1 su bardağı ılık su
- Yarım su bardağı ılık süt
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı tuz
- Aldığı kadar un (yaklaşık 3 su bardağı)
- Kızartmak için sıvı yağ

## Hamur

1. Ilık su, süt, şeker ve mayayı bir kapta karıştırıp birkaç dakika bekletin.
2. Tuz ve unu azar azar ekleyerek yumuşak ve ele hafif yapışan bir hamur yoğurun.
3. Hamurun üzerini örtüp ılık bir ortamda hacmi iki katına çıkana kadar mayalandırın.

## Açma

Mayalanan hamurdan mandalina büyüklüğünde parçalar koparın. Elinizi yağlayarak parçaları avucunuzda ya da tezgâhta yassılaştırın. Ortasını parmağınızla hafifçe bastırmak ya da küçük bir delik açmak pişinin eşit pişmesini sağlar.

## Kızartma

1. Derin bir tavada yağı orta ateşte ısıtın.
2. Açtığınız hamurları tavaya bırakın.
3. Bir yüzü kızarıp kabardığında çevirin ve diğer yüzünü de kızartın.
4. Kızaran pişileri kâğıt havlu üzerine alın.

## Yağ çekmemesi için

Yağın yeterince sıcak olması pişinin yağ çekmesini önler. Yağ çok sıcak olursa dışı yanar, içi çiğ kalır; orta ateş en iyi sonucu verir. Tavaya aynı anda fazla hamur atmamak da yağın ısısını korur.

## Servis

Pişileri sıcak servis edin. Beyaz peynir, kaşar, reçel, bal ve kaymakla çok yakışır. Bir kâse zeytin ve demli çay ile hafta sonu kahvaltısı tamamlanır.

## Varyasyonlar

Hamurun içine peynir koyarak peynirli pişi, hamura yoğurt ekleyerek daha yumuşak bir pişi hazırlayabilirsiniz. Mayasız ve yoğurtlu hızlı pişi tarifleri de vardır, ancak mayalı pişi daha kabarık olur.

## Önceden hazırlama

Hamuru akşamdan hazırlayıp buzdolabında yavaş mayalandırabilirsiniz. Sabah oda sıcaklığına geldikten sonra açıp kızartmak, kahvaltı hazırlığını kısaltır.

${NOT_TARIF}`,
    faq: [
      { q: "Pişi neden yağ çeker?", a: "Yağ yeterince sıcak değilse pişi yağ çeker. Orta ateşte iyice ısınmış yağ kullanın." },
      { q: "Pişi hamuru akşamdan hazırlanır mı?", a: "Evet. Buzdolabında yavaş mayalandırıp sabah oda sıcaklığına getirdikten sonra kızartabilirsiniz." },
      { q: "Pişinin yanına ne yenir?", a: "Beyaz peynir, kaşar, reçel, bal ve kaymak pişinin en sevilen eşlikçileridir." },
    ],
    services: MUTFAK,
    related: ["kahvalti-sofrasi-hazirlama", "menemen-tarifi", "pogaca-tarifi", "kahvalti-takimi-secimi"],
  },
  {
    slug: "krep-tarifi",
    title: "Krep Tarifi: İnce, Yumuşak ve Yırtılmayan Krep",
    metaTitle: "Krep Tarifi: İnce Krep Nasıl Yapılır? Tatlı ve Tuzlu",
    description: "İnce ve yırtılmayan krep nasıl yapılır? Krep hamuru, dinlendirme, tava ve ısı ayarı, çevirme tekniği, tatlı ve tuzlu iç seçenekleri; hafta sonu kahvaltısı için kolay krep tarifi.",
    audience: "cift",
    keywords: ["krep tarifi", "ince krep", "krep nasıl yapılır", "tatlı krep", "kahvaltılık krep"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tatlı ya da tuzlu, ince ve yumuşak krep yapmanın püf noktaları.",
    body: `Krep, az malzemeyle hazırlanan, tatlı ya da tuzlu pek çok iç malzemeyle zenginleştirilebilen pratik bir tariftir. Hafta sonu kahvaltılarında, ara öğünlerde ve tatlı krizlerinde kısa sürede hazırlanabilir.

## Malzemeler (yaklaşık 8–10 adet)

- 2 adet yumurta
- 1,5 su bardağı süt
- 1 su bardağı un
- 1 yemek kaşığı eritilmiş tereyağı ya da sıvı yağ
- Bir tutam tuz
- Tatlı krep için 1 yemek kaşığı şeker (isteğe bağlı)

## Hamur

1. Yumurta ve sütü bir kapta çırpın.
2. Unu azar azar ekleyerek topak kalmayana kadar çırpın.
3. Eritilmiş tereyağı ve tuzu ekleyin. Tatlı krep yapacaksanız şekeri de ekleyin.
4. Hamur akışkan, kıvamı süt ile yoğurt arasında olmalıdır. Çok koyu ise biraz süt ekleyin.

## Dinlendirme

Hamuru en az birkaç dakika, mümkünse daha uzun dinlendirmek unun suyu çekmesini sağlar ve krepin yırtılmasını önler.

## Pişirme

1. Yapışmaz bir tavayı orta ateşte ısıtın ve bir kâğıt havluyla çok az yağ sürün.
2. Bir kepçe hamuru tavanın ortasına dökün ve tavayı çevirerek hamuru ince bir tabaka halinde yayın.
3. Kenarları kızarıp kalkmaya başladığında spatula ile çevirin.
4. Diğer yüzünü kısa bir süre pişirip tabağa alın.

## Yırtılmaması için

Tavanın yeterince ısınmış olması, hamurun dinlendirilmesi ve krepi erken çevirmemek en önemli noktalardır. İlk krep genellikle deneme kabul edilir; tavanın ısısını ayarlamanıza yardımcı olur.

## Tatlı iç seçenekleri

- Fındık kreması ve muz
- Bal ve ceviz
- Reçel ve kaymak
- Taze meyve ve pudra şekeri

## Tuzlu iç seçenekleri

- Kaşar peyniri ve mantar
- Beyaz peynir ve maydanoz
- Tavuk ve sebze
- Ispanak ve peynir

## Servis

Krepleri katlayarak ya da rulo yaparak servis edin. Kalabalık bir kahvaltıda farklı iç malzemeleri küçük kâselerde sunup herkesin kendi krepini hazırlamasını sağlamak eğlenceli bir sofra oluşturur.

## Saklama

Pişmiş krepler arasına yağlı kâğıt koyarak buzdolabında bir iki gün saklanabilir. Tavada kısa süre ısıtarak tüketebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Krep neden yırtılır?", a: "Hamur dinlendirilmediğinde, tava yeterince ısınmadığında ya da krep erken çevrildiğinde yırtılabilir." },
      { q: "Krep hamuru ne kadar dinlenmeli?", a: "En az birkaç dakika dinlendirmek yeterlidir; daha uzun süre dinlendirmek krepin daha esnek olmasını sağlar." },
      { q: "Krep önceden yapılabilir mi?", a: "Evet. Aralarına yağlı kâğıt koyarak buzdolabında saklayıp tavada ısıtabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["kahvalti-sofrasi-hazirlama", "pisi-tarifi", "tava-seti-secimi", "evde-birlikte-yemek-yapmak"],
  },
  {
    slug: "gozleme-tarifi",
    title: "Gözleme Tarifi: Evde Tavada Peynirli ve Patatesli Gözleme",
    metaTitle: "Gözleme Tarifi: Tavada Evde Gözleme Nasıl Yapılır?",
    description: "Evde tavada gözleme nasıl yapılır? Mayasız gözleme hamuru, ince açma, peynirli, patatesli ve ıspanaklı iç harçlar, tavada pişirme ve tereyağı ile servis.",
    audience: "cift",
    keywords: ["gözleme tarifi", "tavada gözleme", "peynirli gözleme", "patatesli gözleme", "yufkadan gözleme"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Evde tavada peynirli ve patatesli gözleme yapmak için adım adım tarif.",
    body: `Gözleme, köy kahvaltılarının ve yayla yolculuklarının vazgeçilmez lezzetidir. Geleneksel olarak sacda pişirilse de evde tavada da kolayca yapılabilir. Farklı iç harçlarla hem kahvaltıda hem de hafif bir akşam yemeğinde sunulabilir.

## Malzemeler (4 adet)

Hamur için:
- 3 su bardağı un
- 1 su bardağı ılık su
- Yarım su bardağı yoğurt
- 1 tatlı kaşığı tuz
- 2 yemek kaşığı sıvı yağ

Peynirli iç için:
- Ufalanmış beyaz peynir
- Kıyılmış maydanoz

Patatesli iç için:
- Haşlanmış ve ezilmiş patates
- Pul biber, karabiber, tuz
- Kavrulmuş soğan (isteğe bağlı)

Üzeri için:
- Eritilmiş tereyağı

## Hamur

Tüm hamur malzemelerini karıştırıp yumuşak bir hamur yoğurun. Hamuru dört eşit parçaya bölün ve üzeri örtülü olarak bir süre dinlendirin. Dinlenen hamur daha kolay ve ince açılır.

## İç harçlar

Peynirli harç için peynir ve maydanozu karıştırın. Patatesli harç için ezilmiş patatesi baharatlar ve isteğe göre kavrulmuş soğanla karıştırın. Ispanaklı harç için ıspanağı soğanla kavurup peynirle birleştirebilirsiniz.

## Açma ve doldurma

1. Her hamur parçasını unlanmış tezgâhta oklavayla mümkün olduğunca ince açın.
2. Hamurun yarısına iç harcı yayın.
3. Diğer yarısını üzerine kapatın ve kenarlarını bastırarak yapıştırın.

## Tavada pişirme

1. Geniş bir tavayı orta ateşte ısıtın. Yağ kullanmadan ya da çok az yağla pişirilebilir.
2. Gözlemeyi tavaya yerleştirin.
3. Alt yüzü kızarıp benekler oluştuğunda çevirin.
4. Diğer yüzünü de pişirin.
5. Tavadan alır almaz üzerine eritilmiş tereyağı sürün.

## Hazır yufka ile pratik gözleme

Zamanınız kısıtlıysa hazır yufka kullanabilirsiniz. Yufkayı dörde katlayarak bir zarf oluşturun, içine harcı koyup kapatın ve üzerine az süt ile yağ karışımı sürerek tavada pişirin.

## Servis

Gözlemeyi dilimleyerek sıcak servis edin. Yanına ayran ve çay çok yakışır. Kahvaltıda ya da hafif bir akşam yemeği olarak sunabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Gözleme tavada yapılır mı?", a: "Evet. Geniş bir tavada orta ateşte, yağsız ya da çok az yağla pişirilebilir." },
      { q: "Gözleme hamuru mayalı mı?", a: "Geleneksel gözleme genellikle mayasız yapılır. Yoğurt eklemek hamuru yumuşatır." },
      { q: "Hazır yufkadan gözleme olur mu?", a: "Olur. Yufkayı katlayıp iç harcı koyarak tavada pişirmek pratik bir alternatiftir." },
    ],
    services: MUTFAK,
    related: ["kahvalti-sofrasi-hazirlama", "pisi-tarifi", "sigara-boregi-tarifi", "karadeniz-yayla-balayi"],
  },
  {
    slug: "yumurtali-ekmek-tarifi",
    title: "Yumurtalı Ekmek Tarifi: Bayat Ekmeği Değerlendiren Kahvaltılık",
    metaTitle: "Yumurtalı Ekmek Tarifi: Tuzlu ve Tatlı Versiyonlar",
    description: "Yumurtalı ekmek nasıl yapılır? Bayat ekmeği değerlendirme, sütlü yumurta karışımı, tavada kızartma, peynirli tuzlu ve tarçınlı tatlı versiyonlar.",
    audience: "cift",
    keywords: ["yumurtalı ekmek tarifi", "bayat ekmek değerlendirme", "tatlı yumurtalı ekmek", "kahvaltılık tarifler", "pratik kahvaltı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bayat ekmeği lezzetli bir kahvaltılığa dönüştüren yumurtalı ekmek tarifi.",
    body: `Yumurtalı ekmek, bayat ekmeği değerlendirmenin en lezzetli yollarından biridir. Birkaç dakikada hazırlanır, hem tuzlu hem tatlı versiyonlarıyla kahvaltı sofrasını zenginleştirir. Ekmek israfını azaltmak isteyen yeni evliler için de pratik bir alışkanlıktır.

## Malzemeler (2 kişilik)

- 4–6 dilim bayat ekmek
- 2 adet yumurta
- Yarım su bardağı süt
- Bir tutam tuz
- Kızartmak için tereyağı ya da sıvı yağ

Tuzlu versiyon için:
- Rendelenmiş kaşar ya da ufalanmış beyaz peynir
- Kıyılmış maydanoz
- Pul biber

Tatlı versiyon için:
- 1 yemek kaşığı şeker
- Bir tutam tarçın
- Servis için bal ya da pudra şekeri

## Yapılışı

1. Yumurta, süt ve tuzu derin bir tabakta çırpın.
2. Tuzlu versiyon için maydanoz ve pul biberi karışıma ekleyin. Tatlı versiyon için şeker ve tarçını ekleyin.
3. Tavada yağı ısıtın.
4. Ekmek dilimlerini karışıma batırın; her iki yüzü de yumurtayı emmeli, ama ekmek dağılacak kadar ıslanmamalıdır.
5. Ekmekleri tavaya yerleştirin ve her iki yüzü altın rengi alana kadar kızartın.
6. Tuzlu versiyonda ekmeği çevirdikten sonra üzerine peynir serpip kapağı kapatarak peynirin erimesini sağlayabilirsiniz.

## Neden bayat ekmek?

Taze ekmek yumurtayı fazla emer ve tavada dağılabilir. Bir iki günlük bayat ekmek ise yumurtayı dengeli emer ve dışı kıtır, içi yumuşak bir doku verir.

## Tatlı yumurtalı ekmek

Tatlı versiyon, dünya mutfaklarında da sevilen bir kahvaltılıktır. Tarçınlı ve şekerli karışıma batırılan ekmekler, üzerine bal, pudra şekeri ya da taze meyve eklenerek servis edilir.

## Servis

Tuzlu yumurtalı ekmeği zeytin, domates ve çayla; tatlı versiyonu bal, meyve ve sütlü kahveyle servis edebilirsiniz.

## İsrafı azaltmak

Bayat ekmekleri dilimleyip dondurucuda saklamak, istediğiniz zaman yumurtalı ekmek yapmanızı sağlar. Bayat ekmekten ayrıca galeta unu ve kıtır ekmek de hazırlayabilirsiniz. Mutfakta israfı azaltmak, ortak bütçenize de katkı sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Yumurtalı ekmek neden taze ekmekle olmaz?", a: "Taze ekmek yumurtayı fazla emer ve dağılabilir. Bayat ekmek daha dengeli bir sonuç verir." },
      { q: "Yumurtalı ekmeğe süt koyulur mu?", a: "Evet. Süt ekmeğin içini daha yumuşak yapar; tercihe göre koyulmayabilir." },
      { q: "Tatlı yumurtalı ekmek nasıl yapılır?", a: "Yumurta karışımına şeker ve tarçın ekleyip kızartın; bal ya da pudra şekeriyle servis edin." },
    ],
    services: MUTFAK,
    related: ["kahvalti-sofrasi-hazirlama", "menemen-tarifi", "yeni-evliler-icin-tasarruf", "dugunde-artan-yemek"],
  },
  {
    slug: "cilbir-tarifi",
    title: "Çılbır Tarifi: Sarımsaklı Yoğurtta Poşe Yumurta",
    metaTitle: "Çılbır Tarifi: Poşe Yumurta Nasıl Yapılır?",
    description: "Çılbır nasıl yapılır? Poşe yumurta pişirme tekniği, sirkeli su, sarımsaklı yoğurt, pul biberli tereyağı sosu ve servis.",
    audience: "cift",
    keywords: ["çılbır tarifi", "poşe yumurta", "çılbır nasıl yapılır", "sarımsaklı yoğurtlu yumurta", "şık kahvaltı tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sarımsaklı yoğurt ve biberli tereyağıyla şık bir kahvaltılık: çılbır.",
    body: `Çılbır, sarımsaklı yoğurdun üzerine yerleştirilen poşe yumurta ve pul biberli tereyağı sosundan oluşan klasik bir Türk lezzetidir. Osmanlı mutfağından günümüze gelen bu tarif, kahvaltı sofralarına şık bir dokunuş katar. Poşe yumurta tekniğini bir kez öğrendiğinizde çok kolay hazırlanır.

## Malzemeler (2 kişilik)

- 4 adet taze yumurta
- 1,5 su bardağı süzme yoğurt
- 1–2 diş sarımsak
- 1 yemek kaşığı sirke
- Tuz

Sos için:
- 2 yemek kaşığı tereyağı
- 1 tatlı kaşığı pul biber

Servis için:
- Kıyılmış dereotu (isteğe bağlı)
- Taze ekmek

## Sarımsaklı yoğurt

Yoğurdu ezilmiş sarımsak ve bir tutam tuzla karıştırın. Yoğurdu oda sıcaklığında kullanmak, sıcak yumurtayla daha uyumlu bir lezzet verir. Servis tabaklarına paylaştırın.

## Poşe yumurta

1. Geniş ve derin bir tencerede suyu kaynatın, ardından ateşi kısarak suyun hafifçe fokurdamasını sağlayın.
2. Suya sirke ekleyin; sirke yumurta beyazının toparlanmasına yardımcı olur.
3. Yumurtayı önce küçük bir kâseye kırın.
4. Kaşıkla suda hafif bir girdap oluşturun ve yumurtayı girdabın ortasına yavaşça bırakın.
5. Beyaz kısım pişip sarısı yumuşak kalana kadar kısa bir süre pişirin.
6. Kevgirle alıp kâğıt havlu üzerinde suyunu süzdürün.

## Taze yumurtanın önemi

Taze yumurtaların beyazı daha sıkı olduğu için suda dağılmadan toparlanır. Eski yumurtalarda beyaz suya yayılabilir.

## Biberli tereyağı

Tereyağını küçük bir tavada eritin ve pul biberi ekleyin. Tereyağı köpürmeye başladığında ocaktan alın; biberin yanmamasına dikkat edin.

## Servis

Poşe yumurtaları sarımsaklı yoğurdun üzerine yerleştirin. Üzerine biberli tereyağını gezdirin ve isteğe göre dereotu serpin. Taze ekmekle hemen servis edin; çılbır sıcakken yenmelidir.

## İlk denemede

Poşe yumurta ilk denemede mükemmel olmayabilir. Suyun çok kaynamaması ve yumurtanın nazikçe bırakılması pratikle kolaylaşır. Hafta sonu kahvaltısında birlikte denemek eğlenceli bir mutfak deneyimi olabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Poşe yumurta neden dağılır?", a: "Su çok kaynarsa ya da yumurta taze değilse beyaz dağılabilir. Hafif fokurdayan su ve taze yumurta kullanın." },
      { q: "Çılbırda yoğurt sıcak mı olmalı?", a: "Oda sıcaklığındaki yoğurt sıcak yumurta ile daha uyumlu bir lezzet verir." },
      { q: "Poşe yumurtada sirke şart mı?", a: "Şart değildir, ancak beyazın toparlanmasına yardımcı olur." },
    ],
    services: MUTFAK,
    related: ["menemen-tarifi", "kahvalti-sofrasi-hazirlama", "pisi-tarifi", "evde-birlikte-yemek-yapmak"],
  },
  {
    slug: "saksuka-tarifi",
    title: "Şakşuka Tarifi: Patlıcanlı ve Domates Soslu Zeytinyağlı Meze",
    metaTitle: "Şakşuka Tarifi: Patlıcan Mezesi Nasıl Yapılır?",
    description: "Şakşuka nasıl yapılır? Patlıcan, kabak ve biberi kızartma ya da fırınlama, sarımsaklı domates sosu hazırlama, soğuk servis ve yoğurtlu sunum.",
    audience: "cift",
    keywords: ["şakşuka tarifi", "patlıcan mezesi", "domates soslu patlıcan", "fırında şakşuka", "meze tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Misafir sofralarının sevilen mezesi şakşukayı evde yapmak için tarif.",
    body: `Şakşuka, kızartılmış ya da fırınlanmış sebzelerin sarımsaklı domates sosuyla buluştuğu klasik bir zeytinyağlı mezedir. Soğuk servis edildiği için önceden hazırlanabilir ve misafir sofralarında, kına ve nişan menülerinde sıkça yer alır.

## Malzemeler (4–6 kişilik)

- 2 adet patlıcan
- 1 adet kabak
- 2–3 adet sivri ya da çarliston biber
- 1 adet patates (isteğe bağlı)
- Kızartmak için sıvı yağ (ya da fırın için birkaç kaşık zeytinyağı)
- Tuz

Sos için:
- 3 adet olgun domates ya da 1 kutu rendelenmiş domates
- 1 yemek kaşığı domates salçası
- 3 diş sarımsak
- 2 yemek kaşığı zeytinyağı
- Tuz, pul biber, bir tutam şeker

## Sebze hazırlığı

Patlıcanları alacalı soyup küp şeklinde doğrayın ve tuzlu suda bir süre bekletin. Bu işlem acılığını alır ve daha az yağ çekmesini sağlar. Kabak ve patatesi de küp şeklinde, biberleri iri halkalar halinde doğrayın.

## Kızartma ya da fırınlama

Geleneksel yöntemde sebzeler kızgın yağda ayrı ayrı kızartılır ve kâğıt havlu üzerinde yağı süzdürülür. Daha hafif bir versiyon için sebzeleri zeytinyağı ve tuzla harmanlayıp yağlı kâğıt serili tepside fırında kızarana kadar pişirebilirsiniz.

## Sos

1. Tavada zeytinyağını ısıtıp ezilmiş sarımsağı kısa bir süre kavurun.
2. Salçayı ekleyip karıştırın.
3. Rendelenmiş domatesi ekleyin ve sos koyulaşana kadar pişirin.
4. Tuz, pul biber ve bir tutam şeker ekleyin. Şeker domatesin ekşiliğini dengeler.

## Birleştirme

Kızartılmış ya da fırınlanmış sebzeleri servis tabağına alın. Sıcak sosu üzerine dökün ve hafifçe karıştırın. Şakşukayı oda sıcaklığına gelene kadar bekletin, ardından buzdolabında soğutun.

## Servis

Şakşuka soğuk servis edilir. İsteğe göre yanında sarımsaklı yoğurtla sunulabilir. Taze ekmek ve diğer mezelerle birlikte misafir sofralarında güzel bir seçenektir.

## Önceden hazırlama

Şakşuka bir gün önceden hazırlanabilir; dinlendikçe lezzeti daha da oturur. Buzdolabında kapalı kapta birkaç gün saklanabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Şakşuka sıcak mı soğuk mu yenir?", a: "Geleneksel olarak soğuk ya da oda sıcaklığında servis edilir." },
      { q: "Şakşuka kızartmadan yapılır mı?", a: "Evet. Sebzeleri fırında zeytinyağıyla pişirmek daha hafif bir alternatiftir." },
      { q: "Şakşuka önceden hazırlanabilir mi?", a: "Bir gün önceden hazırlanabilir; dinlendikçe lezzeti daha iyi oturur." },
    ],
    services: MUTFAK,
    related: ["karniyarik-tarifi", "haydari-tarifi", "humus-tarifi", "kina-gecesi-menusu"],
  },
  {
    slug: "haydari-tarifi",
    title: "Haydari Tarifi: Süzme Yoğurtlu ve Naneli Meze",
    metaTitle: "Haydari Tarifi: Süzme Yoğurtla Kolay Meze",
    description: "Haydari nasıl yapılır? Süzme yoğurt, beyaz peynir, sarımsak, dereotu ve nane ile hazırlanan haydari tarifi; kıvam ayarı.",
    audience: "cift",
    keywords: ["haydari tarifi", "haydari nasıl yapılır", "yoğurtlu meze", "süzme yoğurt mezesi", "kolay meze tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Beş dakikada hazırlanan, misafir sofralarının vazgeçilmezi haydari.",
    body: `Haydari, süzme yoğurt ve beyaz peynirin sarımsak ve yeşilliklerle buluştuğu, beş dakikada hazırlanan pratik bir mezedir. Izgara etlerin, köftelerin ve kızartmaların yanında sunulduğu gibi tek başına ekmekle de yenebilir. Misafir sofralarında her zaman ilk biten mezelerden biridir.

## Malzemeler (4–6 kişilik)

- 2 su bardağı süzme yoğurt
- Yarım su bardağı ufalanmış beyaz peynir
- 1–2 diş sarımsak
- Yarım demet dereotu
- Birkaç dal taze nane ya da 1 tatlı kaşığı kuru nane
- 2 yemek kaşığı zeytinyağı
- Tuz (peynirin tuzuna göre)

Üzeri için:
- 1 yemek kaşığı tereyağı
- 1 tatlı kaşığı kuru nane
- Pul biber (isteğe bağlı)

## Yapılışı

1. Süzme yoğurdu geniş bir kâseye alın.
2. Beyaz peyniri çatalla iyice ezin ve yoğurda ekleyin.
3. Ezilmiş sarımsak, ince kıyılmış dereotu ve naneyi ekleyin.
4. Zeytinyağını ilave edip karıştırın.
5. Tuzunu peynirin tuzuna göre ayarlayın.

## Kıvam

Haydarinin kıvamı koyu olmalıdır. Süzme yoğurt bulamazsanız normal yoğurdu bir tülbentte birkaç saat süzdürerek kendi süzme yoğurdunuzu hazırlayabilirsiniz. Normal yoğurtla yapılan haydari daha sulu olur.

## Tereyağlı nane sosu

Tereyağını küçük bir tavada eritin ve kuru naneyi ekleyin. İsterseniz pul biber de ekleyebilirsiniz. Haydariyi servis tabağına alıp ortasını kaşıkla hafifçe çukurlaştırın ve sosu bu çukura dökün.

## Servis

Haydariyi soğuk servis edin. Yanında taze ekmek, kızarmış pide ya da sebze çubukları sunabilirsiniz. Izgara et ve köfte menülerinde, mezelerin yanında çok yakışır.

## Varyasyonlar

- **Cevizli haydari:** Dövülmüş ceviz içi ekleyin.
- **Acılı haydari:** Pul biber ya da acı biber salçası ekleyin.
- **Lor peynirli haydari:** Beyaz peynir yerine lor kullanarak daha hafif bir versiyon hazırlayın.

## Saklama

Haydari buzdolabında kapalı kapta bir iki gün saklanabilir. Sarımsak bekledikçe daha belirgin hale gelir; misafir sofrası için servise yakın hazırlamak daha dengeli bir lezzet sunar.

${NOT_TARIF}`,
    faq: [
      { q: "Haydari normal yoğurtla yapılır mı?", a: "Yapılabilir, ama sulu olur. Yoğurdu tülbentte süzdürerek koyulaştırabilirsiniz." },
      { q: "Haydari ile cacık arasındaki fark nedir?", a: "Haydari süzme yoğurt ve peynirle yapılan koyu bir mezedir; cacık ise sulu, salatalıklı bir yoğurt yemeğidir." },
      { q: "Haydari kaç gün saklanır?", a: "Buzdolabında kapalı kapta bir iki gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["saksuka-tarifi", "humus-tarifi", "izmir-kofte-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "humus-tarifi",
    title: "Humus Tarifi: Pürüzsüz Nohut ve Tahin Mezesi",
    metaTitle: "Humus Tarifi: Pürüzsüz Humus Nasıl Yapılır?",
    description: "Pürüzsüz humus nasıl yapılır? Nohut haşlama, kabuk ayıklama, tahin, limon ve sarımsakla ezme, kıvam ayarı, sıcak humus seçeneği ve servis.",
    audience: "cift",
    keywords: ["humus tarifi", "pürüzsüz humus", "humus nasıl yapılır", "nohut mezesi", "sıcak humus"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Nohut ve tahinle pürüzsüz humus yapmanın püf noktaları.",
    body: `Humus, nohut ve tahinin limon ve sarımsakla buluştuğu, Ortadoğu ve Güneydoğu Anadolu mutfaklarının sevilen mezesidir. Vejetaryen ve vegan misafirler için de uygun olduğu için misafir sofralarında güvenle sunulabilir.

## Malzemeler (4–6 kişilik)

- 2 su bardağı haşlanmış nohut
- Yarım su bardağı tahin
- 1 limonun suyu
- 1–2 diş sarımsak
- 3–4 yemek kaşığı nohut haşlama suyu ya da soğuk su
- 2 yemek kaşığı zeytinyağı
- 1 çay kaşığı kimyon
- Tuz

Üzeri için:
- Zeytinyağı
- Pul biber ya da toz kırmızı biber
- Birkaç bütün nohut ve kıyılmış maydanoz

## Nohut hazırlığı

Kuru nohutları bir gece önceden ıslatıp ertesi gün iyice yumuşayana kadar haşlayın. Haşlama suyunun bir kısmını ayırın. Nohutların çok yumuşak olması pürüzsüz bir humusun ilk şartıdır.

## Kabuk ayıklama

Haşlanmış nohutların kabuklarını ayıklamak zahmetli bir iş olsa da humusun çok daha pürüzsüz olmasını sağlar. Nohutları avuçlarınız arasında hafifçe ovarak kabukları kolayca ayırabilirsiniz.

## Yapılışı

1. Nohutları mutfak robotuna ya da blendera alın.
2. Tahin, limon suyu, sarımsak, kimyon ve tuzu ekleyin.
3. Robotu çalıştırın ve karışım ezilmeye başladığında nohut suyunu azar azar ekleyin.
4. Zeytinyağını ekleyip pürüzsüz bir kıvam alana kadar çekmeye devam edin.
5. Tuz ve limonu tadarak ayarlayın.

## Kıvam

Humus çok koyu olursa birkaç kaşık daha nohut suyu ya da buz gibi soğuk su ekleyin. Soğuk su humusun daha açık renkli ve hafif olmasını sağlar.

## Sıcak humus

Bazı yörelerde humus fırında, üzerine tereyağı ve pastırma eklenerek sıcak servis edilir. Humusu fırın kabına alıp üzerine tereyağı gezdirerek kısa bir süre fırınlayabilirsiniz.

## Servis

Humusu servis tabağına yayın ve kaşıkla ortasında bir çukur açın. Zeytinyağı gezdirin, pul biber, bütün nohut ve maydanozla süsleyin. Pide, lavaş ya da sebze çubuklarıyla servis edin.

## Saklama

Humus buzdolabında kapalı kapta birkaç gün saklanabilir. Üzerine ince bir tabaka zeytinyağı dökmek kurumasını önler.

${NOT_TARIF}`,
    faq: [
      { q: "Humus neden pürüzsüz olmaz?", a: "Nohutlar yeterince yumuşak haşlanmazsa ya da kabukları ayıklanmazsa humus pürüzlü olabilir." },
      { q: "Konserve nohutla humus yapılır mı?", a: "Yapılabilir. Nohutları yıkayıp birkaç dakika haşlamak daha yumuşak bir sonuç verir." },
      { q: "Humus vegan mı?", a: "Klasik humus tarifi hayvansal ürün içermez. Sıcak humusta tereyağı ve pastırma kullanılırsa vegan olmaz." },
    ],
    services: MUTFAK,
    related: ["haydari-tarifi", "saksuka-tarifi", "kis-dugunu-ikramlari", "blender-ve-mutfak-robotu-secimi"],
  },
];
