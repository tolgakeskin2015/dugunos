import type { Guide } from "./types";

/** 168. dalga: dünya mutfağı temelleri — pizza, mantarlı risotto, lazanya, pankek, waffle, omlet, hamburger, falafel, kremalı makarna, pesto, tavuk wrap, damla çikolatalı kurabiye. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISSEKIZ: Guide[] = [
  {
    slug: "ev-yapimi-pizza-tarifi",
    title: "Ev Yapımı Pizza Tarifi: İnce Hamur ve Domates Sosu",
    metaTitle: "Ev Yapımı Pizza Tarifi: İnce Hamur, Sos ve Fırın Ayarı",
    description: "Evde pizza nasıl yapılır? Mayalı ince hamur, ev yapımı domates sosu, malzeme dizimi, fırın sıcaklığı ve tepsi seçimi ile çıtır tabanlı pizza için püf noktaları.",
    audience: "cift",
    keywords: ["ev yapımı pizza tarifi", "pizza hamuru nasıl yapılır", "ince hamur pizza", "pizza sosu tarifi", "evde pizza"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Cumartesi akşamlarının favorisi: çıtır tabanlı ev yapımı pizza.",
    body: `Ev yapımı pizza, yeni evli çiftlerin birlikte mutfağa girip eğlenerek hazırlayabileceği en keyifli tariflerden biridir. Hamuru yoğurmak, sosu kaynatmak ve malzemeleri dizmek birlikte yapıldığında küçük bir ev partisine dönüşür. Çıtır bir taban için hamurun dinlenmesi ve fırının iyice ısınması en önemli iki noktadır.

## Malzemeler (2 orta boy pizza)

- 3 su bardağı un
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı tuz
- 1 su bardağı ılık su
- 3 yemek kaşığı zeytinyağı
- Sos için: 2 domates rendesi ya da 1 su bardağı domates püresi, 1 yemek kaşığı domates salçası, 1 diş sarımsak, kekik, tuz
- Üzeri için: 2 su bardağı rendelenmiş mozzarella ya da kaşar, mantar, biber, zeytin, sucuk ya da istediğiniz malzemeler

## Hamuru hazırlama

1. Ilık suya mayayı ve şekeri ekleyip birkaç dakika köpürmesini bekleyin.
2. Geniş bir kaba unu ve tuzu alın, ortasını havuz gibi açın.
3. Mayalı suyu ve zeytinyağını ekleyip yoğurmaya başlayın.
4. Ele yapışmayan, pürüzsüz ve elastik bir hamur elde edene kadar on dakika kadar yoğurun.
5. Üzerini örtüp ılık bir yerde hacmi iki katına çıkana kadar mayalandırın.

## Ev yapımı pizza sosu

Bir tavada zeytinyağını ısıtın ve ezilmiş sarımsağı kokusu çıkana kadar çevirin. Domates rendesini, salçayı, kekik ve tuzu ekleyin. Sos koyulaşana kadar kısık ateşte birkaç dakika pişirin. Sosun sulu olmaması önemlidir; sulu sos tabanın yumuşamasına neden olur. Soğuduktan sonra kullanın.

## Hamuru açma

Mayalanan hamurun havasını alıp ikiye bölün. Unlanmış tezgâhta ya da doğrudan yağlanmış tepside parmak uçlarınızla bastırarak ince bir şekilde açın. Kenarları biraz daha kalın bırakmak, pizzanın klasik kabarık kenarını oluşturur. Merdane kullanmak hamuru sıkıştırabilir; elle açmak daha hafif bir doku verir.

## Malzeme dizimi

Önce sosu ince bir tabaka halinde sürün. Ardından peyniri yayın ve diğer malzemeleri ekleyin. Çok fazla malzeme koymak tabanın pişmesini zorlaştırır; az ve dengeli malzeme daha iyi sonuç verir. Mantar ve sebze gibi sulu malzemeleri önceden hafifçe soteleyip suyunu çektirmek faydalıdır.

## Fırın ayarı

Fırını evinizdeki fırının en yüksek sıcaklığına ayarlayın ve iyice ısınmasını bekleyin. Pizzayı fırının alt rafına yakın yerleştirin; böylece taban çıtır olur. Kenarlar altın rengi alıp peynir eriyip kabarcıklanınca pizza hazırdır. Fırından çıkınca birkaç dakika dinlendirip dilimleyin.

## Birlikte pizza gecesi

Malzemeleri küçük kâselere ayırıp herkesin kendi pizzasını hazırladığı bir akşam, misafirlerle ya da eşinizle eğlenceli bir etkinlik olur. Hamuru önceden hazırlayıp buzdolabında bir gece dinlendirmek, aroması daha gelişmiş bir taban sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Pizza hamuru neden kabarmaz?", a: "Maya eskiyse ya da su çok sıcaksa maya çalışmayabilir. Ilık su ve taze maya kullanın." },
      { q: "Pizza tabanı neden yumuşak kalır?", a: "Sosun sulu olması, fazla malzeme ya da fırının yeterince ısınmaması tabanı yumuşatır." },
      { q: "Pizza hamuru dondurulur mu?", a: "Evet. Mayalandıktan sonra porsiyonlara ayırıp dondurabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["evde-sinema-gecesi", "yeni-evde-ilk-misafir-agirlama", "ev-yapimi-pide-tarifi"],
  },
  {
    slug: "mantarli-risotto-tarifi",
    title: "Mantarlı Risotto Tarifi: Kremamsı İtalyan Pilavı",
    metaTitle: "Mantarlı Risotto Tarifi: Evde Kremamsı Risotto Nasıl Yapılır?",
    description: "Mantarlı risotto nasıl yapılır? Doğru pirinç seçimi, sıcak et ya da sebze suyu ekleme tekniği, sürekli karıştırma, kremamsı kıvam ve alkolsüz versiyon önerileri.",
    audience: "cift",
    keywords: ["mantarlı risotto tarifi", "risotto nasıl yapılır", "evde risotto", "kremalı risotto", "italyan pilavı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sabır isteyen ama karşılığını veren kremamsı mantarlı risotto.",
    body: `Risotto, İtalyan mutfağının en bilinen pirinç yemeklerinden biridir. Bizim pilavımızdan farklı olarak pirinç tane tane değil, kremamsı ve akışkan bir kıvamda pişirilir. Bu kıvamın sırrı, pirinçteki nişastanın sıcak suyun azar azar eklenmesi ve sürekli karıştırılmasıyla açığa çıkmasıdır. Özel bir akşam yemeği için şık ve doyurucu bir seçenektir.

## Malzemeler (4 kişilik)

- 1,5 su bardağı risotto pirinci (arborio ya da benzeri yuvarlak taneli pirinç)
- 2 su bardağı doğranmış mantar
- 1 küçük kuru soğan
- 1 diş sarımsak
- 5-6 su bardağı sıcak tavuk ya da sebze suyu
- 2 yemek kaşığı tereyağı
- 2 yemek kaşığı zeytinyağı
- Yarım su bardağı rendelenmiş parmesan ya da eski kaşar
- Tuz, karabiber, maydanoz

## Pirinç seçimi

Risotto için nişastası yüksek, yuvarlak taneli pirinçler kullanılır. Bu pirinçler pişerken nişastasını suya bırakarak kremamsı kıvamı oluşturur. Risotto pirinci yıkanmaz; yıkamak yüzeydeki nişastayı alır ve kıvamı zayıflatır. Bulamazsanız yuvarlak taneli Baldo pirinç benzer bir sonuç verebilir.

## Mantarları hazırlama

Mantarları bir bezle silerek temizleyin ve dilimleyin. Geniş bir tavada bir yemek kaşığı tereyağı ve zeytinyağını kızdırın, mantarları yüksek ateşte suyunu salıp çekene ve hafif kızarana kadar soteleyin. Tuz ve karabiberle tatlandırıp kenara alın. Mantarları ayrı pişirmek, aromalarının daha yoğun olmasını sağlar.

## Pişirme tekniği

1. Et ya da sebze suyunu ayrı bir tencerede sıcak tutun.
2. Geniş bir tencerede zeytinyağında ince doğranmış soğanı şeffaflaşana kadar kavurun, sarımsağı ekleyin.
3. Pirinci ekleyip birkaç dakika, taneler hafif şeffaflaşana kadar çevirin.
4. Sıcak sudan bir kepçe ekleyin ve pirinç suyu çekene kadar karıştırın.
5. Suyu her seferinde bir kepçe olacak şekilde, bir önceki çekildikten sonra eklemeye devam edin.
6. Pirinç dışı yumuşak, ortası hafif diri kalana kadar bu işlemi sürdürün.

## Kremamsı bitiş

Pirinç kıvamına geldiğinde sotelenmiş mantarları ekleyin. Ocağı kapatın, kalan tereyağını ve rendelenmiş peyniri ekleyip hızlıca karıştırın. Bu işlem risottoya parlak ve kremamsı bir doku verir. Kıvam tabağa döküldüğünde hafifçe yayılacak kadar akışkan olmalıdır; çok koyulaşırsa biraz sıcak su ekleyin.

## Alkolsüz versiyon

Geleneksel tariflerde pirinç kavrulduktan sonra beyaz şarap eklenir. Bu tarifte şarap kullanılmamıştır; aynı ferahlığı vermek için pişirmenin sonunda birkaç damla limon suyu ekleyebilirsiniz. Sebze suyu yerine evde hazırladığınız tavuk suyu da derin bir lezzet verir.

## Servis

Risotto beklemeye gelmez; piştiği anda servis edilmelidir. Sıcak tabaklara alıp üzerine taze maydanoz ve biraz daha peynir serpin. Yanında yeşil salata ile şık bir akşam yemeği tamamlanır.

${NOT_TARIF}`,
    faq: [
      { q: "Risotto pirinci yıkanır mı?", a: "Hayır. Yıkamak kremamsı kıvamı sağlayan nişastayı alır." },
      { q: "Risotto neden sulu ya da lapa olur?", a: "Su bir anda eklenirse ya da yeterince karıştırılmazsa kıvam bozulur. Suyu azar azar ekleyin." },
      { q: "Risotto önceden yapılır mı?", a: "En iyisi taze servis edilmesidir. Bekleyince koyulaşır." },
    ],
    services: MUTFAK,
    related: ["mantar-sote-tarifi", "mantar-corbasi-tarifi", "evde-romantik-aksam-yemegi"],
  },
  {
    slug: "lazanya-tarifi",
    title: "Lazanya Tarifi: Kıymalı ve Beşamel Soslu",
    metaTitle: "Lazanya Tarifi: Evde Kıymalı Beşamel Soslu Lazanya",
    description: "Ev usulü kıymalı lazanya nasıl yapılır? Domatesli kıyma sosu, beşamel sos, katmanlama sırası, haşlanmış ya da hazır lazanya yaprağı ve fırında pişirme ipuçları.",
    audience: "cift",
    keywords: ["lazanya tarifi", "kıymalı lazanya", "beşamel soslu lazanya", "evde lazanya", "fırın lazanya"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kalabalık sofraların favorisi: kat kat kıymalı lazanya.",
    body: `Lazanya, kat kat dizilen makarna yaprakları, domatesli kıyma sosu ve beşamel sostan oluşan doyurucu bir fırın yemeğidir. Önceden hazırlanabildiği için misafir davetlerinde ev sahibine büyük kolaylık sağlar. Fırından çıktığında üzeri altın rengi kabuk bağlamış bir lazanya, sofranın yıldızı olur.

## Malzemeler (6-8 kişilik)

- 12-14 lazanya yaprağı
- Kıyma sosu için: 2 su bardağı kıyma, 1 kuru soğan, 2 diş sarımsak, 2 su bardağı domates rendesi, 1 yemek kaşığı salça, kekik, tuz, karabiber
- Beşamel için: 3 yemek kaşığı tereyağı, 3 yemek kaşığı un, 4 su bardağı süt, tuz, muskat
- Üzeri için: 2 su bardağı rendelenmiş kaşar ya da mozzarella

## Kıyma sosu

1. Zeytinyağında ince doğranmış soğanı pembeleşene kadar kavurun.
2. Kıymayı ekleyip suyunu çekene ve rengi dönene kadar kavurun.
3. Sarımsak ve salçayı ekleyip birkaç dakika çevirin.
4. Domates rendesini, kekik, tuz ve karabiberi ekleyin.
5. Kısık ateşte sos koyulaşana kadar pişirin.

Kıyma sosunun çok sulu olmaması lazanyanın dilimlenirken dağılmamasını sağlar.

## Beşamel sos

Tereyağını tencerede eritin, unu ekleyip kokusu çıkana kadar kavurun. Soğuk sütü azar azar eklerken çırpma teliyle sürekli karıştırın. Sos koyulaşınca tuz ve bir tutam muskat ekleyin. Beşamelin pürüzsüz ve kaşığı kaplayacak kıvamda olması gerekir.

## Lazanya yapraklarını hazırlama

Haşlanması gereken yapraklar için paketteki talimata göre tuzlu suda kısa süre haşlayıp soğuk sudan geçirin ve yapışmamaları için tek tek ayırın. Haşlamadan kullanılan yapraklarda sosların biraz daha sulu olması gerekir, çünkü yapraklar fırında sosun suyunu çekerek pişer.

## Katmanlama sırası

1. Fırın kabının tabanına ince bir kat beşamel sürün.
2. Üzerine lazanya yapraklarını dizin.
3. Kıyma sosundan bir kat yayın, ardından biraz beşamel ekleyin.
4. Bu sırayı malzemeler bitene kadar tekrarlayın.
5. En üst katı yaprak, beşamel ve rendelenmiş peynirle bitirin.

## Pişirme ve dinlendirme

Önceden ısıtılmış orta sıcaklıktaki fırında üzeri altın rengi olana ve kenarlardan kabarcıklar çıkana kadar pişirin. Üstü çok çabuk kızarırsa alüminyum folyoyla örtebilirsiniz. Fırından çıkan lazanyayı dilimlemeden önce bir süre dinlendirin; bu, katmanların yerine oturmasını ve düzgün dilimlenmesini sağlar.

## Önceden hazırlama

Lazanyayı bir gün önceden hazırlayıp pişirmeden buzdolabında saklayabilirsiniz. Ertesi gün fırına vermeden önce oda sıcaklığına gelmesini beklemek pişmeyi dengeler. Pişmiş lazanya porsiyonlara ayrılıp dondurulabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Lazanya yaprağı haşlanır mı?", a: "Paketteki talimata bakın. Bazı yapraklar haşlanmadan doğrudan kullanılabilir." },
      { q: "Lazanya neden dağılır?", a: "Sosun sulu olması ya da sıcakken kesilmesi dağılmaya neden olur. Dinlendirip kesin." },
      { q: "Lazanya önceden yapılır mı?", a: "Evet. Bir gün önceden hazırlayıp buzdolabında saklayabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["firin-makarna-tarifi", "kiymali-makarna-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "pankek-tarifi",
    title: "Pankek Tarifi: Kabarık ve Yumuşak Kahvaltılık",
    metaTitle: "Pankek Tarifi: Evde Kabarık Pankek Nasıl Yapılır?",
    description: "Kabarık pankek nasıl yapılır? Hamurun kıvamı, kabartma tozu, tavada pişirme ısısı, çevirme zamanı, meyveli ve yulaflı seçenekler ve kahvaltıda servis önerileri.",
    audience: "cift",
    keywords: ["pankek tarifi", "kabarık pankek", "evde pankek", "kahvaltılık pankek", "pancake nasıl yapılır"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hafta sonu kahvaltılarının yumuşacık yıldızı: kabarık pankek.",
    body: `Pankek, hafta sonu kahvaltılarına renk katan, kolay ve hızlı bir tariftir. Krepten daha kalın ve kabarık olan pankek, bal, reçel, meyve ya da çikolata ile servis edilir. Kabarıklığın sırrı, hamuru fazla karıştırmamak ve tavayı doğru ısıda tutmaktır. Yeni evdeki ilk hafta sonu kahvaltınız için harika bir başlangıç olabilir.

## Malzemeler (10-12 adet)

- 1,5 su bardağı un
- 1 su bardağı süt
- 2 yumurta
- 2 yemek kaşığı toz şeker
- 2 yemek kaşığı eritilmiş tereyağı
- 1 paket kabartma tozu
- 1 tutam tuz
- 1 paket vanilin (isteğe bağlı)

## Hamuru hazırlama

1. Bir kapta yumurta, süt, şeker ve eritilmiş tereyağını çırpın.
2. Ayrı bir kapta un, kabartma tozu, tuz ve vanilini karıştırın.
3. Kuru malzemeleri ıslak malzemelere ekleyin ve bir spatulayla yalnızca birleşene kadar karıştırın.

Hamurda küçük topaklar kalması normaldir. Fazla karıştırmak unun glütenini geliştirir ve pankeklerin sert ve basık olmasına neden olur.

## Dinlendirme

Hamuru birkaç dakika dinlendirmek, kabartma tozunun etkinleşmesini ve unun nemi emmesini sağlar. Hamur kıvamı kaşıktan yavaşça akacak kadar koyu olmalıdır. Çok koyuysa birkaç kaşık süt, çok sıvıysa bir kaşık un ekleyebilirsiniz.

## Pişirme

Yapışmaz bir tavayı orta ateşte ısıtın ve çok az tereyağı sürüp fazlasını kâğıt havluyla alın. Bir kepçe hamuru tavanın ortasına dökün; kendiliğinden yayılmasına izin verin. Yüzeyde kabarcıklar oluşup kenarlar matlaşmaya başlayınca pankeki çevirin. Diğer tarafını kısa süre pişirip tabağa alın. Ateş çok yüksek olursa dışı yanar, içi çiğ kalır.

## Meyveli ve yulaflı seçenekler

Hamuru tavaya döktükten sonra üzerine yaban mersini, muz dilimleri ya da damla çikolata serpebilirsiniz. Daha doyurucu bir versiyon için unun bir kısmı yerine ince yulaf ezmesi kullanılabilir. Tarçın ve rendelenmiş elma eklemek de kış kahvaltılarına sıcak bir aroma katar.

## Servis

Pankekleri üst üste dizip üzerine bal, pekmez, reçel, taze meyve ya da biraz tereyağı ekleyin. Kahvaltı sofrasında farklı sosları küçük kâselerde sunmak, herkesin kendi tabağını hazırlamasını sağlar. Pişen pankekleri sıcak tutmak için düşük ısıdaki fırında bekletebilirsiniz.

## Önceden hazırlık

Kuru malzemeleri bir kavanozda önceden karıştırıp saklayabilirsiniz. Sabah yalnızca ıslak malzemeleri eklemek hazırlığı hızlandırır. Pişmiş pankekler soğuduktan sonra aralarına yağlı kâğıt konarak dondurulabilir ve tost makinesinde ya da tavada ısıtılabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Pankek neden kabarmaz?", a: "Hamur fazla karıştırıldıysa ya da kabartma tozu eskiyse pankek basık olur." },
      { q: "Pankek ile krep farkı nedir?", a: "Pankek kabartma tozuyla daha kalın ve kabarık, krep ise ince ve kabartıcısızdır." },
      { q: "Pankek yağsız tavada pişer mi?", a: "Yapışmaz tavada çok az yağ yeterlidir. Fazla yağ pankeklerin yüzeyini lekeli yapar." },
    ],
    services: MUTFAK,
    related: ["krep-tarifi", "kahvalti-sofrasi-hazirlama", "cilek-receli-tarifi"],
  },
  {
    slug: "waffle-tarifi",
    title: "Waffle Tarifi: Evde Çıtır Waffle Hamuru",
    metaTitle: "Waffle Tarifi: Evde Çıtır ve Yumuşak Waffle Nasıl Yapılır?",
    description: "Evde waffle nasıl yapılır? Waffle makinesi kullanımı, çıtır dış yumuşak iç için hamur kıvamı, yumurta akını ayrı çırpma, meyveli ve çikolatalı servis önerileri.",
    audience: "cift",
    keywords: ["waffle tarifi", "waffle hamuru", "evde waffle", "waffle makinesi tarifi", "çıtır waffle"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dışı çıtır, içi yumuşak ev yapımı waffle.",
    body: `Waffle, dışı çıtır ve içi yumuşak dokusuyla hem kahvaltıda hem tatlı olarak sevilen bir lezzettir. Evde waffle makinesi varsa birkaç dakikada hazırlanır. Kafelerdeki gibi bol malzemeli servis edilebileceği gibi sade olarak bal ya da reçelle de çok lezzetlidir.

## Malzemeler (6-8 adet)

- 2 su bardağı un
- 1,5 su bardağı süt
- 2 yumurta
- 3 yemek kaşığı eritilmiş tereyağı
- 2 yemek kaşığı toz şeker
- 1 paket kabartma tozu
- 1 paket vanilin
- 1 tutam tuz

## Waffle makinesi

Waffle makineleri farklı boyut ve desenlerde bulunur. Kullanmadan önce makinenin kılavuzunu okuyun ve önerilen ısınma süresini bekleyin. Yapışmaz kaplamalı makinelerde metal çatal ya da bıçak kullanmayın; waffle'ı silikon ya da tahta bir spatulayla çıkarın.

## Hamuru hazırlama

1. Yumurtaların sarısını ve beyazını ayırın.
2. Yumurta sarılarını süt, şeker ve eritilmiş tereyağı ile çırpın.
3. Un, kabartma tozu, vanilin ve tuzu ekleyip topaksız olacak şekilde karıştırın.
4. Yumurta beyazlarını ayrı bir kapta sert köpük olana kadar çırpın.
5. Köpüğü hamura spatulayla, söndürmeden yavaşça katlayarak ekleyin.

Yumurta beyazını ayrı çırpmak, waffle'ın içinin daha hafif ve kabarık olmasını sağlar.

## Pişirme

Isınmış makinenin plakalarına ince bir tabaka yağ sürün. Hamuru plakanın ortasına, kenarlara taşmayacak kadar dökün ve kapağı kapatın. Makinenin ışığı yandığında ya da buhar çıkışı azaldığında waffle genellikle hazırdır. Kapağı erken açmak waffle'ın ikiye ayrılmasına neden olabilir.

## Çıtırlığı korumak

Pişen waffle'ları üst üste koymak buhar nedeniyle yumuşamalarına yol açar. Bir ızgara teli üzerine tek tek dizmek çıtırlığı korur. Servis öncesi kısa süre düşük ısıdaki fırında bekletmek de dışının çıtır kalmasına yardımcı olur.

## Servis önerileri

Waffle'ı taze meyve, bal, pekmez, reçel ya da eritilmiş çikolata ile servis edin. Muz ve çilek dilimleri, ceviz ve fındık ile zenginleştirebilirsiniz. Tatlı olarak sunacaksanız yanına bir top dondurma ekleyebilirsiniz. Kahvaltıda ise yanında yoğurt ve meyve ile daha dengeli bir tabak oluşur.

## Makinesiz alternatif

Waffle makineniz yoksa aynı hamurla tavada kalın pankekler yapabilirsiniz. Desen ve çıtırlık olmasa da lezzet benzer olur. Sık yapmayı düşünüyorsanız ızgara ve tost özelliği de olan çok amaçlı bir makine mutfakta yer tasarrufu sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Waffle neden yapışır?", a: "Makine yeterince ısınmadıysa ya da plakalar yağlanmadıysa yapışabilir." },
      { q: "Waffle neden yumuşak olur?", a: "Üst üste konduğunda buhar nedeniyle yumuşar. Tel ızgara üzerinde bekletin." },
      { q: "Waffle hamuru önceden hazırlanır mı?", a: "Yumurta beyazı hariç hamur buzdolabında bir gece bekletilebilir. Köpüğü pişirmeden önce ekleyin." },
    ],
    services: MUTFAK,
    related: ["pankek-tarifi", "krep-tarifi", "tost-makinesi-secimi"],
  },
  {
    slug: "omlet-cesitleri",
    title: "Omlet Çeşitleri: Sade, Peynirli, Mantarlı ve Sebzeli",
    metaTitle: "Omlet Tarifi ve Çeşitleri: Yumuşak Omlet Nasıl Yapılır?",
    description: "Yumuşak ve kabarık omlet nasıl yapılır? Yumurtayı çırpma, tava ısısı, katlama tekniği ve peynirli, mantarlı, sebzeli, fırın omlet gibi farklı çeşitler için öneriler.",
    audience: "cift",
    keywords: ["omlet tarifi", "omlet çeşitleri", "peynirli omlet", "mantarlı omlet", "yumuşak omlet"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Beş dakikada hazırlanan, her kahvaltıya uyan omlet çeşitleri.",
    body: `Omlet, yeni evde yemek yapmayı öğrenirken ilk ustalaşılan tariflerdendir. Birkaç yumurta ve elde ne varsa onunla birkaç dakikada hazırlanır. Yumuşak ve kabarık bir omlet için yumurtayı doğru çırpmak, tavayı fazla ısıtmamak ve doğru anda katlamak yeterlidir. Temel tekniği öğrendikten sonra iç malzemeleri sonsuz şekilde çeşitlendirebilirsiniz.

## Malzemeler (1-2 kişilik)

- 3 yumurta
- 2 yemek kaşığı süt (isteğe bağlı)
- 1 yemek kaşığı tereyağı
- Tuz ve karabiber
- İç malzemesi için: rendelenmiş kaşar, beyaz peynir, mantar, biber, domates, ıspanak ya da yeşillik

## Yumurtayı çırpma

Yumurtaları bir kaba kırın, tuz ve isterseniz süt ekleyin. Çatal ya da çırpma teliyle sarısı ve beyazı tamamen karışana ve hafifçe köpürene kadar çırpın. İyi çırpılmış yumurta, daha hafif ve kabarık bir omlet verir. Süt eklemek omleti biraz daha yumuşak yapar, ancak zorunlu değildir.

## Temel teknik

1. Yapışmaz tavayı orta ateşte ısıtın ve tereyağını eritin.
2. Tereyağı köpürmeye başladığında çırpılmış yumurtayı dökün.
3. Birkaç saniye bekleyin, ardından spatulayla kenarlardan ortaya doğru hafifçe itin; böylece çiğ yumurta tavaya akar.
4. Alt kısım pişip üstü hâlâ hafif nemliyken iç malzemeleri ortaya serpin.
5. Omleti ikiye katlayıp tabağa kaydırın.

Ateşin çok yüksek olması omletin dışını sertleştirir ve kahverengileştirir.

## Peynirli omlet

Kaşar ya da beyaz peyniri katlamadan hemen önce omletin bir yarısına serpin. Katladıktan sonra tavada birkaç saniye bekletmek peynirin erimesini sağlar. Kaşar ve beyaz peyniri karıştırmak hem erime hem lezzet açısından dengeli bir sonuç verir.

## Mantarlı ve sebzeli omlet

Mantar, biber ve ıspanak gibi sulu malzemeleri önce ayrı bir tavada soteleyin ve suyunu çektirin. Bu malzemeler yumurtaya çiğ eklenirse omlet sulanır. Sotelenmiş malzemeleri yumurtanın üzerine serpip katlayın. Domatesi çekirdeklerini çıkarıp küçük doğramak sulanmayı azaltır.

## Fırın omlet

Kalabalık kahvaltılar için çırpılmış yumurtayı sebzeler ve peynirle karıştırıp yağlanmış bir fırın kabına dökün. Orta ısıdaki fırında ortası pişene kadar bekletin. Dilimlenerek servis edilen fırın omleti, misafirli kahvaltılarda ev sahibine zaman kazandırır.

## Servis

Omleti sıcakken taze yeşillik, domates ve ekmekle servis edin. Üzerine biraz pul biber ya da kekik serpmek aroma katar. Hafta içi hızlı kahvaltılarda omlet, haşlanmış yumurtaya pratik ve doyurucu bir alternatiftir.

${NOT_TARIF}`,
    faq: [
      { q: "Omlet neden kuru olur?", a: "Ateş çok yüksekse ya da fazla pişirilirse kurur. Üstü hafif nemliyken katlayın." },
      { q: "Omlete süt konur mu?", a: "İsteğe bağlıdır. Süt omleti biraz daha yumuşak yapar." },
      { q: "Omlet ile menemen farkı nedir?", a: "Omlet yumurtanın tava yüzeyinde bütün halde pişirilmesi, menemen ise domates ve biberle karıştırılarak pişirilmesidir." },
    ],
    services: MUTFAK,
    related: ["menemen-tarifi", "kahvalti-sofrasi-hazirlama", "gelin-kahvaltisi"],
  },
  {
    slug: "ev-yapimi-hamburger-tarifi",
    title: "Ev Yapımı Hamburger Tarifi: Köfte, Ekmek ve Sos",
    metaTitle: "Ev Yapımı Hamburger Tarifi: Sulu Burger Köftesi ve Sos",
    description: "Evde hamburger nasıl yapılır? Sulu burger köftesi için kıyma seçimi, köfte şekillendirme, tavada ve ızgarada pişirme, ekmek kızartma, ev yapımı burger sosu ve garnitür.",
    audience: "cift",
    keywords: ["ev yapımı hamburger", "hamburger köftesi tarifi", "evde burger", "burger sosu", "sulu hamburger"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dışarıdan sipariş vermeye gerek bırakmayan sulu ev hamburgeri.",
    body: `Ev yapımı hamburger, malzemelerini kendiniz seçtiğiniz ve damak zevkinize göre şekillendirdiğiniz doyurucu bir akşam yemeğidir. Sulu bir burger köftesi, doğru yağ oranına sahip kıymaya, az yoğurmaya ve yüksek ısıda kısa süre pişirmeye bağlıdır. Arkadaş akşamlarında ya da film gecelerinde herkesin kendi burgerini hazırladığı bir sofra kurabilirsiniz.

## Malzemeler (4 adet)

- 3 su bardağı orta yağlı dana kıyma
- 1 küçük kuru soğan rendesi (isteğe bağlı)
- Tuz ve karabiber
- 4 hamburger ekmeği
- 4 dilim kaşar ya da çedar peyniri
- Marul, domates, kornişon turşu ve kırmızı soğan
- Sos için: 3 yemek kaşığı mayonez, 1 yemek kaşığı ketçap, 1 tatlı kaşığı hardal, 1 yemek kaşığı ince doğranmış turşu

## Kıyma seçimi

Burger köftesi için az yağlı değil, orta yağlı kıyma tercih edin. Yağ, köftenin pişerken sulu kalmasını sağlar. Kasabınızdan kıymayı bir kez çekilmiş olarak istemek daha gevrek bir doku verir. Kıymaya ekmek ya da yumurta eklemek gerekmez; burger köftesi bizim köftelerimizden farklı olarak sade yapılır.

## Köfteyi şekillendirme

1. Kıymayı dörde bölün ve her parçayı çok az yoğurarak top haline getirin.
2. Avucunuzda bastırarak ekmekten biraz daha geniş, ince bir disk yapın; pişerken küçülecektir.
3. Ortasına başparmağınızla hafif bir çukur açın; bu, pişerken köftenin kubbeleşmesini önler.
4. Tuz ve karabiberi pişirmeden hemen önce iki yüzüne serpin.

Kıymayı fazla yoğurmak köfteyi sertleştirir.

## Pişirme

Döküm tava ya da ızgarayı yüksek ateşte iyice ısıtın. Köfteleri yerleştirin ve alt yüzü kızarıp kabuk bağlayana kadar dokunmadan bekleyin. Ters çevirip diğer yüzünü de pişirin ve son dakikada üzerine peynir dilimini koyup tavanın kapağını kapatarak eritin. Spatulayla köfteye bastırmak suyunu kaybettirir; bastırmayın. Kıymalı ürünlerin içinin iyice pişmiş olmasına dikkat edin.

## Ekmeği kızartma

Hamburger ekmeklerini ikiye kesip iç yüzlerini tavada ya da ızgarada kısa süre kızartın. Kızarmış yüzey, sosun ve köfte suyunun ekmeği hemen yumuşatmasını önler. İsterseniz ekmeğin iç yüzüne biraz tereyağı sürebilirsiniz.

## Ev yapımı burger sosu

Mayonez, ketçap, hardal ve ince doğranmış turşuyu karıştırın. Biraz pul biber ya da isot eklemek sosa hafif acılık katar. Sosu önceden hazırlayıp buzdolabında bekletmek tatların birbirine karışmasını sağlar.

## Montaj ve garnitür

Alt ekmeğe sos sürün, marul yaprağını yerleştirin, ardından peynirli köfteyi, domates dilimini, kırmızı soğanı ve turşuyu ekleyin. Üst ekmeğe de sos sürüp kapatın. Yanında fırında patates kızartması ya da coleslaw salatası ile servis edebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Hamburger köftesine ne konur?", a: "Geleneksel burger köftesi yalnızca kıyma, tuz ve karabiberle yapılır." },
      { q: "Hamburger köftesi neden küçülür?", a: "Pişerken yağ ve su kaybı nedeniyle küçülür. Köfteyi ekmekten biraz geniş şekillendirin." },
      { q: "Burger köftesi dondurulur mu?", a: "Evet. Aralarına yağlı kâğıt koyarak çiğ olarak dondurabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["evde-sinema-gecesi", "salatalik-tursusu-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "falafel-tarifi",
    title: "Falafel Tarifi: Nohuttan Çıtır Köfteler",
    metaTitle: "Falafel Tarifi: Evde Çıtır Nohut Köftesi ve Tahin Sosu",
    description: "Evde falafel nasıl yapılır? Kuru nohudu ıslatma, haşlamadan çekme, baharat ve yeşillik, şekillendirme, kızartma ya da fırında pişirme ve tahin sosu ile servis.",
    audience: "cift",
    keywords: ["falafel tarifi", "nohut köftesi", "evde falafel", "fırında falafel", "tahin sosu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dışı çıtır, içi yeşil ve mis kokulu ev yapımı falafel.",
    body: `Falafel, Orta Doğu mutfağının sevilen nohut köftesidir. Dışı çıtır, içi yumuşak ve yeşilliklerle mis gibi kokan falafel, hem doyurucu bir vejetaryen ana yemek hem de mezelerin yanında şık bir atıştırmalıktır. En önemli püf noktası, nohudun haşlanmadan, yalnızca ıslatılarak kullanılmasıdır.

## Malzemeler (20-24 adet)

- 2 su bardağı kuru nohut
- 1 kuru soğan
- 3-4 diş sarımsak
- Yarım demet maydanoz
- Yarım demet kişniş ya da dereotu
- 1 tatlı kaşığı kimyon
- 1 tatlı kaşığı kişniş tohumu (isteğe bağlı)
- 1 tatlı kaşığı tuz
- Yarım çay kaşığı karabiber
- 1 tatlı kaşığı karbonat
- Kızartmak için sıvı yağ
- Tahin sosu için: 3 yemek kaşığı tahin, 1 limonun suyu, 1 diş sarımsak, su, tuz

## Nohudu ıslatma

Kuru nohudu bol suda bir gece, hatta bir tam gün ıslatın. Nohutlar ıslandıkça şişecek, o yüzden suyun bolca üzerini geçmesine dikkat edin. Falafel için konserve ya da haşlanmış nohut kullanmayın; haşlanmış nohut hamurun dağılmasına ve kızartırken yağa dağılmasına neden olur.

## Hamuru hazırlama

1. Islanmış nohudu süzüp iyice kurulayın.
2. Mutfak robotuna nohut, soğan, sarımsak ve yeşillikleri koyun.
3. Pürüzsüz bir püre değil, iri kum gibi ufalanan bir kıvam elde edene kadar çekin.
4. Baharatları, tuzu ve karbonatı ekleyip karıştırın.
5. Hamuru buzdolabında bir süre dinlendirin.

Dinlendirme, hamurun sıkılaşmasını ve şekil vermenin kolaylaşmasını sağlar.

## Şekillendirme

Islak ellerle ceviz büyüklüğünde parçalar alıp hafifçe bastırarak yuvarlak ya da hafif yassı şekiller verin. Hamur dağılıyorsa bir yemek kaşığı un ya da nohut unu ekleyebilirsiniz. Fazla sıkmak falafelin içini yoğun yapar.

## Kızartma ya da fırında pişirme

Derin bir tavada yağı iyice ısıtın ve falafelleri az sayıda ekleyin. Her yüzü altın rengi alana kadar kızartıp kâğıt havluya alın. Kızgın yağla çalışırken dikkatli olun ve tavayı ocaktan uzaklaşarak bırakmayın. Daha hafif bir versiyon için falafellerin üzerine fırça ile biraz yağ sürüp yağlı kâğıt serili tepside, orta-yüksek ısıdaki fırında ara ara çevirerek pişirebilirsiniz.

## Tahin sosu

Tahini bir kâseye alın, limon suyunu ve ezilmiş sarımsağı ekleyin. Karıştırdıkça tahin önce koyulaşır; ardından azar azar su ekleyerek akışkan ve pürüzsüz bir kıvam elde edin. Tuzla tatlandırın.

## Servis

Falafelleri pide ya da lavaş içinde, domates, salatalık, marul, turşu ve tahin sosuyla dürüm olarak sunabilirsiniz. Meze sofrasında humus ve cacıkla birlikte servis etmek de çok yakışır. Vejetaryen misafirleriniz için doyurucu bir ana yemek seçeneğidir.

${NOT_TARIF}`,
    faq: [
      { q: "Falafel neden dağılır?", a: "Haşlanmış nohut kullanmak ya da hamuru çok ince çekmek dağılmaya neden olur." },
      { q: "Falafel fırında yapılır mı?", a: "Evet. Biraz yağ sürülerek fırında da çıtır pişirilebilir." },
      { q: "Falafel hamuru dondurulur mu?", a: "Şekillendirilmiş çiğ falafeller dondurulabilir ve donuk halde pişirilebilir." },
    ],
    services: MUTFAK,
    related: ["humus-tarifi", "etsiz-cig-kofte-tarifi", "cacik-tarifi"],
  },
  {
    slug: "kremali-makarna-alfredo",
    title: "Kremalı Tavuklu Makarna: Fettuccine Alfredo Usulü",
    metaTitle: "Kremalı Tavuklu Makarna Tarifi: Alfredo Usulü Fettuccine",
    description: "Kremalı tavuklu makarna nasıl yapılır? Alfredo usulü sos, tavuğu sulu pişirme, makarna haşlama suyunun görevi, kıvam ayarı, mantarlı seçenek ve servis önerileri.",
    audience: "cift",
    keywords: ["kremalı makarna", "tavuklu makarna", "alfredo sos", "fettuccine alfredo", "kremalı tavuklu makarna"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yorgun akşamların kurtarıcısı: kremalı tavuklu makarna.",
    body: `Kremalı tavuklu makarna, yarım saatte hazırlanan ve neredeyse herkesin sevdiği doyurucu bir akşam yemeğidir. İtalyan mutfağındaki Alfredo sosundan esinlenen bu tarif, tereyağı, krema ve peynirle hazırlanan pürüzsüz bir sosla şeritli makarnayı buluşturur. Makarna haşlama suyunu atmadan bir kısmını saklamak, sosun kıvamını ayarlamanın en büyük sırrıdır.

## Malzemeler (4 kişilik)

- 1 paket fettuccine ya da tagliatelle makarna
- 2 tavuk göğsü
- 2 yemek kaşığı tereyağı
- 2 diş sarımsak
- 1 kutu sıvı krema
- Yarım su bardağı rendelenmiş parmesan ya da eski kaşar
- Tuz, karabiber, bir tutam muskat
- Taze maydanoz

## Tavuğu hazırlama

Tavuk göğüslerini kuşbaşı ya da ince şeritler halinde doğrayın. Tuz ve karabiberle tatlandırın. Geniş bir tavada biraz tereyağı ve zeytinyağını kızdırıp tavukları yüksek ateşte, her tarafı mühürlenip içi iyice pişene kadar soteleyin. Tavukları tavaya kalabalık doldurmayın; aksi halde suyunu salar ve haşlanmış gibi olur. Pişen tavukları kenara alın.

## Makarnayı haşlama

Bol tuzlu suda makarnayı paketteki süreden bir dakika kadar az haşlayın. Süzmeden önce bir su bardağı haşlama suyunu ayırın. Bu nişastalı su, sosun makarnaya tutunmasını ve kıvamının ayarlanmasını sağlar.

## Sosu hazırlama

1. Aynı tavada kalan tereyağını eritin ve ezilmiş sarımsağı kokusu çıkana kadar çevirin.
2. Kremayı ekleyip hafifçe kaynamaya başlayana kadar ısıtın.
3. Ateşi kısıp rendelenmiş peyniri azar azar ekleyerek eritin.
4. Tuz, karabiber ve bir tutam muskat ile tatlandırın.

Peyniri eklerken sosu kaynatmamak, peynirin topaklanmasını önler.

## Birleştirme

Süzülen makarnayı ve tavukları sosa ekleyin ve iyice karıştırın. Sos çok koyuysa ayırdığınız haşlama suyundan azar azar ekleyerek kıvamını açın. Sos makarnayı ince ve parlak bir tabaka halinde kaplamalıdır. Makarna bekledikçe sosu çeker; servis etmeden hemen önce kıvamını kontrol edin.

## Mantarlı ve sebzeli seçenek

Tavukla birlikte dilimlenmiş mantar soteleyebilir ya da sosa haşlanmış brokoli ve bezelye ekleyebilirsiniz. Vejetaryen bir versiyon için tavuğu tamamen çıkarıp bol mantar kullanmak lezzetli bir alternatiftir.

## Servis

Makarnayı sıcak tabaklara alıp üzerine taze çekilmiş karabiber, biraz daha rendelenmiş peynir ve ince kıyılmış maydanoz serpin. Yanında yeşil salata ile tamamlanan bu yemek, hafta içi akşamları için pratik bir romantik akşam yemeği seçeneğidir.

${NOT_TARIF}`,
    faq: [
      { q: "Kremalı sos neden topaklanır?", a: "Peynir kaynayan sosa eklenirse topaklanabilir. Ateşi kısıp azar azar ekleyin." },
      { q: "Makarna haşlama suyu neden saklanır?", a: "Nişastalı su, sosun kıvamını ayarlar ve makarnaya tutunmasını sağlar." },
      { q: "Kremalı makarna ısıtılır mı?", a: "Isıtırken biraz süt ya da su ekleyerek sosun kıvamını açabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["kiymali-makarna-tarifi", "tavuk-sote-tarifi", "evde-romantik-aksam-yemegi"],
  },
  {
    slug: "pesto-soslu-makarna",
    title: "Pesto Soslu Makarna: Evde Fesleğenli Pesto",
    metaTitle: "Pesto Sos Tarifi: Evde Fesleğenli Pesto ve Makarna",
    description: "Evde pesto sos nasıl yapılır? Taze fesleğen, ceviz ya da çam fıstığı, zeytinyağı ve peynirle pesto, rengi korumanın yolu, makarnayla buluşturma ve saklama ipuçları.",
    audience: "cift",
    keywords: ["pesto sos tarifi", "pesto soslu makarna", "fesleğenli sos", "evde pesto", "cevizli pesto"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz mutfağının yeşil lezzeti: taze fesleğenli pesto sos.",
    body: `Pesto, taze fesleğen, sarımsak, kuruyemiş, peynir ve zeytinyağıyla hazırlanan, İtalya'nın Ligurya bölgesinden çıkmış yeşil bir sostur. Pişirilmeden hazırlandığı için birkaç dakikada yapılır ve makarnanın yanı sıra sandviçlerde, salatalarda ve kahvaltıda da kullanılabilir. Fesleğenin bol bulunduğu yaz aylarında evde yapmak hem ekonomik hem çok lezzetlidir.

## Malzemeler (4 kişilik)

- 2 su bardağı sıkıca bastırılmış taze fesleğen yaprağı
- Yarım su bardağı çam fıstığı ya da ceviz içi
- 2 diş sarımsak
- Yarım su bardağı rendelenmiş parmesan ya da eski kaşar
- Yarım su bardağı sızma zeytinyağı
- Tuz
- 1 paket makarna (spagetti, linguine ya da burgu makarna)

## Malzemeleri hazırlama

Fesleğen yapraklarını saplarından ayırıp yıkayın ve iyice kurulayın; ıslak yapraklar sosu sulandırır. Çam fıstığı ya da cevizi kuru bir tavada hafifçe kavurmak aromasını artırır, ancak yanmamasına dikkat edin ve soğumasını bekleyin. Çam fıstığı yerine ceviz kullanmak hem ekonomik hem lezzetli bir alternatiftir.

## Pesto yapımı

1. Fesleğen, kuruyemiş, sarımsak ve bir tutam tuzu mutfak robotuna koyun.
2. Kısa aralıklarla çekerek iri bir karışım elde edin.
3. Robot çalışırken zeytinyağını ince bir akış halinde ekleyin.
4. Son olarak rendelenmiş peyniri ekleyip birkaç saniye daha çekin.

Peyniri en sona eklemek, sosun fazla ısınmasını ve peynirin yağ salmasını önler. Geleneksel yöntemde tüm malzemeler havanda dövülerek hazırlanır.

## Rengi korumak

Pesto havayla temas ettikçe kararır. Fesleğeni birkaç saniye kaynar suya batırıp hemen buzlu suya almak, rengini daha uzun süre canlı tutar. Saklarken pestonun üzerine ince bir tabaka zeytinyağı dökmek de kararmayı geciktirir.

## Makarnayla buluşturma

Makarnayı bol tuzlu suda haşlayın ve süzmeden önce bir bardak haşlama suyunu ayırın. Süzülen makarnayı ocaktan alınmış tencereye geri koyun, pestoyu ve birkaç kaşık haşlama suyunu ekleyip karıştırın. Pestoyu ocakta pişirmeyin; yüksek ısı fesleğenin rengini ve aromasını bozar.

## Saklama

Ev yapımı pestoyu kapaklı bir kavanozda, üzerine zeytinyağı dökülmüş olarak buzdolabında birkaç gün saklayabilirsiniz. Daha uzun saklamak için buz kalıplarına dökerek dondurabilir, ihtiyaç duydukça küp küp kullanabilirsiniz.

## Farklı kullanım önerileri

Pestoyu kızarmış ekmeğe sürüp üzerine domates dilimleri ekleyerek şık bir başlangıç hazırlayabilirsiniz. Tavuk ızgaranın üzerine, sandviçlerin içine, patates salatasına ya da yumurtalı kahvaltılara da çok yakışır. Pesto ile hazırlanan makarna salatası, yaz piknikleri için pratik bir seçenektir.

${NOT_TARIF}`,
    faq: [
      { q: "Pesto neden kararır?", a: "Fesleğen havayla temas ettikçe oksitlenir. Üzerine zeytinyağı dökmek kararmayı geciktirir." },
      { q: "Çam fıstığı yerine ne kullanılır?", a: "Ceviz, badem ya da kaju kullanılabilir." },
      { q: "Pesto pişirilir mi?", a: "Hayır. Pesto çiğ olarak kullanılır; ısıtmak rengini ve aromasını bozar." },
    ],
    services: MUTFAK,
    related: ["makarna-salatasi-tarifi", "kremali-makarna-alfredo", "salata-sosu-cesitleri"],
  },
  {
    slug: "tavuk-wrap-tarifi",
    title: "Tavuk Wrap Tarifi: Lavaşta Pratik Tavuk Dürüm",
    metaTitle: "Tavuk Wrap Tarifi: Evde Pratik Tavuklu Dürüm ve Sos",
    description: "Evde tavuk wrap nasıl yapılır? Tavuğu marine etme, tavada sulu pişirme, yoğurtlu sos, sebze seçimi, lavaşı sarma tekniği ve iş ya da piknik için paketleme önerileri.",
    audience: "cift",
    keywords: ["tavuk wrap tarifi", "tavuklu dürüm", "evde wrap", "lavaş dürüm", "tavuk wrap sosu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "İşe, pikniğe ya da akşam yemeğine: pratik tavuk wrap.",
    body: `Tavuk wrap, marine edilmiş tavuğun taze sebzeler ve hafif bir sosla lavaşa sarıldığı pratik bir yemektir. Hem akşam yemeğinde hem de ertesi gün işe götürülecek öğle yemeğinde kullanılabilir. Tavuğu önceden marine etmek ve lavaşı doğru sarmak, dağılmayan ve lezzetli bir wrap'in sırrıdır.

## Malzemeler (4 adet)

- 2 tavuk göğsü
- 4 lavaş
- Marine için: 3 yemek kaşığı yoğurt, 1 yemek kaşığı zeytinyağı, 1 diş sarımsak, 1 tatlı kaşığı pul biber, yarım tatlı kaşığı kimyon, tuz, karabiber
- Sos için: 4 yemek kaşığı süzme yoğurt, 1 yemek kaşığı mayonez (isteğe bağlı), yarım limonun suyu, dereotu
- Marul, domates, salatalık, mor soğan ve rendelenmiş kaşar

## Tavuğu marine etme

Tavuk göğüslerini ince şeritler halinde doğrayın. Marine malzemelerini bir kapta karıştırıp tavukları ekleyin ve iyice harmanlayın. Buzdolabında en az yarım saat, mümkünse birkaç saat bekletin. Yoğurt tavuğu yumuşatır ve pişerken sulu kalmasını sağlar.

## Tavuğu pişirme

Döküm ya da kalın tabanlı bir tavayı yüksek ateşte iyice ısıtın. Tavukları tavaya tek kat olacak şekilde yayın ve birkaç dakika dokunmadan bekleyin. Alt kısmı kızarınca çevirin ve içleri iyice pişene kadar devam edin. Tavayı kalabalık doldurmamak, tavukların haşlanmak yerine kızarmasını sağlar.

## Yoğurtlu sos

Süzme yoğurdu, mayonezi, limon suyunu ve ince kıyılmış dereotunu karıştırın. Tuzla tatlandırın. Hafif acı sevenler pul biber ya da isot ekleyebilir. Bu sos hem wrap'e ferahlık katar hem de lavaşın kurumasını önler.

## Sarma tekniği

1. Lavaşı tavada her iki yüzünü birkaç saniye ısıtarak yumuşatın.
2. Lavaşın ortasına sosu sürün, kenarlarda boşluk bırakın.
3. Marul, sebzeler ve tavukları lavaşın alt üçte birlik kısmına yerleştirin.
4. Önce alt kenarı malzemelerin üzerine katlayın, ardından iki yanı içe doğru katlayın.
5. Sıkıca yuvarlayarak sarın.

Wrap'i tavada kapanan yüzü alta gelecek şekilde kısa süre kızartmak, şeklini sabitler.

## İş ve piknik için

Wrap'i yağlı kâğıda sıkıca sarıp ortadan ikiye kesmek, hem yemeyi kolaylaştırır hem de dağılmasını önler. Sulu sebzeleri, özellikle domatesi, çekirdeklerinden ayırmak wrap'in ıslanmasını azaltır. Sosu ayrı küçük bir kapta taşımak da lavaşın yumuşamasını önler. Tavuklu yiyecekleri uzun süre sıcakta bekletmeyin; soğuk çanta kullanın.

## Farklı seçenekler

Tavuk yerine köfte, ızgara sebze ya da falafel kullanarak farklı wrap'ler hazırlayabilirsiniz. Lavaş yerine tam buğday lavaşı kullanmak daha doyurucu bir seçenek sunar. Akşam yemeğinde wrap malzemelerini ayrı kâselerde sunmak, herkesin kendi dürümünü hazırlamasını sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Wrap neden dağılır?", a: "Fazla malzeme koymak ya da yanları katlamadan sarmak dağılmaya neden olur." },
      { q: "Tavuk ne kadar marine edilir?", a: "En az yarım saat yeterlidir; birkaç saat bekletmek lezzeti artırır." },
      { q: "Wrap önceden hazırlanır mı?", a: "Hazırlanabilir. Sosu ayrı tutmak lavaşın yumuşamasını önler." },
    ],
    services: MUTFAK,
    related: ["tavuk-sis-tarifi", "falafel-tarifi", "ev-yapimi-hamburger-tarifi"],
  },
  {
    slug: "damla-cikolatali-kurabiye",
    title: "Damla Çikolatalı Kurabiye: Dışı Çıtır İçi Yumuşak",
    metaTitle: "Damla Çikolatalı Kurabiye Tarifi: Yumuşak Cookie Nasıl Yapılır?",
    description: "Dışı çıtır içi yumuşak damla çikolatalı kurabiye nasıl yapılır? Tereyağı ve şeker oranı, esmer şekerin görevi, hamuru dinlendirme, pişirme süresi ve saklama ipuçları.",
    audience: "cift",
    keywords: ["damla çikolatalı kurabiye", "cookie tarifi", "yumuşak kurabiye", "çikolatalı kurabiye", "evde cookie"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvenin yanına: dışı çıtır, içi yumuşak çikolatalı kurabiye.",
    body: `Damla çikolatalı kurabiye, dünyanın en sevilen kurabiyelerinden biridir. Kenarları çıtır, ortası yumuşak ve çikolata parçalarıyla dolu bir kurabiye, kahvenin ya da sütün yanında küçük bir mutluluktur. Bu dokunun sırrı esmer şeker kullanımında, hamurun dinlendirilmesinde ve kurabiyeleri fırından doğru anda çıkarmaktadır.

## Malzemeler (20-24 adet)

- Yarım paket oda sıcaklığında tereyağı
- Yarım su bardağı toz şeker
- Yarım su bardağı esmer şeker
- 1 yumurta
- 1 paket vanilin
- 2 su bardağı un
- 1 paket kabartma tozu ya da 1 tatlı kaşığı karbonat
- 1 tutam tuz
- 1 su bardağı damla çikolata ya da iri doğranmış çikolata

## Tereyağı ve şeker

Oda sıcaklığındaki tereyağını toz ve esmer şekerle krema kıvamına gelene kadar çırpın. Esmer şeker kurabiyeye karamel aroması ve yumuşak, nemli bir iç verir; toz şeker ise kenarların çıtır olmasını sağlar. Tamamen toz şeker kullanmak daha ince ve çıtır, tamamen esmer şeker kullanmak daha yumuşak ve kalın kurabiyeler verir.

## Hamuru hazırlama

1. Tereyağlı karışıma yumurta ve vanilini ekleyip çırpın.
2. Un, kabartma tozu ve tuzu ayrı bir kapta karıştırın.
3. Kuru malzemeleri ıslak karışıma ekleyip spatulayla yalnızca birleşene kadar karıştırın.
4. Damla çikolatayı ekleyip hamura dağıtın.

Hamuru fazla yoğurmak kurabiyelerin sertleşmesine neden olur.

## Dinlendirme

Hamuru buzdolabında en az yarım saat dinlendirin. Soğuk hamur fırında daha yavaş yayılır; bu sayede kurabiyeler daha kalın olur ve ortası yumuşak kalır. Bir gece dinlendirilen hamur daha yoğun bir karamel aroması kazanır.

## Şekillendirme ve pişirme

Hamurdan ceviz büyüklüğünde parçalar alıp top yapın ve yağlı kâğıt serili tepsiye aralarında geniş boşluk bırakarak dizin. Önceden ısıtılmış orta sıcaklıktaki fırında kenarları altın rengi alana kadar pişirin. Kurabiyelerin ortası fırından çıkarken hâlâ biraz yumuşak ve az pişmiş görünmelidir; tepside soğurken pişmeye devam eder. Fazla pişirmek kurabiyeleri kurutur.

## Soğutma ve saklama

Kurabiyeleri birkaç dakika tepside bekletin, ardından tel ızgaraya alarak tamamen soğutun. Hava almayan bir kutuda oda sıcaklığında birkaç gün saklanabilir. Kutuya bir dilim ekmek koymak kurabiyelerin yumuşak kalmasına yardımcı olur. Şekillendirilmiş çiğ hamur topları dondurulup ihtiyaç halinde doğrudan fırına verilebilir.

## Hediye ve ikram

Ev yapımı kurabiyeler, kavanozlara ya da kraft kutulara doldurulup kurdeleyle bağlandığında yeni ev ziyaretleri, nişan ve kına gecesi ikramları ya da düğün sonrası teşekkür hediyeleri için samimi bir seçenektir. Fındık, ceviz ya da beyaz çikolata ekleyerek farklı çeşitler hazırlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Kurabiye neden yayılıp incelir?", a: "Tereyağı çok yumuşaksa ya da hamur dinlendirilmediyse kurabiyeler fırında fazla yayılır." },
      { q: "Kurabiye neden sert olur?", a: "Fazla pişirmek ya da hamuru fazla yoğurmak sertleşmeye neden olur." },
      { q: "Esmer şeker yerine ne kullanılır?", a: "Toz şeker kullanılabilir, ancak kurabiye daha ince ve çıtır olur." },
    ],
    services: MUTFAK,
    related: ["un-kurabiyesi-tarifi", "elmali-kurabiye-tarifi", "brownie-tarifi"],
  },
];
