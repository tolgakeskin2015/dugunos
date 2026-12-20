import type { Guide } from "./types";

/** 174. dalga: kebaplar ve et yemekleri — kuzu tandır, kuzu kapama, çiftlik, kağıt ve testi kebabı, sac kavurma, patlıcan kebabı, Adana, tavuk kanat, tavuk pirzola, et haşlama, Elbasan tava, çökertme, tantuni, fırında köfte patates. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZYETMISDORT: Guide[] = [
  {
    slug: "kuzu-tandir-tarifi",
    title: "Kuzu Tandır Tarifi: Fırında Lokum Gibi Kuzu",
    metaTitle: "Kuzu Tandır Tarifi: Evde Fırında Kemikten Ayrılan Kuzu",
    description: "Evde kuzu tandır nasıl yapılır? Kuzu kol ya da but seçimi, baharatlama, kapalı kapta düşük ısıda uzun pişirme, kendi suyuyla nemli tutma ve iç pilavla servis.",
    audience: "cift",
    keywords: ["kuzu tandır tarifi", "fırında kuzu tandır", "evde tandır", "kuzu kol tandır", "bayram yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kemikten kendiliğinden ayrılan, lokum gibi fırın kuzu tandır.",
    body: `Kuzu tandır, geleneksel olarak toprağa kazılmış tandır kuyularında saatlerce pişirilen ve kemikten kendiliğinden ayrılan yumuşacık bir et yemeğidir. Evde tandır kuyusu olmasa da kapalı bir kapta, fırında düşük ısıda uzun süre pişirerek benzer bir sonuç elde edebilirsiniz. Bayram sofraları ve kalabalık aile davetleri için gösterişli bir ana yemektir.

## Malzemeler (6-8 kişilik)

- 1 kuzu kol ya da kuzu but (kemikli)
- 4-5 diş sarımsak
- 2 yemek kaşığı zeytinyağı
- 1 yemek kaşığı tereyağı
- 1 tatlı kaşığı kekik
- 1 tatlı kaşığı kimyon
- 1 tatlı kaşığı pul biber
- Tuz, karabiber
- 1 su bardağı sıcak su
- İsteğe göre birkaç küçük soğan ve patates

## Eti hazırlama

Kuzu etini oda sıcaklığına gelmesi için pişirmeden bir süre önce buzdolabından çıkarın. Fazla yağlarını biraz temizleyin, ancak tamamen almayın; yağ, pişerken eti nemli tutar. Etin üzerine bıçakla küçük kesikler açıp bu kesiklere sarımsak dilimleri yerleştirin.

## Baharatlama

Zeytinyağı, tuz ve baharatları karıştırıp etin her yerine iyice sürün. Mümkünse eti bu şekilde buzdolabında birkaç saat ya da bir gece bekletin. Baharatların ete işlemesi lezzeti derinleştirir. Tuzu pişirmeden hemen önce eklemek de tercih edilebilir.

## Kapalı kapta pişirme

1. Eti derin bir fırın kabına ya da döküm tencereye yerleştirin.
2. İsterseniz etrafına küçük soğan ve patatesler koyun.
3. Sıcak suyu kenarlardan ekleyin ve üzerine tereyağı parçaları koyun.
4. Kabın üzerini folyoyla sıkıca kapatın ya da tencerenin kapağını kapatın.
5. Önceden ısıtılmış düşük ısıdaki fırında, et kemikten kolayca ayrılana kadar saatlerce pişirin.

Düşük ısı ve kapalı ortam, etin kendi buharında yavaş yavaş yumuşamasını sağlar.

## Kızartma

Et iyice yumuşadığında folyoyu açın, kendi suyundan biraz üzerine gezdirin ve fırın ısısını artırarak üzeri kızarana kadar pişirin. Bu son aşama, etin dışına hoş bir kabuk ve renk verir.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Kuzu tandırı fırından çıkarıp kısa süre dinlendirin, ardından kemiklerinden ayırarak ya da parçalar halinde servis edin. Tencerede kalan suyu süzüp sos olarak kullanabilirsiniz. Yanında iç pilav, közlenmiş sebzeler ve sumaklı soğan ile servis edin. Bayram ve düğün sonrası aile yemeklerinde sofranın yıldızı olur.

${NOT_TARIF}`,
    faq: [
      { q: "Kuzu tandır kaç saat pişer?", a: "Etin büyüklüğüne ve fırına göre değişir; düşük ısıda kemikten ayrılana kadar saatlerce pişirilir." },
      { q: "Kuzu tandır için hangi parça kullanılır?", a: "Kol ve but en çok tercih edilen parçalardır." },
      { q: "Kuzu tandırı kurumaması için ne yapılır?", a: "Kapalı kapta, az suyla ve düşük ısıda pişirmek eti nemli tutar." },
    ],
    services: MUTFAK,
    related: ["kuzu-incik-tarifi", "ic-pilav-tarifi", "bayram-ikramlari"],
  },
  {
    slug: "kuzu-kapama-tarifi",
    title: "Kuzu Kapama Tarifi: Marullu ve Yeşil Soğanlı",
    metaTitle: "Kuzu Kapama Tarifi: Bahar Usulü Marullu Yeşil Soğanlı Kuzu",
    description: "Kuzu kapama nasıl yapılır? Kuzu etini haşlama, marul, yeşil soğan ve dereotuyla katmanlama, kapalı tencerede kendi suyunda pişirme ve bahar sofraları için servis.",
    audience: "cift",
    keywords: ["kuzu kapama tarifi", "marullu kuzu", "bahar yemekleri", "kuzu eti yemekleri", "yeşil soğanlı kuzu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Baharın kuzu yemeği: marul ve yeşil soğanla pişen kuzu kapama.",
    body: `Kuzu kapama, özellikle ilkbaharda, kuzu etinin en lezzetli olduğu dönemde yapılan geleneksel bir yemektir. Kuzu eti marul, yeşil soğan ve dereotuyla katmanlar halinde dizilip kapağı kapalı tencerede kendi suyunda pişirilir. Hafif ve ferah lezzeti, bahar sofralarına ve bayram dönemlerine çok yakışır.

## Malzemeler (6 kişilik)

- Kemikli kuzu eti (gerdan, kol ya da kaburga)
- 1 büyük marul
- 1 demet yeşil soğan
- 1 demet dereotu
- 1 kuru soğan
- 2 yemek kaşığı tereyağı
- 2 su bardağı sıcak su
- Tuz, karabiber
- İsteğe göre birkaç küçük patates

## Eti hazırlama

Kuzu etini parçalara ayırın ve yıkayın. Tencerede eti kendi suyunu salıp çekene kadar kavurun. Tereyağını ve ince doğranmış kuru soğanı ekleyip birkaç dakika daha kavurun. Sıcak suyun bir kısmını ekleyip et yarı yumuşayana kadar kısık ateşte pişirin.

## Yeşillikleri hazırlama

Marulu yapraklarına ayırıp iyice yıkayın ve iri doğrayın. Yeşil soğanları ve dereotunu yıkayıp doğrayın. Yeşilliklerin iyice süzülmesi yemeğin sulanmasını önler.

## Katmanlama

1. Yarı pişmiş etin üzerine doğranmış marulun yarısını yayın.
2. Üzerine yeşil soğan ve dereotunun yarısını serpin.
3. İsterseniz patatesleri ekleyin.
4. Kalan marul, yeşil soğan ve dereotunu üste yayın.
5. Tuz ve karabiber serpin ve kalan sıcak suyu ekleyin.

Yeşillikler pişerken sönerek suyunu bırakır; ilk başta tencere dolu görünse de hacim azalacaktır.

## Kapalı pişirme

Tencerenin kapağını sıkıca kapatın ve kısık ateşte, et iyice yumuşayıp yeşillikler sönene kadar pişirin. Kapama adı, yemeğin kapalı tencerede kendi buharında pişmesinden gelir. Kapağı sık sık açmamak buharın kaçmasını önler.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Kuzu kapamayı yeşillikleri ve suyuyla birlikte derin tabaklara alın. Yanında pirinç pilavı ve yoğurt ile servis edin. Bahar aylarında taze yeşilliklerle yapılan bu yemek, ağır kış yemeklerinden sonra hafif ve ferah bir değişiklik sunar.

${NOT_TARIF}`,
    faq: [
      { q: "Kuzu kapama hangi mevsimde yapılır?", a: "Geleneksel olarak ilkbaharda, kuzu etinin ve taze yeşilliklerin bol olduğu dönemde yapılır." },
      { q: "Kuzu kapamaya su konur mu?", a: "Az su eklenir; yeşillikler de pişerken su bırakır." },
      { q: "Kuzu kapama yanına ne gider?", a: "Pirinç pilavı ve yoğurt klasik eşlikçilerdir." },
    ],
    services: MUTFAK,
    related: ["kuzu-tandir-tarifi", "kuzu-incik-tarifi", "dugun-pilavi-tarifi"],
  },
  {
    slug: "ciftlik-kebabi-tarifi",
    title: "Çiftlik Kebabı Tarifi: Sebzeli Fırın Kebabı",
    metaTitle: "Çiftlik Kebabı Tarifi: Tavada ya da Fırında Sebzeli Et",
    description: "Çiftlik kebabı nasıl yapılır? Kuşbaşı eti yumuşatma, arpacık soğan, havuç, bezelye ve patatesle pişirme, tavada ya da fırında yapım ve pilav yanında servis önerileri.",
    audience: "cift",
    keywords: ["çiftlik kebabı tarifi", "sebzeli et yemeği", "fırın kebabı", "kuşbaşı et yemekleri", "ev kebabı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Arpacık soğan ve sebzelerle pişen doyurucu çiftlik kebabı.",
    body: `Çiftlik kebabı, kuşbaşı etin arpacık soğan, havuç, bezelye ve patatesle birlikte pişirildiği, doyurucu ve renkli bir ev yemeğidir. Tavada ya da fırında hazırlanabilir. Bütün bir öğünü tek kapta topladığı için kalabalık aile yemeklerinde ve misafir sofralarında pratik bir seçenektir.

## Malzemeler (4-6 kişilik)

- 3 su bardağı kuşbaşı dana ya da kuzu eti
- 10-12 arpacık soğan
- 2 havuç
- 1 su bardağı bezelye
- 2 patates
- 2 domates
- 1 yemek kaşığı domates salçası
- 2 yemek kaşığı tereyağı
- 2 su bardağı sıcak su
- Tuz, karabiber, kekik

## Eti yumuşatma

Kuşbaşı eti tencerede kendi suyunu salıp çekene kadar kavurun. Tereyağını ve salçayı ekleyip birkaç dakika çevirin. Sıcak suyu ekleyip et yumuşayana kadar kısık ateşte pişirin. Eti önceden yumuşatmak, sebzelerle birlikte pişerken etin sert kalmasını önler.

## Sebzeleri hazırlama

Arpacık soğanları kabuklarını soyup bütün olarak bırakın. Soymayı kolaylaştırmak için arpacıkları kısa süre sıcak suda bekletebilirsiniz. Havuçları ve patatesleri küp doğrayın. Patatesleri ayrı bir tavada hafifçe kızartmak, pişerken dağılmalarını önler ve lezzet katar.

## Birleştirme ve pişirme

1. Yumuşayan etin üzerine arpacık soğanları ve havuçları ekleyin.
2. Birkaç dakika pişirdikten sonra bezelye ve doğranmış domatesleri ekleyin.
3. Kızarmış patatesleri ilave edin.
4. Tuz, karabiber ve kekikle tatlandırın.
5. Gerekirse biraz sıcak su ekleyip sebzeler yumuşayana kadar pişirin.

## Fırında versiyon

Çiftlik kebabını fırında yapmak isterseniz, yumuşatılmış eti ve hazırladığınız sebzeleri bir fırın kabına alın. Üzerini folyoyla kapatıp orta ısıdaki fırında sebzeler yumuşayana kadar pişirin, ardından folyoyu açıp üzerini kızartın. Fırında pişen versiyon daha az karıştırma gerektirir.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Çiftlik kebabını pirinç pilavı ya da bulgur pilavı ile servis edin. Yanında yoğurt ve mevsim salatası çok yakışır. Bir gün önceden hazırlanıp ertesi gün ısıtıldığında lezzeti daha da oturur.

${NOT_TARIF}`,
    faq: [
      { q: "Çiftlik kebabında hangi et kullanılır?", a: "Kuşbaşı dana ya da kuzu eti kullanılabilir." },
      { q: "Arpacık soğan nasıl soyulur?", a: "Kısa süre sıcak suda bekletmek kabuğun kolay soyulmasını sağlar." },
      { q: "Çiftlik kebabı önceden hazırlanır mı?", a: "Evet. Ertesi gün ısıtıldığında lezzeti daha da oturur." },
    ],
    services: MUTFAK,
    related: ["tas-kebabi-tarifi", "orman-kebabi-tarifi", "et-sote-tarifi"],
  },
  {
    slug: "kagit-kebabi-tarifi",
    title: "Kağıt Kebabı Tarifi: Yağlı Kâğıtta Buharda Et",
    metaTitle: "Kağıt Kebabı Tarifi: Yağlı Kâğıtta Sebzeli Fırın Kebabı",
    description: "Kağıt kebabı nasıl yapılır? Kuşbaşı et ve sebzelerin yağlı kâğıda sarılarak fırında kendi buharında pişirilmesi, paket hazırlama, pişirme ve masada açarak servis.",
    audience: "cift",
    keywords: ["kağıt kebabı tarifi", "yağlı kağıtta et", "fırında kebap", "sebzeli kebap", "misafir yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Masada açılan paketiyle sürpriz bir sunum: kağıt kebabı.",
    body: `Kağıt kebabı, et ve sebzelerin yağlı kâğıda sarılarak fırında kendi buharında pişirilmesiyle hazırlanan bir yemektir. Kâğıt, buharı içinde tuttuğu için et yumuşacık olur ve sebzelerin aroması ete geçer. Her kişiye ayrı paket hazırlanıp masada açıldığında misafirlere hoş bir sürpriz sunar.

## Malzemeler (4 paket)

- 3 su bardağı kuşbaşı dana ya da kuzu eti
- 2 patates
- 1 havuç
- 1 su bardağı bezelye
- 2 domates
- 2 sivri biber
- 1 kuru soğan
- 2 yemek kaşığı tereyağı
- Tuz, karabiber, kekik
- 4 büyük yağlı kâğıt

## Eti hazırlama

Kuşbaşı eti tencerede kendi suyunu salıp çekene kadar kavurun ve biraz suyla yarı yumuşayana kadar pişirin. Eti önceden yarı pişirmek, kâğıt içinde tamamen yumuşamasını garantiler. Etin suyunu atmayın; paketlere birkaç kaşık eklemek nem sağlar.

## Sebzeleri hazırlama

Patatesleri ve havucu küçük küpler halinde doğrayın; küçük doğranan sebzeler et ile aynı sürede pişer. Soğanı, biberleri ve domatesleri doğrayın. Tüm sebzeleri ve yarı pişmiş eti bir kapta tuz, karabiber ve kekikle karıştırın.

## Paketleme

1. Yağlı kâğıtları tezgâha serin.
2. Her kâğıdın ortasına et ve sebze karışımını paylaştırın.
3. Üzerine bir parça tereyağı ve birkaç kaşık et suyu ekleyin.
4. Kâğıdın kenarlarını yukarı toplayıp bohça gibi bağlayın ya da zarf gibi katlayarak kapatın.
5. Paketlerin iyice kapalı olduğundan emin olun; buhar kaçmamalıdır.

## Pişirme

Paketleri bir fırın tepsisine dizin ve önceden ısıtılmış orta ısıdaki fırında pişirin. Kâğıt fırında kahverengileşebilir; bu normaldir. Paketlerin içinde oluşan buhar et ve sebzeleri yavaşça pişirir. Pişme süresini kontrol etmek için bir paketi dikkatlice açıp sebzelerin yumuşadığından emin olun.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Paketleri servis tabaklarına alıp masada açın. Paketi açarken çıkan sıcak buhara dikkat edin ve yüzünüzü uzak tutun. Yanında pilav ve yoğurt ile servis edebilirsiniz. Kağıt kebabı, davet sofralarında her misafire ayrı sunulduğu için şık ve düzenli bir görüntü sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Kağıt kebabı neden kağıtta pişirilir?", a: "Kâğıt buharı içinde tutar ve et ile sebzelerin kendi suyunda pişmesini sağlar." },
      { q: "Yağlı kâğıt yerine folyo kullanılır mı?", a: "Kullanılabilir, ancak domates gibi asitli malzemelerle uzun temas için yağlı kâğıt tercih edilir." },
      { q: "Kağıt kebabı önceden hazırlanır mı?", a: "Paketler hazırlanıp buzdolabında bekletilebilir, servis öncesi fırına verilir." },
    ],
    services: MUTFAK,
    related: ["ciftlik-kebabi-tarifi", "testi-kebabi-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "testi-kebabi-tarifi",
    title: "Testi Kebabı Tarifi: Evde Güveçte Kapadokya Usulü",
    metaTitle: "Testi Kebabı Tarifi: Evde Güveçte Kapadokya Usulü Kebap",
    description: "Testi kebabı nasıl yapılır? Kuşbaşı et ve sebzelerin toprak testi ya da güveçte pişirilmesi, ağzını hamurla kapatma, fırında pişirme ve testiyi masada kırma geleneği.",
    audience: "cift",
    keywords: ["testi kebabı tarifi", "kapadokya testi kebabı", "güveçte et", "toprak kapta kebap", "evde testi kebabı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Masada kırılan testisiyle Kapadokya usulü testi kebabı.",
    body: `Testi kebabı, Kapadokya bölgesiyle özdeşleşmiş, et ve sebzelerin toprak bir testi içinde ağzı hamurla kapatılarak pişirildiği geleneksel bir yemektir. Servis sırasında testinin masada kırılması, yemeği bir gösteriye dönüştürür. Evde testi bulamazsanız ağzı kapaklı bir toprak güveçle de benzer bir sonuç elde edebilirsiniz.

## Malzemeler (4 kişilik)

- 3 su bardağı kuşbaşı dana ya da kuzu eti
- 1 kuru soğan
- 6-8 arpacık soğan ya da 1 kuru soğan daha
- 2 domates
- 2 sivri biber
- 3 diş sarımsak
- 1 yemek kaşığı domates salçası
- 2 yemek kaşığı tereyağı
- Yarım su bardağı sıcak su
- Tuz, karabiber, kekik
- Ağzını kapatmak için: un ve su ile hazırlanmış bir parça hamur

## Toprak kabı hazırlama

Yeni toprak testi ya da güveci ilk kullanımdan önce bir süre suda bekletmek, pişirme sırasında çatlamasını önlemeye yardımcı olur. Toprak kapları her zaman soğuk fırına koyun ve fırınla birlikte ısıtın; ani ısı değişimi çatlamaya neden olabilir. Üreticinin kullanım önerilerine dikkat edin.

## Malzemeleri hazırlama

Kuşbaşı etleri tuz, karabiber ve kekikle harmanlayın. Soğanları, domatesleri ve biberleri doğrayın, sarımsakları dilimleyin. Salçayı biraz sıcak suyla açın.

## Testiyi doldurma

1. Testinin ya da güvecin dibine birkaç parça tereyağı koyun.
2. Et ve sebzeleri karışık şekilde katman katman doldurun.
3. Salçalı suyu ekleyin; testinin tamamen dolmamasına, üstte biraz boşluk kalmasına dikkat edin.
4. Testinin ağzını önce yağlı kâğıt ya da folyo ile kapatın.
5. Üzerini un ve sudan yaptığınız hamurla sıvayarak hava almayacak şekilde mühürleyin.

## Fırında pişirme

Testiyi ya da güveci soğuk fırına yerleştirin ve fırını düşük-orta ısıya ayarlayın. Et yumuşayana kadar saatlerce pişirin. Ağzı kapalı kap, içerideki buharı tutarak eti kendi suyunda yumuşatır. Pişme süresi kabın büyüklüğüne ve fırına göre değişir.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Testiyi kırma ve servis

Geleneksel serviste testi, masada ya da servis tabağının üzerinde, boyun kısmından bir bıçağın arkasıyla vurularak kırılır ve içindeki yemek tabaklara dökülür. Toprak parçalarına ve sıcak buhara karşı dikkatli olun. Evde güveç kullandıysanız hamuru kırıp kapağı açmanız yeterlidir. Yanında pilav ve salata ile servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "Testi yoksa ne kullanılır?", a: "Ağzı kapaklı toprak güveç ya da döküm tencere kullanılabilir." },
      { q: "Testi fırında neden çatlar?", a: "Ani ısı değişimi çatlamaya neden olur. Soğuk fırına koyup fırınla birlikte ısıtın." },
      { q: "Testi kebabı kaç saat pişer?", a: "Kabın büyüklüğüne göre değişir; et yumuşayana kadar saatlerce pişirilir." },
    ],
    services: MUTFAK,
    related: ["kapadokya-balayi", "kagit-kebabi-tarifi", "tas-kebabi-tarifi"],
  },
  {
    slug: "sac-kavurma-tarifi",
    title: "Sac Kavurma Tarifi: Sacda ya da Tavada Et Kavurma",
    metaTitle: "Sac Kavurma Tarifi: Evde Tavada Yumuşak Sac Kavurma",
    description: "Sac kavurma nasıl yapılır? Eti küçük doğrama, yüksek ateşte kendi suyunda kavurma, soğan, biber ve domatesle pişirme, sacda ve döküm tavada yapım, lavaşla servis.",
    audience: "cift",
    keywords: ["sac kavurma tarifi", "tavada et kavurma", "sacda kavurma", "et kavurma nasıl yapılır", "piknik yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Piknik ve mangal günlerinin klasiği: sebzeli sac kavurma.",
    body: `Sac kavurma, küçük doğranmış etin sebzelerle birlikte geniş bir sac üzerinde yüksek ateşte kavrulmasıyla hazırlanan sevilen bir et yemeğidir. Piknik ve mangal günlerinde açık ateşte yapılabileceği gibi evde döküm bir tavada da hazırlanabilir. Etin yumuşak kalmasının sırrı, kendi suyunda pişip suyunu çekmesini beklemektir.

## Malzemeler (4 kişilik)

- 3 su bardağı küçük doğranmış dana ya da kuzu eti
- 2 kuru soğan
- 3-4 sivri ya da çarliston biber
- 2 domates
- 2 yemek kaşığı tereyağı
- 1 tatlı kaşığı biber salçası (isteğe bağlı)
- Tuz, karabiber, kekik, pul biber

## Etin doğranması

Sac kavurma için kuşbaşından da küçük, parmak ucu büyüklüğünde doğranmış et kullanılır. Küçük doğranan et daha hızlı pişer ve yumuşak kalır. Kasabınızdan eti kavurmalık olarak doğramasını isteyebilirsiniz. Biraz yağlı parçalar lezzeti artırır.

## Kavurma

1. Sacı ya da döküm tavayı yüksek ateşte iyice ısıtın.
2. Etleri ekleyin ve karıştırmadan bir süre bekleyin; et suyunu salacaktır.
3. Et kendi suyunda pişip suyunu çekene kadar ara ara karıştırın.
4. Su çekildikten sonra tereyağını ekleyip etleri hafifçe kızartın.

Etin suyunu salması normaldir; acele edip su eklemeyin. Suyunu çeken et yumuşacık olur.

## Sebzeleri ekleme

Piyazlık doğranmış soğanları ekleyip pembeleşene kadar kavurun. Ardından doğranmış biberleri ekleyin. Domatesleri en son ekleyin ve birkaç dakika pişirin; domatesin dağılmadan diri kalması hoş bir doku sağlar. İsterseniz biber salçasını da bu aşamada ekleyebilirsiniz.

## Baharat

Tuz, karabiber, kekik ve pul biberi en sonda ekleyip karıştırın. Tuzu baştan eklemek etin suyunu fazla çekip sertleşmesine yol açabilir.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Sac kavurmayı sacın ya da tavanın içinde, sıcak olarak sofraya getirin. Yanında lavaş, közlenmiş domates ve biber, sumaklı soğan ve ayran ile servis edin. Pikniklerde açık ateşte yapıldığında ayrı bir lezzet kazanır; ateşin kontrolüne ve güvenlik önlemlerine dikkat edin.

${NOT_TARIF}`,
    faq: [
      { q: "Sac kavurma neden sert olur?", a: "Et suyunu çekmeden karıştırılırsa ya da fazla pişirilirse sertleşebilir." },
      { q: "Sac yoksa ne kullanılır?", a: "Döküm ya da kalın tabanlı geniş bir tava kullanılabilir." },
      { q: "Sac kavurmaya su eklenir mi?", a: "Genellikle eklenmez; et kendi suyunda pişer." },
    ],
    services: MUTFAK,
    related: ["et-sote-tarifi", "izgara-kofte-tarifi", "ev-yapimi-lahmacun-tarifi"],
  },
  {
    slug: "patlican-kebabi-tarifi",
    title: "Patlıcan Kebabı Tarifi: Fırında Köfteli Patlıcan",
    metaTitle: "Patlıcan Kebabı Tarifi: Fırında Köfte ve Patlıcan Dizme",
    description: "Fırında patlıcan kebabı nasıl yapılır? Patlıcanın acısını alma, köfte harcı hazırlama, patlıcan ve köfteleri dizme, domates biber eşliğinde fırında pişirme ve servis.",
    audience: "cift",
    keywords: ["patlıcan kebabı tarifi", "fırında patlıcan kebabı", "köfteli patlıcan", "patlıcan yemekleri", "fırın yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Patlıcan ve köftenin fırında buluştuğu sulu patlıcan kebabı.",
    body: `Patlıcan kebabı, patlıcan dilimleriyle köftelerin sırayla dizilip domates ve biberle birlikte fırında pişirildiği, gösterişli ve lezzetli bir yemektir. Patlıcanın yumuşaklığı ve köftenin suyu birbirine karışarak sulu ve doyurucu bir tabak ortaya çıkarır. Misafir sofralarında ve hafta sonu aile yemeklerinde sıkça tercih edilir.

## Malzemeler (4-6 kişilik)

- 3-4 kalın patlıcan
- Köfte için: 2 su bardağı kıyma, 1 kuru soğan rendesi, 1 dilim bayat ekmek içi, 1 diş sarımsak, tuz, karabiber, kimyon
- 2 domates
- 3-4 sivri biber
- Sos için: 1 yemek kaşığı domates salçası, 1 su bardağı sıcak su, tuz
- Zeytinyağı

## Patlıcanı hazırlama

Patlıcanları kabuklarıyla birlikte kalın halkalar halinde kesin. Tuzlu suda bir süre bekletip acısını alın, ardından sıkıp kurulayın. Patlıcan dilimlerine zeytinyağı sürüp fırında ya da tavada hafifçe kızartabilirsiniz; bu adım patlıcanın fırında daha iyi pişmesini sağlar ve isteğe bağlıdır.

## Köfte harcı

Kıymayı soğan rendesi, ıslatılıp sıkılmış ekmek içi, sarımsak ve baharatlarla iyice yoğurun. Harcı bir süre dinlendirin. Ardından patlıcan dilimlerinin çapına yakın, yassı köfteler şekillendirin.

## Dizme

1. Bir fırın kabına patlıcan ve köfteleri sırayla, dik ya da yatay olarak dizin.
2. Aralara domates dilimleri yerleştirebilirsiniz.
3. Biberleri dizilen sıraların arasına ya da üstüne koyun.

Geleneksel yöntemde patlıcan ve köfteler şişlere dizilerek közde pişirilir; fırın versiyonu bunun pratik bir uyarlamasıdır.

## Sos ve pişirme

Salçayı sıcak su ve tuzla açıp kabın kenarlarından dökün. Kabın üzerini folyoyla kapatıp orta ısıdaki fırında pişirin. Patlıcanlar yumuşayıp köfteler piştikten sonra folyoyu açın ve üzeri kızarana kadar pişirmeye devam edin.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Patlıcan kebabını fırından çıkarıp birkaç dakika dinlendirin. Pirinç ya da bulgur pilavı, yoğurt ve lavaş ile servis edin. Kabın dibinde kalan sulu sos, pilavın üzerine dökülerek de servis edilebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Patlıcan kebabında patlıcan kızartılır mı?", a: "İsteğe bağlıdır. Hafif kızartmak patlıcanın daha iyi pişmesini sağlar." },
      { q: "Patlıcan kebabı şişte yapılır mı?", a: "Geleneksel olarak şişte közde yapılır; fırın versiyonu pratik bir uyarlamadır." },
      { q: "Patlıcan acısı nasıl alınır?", a: "Dilimleri tuzlu suda bekletip sıkmak acısını alır." },
    ],
    services: MUTFAK,
    related: ["musakka-tarifi", "karniyarik-tarifi", "izgara-kofte-tarifi"],
  },
  {
    slug: "ev-usulu-adana-kebap",
    title: "Ev Usulü Adana Kebap: Fırında ve Tavada",
    metaTitle: "Ev Usulü Adana Kebap Tarifi: Şişsiz, Fırında ve Tavada",
    description: "Evde Adana kebap nasıl yapılır? Zırhla ya da makineyle çekilmiş kıyma, kuyruk yağı oranı, pul biberle harç, şişsiz şekillendirme, fırında ve tavada pişirme ve servis.",
    audience: "cift",
    keywords: ["adana kebap tarifi", "evde adana kebap", "şişsiz adana", "fırında adana kebap", "acılı kebap"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mangal olmadan evde lavaş ve közle Adana kebap keyfi.",
    body: `Adana kebap, acılı kıyma harcının geniş şişlere sarılıp kömür ateşinde pişirilmesiyle hazırlanan, Türk mutfağının en tanınmış kebaplarından biridir. Evde mangal ve geniş şiş olmasa da doğru kıyma ve yoğurma tekniğiyle fırında ya da tavada lezzetli bir ev usulü Adana hazırlayabilirsiniz. Lezzetin sırrı, iyi bir kıyma ve yeterli yağ oranıdır.

## Malzemeler (4 kişilik)

- 3 su bardağı kuzu ya da dana kıyma (yağlı, iki kez çekilmiş)
- 1 yemek kaşığı kuyruk yağı (isteğe bağlı, kıyma yağsızsa)
- 1 kırmızı kapya biber (ince kıyılmış ve suyu sıkılmış)
- 1-2 yemek kaşığı pul biber
- 1 tatlı kaşığı tuz
- Servis için: lavaş, közlenmiş domates ve biber, sumaklı soğan, maydanoz

## Kıyma seçimi

Geleneksel Adana kebap, zırhla kıyılmış kuzu etiyle ve kuyruk yağıyla yapılır. Evde ise kasabınızdan yağlı kuzu ya da dana kıymasını iki kez çekilmiş olarak isteyebilirsiniz. Yağ oranı düşük kıyma kebabın kurumasına ve dağılmasına neden olur. Adana kebaba soğan konmaz; soğan suyu harcı dağıtabilir.

## Harcı yoğurma

1. Kapya biberi çok ince kıyıp suyunu iyice sıkın.
2. Kıymayı geniş bir kaba alıp biber, pul biber ve tuzu ekleyin.
3. Harcı uzun süre, ellerinizi soğuk suyla ıslatarak yoğurun.
4. Harç ele yapışmayan, bütünleşmiş ve hafif yapışkan bir kıvama gelmelidir.
5. Harcı buzdolabında en az bir saat dinlendirin.

Uzun yoğurma ve soğuk dinlendirme, kebabın pişerken dağılmamasını sağlar.

## Şişsiz şekillendirme

Islak ellerle harçtan parçalar alıp uzun ve yassı kebaplar şekillendirin. Parmaklarınızla üzerine hafif bastırarak geleneksel desenini verebilirsiniz. Ev şişleriniz varsa harcı şişlere sararak da şekillendirebilirsiniz; şişler ince olduğu için harcın daha sıkı sarılması gerekir.

## Fırında ve tavada pişirme

**Fırında:** Kebapları fırının ızgara teline ya da yağlı kâğıt serili tepsiye dizin ve önceden iyice ısıtılmış yüksek ısıdaki fırının üst rafında, bir kez çevirerek pişirin. Altına bir tepsi koymak yağın damlamasını önler.

**Tavada:** Döküm tavayı iyice ısıtın ve kebapları her yüzü kızarana kadar pişirin. Tavayı kalabalık doldurmayın.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Pişen kebapları lavaşın üzerine yerleştirin; lavaş kebabın suyunu çekerek lezzetlenir. Yanında közlenmiş domates ve biber, sumaklı soğan, maydanoz ve ayran ile servis edin. Acı seviyesini pul biber miktarıyla ayarlayabilirsiniz; acı sevmeyen misafirler için daha az pul biberle Urfa usulü hazırlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Adana kebaba soğan konur mu?", a: "Geleneksel tarifte konmaz; soğan suyu harcı dağıtabilir." },
      { q: "Adana kebap neden dağılır?", a: "Kıyma yağsızsa ya da harç yeterince yoğrulup dinlendirilmediyse dağılır." },
      { q: "Adana ile Urfa kebap farkı nedir?", a: "Adana acılı, Urfa ise acısız olarak hazırlanır." },
    ],
    services: MUTFAK,
    related: ["izgara-kofte-tarifi", "acili-ezme-tarifi", "ev-yapimi-lahmacun-tarifi"],
  },
  {
    slug: "firinda-tavuk-kanat-tarifi",
    title: "Fırında Tavuk Kanat Tarifi: Soslu ve Çıtır",
    metaTitle: "Fırında Tavuk Kanat Tarifi: Ballı, Acılı ve Yoğurtlu Sos",
    description: "Fırında çıtır tavuk kanat nasıl yapılır? Kanatları kurulama, yoğurtlu ya da ballı acılı marine, ızgara telinde pişirme, çevirme zamanı, çıtır kabuk ve sos önerileri.",
    audience: "cift",
    keywords: ["fırında tavuk kanat", "soslu tavuk kanat", "ballı tavuk kanat", "acılı kanat", "çıtır kanat tarifi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Film gecelerinin ve maç akşamlarının favorisi: fırında soslu kanat.",
    body: `Tavuk kanat, film gecelerinin, maç akşamlarının ve arkadaş buluşmalarının en sevilen atıştırmalıklarından biridir. Fırında pişirilen kanatlar, kızartmaya göre çok daha az yağla hazırlanır ve doğru teknikle dışı çıtır, içi sulu olur. Marine sosunu değiştirerek farklı lezzetler elde edebilirsiniz.

## Malzemeler (4 kişilik)

- Kişi başı birkaç tavuk kanadı
- Yoğurtlu marine için: 3 yemek kaşığı yoğurt, 1 yemek kaşığı zeytinyağı, 1 tatlı kaşığı salça, 1 diş sarımsak, pul biber, kekik, tuz
- Ballı acılı sos için: 2 yemek kaşığı bal, 1 yemek kaşığı biber salçası, 1 yemek kaşığı zeytinyağı, 1 diş sarımsak, limon suyu, tuz
- 1 yemek kaşığı kabartma tozu (çıtırlık için, isteğe bağlı)

## Kanatları hazırlama

Tavuk kanatlarını yıkayıp eklem yerlerinden ayırabilirsiniz. Kanatları kâğıt havluyla çok iyi kurulayın; nemli deri fırında çıtırlaşmaz. Kanatların ucundaki ince kısımları kesmek isteğe bağlıdır. Çiğ tavukla çalıştıktan sonra ellerinizi ve tezgâhı sabunlu suyla yıkayın.

## Marine

Yoğurtlu marine malzemelerini karıştırın ve kanatları iyice kaplayın. Buzdolabında en az bir saat, mümkünse birkaç saat bekletin. Yoğurt eti yumuşatır. Daha çıtır bir deri için marine yerine kanatları önce kabartma tozu ve tuzla harmanlayıp sosu pişirdikten sonra da sürebilirsiniz.

## Pişirme

1. Fırın tepsisinin üzerine bir ızgara teli yerleştirin; altına yağlı kâğıt serin.
2. Kanatları tel üzerine aralarında boşluk bırakarak dizin.
3. Önceden ısıtılmış yüksek ısıdaki fırında pişirin.
4. Pişme süresinin ortasında kanatları çevirin.
5. Derisi altın rengi ve çıtır olunca fırından çıkarın.

Izgara teli, sıcak havanın kanatların her tarafını sarmasını sağlar ve çıtırlığı artırır.

## Ballı acılı sos

Sos malzemelerini küçük bir kapta karıştırın. Kanatlar fırından çıkmadan birkaç dakika önce sosu üzerlerine sürün ve birkaç dakika daha pişirerek sosun karamelize olmasını sağlayın. Bal içeren sos çabuk yanabilir; son dakikalarda dikkatli olun.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Kanatları sıcak olarak, yanında havuç ve salatalık çubukları, yoğurtlu sarımsaklı sos ya da acılı sos ile servis edin. Fırında patates kızartması ile birlikte sunmak, maç ve film gecelerinde doyurucu bir sofra oluşturur.

${NOT_TARIF}`,
    faq: [
      { q: "Fırında kanat neden çıtır olmaz?", a: "Kanatlar iyi kurulanmadıysa ya da tepside üst üste dizildiyse çıtır olmaz." },
      { q: "Tavuk kanat ne kadar marine edilir?", a: "En az bir saat; birkaç saat bekletmek lezzeti artırır." },
      { q: "Kabartma tozu neden kullanılır?", a: "Deriyi kurutarak fırında daha çıtır olmasına yardımcı olur." },
    ],
    services: MUTFAK,
    related: ["firinda-patates-kizartmasi", "evde-sinema-gecesi", "tavuk-sis-tarifi"],
  },
  {
    slug: "tavuk-pirzola-tarifi",
    title: "Tavuk Pirzola Tarifi: Izgara Tavuk Pirzola",
    metaTitle: "Tavuk Pirzola Tarifi: Evde Sulu Izgara Tavuk Pirzola",
    description: "Tavuk pirzola nasıl yapılır? Kemiksiz but pirzola seçimi, yoğurtlu ve baharatlı marine, döküm tavada ya da ızgarada sulu pişirme, dinlendirme ve servis önerileri.",
    audience: "cift",
    keywords: ["tavuk pirzola tarifi", "ızgara tavuk pirzola", "tavada tavuk pirzola", "tavuk but tarifi", "marine tavuk"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kemiksiz butun sulu lezzeti: ızgara tavuk pirzola.",
    body: `Tavuk pirzola, tavuk butunun kemiği çıkarılıp açılmasıyla elde edilen, göğüs etine göre daha sulu ve lezzetli bir parçadır. Marine edildikten sonra döküm tavada ya da ızgarada kısa sürede pişirilir. Hafta içi akşamları için pratik, mangal günleri için de sevilen bir seçenektir.

## Malzemeler (4 kişilik)

- Kişi başı 1-2 tavuk pirzola (kemiksiz but)
- Marine için: 3 yemek kaşığı yoğurt, 2 yemek kaşığı zeytinyağı, 1 yemek kaşığı domates ya da biber salçası, 2 diş sarımsak, 1 tatlı kaşığı pul biber, 1 tatlı kaşığı kekik, yarım tatlı kaşığı kimyon, tuz, karabiber
- Yarım limonun suyu

## Pirzolayı hazırlama

Kasabınızdan kemiği çıkarılmış ve açılmış tavuk but pirzola isteyebilirsiniz. Pirzolaların kalınlığı farklıysa kalın kısımları bir et döveceği ya da merdane ile hafifçe dövüp eşitlemek, eşit pişmelerini sağlar. Derili ya da derisiz kullanılabilir; derili pirzola daha çıtır olur.

## Marine

Marine malzemelerini bir kapta karıştırın. Pirzolaları ekleyip her yüzünü iyice kaplayın. Üzerini kapatıp buzdolabında en az bir saat, mümkünse bir gece bekletin. Yoğurt ve limon eti yumuşatır, salça ve baharatlar renk ve lezzet katar.

## Pişirme

1. Döküm ya da ızgara tavayı yüksek ateşte iyice ısıtın.
2. Pirzolaların fazla marine sosunu sıyırın.
3. Pirzolaları tavaya yerleştirin ve birkaç dakika dokunmadan bekleyin.
4. Alt yüzü kızarıp tavadan kolayca kalkınca çevirin.
5. Diğer yüzünü de pişirin ve iç kısmın tamamen piştiğinden emin olun.

Ateşi ilk birkaç dakikadan sonra orta seviyeye düşürmek, dışının yanmadan içinin pişmesini sağlar.

## Dinlendirme

Pişen pirzolaları birkaç dakika bir tabakta dinlendirin. Dinlendirme, etin suyunun içine dağılmasını sağlar ve kesildiğinde suyunu kaybetmesini önler.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Tavuk pirzolayı bulgur pilavı, közlenmiş sebzeler ve yoğurtlu bir salata ile servis edin. Yanında lavaş ve sumaklı soğan da çok yakışır. Mangalda pişirmek isterseniz kor ateşte, alevden uzak pişirin.

${NOT_TARIF}`,
    faq: [
      { q: "Tavuk pirzola hangi parçadır?", a: "Tavuk butunun kemiği çıkarılıp açılmış halidir." },
      { q: "Tavuk pirzola ne kadar marine edilir?", a: "En az bir saat; bir gece bekletmek daha lezzetli olur." },
      { q: "Tavuk pirzolanın piştiği nasıl anlaşılır?", a: "İç kısmı pembe kalmamalı ve suyu berrak akmalıdır." },
    ],
    services: MUTFAK,
    related: ["tavuk-sis-tarifi", "tavuk-sote-tarifi", "bulgur-pilavi-tarifi"],
  },
  {
    slug: "et-haslama-tarifi",
    title: "Et Haşlama Tarifi: Sebzeli Kuzu Haşlama",
    metaTitle: "Et Haşlama Tarifi: Sebzeli, Limonlu Kuzu ya da Dana Haşlama",
    description: "Sebzeli et haşlama nasıl yapılır? Kemikli et seçimi, köpüğünü alma, patates, havuç ve kerevizle pişirme, berrak et suyu elde etme ve limonlu servis önerileri.",
    audience: "cift",
    keywords: ["et haşlama tarifi", "kuzu haşlama", "sebzeli et haşlama", "dana haşlama", "hafif et yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hasta çorbası gibi şifalı, sebzeli ve limonlu et haşlama.",
    body: `Et haşlama, kemikli etin sebzelerle birlikte uzun süre kaynatılarak pişirildiği sade ve hafif bir yemektir. Kızartma ve kavurmanın aksine yağ eklenmeden hazırlanır ve hem eti hem de besleyici bir et suyunu bir arada sunar. Soğuk kış günlerinde, rahatsızlık sonrası hafif bir öğün isteyenler için ya da sade lezzetleri sevenler için idealdir.

## Malzemeler (4-6 kişilik)

- Kemikli kuzu ya da dana eti (gerdan, kol ya da incik)
- 1 kuru soğan
- 2 havuç
- 2 patates
- 1 küçük kök kereviz (isteğe bağlı)
- 2 diş sarımsak
- Birkaç tane karabiber
- 1 defne yaprağı
- Tuz
- Servis için limon ve maydanoz

## Eti haşlama

Eti yıkayıp tencereye alın ve üzerini geçecek kadar soğuk su ekleyin. Soğuk sudan başlamak, etin lezzetinin suya geçmesini sağlar. Orta ateşte kaynatın ve yüzeyde oluşan köpüğü bir kaşıkla düzenli olarak alın. Köpüğü almak, et suyunun berrak olmasını sağlar.

## Yavaş pişirme

1. Köpük alındıktan sonra soğan, sarımsak, karabiber ve defne yaprağını ekleyin.
2. Ateşi kısın ve tencerenin kapağını aralık bırakın.
3. Et yumuşayana kadar uzun süre pişirin.
4. Düdüklü tencere kullanırsanız süre kısalır; kılavuzdaki güvenlik talimatlarına uyun.

Et suyunu hızlı kaynatmak bulanıklaşmasına neden olur; kısık ateşte hafif kaynama yeterlidir.

## Sebzeleri ekleme

Et yumuşamaya yakınken iri doğranmış havuç, patates ve kerevizi ekleyin. Sebzeler yumuşayana kadar pişirin. Sebzeleri en son eklemek dağılmalarını önler. Tuzu bu aşamada ekleyin.

## Et suyunu değerlendirme

Haşlama suyunu süzerek ayrı bir kapta saklayabilirsiniz. Bu et suyu çorbalarda, pilavlarda ve sulu yemeklerde lezzet artırıcı olarak kullanılabilir. Soğuduğunda yüzeyde oluşan yağ tabakasını kaşıkla alabilirsiniz. Buzdolabında birkaç gün saklanabilir ya da porsiyonlar halinde dondurulabilir.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Et ve sebzeleri derin tabaklara alın, üzerine bir miktar sıcak et suyu dökün. Bol limon sıkıp ince kıyılmış maydanoz serpin. Yanında taze ekmek ve turşu ile servis edin. Sade lezzeti nedeniyle tuz ve limon miktarını damak zevkine göre ayarlamak önemlidir.

${NOT_TARIF}`,
    faq: [
      { q: "Et haşlama neden bulanık olur?", a: "Köpüğü alınmazsa ya da yüksek ateşte kaynatılırsa et suyu bulanıklaşır." },
      { q: "Et haşlamaya hangi sebzeler konur?", a: "Havuç, patates, kereviz ve soğan en sık kullanılan sebzelerdir." },
      { q: "Haşlama suyu ne yapılır?", a: "Çorba, pilav ve sulu yemeklerde kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["duduklu-tencere-secimi", "kuzu-incik-tarifi", "beyran-corbasi-tarifi"],
  },
  {
    slug: "elbasan-tava-tarifi",
    title: "Elbasan Tava Tarifi: Yoğurtlu Fırın Kuzu",
    metaTitle: "Elbasan Tava Tarifi: Yoğurt Soslu Fırında Kuzu Eti",
    description: "Elbasan tava nasıl yapılır? Kuzu etini yumuşatma, yumurtalı yoğurt sosu hazırlama, fırın kabında birleştirme, üzerini kızartma ve Rumeli mutfağından servis önerileri.",
    audience: "cift",
    keywords: ["elbasan tava tarifi", "yoğurtlu kuzu", "fırında kuzu", "rumeli yemekleri", "yoğurt soslu et"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Rumeli mutfağının sürprizi: yoğurt sosuyla fırınlanan kuzu.",
    body: `Elbasan tava, adını Arnavutluk'taki Elbasan şehrinden alan ve Rumeli mutfağıyla Türk sofralarına gelen bir fırın yemeğidir. Yumuşatılmış kuzu etinin üzerine yumurtalı yoğurt sosu dökülerek fırında pişirilir. Pişen yoğurt sosu sufle gibi kabarır ve üzeri altın rengi bir kabuk bağlar. Misafir sofralarında farklı bir lezzet sunmak isteyenler için ideal bir yemektir.

## Malzemeler (4-6 kişilik)

- 3 su bardağı kuşbaşı kuzu eti
- 1 kuru soğan
- 2 yemek kaşığı tereyağı
- 1 su bardağı sıcak su
- Tuz, karabiber, kekik
- Sos için: 2 su bardağı yoğurt, 2 yumurta, 2 yemek kaşığı un, 1 yemek kaşığı tereyağı, tuz

## Eti yumuşatma

Kuşbaşı kuzu etini tencerede kendi suyunu salıp çekene kadar kavurun. Tereyağı ve ince doğranmış soğanı ekleyip kavurun. Sıcak suyu ekleyip et yumuşayana kadar kısık ateşte pişirin. Tuz, karabiber ve kekikle tatlandırın. Eti suyuyla birlikte fırın kabına alın.

## Yoğurtlu sos

1. Küçük bir tencerede tereyağını eritip unu ekleyin ve kokusu çıkana kadar kavurun.
2. Ocaktan alıp biraz soğumasını bekleyin.
3. Ayrı bir kapta yoğurt ve yumurtaları çırpın.
4. Kavrulmuş unu yoğurtlu karışıma ekleyip pürüzsüz olana kadar çırpın.
5. Tuzla tatlandırın.

Unun soğuması önemlidir; sıcak un yoğurdu kesebilir.

## Fırında pişirme

Yoğurtlu sosu fırın kabındaki etin üzerine eşit şekilde dökün. Önceden ısıtılmış orta ısıdaki fırında, sos kabarıp üzeri altın rengi alana kadar pişirin. Sos pişerken kabarır, fırından çıkınca bir miktar söner; bu normaldir.

## Varyasyonlar

Bazı tariflerde ete pirinç eklenerek daha doyurucu bir versiyon hazırlanır. Kuzu yerine dana eti de kullanılabilir. Sosa biraz rendelenmiş kaşar eklemek üzerinin daha çok kızarmasını sağlar.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Elbasan tavayı fırından çıkarıp birkaç dakika dinlendirin ve sıcak olarak servis edin. Yanında yeşil salata ve taze ekmek yeterlidir; zaten yoğurtlu ve doyurucu bir yemektir. Küçük güveç kaplarında porsiyon porsiyon hazırlamak misafirlere şık bir sunum sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Elbasan tava neden kesilir?", a: "Sıcak un yoğurda eklenirse ya da fırın çok yüksek ısıdaysa sos kesilebilir." },
      { q: "Elbasan tava dana etiyle yapılır mı?", a: "Evet. Geleneksel olarak kuzu kullanılsa da dana eti de olur." },
      { q: "Elbasan tava önceden hazırlanır mı?", a: "Et önceden pişirilebilir; sos dökülüp fırınlama servis öncesi yapılmalıdır." },
    ],
    services: MUTFAK,
    related: ["kuzu-tandir-tarifi", "hunkar-begendi-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "cokertme-kebabi-tarifi",
    title: "Çökertme Kebabı Tarifi: Çıtır Patates ve Yoğurtlu Et",
    metaTitle: "Çökertme Kebabı Tarifi: Kibrit Patates, Yoğurt ve Bonfile",
    description: "Çökertme kebabı nasıl yapılır? Kibrit patates kızartma, sarımsaklı yoğurt, ince şerit et sote, domates sos ve tereyağıyla katmanlama ve Bodrum usulü servis.",
    audience: "cift",
    keywords: ["çökertme kebabı tarifi", "bodrum çökertme", "patatesli yoğurtlu kebap", "çökertme nasıl yapılır", "et yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çıtır patates, yoğurt ve sote etin buluştuğu Bodrum usulü çökertme.",
    body: `Çökertme kebabı, Bodrum yöresiyle özdeşleşmiş, ince kibrit doğranmış çıtır patateslerin üzerine sarımsaklı yoğurt ve tereyağında sotelenmiş ince şerit etin konmasıyla hazırlanan bir yemektir. Çıtır, serin ve sıcak dokuların bir arada olması, bu kebabın en sevilen yanıdır. Hazırlaması pratik ama sunumu etkileyicidir.

## Malzemeler (4 kişilik)

- 4 orta boy patates
- Kızartmak için sıvı yağ
- 2 su bardağı ince şerit doğranmış dana bonfile ya da kontrfile
- 2 su bardağı süzme yoğurt
- 2 diş sarımsak
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı domates salçası
- Tuz, karabiber, pul biber, kekik

## Kibrit patates

Patatesleri soyup kibrit çöpü inceliğinde doğrayın. Soğuk suda bekletip nişastasını alın ve iyice kurulayın. Kızgın yağda, az miktarlarla çıtır ve altın rengi olana kadar kızartın. Kâğıt havluya alıp tuzlayın. Kızgın yağla çalışırken dikkatli olun ve tavayı ocakta bırakıp uzaklaşmayın.

## Sarımsaklı yoğurt

Süzme yoğurdu ezilmiş sarımsak ve tuzla çırpın. Yoğurdun oda sıcaklığında olması, sıcak etle buluştuğunda dengeli bir sıcaklık sağlar. Süzme yoğurt, patateslerin hemen yumuşamasını önler.

## Et sote

1. Tavada tereyağının yarısını kızdırın.
2. İnce şerit doğranmış etleri yüksek ateşte, suyunu salıp çekene kadar soteleyin.
3. Salçayı ekleyip birkaç dakika çevirin.
4. Biraz sıcak su ekleyip et yumuşayana kadar kısa süre pişirin.
5. Tuz, karabiber ve kekikle tatlandırın.

İnce doğranmış bonfile kısa sürede pişer ve yumuşak kalır; fazla pişirmekten kaçının.

## Katmanlama

Servis tabağının tabanına çıtır patatesleri yayın. Üzerine sarımsaklı yoğurdu dökün. Yoğurdun üzerine sıcak eti yerleştirin. Son olarak kalan tereyağını pul biberle kızdırıp tabağın üzerine gezdirin.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Çökertme kebabını hazırlar hazırlamaz servis edin; patatesler bekledikçe yoğurdun nemiyle yumuşar. Yanında közlenmiş domates ve biber ile servis edin. Kalabalık sofralarda büyük bir tabakta ortaya koyup herkesin kendi tabağına almasını sağlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Çökertme kebabında patates neden yumuşar?", a: "Yoğurtla uzun süre bekletildiğinde yumuşar. Hemen servis edin." },
      { q: "Çökertme hangi etle yapılır?", a: "Geleneksel olarak ince doğranmış dana bonfile ya da kontrfile kullanılır." },
      { q: "Patates fırında yapılabilir mi?", a: "Yapılabilir, ancak kibrit inceliğindeki patates kızartmada daha çıtır olur." },
    ],
    services: MUTFAK,
    related: ["ali-nazik-tarifi", "bodrum-balayi", "et-sote-tarifi"],
  },
  {
    slug: "ev-usulu-tantuni",
    title: "Ev Usulü Tantuni Tarifi: Mersin Usulü Dürüm",
    metaTitle: "Ev Usulü Tantuni Tarifi: Mersin Tantunisi Nasıl Yapılır?",
    description: "Evde tantuni nasıl yapılır? Eti ince doğrama ve haşlama, pamuk yağında sacda ya da tavada pişirme, sumaklı soğan, domates ve maydanozla lavaşta dürüm ve servis.",
    audience: "cift",
    keywords: ["tantuni tarifi", "ev usulü tantuni", "mersin tantunisi", "et dürüm", "sokak lezzetleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mersin'in sokak lezzeti evde: ince doğranmış et ve lavaşla tantuni.",
    body: `Tantuni, Mersin'in en tanınmış sokak lezzetidir. Çok ince doğranmış etin önce haşlanıp ardından geniş bir sacda yağla çevrilmesi ve lavaşa sarılmasıyla hazırlanır. Sumaklı soğan, domates ve maydanoz eşliğinde servis edilen tantuni, evde döküm bir tavayla da başarılı şekilde yapılabilir.

## Malzemeler (4 dürüm)

- 2 su bardağı çok ince doğranmış dana eti
- Yarım su bardağı sıvı yağ (geleneksel olarak pamuk yağı)
- 1 tatlı kaşığı pul biber
- 1 tatlı kaşığı isot (isteğe bağlı)
- Tuz
- 4 lavaş
- 2 domates
- 1 kuru soğan
- 1 tatlı kaşığı sumak
- Yarım demet maydanoz
- Limon

## Eti hazırlama

Tantuni için et kuşbaşından çok daha küçük, ince şeritler ya da küçük parçalar halinde doğranır. Kasabınızdan eti tantunilik olarak doğramasını isteyebilirsiniz. Doğranan eti tencerede biraz tuzlu suyla, kendi suyunu çekip yumuşayana kadar haşlayın. Haşlama, etin sacda hızlıca pişip yumuşak kalmasını sağlar.

## Sumaklı soğan ve garnitür

Soğanı ince piyazlık doğrayın, tuzla ovup suyunu sıkın ve sumakla karıştırın. Domatesleri küçük küp doğrayın, maydanozu ince kıyın. Bu malzemeler tantuninin ferah ve dengeli lezzetinin önemli bir parçasıdır.

## Tavada pişirme

1. Döküm tavayı ya da sacı orta-yüksek ateşte ısıtın ve yağı ekleyin.
2. Haşlanmış etleri ekleyip yağın içinde çevirin.
3. Pul biber, isot ve tuzu ekleyin.
4. Etler hafif kızarana ve yağ ile kaplanana kadar pişirin.

Geleneksel tantunide et, sacın ortasında biriken yağda bekletilir ve servis sırasında kenara alınarak lavaşa konur.

## Lavaşı ısıtma ve sarma

Lavaşı tavanın kenarında, et yağının üzerinde birkaç saniye ısıtın; lavaş yağı ve lezzeti emer. Lavaşın ortasına eti yerleştirin, üzerine domates, sumaklı soğan ve maydanoz ekleyin. Lavaşı sıkıca sarın.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Tantuniyi limon ve turşu ile, yanında ayran ile servis edin. Acı sevenler ek pul biber ekleyebilir. Lavaş yerine yarım ekmek arası da hazırlanabilir. Kalabalık arkadaş akşamlarında tavayı sofraya getirip herkesin kendi dürümünü sarması eğlenceli bir sunum olur.

${NOT_TARIF}`,
    faq: [
      { q: "Tantuni eti haşlanır mı?", a: "Evet. Önce haşlanıp sonra yağda çevrilir; bu etin yumuşak kalmasını sağlar." },
      { q: "Tantunide hangi yağ kullanılır?", a: "Geleneksel olarak pamuk yağı kullanılır; sıvı yağ da olur." },
      { q: "Tantuni tavuk ile yapılır mı?", a: "Evet. Tavuk tantuni de yaygın bir versiyondur." },
    ],
    services: MUTFAK,
    related: ["sac-kavurma-tarifi", "tavuk-wrap-tarifi", "ev-yapimi-lahmacun-tarifi"],
  },
  {
    slug: "firinda-kofte-patates",
    title: "Fırında Köfte Patates Tarifi: Tepside Sulu Köfte",
    metaTitle: "Fırında Köfte Patates Tarifi: Domates Soslu Tepside Köfte",
    description: "Fırında köfte patates nasıl yapılır? Köfte harcı, patatesleri dilimleme, domates ve biberle tepsiye dizme, salçalı sos, folyoyla ve açık pişirme ile servis önerileri.",
    audience: "cift",
    keywords: ["fırında köfte patates", "tepside köfte", "fırın köfte tarifi", "patatesli köfte", "pratik akşam yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tek tepside hazırlanan sulu ve pratik fırında köfte patates.",
    body: `Fırında köfte patates, tek bir tepside hazırlanan, hem pratik hem doyurucu bir akşam yemeğidir. Köfteler, patatesler, domates ve biberler aynı tepsiye dizilip salçalı bir sosla fırında pişirilir. Hafta içi yoğun günlerde mutfakta az zaman geçirip tüm aileyi doyurmak isteyenler için ideal bir tariftir.

## Malzemeler (4-6 kişilik)

- Köfte için: 3 su bardağı kıyma, 1 kuru soğan rendesi (suyu sıkılmış), 2 dilim bayat ekmek içi, 1 diş sarımsak, yarım demet maydanoz, tuz, karabiber, kimyon
- 4 orta boy patates
- 2 domates
- 3-4 sivri biber
- Sos için: 1 yemek kaşığı domates salçası, 1 su bardağı sıcak su, 2 yemek kaşığı zeytinyağı, tuz, kekik

## Köfte harcı

Kıymayı suyu sıkılmış soğan rendesi, ıslatılıp sıkılmış ekmek içi, sarımsak, maydanoz ve baharatlarla iyice yoğurun. Harcı buzdolabında bir süre dinlendirin. Ardından ceviz büyüklüğünden biraz iri, yassı köfteler şekillendirin.

## Patatesleri hazırlama

Patatesleri soyup yarım ay ya da elma dilim şeklinde doğrayın. Patatesleri önceden kısa süre haşlamak ya da tavada hafifçe kızartmak, fırında köftelerle aynı sürede pişmelerini sağlar. Bu adımı atlarsanız patatesleri ince doğrayın.

## Tepsiye dizme

1. Fırın tepsisine patatesleri yayın.
2. Köfteleri patateslerin arasına ya da üzerine yerleştirin.
3. Domates dilimlerini ve biberleri aralara dizin.
4. Salça, sıcak su, zeytinyağı, tuz ve kekiği karıştırıp tepsinin kenarlarından dökün.

Malzemeleri tek kat dizmek eşit pişmelerini sağlar.

## Pişirme

Tepsinin üzerini folyoyla kapatın ve önceden ısıtılmış orta ısıdaki fırında patatesler yumuşayana kadar pişirin. Ardından folyoyu açıp köfteler ve patatesler kızarana kadar pişirmeye devam edin. Sos çok azalırsa biraz sıcak su ekleyebilirsiniz.

## Et güvenliği

Çiğ eti oda sıcaklığında uzun süre bekletmeyin; marine ederken buzdolabında tutun. Çiğ et için kullandığınız kesme tahtası ve bıçakları sebzelerden ayrı tutun ve kullandıktan sonra sıcak sabunlu suyla yıkayın. Eti iyice pişirdiğinizden emin olun; özellikle kıyma ve tavukta iç kısmın pembe kalmaması gerekir.

## Servis

Fırında köfte patatesi tepsiden doğrudan servis edebilirsiniz. Yanında pirinç pilavı, yoğurt ya da cacık ve mevsim salatası çok yakışır. Ertesi gün ısıtıldığında da lezzetli olduğu için iş beslenmesi olarak da değerlendirilebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Fırında köfte neden kurur?", a: "Folyosuz uzun süre pişirilirse kuruyabilir. Önce folyoyla, sonra açık pişirin." },
      { q: "Patatesler neden pişmez?", a: "Kalın doğranmışsa köftelerden geç pişer. İnce doğrayın ya da önceden haşlayın." },
      { q: "Fırında köfte patates önceden hazırlanır mı?", a: "Tepsi hazırlanıp buzdolabında bekletilebilir, servis öncesi fırına verilir." },
    ],
    services: MUTFAK,
    related: ["izgara-kofte-tarifi", "izmir-kofte-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
];
