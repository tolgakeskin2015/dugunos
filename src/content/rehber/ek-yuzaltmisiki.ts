import type { Guide } from "./types";

/** 162. dalga: çorbalar, pilavlar ve makarnalar — domates, tarhana, sebze, mantar, şehriye, balkabağı, kara lahana çorbası; iç pilav, perde pilavı, firik, erişte, kıymalı makarna. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISIKI: Guide[] = [
  {
    slug: "domates-corbasi-tarifi",
    title: "Domates Çorbası Tarifi: Kaşarlı ve Sütlü Klasik",
    metaTitle: "Domates Çorbası Tarifi: Sütlü, Kaşarlı Kremsi Çorba",
    description: "Domates çorbası nasıl yapılır? Taze domates ya da salça ile un kavurma, sütlü kremsi kıvam, ekşiliği dengeleme, kaşar ve kıtır ekmekle servis.",
    audience: "cift",
    keywords: ["domates çorbası tarifi", "sütlü domates çorbası", "kaşarlı domates çorbası", "kolay çorba", "kış çorbaları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kaşar rendesi ve kıtır ekmekle sıcacık domates çorbası.",
    body: `Domates çorbası, lokanta menülerinin ve ev sofralarının en sevilen çorbalarındandır. Yazın taze domatesle, kışın salça ya da konserve domatesle yapılabilir. Süt ile kremsi bir kıvam kazanır, üzerine serpilen kaşar rendesi ve kıtır ekmeklerle tam bir lezzet hâline gelir.

## Malzemeler (4-6 kişilik)

- 4 olgun domates ya da 2 yemek kaşığı domates salçası
- 2 yemek kaşığı tereyağı
- 2 yemek kaşığı un
- 4 su bardağı sıcak su ya da sebze suyu
- 1 su bardağı süt
- 1 tatlı kaşığı toz şeker
- Tuz, karabiber
- Servis için kaşar rendesi ve kızarmış ekmek küpleri

## Domatesleri hazırlama

Taze domates kullanıyorsanız kabuklarını soyup rendeleyin. Kabuğu kolay soymak için domateslerin altına çarpı şeklinde çizik atıp kaynar suda kısa süre bekletin, ardından soğuk suya alın. Kışın taze domates yerine salça ya da konserve domates daha lezzetli sonuç verebilir.

## Pişirme

1. Tereyağını tencerede eritip unu ekleyin ve kokusu çıkana kadar kavurun.
2. Rendelenmiş domatesi ya da salçayı ekleyip birkaç dakika kavurmaya devam edin.
3. Sıcak suyu azar azar ekleyerek topaklanmadan çırpın.
4. Kaynamaya başlayınca kısık ateşte birkaç dakika pişirin.
5. Şeker, tuz ve karabiberi ekleyin. Şeker, domatesin ekşiliğini dengeler.
6. Sütü ılıtarak yavaş yavaş ekleyin ve çorbayı bir taşım daha kaynatın.

## Pürüzsüz kıvam

Taze domatesle hazırladıysanız çorbayı el blenderından geçirerek daha pürüzsüz hâle getirebilirsiniz. Kıvam çok koyuysa biraz sıcak su ya da süt ekleyin.

## Servis

Çorbayı kâselere paylaştırın, üzerine bolca kaşar rendesi ve kızarmış ekmek küpleri serpin. Bayat ekmeği küp doğrayıp az zeytinyağıyla tavada ya da fırında kızartarak kıtır ekmek hazırlayabilirsiniz.

## Püf noktaları

- Süt kesilmesin diye çorbayı sütü ekledikten sonra uzun süre kaynatmayın.
- Bir tutam fesleğen ya da kekik, çorbaya farklı bir aroma katar.
- Sütsüz versiyon için yalnızca su ya da et suyu kullanabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Domates çorbası neden kesilir?", a: "Süt soğuk eklendiğinde ya da uzun süre kaynatıldığında kesilebilir. Sütü ılıtıp yavaşça ekleyin." },
      { q: "Salçayla domates çorbası olur mu?", a: "Evet. Özellikle kış aylarında salça ile lezzetli bir domates çorbası yapılabilir." },
      { q: "Domates çorbası nasıl koyulaşır?", a: "Un miktarını biraz artırmak ya da çorbayı kısık ateşte biraz daha pişirmek kıvamı koyulaştırır." },
    ],
    services: MUTFAK,
    related: ["mercimek-corbasi-tarifi", "ezogelin-corbasi-tarifi", "tavuk-corbasi-tarifi"],
  },
  {
    slug: "tarhana-corbasi-tarifi",
    title: "Tarhana Çorbası Tarifi: Kış Akşamlarının Şifalı Çorbası",
    metaTitle: "Tarhana Çorbası Tarifi: Ev Tarhanasıyla Pratik Çorba",
    description: "Tarhana çorbası nasıl yapılır? Toz ya da parça tarhanayı ıslatma, salça ve tereyağıyla pişirme, topaklanmayı önleme, nane ve pul biberle servis.",
    audience: "cift",
    keywords: ["tarhana çorbası tarifi", "ev tarhanası", "kış çorbası", "tarhana nasıl pişirilir", "geleneksel çorbalar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Annelerin kışlık hazırlığından gelen sıcacık tarhana çorbası.",
    body: `Tarhana çorbası, yaz aylarında hazırlanıp kurutulan tarhananın kış akşamlarında sıcacık bir çorbaya dönüştüğü geleneksel bir lezzettir. Pek çok evde anneden ya da kayınvalideden gelen ev tarhanası kavanozları bulunur. Hazırlaması dakikalar sürer ve hem doyurucu hem içi ısıtan bir çorbadır.

## Malzemeler (4 kişilik)

- 4 yemek kaşığı toz ya da ufalanmış tarhana
- 1 su bardağı soğuk su (ıslatmak için)
- 1 yemek kaşığı domates ya da biber salçası
- 2 yemek kaşığı tereyağı
- 4 su bardağı sıcak su ya da et suyu
- Tuz
- Servis için kuru nane ve pul biber

## Tarhanayı ıslatma

Tarhanayı bir kâseye alın, üzerine bir su bardağı soğuk su ekleyip karıştırın ve en az on beş dakika bekletin. Parça tarhana kullanıyorsanız daha uzun süre ıslatmanız gerekir; parçalar yumuşayınca çatalla ezin. Islatma, tarhananın çorbada topaklanmadan çözülmesini sağlar.

## Pişirme

1. Tereyağının yarısını tencerede eritip salçayı ekleyin ve kokusu çıkana kadar kavurun.
2. Islatılmış tarhanayı ekleyip birkaç saniye karıştırın.
3. Sıcak suyu ya da et suyunu azar azar ekleyerek sürekli çırpın.
4. Kaynamaya başladıktan sonra ocağı kısın ve dibi tutmaması için ara ara karıştırarak pişirin.
5. Kıvamını kontrol ederek tuzu ekleyin. Ev tarhanaları genellikle tuzlu olduğu için tuzu en son ve dikkatle ekleyin.

## Kıvam

Tarhana çorbası pişerken koyulaşır. Çok koyu olursa sıcak su ekleyerek açabilirsiniz. Akıcı ama kıvamlı bir çorba hedefleyin.

## Servis

Kalan tereyağını küçük bir tavada kızdırıp kuru nane ve pul biber ekleyin. Kâselere paylaştırdığınız çorbanın üzerine bu sosu gezdirin. Yanına kızarmış ekmek ya da bayat ekmek küpleri koyun.

## Ev tarhanası hakkında

Ev tarhanası, yoğurt, domates, biber, soğan ve unun mayalandırılıp kurutulmasıyla yapılır. Hazırlaması zahmetli olduğu için aile büyüklerinden gelen tarhana çoğu zaman özel bir hediyedir. Kuru ve serin bir yerde, hava almayan kavanozlarda saklanmalıdır.

${NOT_TARIF}`,
    faq: [
      { q: "Tarhana neden topaklanır?", a: "Tarhana ıslatılmadan doğrudan sıcak suya eklendiğinde topaklanır. Önceden soğuk suda bekletin." },
      { q: "Tarhana çorbası kaç dakika pişer?", a: "Tarhananın türüne göre değişir. Kaynadıktan sonra kısık ateşte kıvam alana kadar pişirmek yeterlidir." },
      { q: "Tarhana nasıl saklanır?", a: "Kuru tarhana hava almayan kavanozlarda, serin ve kuru bir yerde saklanmalıdır." },
    ],
    services: MUTFAK,
    related: ["yayla-corbasi-tarifi", "mercimek-corbasi-tarifi", "kayinvalide-ile-iliski"],
  },
  {
    slug: "sebze-corbasi-tarifi",
    title: "Sebze Çorbası Tarifi: Mevsim Sebzeleriyle Hafif Çorba",
    metaTitle: "Sebze Çorbası Tarifi: Kremalı ve Taneli Sebze Çorbası",
    description: "Sebze çorbası nasıl yapılır? Havuç, patates, kabak, pırasa gibi sebzelerle taneli ya da blenderdan geçirilmiş kremsi çorba, sütlü ve sütsüz seçenekler.",
    audience: "cift",
    keywords: ["sebze çorbası tarifi", "kremalı sebze çorbası", "mevsim sebzeli çorba", "hafif çorba", "çocuklar için çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Buzdolabındaki sebzeleri değerlendiren hafif ve besleyici sebze çorbası.",
    body: `Sebze çorbası, buzdolabında kalan sebzeleri değerlendirmenin en lezzetli ve besleyici yollarından biridir. Taneli olarak ya da blenderdan geçirilerek kremsi bir kıvamda hazırlanabilir. Hafif yapısıyla akşam yemeklerine iyi bir başlangıç olur, çocuklara sebze yedirmenin de kolay bir yoludur.

## Malzemeler (4-6 kişilik)

- 2 havuç
- 2 patates
- 1 kabak
- 1 pırasa ya da 1 kuru soğan
- 1 kereviz kökü (isteğe bağlı)
- 2 yemek kaşığı tereyağı ya da zeytinyağı
- 1 yemek kaşığı un
- 5 su bardağı sıcak su ya da sebze suyu
- 1 su bardağı süt (kremalı versiyon için)
- Tuz, karabiber
- Servis için maydanoz ya da dereotu

## Sebzeleri hazırlama

Tüm sebzeleri yıkayıp soyun ve küçük küpler hâlinde doğrayın. Taneli çorba yapacaksanız sebzeleri benzer büyüklükte ve küçük doğramak hem görüntüyü güzelleştirir hem de eşit pişmelerini sağlar. Blenderdan geçireceksiniz iri doğramanız yeterlidir.

## Pişirme

1. Tereyağını ya da zeytinyağını tencerede ısıtıp pırasa ya da soğanı kavurun.
2. Havuç ve kerevizi ekleyip birkaç dakika çevirin.
3. Unu ekleyip kokusu çıkana kadar kavurun.
4. Patates ve kabağı ilave edin.
5. Sıcak suyu ekleyip karıştırın ve sebzeler yumuşayana kadar kısık ateşte pişirin.
6. Tuz ve karabiberle tatlandırın.

## Kremalı versiyon

Sebzeler yumuşadıktan sonra el blenderıyla pürüzsüz olana kadar çekin. Ilık sütü ekleyip bir taşım kaynatın. Daha zengin bir tat için sütün bir kısmı yerine krema kullanabilirsiniz.

## Servis

Çorbayı kâselere paylaştırıp üzerine kıyılmış maydanoz ya da dereotu serpin. Kremalı versiyonun üzerine birkaç damla zeytinyağı ya da bir kaşık yoğurt eklemek şık bir görünüm sağlar. Yanına kızarmış ekmek koyun.

## Püf noktaları

- Sebze haşlama sularını atmayın; çorbaya lezzet katan iyi bir sebze suyu olur.
- Mevsime göre brokoli, karnabahar ya da balkabağı ekleyebilirsiniz.
- Fazla çorbayı porsiyonluk kaplarda dondurabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Sebze çorbası dondurulur mu?", a: "Evet. Özellikle sütsüz versiyonlar kapalı kaplarda dondurulup daha sonra ısıtılabilir." },
      { q: "Sebze çorbasına hangi sebzeler konur?", a: "Havuç, patates, kabak, pırasa, kereviz, brokoli ve balkabağı yaygın seçeneklerdir." },
      { q: "Sebze çorbası sütsüz yapılır mı?", a: "Evet. Sütsüz versiyon daha hafif olur ve uzun süre saklanabilir." },
    ],
    services: MUTFAK,
    related: ["balkabagi-corbasi-tarifi", "mercimek-corbasi-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "mantar-corbasi-tarifi",
    title: "Mantar Çorbası Tarifi: Kremalı ve Yoğun Aromalı",
    metaTitle: "Mantar Çorbası Tarifi: Kremalı Mantar Çorbası Nasıl Yapılır?",
    description: "Kremalı mantar çorbası nasıl yapılır? Mantarları yüksek ateşte soteleme, un ve sütle kıvam, krema ile zenginleştirme ve kekik, karabiberle servis.",
    audience: "cift",
    keywords: ["mantar çorbası tarifi", "kremalı mantar çorbası", "kolay çorba", "restoran usulü çorba", "kış çorbaları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Restoran usulü, kadifemsi kremalı mantar çorbası.",
    body: `Kremalı mantar çorbası, yoğun aroması ve kadifemsi kıvamıyla restoran menülerinin sevilen başlangıçlarından biridir. Evde hazırlaması kolaydır ve misafir sofralarında şık bir açılış sunar. Lezzetin sırrı, mantarları su salmadan, kızararak sotelemektir.

## Malzemeler (4 kişilik)

- Orta boy iki kâse dolusu kültür mantarı
- 1 kuru soğan
- 2 diş sarımsak
- 2 yemek kaşığı tereyağı
- 2 yemek kaşığı un
- 3 su bardağı sıcak su ya da tavuk suyu
- 1 su bardağı süt
- Yarım su bardağı sıvı krema
- Tuz, karabiber, kekik

## Mantarları soteleme

Mantarları nemli bir bezle silerek temizleyin ve dilimleyin. Geniş bir tavada tereyağının yarısını ısıtın, mantarları tek kat olacak şekilde, gerekirse iki seferde soteleyin. Mantarlar suyunu salıp çekene ve hafifçe kızarana kadar yüksek ateşte pişirin. Bu aşama çorbanın yoğun aromasını belirler. Süsleme için birkaç dilimi ayırın.

## Çorba tabanı

1. Tencerede kalan tereyağını eritip ince doğranmış soğanı ve sarımsağı yumuşayana kadar kavurun.
2. Unu ekleyip kokusu çıkana kadar kavurun.
3. Sıcak suyu ya da tavuk suyunu azar azar ekleyerek topaklanmadan çırpın.
4. Sotelenmiş mantarları ekleyip kısık ateşte birkaç dakika pişirin.

## Kremsi kıvam

Çorbayı el blenderıyla dilediğiniz kıvama gelene kadar çekin. Tamamen pürüzsüz ya da hafif taneli bırakabilirsiniz. Ilık sütü ve kremayı ekleyip bir taşım kaynatın. Tuz, karabiber ve kekikle tatlandırın.

## Servis

Çorbayı kâselere paylaştırın, ayırdığınız sotelenmiş mantar dilimlerini ve biraz taze karabiberi üzerine ekleyin. Birkaç damla krema ile süsleyebilirsiniz. Yanına kızarmış ekmek ya da sarımsaklı ekmek çok yakışır.

## Püf noktaları

- Mantarları sotelerken tuzu en sona bırakın; erken tuz su salmasına neden olur.
- Kremayı eklendikten sonra çorbayı uzun süre kaynatmayın.
- Kestane ya da istiridye mantarı eklemek aromayı derinleştirir.

${NOT_TARIF}`,
    faq: [
      { q: "Mantar çorbası kremasız yapılır mı?", a: "Evet. Krema yerine biraz daha süt kullanarak daha hafif bir çorba hazırlanabilir." },
      { q: "Mantar çorbası neden sulu olur?", a: "Un az kullanıldığında ya da çorba yeterince pişirilmediğinde sulu kalabilir." },
      { q: "Mantar çorbası kaç gün saklanır?", a: "Buzdolabında kapalı kapta bir iki gün saklanabilir. Isıtırken kaynatmamaya özen gösterin." },
    ],
    services: MUTFAK,
    related: ["mantar-sote-tarifi", "domates-corbasi-tarifi", "evde-romantik-aksam-yemegi"],
  },
  {
    slug: "sehriye-corbasi-tarifi",
    title: "Şehriye Çorbası Tarifi: Domatesli ve Limonlu Tel Şehriye",
    metaTitle: "Şehriye Çorbası Tarifi: Domatesli Tel Şehriye Çorbası",
    description: "Şehriye çorbası nasıl yapılır? Tel ya da arpa şehriyeyi kavurma, domates salçalı ya da tavuk sulu seçenekler, kıvam ayarı ve limonla servis önerileri.",
    audience: "cift",
    keywords: ["şehriye çorbası tarifi", "tel şehriye çorbası", "domatesli şehriye çorbası", "pratik çorba", "hasta çorbası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "On beş dakikada hazır, domatesli tel şehriye çorbası.",
    body: `Şehriye çorbası, on beş dakikada hazırlanan, hafif ve içi ısıtan pratik bir çorbadır. Hastalık günlerinin, yorgun akşamların ve çocukların sevdiği bir lezzettir. Domatesli ya da tavuk sulu hazırlanabilir; üzerine sıkılan limon ise çorbayı ferahlatır.

## Malzemeler (4 kişilik)

- Yarım su bardağı tel ya da arpa şehriye
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı domates salçası (ya da 1 rendelenmiş domates)
- 5 su bardağı sıcak su ya da tavuk suyu
- Tuz, karabiber
- Servis için limon ve maydanoz

## Şehriyeyi kavurma

Tereyağını tencerede eritip şehriyeyi ekleyin. Sürekli karıştırarak şehriye hafifçe renk alana kadar kavurun. Kavurma, şehriyenin pişerken lapa olmamasını ve çorbaya hafif kavrulmuş bir aroma katmasını sağlar. Şehriye çok çabuk renk aldığı için tencerenin başından ayrılmayın.

## Pişirme

1. Salçayı ya da rendelenmiş domatesi ekleyip birkaç saniye kavurun.
2. Sıcak suyu ya da tavuk suyunu ekleyin.
3. Kaynamaya başladıktan sonra ocağı kısın ve şehriyeler yumuşayana kadar birkaç dakika pişirin.
4. Tuz ve karabiberle tatlandırın.

## Kıvam

Şehriye çorbası bekledikçe suyunu çeker ve koyulaşır. Servis öncesi biraz sıcak su ekleyerek kıvamı ayarlayabilirsiniz. Daha kıvamlı bir çorba isterseniz bir yemek kaşığı unu tereyağıyla kavurup çorbaya ekleyebilirsiniz.

## Tavuk sulu versiyon

Su yerine tavuk suyu kullanmak çorbanın lezzetini belirgin biçimde artırır. Tavuk çorbası yaptıktan sonra artan tavuk suyunu ve didiklenmiş tavuğu bu çorbada değerlendirebilirsiniz.

## Servis

Çorbayı kâselere paylaştırın, üzerine kıyılmış maydanoz serpin ve yanına limon dilimi koyun. Sıkılan limon, çorbaya ferah bir ekşilik katar.

## Çocuklar için

Şehriye çorbası, hafif tadı ve kolay yenen yapısıyla çocukların en sevdiği çorbalardandır. Çocuklar için hazırlarken baharatı azaltabilir, içine rendelenmiş havuç ekleyerek sebze de katabilirsiniz. Harf şeklinde şehriyeler kullanmak sofrayı onlar için eğlenceli bir hâle getirir.

${NOT_TARIF}`,
    faq: [
      { q: "Şehriye çorbası neden lapa olur?", a: "Şehriye kavrulmadan ya da uzun süre pişirildiğinde lapalaşır. Kısa süre kavurup yumuşayınca ocaktan alın." },
      { q: "Tel şehriye mi arpa şehriye mi?", a: "İkisi de kullanılır. Tel şehriye daha ince ve hafif, arpa şehriye daha doyurucudur." },
      { q: "Şehriye çorbası bekletilebilir mi?", a: "Bekledikçe koyulaşır. Isıtırken biraz sıcak su ekleyerek kıvamı düzeltebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["tavuk-corbasi-tarifi", "domates-corbasi-tarifi", "mercimek-corbasi-tarifi"],
  },
  {
    slug: "balkabagi-corbasi-tarifi",
    title: "Balkabağı Çorbası Tarifi: Kremsi ve Zencefilli Sonbahar Çorbası",
    metaTitle: "Balkabağı Çorbası Tarifi: Kremalı ve Zencefilli",
    description: "Balkabağı çorbası nasıl yapılır? Balkabağını soyma ve doğrama, soğan ve havuçla pişirme, zencefil ve muskat ile tatlandırma, kremsi kıvam ve süsleme.",
    audience: "cift",
    keywords: ["balkabağı çorbası tarifi", "kremalı balkabağı çorbası", "zencefilli çorba", "sonbahar çorbaları", "sebze çorbası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Turuncu rengiyle sofrayı ısıtan kremsi balkabağı çorbası.",
    body: `Balkabağı çorbası, parlak turuncu rengi ve kadifemsi dokusuyla sonbahar ve kış sofralarının en şık başlangıçlarından biridir. Balkabağının doğal tatlılığı, zencefil ve muskatla dengelenir. Hem hafif hem doyurucu olan bu çorba, misafir sofralarında renkli bir açılış sunar.

## Malzemeler (4-6 kişilik)

- Orta boy bir balkabağının yarısı
- 1 kuru soğan
- 1 havuç
- 2 diş sarımsak
- 2 yemek kaşığı tereyağı ya da zeytinyağı
- 4 su bardağı sıcak su ya da sebze suyu
- 1 su bardağı süt ya da yarım su bardağı krema
- Yarım çay kaşığı rendelenmiş taze zencefil ya da toz zencefil
- Bir tutam muskat
- Tuz, karabiber
- Süslemek için kavrulmuş kabak çekirdeği

## Balkabağını hazırlama

Balkabağının kabuğunu keskin bir bıçakla soyun. Sert kabuk soyulurken bıçak kayabilir; kabağı önce düz bir yüzey oluşacak şekilde kesip tezgâha sabitleyin. Çekirdekli lifli kısmı kaşıkla temizleyin ve kabağı küp küp doğrayın. Çekirdekleri atmayın; yıkayıp kurutarak fırında kavurabilirsiniz.

## Pişirme

1. Tereyağını ya da zeytinyağını tencerede ısıtıp doğranmış soğanı ve havucu kavurun.
2. Sarımsak ve zencefili ekleyip kokusu çıkana kadar çevirin.
3. Balkabağı küplerini ekleyip birkaç dakika kavurun.
4. Sıcak suyu ekleyin ve sebzeler tamamen yumuşayana kadar kısık ateşte pişirin.

## Kremsi kıvam

Sebzeler yumuşayınca el blenderıyla pürüzsüz olana kadar çekin. Ilık sütü ya da kremayı ekleyip bir taşım kaynatın. Muskat, tuz ve karabiberle tatlandırın. Kıvam çok koyuysa biraz sıcak su ekleyin.

## Fırınlanmış balkabağı ile

Daha yoğun bir aroma için balkabağı küplerini az zeytinyağıyla fırında kenarları karamelize olana kadar pişirip sonra çorbaya ekleyebilirsiniz. Bu yöntem çorbaya hafif kavrulmuş, derin bir tat verir.

## Servis

Çorbayı kâselere paylaştırın, üzerine birkaç damla krema ya da yoğurt gezdirin ve kavrulmuş kabak çekirdeği serpin. Turuncu çorbanın üzerinde beyaz bir krema çizgisi şık bir sunum sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Balkabağı çorbası tatlı mı olur?", a: "Balkabağının doğal bir tatlılığı vardır. Zencefil, soğan ve baharatlar bu tatlılığı dengeler." },
      { q: "Balkabağı çorbası sütsüz yapılır mı?", a: "Evet. Sütsüz hazırlanıp zeytinyağıyla daha hafif bir versiyon elde edilebilir." },
      { q: "Balkabağı çorbası dondurulur mu?", a: "Sütsüz hâli dondurulabilir. Süt ya da kremayı ısıtırken eklemek daha iyi sonuç verir." },
    ],
    services: MUTFAK,
    related: ["sebze-corbasi-tarifi", "kabak-tatlisi-tarifi", "ekim-ayinda-dugun"],
  },
  {
    slug: "kara-lahana-corbasi-tarifi",
    title: "Kara Lahana Çorbası Tarifi: Karadeniz Usulü Mısırlı Çorba",
    metaTitle: "Kara Lahana Çorbası Tarifi: Karadeniz Usulü Fasulyeli",
    description: "Karadeniz usulü kara lahana çorbası nasıl yapılır? Kara lahanayı ayıklama, barbunya ya da fasulye, mısır unu ya da kırması ile kıvam ve servis önerileri.",
    audience: "cift",
    keywords: ["kara lahana çorbası", "karadeniz çorbası", "mısırlı lahana çorbası", "fasulyeli lahana çorbası", "kış çorbası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Karadeniz'in kış sofralarından: fasulyeli, mısırlı kara lahana çorbası.",
    body: `Kara lahana çorbası, Karadeniz mutfağının en karakteristik yemeklerinden biridir. Kara lahananın kendine özgü tadı, fasulye ve mısırla birleşerek doyurucu bir kış çorbasına dönüşür. Mısır ekmeğiyle servis edildiğinde Karadeniz sofralarının sıcaklığını evinize taşır.

## Malzemeler (6 kişilik)

- 1 demet kara lahana
- 1 su bardağı haşlanmış barbunya ya da kuru fasulye
- 1 kuru soğan
- 2 diş sarımsak
- 1 yemek kaşığı biber ya da domates salçası
- 3 yemek kaşığı mısır unu ya da yarım su bardağı mısır kırması
- 3 yemek kaşığı tereyağı ya da sıvı yağ
- 6 su bardağı sıcak su ya da et suyu
- Tuz, pul biber

## Kara lahanayı hazırlama

Kara lahananın kalın orta damarlarını bıçakla ayırın; yapraklar daha yumuşak pişer. Yaprakları bol suda birkaç kez yıkayın ve ince ince doğrayın. Bazı bölgelerde lahana önce kısa süre haşlanıp suyu dökülür; bu, acımsı tadını yumuşatır.

## Pişirme

1. Tereyağını tencerede ısıtıp doğranmış soğanı ve sarımsağı kavurun.
2. Salçayı ekleyip kokusu çıkana kadar çevirin.
3. Doğranmış kara lahanayı ekleyin ve sönene kadar kavurun.
4. Haşlanmış fasulyeyi ve sıcak suyu ilave edin.
5. Kısık ateşte lahana yumuşayana kadar pişirin.

## Mısırla kıvam

Mısır ununu bir kâsede biraz soğuk suyla açıp pürüzsüz bir karışım hazırlayın. Karışımı çorbaya azar azar ekleyerek sürekli karıştırın. Mısır kırması kullanıyorsanız çorbaya doğrudan ekleyip yumuşayana kadar pişirin. Mısır, çorbaya kıvam ve hafif tatlımsı bir tat verir. Tuz ve pul biberle tatlandırın.

## Servis

Kara lahana çorbasını sıcak olarak, mısır ekmeği ve turşuyla servis edin. Üzerine pul biberli tereyağı gezdirebilirsiniz. Ertesi gün daha da lezzetli olan çorbalardandır.

## Kara lahana bulma

Kara lahana özellikle kış aylarında Karadeniz bölgesinde ve büyük şehirlerin pazarlarında bulunur. Bulamazsanız beyaz lahana ya da pazı ile benzer bir çorba yapılabilir, ancak tat farklı olur.

${NOT_TARIF}`,
    faq: [
      { q: "Kara lahana acı mı?", a: "Hafif acımsı bir tadı olabilir. Kısa süre haşlayıp suyunu dökmek bu tadı yumuşatır." },
      { q: "Kara lahana çorbası etli yapılır mı?", a: "Evet. Bazı bölgelerde kemikli et ya da et suyuyla hazırlanır." },
      { q: "Mısır unu yerine ne kullanılır?", a: "Pirinç ya da bulgur kullanılabilir ama geleneksel tat için mısır tercih edilir." },
    ],
    services: MUTFAK,
    related: ["misir-ekmegi-tarifi", "lahana-sarmasi-tarifi", "karadeniz-yayla-balayi"],
  },
  {
    slug: "ic-pilav-tarifi",
    title: "İç Pilav Tarifi: Ciğerli, Fıstıklı ve Kuş Üzümlü Pilav",
    metaTitle: "İç Pilav Tarifi: Ciğerli, Fıstıklı, Kuş Üzümlü Pilav",
    description: "İç pilav nasıl yapılır? Pirinci ıslatma, dolmalık fıstık ve kuş üzümünü kavurma, ciğerli ya da ciğersiz seçenekler, baharat dengesi ve demleme ipuçları.",
    audience: "cift",
    keywords: ["iç pilav tarifi", "ciğerli iç pilav", "fıstıklı pilav", "kuş üzümlü pilav", "özel gün pilavı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Özel günlerin ve hindi dolmasının pilavı: fıstıklı, kuş üzümlü iç pilav.",
    body: `İç pilav, dolmalık fıstık, kuş üzümü ve baharatlarla zenginleştirilmiş, özel günlerin pilavıdır. Geleneksel olarak ciğerle hazırlanır ve hindi, kuzu ya da tavuk dolmalarının içine de konur. Ciğer sevmeyenler için ciğersiz versiyonu da en az onun kadar lezzetlidir. Bayram ve yılbaşı sofralarına çok yakışır.

## Malzemeler (6 kişilik)

- 2 su bardağı baldo pirinç
- 2 yemek kaşığı dolmalık fıstık
- 2 yemek kaşığı kuş üzümü
- 1 kuru soğan
- Bir avuç kuzu ya da tavuk ciğeri (isteğe bağlı)
- 3 yemek kaşığı tereyağı
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı yenibahar, yarım tatlı kaşığı tarçın, karabiber
- 3 su bardağı sıcak su ya da tavuk suyu
- Tuz
- Yarım demet dereotu

## Hazırlık

Pirinci ılık tuzlu suda yarım saat bekletin, ardından nişastası gidene kadar birkaç kez yıkayıp süzün. Kuş üzümlerini ılık suda yumuşatın. Ciğer kullanacaksanız zarlarını temizleyip küçük küpler hâlinde doğrayın.

## Kavurma

1. Tereyağının bir kısmını tencerede eritip dolmalık fıstığı pembeleşene kadar kavurun.
2. İnce doğranmış soğanı ekleyip yumuşayana kadar çevirin.
3. Ciğer kullanıyorsanız ekleyin ve rengi dönene kadar kısa süre kavurun. Uzun süre kavrulan ciğer sertleşir.
4. Süzülmüş pirinci ekleyip pirinçler şeffaflaşana kadar birkaç dakika kavurun.

## Pişirme

Kuş üzümü, şeker, baharatlar ve tuzu ekleyin. Sıcak suyu ya da tavuk suyunu ilave edip karıştırın. Kaynamaya başlayınca ocağı en kısığa alın ve kapağı kapalı, pirinç suyunu çekene kadar pişirin. Pişerken kapağı açıp karıştırmayın.

## Demleme

Pilav suyunu çekince kalan tereyağını üzerine ekleyin. Tencerenin kapağının altına bir kâğıt havlu yerleştirip ocaktan alın ve pilavı en az on beş dakika demlendirin. Demlenen pilavı kıyılmış dereotuyla birlikte nazikçe karıştırın.

## Servis

İç pilavı kuzu, hindi ya da tavuk etlerinin yanında servis edin. Kalıba bastırıp ters çevirerek şık bir sunum yapabilirsiniz. Dolma içi olarak kullanacaksanız pirinci yarı pişirip dolmanın içinde pişmeye bırakın.

${NOT_TARIF}`,
    faq: [
      { q: "İç pilav ciğersiz yapılır mı?", a: "Evet. Ciğersiz iç pilav da fıstık, kuş üzümü ve baharatlarla çok lezzetli olur." },
      { q: "İç pilav neden lapa olur?", a: "Pirinç yeterince yıkanmadığında ya da fazla su eklendiğinde lapalaşır." },
      { q: "İç pilava hangi baharatlar konur?", a: "Yenibahar, tarçın ve karabiber en yaygın baharatlardır. Şeker de tatlı ve tuzlu dengeyi kurar." },
    ],
    services: MUTFAK,
    related: ["dugun-pilavi-tarifi", "perde-pilavi-tarifi", "bayram-ikramlari"],
  },
  {
    slug: "perde-pilavi-tarifi",
    title: "Perde Pilavı Tarifi: Siirt'in Düğün Pilavı",
    metaTitle: "Perde Pilavı Tarifi: Siirt Usulü Hamur Kaplı Tavuklu Pilav",
    description: "Perde pilavı nasıl yapılır? Tavuklu, bademli iç pilavı hazırlama, ince hamurla kubbe kalıbı kaplama, fırında pişirme ve ters çevirerek servis için tarif.",
    audience: "cift",
    keywords: ["perde pilavı tarifi", "siirt perde pilavı", "düğün pilavı", "hamur kaplı pilav", "tavuklu pilav"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hamurdan bir perdenin altında saklanan, Siirt'in düğün pilavı.",
    body: `Perde pilavı, Siirt mutfağından gelen, tavuklu ve bademli pilavın ince bir hamur perdesinin içinde fırınlanmasıyla yapılan özel bir yemektir. Geleneksel olarak düğünlerde pişirilir ve evlenecek çiftlere bereket dilemenin bir simgesi olarak görülür. Hamurun altındaki pilav, kesildiğinde sofrada büyük bir sürpriz yaratır.

## Malzemeler (6-8 kişilik)

- Hamur için: 2 su bardağı un, yarım su bardağı yoğurt, yarım su bardağı tereyağı, 1 yumurta, bir tutam tuz
- Pilav için: 2 su bardağı baldo pirinç, 1 tavuk göğsü ya da birkaç but, yarım su bardağı badem, 3 yemek kaşığı tereyağı, 3 su bardağı tavuk suyu
- Baharatlar: karabiber, yenibahar, tarçın, tuz
- Kalıp için: tereyağı ve kabuğu soyulmuş badem

## Tavuk ve pilav

Tavuğu haşlayıp didikleyin, suyunu saklayın. Pirinci ılık tuzlu suda bekletip yıkayın. Tereyağında bademleri hafifçe kavurun, pirinci ekleyip birkaç dakika çevirin. Didiklenmiş tavuğu, baharatları ve tavuk suyunu ekleyip pirinç suyunu çekene kadar pişirin. Pilav tamamen pişmemeli; fırında pişmeye devam edecektir.

## Hamur

Un, yoğurt, eritilmiş tereyağı, yumurta ve tuzu yoğurarak yumuşak bir hamur elde edin. Hamuru kısa süre dinlendirin. Hamurun üçte ikisini büyük, üçte birini küçük bir yaprak hâlinde açın.

## Perdeyi kurma

1. Derin, kubbe şeklinde bir kâseyi ya da kalıbı tereyağıyla bolca yağlayın.
2. Kalıbın tabanına kabuğu soyulmuş bademleri dizin; bunlar ters çevrildiğinde üstte görünecektir.
3. Büyük hamur yaprağını kalıba, kenarlardan taşacak şekilde yerleştirin.
4. Pilavı hamurun içine doldurun ve hafifçe bastırın.
5. Küçük hamur yaprağını üzerine kapatın, taşan kenarları içe kıvırarak iyice kapatın.

## Pişirme

Önceden ısıtılmış fırında, hamur altın rengi alıp çıtırlaşana kadar pişirin. Fırından çıkardıktan sonra birkaç dakika dinlendirin, ardından servis tabağını kalıbın üzerine kapatıp dikkatlice ters çevirin.

## Düğün geleneği

Perde pilavı, Siirt'te düğünlerde ikram edilen ve yeni evli çifte bereket dilenen bir yemektir. Hamurun pilavı örten perdesi, evliliğin mahremiyetini, içindeki pilav ise bereketi simgeler. Kendi düğün sofranızda ya da kına gecenizde bu geleneği yaşatmak isterseniz catering firmanızla konuşabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Perde pilavı neden düğünlerde yapılır?", a: "Bereket ve mahremiyetin simgesi olarak düğünlerde ikram edildiği anlatılır." },
      { q: "Perde pilavı hamuru neden çatlar?", a: "Hamur çok ince açıldığında ya da kalıp yeterince yağlanmadığında çatlayabilir." },
      { q: "Perde pilavı önceden hazırlanabilir mi?", a: "Pilav ve hamur önceden hazırlanabilir. Kalıba yerleştirip fırına vermek servis gününe yakın yapılmalıdır." },
    ],
    services: MUTFAK,
    related: ["ic-pilav-tarifi", "dugun-pilavi-tarifi", "dugun-yemegi-menusu"],
  },
  {
    slug: "firik-pilavi-tarifi",
    title: "Firik Pilavı Tarifi: İsli Buğdayla Güneydoğu Pilavı",
    metaTitle: "Firik Pilavı Tarifi: Etli ya da Nohutlu Firik Pilavı",
    description: "Firik pilavı nasıl yapılır? Firiği yıkama ve ıslatma, tereyağı ve soğanla kavurma, et ya da nohutla pişirme ve demlendirerek tane tane servis.",
    audience: "cift",
    keywords: ["firik pilavı tarifi", "firik nasıl pişirilir", "isli buğday", "güneydoğu mutfağı", "bulgur alternatifi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Közlenmiş buğdayın isli aromasıyla Güneydoğu'nun firik pilavı.",
    body: `Firik, olgunlaşmadan hasat edilen buğday başaklarının közlenip kırılmasıyla elde edilen, kendine özgü isli bir aromaya sahip bir tahıldır. Güneydoğu mutfağında pilav olarak sıkça pişirilir. Bulgura benzer ama dumanlı tadı ve tanesi onu farklı kılar. Et yemeklerinin yanında çok yakışan, besleyici bir pilavdır.

## Malzemeler (4-6 kişilik)

- 2 su bardağı firik
- 1 kuru soğan
- 3 yemek kaşığı tereyağı
- 1 yemek kaşığı biber salçası (isteğe bağlı)
- Yarım su bardağı haşlanmış nohut ya da bir avuç kuşbaşı et
- 3,5 su bardağı sıcak et suyu ya da su
- Tuz, karabiber

## Firiği hazırlama

Firik içinde küçük taşlar ve kabuk parçaları bulunabilir. Geniş bir tepsiye yayarak ayıklayın. Ardından birkaç kez yıkayıp süzün. Daha yumuşak bir sonuç için yarım saat kadar ılık suda bekletebilirsiniz.

## Kavurma

1. Tereyağını tencerede eritip doğranmış soğanı kavurun.
2. Et kullanıyorsanız ekleyip suyunu çekene kadar kavurun ve az suyla yarı yumuşayana kadar pişirin.
3. Salçayı ekleyip kokusu çıkana kadar çevirin.
4. Süzülmüş firiği ekleyip birkaç dakika kavurun.

## Pişirme

Nohut ve sıcak et suyunu ekleyin, tuz ve karabiberle tatlandırın. Kaynamaya başlayınca ocağı kısın ve kapağı kapalı, firik suyunu çekene kadar pişirin. Firik, bulgura göre biraz daha uzun sürede pişer; gerekirse az sıcak su ekleyin.

## Demleme ve servis

Pilav suyunu çekince ocaktan alın, kapağın altına bir kâğıt havlu koyup on beş dakika demlendirin. Demlenen firiği çatalla kabartarak servis edin. Kuzu ve tavuk yemekleri, yoğurt ve közlenmiş sebzelerle çok iyi uyum sağlar.

## Firik nereden bulunur?

Firik, Güneydoğu Anadolu'da yaygın olarak üretilir. Büyük şehirlerde aktarlarda ve bazı marketlerin bakliyat reyonlarında bulunabilir. Serin ve kuru bir yerde, kapalı kapta saklanmalıdır.

## Püf noktaları

- Firiği kavururken tereyağını cömert kullanmak tanelerin birbirine yapışmasını önler.
- Üzerine kavrulmuş badem ya da çam fıstığı serpmek pilavı özel gün sofralarına taşır.

${NOT_TARIF}`,
    faq: [
      { q: "Firik ile bulgur farkı nedir?", a: "Firik olgunlaşmadan hasat edilen ve közlenen buğdaydan yapılır, bu yüzden isli bir aroması vardır. Bulgur ise olgun buğdayın haşlanıp kurutulmasıyla elde edilir." },
      { q: "Firik ıslatılmalı mı?", a: "Şart değildir ama ıslatmak pişme süresini kısaltır ve daha yumuşak bir sonuç verir." },
      { q: "Firik pilavı neyle servis edilir?", a: "Kuzu, tavuk, yoğurt ve közlenmiş sebzeler iyi eşlikçilerdir." },
    ],
    services: MUTFAK,
    related: ["bulgur-pilavi-tarifi", "mardin-balayi", "kuzu-incik-tarifi"],
  },
  {
    slug: "ev-yapimi-eriste-tarifi",
    title: "Ev Yapımı Erişte Tarifi: Yumurtalı Erişte Kesme ve Pişirme",
    metaTitle: "Ev Yapımı Erişte Tarifi: Hamur, Kesme, Kurutma ve Pişirme",
    description: "Evde erişte nasıl yapılır? Yumurtalı sert hamur, ince açma, kurutma ve kesme, saklama ve tereyağlı ya da cevizli erişte pişirme için adım adım tarif.",
    audience: "cift",
    keywords: ["ev yapımı erişte", "erişte tarifi", "yumurtalı erişte", "erişte nasıl pişirilir", "kışlık hazırlık"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kışlık hazırlıkların vazgeçilmezi: ev yapımı yumurtalı erişte.",
    body: `Ev yapımı erişte, Anadolu'da kışlık hazırlıkların vazgeçilmez bir parçasıdır. Yumurtalı hamurun ince açılıp kurutulması ve kesilmesiyle hazırlanır. Biraz emek ister ama bir kez yapıldığında aylarca saklanabilir. Tereyağında kavrulan bir tabak erişte, sade ama çok lezzetli bir yemektir.

## Malzemeler (yaklaşık 6 porsiyon)

- 3 su bardağı un
- 3 yumurta
- Yarım su bardağı süt ya da su
- 1 tatlı kaşığı tuz
- Pişirmek için: tereyağı, tuz, isteğe göre ceviz ya da peynir

## Hamur

Unu geniş bir kaba alın ve ortasını havuz gibi açın. Yumurtaları, sütü ve tuzu bu havuza ekleyin. Önce çatalla karıştırıp ardından elle yoğurarak sert ama pürüzsüz bir hamur elde edin. Erişte hamuru diğer hamurlardan daha sert olmalıdır. Hamuru streç filmle sarıp yarım saat dinlendirin.

## Açma ve kurutma

Hamuru birkaç parçaya bölün. Her parçayı unlu tezgâhta oklava ya da merdaneyle ince yufka hâlinde açın. Açılan yufkaları temiz bir bez ya da örtü üzerine serip yüzeyleri hafif kuruyana ama kırılacak hâle gelmeyene kadar bekletin. Bu, kesilirken yapışmalarını önler.

## Kesme

1. Hafif kurumuş yufkayı birkaç parça hâlinde kesin.
2. Parçaları üst üste koyup ince şeritler hâlinde kesin.
3. Şeritleri yeniden kısa parçalar hâlinde doğrayabilir ya da uzun bırakabilirsiniz.
4. Kesilen erişteleri bir örtü üzerine yayın ve tamamen kuruyana kadar, ara ara karıştırarak bekletin.

## Saklama

Tamamen kuruyan erişteyi bez torbalarda ya da hava almayan kavanozlarda, serin ve kuru bir yerde saklayın. Nem erişteyi bozar; tamamen kuruduğundan emin olun. Taze tüketmek isterseniz kurutmadan da pişirebilirsiniz; bu durumda pişme süresi kısalır.

## Pişirme

Erişteyi bol tuzlu kaynar suda yumuşayana kadar haşlayın ve süzün. Ayrı bir tavada tereyağını kızdırıp erişteyi ekleyin ve birkaç dakika çevirin. Üzerine dövülmüş ceviz ya da ufalanmış peynir serperek servis edin. Bazı bölgelerde erişte, haşlanmadan doğrudan tereyağında kavrulup su eklenerek pilav gibi pişirilir.

${NOT_TARIF}`,
    faq: [
      { q: "Erişte hamuru neden yapışır?", a: "Yufka yeterince kurumadan kesildiğinde yapışır. Hafif kurumasını bekleyin." },
      { q: "Ev yapımı erişte kaç ay saklanır?", a: "Tamamen kurutulup kuru bir yerde saklandığında uzun süre dayanır. Nemden uzak tutun." },
      { q: "Erişte nasıl pişirilir?", a: "Haşlanıp tereyağında kavrularak ya da doğrudan kavrulup su eklenerek pilav gibi pişirilebilir." },
    ],
    services: MUTFAK,
    related: ["manti-tarifi", "tarhana-corbasi-tarifi", "kiymali-makarna-tarifi"],
  },
  {
    slug: "kiymali-makarna-tarifi",
    title: "Kıymalı Makarna Tarifi: Domates Soslu Bolonez Usulü",
    metaTitle: "Kıymalı Makarna Tarifi: Bolonez Sos Nasıl Yapılır?",
    description: "Kıymalı makarna nasıl yapılır? Kıymayı kavurma, domates ve sebzeli bolonez usulü sos, makarnayı al dente haşlama, sosla birleştirme ve kaşarla servis.",
    audience: "cift",
    keywords: ["kıymalı makarna tarifi", "bolonez sos", "domates soslu makarna", "kolay akşam yemeği", "makarna sosu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hafta içi akşamlarının kurtarıcısı: domates soslu kıymalı makarna.",
    body: `Kıymalı makarna, hafta içi akşamlarının en pratik ve sevilen yemeklerinden biridir. İtalyan bolonez sosundan esinlenen bu tarif, kıymanın domates ve sebzelerle kısık ateşte pişirilmesiyle yoğun bir lezzet kazanır. Sosu fazla yapıp dondurarak yoğun günler için hazır yemek de oluşturabilirsiniz.

## Malzemeler (4 kişilik)

- 1 paket spagetti ya da kısa makarna
- Orta boy bir kâse dolusu kıyma
- 1 kuru soğan
- 1 havuç
- 2 diş sarımsak
- 2 yemek kaşığı domates salçası
- 3 domates ya da 1 kutu konserve doğranmış domates
- 2 yemek kaşığı zeytinyağı
- 1 tatlı kaşığı kekik ya da fesleğen
- Tuz, karabiber, pul biber
- Servis için kaşar ya da parmesan rendesi

## Sos

1. Zeytinyağını geniş bir tavada ısıtıp ince doğranmış soğanı ve rendelenmiş havucu kavurun.
2. Sarımsağı ekleyip kokusu çıkana kadar çevirin.
3. Kıymayı ekleyin ve suyunu salıp çekene kadar kavurun.
4. Salçayı ekleyip birkaç dakika kavurun.
5. Rendelenmiş ya da konserve domatesi ekleyin.
6. Kekik, tuz ve baharatları ilave edip kısık ateşte, ara ara karıştırarak sos koyulaşana kadar pişirin. Sos ne kadar uzun ve yavaş pişerse lezzeti o kadar derinleşir.

## Makarnayı haşlama

Makarnayı bol tuzlu kaynar suda, paketteki süreye göre hafif diri kalacak şekilde haşlayın. Süzmeden önce bir kepçe makarna suyunu ayırın. Makarnayı soğuk sudan geçirmeyin; yüzeyindeki nişasta sosun tutunmasını sağlar.

## Birleştirme

Süzülen makarnayı sos tavasına alın ve birlikte birkaç saniye karıştırın. Sos çok koyuysa ayırdığınız makarna suyundan biraz ekleyin. Bu yöntem sosun makarnayı eşit şekilde kaplamasını sağlar.

## Servis

Makarnayı tabaklara paylaştırın ve üzerine kaşar ya da parmesan rendesi serpin. Yanına yeşil salata koyun. Taze fesleğen yaprakları renk ve aroma katar.

## Sosu dondurmak

Bolonez sos dondurmaya çok uygundur. Fazla sosu porsiyonluk kaplara paylaştırıp dondurun. Yoğun bir günde yalnızca makarnayı haşlayıp donmuş sosu ısıtarak dakikalar içinde yemek hazırlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Bolonez sos ne kadar pişmeli?", a: "Kısık ateşte uzun süre pişirmek lezzeti derinleştirir. En az yarım saat önerilir." },
      { q: "Makarna soğuk sudan geçirilir mi?", a: "Sıcak servis edilecek makarnalarda geçirilmemelidir; nişasta sosun tutunmasını sağlar." },
      { q: "Kıymalı sos dondurulur mu?", a: "Evet. Porsiyonluk kaplarda dondurulup sonra ısıtılabilir." },
    ],
    services: MUTFAK,
    related: ["firin-makarna-tarifi", "yeni-evliler-icin-haftalik-yemek-plani", "ev-yapimi-eriste-tarifi"],
  },
];
