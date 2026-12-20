import type { Guide } from "./types";

/** 160. dalga: ev yapımı börek, çörek ve ekmekler — açma, simit, katmer, kol böreği, milföy, bazlama, ev ekmeği, mısır ekmeği, ıspanaklı ve patatesli börek, kete, örgü çörek. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMIS: Guide[] = [
  {
    slug: "acma-tarifi",
    title: "Açma Tarifi: Pastane Usulü Yumuşacık Açma",
    metaTitle: "Açma Tarifi: Pastane Usulü Yumuşak Açma Nasıl Yapılır?",
    description: "Pastane usulü açma nasıl yapılır? Yumuşak mayalı hamur, tereyağlı katlama, halka şekli verme, ikinci mayalanma ve parlak üst için yumurta sarısı.",
    audience: "cift",
    keywords: ["açma tarifi", "pastane açması", "yumuşak açma", "kahvaltılık hamur işi", "mayalı hamur"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvaltıların vazgeçilmezi, pamuk gibi pastane açması.",
    body: `Açma, pastane vitrinlerinin ve kahvaltı sofralarının vazgeçilmez hamur işidir. Yumuşacık dokusu ve hafif tereyağı tadıyla çayın en iyi eşlikçilerinden biridir. Hamuru mayalanırken bekletmek gerektiği için hafta sonu sabahları ya da bir gün önceden hazırlamak için idealdir.

## Malzemeler (yaklaşık 12 adet)

- 1 su bardağı ılık süt
- Yarım su bardağı ılık su
- 1 paket kuru maya
- 2 yemek kaşığı toz şeker
- 1 yumurta (beyazı hamura, sarısı üzerine)
- Yarım su bardağı sıvı yağ
- 1 tatlı kaşığı tuz
- Aldığı kadar un (yaklaşık 4 su bardağı)
- Katlama için 3 yemek kaşığı yumuşak tereyağı
- Üzeri için çörek otu ya da susam

## Hamur

1. Ilık süt, su, şeker ve mayayı karıştırıp mayanın köpürmesi için birkaç dakika bekletin.
2. Yumurta beyazını, sıvı yağı ve tuzu ekleyin.
3. Unu azar azar ilave ederek ele hafif yapışan, yumuşak bir hamur yoğurun.
4. Üzerini örtüp ılık bir yerde iki katına çıkana kadar mayalandırın.

## Tereyağlı katlama

Mayalanan hamuru unlu tezgâhta dikdörtgen şeklinde açın. Yumuşak tereyağını yüzeyine ince bir tabaka hâlinde sürün. Hamuru üçe katlayın, tekrar açıp bir kez daha katlayın. Bu basit katlama açmaya hafif katmanlı bir doku kazandırır.

## Şekil verme

1. Hamuru parmak kalınlığında açın ve uzun şeritler kesin.
2. Her şeridi kendi etrafında burarak ip gibi bükün.
3. İki ucunu birleştirerek halka yapın ve uçları iyice bastırın.
4. Yağlı kâğıt serili tepsiye aralıklı dizin.

## İkinci mayalanma ve pişirme

Açmaların üzerini örtüp kabarmaları için bir süre daha bekletin. Ardından yumurta sarısını az sütle çırpıp üzerlerine sürün ve çörek otu ya da susam serpin. Önceden ısıtılmış fırında üzerleri altın rengi alana kadar pişirin. Fırından çıkan açmaların üzerini bir bezle örtmek yumuşak kalmalarını sağlar.

## Saklama ve püf noktaları

Açmalar kapalı bir poşette bir iki gün yumuşaklığını korur; daha uzun süre için dondurabilirsiniz.

- Hamuru fazla unla sertleştirmeyin; yumuşak hamur yumuşak açma demektir.
- İçine zeytin, peynir ya da çikolata koyarak farklı versiyonlar deneyebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Açma neden sert olur?", a: "Fazla un eklemek ve hamuru yeterince mayalandırmamak sertliğe yol açar." },
      { q: "Açma hamuru bir gece bekletilir mi?", a: "Evet. Buzdolabında bir gece yavaş mayalanan hamur ertesi sabah şekillendirilebilir." },
      { q: "Açma dondurulur mu?", a: "Pişmiş açmalar soğuduktan sonra poşetlenip dondurulabilir. Fırında kısa süre ısıtarak servis edin." },
    ],
    services: MUTFAK,
    related: ["pogaca-tarifi", "pisi-tarifi", "ev-yapimi-simit-tarifi"],
  },
  {
    slug: "ev-yapimi-simit-tarifi",
    title: "Ev Yapımı Simit Tarifi: Pekmezli ve Susamlı Çıtır Simit",
    metaTitle: "Ev Yapımı Simit Tarifi: Pekmezli, Susamlı Simit",
    description: "Evde simit nasıl yapılır? Mayalı hamur, burgu şekli, pekmezli suya batırma, susama bulama ve ev fırınında çıtır pişirme için adım adım tarif.",
    audience: "cift",
    keywords: ["ev yapımı simit", "simit tarifi", "pekmezli simit", "susamlı simit", "kahvaltılık"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Fırından yeni çıkmış kokusuyla evde pekmezli, susamlı simit.",
    body: `Simit, Türkiye'nin en simgesel sokak lezzetlerinden biridir. Evde yapılan simit, fırından yeni çıktığı sıcaklık ve kokusuyla kahvaltı sofrasını bambaşka bir hâle getirir. Pekmezli suya batırılıp susama bulanması, ona o tanıdık rengini ve çıtırlığını verir.

## Malzemeler (8 adet)

- 1 su bardağı ılık su
- Yarım su bardağı ılık süt
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı tuz
- 3 yemek kaşığı sıvı yağ
- Aldığı kadar un (yaklaşık 3,5 su bardağı)
- Yarım su bardağı üzüm pekmezi
- 1 su bardağı su (pekmez için)
- 1,5 su bardağı susam

## Hamur

Maya, şeker, ılık su ve sütü karıştırıp birkaç dakika bekletin. Tuz, yağ ve unu ekleyerek orta sertlikte, pürüzsüz bir hamur yoğurun. Simit hamuru, açma hamurundan biraz daha sıkı olmalıdır. Üzerini örtüp hamur kabarana kadar mayalandırın.

## Şekil verme

1. Hamuru sekiz eşit bezeye bölün.
2. Her bezeyi ikiye ayırıp iki uzun ince şerit hâline getirin.
3. İki şeridi birbirine burarak ip gibi örün.
4. Uçlarını birleştirip halka şeklinde kapatın ve birleşim yerini iyice bastırın.

## Pekmez ve susam

Pekmezi bir kapta suyla karıştırın. Susamı ayrı bir tepsiye yayın. Susamı önceden kuru tavada hafifçe kavurmak aromasını artırır. Her simidi önce pekmezli suya batırıp fazlasını süzdürün, ardından susamlı tepsiye bastırarak her yanını susamla kaplayın.

## Pişirme

Simitleri yağlı kâğıt serili tepsiye dizin ve kısa bir süre dinlendirin. Fırını yüksek ısıda iyice ısıtın. Simitleri üzerleri koyu altın rengi alıp çıtırlaşana kadar pişirin. Pekmez nedeniyle simitler çabuk renk alır; son dakikalarda kontrol edin.

## Servis ve püf noktaları

Simidi sıcakken beyaz peynir, zeytin, domates ve çayla servis edin.

- Pekmezli su simide hem renk hem hafif tatlılık verir.
- Simitleri fırına vermeden önce uzun süre bekletmek fazla kabarmalarına ve şekillerinin bozulmasına neden olabilir.
- Bayatlayan simitleri ikiye kesip tost yapabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Evde simit neden çıtır olmaz?", a: "Fırının yeterince ısınmaması en yaygın nedendir. Yüksek ısıda ve iyi ısıtılmış fırında pişirin." },
      { q: "Pekmez yerine ne kullanılır?", a: "Pekmez yoksa şekerli su kullanılabilir ama renk ve tat farklı olur." },
      { q: "Simit dondurulabilir mi?", a: "Pişmiş simitler dondurulabilir. Fırında kısa süre ısıtarak çıtırlığını geri kazandırabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["acma-tarifi", "menemen-tarifi", "yumurtali-ekmek-tarifi"],
  },
  {
    slug: "katmer-tarifi",
    title: "Katmer Tarifi: Fıstıklı ve Kaymaklı Antep Usulü Katmer",
    metaTitle: "Katmer Tarifi: Evde Fıstıklı Kaymaklı Katmer",
    description: "Katmer nasıl yapılır? İnce açılan yağlı hamur, fıstık ve kaymak dolgusu, zarf şeklinde katlama, tavada ya da fırında pişirme için ev usulü tarif.",
    audience: "cift",
    keywords: ["katmer tarifi", "antep katmeri", "fıstıklı katmer", "kaymaklı katmer", "kahvaltı tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Gaziantep kahvaltılarının yıldızı, fıstıklı ve kaymaklı katmer.",
    body: `Katmer, özellikle Gaziantep'in kahvaltı sofralarıyla özdeşleşmiş, ince açılmış hamurun içine fıstık ve kaymak konularak hazırlanan bir lezzettir. Geleneksel olarak sabah kahvaltısında, sıcak olarak yenir. Ustalar hamuru havada döndürerek inceltse de evde merdane ve sabırla da çok güzel bir katmer yapmak mümkündür.

## Malzemeler (4 adet)

- 2 su bardağı un
- Yarım su bardağı ılık su
- Bir tutam tuz
- Yarım su bardağı eritilmiş tereyağı
- 1 su bardağı dövülmüş antep fıstığı
- Yarım su bardağı toz şeker
- 1 su bardağı kaymak

## Hamur

Un, tuz ve ılık suyu yoğurarak yumuşak ve esnek bir hamur elde edin. Hamuru dört bezeye ayırın, üzerlerine az tereyağı sürüp örtün ve en az yarım saat dinlendirin. Dinlenen hamur daha kolay ve ince açılır.

## Açma

Tezgâhı tereyağıyla yağlayın. Bezeyi önce merdaneyle, sonra yağlı ellerinizle kenarlarından çekerek olabildiğince ince açın. Hamurun altını görecek kadar ince olması idealdir. Küçük yırtıklar sorun değildir; katlama sırasında kapanır.

## Doldurma ve katlama

1. Açılan hamurun ortasına kare bir alan oluşturacak şekilde kaymağı yayın.
2. Üzerine fıstık ve şekeri serpin.
3. Hamurun dört kenarını dolgunun üzerine katlayarak zarf şeklinde kapatın.
4. Üzerine bir miktar eritilmiş tereyağı sürün.

## Pişirme

Katmeri geniş bir tavada ya da sacda, kısık-orta ateşte her iki yüzü altın rengi olana kadar pişirin. Fırında pişirmek isterseniz yağlı kâğıt serili tepside, önceden ısıtılmış fırında üzeri kızarana kadar pişirebilirsiniz. Pişen katmerin üzerine biraz daha tereyağı gezdirin.

## Servis

Katmeri sıcakken kare dilimler hâlinde kesin ve üzerine biraz daha fıstık serpin. Yanında demli bir çay ya da Türk kahvesiyle servis edin.

- Kaymak yerine kaymaklı yoğurt ya da krem peynir kullanılabilir.
- Fıstık alerjisi olan misafirler için içeriği önceden belirtin.

${NOT_TARIF}`,
    faq: [
      { q: "Katmer hamuru nasıl incelir?", a: "Hamuru iyice dinlendirmek ve yağlı ellerle kenarlardan çekerek açmak inceltmeyi kolaylaştırır." },
      { q: "Katmer fırında yapılır mı?", a: "Evet. Tavada olduğu gibi fırında da pişirilebilir." },
      { q: "Katmer ne zaman yenir?", a: "Geleneksel olarak sabah kahvaltısında sıcak olarak yenir." },
    ],
    services: MUTFAK,
    related: ["ev-baklavasi-tarifi", "gozleme-tarifi", "turk-kahvesi-nasil-pisirilir"],
  },
  {
    slug: "kol-boregi-tarifi",
    title: "Kol Böreği Tarifi: Hazır Yufkayla Çıtır Rulo Börek",
    metaTitle: "Kol Böreği Tarifi: Ispanaklı, Patatesli ve Kıymalı Rulo",
    description: "Kol böreği nasıl yapılır? Hazır yufka ile sosluk hazırlama, ıspanaklı, patatesli ya da kıymalı iç, rulo yapma, tepsiye dizme ve çıtır pişirme ipuçları.",
    audience: "cift",
    keywords: ["kol böreği tarifi", "rulo börek", "hazır yufkadan börek", "ıspanaklı börek", "patatesli börek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çay saatlerinin klasiği, hazır yufkayla çıtır kol böreği.",
    body: `Kol böreği, yufkaların sosla ıslatılıp içi doldurularak uzun rulolar hâlinde sarılmasıyla yapılan, çay saatlerinin klasik böreğidir. Hazır yufka ile hızlıca hazırlanır ve iç seçenekleri çok çeşitlidir: ıspanak, patates, kıyma ya da peynir. Misafir sofralarında farklı içlerle iki üç çeşit yapmak sofraya zenginlik katar.

## Malzemeler (orta boy tepsi)

- 4 adet hazır yufka
- Sos için: 1 su bardağı süt, yarım su bardağı sıvı yağ, 2 yumurta, bir tutam tuz
- Ispanaklı iç: 1 demet ıspanak, 1 kuru soğan, yarım su bardağı beyaz peynir
- Patatesli iç: 3 haşlanmış patates, 1 kuru soğan, pul biber, karabiber
- Üzeri için: 1 yumurta sarısı, susam ya da çörek otu

## İç hazırlama

**Ispanaklı:** Ispanağı iyice yıkayıp ince doğrayın. Soğanı az yağda kavurun, ıspanağı ekleyip sönene kadar pişirin ve suyunu süzün. Soğuduktan sonra ufalanmış peyniri ekleyin.

**Patatesli:** Soğanı kavurun, haşlanmış ve ezilmiş patatesleri ekleyin. Tuz, pul biber ve karabiberle tatlandırın.

İç harçların soğuk ve suyunun süzülmüş olması böreğin hamur kalmasını önler.

## Sos

Süt, sıvı yağ, yumurta ve tuzu bir kapta çırpın. Bir yemek kaşığı kadarını üzeri için ayırın.

## Rulo yapma

1. Bir yufkayı tezgâha serin ve fırçayla sosla ıslatın.
2. Yufkayı ikiye ya da dörde kesin.
3. Her parçanın uzun kenarına iç harçtan bir sıra yerleştirin.
4. Kenarları içe katlamadan sıkıca rulo yapın.
5. Ruloyu tepsiye düz olarak ya da kendi etrafında spiral şeklinde sarıp dizin.

## Pişirme

Ruloların üzerine ayırdığınız sosla çırpılmış yumurta sarısını sürün ve susam serpin. Önceden ısıtılmış fırında, üzerleri altın rengi alıp alt yüzleri çıtırlaşana kadar pişirin. Fırından çıkınca kısa bir süre dinlendirip dilimleyin.

## Püf noktaları

- Yufkaları fazla ıslatmak böreği hamurlaştırır; ince bir sos tabakası yeterlidir.
- Dondurmak isterseniz pişmemiş ruloları tepsiye dizip dondurun, sonra poşetleyin.
- Kıymalı iç için kavrulmuş kıymayı soğan ve baharatlarla hazırlayın.

${NOT_TARIF}`,
    faq: [
      { q: "Kol böreği neden hamur kalır?", a: "Fazla sos ve sulu iç harç böreğin hamur kalmasına neden olur. İç harcı süzün ve yufkayı ince bir tabaka sosla ıslatın." },
      { q: "Kol böreği dondurulur mu?", a: "Evet. Pişmemiş börekler dondurulup daha sonra doğrudan fırına verilebilir." },
      { q: "Kol böreğinin en sevilen içi hangisi?", a: "Ispanaklı, patatesli ve kıymalı içler en yaygın olanlarıdır." },
    ],
    services: MUTFAK,
    related: ["su-boregi-tarifi", "sigara-boregi-tarifi", "pogaca-tarifi"],
  },
  {
    slug: "peynirli-milfoy-tarifi",
    title: "Peynirli Milföy Tarifi: Beş Dakikada Çıtır Çay Saati Böreği",
    metaTitle: "Peynirli Milföy Tarifi: Hazır Milföyle Kolay Börek",
    description: "Peynirli milföy nasıl yapılır? Hazır milföy hamurunu çözdürme, peynirli ve maydanozlu iç, üçgen ya da bohça şekli, kabarması için püf noktaları.",
    audience: "cift",
    keywords: ["peynirli milföy", "milföy böreği", "hazır milföy tarifleri", "pratik börek", "çay saati ikramı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Beklenmedik misafir için kurtarıcı: kat kat kabaran peynirli milföy.",
    body: `Peynirli milföy, hazır milföy hamuruyla birkaç dakikada hazırlanan, fırında kat kat kabaran pratik bir börektir. Dondurucuda bir paket milföy bulundurmak, beklenmedik misafirlere hızlıca sıcak bir ikram sunmanızı sağlar. Az malzemeyle pastane görünümünde bir sonuç elde edilir.

## Malzemeler (12 adet)

- 1 paket kare hazır milföy hamuru
- 1 su bardağı ufalanmış beyaz peynir
- Yarım demet maydanoz
- 1 yumurta (beyazı içe, sarısı üzerine)
- Üzeri için çörek otu ya da susam

## Milföyü çözdürme

Milföy hamurunu dondurucudan çıkarıp oda sıcaklığında, birbirine yapışmayacak şekilde ayrı ayrı dizerek çözdürün. Tamamen yumuşamış ama ılımamış olması idealdir. Çok ılınan milföy yağını kaybeder ve kabarmaz.

## İç harç

Ufalanmış peyniri ince kıyılmış maydanoz ve yumurta beyazıyla karıştırın. İsterseniz biraz pul biber ya da kaşar rendesi ekleyebilirsiniz. Harcın sulu olmaması önemlidir.

## Şekil verme

1. Her milföy karesinin ortasına bir tatlı kaşığı iç koyun.
2. Üçgen şeklinde katlayıp kenarlarını çatalla bastırarak kapatın ya da dört köşesini ortada birleştirerek bohça yapın.
3. Yağlı kâğıt serili tepsiye aralıklı dizin; milföy fırında kabarır.

## Pişirme

Yumurta sarısını çırpıp milföylerin yalnızca üst yüzeyine sürün. Kenarlara sürülen yumurta, katmanların birbirine yapışmasına ve kabarmamasına neden olabilir. Çörek otu serpin. Önceden ısıtılmış fırında, milföyler kabarıp altın rengi alana kadar pişirin. İlk dakikalarda fırın kapağını açmayın.

## Servis ve varyasyonlar

Peynirli milföyü sıcak ya da ılık olarak çayla servis edin.

- Patatesli, kıymalı ya da ıspanaklı iç ile de hazırlayabilirsiniz.
- Tatlı versiyon için içine çikolata ya da elma koyabilirsiniz.
- Kalan milföyleri tekrar dondurmayın; hamurun yapısı bozulabilir.
- Pişmiş milföyleri ertesi gün fırında birkaç dakika ısıtarak çıtırlığını geri kazandırabilirsiniz.

Dondurucuda bir paket milföy ve buzdolabında bir parça peynir bulundurmak, kapı çaldığında misafirlerinize on beş dakikada sıcak bir ikram sunmanızı sağlar. Yeni evli çiftler için bu küçük hazırlık, ev sahipliğini çok kolaylaştırır.

${NOT_TARIF}`,
    faq: [
      { q: "Milföy neden kabarmaz?", a: "Hamurun çok ılınması ya da kenarlara yumurta sürülmesi kabarmayı engeller." },
      { q: "Milföy yağlı kâğıtsız pişer mi?", a: "Yağlı kâğıt yapışmayı önler ve tepsiyi temiz tutar; kullanılması önerilir." },
      { q: "Peynirli milföy önceden hazırlanabilir mi?", a: "Şekillendirilmiş milföyler kısa süre buzdolabında bekletilebilir. Fırına vermeden önce çok ılınmamalarına dikkat edin." },
    ],
    services: MUTFAK,
    related: ["sigara-boregi-tarifi", "kol-boregi-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "bazlama-tarifi",
    title: "Bazlama Tarifi: Tavada Pişen Kabarık Köy Ekmeği",
    metaTitle: "Bazlama Tarifi: Tavada Kabarık Bazlama Nasıl Yapılır?",
    description: "Bazlama nasıl yapılır? Yoğurtlu mayalı hamur, dinlendirme, yuvarlak açma, tavada ya da sacda kabarana kadar pişirme ve yumuşak saklama ipuçları.",
    audience: "cift",
    keywords: ["bazlama tarifi", "tavada bazlama", "köy ekmeği", "yoğurtlu bazlama", "kahvaltılık ekmek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Fırına gerek yok: tavada kabaran, yumuşacık köy bazlaması.",
    body: `Bazlama, Anadolu'nun köy sofralarından gelen, tavada ya da sacda pişirilen kabarık ve yumuşak bir ekmektir. Fırın gerektirmediği için pratiktir; yoğurtlu hamuru sayesinde günler boyu yumuşak kalır. Kahvaltıda tereyağı ve bal ile, öğlen tost ya da dürüm olarak değerlendirilebilir.

## Malzemeler (6 adet)

- 1 su bardağı ılık su
- Yarım su bardağı yoğurt
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı tuz
- 2 yemek kaşığı sıvı yağ
- Aldığı kadar un (yaklaşık 3,5 su bardağı)

## Hamur

1. Ilık su, şeker ve mayayı karıştırıp birkaç dakika bekletin.
2. Yoğurt, sıvı yağ ve tuzu ekleyin.
3. Unu azar azar ilave ederek yumuşak ve ele hafif yapışan bir hamur yoğurun.
4. Üzerini örtüp ılık bir yerde iki katına çıkana kadar mayalandırın.

## Şekil verme

Mayalanan hamuru altı eşit parçaya bölün ve yuvarlayın. Bezelerin üzerini örtüp kısa bir süre daha dinlendirin. Ardından her bezeyi unlu tezgâhta elinizle ya da merdaneyle parmak kalınlığında, yuvarlak şekilde açın. Çok ince açmayın; bazlamanın kabarması için hamurda kalınlık olmalıdır.

## Pişirme

Yağsız, kalın tabanlı bir tavayı orta ateşte iyice ısıtın. Bazlamayı tavaya koyun. Birkaç dakika içinde yüzeyinde kabarcıklar oluşacak ve kenarları kabarmaya başlayacaktır. Alt yüzü benekli bir renk alınca çevirin ve diğer yüzünü de pişirin. Bazı bazlamalar tavada top gibi şişer; bu, iyi pişmenin işaretidir.

## Yumuşak tutmak

Pişen bazlamaları üst üste koyup temiz bir bezle örtün. Buhar, bazlamaların yumuşak kalmasını sağlar. Soğuyunca poşete alın. Bazlama birkaç gün yumuşaklığını korur; daha uzun süre için dondurabilirsiniz.

## Servis fikirleri

- Sıcak bazlamanın üzerine tereyağı sürüp bal ya da reçelle kahvaltıda servis edin.
- İkiye açıp içine kaşar koyarak tost yapın.
- Kavurma ya da sucukla dürüm hâline getirin.

${NOT_TARIF}`,
    faq: [
      { q: "Bazlama neden kabarmaz?", a: "Hamurun yeterince mayalanmaması ya da çok ince açılması kabarmayı engeller. Tavanın iyice ısınmış olması da önemlidir." },
      { q: "Bazlama yağlı tavada mı pişer?", a: "Geleneksel olarak yağsız tavada ya da sacda pişirilir." },
      { q: "Bazlama dondurulur mu?", a: "Evet. Soğuyan bazlamalar poşetlenip dondurulabilir, tavada ısıtılarak servis edilir." },
    ],
    services: MUTFAK,
    related: ["pisi-tarifi", "gozleme-tarifi", "yeni-evliler-icin-tasarruf"],
  },
  {
    slug: "ev-ekmegi-tarifi",
    title: "Ev Ekmeği Tarifi: Çıtır Kabuklu Yumuşak Somun",
    metaTitle: "Ev Ekmeği Tarifi: Evde Çıtır Kabuklu Somun Ekmek",
    description: "Evde ekmek nasıl yapılır? Basit mayalı hamur, yoğurma ve mayalanma, somun şekli, fırında buharla çıtır kabuk, pişme kontrolü ve saklama önerileri.",
    audience: "cift",
    keywords: ["ev ekmeği tarifi", "evde ekmek yapımı", "somun ekmek", "çıtır kabuklu ekmek", "ekmek nasıl yapılır"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Evinizi fırın kokusuyla dolduracak, çıtır kabuklu ev ekmeği.",
    body: `Kendi ekmeğinizi yapmak, fırından yayılan kokusuyla evi sıcacık bir yuvaya dönüştürür. Ev ekmeği yalnızca un, su, maya ve tuzla yapılabilir; asıl malzeme zamandır. Ekmek yapma makinesi olmadan, yalnızca elinizle ve fırınınızla çıtır kabuklu, içi yumuşak bir somun elde edebilirsiniz.

## Malzemeler (1 büyük somun)

- 3,5 su bardağı ekmeklik un
- 1,5 su bardağı ılık su
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1,5 tatlı kaşığı tuz
- 1 yemek kaşığı zeytinyağı (isteğe bağlı)

## Yoğurma

1. Ilık su, şeker ve mayayı karıştırıp mayanın köpürmesini bekleyin.
2. Un ve tuzu ekleyin. Tuzu doğrudan mayanın üzerine dökmeyin; mayanın etkisini azaltabilir.
3. Hamuru en az on dakika boyunca, pürüzsüz ve esnek bir hâl alana kadar yoğurun. İyi yoğrulan hamur parmakla bastırıldığında yavaşça geri döner.
4. Zeytinyağı ekleyecekseniz yoğurmanın sonunda ilave edin.

## Mayalanma

Hamuru hafifçe yağlanmış bir kaba alın, üzerini örtün ve ılık bir yerde iki katına çıkana kadar mayalandırın. Ortam serinse bu süre uzayabilir; acele etmeyin.

## Şekil verme

Mayalanan hamurun havasını hafifçe bastırarak alın. Kenarlarını alta doğru katlayarak yuvarlak ya da oval bir somun şekli verin. Yağlı kâğıt serili tepsiye alın, üzerini örtüp ikinci kez kabarması için bekletin. Ardından keskin bir bıçakla üzerine birkaç çizik atın.

## Pişirme ve çıtır kabuk

Fırını yüksek ısıda iyice ısıtın. Fırının alt rafına içinde sıcak su bulunan bir kap koyun; oluşan buhar ekmeğin kabuğunu çıtır yapar. Ekmeği fırına verin ve kabuğu koyu altın rengi alana kadar pişirin. Ekmeğin altına parmağınızla vurduğunuzda boş bir ses geliyorsa pişmiştir.

## Soğutma ve saklama

Ekmeği tel ızgara üzerinde tamamen soğumaya bırakın; sıcakken kesmek içinin hamurlaşmasına neden olabilir. Kumaş bir torbada ya da bezle sararak saklayın. Dilimleyip dondurmak da tazeliği korumanın pratik bir yoludur.

${NOT_TARIF}`,
    faq: [
      { q: "Ev ekmeği neden kabarmaz?", a: "Maya bayat olabilir ya da ortam çok soğuk olabilir. Mayanın köpürdüğünden emin olun ve hamuru ılık bir yerde bekletin." },
      { q: "Ekmek yapma makinesi gerekli mi?", a: "Gerekli değildir. Elle yoğurma ve standart fırınla da başarılı ekmekler yapılabilir." },
      { q: "Ev ekmeği kaç gün dayanır?", a: "Katkı maddesi içermediği için birkaç gün içinde tüketilmesi önerilir. Fazlasını dondurabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["ekmek-yapma-makinesi-gerekli-mi", "bazlama-tarifi", "yeni-evliler-icin-tasarruf"],
  },
  {
    slug: "misir-ekmegi-tarifi",
    title: "Mısır Ekmeği Tarifi: Karadeniz Usulü Fırında Mısır Ekmeği",
    metaTitle: "Mısır Ekmeği Tarifi: Karadeniz Usulü Kolay Mısır Ekmeği",
    description: "Mısır ekmeği nasıl yapılır? Mısır unu ve yoğurtlu harç, mayasız ve kabartma tozlu seçenek, tepside fırınlama, hamsi ve lahana çorbasıyla servis önerileri.",
    audience: "cift",
    keywords: ["mısır ekmeği tarifi", "karadeniz mısır ekmeği", "mısır unu tarifleri", "fırında mısır ekmeği", "mısır unlu ekmek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Karadeniz sofralarının sarı altını: fırında mısır ekmeği.",
    body: `Mısır ekmeği, Karadeniz mutfağının vazgeçilmez lezzetlerinden biridir. Mayasız olarak, kısa sürede hazırlanır ve fırında tepside pişirilir. Hafif tatlımsı tadı ve dışı çıtır, içi yumuşak dokusuyla çorbaların, hamsinin ve kahvaltının yanında çok güzel durur.

## Malzemeler (orta boy tepsi)

- 2 su bardağı mısır unu
- Yarım su bardağı buğday unu
- 1 su bardağı yoğurt
- 1 su bardağı süt ya da ılık su
- 2 yumurta
- Yarım su bardağı sıvı yağ
- 1 paket kabartma tozu
- 1 tatlı kaşığı tuz
- 1 tatlı kaşığı toz şeker (isteğe bağlı)

## Harç

1. Yumurta, yoğurt, süt ve sıvı yağı bir kapta çırpın.
2. Mısır unu, buğday unu, kabartma tozu, tuz ve şekeri ayrı bir kapta karıştırın.
3. Kuru malzemeleri ıslak karışıma ekleyip spatula ile topaklar kalmayacak şekilde karıştırın. Harcın kıvamı kek hamurundan biraz daha koyu olmalıdır.
4. Mısır unu sıvıyı yavaş çeker; harcı birkaç dakika dinlendirin.

## Pişirme

Fırın tepsisini ya da döküm tavayı yağlayın ve fırında önceden ısıtın. Sıcak kaba dökülen harç, alt yüzün çıtır olmasını sağlar. Harcı kaba dökün, düzeltin ve önceden ısıtılmış fırında üzeri altın rengi alıp kürdan temiz çıkana kadar pişirin.

## Geleneksel yöntem hakkında

Karadeniz'in bazı bölgelerinde mısır ekmeği yalnızca mısır unu, sıcak su ve tuzla, kabartıcı kullanmadan yapılır. Bu versiyon daha yoğun ve sert bir doku verir. Bu tarifteki yoğurtlu ve kabartma tozlu versiyon ise şehir mutfaklarına daha uygun, yumuşak bir sonuç sunar.

## Servis

Mısır ekmeğini kare dilimler hâlinde kesip sıcak olarak servis edin. Lahana çorbası, kara lahana sarması, hamsi tava ya da kahvaltıda tereyağı ve peynirle çok yakışır.

## Varyasyonlar

- Harca beyaz peynir ya da kaşar ekleyerek peynirli mısır ekmeği yapabilirsiniz.
- Kıyılmış taze soğan ve dereotu farklı bir aroma katar.
- Mısır unu glüten içermese de bu tarifte buğday unu kullanıldığı için glütensiz değildir; glüten hassasiyeti olan misafirleriniz varsa bunu belirtin.

${NOT_TARIF}`,
    faq: [
      { q: "Mısır ekmeği neden ufalanır?", a: "Mısır unu glüten içermediği için ufalanmaya yatkındır. Az miktarda buğday unu ve yumurta eklemek bütünlüğü artırır." },
      { q: "Mısır ekmeği mayalı mı yapılır?", a: "Genellikle mayasız, kabartma tozu ile ya da hiç kabartıcı kullanmadan yapılır." },
      { q: "Mısır ekmeği neyle yenir?", a: "Lahana çorbası, hamsi ve kahvaltı tabaklarıyla geleneksel olarak servis edilir." },
    ],
    services: MUTFAK,
    related: ["karadeniz-yayla-balayi", "lahana-sarmasi-tarifi", "ev-ekmegi-tarifi"],
  },
  {
    slug: "ispanakli-borek-tarifi",
    title: "Ispanaklı Börek Tarifi: Tepside Kat Kat Ispanaklı Börek",
    metaTitle: "Ispanaklı Börek Tarifi: Hazır Yufkayla Tepsi Böreği",
    description: "Ispanaklı tepsi böreği nasıl yapılır? Ispanağı soteleme ve suyunu süzme, yufkaları sosla kat kat dizme, beyaz peynirli iç ve çıtır pişirme için tarif.",
    audience: "cift",
    keywords: ["ıspanaklı börek tarifi", "ıspanaklı tepsi böreği", "hazır yufka böreği", "peynirli ıspanaklı börek", "kahvaltılık börek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvaltıdan çay saatine: peynirli, ıspanaklı kat kat tepsi böreği.",
    body: `Ispanaklı börek, ıspanağın en sevilen hâllerinden biridir. Tepside kat kat hazırlanan bu börek, kahvaltıdan çay saatine kadar her öğüne uyum sağlar. Ispanağı sevmeyen çocukların bile severek yediği bir tariftir. İç harcı önceden hazırlayarak börek yapımını hızlandırabilirsiniz.

## Malzemeler (orta boy tepsi)

- 4-5 adet hazır yufka
- 1 büyük demet ıspanak
- 1 kuru soğan
- 1 su bardağı ufalanmış beyaz peynir
- 2 yemek kaşığı sıvı yağ (soteleme için)
- Sos için: 1 su bardağı süt, yarım su bardağı sıvı yağ, 2 yumurta, bir tutam tuz
- Üzeri için: susam ya da çörek otu

## Ispanaklı iç

Ispanağı bol suda birkaç kez yıkayıp ince doğrayın. Soğanı yağda kavurun, ıspanağı ekleyin ve sönene kadar soteleyin. Ispanağı süzgece alıp suyunu bir kaşıkla bastırarak iyice süzün. Soğuyunca ufalanmış peyniri ekleyin. Suyu süzülmeyen ıspanak böreğin hamur kalmasına neden olur.

## Sos

Süt, sıvı yağ, yumurta ve tuzu çırpın. Üzeri için bir miktar ayırın.

## Dizme

1. Tepsiyi yağlayın ve bir yufkayı kenarları taşacak şekilde serin.
2. Yufkanın üzerine sos sürün.
3. İkinci yufkayı parçalara bölüp kırıştırarak dizin ve sosla ıslatın.
4. Ispanaklı iç harcın yarısını yayın.
5. Bir kat daha kırıştırılmış ve soslanmış yufka koyup kalan iç harcı yayın.
6. Son yufkayla üzerini kapatın, taşan kenarları içe katlayın.

## Pişirme

Böreği fırına vermeden önce bıçakla kare dilimlere bölün. Ayırdığınız sosu üzerine sürüp susam serpin. Önceden ısıtılmış fırında, üzeri ve altı altın rengi alana kadar pişirin. Fırından çıkan böreği kısa süre bir bezle örterek dinlendirin; bu, katların yumuşamasını sağlar.

## Püf noktaları

- Dondurulmuş ıspanak kullanacaksanız çözdürüp suyunu iyice sıkın.
- Sosa bir yemek kaşığı yoğurt eklemek böreğe yumuşak bir doku verir.
- Kaşar rendesi eklemek ıspanak ve peynir uyumunu zenginleştirir.

${NOT_TARIF}`,
    faq: [
      { q: "Ispanaklı börek neden sulanır?", a: "Ispanağın suyu süzülmediğinde börek hamur kalır. Soteledikten sonra suyunu iyice süzün." },
      { q: "Ispanaklı börek önceden yapılır mı?", a: "Pişirilmiş börek ertesi gün fırında ısıtılarak servis edilebilir. Pişmemiş börek de kısa süre buzdolabında bekletilebilir." },
      { q: "Hazır yufka mı el açması mı?", a: "El açması daha ince ve lezzetli olur ama hazır yufka da pratik ve başarılı sonuç verir." },
    ],
    services: MUTFAK,
    related: ["kol-boregi-tarifi", "su-boregi-tarifi", "ispanak-yemegi-tarifi"],
  },
  {
    slug: "kete-tarifi",
    title: "Kete Tarifi: Kavrulmuş Un İçli Kat Kat Çörek",
    metaTitle: "Kete Tarifi: Evde Kavrulmuş İçli Kete Nasıl Yapılır?",
    description: "Kete nasıl yapılır? Tereyağında kavrulmuş un içi, mayalı yumuşak hamur, rulo ve kat kat açma tekniği, fırında pişirme ve çayla servis için ev tarifi.",
    audience: "cift",
    keywords: ["kete tarifi", "kavrulmuş içli kete", "kat kat çörek", "doğu anadolu lezzetleri", "çay saati çöreği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çayın en iyi dostu: kavrulmuş un içli, kat kat kete.",
    body: `Kete, Doğu Anadolu ve Kafkas mutfaklarında sevilen, içi tereyağında kavrulmuş unla doldurulan kat kat bir çörektir. Tatlımsı ve tuzlu versiyonları bulunur. Kavrulan unun kokusu ve tereyağının zenginliği, keteyi kış akşamlarının ve misafir sofralarının özel bir ikramı yapar.

## Malzemeler (yaklaşık 10 adet)

- Hamur için: 1 su bardağı ılık süt, yarım su bardağı ılık su, 1 paket kuru maya, 1 tatlı kaşığı şeker, 1 tatlı kaşığı tuz, yarım su bardağı sıvı yağ, 1 yumurta beyazı, aldığı kadar un
- İç için: 1 su bardağı un, yarım su bardağı tereyağı, 1 tatlı kaşığı tuz (tatlı versiyonda 3 yemek kaşığı toz şeker)
- Üzeri için: 1 yumurta sarısı, susam ya da çörek otu

## Kavrulmuş iç

Tereyağını tavada eritin ve unu ekleyin. Kısık ateşte, sürekli karıştırarak un açık kahverengi bir renk alıp kokusu çıkana kadar kavurun. Bu işlem acele edilmeden yapılmalıdır; yüksek ateşte un kolayca yanar. Tuz ya da şekeri ekleyip ocaktan alın ve soğumaya bırakın. Soğuyan iç, nemli kum kıvamında olmalıdır.

## Hamur

Ilık süt, su, maya ve şekeri karıştırıp bekletin. Tuz, yağ ve yumurta beyazını ekleyin. Unu azar azar ilave ederek yumuşak bir hamur yoğurun ve iki katına çıkana kadar mayalandırın.

## Kat kat açma

1. Hamuru iki parçaya ayırın ve her birini ince, büyük bir yaprak hâlinde açın.
2. Kavrulmuş içi hamurun üzerine eşitçe serpin ve hafifçe bastırın.
3. Hamuru uzun kenarından sıkıca rulo yapın.
4. Ruloyu kendi etrafında salyangoz gibi sarın ve hafifçe bastırarak yeniden açın. Bu işlem kat kat dokuyu oluşturur.
5. Hamuru tekrar kalınca açıp bardak ya da bıçakla parçalar kesin ya da tek parça bırakın.

## Pişirme

Keteleri yağlı kâğıt serili tepsiye dizin, üzerlerini örtüp kısa süre dinlendirin. Yumurta sarısını sürüp susam serpin. Önceden ısıtılmış fırında üzerleri altın rengi alana kadar pişirin.

## Servis

Keteyi ılık ya da oda sıcaklığında, demli çayla servis edin. Kapalı bir kapta birkaç gün tazeliğini korur.

${NOT_TARIF}`,
    faq: [
      { q: "Kete içi neden yanar?", a: "Un yüksek ateşte kavrulduğunda kolayca yanar ve acılaşır. Kısık ateşte sürekli karıştırarak kavurun." },
      { q: "Kete tatlı mı tuzlu mu?", a: "Her iki versiyonu da vardır. İç harca tuz ya da şeker ekleyerek tercihinize göre hazırlayabilirsiniz." },
      { q: "Kete dondurulur mu?", a: "Pişmiş keteler soğuduktan sonra dondurulabilir." },
    ],
    services: MUTFAK,
    related: ["acma-tarifi", "pogaca-tarifi", "dugunde-kahve-ve-cay-ikrami"],
  },
  {
    slug: "patatesli-borek-tarifi",
    title: "Patatesli Börek Tarifi: Hazır Yufkayla Baharatlı Patatesli Börek",
    metaTitle: "Patatesli Börek Tarifi: Kolay Tepsi ya da Rulo Börek",
    description: "Patatesli börek nasıl yapılır? Baharatlı patates içi, soğan ve pul biber ile hazırlama, hazır yufkayla tepsi ya da gül şeklinde börek, çıtır pişirme ipuçları.",
    audience: "cift",
    keywords: ["patatesli börek tarifi", "patatesli tepsi böreği", "gül böreği", "hazır yufka tarifleri", "ekonomik börek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ekonomik ve herkesin sevdiği: baharatlı patatesli börek.",
    body: `Patatesli börek, ekonomik malzemeleri ve doyurucu içiyle evlerin en sık yapılan böreklerinden biridir. Baharatlı patates içi, hem çocukların hem yetişkinlerin severek yediği bir lezzettir. Aynı iç harçla tepsi böreği, rulo börek ya da gül böreği yapabilirsiniz.

## Malzemeler (orta boy tepsi)

- 4 adet hazır yufka
- 4 orta boy patates
- 1 kuru soğan
- 2 yemek kaşığı sıvı yağ
- 1 tatlı kaşığı pul biber
- Yarım çay kaşığı karabiber ve kimyon
- Yarım demet maydanoz
- Tuz
- Sos için: 1 su bardağı süt, yarım su bardağı sıvı yağ, 2 yumurta
- Üzeri için: 1 yumurta sarısı, çörek otu

## Patatesli iç

Patatesleri kabuklarıyla haşlayın, soyup çatalla kabaca ezin. Soğanı yağda kavurup ezilmiş patateslere ekleyin. Baharatları, tuzu ve kıyılmış maydanozu ilave edip karıştırın. İç harcın soğuk olması yufkaların yumuşamasını önler. Haşlamak yerine küp doğranmış çiğ patatesleri tavada soteleyerek de iç hazırlayabilirsiniz.

## Gül böreği

1. Yufkayı tezgâha serin ve sosla ıslatın.
2. Yufkayı ikiye kesin.
3. Uzun kenara iç harçtan bir sıra koyup ince bir rulo yapın.
4. Ruloyu kendi etrafında sararak gül şekli verin.
5. Yağlanmış tepsiye aralıklı dizin.

## Tepsi böreği

Tepsiye yufkaları kat kat sosla ıslatarak dizin, ortaya patatesli içi yayın ve kalan yufkalarla kapatın. Fırına vermeden önce dilimleyin.

## Pişirme

Böreklerin üzerine yumurta sarısını sürüp çörek otu serpin. Önceden ısıtılmış fırında, altı ve üstü kızarana kadar pişirin. Fırından çıktıktan sonra birkaç dakika dinlendirin.

## Püf noktaları

- Patatesleri fazla ezip püre hâline getirmeyin; hafif tanecikli doku daha lezzetlidir.
- Kaşar ya da beyaz peynir eklemek iç harcı zenginleştirir.
- Gül börekleri dondurmak için pişirmeden tepsiye dizip dondurun.

${NOT_TARIF}`,
    faq: [
      { q: "Patatesli börek neden kuru olur?", a: "Sos az kullanıldığında ya da uzun süre pişirildiğinde kuruyabilir. Yufkaları eşitçe ıslatın." },
      { q: "Patates haşlanmalı mı?", a: "İki yöntem de kullanılır. Haşlanmış patates daha yumuşak, sotelenmiş patates daha belirgin bir doku verir." },
      { q: "Patatesli börek dondurulur mu?", a: "Evet. Pişmemiş börekler dondurulup daha sonra fırında pişirilebilir." },
    ],
    services: MUTFAK,
    related: ["kol-boregi-tarifi", "ispanakli-borek-tarifi", "yeni-evliler-icin-tasarruf"],
  },
  {
    slug: "cikolatali-corek-tarifi",
    title: "Ev Usulü Çörek Tarifi: Çikolatalı ve Haşhaşlı Örgü Çörek",
    metaTitle: "Çörek Tarifi: Evde Örgü Çörek, Çikolatalı ve Haşhaşlı",
    description: "Evde örgü çörek nasıl yapılır? Mahlepli yumuşak hamur, çikolatalı ya da haşhaşlı iç, üç örgü ve rulo şekil, parlak üst ve yumuşak saklama ipuçları.",
    audience: "cift",
    keywords: ["çörek tarifi", "örgü çörek", "çikolatalı çörek", "haşhaşlı çörek", "mahlepli çörek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mahlep kokulu, örgülü ev çöreği; çikolatalı ve haşhaşlı seçeneklerle.",
    body: `Ev usulü örgü çörek, mahlep kokusu ve yumuşak dokusuyla bayram sabahlarının ve hafta sonu kahvaltılarının tatlı ikramıdır. Sade olarak yapılabildiği gibi içine çikolata ya da haşhaş ezmesi konarak zenginleştirilebilir. Örgü şekli göründüğünden kolaydır ve sofraya çok şık bir görünüm katar.

## Malzemeler (2 büyük çörek)

- 1 su bardağı ılık süt
- 1 paket kuru maya
- Yarım su bardağı toz şeker
- 2 yumurta (biri hamura, sarısı üzerine)
- Yarım su bardağı eritilmiş tereyağı
- 1 tatlı kaşığı mahlep
- 1 paket vanilin
- Bir tutam tuz
- Aldığı kadar un (yaklaşık 4 su bardağı)
- İç için: sürülebilir çikolata ya da haşhaş ezmesi
- Üzeri için: susam ya da dövülmüş fındık

## Hamur

1. Ilık süt, şeker ve mayayı karıştırıp bekletin.
2. Yumurta, eritilmiş tereyağı, mahlep, vanilin ve tuzu ekleyin.
3. Unu azar azar ekleyerek yumuşak, ipeksi bir hamur yoğurun.
4. Üzerini örtüp ılık bir yerde iki katına çıkana kadar mayalandırın. Tereyağlı ve şekerli hamurlar daha yavaş mayalanır; sabırlı olun.

## Sade örgü çörek

Hamuru iki parçaya, her parçayı da üçe bölün. Her parçayı uzun bir şerit hâline getirip üçünü saç örgüsü gibi örün ve uçlarını alta kıvırarak bastırın.

## Çikolatalı ya da haşhaşlı çörek

Hamuru dikdörtgen şeklinde açın ve yüzeyine çikolata ya da haşhaş ezmesini ince bir tabaka hâlinde sürün. Uzun kenarından rulo yapın. Ruloyu boyuna ortadan ikiye kesin, kesik yüzleri yukarıda kalacak şekilde iki parçayı birbirine sarın ve uçlarını birleştirin. Bu şekil içteki katmanları görünür kılar.

## Pişirme

Çörekleri yağlı kâğıt serili tepsiye alıp üzerlerini örtün ve ikinci kez kabarmaları için bekletin. Yumurta sarısını az sütle çırpıp sürün, susam ya da fındık serpin. Önceden ısıtılmış fırında üzerleri altın rengi alana kadar pişirin. Fazla pişirmek çöreği kurutur.

## Saklama

Soğuyan çörekleri hava almayan bir poşette saklayın. Bir iki gün yumuşaklığını korur. Dilimleyip dondurabilir, kahvaltı öncesi kısa süre ısıtabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Mahlep nedir?", a: "Mahlep, yabani kirazın çekirdeğinden elde edilen, çöreklere kendine özgü kokusunu veren bir baharattır." },
      { q: "Çörek neden sert olur?", a: "Fazla un ve uzun pişirme sertliğe neden olur. Hamuru yumuşak tutun ve çöreği altın rengi alınca fırından alın." },
      { q: "Çörek dondurulur mu?", a: "Evet. Soğuyan çörekler dilimlenip dondurulabilir." },
    ],
    services: MUTFAK,
    related: ["acma-tarifi", "gelinin-ilk-bayrami", "bayram-ikramlari"],
  },
];
