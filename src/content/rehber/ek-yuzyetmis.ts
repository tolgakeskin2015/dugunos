import type { Guide } from "./types";

/** 170. dalga: ana yemekler ve sebze yemekleri — musakka, Ali Nazik, ızgara köfte, içli köfte, terbiyeli sulu köfte, Arnavut ciğeri, zeytinyağlı kereviz, bezelye, kabak, bamya, yeşil mercimek, tavuklu pilav. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZYETMIS: Guide[] = [
  {
    slug: "musakka-tarifi",
    title: "Patlıcan Musakka Tarifi: Kıymalı Fırın Usulü",
    metaTitle: "Patlıcan Musakka Tarifi: Ev Usulü Kıymalı Musakka",
    description: "Ev usulü patlıcan musakka nasıl yapılır? Patlıcanın acısını alma, kızartma ya da fırında pişirme, kıymalı harç, tencerede ve fırında musakka ile pilav yanında servis.",
    audience: "cift",
    keywords: ["musakka tarifi", "patlıcan musakka", "kıymalı musakka", "fırında musakka", "ev usulü musakka"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yazın en sevilen patlıcan yemeği: kıymalı ev musakkası.",
    body: `Patlıcan musakka, Türk mutfağının en sevilen yaz yemeklerindendir. Kızartılmış ya da fırınlanmış patlıcanların kıymalı domates harcıyla kat kat dizilip pişirilmesiyle hazırlanır. Pilavın ve cacığın yanında sofraya gelen musakka, hem gündelik akşam yemeklerine hem de misafir sofralarına yakışır.

## Malzemeler (4-6 kişilik)

- 4 orta boy patlıcan
- 2 su bardağı kıyma
- 1 kuru soğan
- 2 sivri biber
- 2 domates
- 1 yemek kaşığı domates salçası
- 1,5 su bardağı sıcak su
- Kızartmak için sıvı yağ ya da fırın için zeytinyağı
- Tuz, karabiber, pul biber

## Patlıcanları hazırlama

Patlıcanları alacalı soyun ve kalın halkalar ya da boyuna dilimler halinde kesin. Tuzlu suda bir süre bekletmek acısını alır ve kızarırken daha az yağ çekmelerini sağlar. Ardından iyice sıkıp kurulayın. Patlıcanları kızgın yağda iki yüzü kızarana kadar kızartabilir ya da daha hafif bir versiyon için üzerlerine zeytinyağı sürüp fırında kızartabilirsiniz.

## Kıymalı harç

1. Tencerede biraz yağda ince doğranmış soğanı kavurun.
2. Kıymayı ekleyip suyunu çekene kadar kavurun.
3. Doğranmış biberleri ve salçayı ekleyip birkaç dakika çevirin.
4. Küp doğranmış domatesin yarısını, tuz ve baharatları ekleyin.
5. Domatesler yumuşayana kadar kısa süre pişirin.

## Dizme ve pişirme

Kızarmış patlıcanların yarısını fırın kabına ya da geniş bir tencereye dizin. Üzerine kıymalı harcı yayın ve kalan patlıcanları üstüne yerleştirin. En üste kalan domates dilimlerini ve biberleri koyun. Sıcak suya biraz salça ve tuz ekleyip karıştırın ve kenarlardan dökün. Fırında ya da kısık ateşte tencerede, sosu koyulaşana kadar pişirin.

## Beşamelli versiyon

Daha doyurucu bir sunum için en üst katmana beşamel sos sürüp rendelenmiş kaşar serpebilirsiniz. Bu versiyon fırında üzeri altın rengi olana kadar pişirilir ve dilimlenerek servis edilir. Misafir sofralarında şık bir görünüm sağlar.

## Servis

Musakkayı pişirdikten sonra biraz dinlendirmek, sosun patlıcanlara iyice işlemesini sağlar. Pirinç pilavı ya da bulgur pilavı ve cacık ile servis edin. Ertesi gün ısıtıldığında lezzeti daha da oturmuş olur.

${NOT_TARIF}`,
    faq: [
      { q: "Patlıcan acısı nasıl alınır?", a: "Dilimlenmiş patlıcanları tuzlu suda bekletip sıkmak acısını alır." },
      { q: "Musakka kızartmadan yapılır mı?", a: "Evet. Patlıcanları zeytinyağı sürerek fırında kızartabilirsiniz." },
      { q: "Musakka yanına ne gider?", a: "Pirinç pilavı, bulgur pilavı ve cacık klasik eşlikçilerdir." },
    ],
    services: MUTFAK,
    related: ["karniyarik-tarifi", "imam-bayildi-tarifi", "dugun-pilavi-tarifi"],
  },
  {
    slug: "ali-nazik-tarifi",
    title: "Ali Nazik Tarifi: Közlenmiş Patlıcanlı Yoğurtlu Kebap",
    metaTitle: "Ali Nazik Tarifi: Evde Közlenmiş Patlıcanlı Ali Nazik",
    description: "Evde Ali Nazik nasıl yapılır? Patlıcanı közleme, sarımsaklı yoğurtla harmanlama, kuşbaşı ya da kıyma ile et sote, tereyağlı sos ve servis önerileri.",
    audience: "cift",
    keywords: ["ali nazik tarifi", "patlıcanlı kebap", "közlenmiş patlıcan yoğurt", "evde ali nazik", "gaziantep yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Közlenmiş patlıcan, sarımsaklı yoğurt ve tereyağlı et: Ali Nazik.",
    body: `Ali Nazik, Gaziantep mutfağının tanınmış lezzetlerinden biridir. Közlenmiş patlıcanın sarımsaklı yoğurtla harmanlanıp üzerine tereyağında pişmiş et konmasıyla hazırlanır. Dumanlı patlıcan aroması ve serin yoğurdun sıcak etle buluşması, bu yemeği hem gündelik hem özel sofralara yakışır kılar.

## Malzemeler (4 kişilik)

- 4 büyük patlıcan
- 2 su bardağı süzme yoğurt
- 2 diş sarımsak
- 2 su bardağı kuşbaşı kuzu ya da dana eti (ya da kıyma)
- 1 kuru soğan (isteğe bağlı)
- 1 yemek kaşığı domates salçası
- 2 yemek kaşığı tereyağı
- Tuz, karabiber, pul biber

## Patlıcanı közleme

Patlıcanları çatalla birkaç yerinden delin. Ocağın gözünde, mangalda ya da fırının ızgarasında, kabukları tamamen kararıp içleri yumuşayana kadar çevirerek közleyin. Közlenen patlıcanları kapaklı bir kapta ya da poşette birkaç dakika bekletmek kabuğun kolay soyulmasını sağlar. Kabuklarını soyup suyunu süzün ve bıçakla ince ince doğrayın.

## Yoğurtlu patlıcan

Süzme yoğurdu ezilmiş sarımsak ve tuzla çırpın. Doğranmış közlenmiş patlıcanı ekleyip karıştırın. Yemeğin daha yoğun olması için süzme yoğurt kullanmak önemlidir. Yoğurtlu patlıcanı servis tabağına yayın; ılık olması yemeği daha uyumlu kılar.

## Eti pişirme

1. Tavada tereyağının yarısını eritip kuşbaşı etleri suyunu salıp çekene kadar soteleyin.
2. İsterseniz ince doğranmış soğanı ekleyip kavurun.
3. Salçayı ekleyip birkaç dakika çevirin.
4. Biraz sıcak su ekleyip et yumuşayana kadar kısık ateşte pişirin.
5. Tuz ve karabiberle tatlandırın.

Kıyma kullanıyorsanız pişirme süresi daha kısadır.

## Tereyağlı sos

Servis öncesi kalan tereyağını küçük bir tavada eritip pul biberi ekleyin ve birkaç saniye kızdırın. Biberin yanmamasına dikkat edin.

## Servis

Yoğurtlu patlıcanın üzerine sıcak eti yerleştirin ve tereyağlı sosu gezdirin. Yanında lavaş, közlenmiş domates ve biber ile servis edin. Ali Nazik sıcak et ve ılık yoğurdun uyumuyla en lezzetli halindeyken, hazırlanır hazırlanmaz sofraya getirilmelidir.

${NOT_TARIF}`,
    faq: [
      { q: "Patlıcan fırında közlenir mi?", a: "Evet. Fırının ızgarasında yüksek ısıda çevirerek közleyebilirsiniz." },
      { q: "Ali Nazik kıymayla yapılır mı?", a: "Yapılabilir. Kıyma daha kısa sürede pişer ve pratiktir." },
      { q: "Yoğurt neden süzme olmalı?", a: "Süzme yoğurt patlıcanla karıştığında sulanmaz ve kıvamını korur." },
    ],
    services: MUTFAK,
    related: ["kozlenmis-patlican-salatasi-tarifi", "et-sote-tarifi", "gaziantep-ve-halfeti-balayi"],
  },
  {
    slug: "izgara-kofte-tarifi",
    title: "Izgara Köfte Tarifi: Tavada ve Mangalda Sulu Köfte",
    metaTitle: "Izgara Köfte Tarifi: Evde Sulu ve Yumuşak Köfte",
    description: "Evde ızgara köfte nasıl yapılır? Kıyma seçimi, ekmek içi ve soğan oranı, yoğurma ve dinlendirme, tavada ve mangalda pişirme, piyaz ve közle servis.",
    audience: "cift",
    keywords: ["ızgara köfte tarifi", "tavada köfte", "mangal köfte", "sulu köfte", "ev köftesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Piyazın ve közün yanına: evde sulu ızgara köfte.",
    body: `Izgara köfte, Türk sofralarının en klasik lezzetlerinden biridir. Hafta içi akşamlarında tavada, hafta sonu bahçede ya da balkonda mangalda pişirilebilir. Sulu ve yumuşak bir köftenin sırrı; doğru yağ oranında kıyma, iyi yoğurma ve harcın dinlendirilmesidir. Bu temel tarifi öğrendikten sonra baharatları damak zevkinize göre ayarlayabilirsiniz.

## Malzemeler (4 kişilik)

- 3 su bardağı orta yağlı dana kıyma
- 1 kuru soğan rendesi (suyu sıkılmış)
- 2 dilim bayat ekmek içi ya da yarım su bardağı galeta unu
- 1 diş sarımsak (isteğe bağlı)
- Yarım demet ince kıyılmış maydanoz
- 1 tatlı kaşığı kimyon
- 1 tatlı kaşığı tuz
- Yarım çay kaşığı karabiber
- 1 tatlı kaşığı pul biber

## Kıyma seçimi

Köfte için çok yağsız kıyma kuru, çok yağlı kıyma ise fazla küçülen köfte verir. Orta yağlı dana kıyma ya da dana ve kuzu karışımı idealdir. Kasabınızdan kıymayı iki kez çekilmiş olarak istemek, köftenin daha bütün ve sıkı bir doku kazanmasını sağlar.

## Harcı hazırlama

1. Soğanı rendeleyip suyunu iyice sıkın; soğan suyu köfteyi dağıtabilir.
2. Ekmek içini biraz suyla ıslatıp sıkın ya da galeta ununu kullanın.
3. Tüm malzemeleri geniş bir kapta birleştirin.
4. Harcı en az on dakika, iyice bütünleşip ele yapışmaz hale gelene kadar yoğurun.
5. Üzerini kapatıp buzdolabında en az yarım saat, mümkünse birkaç saat dinlendirin.

Dinlenen harç daha kolay şekil alır ve pişerken dağılmaz.

## Şekillendirme

Ellerinizi ıslatarak harçtan ceviz büyüklüğünde parçalar alın ve oval ya da yassı köfteler şekillendirin. Köftelerin aynı kalınlıkta olması eşit pişmelerini sağlar. Ortalarına parmağınızla hafif bir iz bırakmak pişerken kabarmayı önler.

## Tavada ve mangalda pişirme

Döküm ya da ızgara tavayı iyice ısıtın ve çok az yağ sürün. Köfteleri yerleştirip bir yüzü kızarıp kolayca kalkana kadar dokunmadan bekleyin, ardından çevirin. Mangalda ise kor ateşin alevi geçtikten sonra pişirin; alevli ateş köftenin dışını yakıp içini çiğ bırakır. Kıymalı yiyeceklerin içinin iyice pişmiş olmasına dikkat edin.

## Servis

Köfteleri piyaz, közlenmiş biber ve domates, sumaklı soğan ve lavaş ile servis edin. Yanında pilav ya da patates kızartması da sık tercih edilir. Hazırladığınız köfte harcını çiğ olarak porsiyonlara ayırıp dondurmak, pratik akşam yemekleri için zaman kazandırır.

${NOT_TARIF}`,
    faq: [
      { q: "Köfte neden dağılır?", a: "Soğan suyu sıkılmadıysa ya da harç yeterince yoğrulmadıysa dağılır." },
      { q: "Köfteye yumurta konur mu?", a: "Izgara köftede genellikle konmaz. İyi yoğrulmuş harç yeterince bütünleşir." },
      { q: "Köfte harcı ne kadar dinlenir?", a: "En az yarım saat önerilir; birkaç saat dinlenmesi daha iyi sonuç verir." },
    ],
    services: MUTFAK,
    related: ["piyaz-tarifi", "izmir-kofte-tarifi", "ev-yapimi-hamburger-tarifi"],
  },
  {
    slug: "icli-kofte-tarifi",
    title: "İçli Köfte Tarifi: İnce Kabuklu Haşlama ve Kızartma",
    metaTitle: "İçli Köfte Tarifi: İnce Kabuk Nasıl Açılır? Haşlama ve Kızartma",
    description: "Evde içli köfte nasıl yapılır? İnce bulgurla dış hamur, cevizli kıymalı iç harç, kabuğu ince açma tekniği, haşlama ve kızartma yöntemleri, dondurma önerileri.",
    audience: "cift",
    keywords: ["içli köfte tarifi", "haşlama içli köfte", "kızartma içli köfte", "ince kabuklu içli köfte", "evde içli köfte"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sabır ister ama değer: ince kabuklu ev yapımı içli köfte.",
    body: `İçli köfte, Güneydoğu mutfağının en değerli lezzetlerinden biridir. İnce bulgurdan yapılan dış kabuğun içine cevizli kıymalı harç doldurularak hazırlanır. Zahmetli bir tarif olduğu için çoğu evde toplu olarak yapılır ve dondurularak saklanır. Kabuğu ince açmak pratik ister; ilk denemelerde biraz kalın olması normaldir.

## Malzemeler (25-30 adet)

- Dış hamur için: 2 su bardağı köftelik ince bulgur, 1 su bardağı az yağlı kıyma, yarım su bardağı irmik, 1 yemek kaşığı biber salçası, tuz, kimyon, pul biber, sıcak su
- İç harç için: 1,5 su bardağı kıyma, 2 kuru soğan, yarım su bardağı iri dövülmüş ceviz, 1 yemek kaşığı tereyağı, yarım demet maydanoz, tuz, karabiber, pul biber

## İç harcı hazırlama

İç harcı bir gün önceden hazırlamak, harcın soğuyup sıkılaşmasını sağlar. Tavada tereyağında kıymayı suyunu çekene kadar kavurun, ince doğranmış soğanları ekleyip pembeleşene kadar pişirin. Baharatları ve cevizi ekleyip ocaktan alın. Soğuduktan sonra maydanozu karıştırın ve buzdolabında bekletin.

## Dış hamur

1. Bulguru geniş bir kaba alın ve üzerini geçmeyecek kadar sıcak su ekleyip örtün.
2. Bulgur suyunu çekince irmik, salça ve baharatları ekleyin.
3. Az yağlı kıymayı ekleyip uzun süre, en az yirmi dakika yoğurun.
4. Hamur ele yapışmayan, pürüzsüz ve elastik bir kıvama gelmelidir.
5. Yoğururken ellerinizi ara ara buzlu suyla ıslatın.

Dış hamurdaki kıymayı iki kez çektirmek, kabuğun daha ince açılmasını kolaylaştırır.

## Kabuğu açma ve doldurma

Islak ellerle hamurdan ceviz büyüklüğünde parça alın ve top yapın. İşaret parmağınızla ortasını delip hamuru avucunuzda çevirerek inceltin ve bir kap şekli verin. İçine bir kaşık iç harç koyun, ağzını kapatarak uçlarını sivriltin. Kabuk çatlarsa ıslak parmakla kapatın.

## Haşlama ve kızartma

**Haşlama:** Bol kaynayan tuzlu suya köfteleri atın ve suyun yüzüne çıktıktan sonra birkaç dakika daha pişirip süzün. Haşlama içli köfte daha hafiftir ve tereyağı ile servis edilebilir.

**Kızartma:** Köfteleri kızgın yağda, her tarafı kızarana kadar kızartın. Önceden haşlayıp sonra kızartmak, kabuğun çatlamadan çıtır olmasını sağlar. Kızgın yağla çalışırken dikkatli olun.

## Dondurma ve servis

Şekillendirilmiş çiğ içli köfteleri tepside, aralarında boşluk bırakarak dondurun ve donduktan sonra poşetlere aktarın. Donmuş haldeyken çözdürmeden haşlayabilir ya da kızartabilirsiniz. İçli köfteyi limon, yeşillik ve ayran ile servis edin; davet sofralarında, kına ve nişan ikramlarında da çok sevilir.

${NOT_TARIF}`,
    faq: [
      { q: "İçli köfte kabuğu neden çatlar?", a: "Hamur yeterince yoğrulmadıysa ya da kurudu ise çatlar. Ellerinizi ıslatarak çalışın." },
      { q: "İçli köfte haşlama mı kızartma mı?", a: "İkisi de geleneksel yöntemdir. Haşlama daha hafif, kızartma daha çıtırdır." },
      { q: "İçli köfte nasıl dondurulur?", a: "Çiğ olarak tepside tek tek dondurup ardından poşetlere aktarın." },
    ],
    services: MUTFAK,
    related: ["mercimek-koftesi-tarifi", "kina-gecesi-menusu", "etsiz-cig-kofte-tarifi"],
  },
  {
    slug: "terbiyeli-sulu-kofte-tarifi",
    title: "Terbiyeli Sulu Köfte Tarifi: Ekşili Sebzeli Köfte",
    metaTitle: "Terbiyeli Sulu Köfte Tarifi: Ekşili ve Sebzeli Ev Köftesi",
    description: "Terbiyeli sulu köfte nasıl yapılır? Pirinçli köfte harcı, sebzeli suyu, yumurta ve limonla terbiye hazırlama, kesilmeden ekleme tekniği ve servis önerileri.",
    audience: "cift",
    keywords: ["sulu köfte tarifi", "terbiyeli köfte", "ekşili köfte", "sebzeli sulu köfte", "ev yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış akşamlarının sıcacık yemeği: terbiyeli ekşili sulu köfte.",
    body: `Terbiyeli sulu köfte, küçük pirinçli köftelerin sebzelerle birlikte pişirilip yumurta ve limonla hazırlanan terbiyeyle bağlandığı, çorba ile yemek arası sıcacık bir ev yemeğidir. Özellikle kış akşamlarında doyurucu ve içinizi ısıtan bir seçenektir. Terbiyenin kesilmeden eklenmesi bu yemeğin en önemli püf noktasıdır.

## Malzemeler (4-6 kişilik)

- 2 su bardağı kıyma
- Yarım su bardağı pirinç
- 1 kuru soğan rendesi
- Tuz, karabiber, kimyon
- 2 havuç
- 2 patates
- 1 kabak (isteğe bağlı)
- 6 su bardağı sıcak su ya da et suyu
- Terbiye için: 1 yumurta sarısı, 1 limonun suyu, 2 yemek kaşığı un ya da yoğurt
- Üzeri için: tereyağı ve kuru nane

## Köfteleri hazırlama

Kıymayı yıkanmış pirinç, suyu sıkılmış soğan rendesi ve baharatlarla iyice yoğurun. Harçtan nohut ya da fındık büyüklüğünde küçük köfteler yuvarlayın. Köftelerin pişerken dağılmaması için hafifçe una bulayabilirsiniz. Bu küçük köfteler pişerken suya hafif bir kıvam verir.

## Sebzeleri pişirme

1. Tencerede biraz yağda küp doğranmış havuçları birkaç dakika çevirin.
2. Sıcak suyu ya da et suyunu ekleyip kaynatın.
3. Su kaynayınca köfteleri tek tek ekleyin.
4. Köfteler yüzeye çıktıktan sonra küp doğranmış patates ve kabağı ekleyin.
5. Sebzeler ve pirinç yumuşayana kadar kısık ateşte pişirin.

## Terbiyeyi hazırlama

Bir kapta yumurta sarısını, limon suyunu ve unu ya da yoğurdu pürüzsüz olana kadar çırpın. Biraz soğuk su ekleyerek açabilirsiniz. Terbiyede un kullanmak kıvamı artırır, yoğurt ise daha ekşimsi ve kremamsı bir tat verir.

## Terbiyeyi kesmeden ekleme

Terbiyenin kesilmemesi için tencerenin sıcak suyundan birkaç kepçe alıp terbiyeye azar azar, sürekli çırparak ekleyin. Böylece terbiye ılınır. Ardından ılınmış terbiyeyi tencereye karıştırarak dökün ve yemeği kaynatmadan, kısık ateşte birkaç dakika daha pişirin. Terbiyeli yemekler kaynadığında kesilebilir; ateşi kısık tutun.

## Servis

Yemeği kâselere alın. Küçük bir tavada tereyağını eritip kuru naneyi ekleyin ve yemeğin üzerine gezdirin. Yanında taze ekmek ve turşu ile servis edin. Ertesi gün ısıtırken kaynatmamaya dikkat edin.

${NOT_TARIF}`,
    faq: [
      { q: "Terbiye neden kesilir?", a: "Soğuk terbiye doğrudan kaynar yemeğe eklenirse ya da yemek terbiyeden sonra kaynarsa kesilir." },
      { q: "Sulu köfteye pirinç konur mu?", a: "Geleneksel tarifte köfte harcına az pirinç eklenir; köfteleri yumuşak tutar." },
      { q: "Terbiyesiz yapılır mı?", a: "Yapılabilir. Terbiyesiz versiyonda domates salçası eklenerek salçalı sulu köfte hazırlanır." },
    ],
    services: MUTFAK,
    related: ["izgara-kofte-tarifi", "yayla-corbasi-tarifi", "kis-dugunu-ikramlari"],
  },
  {
    slug: "arnavut-cigeri-tarifi",
    title: "Arnavut Ciğeri Tarifi: Çıtır Ciğer ve Sumaklı Soğan",
    metaTitle: "Arnavut Ciğeri Tarifi: Evde Çıtır Ciğer Nasıl Kızartılır?",
    description: "Evde Arnavut ciğeri nasıl yapılır? Ciğeri temizleme, küp doğrama, una bulama, yüksek ateşte kısa kızartma, sumaklı soğan ve maydanozla meze olarak servis.",
    audience: "cift",
    keywords: ["arnavut ciğeri tarifi", "ciğer tava", "çıtır ciğer", "ciğer nasıl kızartılır", "meze tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mezelerin yıldızı: dışı çıtır, içi yumuşak Arnavut ciğeri.",
    body: `Arnavut ciğeri, küp doğranmış kuzu ya da dana ciğerinin una bulanıp kızartılmasıyla hazırlanan, sumaklı soğanla servis edilen klasik bir mezedir. Doğru pişirildiğinde dışı çıtır, içi yumuşak ve sulu olur. En sık yapılan hata ciğeri uzun süre pişirip kauçuk gibi sertleştirmektir; ciğer yüksek ateşte kısa sürede pişmelidir.

## Malzemeler (4 kişilik meze)

- Yarım kuzu ya da dana ciğeri
- Yarım su bardağı un
- 1 tatlı kaşığı pul biber
- 1 tatlı kaşığı kimyon
- Kızartmak için sıvı yağ
- Tuz (pişirdikten sonra)
- Sumaklı soğan için: 2 kırmızı soğan, 1 yemek kaşığı sumak, yarım demet maydanoz

## Ciğeri temizleme

Ciğerin üzerindeki ince zarı bıçağın ucuyla kaldırarak soyun ve damar kısımlarını ayıklayın. Zar ve damarlar pişerken ciğeri sertleştirir. Ciğeri küçük küpler halinde doğrayın. Bazı ustalar ciğeri doğradıktan sonra kısa süre soğuk suda bekletip süzmeyi tercih eder; ardından iyice kurulayın.

## Una bulama

Unu pul biber ve kimyonla karıştırın. Doğranmış ciğerleri bir süzgecin içine alıp unu üzerine serpin ve süzgeci sallayarak her parçanın ince ve eşit şekilde unlanmasını sağlayın. Fazla un yağda yanar ve acı tat bırakır; süzgeçte silkelemek fazlasını alır. Tuzu kızartmadan önce eklemeyin; tuz ciğerin suyunu çekip sertleşmesine yol açar.

## Kızartma

1. Derin bir tavada yağı iyice kızdırın.
2. Ciğerleri tavaya az miktarda, kalabalık etmeden ekleyin.
3. Yüksek ateşte, yalnızca dışı kızarana kadar kısa süre kızartın.
4. Kâğıt havlu serili tabağa alın ve tuzlayın.

Tavaya bir anda çok ciğer koymak yağın sıcaklığını düşürür ve ciğerin yağ çekmesine neden olur. Kızgın yağla çalışırken dikkatli olun.

## Sumaklı soğan

Kırmızı soğanları ince piyazlık doğrayın, biraz tuzla ovup suyunu sıkın. Sumak ve ince kıyılmış maydanozla karıştırın. Sumaklı soğan, ciğerin yağlı tadını dengeler ve ferahlık katar.

## Servis

Kızaran ciğerleri servis tabağının ortasına alın, çevresine sumaklı soğan yerleştirin. Yanında közlenmiş biber ve domates ile sıcak olarak servis edin. Ciğer bekledikçe yumuşaklığını kaybeder; kızartır kızartmaz sofraya getirmek en iyisidir. Meze sofralarında ve kahvaltılarda da tercih edilir.

${NOT_TARIF}`,
    faq: [
      { q: "Ciğer neden sert olur?", a: "Uzun süre pişirmek ya da tuzu pişirmeden önce eklemek ciğeri sertleştirir." },
      { q: "Ciğer zarı soyulur mu?", a: "Evet. Zar ve damarlar ciğeri sertleştirir; soyulmalıdır." },
      { q: "Kuzu ciğeri mi dana ciğeri mi?", a: "Kuzu ciğeri daha yumuşak ve hafif, dana ciğeri daha belirgin bir tada sahiptir." },
    ],
    services: MUTFAK,
    related: ["atom-meze-tarifi", "haydari-tarifi", "acili-ezme-tarifi"],
  },
  {
    slug: "zeytinyagli-kereviz-tarifi",
    title: "Zeytinyağlı Kereviz Tarifi: Portakallı Kış Yemeği",
    metaTitle: "Zeytinyağlı Kereviz Tarifi: Portakallı ve Havuçlu Kereviz",
    description: "Zeytinyağlı kereviz nasıl yapılır? Kerevizi kararmadan soyma, limonlu suda bekletme, havuç ve bezelye ile pişirme, portakal suyu ile aroma ve soğuk servis.",
    audience: "cift",
    keywords: ["zeytinyağlı kereviz", "portakallı kereviz", "kereviz yemeği", "zeytinyağlı kış yemekleri", "sebze yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarına ferahlık katan portakallı zeytinyağlı kereviz.",
    body: `Zeytinyağlı kereviz, kış aylarının en zarif sebze yemeklerindendir. Kök kerevizin hafif tatlı ve aromatik tadı, havuç, bezelye ve portakal suyuyla birleştiğinde ferah ve hafif bir lezzet ortaya çıkar. Diğer zeytinyağlılar gibi soğuk servis edilir ve misafir sofralarında meze olarak da sunulabilir.

## Malzemeler (4-6 kişilik)

- 2 orta boy kök kereviz
- 1 limonun suyu
- 1 kuru soğan
- 1 havuç
- Yarım su bardağı bezelye
- Yarım su bardağı zeytinyağı
- 1 portakalın suyu
- 1 tatlı kaşığı toz şeker
- 1 su bardağı sıcak su
- Tuz
- Dereotu

## Kerevizi hazırlama

Kerevizlerin kalın kabuğunu bir bıçakla soyun ve kök kısımlarını temizleyin. Kereviz soyulduğu anda kararmaya başlar; bu nedenle soyduğunuz parçaları hemen limonlu suyun içine atın. Kerevizi ikiye bölüp kalın dilimler ya da iri küpler halinde doğrayın ve limonlu suda bekletmeye devam edin.

## Sebzeleri kavurma

Geniş bir tencerede zeytinyağını ısıtın ve ince doğranmış soğanı şeffaflaşana kadar kavurun. Küp doğranmış havucu ekleyip birkaç dakika çevirin. Zeytinyağlı yemeklerde sebzeleri yüksek ateşte kavurmak yerine yavaşça pişirmek, zeytinyağının aromasını korur.

## Pişirme

1. Süzülmüş kerevizleri tencereye ekleyin.
2. Bezelyeyi, şekeri ve tuzu ilave edin.
3. Portakal suyunu, kalan limon suyunu ve sıcak suyu ekleyin.
4. Tencerenin kapağını kapatıp kısık ateşte kerevizler yumuşayana kadar pişirin.
5. Kerevizler dağılmadan, çatalla kolayca batırılabilir hale gelince ocağı kapatın.

## Dinlendirme

Zeytinyağlı kerevizi tencerede, kapağı kapalı olarak soğumaya bırakın. Soğurken sos kerevizlere işler ve lezzet oturur. Ardından servis tabağına alıp buzdolabında soğutun. Bir gece bekletmek tadını daha da güzelleştirir.

## Servis

Soğuk servis edin ve üzerine bol ince kıyılmış dereotu serpin. Portakal kabuğu rendesi eklemek aromasını güçlendirir. Kerevizin yapraklı sapları da çorbalarda ya da salatalarda değerlendirilebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Kereviz neden kararır?", a: "Soyulduktan sonra havayla temas edince kararır. Limonlu suda bekletmek kararmayı önler." },
      { q: "Portakal suyu şart mı?", a: "Değildir, ancak portakal suyu yemeğe ferah ve hafif tatlı bir aroma katar." },
      { q: "Zeytinyağlı kereviz kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["zeytinyagli-enginar-tarifi", "pirasa-yemegi-tarifi", "kis-dugunu-ikramlari"],
  },
  {
    slug: "bezelye-yemegi-tarifi",
    title: "Bezelye Yemeği Tarifi: Etli ve Zeytinyağlı",
    metaTitle: "Bezelye Yemeği Tarifi: Etli, Kıymalı ve Zeytinyağlı Bezelye",
    description: "Bezelye yemeği nasıl yapılır? Taze ve dondurulmuş bezelye kullanımı, kuşbaşı etli, kıymalı ve zeytinyağlı versiyonlar, havuç ve patates ekleme, renk koruma ipuçları.",
    audience: "cift",
    keywords: ["bezelye yemeği tarifi", "etli bezelye", "zeytinyağlı bezelye", "kıymalı bezelye", "sebze yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Haftanın her günü yapılabilecek pratik ve doyurucu bezelye yemeği.",
    body: `Bezelye yemeği, hem taze bezelye mevsiminde hem de dondurulmuş bezelyeyle yıl boyunca yapılabilen pratik bir ev yemeğidir. Etli, kıymalı ya da zeytinyağlı olarak hazırlanabilir. Havuç ve patatesle zenginleştirilen bezelye, pilav ya da yoğurtla birlikte doyurucu bir öğün olur. Yeni evde haftalık menüye eklenebilecek en kolay yemeklerden biridir.

## Malzemeler (4 kişilik)

- 3 su bardağı bezelye (taze ya da dondurulmuş)
- 1 su bardağı kuşbaşı et ya da kıyma (etli versiyon için)
- 1 kuru soğan
- 1 havuç
- 1 patates
- 1 yemek kaşığı domates salçası
- 3 yemek kaşığı zeytinyağı ya da sıvı yağ
- 2 su bardağı sıcak su
- Tuz, karabiber
- Dereotu (zeytinyağlı versiyon için)

## Etli bezelye

1. Kuşbaşı eti tencerede kendi suyunu salıp çekene kadar kavurun.
2. Yağ ve ince doğranmış soğanı ekleyip kavurun.
3. Salçayı ekleyip kokusu çıkana kadar çevirin.
4. Biraz sıcak su ekleyip et yumuşayana kadar pişirin.
5. Küp doğranmış havuç, patates ve bezelyeyi ekleyin.
6. Kalan suyu ilave edip sebzeler yumuşayana kadar kısık ateşte pişirin.

Kıyma ile yapıyorsanız eti önceden yumuşatmaya gerek yoktur.

## Zeytinyağlı bezelye

Zeytinyağında soğanı ve havucu yavaşça kavurun. Bezelye, patates, bir tutam şeker, tuz ve sıcak suyu ekleyin. Salça kullanmadan, kısık ateşte sebzeler yumuşayana kadar pişirin. Ocaktan aldıktan sonra bol dereotu ekleyin ve soğuk ya da ılık servis edin. Zeytinyağlı bezelye, hafif ve ferah bir yaz yemeğidir.

## Taze ve dondurulmuş bezelye

Taze bezelyeyi kabuklarından ayıklayıp yıkayın; taze bezelye daha tatlı ve aromatiktir. Dondurulmuş bezelyeyi çözdürmeden doğrudan tencereye ekleyebilirsiniz. Dondurulmuş bezelye daha kısa sürede pişer; diğer sebzeler yarı piştiğinde eklemek rengini ve dokusunu korur.

## Rengi korumak

Bezelyenin canlı yeşil rengini korumak için uzun süre pişirmekten kaçının. Kapağı tamamen kapatmak rengin soluklaşmasına neden olabilir. Yemeği ocaktan aldıktan sonra biraz dinlendirmek yeterlidir.

## Servis

Etli bezelyeyi pirinç pilavı ve yoğurtla, zeytinyağlı bezelyeyi ise taze ekmekle servis edin. Yemeğin üzerine biraz pul biberli tereyağı gezdirmek lezzetini artırır. Haftalık yemek planınızda pratik ve sağlıklı bir seçenek olarak yer verebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Dondurulmuş bezelye haşlanır mı?", a: "Gerek yoktur. Çözdürmeden doğrudan yemeğe ekleyebilirsiniz." },
      { q: "Bezelye yemeği neden solar?", a: "Uzun süre pişirildiğinde bezelyenin rengi soluklaşır." },
      { q: "Bezelyeye patates konur mu?", a: "Geleneksel tarifte sık kullanılır ve yemeği daha doyurucu yapar." },
    ],
    services: MUTFAK,
    related: ["turlu-tarifi", "dugun-pilavi-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "kabak-yemegi-tarifi",
    title: "Kabak Yemeği Tarifi: Zeytinyağlı ve Kıymalı",
    metaTitle: "Kabak Yemeği Tarifi: Zeytinyağlı ve Kıymalı Sakız Kabağı",
    description: "Kabak yemeği nasıl yapılır? Zeytinyağlı pirinçli kabak, kıymalı kabak, sulanmadan pişirme, dereotu ve yoğurtla servis, yaz sofraları için pratik öneriler.",
    audience: "cift",
    keywords: ["kabak yemeği tarifi", "zeytinyağlı kabak", "kıymalı kabak", "sakız kabağı yemeği", "yaz yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz akşamlarının hafif lezzeti: zeytinyağlı ya da kıymalı kabak.",
    body: `Kabak yemeği, yaz aylarında bol bulunan sakız kabağıyla hazırlanan hafif ve pratik bir ev yemeğidir. Zeytinyağlı versiyonu pirinçle, kıymalı versiyonu ise domates ve biberle hazırlanır. Kabak çok su saldığı için az suyla, kısa sürede pişirmek ve yumuşak ama dağılmamış halde ocaktan almak bu yemeğin püf noktasıdır.

## Malzemeler (4 kişilik)

- 5-6 orta boy sakız kabağı
- 1 kuru soğan
- 1 domates
- 2 yemek kaşığı pirinç (zeytinyağlı versiyon için)
- 1 su bardağı kıyma (kıymalı versiyon için)
- 1 tatlı kaşığı domates ya da biber salçası (kıymalı versiyon için)
- 3 yemek kaşığı zeytinyağı
- Yarım su bardağı sıcak su
- Tuz, karabiber, pul biber
- Dereotu ve yoğurt

## Kabakları hazırlama

Kabakları yıkayın, uçlarını kesin ve alacalı soyun. Yarım ay şeklinde ya da küp doğrayın. Çok iri ve çekirdekli kabaklarda ortadaki çekirdekli kısmı çıkarmak yemeğin sulanmasını azaltır. Taze ve küçük kabaklar daha lezzetli ve az çekirdeklidir.

## Zeytinyağlı kabak

1. Zeytinyağında ince doğranmış soğanı kavurun.
2. Rendelenmiş domatesi ekleyip birkaç dakika pişirin.
3. Kabakları ve yıkanmış pirinci ekleyin.
4. Tuz, bir tutam şeker ve çok az sıcak su ilave edin.
5. Kapağı kapalı, kısık ateşte kabaklar ve pirinç yumuşayana kadar pişirin.
6. Ocaktan alıp bol dereotu ekleyin.

Kabak kendi suyunu salacağı için az su eklemek yeterlidir.

## Kıymalı kabak

Kıymayı tencerede suyunu çekene kadar kavurun, soğanı ve salçayı ekleyin. Doğranmış kabakları ve domatesi ilave edip baharatlarla tatlandırın. Çok az su ekleyerek kısık ateşte pişirin. Kabakların dağılmadan yumuşaması yeterlidir; fazla pişen kabak lapa olur.

## Sulanmayı önleme

Kabak yemeğinin sulu olmaması için az su eklemek, tencereyi kalabalık doldurmamak ve gerekirse son dakikalarda kapağı aralık bırakmak işe yarar. Kabakları önce kısa süre yağda çevirip ardından diğer malzemeleri eklemek de daha dolgun bir doku sağlar.

## Servis

Zeytinyağlı kabağı ılık ya da soğuk olarak, sarımsaklı yoğurtla servis edin. Kıymalı kabağı ise sıcak olarak pilav ya da ekmekle sunun. Kabak yemeği, yaz sofralarında hafif ve pratik bir ana yemek ya da yan yemek olarak çok sevilir.

${NOT_TARIF}`,
    faq: [
      { q: "Kabak yemeği neden sulu olur?", a: "Kabak çok su saldığı için fazla su eklemek yemeği sulandırır. Az su kullanın." },
      { q: "Kabak soyulur mu?", a: "Genellikle alacalı soyulur. Taze ve ince kabuklu kabaklarda kabuk bırakılabilir." },
      { q: "Kabak yemeği yoğurtla yenir mi?", a: "Evet. Özellikle zeytinyağlı kabak sarımsaklı yoğurtla çok uyumludur." },
    ],
    services: MUTFAK,
    related: ["mucver-tarifi", "zeytinyagli-taze-fasulye-tarifi", "yaz-dugunu-ikramlari"],
  },
  {
    slug: "bamya-yemegi-tarifi",
    title: "Bamya Yemeği Tarifi: Sümüksüz Etli ve Zeytinyağlı",
    metaTitle: "Bamya Yemeği Tarifi: Bamya Sümüklenmesin Diye Ne Yapılır?",
    description: "Bamya yemeği nasıl yapılır? Bamyayı temizleme, limonlu sirkeli suda bekletme, sümüklenmeyi önleme, etli ve zeytinyağlı versiyonlar, kuru bamya ve servis önerileri.",
    audience: "cift",
    keywords: ["bamya yemeği tarifi", "etli bamya", "zeytinyağlı bamya", "bamya sümüklenmesin", "kuru bamya"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bamya sevenlerin favorisi: sümüklenmeyen, ekşili ev bamyası.",
    body: `Bamya, hem sevenleri hem de sevmeyenleri olan, ama doğru pişirildiğinde çok lezzetli bir yaz sebzesidir. Bamyayı sevmeyenlerin en büyük şikâyeti yapışkan dokusudur. Doğru temizleme ve ekşi bir ortamda pişirme bu dokuyu büyük ölçüde azaltır. Etli ya da zeytinyağlı olarak hazırlanabilir; kurutulmuş bamya ise Güneydoğu mutfağında kışın sıkça kullanılır.

## Malzemeler (4 kişilik)

- 4 su bardağı küçük taze bamya
- 1 su bardağı kuşbaşı et (etli versiyon için)
- 1 kuru soğan
- 2 domates
- 1 yemek kaşığı domates salçası
- 3 yemek kaşığı zeytinyağı
- 1 limonun suyu
- 1 yemek kaşığı sirke
- 1,5 su bardağı sıcak su
- Tuz, karabiber

## Bamyayı temizleme

Bamyaların sap kısmındaki külah şeklindeki ucu, bamyanın içini açmadan, bir bıçakla kalem açar gibi çevirerek kesin. Bamyanın içi açılırsa yapışkan sıvısı yemeğe karışır. Küçük ve taze bamyalar daha yumuşak ve az lifli olur; büyük bamyalar sert olabilir.

## Sümüklenmeyi önleme

Temizlenen bamyaları yıkayıp bir kaba alın. Üzerine limon suyu, sirke ve biraz tuz ekleyip karıştırın ve bir süre bekletin. Ardından süzüp durulayın. Ekşi ortam bamyanın yapışkan dokusunu azaltır. Pişirme sırasında da limon suyu ve domates eklemek, bamyanın şeklini korumasına yardımcı olur. Yemeği çok sık karıştırmamak da önemlidir; tencereyi sallamak yeterlidir.

## Etli bamya

1. Kuşbaşı eti tencerede suyunu çekene kadar kavurun ve yağ ile soğanı ekleyin.
2. Salçayı ekleyip birkaç dakika çevirin.
3. Biraz sıcak su ekleyip et yumuşayana kadar pişirin.
4. Rendelenmiş domatesleri ve bamyaları ekleyin.
5. Kalan sıcak suyu ve limon suyunu ilave edip kısık ateşte bamyalar yumuşayana kadar pişirin.

## Zeytinyağlı bamya

Zeytinyağında soğanı kavurun, domatesleri ve bamyaları ekleyin. Limon suyu, bir tutam şeker, tuz ve az sıcak suyla kısık ateşte pişirin. Soğuk servis edilen zeytinyağlı bamya, yaz sofralarına hafif bir lezzet katar.

## Kuru bamya

Kurutulmuş küçük bamyalar, kışın taze bamya yerine kullanılır. Kullanmadan önce sıcak suda haşlayıp birkaç kez suyunu değiştirmek, kurumuş bamyaları yumuşatır. Kuru bamya genellikle etli ve limonlu olarak hazırlanır ve kendine özgü yoğun bir aroması vardır. Yanında pirinç pilavı ile servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "Bamya neden sümüklenir?", a: "İçi açılan ya da çok karıştırılan bamyalar yapışkan sıvı salar. Limonlu suda bekletmek ve az karıştırmak bunu azaltır." },
      { q: "Bamya nasıl temizlenir?", a: "Sap kısmı, bamyanın içi açılmadan külah şeklinde çevrilerek kesilir." },
      { q: "Bamya yemeğine limon konur mu?", a: "Evet. Limon hem lezzet verir hem yapışkan dokuyu azaltır." },
    ],
    services: MUTFAK,
    related: ["zeytinyagli-taze-fasulye-tarifi", "etli-nohut-tarifi", "dugun-pilavi-tarifi"],
  },
  {
    slug: "yesil-mercimek-yemegi-tarifi",
    title: "Yeşil Mercimek Yemeği Tarifi: Bulgurlu ve Etli",
    metaTitle: "Yeşil Mercimek Yemeği Tarifi: Bulgurlu, Kıymalı ve Ekonomik",
    description: "Yeşil mercimek yemeği nasıl yapılır? Mercimeği ayıklama ve ıslatma, bulgurlu ve kıymalı versiyonlar, salçalı sos, pişirme süresi, yoğurt ve turşu ile servis.",
    audience: "cift",
    keywords: ["yeşil mercimek yemeği", "bulgurlu mercimek", "kıymalı yeşil mercimek", "mercimek yemeği tarifi", "ekonomik ev yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ekonomik, doyurucu ve besleyici: bulgurlu yeşil mercimek yemeği.",
    body: `Yeşil mercimek yemeği, kış aylarının ekonomik ve doyurucu ev yemeklerindendir. Bulgurla pişirildiğinde tek başına bir öğün olur, kıyma ya da kuşbaşı et eklendiğinde ise daha zengin bir lezzet kazanır. Kuru fasulye ve nohut gibi bakliyat yemeklerine göre daha kısa sürede pişmesi, onu hafta içi akşamları için pratik bir seçenek yapar.

## Malzemeler (4-6 kişilik)

- 1,5 su bardağı yeşil mercimek
- Yarım su bardağı pilavlık bulgur
- 1 kuru soğan
- 2 diş sarımsak
- 1 yemek kaşığı domates salçası
- 1 tatlı kaşığı biber salçası
- Yarım su bardağı kıyma (isteğe bağlı)
- 3 yemek kaşığı zeytinyağı ya da tereyağı
- 5 su bardağı sıcak su
- Tuz, karabiber, pul biber, kimyon

## Mercimeği hazırlama

Yeşil mercimeği bir tepsiye yayıp taş ve bozuk taneleri ayıklayın, ardından yıkayın. Mercimeği birkaç saat ılık suda bekletmek pişme süresini kısaltır ve sindirimi kolaylaştırır, ancak zorunlu değildir. Bekletmediyseniz pişirme süresi biraz uzayacaktır.

## Pişirme

1. Tencerede yağı ısıtıp ince doğranmış soğanı kavurun.
2. Kıyma kullanıyorsanız ekleyip suyunu çekene kadar kavurun.
3. Sarımsak ve salçaları ekleyip kokusu çıkana kadar çevirin.
4. Mercimeği ekleyip birkaç dakika karıştırın.
5. Sıcak suyu ekleyin ve mercimekler yarı yumuşayana kadar pişirin.
6. Bulguru, tuzu ve baharatları ekleyip bulgur ve mercimek tamamen yumuşayana kadar kısık ateşte pişirin.

## Kıvam

Yeşil mercimek yemeği hafif sulu ya da koyu kıvamda yapılabilir. Daha sulu seviyorsanız biraz daha sıcak su ekleyin. Bulgur pişerken suyu çektiği için yemek bekledikçe koyulaşır; ısıtırken biraz su eklemek gerekebilir.

## Etli versiyon

Kuşbaşı etle yapmak isterseniz eti önce kendi suyunda kavurup biraz suyla yumuşayana kadar pişirin, ardından mercimeği ekleyin. Bu versiyonda bulgur eklemek isteğe bağlıdır; pirinç pilavı yanında servis edilebilir.

## Servis

Yemeği tabaklara alıp üzerine pul biberli tereyağı gezdirebilirsiniz. Yanında yoğurt, turşu ve soğan salatası ile servis edin. Haftalık yemek planınıza ekleyebileceğiniz, bütçe dostu ve besleyici bir ana yemektir.

${NOT_TARIF}`,
    faq: [
      { q: "Yeşil mercimek ıslatılır mı?", a: "Zorunlu değildir, ancak birkaç saat ıslatmak pişme süresini kısaltır." },
      { q: "Yeşil mercimek ne kadar sürede pişer?", a: "Mercimeğin türüne ve ıslatılıp ıslatılmadığına göre değişir. Yumuşaklığını kontrol ederek pişirin." },
      { q: "Bulgur yerine pirinç kullanılır mı?", a: "Evet. Pirinç de kullanılabilir; daha yumuşak bir doku verir." },
    ],
    services: MUTFAK,
    related: ["mercimek-corbasi-tarifi", "kuru-fasulye-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "tavuklu-pilav-tarifi",
    title: "Tavuklu Pilav Tarifi: Nohutlu Sokak Usulü",
    metaTitle: "Tavuklu Pilav Tarifi: Nohutlu, Tane Tane Sokak Usulü Pilav",
    description: "Nohutlu tavuklu pilav nasıl yapılır? Tavuğu haşlama ve didikleme, tavuk suyuyla tane tane pirinç pilavı, nohut ekleme, tereyağı ve servis önerileri.",
    audience: "cift",
    keywords: ["tavuklu pilav tarifi", "nohutlu tavuklu pilav", "sokak usulü pilav", "tavuk suyuyla pilav", "pilav üstü tavuk"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tavuk suyuyla pişen tane tane nohutlu tavuklu pilav.",
    body: `Tavuklu pilav, sokak lezzetlerinin ve ev sofralarının en sevilen tabaklarından biridir. Tavuk suyuyla pişirilen tane tane pirinç pilavı, haşlanmış nohut ve didiklenmiş tavukla buluştuğunda doyurucu ve lezzetli bir öğün olur. Tavuğu haşladıktan sonra elde edilen suyu kullanmak, pilavın lezzetinin sırrıdır.

## Malzemeler (4-6 kişilik)

- 2 su bardağı baldo ya da osmancık pirinç
- 1 bütün tavuk ya da 3-4 tavuk but
- 1 su bardağı haşlanmış nohut
- 3 yemek kaşığı tereyağı
- 3 su bardağı tavuk suyu
- 1 kuru soğan, 1 havuç ve birkaç tane karabiber (haşlama için)
- Tuz

## Tavuğu haşlama

Tavuğu yıkayıp bir tencereye alın ve üzerini geçecek kadar su ekleyin. Soğan, havuç, karabiber ve tuz ekleyip kaynatın. Kaynamaya başlayınca köpüğünü alın ve tavuk yumuşayana kadar kısık ateşte pişirin. Tavuğu sudan alıp soğumaya bırakın, suyunu süzerek ayırın. Soğuyan tavuğun derisini ve kemiklerini ayırıp etini didikleyin.

## Pirinci hazırlama

Pirinci ılık tuzlu suda bir süre bekletin, ardından suyu berrak akana kadar birkaç kez yıkayıp süzün. Bu işlem pirincin nişastasını alır ve pilavın tane tane olmasını sağlar.

## Pilavı pişirme

1. Tencerede tereyağının yarısını eritin ve süzülmüş pirinci ekleyin.
2. Pirinci taneler birbirinden ayrılıp şeffaflaşana kadar birkaç dakika kavurun.
3. Nohutları ekleyip karıştırın.
4. Sıcak tavuk suyunu ve tuzu ekleyin.
5. Kaynamaya başlayınca ateşi en aza indirin ve kapağı kapatın.
6. Pirinç suyunu çekene kadar karıştırmadan pişirin.

Pilav pişerken kapağı sık sık açmak buharın kaçmasına neden olur.

## Demlendirme

Pilav suyunu çektikten sonra ocağı kapatın. Kapağın altına temiz bir bez ya da kâğıt havlu koyarak pilavı demlenmeye bırakın. Bu süre pilavın taneli ve kabarık olmasını sağlar. Demlendikten sonra pilavı alttan üste doğru hafifçe karıştırın.

## Servis

Didiklenmiş tavukları kalan tereyağında hafifçe ısıtın. Pilavı tabaklara alıp üzerine tavukları yerleştirin. Yanında ayran, turşu ve yeşil biber ile sokak usulü servis edebilirsiniz. Tavuklu pilav, kalabalık sofralar ve davetler için de pratik ve ekonomik bir seçenektir.

${NOT_TARIF}`,
    faq: [
      { q: "Tavuklu pilav neden lapa olur?", a: "Pirinç yıkanmadıysa ya da fazla su eklendiyse lapa olabilir. Pirinci iyice yıkayın ve su oranına dikkat edin." },
      { q: "Pilav tavuk suyuyla mı yapılır?", a: "Evet. Tavuk suyu pilava derin bir lezzet katar." },
      { q: "Nohut konserve mi kullanılır?", a: "Haşlanmış ya da konserve nohut kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["dugun-pilavi-tarifi", "tavuk-corbasi-tarifi", "ic-pilav-tarifi"],
  },
];
