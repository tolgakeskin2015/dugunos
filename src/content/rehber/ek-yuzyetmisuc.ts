import type { Guide } from "./types";

/** 173. dalga: çorbalar ve deniz ürünleri — brokoli, patates, havuç, mısır, pırasa, tutmaç, lebeniye, işkembe, beyran; hamsi tava, hamsili pilav, balık buğulama, karides güveç, kalamar tava. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZYETMISUC: Guide[] = [
  {
    slug: "brokoli-corbasi-tarifi",
    title: "Brokoli Çorbası Tarifi: Kremalı ve Yeşil",
    metaTitle: "Brokoli Çorbası Tarifi: Kremalı, Pürüzsüz ve Rengi Canlı",
    description: "Kremalı brokoli çorbası nasıl yapılır? Brokoliyi rengini koruyarak pişirme, patatesle kıvam verme, blenderdan geçirme, süt ya da krema ile bitirme ve servis önerileri.",
    audience: "cift",
    keywords: ["brokoli çorbası tarifi", "kremalı brokoli çorbası", "sebze çorbası", "yeşil çorba", "sağlıklı çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Rengi canlı, kıvamı kadife gibi kremalı brokoli çorbası.",
    body: `Brokoli çorbası, sebze sevmeyenlere bile sevdirebilecek kadar yumuşak ve kremamsı bir çorbadır. Patatesle kıvam verilip blenderdan geçirildiğinde kadife gibi bir doku kazanır. Brokolinin canlı yeşil rengini korumak için uzun süre pişirmemek önemlidir. Kış akşamları için hafif ve besleyici bir başlangıçtır.

## Malzemeler (4-6 kişilik)

- 1 büyük brokoli
- 1 orta boy patates
- 1 kuru soğan
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı un
- 4 su bardağı sıcak sebze ya da tavuk suyu
- 1 su bardağı süt ya da yarım kutu krema
- Tuz, karabiber, bir tutam muskat

## Brokoliyi hazırlama

Brokoliyi küçük çiçeklere ayırın ve sapını soyarak doğrayın; sap da çorbada kullanılabilir. Tuzlu suda bir süre bekletip yıkayın. Birkaç küçük çiçeği servis için ayırabilir, kısa süre haşlayıp süsleme olarak kullanabilirsiniz.

## Pişirme

1. Tencerede tereyağını eritip ince doğranmış soğanı kavurun.
2. Unu ekleyip kokusu çıkana kadar kavurun.
3. Küp doğranmış patatesi ve brokoli saplarını ekleyin.
4. Sıcak suyu ilave edip patatesler yarı yumuşayana kadar pişirin.
5. Brokoli çiçeklerini ekleyin ve yumuşayana kadar kısa süre pişirin.

Brokoliyi en son eklemek rengini ve aromasını korur.

## Blenderdan geçirme

Çorbayı ocaktan alıp el blenderıyla pürüzsüz hale getirin. Sıcak çorbayı sürahili blendera koyacaksanız biraz soğumasını bekleyin ve kapağı sıkıca kapatın; sıcak sıvı buhar basıncıyla taşabilir.

## Kremayla bitirme

Çorbayı tekrar kısık ateşe alın, sütü ya da kremayı ekleyip karıştırın. Tuz, karabiber ve muskatla tatlandırın. Süt ekledikten sonra çorbayı fazla kaynatmamak, kesilmesini önler. Kıvamı çok koyuysa biraz sıcak su ekleyin.

## Servis

Çorbayı kâselere alıp ayırdığınız brokoli çiçekleri, biraz rendelenmiş kaşar ya da kızarmış ekmek küpleriyle süsleyin. Bir damla zeytinyağı ya da limon suyu tazeleyici bir dokunuş katar.

## Saklama

Brokoli çorbası buzdolabında kapalı kapta birkaç gün saklanabilir. Isıtırken kaynatmadan, kısık ateşte karıştırarak ısıtın; uzun süre kaynatmak rengini soldurur. Sütsüz hazırlanan hali dondurulmaya daha uygundur.

${NOT_TARIF}`,
    faq: [
      { q: "Brokoli çorbası neden sararır?", a: "Uzun süre pişirildiğinde brokolinin rengi solar. Brokoliyi son aşamada ekleyin." },
      { q: "Brokoli çorbası kremasız olur mu?", a: "Evet. Patates kıvam verdiği için süt ya da yalnızca suyla da yapılabilir." },
      { q: "Brokoli sapı kullanılır mı?", a: "Evet. Soyulup doğranarak çorbada kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["sebze-corbasi-tarifi", "mantar-corbasi-tarifi", "balkabagi-corbasi-tarifi"],
  },
  {
    slug: "patates-corbasi-tarifi",
    title: "Patates Çorbası Tarifi: Kremalı ve Ekonomik",
    metaTitle: "Patates Çorbası Tarifi: Kremalı, Pürüzsüz ve Ekonomik",
    description: "Kremalı patates çorbası nasıl yapılır? Patates ve havuçla kıvam, sütle kremamsı bitiş, blender kullanımı, kaşar ve kıtır ekmekle servis ve pırasalı seçenek.",
    audience: "cift",
    keywords: ["patates çorbası tarifi", "kremalı patates çorbası", "ekonomik çorba", "pürüzsüz çorba", "kış çorbası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Her evde bulunan malzemelerle kadife kıvamlı patates çorbası.",
    body: `Patates çorbası, her evde bulunan birkaç malzemeyle hazırlanan, ekonomik ve doyurucu bir çorbadır. Patatesin doğal nişastası çorbaya kendiliğinden kremamsı bir kıvam verir. Sade hali kadar, pırasa ya da havuç eklenmiş versiyonları da çok lezzetlidir. Kış akşamlarında ve hafif bir akşam yemeği için idealdir.

## Malzemeler (4-6 kişilik)

- 4 orta boy patates
- 1 havuç
- 1 kuru soğan
- 2 yemek kaşığı tereyağı
- 5 su bardağı sıcak su ya da tavuk suyu
- 1 su bardağı süt
- Tuz, karabiber
- Üzeri için rendelenmiş kaşar ve kıtır ekmek

## Sebzeleri hazırlama

Patatesleri ve havucu soyup küp doğrayın. Soğanı ince doğrayın. Patateslerin eşit büyüklükte doğranması aynı sürede pişmelerini sağlar. Havuç çorbaya hafif tatlılık ve sıcak bir renk katar.

## Pişirme

1. Tencerede tereyağını eritip soğanı şeffaflaşana kadar kavurun.
2. Patates ve havucu ekleyip birkaç dakika çevirin.
3. Sıcak suyu ekleyin ve kaynamaya başlayınca ateşi kısın.
4. Sebzeler tamamen yumuşayana kadar pişirin.

## Kıvam ve blender

Pişen çorbayı el blenderıyla pürüzsüz hale getirin. Sütü ekleyip karıştırın ve kısa süre daha ısıtın. Patates çorbası beklerken koyulaşır; ısıtırken biraz su ya da süt eklemek gerekebilir. Patatesleri blenderda çok uzun süre çekmek bazen yapışkan bir doku verebilir; pürüzsüz olunca durun.

## Pırasalı seçenek

Bir pırasayı ince doğrayıp soğanla birlikte kavurursanız, Fransız mutfağındaki pırasalı patates çorbasına benzer, daha aromatik bir çorba elde edersiniz. Bu versiyon soğuk olarak da servis edilebilir.

## Servis

Çorbayı kâselere alıp üzerine rendelenmiş kaşar, kıtır ekmek küpleri ve biraz karabiber serpin. İnce kıyılmış maydanoz ya da frenk soğanı renk katar. Kıtır ekmek için bayat ekmek küplerini zeytinyağıyla fırında kızartabilirsiniz.

## Saklama ve ısıtma

Patates çorbasını kapalı bir kapta buzdolabında birkaç gün saklayabilirsiniz. Isıtırken kısık ateşte ve sık sık karıştırarak ısıtın; dibi kolay tutar. Soğuduğunda koyulaştığı için bir miktar su ya da süt ekleyerek kıvamını açın. Porsiyonlara ayırıp dondurmak, yoğun haftalarda hızlı bir akşam yemeği başlangıcı sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Patates çorbası neden yapışkan olur?", a: "Blenderda çok uzun süre çekmek patates nişastasını açar ve yapışkan doku verir." },
      { q: "Patates çorbasına un konur mu?", a: "Gerek yoktur; patates kendiliğinden kıvam verir." },
      { q: "Patates çorbası dondurulur mu?", a: "Dondurulabilir, ancak çözüldükten sonra dokusu biraz değişebilir; blenderdan geçirmek düzeltir." },
    ],
    services: MUTFAK,
    related: ["brokoli-corbasi-tarifi", "mercimek-corbasi-tarifi", "pirasa-corbasi-tarifi"],
  },
  {
    slug: "havuc-corbasi-tarifi",
    title: "Havuç Çorbası Tarifi: Zencefilli ve Portakallı",
    metaTitle: "Havuç Çorbası Tarifi: Zencefilli, Kremalı ve Renkli",
    description: "Havuç çorbası nasıl yapılır? Havucu tatlılığını çıkararak kavurma, zencefil ve portakalla aroma, patatesle kıvam, yoğurt ya da krema ile servis ve saklama.",
    audience: "cift",
    keywords: ["havuç çorbası tarifi", "zencefilli havuç çorbası", "kremalı havuç çorbası", "turuncu çorba", "kış çorbaları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarına renk katan zencefilli havuç çorbası.",
    body: `Havuç çorbası, parlak turuncu rengi ve hafif tatlı lezzetiyle kış sofralarına neşe katan bir çorbadır. Zencefil ve portakal eklendiğinde ferah ve aromatik bir tat kazanır. Ekonomik, kolay ve çocukların da sevdiği bir çorbadır. Misafir sofralarında da şık bir başlangıç olarak sunulabilir.

## Malzemeler (4-6 kişilik)

- 6 orta boy havuç
- 1 orta boy patates
- 1 kuru soğan
- 1 diş sarımsak
- Küçük bir parça taze zencefil (isteğe bağlı)
- 2 yemek kaşığı zeytinyağı ya da tereyağı
- 5 su bardağı sıcak sebze suyu
- Yarım portakalın suyu (isteğe bağlı)
- Tuz, karabiber, bir tutam kimyon
- Servis için yoğurt ya da krema

## Havucu kavurma

Havuçları soyup halka halinde doğrayın. Tencerede yağı ısıtıp soğanı kavurun, ardından havuçları ekleyip birkaç dakika çevirin. Havucu yağda kısa süre kavurmak doğal şekerlerinin açığa çıkmasını ve çorbanın daha derin bir tat almasını sağlar. Sarımsak ve rendelenmiş zencefili ekleyip kokusu çıkana kadar karıştırın.

## Pişirme

Küp doğranmış patatesi ekleyin, sıcak sebze suyunu ilave edin ve kaynatın. Ateşi kısıp havuçlar ve patatesler tamamen yumuşayana kadar pişirin. Patates, çorbanın kıvamını artırır ve daha kremamsı yapar.

## Pürüzsüzleştirme

1. Çorbayı ocaktan alın.
2. El blenderıyla pürüzsüz hale getirin.
3. Portakal suyunu, tuzu, karabiberi ve kimyonu ekleyin.
4. Kıvamı koyuysa biraz sıcak su ekleyerek açın.
5. Kısa süre daha ısıtıp ocaktan alın.

## Aroma seçenekleri

Zencefil sevmiyorsanız kullanmayabilirsiniz; kimyon ve biraz pul biber de güzel bir aroma verir. Portakal suyu çorbaya ferahlık katar. Hindistan cevizi sütüyle hazırlanan versiyonu ise daha egzotik bir lezzet sunar. Balkabağıyla karıştırarak da yapılabilir.

## Servis ve saklama

Çorbayı kâselere alıp ortasına bir kaşık yoğurt ya da krema ekleyin ve kürdanla desen verin. Üzerine kavrulmuş kabak çekirdeği ya da taze kişniş serpebilirsiniz. Buzdolabında kapalı kapta birkaç gün saklanabilir ve dondurulabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Havuç çorbası tatlı mı olur?", a: "Havucun doğal tatlılığı vardır; zencefil ve baharatlar bunu dengeler." },
      { q: "Havuç çorbasına patates konur mu?", a: "Evet. Patates kıvam verir ve kremamsı bir doku sağlar." },
      { q: "Havuç çorbası dondurulur mu?", a: "Evet. Kapalı kaplarda dondurulabilir." },
    ],
    services: MUTFAK,
    related: ["balkabagi-corbasi-tarifi", "sebze-corbasi-tarifi", "patates-corbasi-tarifi"],
  },
  {
    slug: "misir-corbasi-tarifi",
    title: "Mısır Çorbası Tarifi: Kremalı ve Taneli",
    metaTitle: "Mısır Çorbası Tarifi: Kremalı, Taneli ve Tatlımsı",
    description: "Kremalı mısır çorbası nasıl yapılır? Konserve, dondurulmuş ve taze mısır kullanımı, tereyağı ve unla kıvam, sütle kremamsı bitiş, taneli ya da pürüzsüz seçenek ve servis.",
    audience: "cift",
    keywords: ["mısır çorbası tarifi", "kremalı mısır çorbası", "sütlü mısır çorbası", "kolay çorba", "çocuklar için çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tatlımsı tadıyla çocukların da sevdiği kremalı mısır çorbası.",
    body: `Mısır çorbası, hafif tatlı tadı ve kremamsı dokusuyla hem yetişkinlerin hem çocukların sevdiği bir çorbadır. Konserve ya da dondurulmuş mısırla yıl boyunca kolayca hazırlanabilir. Taneli bırakılabileceği gibi blenderdan geçirilerek pürüzsüz de yapılabilir. Hızlı bir akşam yemeği başlangıcı için idealdir.

## Malzemeler (4 kişilik)

- 2 su bardağı mısır (konserve, dondurulmuş ya da taze)
- 1 küçük kuru soğan
- 2 yemek kaşığı tereyağı
- 2 yemek kaşığı un
- 3 su bardağı sıcak su ya da tavuk suyu
- 2 su bardağı süt
- Tuz, karabiber
- İsteğe göre rendelenmiş kaşar

## Mısırı hazırlama

Konserve mısır kullanıyorsanız suyunu süzün ve durulayın. Dondurulmuş mısırı çözdürmeden kullanabilirsiniz. Taze mısır mevsimindeyseniz koçanları haşlayıp tanelerini bıçakla ayırın; taze mısır çorbaya en tatlı ve aromatik lezzeti verir.

## Pişirme

1. Tencerede tereyağını eritip ince doğranmış soğanı kavurun.
2. Unu ekleyip kısık ateşte kokusu çıkana kadar kavurun.
3. Sıcak suyu azar azar ekleyerek topaksız şekilde karıştırın.
4. Mısırları ekleyip birkaç dakika pişirin.
5. Sütü ilave edin ve karıştırarak kısık ateşte koyulaşana kadar pişirin.

## Taneli ya da pürüzsüz

Mısırın yarısını blenderdan geçirip çorbaya geri eklemek, hem kremamsı bir kıvam hem de tanelerin dokusunu sağlar. Tamamen pürüzsüz bir çorba isterseniz tüm çorbayı blenderdan geçirip süzgeçten süzebilirsiniz. Taneli çorba ise daha rustik bir görünüm verir.

## Kesilmeyi önleme

Süt ekledikten sonra çorbayı yüksek ateşte kaynatmamak kesilmesini önler. Ateşi kısık tutup sürekli karıştırmak, dibinin tutmasını da engeller.

## Servis

Çorbayı kâselere alıp üzerine rendelenmiş kaşar, karabiber ve biraz kırmızı toz biber serpin. Kızarmış ekmek küpleri ya da biraz tavuk didiği eklemek çorbayı daha doyurucu yapar. Çocuklar için kaşarlı servis özellikle sevilir.

## Saklama ve ısıtma

Mısır çorbası buzdolabında kapalı kapta birkaç gün saklanabilir. Soğuduğunda koyulaşır; ısıtırken biraz süt ya da su ekleyip kısık ateşte karıştırarak ısıtın. Süt içerdiği için ısıtırken kaynatmamaya dikkat edin. Çocuklar için küçük kaplara ayırıp saklamak pratik bir çözümdür.

${NOT_TARIF}`,
    faq: [
      { q: "Mısır çorbası konserve mısırla yapılır mı?", a: "Evet. Suyunu süzüp durulayarak kullanabilirsiniz." },
      { q: "Mısır çorbası neden kesilir?", a: "Süt eklendikten sonra yüksek ateşte kaynatılırsa kesilebilir." },
      { q: "Mısır çorbası pürüzsüz mü olmalı?", a: "Damak zevkine bağlıdır; taneli ya da pürüzsüz yapılabilir." },
    ],
    services: MUTFAK,
    related: ["patates-corbasi-tarifi", "tavuk-corbasi-tarifi", "sehriye-corbasi-tarifi"],
  },
  {
    slug: "pirasa-corbasi-tarifi",
    title: "Pırasa Çorbası Tarifi: Patatesli ve Hafif",
    metaTitle: "Pırasa Çorbası Tarifi: Patatesli, Kremalı ve Hafif",
    description: "Patatesli pırasa çorbası nasıl yapılır? Pırasayı kumdan arındırma, yavaşça kavurma, patatesle kıvam, sütle kremamsı bitiş, sıcak ya da soğuk servis önerileri.",
    audience: "cift",
    keywords: ["pırasa çorbası tarifi", "patatesli pırasa çorbası", "kremalı pırasa çorbası", "kış çorbası", "hafif çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kışın en zarif çorbalarından: patatesli pırasa çorbası.",
    body: `Pırasa çorbası, pırasanın hafif tatlı ve yumuşak aromasını patatesin kremamsı kıvamıyla buluşturan zarif bir kış çorbasıdır. Pırasa yemeğini sevmeyenler bile bu çorbayı çok beğenebilir. Sıcak olarak servis edilebileceği gibi, Fransız mutfağındaki gibi soğuk da sunulabilir.

## Malzemeler (4-6 kişilik)

- 3 pırasa
- 2 orta boy patates
- 1 kuru soğan (isteğe bağlı)
- 2 yemek kaşığı tereyağı
- 5 su bardağı sıcak sebze ya da tavuk suyu
- 1 su bardağı süt
- Tuz, karabiber

## Pırasayı temizleme

Pırasaların kök kısmını ve sert yeşil yapraklarını kesin; çorba için beyaz ve açık yeşil kısımları kullanın. Pırasayı boyuna ikiye kesip yaprakların arasını açarak akan su altında iyice yıkayın. Pırasanın katları arasında toprak ve kum kalabilir; doğradıktan sonra bir kez daha suda bekletip süzmek iyi olur.

## Yavaşça kavurma

Tencerede tereyağını eritip ince doğranmış pırasaları ekleyin. Kısık ateşte, renk almadan yumuşayana kadar ara ara karıştırarak kavurun. Pırasayı yüksek ateşte kızartmak acımsı bir tat verebilir; yavaş kavurmak tatlılığını ortaya çıkarır.

## Pişirme

1. Küp doğranmış patatesleri pırasalara ekleyin.
2. Sıcak suyu ilave edip kaynatın.
3. Ateşi kısıp patatesler tamamen yumuşayana kadar pişirin.
4. El blenderıyla pürüzsüz hale getirin.
5. Sütü ekleyip tuz ve karabiberle tatlandırın ve kısa süre daha ısıtın.

## Soğuk servis

Bu çorbayı soğuk servis etmek isterseniz, pişirdikten sonra soğutup buzdolabında birkaç saat bekletin. Soğuk servis edilecekse kıvamını biraz daha akışkan bırakmak iyi olur; çünkü soğudukça koyulaşır. Yaz akşamlarında ferahlatıcı bir başlangıçtır.

## Servis

Çorbayı kâselere alıp üzerine ince doğranmış frenk soğanı, biraz krema ya da zeytinyağı gezdirin. Yanında kızarmış ekmekle servis edin. Pırasanın yeşil yaprakları atılmamalı; sebze suyu yapımında değerlendirilebilir.

## Saklama

Pırasa çorbası buzdolabında kapalı kapta birkaç gün saklanabilir. Sütlü hali dondurulduğunda dokusu biraz değişebilir; dondurmak istiyorsanız sütü eklemeden dondurup ısıtırken ekleyin. Isıttıktan sonra blenderdan kısa süre geçirmek pürüzsüz dokuyu geri kazandırır.

${NOT_TARIF}`,
    faq: [
      { q: "Pırasanın yeşil kısmı kullanılır mı?", a: "Sert yeşil kısımlar çorbaya acımsı tat verebilir; sebze suyunda kullanılabilir." },
      { q: "Pırasa çorbası soğuk içilir mi?", a: "Evet. Soğuk servis edilebilen klasik çorbalardandır." },
      { q: "Pırasa nasıl temizlenir?", a: "Boyuna kesip katlarını açarak bol suda yıkamak kumdan arındırır." },
    ],
    services: MUTFAK,
    related: ["pirasa-yemegi-tarifi", "patates-corbasi-tarifi", "sebze-corbasi-tarifi"],
  },
  {
    slug: "tutmac-corbasi-tarifi",
    title: "Tutmaç Çorbası Tarifi: Ev Eriştesi ve Yoğurtlu",
    metaTitle: "Tutmaç Çorbası Tarifi: Yeşil Mercimekli, Erişteli, Yoğurtlu",
    description: "Tutmaç çorbası nasıl yapılır? Ev yapımı kare erişte, yeşil mercimek ve nohut, yoğurtlu terbiye, tereyağlı naneli sos ve kesilmeden pişirme ipuçları.",
    audience: "cift",
    keywords: ["tutmaç çorbası tarifi", "erişteli yoğurtlu çorba", "yeşil mercimekli çorba", "anadolu çorbaları", "kış çorbası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Anadolu mutfağının doyurucu kış çorbası: erişteli yoğurtlu tutmaç.",
    body: `Tutmaç çorbası, İç Anadolu mutfağının en köklü çorbalarındandır. Ev yapımı kare eriştenin, yeşil mercimek ve nohutla birlikte pişirilip yoğurtla terbiye edilmesiyle hazırlanır. Üzerine gezdirilen naneli tereyağı, bu çorbaya karakterini verir. Doyurucu yapısıyla tek başına bir öğün olabilir.

## Malzemeler (6 kişilik)

- 1 su bardağı kare kesilmiş ev eriştesi
- Yarım su bardağı yeşil mercimek
- Yarım su bardağı haşlanmış nohut
- 1 kuru soğan
- 1 yemek kaşığı domates salçası (isteğe bağlı)
- 6-7 su bardağı sıcak su ya da et suyu
- Terbiye için: 1,5 su bardağı yoğurt, 1 yumurta sarısı, 1 yemek kaşığı un
- Sos için: 2 yemek kaşığı tereyağı, 1 tatlı kaşığı kuru nane, pul biber
- Tuz

## Mercimek ve nohut

Yeşil mercimeği ayıklayıp yıkayın ve tencerede suyla yarı yumuşayana kadar haşlayın. Nohudu bir gece önceden ıslatıp ayrıca haşlayabilir ya da haşlanmış nohut kullanabilirsiniz. Mercimeğin fazla pişip dağılmamasına dikkat edin.

## Çorbayı pişirme

1. Ayrı bir tencerede biraz yağda soğanı kavurun, isterseniz salçayı ekleyin.
2. Haşlanmış mercimeği ve sıcak suyu ekleyip kaynatın.
3. Nohutları ve erişteleri ilave edin.
4. Erişteler yumuşayana kadar kısık ateşte pişirin.
5. Tuzla tatlandırın.

Ev eriştesi kullanmıyorsanız hazır kare erişte de olur; pişme süresi farklı olabilir.

## Yoğurtlu terbiye

Yoğurt, yumurta sarısı ve unu bir kapta pürüzsüz olana kadar çırpın. Çorbanın sıcak suyundan birkaç kepçe alıp terbiyeye azar azar, sürekli çırparak ekleyin ve ılıtın. Ardından terbiyeyi çorbaya karıştırarak dökün. Çorbayı kısık ateşte, sürekli karıştırarak bir taşım kaynatın. Yüksek ateş yoğurdun kesilmesine neden olur.

## Naneli tereyağı

Küçük bir tavada tereyağını eritin, kuru naneyi ve pul biberi ekleyip birkaç saniye kızdırın. Naneyi yakmamaya dikkat edin; yanan nane acı tat bırakır.

## Servis

Çorbayı kâselere alıp üzerine naneli tereyağını gezdirin. Sıcak olarak servis edin. Tutmaç, kış akşamlarında ve kalabalık aile sofralarında doyurucu bir öğün olarak çok sevilir. Ev eriştesi yapımı için ev yapımı erişte tarifimize göz atabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Tutmaç çorbası neden kesilir?", a: "Yoğurt doğrudan kaynar çorbaya eklenirse ya da yüksek ateşte kaynarsa kesilebilir." },
      { q: "Tutmaç için hangi erişte kullanılır?", a: "Geleneksel olarak kare kesilmiş ev eriştesi kullanılır." },
      { q: "Tutmaç çorbasına et konur mu?", a: "Bazı yörelerde kavrulmuş kıyma ya da et eklenir." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-eriste-tarifi", "yayla-corbasi-tarifi", "mercimek-corbasi-tarifi"],
  },
  {
    slug: "lebeniye-corbasi-tarifi",
    title: "Lebeniye Çorbası Tarifi: Köfteli Yoğurtlu Çorba",
    metaTitle: "Lebeniye Çorbası Tarifi: Minik Köfteli ve Nohutlu Yoğurt Çorbası",
    description: "Lebeniye çorbası nasıl yapılır? Minik köfteler, nohut ve pirinçle hazırlanan yoğurtlu çorba, terbiyeyi kesilmeden ekleme, naneli tereyağı ve Güneydoğu usulü servis.",
    audience: "cift",
    keywords: ["lebeniye çorbası", "köfteli yoğurt çorbası", "güneydoğu çorbaları", "yoğurtlu çorba tarifi", "nohutlu çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Minik köfteleri ve nohuduyla doyurucu yoğurtlu lebeniye çorbası.",
    body: `Lebeniye, Güneydoğu Anadolu mutfağında sevilen, yoğurt bazlı bir çorbadır. Minik köfteler, nohut ve pirinçle zenginleştirilir ve üzerine naneli tereyağı gezdirilerek servis edilir. Yayla çorbasına benzese de köfte ve nohut sayesinde çok daha doyurucudur. Kış akşamlarında tek başına bir öğün olabilir.

## Malzemeler (6 kişilik)

- Köfte için: 1 su bardağı kıyma, 1 küçük soğan rendesi, tuz, karabiber
- Yarım su bardağı haşlanmış nohut
- 3 yemek kaşığı pirinç
- 5 su bardağı sıcak su ya da et suyu
- Terbiye için: 2 su bardağı yoğurt, 1 yumurta, 1 yemek kaşığı un
- Sos için: 2 yemek kaşığı tereyağı, 1 tatlı kaşığı kuru nane
- Tuz

## Minik köfteler

Kıymayı suyu sıkılmış soğan rendesi, tuz ve karabiberle iyice yoğurun. Harçtan nohut büyüklüğünde minik köfteler yuvarlayın. Köfteleri hafifçe una bulamak pişerken dağılmalarını önler. Bu minik köfteler çorbanın en sevilen kısmıdır.

## Çorba tabanı

1. Tencerede sıcak suyu ya da et suyunu kaynatın.
2. Yıkanmış pirinci ekleyin.
3. Su tekrar kaynayınca köfteleri tek tek bırakın.
4. Köfteler yüzeye çıkıp pirinç yumuşayana kadar pişirin.
5. Haşlanmış nohutları ekleyip birkaç dakika daha pişirin.

## Yoğurtlu terbiye

Yoğurt, yumurta ve unu pürüzsüz olana kadar çırpın. Çorbadan birkaç kepçe sıcak su alıp terbiyeye azar azar ekleyerek ılıtın. Ardından terbiyeyi tencereye dökün ve kısık ateşte sürekli karıştırarak bir taşım kaynatın. Yoğurtlu çorbalarda tek yöne karıştırmak ve ateşi kısık tutmak kesilmeyi önler.

## Naneli tereyağı

Tereyağını küçük bir tavada eritip kuru naneyi ekleyin ve hemen ocaktan alın. Bu sos çorbaya hem aroma hem görsel zenginlik katar.

## Servis

Çorbayı kâselere alıp üzerine naneli tereyağını gezdirin. Sıcak olarak, yanında taze ekmekle servis edin. Lebeniye, kış davetlerinde ve aile sofralarında misafirlere farklı bir yöresel lezzet sunmak için güzel bir seçenektir.

${NOT_TARIF}`,
    faq: [
      { q: "Lebeniye ile yayla çorbası farkı nedir?", a: "Lebeniyede minik köfte ve nohut bulunur; yayla çorbası daha sadedir." },
      { q: "Lebeniye neden kesilir?", a: "Terbiye ılıtılmadan eklenirse ya da çorba yüksek ateşte kaynarsa kesilebilir." },
      { q: "Köfteler önceden hazırlanır mı?", a: "Evet. Köfteler buzdolabında bekletilebilir ya da dondurulabilir." },
    ],
    services: MUTFAK,
    related: ["yayla-corbasi-tarifi", "terbiyeli-sulu-kofte-tarifi", "tutmac-corbasi-tarifi"],
  },
  {
    slug: "iskembe-corbasi-tarifi",
    title: "İşkembe Çorbası Tarifi: Evde Temizleme ve Terbiye",
    metaTitle: "İşkembe Çorbası Tarifi: Evde Kokusuz İşkembe ve Sarımsaklı Sos",
    description: "Evde işkembe çorbası nasıl yapılır? İşkembeyi temizleme ve kokusunu giderme, düdüklü tencerede haşlama, terbiye, sarımsaklı sirke sosu ve servis önerileri.",
    audience: "cift",
    keywords: ["işkembe çorbası tarifi", "evde işkembe çorbası", "terbiyeli işkembe", "işkembe temizleme", "sarımsaklı işkembe"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Gece yarılarının ve kış sabahlarının klasiği: terbiyeli işkembe çorbası.",
    body: `İşkembe çorbası, Türk mutfağının en karakteristik çorbalarından biridir. Kış sabahlarında, düğün sonrası gece yarılarında ya da soğuk günlerde içini ısıtmak isteyenlerin tercihidir. Evde hazırlamak biraz sabır ister; asıl iş, işkembenin iyice temizlenip kokusunun giderilmesi ve yumuşayana kadar haşlanmasıdır. Kasaplardan temizlenmiş işkembe almak işinizi kolaylaştırır.

## Malzemeler (6 kişilik)

- Yarım işkembe (temizlenmiş)
- 1 limon
- 3 yemek kaşığı un
- 2 yemek kaşığı tereyağı
- 1 yumurta sarısı
- Yarım limonun suyu (terbiye için)
- Tuz
- Sos için: 4-5 diş sarımsak, yarım su bardağı sirke
- Üzeri için: pul biberli tereyağı

## İşkembeyi temizleme

Temizlenmiş işkembeyi bile kullanmadan önce bol suyla birkaç kez yıkayın. Kokusunu gidermek için işkembeyi limonlu ve tuzlu suda bir süre bekletin, ardından tekrar durulayın. Bazı ustalar ilk haşlama suyunu döküp temiz suyla yeniden haşlamayı önerir; bu yöntem kokunun büyük kısmını alır.

## Haşlama

1. İşkembeyi tencereye alıp üzerini geçecek kadar su ekleyin.
2. Kaynamaya başlayınca köpüğünü alın ve ilk suyu dökün.
3. Temiz su ekleyip işkembeyi yumuşayana kadar uzun süre haşlayın.
4. Düdüklü tencere kullanırsanız pişme süresi önemli ölçüde kısalır.
5. Yumuşayan işkembeyi sudan alıp küçük şeritler halinde doğrayın. Haşlama suyunu süzüp ayırın.

Düdüklü tencere kullanırken kullanım kılavuzundaki güvenlik talimatlarına uyun.

## Çorbayı hazırlama

Tencerede tereyağını eritip unu ekleyin ve kokusu çıkana kadar kavurun. İşkembe haşlama suyunu azar azar ekleyerek topaksız şekilde karıştırın. Doğranmış işkembeleri ekleyin ve kısık ateşte bir süre pişirin. Tuzla tatlandırın.

## Terbiye

Yumurta sarısını limon suyuyla çırpın. Çorbadan birkaç kepçe sıcak suyu terbiyeye azar azar ekleyerek ılıtın. Ardından terbiyeyi çorbaya karıştırarak ekleyin ve çorbayı kaynatmadan ocaktan alın.

## Sarımsaklı sos ve servis

Sarımsakları ezip sirkeyle karıştırın ve ayrı bir kapta servis edin; herkes çorbasına damak zevkine göre eklesin. Çorbayı kâselere alıp üzerine pul biberli tereyağı gezdirin. Yanında limon ve taze ekmekle sıcak olarak servis edin.

${NOT_TARIF}`,
    faq: [
      { q: "İşkembe kokusu nasıl gider?", a: "Limonlu tuzlu suda bekletmek ve ilk haşlama suyunu dökmek kokuyu büyük ölçüde azaltır." },
      { q: "İşkembe ne kadar haşlanır?", a: "Normal tencerede uzun süre, düdüklü tencerede daha kısa sürede yumuşar." },
      { q: "İşkembe çorbasına ne eklenir?", a: "Sarımsaklı sirke, limon ve pul biberli tereyağı geleneksel eklemelerdir." },
    ],
    services: MUTFAK,
    related: ["duduklu-tencere-secimi", "dugun-corbasi-tarifi", "kis-dugunu-ikramlari"],
  },
  {
    slug: "beyran-corbasi-tarifi",
    title: "Beyran Tarifi: Gaziantep Usulü Etli Pirinç Çorbası",
    metaTitle: "Beyran Tarifi: Evde Gaziantep Usulü Beyran Çorbası",
    description: "Gaziantep usulü beyran nasıl yapılır? Kuzu etini kemikli haşlama, didikleme, pirinç, sarımsak ve bol biberle hazırlanan sıcak çorba, kâsede servis ve kahvaltı geleneği.",
    audience: "cift",
    keywords: ["beyran tarifi", "beyran çorbası", "gaziantep yemekleri", "etli pirinç çorbası", "kahvaltılık çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Gaziantep'in sabah çorbası: sarımsaklı, biberli, etli beyran.",
    body: `Beyran, Gaziantep'in özellikle sabahları içilen, kuzu eti, pirinç, sarımsak ve bol pul biberle hazırlanan geleneksel bir çorbasıdır. Yörede kahvaltıda içilen beyran, kemikli etin uzun süre kaynatılmasıyla elde edilen yoğun et suyu sayesinde doyurucu ve güçlü bir lezzete sahiptir. Evde de birkaç saatlik sabırla hazırlanabilir.

## Malzemeler (4 kişilik)

- Kemikli kuzu eti (kol ya da incik)
- 1 kuru soğan
- Yarım su bardağı pirinç
- 4-5 diş sarımsak
- 2 yemek kaşığı tereyağı ya da kuyruk yağı
- 1 yemek kaşığı pul biber
- Tuz, karabiber
- Servis için limon

## Eti haşlama

Kemikli kuzu etini tencereye alıp üzerini geçecek kadar su ekleyin. Soğanı ikiye bölüp ekleyin ve kaynatın. Kaynamaya başlayınca köpüğünü alın ve ateşi kısıp et kemiğinden kolayca ayrılana kadar uzun süre pişirin. Düdüklü tencere süreyi kısaltır. Pişen eti sudan alıp kemiklerinden ayırın ve didikleyin; et suyunu süzün.

## Pirinci pişirme

Pirinci yıkayıp ayrı bir tencerede az suyla yarı pişene kadar haşlayın. Geleneksel yöntemde pirinç, servis kâsesinin dibine konur ve üzerine kaynar et suyu dökülerek pişmesi tamamlanır. Evde pirinci et suyunda birkaç dakika pişirmek daha pratiktir.

## Sarımsaklı biber

1. Tereyağını küçük bir tavada eritin.
2. Ezilmiş sarımsağı ekleyip kokusu çıkana kadar çevirin.
3. Pul biberi ekleyin ve birkaç saniye kızdırın.
4. Ocaktan alın.

Sarımsak ve biberin yanmamasına dikkat edin; yanmış sarımsak acı tat verir.

## Birleştirme

Kâselerin dibine pirinç ve didiklenmiş eti yerleştirin. Kaynayan et suyunu üzerine dökün ve tuz ile karabiberle tatlandırın. Son olarak sarımsaklı biberli tereyağını gezdirin. Yörede beyran, bakır kâselerde ateşte kaynatılarak servis edilir.

## Servis

Beyranı limon ve taze ekmek ya da lavaşla, çok sıcak olarak servis edin. Acı seviyesi pul biber miktarıyla ayarlanabilir. Gaziantep mutfağını tanıtmak için hafta sonu kahvaltılarında ya da kış akşamlarında farklı bir lezzet olarak sunabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Beyran kahvaltıda mı içilir?", a: "Gaziantep'te geleneksel olarak sabahları içilir; ancak her öğünde tüketilebilir." },
      { q: "Beyran hangi etle yapılır?", a: "Kemikli kuzu eti geleneksel olarak tercih edilir." },
      { q: "Beyran acı mı?", a: "Bol pul biberle hazırlanır; acılığı damak zevkine göre ayarlanabilir." },
    ],
    services: MUTFAK,
    related: ["gaziantep-ve-halfeti-balayi", "katmer-tarifi", "tavuk-corbasi-tarifi"],
  },
  {
    slug: "hamsi-tava-tarifi",
    title: "Hamsi Tava Tarifi: Mısır Unlu Çıtır Hamsi",
    metaTitle: "Hamsi Tava Tarifi: Hamsi Nasıl Temizlenir ve Kızartılır?",
    description: "Hamsi tava nasıl yapılır? Hamsi temizleme ve kılçık ayıklama, mısır ununa bulama, tavaya yelpaze dizme, çıtır kızartma, mısır ekmeği ve roka ile servis.",
    audience: "cift",
    keywords: ["hamsi tava tarifi", "hamsi nasıl temizlenir", "mısır unlu hamsi", "karadeniz yemekleri", "hamsi kızartma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış aylarının Karadeniz klasiği: mısır unlu çıtır hamsi tava.",
    body: `Hamsi tava, Karadeniz mutfağının ve kış aylarının en sevilen lezzetlerindendir. Mısır ununa bulanıp tavada yelpaze şeklinde dizilerek kızartılan hamsiler, dışı çıtır içi yumuşak bir doku kazanır. Hamsinin bol ve taze olduğu aylarda evde hazırlamak hem kolay hem ekonomiktir.

## Malzemeler (4 kişilik)

- Kişi başı bir avuç taze hamsi
- 1 su bardağı mısır unu
- 1 tatlı kaşığı tuz
- Kızartmak için sıvı yağ
- Servis için: limon, roka, kırmızı soğan, mısır ekmeği

## Hamsiyi temizleme

1. Hamsinin başını parmaklarınızla aşağı doğru kopararak çekin; iç organlar da başla birlikte çıkar.
2. Karın kısmından parmağınızla açın.
3. Orta kılçığı kuyruk kısmından tutup çekerek çıkarın.
4. Kuyruğu bırakarak hamsiyi kelebek şeklinde açın.
5. Soğuk suda durulayıp süzün.

Kılçığı çıkarmak isteğe bağlıdır; kılçıklı hamsi daha geleneksel kabul edilir.

## Una bulama

Mısır ununu tuzla karıştırın. Süzülmüş hamsileri unun içinde çevirerek her yüzünü kaplayın. Fazla unu silkeleyin. Hamsilerin hafif nemli olması unun daha iyi tutunmasını sağlar, ancak çok ıslak olmamalıdır.

## Tavaya dizme

Geniş bir tavaya yağı koyun ve kızdırın. Hamsileri kuyrukları ortada birleşecek şekilde yelpaze gibi tavaya dizin. Bu dizim hem şık görünür hem de hamsileri tek seferde çevirmeyi kolaylaştırır.

## Kızartma

Orta-yüksek ateşte hamsilerin alt yüzü kızarana kadar pişirin. Tavanın üzerine düz bir kapak ya da tabak kapatıp tavayı ters çevirin, ardından hamsileri tekrar tavaya kaydırarak diğer yüzünü de kızartın. Kızgın yağla çalışırken dikkatli olun. Kızaran hamsileri kâğıt havlu üzerine alın.

## Servis

Hamsi tavayı sıcak olarak limon, roka, ince doğranmış kırmızı soğan ve mısır ekmeğiyle servis edin. Yanında hamsili pilav ya da kara lahana çorbası ile tam bir Karadeniz sofrası kurabilirsiniz. Hamsi bayatladıkça kokusu artar; aynı gün tüketmek en iyisidir.

${NOT_TARIF}`,
    faq: [
      { q: "Hamsi nasıl temizlenir?", a: "Başı aşağı doğru çekilerek iç organlarla birlikte çıkarılır, ardından orta kılçık çekilir." },
      { q: "Hamsi neden mısır ununa bulanır?", a: "Mısır unu hamsiye çıtır bir kabuk ve geleneksel lezzet verir." },
      { q: "Hamsi ne zaman yenir?", a: "Hamsinin bol ve taze olduğu kış ayları en uygun dönemdir." },
    ],
    services: MUTFAK,
    related: ["hamsili-pilav-tarifi", "misir-ekmegi-tarifi", "kara-lahana-corbasi-tarifi"],
  },
  {
    slug: "hamsili-pilav-tarifi",
    title: "Hamsili Pilav Tarifi: Fırında Karadeniz Usulü",
    metaTitle: "Hamsili Pilav Tarifi: Fırında Karadeniz Usulü Hamsili Pilav",
    description: "Karadeniz usulü hamsili pilav nasıl yapılır? Hamsiyi temizleme, kuş üzümü ve dolmalık fıstıklı iç pilav, kalıba dizme, fırında pişirme ve ters çevirerek servis.",
    audience: "cift",
    keywords: ["hamsili pilav tarifi", "fırında hamsili pilav", "karadeniz yemekleri", "hamsi tarifleri", "kış yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Karadeniz sofralarının gösterişli yemeği: fırında hamsili pilav.",
    body: `Hamsili pilav, Karadeniz mutfağının en gösterişli yemeklerinden biridir. Kelebek şeklinde açılmış hamsilerin kalıba dizilip içine baharatlı iç pilav doldurulmasıyla hazırlanır. Fırından çıkıp ters çevrildiğinde ortaya çıkan gümüş renkli hamsi kubbesi, sofrada etkileyici bir görüntü oluşturur.

## Malzemeler (6 kişilik)

- Hamsi (kalıbın içini kaplayacak kadar, temizlenmiş ve kelebek açılmış)
- 2 su bardağı pirinç
- 2 yemek kaşığı dolmalık fıstık
- 2 yemek kaşığı kuş üzümü
- 1 kuru soğan
- 3 yemek kaşığı tereyağı
- 3 su bardağı sıcak su
- 1 tatlı kaşığı yenibahar
- 1 tatlı kaşığı tarçın
- Yarım demet dereotu ve maydanoz
- Tuz, karabiber

## Hamsiyi hazırlama

Hamsilerin başlarını ve kılçıklarını çıkarıp kelebek şeklinde açın. Soğuk suda durulayıp süzün ve hafifçe tuzlayın. Hamsilerin bütün ve düzgün açılmış olması kalıbı kaplamayı kolaylaştırır.

## İç pilav

1. Pirinci ılık tuzlu suda bekletip yıkayın.
2. Tereyağında dolmalık fıstıkları kavurun, ardından ince doğranmış soğanı ekleyin.
3. Pirinci ekleyip birkaç dakika kavurun.
4. Kuş üzümü, baharatlar ve tuzu ekleyin.
5. Sıcak suyu ilave edip pirinç suyunu çekene kadar kısık ateşte pişirin; pirinç tam yumuşamamalı.
6. Ocaktan alıp dereotu ve maydanozu karıştırın.

Pilavı tam pişirmemek, fırında hamsiyle birlikte pişmesini tamamlamasını sağlar.

## Kalıba dizme

Yuvarlak bir fırın kabını tereyağıyla yağlayın. Hamsileri derili yüzü kabın tabanına gelecek şekilde, kuyrukları ortada birleşecek ve kenarlardan taşacak şekilde ışınsal olarak dizin. Hamsilerin arasında boşluk kalmamasına dikkat edin. Pilavı kabın içine doldurup bastırın ve kenarlardan taşan hamsileri pilavın üzerine katlayın. Üstü açık kalan yerleri kalan hamsilerle kapatın.

## Fırında pişirme

Üzerine birkaç parça tereyağı koyun ve önceden ısıtılmış orta-yüksek ısıdaki fırında, hamsiler pişip üzeri kızarana kadar pişirin. Fırından çıkan pilavı birkaç dakika dinlendirin.

## Ters çevirme ve servis

Kabın üzerine servis tabağını kapatın ve hızlıca ters çevirin. Kabı yavaşça kaldırdığınızda hamsilerle kaplı kubbe ortaya çıkar. Dilimleyerek, yanında limon ve roka ile servis edin. Kış davetlerinde misafirlere unutulmaz bir Karadeniz lezzeti sunar.

${NOT_TARIF}`,
    faq: [
      { q: "Hamsili pilav neden dağılır?", a: "Hamsiler arasında boşluk kalırsa ya da sıcakken ters çevrilirse dağılabilir. Biraz dinlendirin." },
      { q: "Pilav tam pişirilir mi?", a: "Hayır. Yarı pişmiş pilav fırında hamsiyle birlikte pişmeyi tamamlar." },
      { q: "Hamsili pilav tavada yapılır mı?", a: "Yapılabilir, ancak fırın daha eşit pişirme sağlar." },
    ],
    services: MUTFAK,
    related: ["hamsi-tava-tarifi", "ic-pilav-tarifi", "kara-lahana-corbasi-tarifi"],
  },
  {
    slug: "balik-bugulama-tarifi",
    title: "Balık Buğulama Tarifi: Sebzeli ve Limonlu",
    metaTitle: "Balık Buğulama Tarifi: Tencerede Sebzeli, Limonlu Balık",
    description: "Balık buğulama nasıl yapılır? Levrek, çipura ya da lüfer seçimi, domates, biber ve soğanla sebze yatağı, limon ve defne ile buğulama, kendi suyunda pişirme ve servis.",
    audience: "cift",
    keywords: ["balık buğulama tarifi", "levrek buğulama", "sebzeli balık", "tencerede balık", "hafif balık yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kendi suyunda pişen sebzeli, limonlu ve hafif balık buğulama.",
    body: `Balık buğulama, balığın sebzelerle birlikte kendi buharında, az suyla pişirilmesiyle hazırlanan hafif ve sağlıklı bir yemektir. Kızartmanın aksine yağ çekmeyen bu yöntem, balığın doğal lezzetini ve yumuşaklığını korur. Levrek, çipura, lüfer ya da kalkan gibi balıklarla hazırlanabilir.

## Malzemeler (4 kişilik)

- 4 porsiyon balık fileto ya da dilim (levrek, çipura ya da lüfer)
- 2 domates
- 2 sivri ya da çarliston biber
- 1 kuru soğan
- 3 diş sarımsak
- 1 limon
- 3 yemek kaşığı zeytinyağı
- Yarım su bardağı sıcak su
- 2 defne yaprağı
- Tuz, karabiber
- Maydanoz ve dereotu

## Balık seçimi

Buğulama için eti beyaz ve sıkı balıklar idealdir. Balıkçınızdan balığı temizleyip fileto ya da dilim halinde hazırlamasını isteyebilirsiniz. Taze balığın gözleri parlak, solungaçları kırmızı ve kokusu deniz gibi temiz olmalıdır.

## Sebze yatağı

1. Geniş ve kapaklı bir tencere ya da derin tavanın tabanına zeytinyağı gezdirin.
2. Halka doğranmış soğanları tabana yayın.
3. Üzerine dilimlenmiş sarımsak, biber ve domatesleri dizin.
4. Defne yapraklarını ekleyin.

Sebze yatağı balığın tencerenin tabanına yapışmasını önler ve buğulama sırasında aroma verir.

## Balığı yerleştirme

Balık parçalarını tuz ve karabiberle tatlandırıp sebzelerin üzerine yerleştirin. Üzerlerine limon dilimleri koyun ve biraz daha zeytinyağı gezdirin. Sıcak suyu kenarlardan ekleyin; su balıkların üzerini örtmemeli, yalnızca buhar oluşturacak kadar olmalıdır.

## Buğulama

Tencerenin kapağını kapatın ve orta-kısık ateşte pişirin. Balık eti beyazlaşıp çatalla kolayca ayrıldığında pişmiş demektir. Pişme süresi balığın kalınlığına göre değişir; fazla pişirmek balığı kurutur. Kapağı sık sık açmamak buharın kaçmasını önler.

## Servis

Balığı sebzeleri ve tencerede oluşan suyuyla birlikte servis tabağına alın. Üzerine ince kıyılmış maydanoz ve dereotu serpin. Yanında haşlanmış patates, pilav ya da yeşil salata ile servis edin. Balık buğulama, hafif bir akşam yemeği ya da özel bir davet için zarif bir seçenektir.

${NOT_TARIF}`,
    faq: [
      { q: "Buğulama için hangi balık kullanılır?", a: "Levrek, çipura, lüfer ve kalkan gibi eti beyaz ve sıkı balıklar uygundur." },
      { q: "Balık buğulama fırında yapılır mı?", a: "Evet. Kabın üzerini folyoyla kapatarak fırında da buğulama yapılabilir." },
      { q: "Balığın piştiği nasıl anlaşılır?", a: "Eti beyazlaşıp çatalla kolayca ayrılıyorsa pişmiştir." },
    ],
    services: MUTFAK,
    related: ["firinda-balik-tarifi", "evde-romantik-aksam-yemegi", "karides-guvec-tarifi"],
  },
  {
    slug: "karides-guvec-tarifi",
    title: "Karides Güveç Tarifi: Kaşarlı ve Tereyağlı",
    metaTitle: "Karides Güveç Tarifi: Evde Kaşarlı Tereyağlı Karides",
    description: "Karides güveç nasıl yapılır? Karidesi ayıklama ve temizleme, mantar, domates ve biberle sos, güveç kaplarında kaşarla fırınlama, pişirme süresi ve sıcak servis.",
    audience: "cift",
    keywords: ["karides güveç tarifi", "kaşarlı karides", "tereyağlı karides", "deniz ürünleri tarifi", "sıcak meze"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Meyhane sofralarının sıcak mezesi: kaşarlı karides güveç.",
    body: `Karides güveç, tereyağında sotelenen karideslerin domates, biber ve mantarla birlikte güveç kaplarında kaşarla fırınlanmasıyla hazırlanan sevilen bir sıcak mezedir. Kısa sürede hazırlanır ve sofraya fokur fokur kaynarken gelir. Özel akşam yemekleri ve davetler için şık bir başlangıçtır.

## Malzemeler (4 küçük güveç)

- 2 su bardağı ayıklanmış karides
- 1 su bardağı dilimlenmiş mantar
- 1 domates
- 1 sivri biber
- 2 diş sarımsak
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı zeytinyağı
- 1 su bardağı rendelenmiş kaşar
- Tuz, karabiber, pul biber, kekik

## Karidesi hazırlama

Dondurulmuş karides kullanıyorsanız buzdolabında yavaşça çözdürün. Kabuklu karideslerin kabuklarını soyun ve sırt kısmındaki siyah bağırsak hattını ince bir bıçakla açarak çıkarın. Karidesleri soğuk suda durulayıp iyice kurulayın. Kurulanmış karides tavada su salmadan sotelenir.

## Sotelme

1. Tavada tereyağı ve zeytinyağını ısıtın.
2. Ezilmiş sarımsağı ekleyip kokusu çıkana kadar çevirin.
3. Mantarları ekleyip suyunu salıp çekene kadar soteleyin.
4. Doğranmış biber ve domatesi ekleyip birkaç dakika pişirin.
5. Karidesleri ekleyin ve yalnızca renkleri pembeleşene kadar kısa süre çevirin.
6. Tuz ve baharatlarla tatlandırın.

Karidesi fazla pişirmek sertleşmesine neden olur; fırında pişmeye devam edeceğini unutmayın.

## Güveçlere paylaştırma

Sotelediğiniz karışımı küçük güveç kaplarına paylaştırın. Üzerine bolca rendelenmiş kaşar serpin. Güveç kaplarınız yoksa küçük fırın kapları da kullanılabilir. Toprak güveçleri soğuk fırına koyup fırınla birlikte ısıtmak çatlamalarını önler.

## Fırınlama

Güveçleri fırına verin ve kaşar eriyip üzeri hafif kızarana kadar pişirin. Kaşarın erimesi ve kabarcıklanması yeterlidir; uzun süre fırında bırakmak karidesleri sertleştirir.

## Servis

Güveçleri fırından çıkarıp tahta altlıklar üzerinde, sıcak olarak servis edin. Toprak güveçler çok sıcak olur; dokunurken dikkatli olun ve misafirleri uyarın. Üzerine taze maydanoz serpip yanında kızarmış ekmekle sunun. Deniz ürünlerine alerjisi olan misafirler için önceden bilgi vermek önemlidir.

${NOT_TARIF}`,
    faq: [
      { q: "Karides güveç neden sertleşir?", a: "Karides fazla pişirildiğinde sertleşir. Tavada kısa süre pişirin." },
      { q: "Dondurulmuş karides kullanılır mı?", a: "Evet. Buzdolabında yavaşça çözdürüp kurulayarak kullanabilirsiniz." },
      { q: "Karidesin siyah hattı çıkarılmalı mı?", a: "Görüntü ve tat açısından çıkarılması önerilir." },
    ],
    services: MUTFAK,
    related: ["kalamar-tava-tarifi", "kasarli-mantar-tarifi", "balik-bugulama-tarifi"],
  },
  {
    slug: "kalamar-tava-tarifi",
    title: "Kalamar Tava Tarifi: Çıtır Halka Kalamar",
    metaTitle: "Kalamar Tava Tarifi: Lastik Gibi Olmayan Çıtır Kalamar",
    description: "Kalamar tava nasıl yapılır? Kalamarı temizleme ve halka doğrama, yumuşak kalması için sütte bekletme, unlu ve galetalı kaplama, kısa süre kızartma ve tarator sosla servis.",
    audience: "cift",
    keywords: ["kalamar tava tarifi", "çıtır kalamar", "kalamar nasıl yumuşak olur", "deniz ürünleri meze", "tarator sos"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Lastik gibi değil, çıtır ve yumuşacık ev usulü kalamar tava.",
    body: `Kalamar tava, deniz kenarı restoranlarının en sevilen mezelerinden biridir. Evde yapıldığında en sık karşılaşılan sorun kalamarın lastik gibi sertleşmesidir. Bunun nedeni genellikle fazla pişirmektir. Kalamar ya çok kısa süre yüksek ateşte ya da çok uzun süre kısık ateşte pişirilmelidir; tava için doğru yöntem kısa ve hızlı kızartmadır.

## Malzemeler (4 kişilik meze)

- 2-3 orta boy kalamar (temizlenmiş)
- 1 su bardağı süt
- Yarım su bardağı un
- Yarım su bardağı galeta unu ya da mısır unu
- 1 tatlı kaşığı tuz
- Kızartmak için sıvı yağ
- Tarator için: 1 su bardağı ceviz içi, 1 dilim bayat ekmek içi, 2 diş sarımsak, 2 yemek kaşığı yoğurt, 2 yemek kaşığı zeytinyağı, limon suyu, tuz

## Kalamarı temizleme

Balıkçınızdan kalamarı temizlenmiş olarak almak işinizi kolaylaştırır. Kendiniz temizleyecekseniz kalamarın başını gövdeden ayırın, gövdenin içindeki şeffaf kıkırdağı çekip çıkarın ve dış zarı soyun. Gövdeyi bol suyla yıkayıp halka şeklinde doğrayın. Halkaların eşit kalınlıkta olması eşit pişmelerini sağlar.

## Sütte bekletme

Doğranmış kalamar halkalarını sütün içinde buzdolabında bir süre bekletin. Süt kalamarı yumuşatır ve kızartırken kaplamanın daha iyi tutunmasına yardımcı olur. Ardından süzün ve fazla sütü kâğıt havluyla hafifçe alın.

## Kaplama

Un, galeta unu ve tuzu karıştırın. Kalamar halkalarını karışımın içinde çevirerek her yüzünü kaplayın. Fazla unu bir süzgeçte silkeleyerek alın; fazla un yağı kirletir ve kaplamayı kalınlaştırır.

## Kızartma

1. Derin bir tavada yağı iyice kızdırın.
2. Kalamarları az miktarda, tavayı kalabalık etmeden ekleyin.
3. Yalnızca dışları altın rengi alana kadar, çok kısa süre kızartın.
4. Kâğıt havlu serili tabağa alın.

Kalamarı yağda uzun süre tutmak sertleşmesine neden olur. Kızgın yağla çalışırken dikkatli olun; kalamar yağa atıldığında sıçrayabilir.

## Tarator sos ve servis

Tarator için ceviz, ıslatılıp sıkılmış ekmek içi ve sarımsağı rondodan geçirin. Yoğurt, zeytinyağı, limon suyu ve tuzu ekleyip pürüzsüz bir sos elde edin. Kalamar tavayı sıcak olarak, tarator sos ve limon dilimleriyle servis edin. Yanında roka salatası çok yakışır.

${NOT_TARIF}`,
    faq: [
      { q: "Kalamar neden lastik gibi olur?", a: "Fazla pişirildiğinde sertleşir. Yüksek ateşte çok kısa süre kızartın." },
      { q: "Kalamar sütte neden bekletilir?", a: "Süt kalamarı yumuşatır ve kaplamanın tutunmasına yardımcı olur." },
      { q: "Kalamar tavanın yanına hangi sos gider?", a: "Tarator sos geleneksel eşlikçisidir." },
    ],
    services: MUTFAK,
    related: ["karides-guvec-tarifi", "arnavut-cigeri-tarifi", "atom-meze-tarifi"],
  },
];
