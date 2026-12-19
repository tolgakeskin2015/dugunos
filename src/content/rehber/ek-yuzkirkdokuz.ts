import type { Guide } from "./types";

/** 149. dalga: yeni evli mutfağı 2 — ezogelin çorbası, yayla çorbası, bulgur pilavı, İzmir köfte, fırında tavuk ve patates, fırın makarna, mantı, mücver. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
];

export const EK_YUZKIRKDOKUZ: Guide[] = [
  {
    slug: "ezogelin-corbasi-tarifi",
    title: "Ezogelin Çorbası Tarifi: Adını Bir Gelinden Alan Çorba",
    metaTitle: "Ezogelin Çorbası Tarifi: Bulgurlu ve Naneli Ezogelin",
    description: "Ezogelin çorbası nasıl yapılır? Kırmızı mercimek, bulgur ve pirinçle hazırlanan, naneli ve salçalı ezogelin tarifi; malzemeler, adım adım yapılışı.",
    audience: "cift",
    keywords: ["ezogelin çorbası tarifi", "ezogelin nasıl yapılır", "bulgurlu mercimek çorbası", "ezo gelin hikayesi", "kolay çorba tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Adını bir gelinin hikâyesinden aldığı anlatılan ezogelin çorbasının tarifi.",
    body: `Ezogelin çorbası, Türk mutfağının en sevilen çorbalarından biridir ve adını, Gaziantep yöresinde yaşadığı anlatılan Ezo adlı bir gelinin hikâyesinden aldığı rivayet edilir. Halk arasında anlatılan bu hikâye, çorbayı düğün ve gelin kültürüyle de buluşturur. Mercimek, bulgur ve pirincin bir araya geldiği bu çorba hem doyurucu hem de hazırlaması kolaydır.

## Malzemeler (6 kişilik)

- 1 su bardağı kırmızı mercimek
- 2 yemek kaşığı ince bulgur
- 1 yemek kaşığı pirinç
- 1 adet kuru soğan
- 1 yemek kaşığı domates salçası
- 1 tatlı kaşığı biber salçası
- 2 yemek kaşığı tereyağı ya da sıvı yağ
- 7–8 su bardağı sıcak su ya da et suyu
- 1 yemek kaşığı kuru nane
- 1 tatlı kaşığı pul biber
- Tuz, karabiber

## Yapılışı

1. Mercimek, bulgur ve pirinci birlikte yıkayıp süzün.
2. Tencerede yağı ısıtıp ince doğranmış soğanı kavurun.
3. Salçaları ekleyip kokusu çıkana kadar kavurun.
4. Mercimek, bulgur ve pirinci ekleyip birkaç dakika karıştırın.
5. Sıcak suyu ekleyin.
6. Kaynadıktan sonra kısık ateşte, ara ara karıştırarak bakliyatlar iyice yumuşayana kadar pişirin.
7. Tuz ve karabiberi ekleyin.

## Nane ve biber sosu

Ezogelinin karakteristik lezzeti nane ve pul biberden gelir. Küçük bir tavada tereyağını eritip nane ve pul biberi ekleyin, hafifçe kızdırın ve çorbanın üzerine gezdirin. Bazı evlerde nane doğrudan çorbaya pişirme sonunda eklenir.

## Blender gerekir mi?

Ezogelin genellikle blenderdan geçirilmeden, bulgur ve pirinç taneleri belirgin şekilde servis edilir. Daha pürüzsüz bir kıvam isteyenler kısa bir süre blenderdan geçirebilir.

## Kıvam

Çorba soğudukça koyulaşır. Isıtırken biraz sıcak su ekleyerek kıvamını açabilirsiniz.

## Servis

Limon dilimi ve taze ekmekle servis edin. Kış akşamlarında, hasta olduğunuzda ya da hafif bir öğün istediğinizde her zaman iyi gelen bir çorbadır.

## Çorbanın hikâyesi

Hikâyeye göre Ezo, güzelliğiyle bilinen ama evliliklerinde zorluklar yaşamış bir gelindi ve bu çorbayı kayınvalidesinin gönlünü kazanmak için yaptığı anlatılır. Rivayetin ayrıntıları kaynaktan kaynağa değişir. Bugün ise ezogelin, gelinlerin mutfağa adım attığında öğrendiği ilk çorbalardan biri olarak sevilmeye devam ediyor.

${NOT_TARIF}`,
    faq: [
      { q: "Ezogelin ile mercimek çorbası arasındaki fark nedir?", a: "Ezogelinde mercimeğin yanında bulgur ve pirinç bulunur, nane ve pul biber belirgindir. Mercimek çorbası daha pürüzsüz ve sadedir." },
      { q: "Ezogelin blenderdan geçirilir mi?", a: "Genellikle geçirilmez; bulgur ve pirinç taneleri belirgin kalır. Tercihe göre kısa süre blenderdan geçirilebilir." },
      { q: "Ezogelin adı nereden gelir?", a: "Halk arasında Gaziantep yöresinde yaşadığı anlatılan Ezo adlı bir gelinin hikâyesinden geldiği rivayet edilir." },
    ],
    services: MUTFAK,
    related: ["mercimek-corbasi-tarifi", "dugun-corbasi-tarifi", "yayla-corbasi-tarifi", "kayinvalide-ile-iliski"],
  },
  {
    slug: "yayla-corbasi-tarifi",
    title: "Yayla Çorbası Tarifi: Yoğurtlu ve Naneli, Kesilmeden",
    metaTitle: "Yayla Çorbası Tarifi: Kesilmeyen Yoğurtlu Çorba",
    description: "Yayla çorbası nasıl yapılır? Pirinç, yoğurt ve yumurta terbiyesiyle hazırlanan naneli yayla çorbası tarifi; kesilmemesi için püf noktaları.",
    audience: "cift",
    keywords: ["yayla çorbası tarifi", "yoğurtlu çorba", "yayla çorbası kesilmeden", "naneli yoğurt çorbası", "kolay çorba"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yoğurtlu ve naneli yayla çorbasını kesilmeden yapmanın püf noktaları.",
    body: `Yayla çorbası, yoğurdun hafif ekşiliği ve tereyağlı nanenin kokusuyla Türk mutfağının en ferah çorbalarından biridir. Hem kışın ısıtan hem de yazın hafif gelen bir lezzettir. Yapımında tek dikkat edilmesi gereken nokta, yoğurdun kesilmemesidir.

## Malzemeler (6 kişilik)

- Yarım su bardağı pirinç
- 6 su bardağı su ya da tavuk suyu
- 1,5 su bardağı yoğurt
- 1 adet yumurta sarısı
- 2 yemek kaşığı un
- Tuz

Üzeri için:
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı kuru nane

## Yapılışı

1. Pirinci yıkayıp süzün. Su ya da tavuk suyuyla birlikte tencereye alın ve pirinçler yumuşayana kadar pişirin.
2. Ayrı bir kâsede yoğurt, yumurta sarısı ve unu pürüzsüz olana kadar çırpın. Bu karışım terbiyedir.
3. Tencereden birkaç kepçe sıcak suyu terbiyeye yavaş yavaş ekleyerek karıştırın. Bu, terbiyenin ısısını çorbaya yaklaştırır.
4. Ilınan terbiyeyi sürekli karıştırarak tencereye ekleyin.
5. Çorbayı kısık ateşte, sürekli karıştırarak kaynamaya getirin.
6. Kaynadıktan sonra birkaç dakika daha pişirip tuzunu ekleyin.

## Kesilmemesi için püf noktaları

- Yoğurdu doğrudan kaynar çorbaya eklemeyin; önce sıcak suyla ılıtın.
- Terbiyeye un eklemek yoğurdun kesilmesini önler.
- Terbiye eklendikten sonra kaynayana kadar sürekli aynı yöne karıştırın.
- Tuzu en sonda ekleyin; tuz yoğurdun kesilmesini kolaylaştırabilir.

## Kıvam

Çorba çok koyu olursa sıcak su ekleyerek açabilirsiniz. Daha koyu isteyenler pirinç miktarını biraz artırabilir.

## Tereyağlı nane

Servis öncesi tereyağını küçük bir tavada eritin, kuru naneyi ekleyip hafifçe kızdırın. Çorbanın üzerine gezdirin. Nanenin kokusu yayla çorbasının en belirgin özelliğidir.

## Servis

Sıcak servis edin. Yanına taze ekmek ve limon iyi gider. Bazı evlerde pirinç yerine buğday ya da nohut da kullanılır.

## Hafif bir öğün

Yayla çorbası, ağır yemeklerden sonra hafif bir akşam yemeği ya da hasta olduğunuzda iyi gelen bir çorba olarak sevilir. Haftalık yemek planınızda yer verebileceğiniz pratik bir tariftir.

${NOT_TARIF}`,
    faq: [
      { q: "Yayla çorbası neden kesilir?", a: "Yoğurt doğrudan kaynar çorbaya eklendiğinde ya da karıştırılmadan kaynatıldığında kesilebilir. Terbiyeyi önce ılıtın ve sürekli karıştırın." },
      { q: "Yayla çorbasına un eklemek şart mı?", a: "Şart değildir, ancak un yoğurdun kesilmesini önlemeye yardımcı olur." },
      { q: "Yayla çorbası tavuk suyuyla yapılır mı?", a: "Evet. Tavuk suyu çorbaya daha zengin bir lezzet katar." },
    ],
    services: MUTFAK,
    related: ["ezogelin-corbasi-tarifi", "mercimek-corbasi-tarifi", "dugun-corbasi-tarifi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "bulgur-pilavi-tarifi",
    title: "Bulgur Pilavı Tarifi: Domatesli ve Biberli Tane Tane",
    metaTitle: "Bulgur Pilavı Tarifi: Domatesli Tane Tane Bulgur Pilavı",
    description: "Tane tane bulgur pilavı nasıl yapılır? Pilavlık bulgur seçimi, domates ve biberle kavurma, su oranı, demleme ve yanında ne yenir.",
    audience: "cift",
    keywords: ["bulgur pilavı tarifi", "domatesli bulgur pilavı", "tane tane bulgur pilavı", "bulgur pilavı nasıl yapılır", "ekonomik yemek tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Pirinç pilavına lezzetli ve doyurucu bir alternatif bulgur pilavı tarifi.",
    body: `Bulgur pilavı, pirinç pilavına göre daha doyurucu ve lifli bir alternatiftir. Domates ve biberle hazırlandığında renkli ve lezzetli bir yan yemek olur. Kuru fasulye, etli nohut, tavuk sote ve köftenin yanına çok yakışır.

## Malzemeler (4–6 kişilik)

- 2 su bardağı pilavlık iri bulgur
- 1 adet kuru soğan
- 2 adet sivri biber
- 1 adet domates ya da 1 yemek kaşığı domates salçası
- 1 tatlı kaşığı biber salçası (isteğe bağlı)
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı sıvı yağ
- 3,5 su bardağı sıcak su ya da et suyu
- Tuz, karabiber

## Bulgur seçimi

Pilav için iri ya da pilavlık bulgur kullanılır. İnce köftelik bulgur pilavın lapa olmasına yol açar. Bulguru pişirmeden önce yıkayıp süzmek isteğe bağlıdır; birçok evde yıkamadan kullanılır.

## Yapılışı

1. Tencerede tereyağı ve sıvı yağı eritin.
2. İnce doğranmış soğanı ekleyip pembeleşene kadar kavurun.
3. Doğranmış biberleri ekleyip yumuşayana kadar kavurun.
4. Rendelenmiş domates ya da salçaları ekleyip birkaç dakika pişirin.
5. Bulguru ekleyin ve tanelerin her yanı yağlanana kadar karıştırarak kavurun.
6. Sıcak suyu, tuzu ve karabiberi ekleyin.
7. Kaynadıktan sonra kısık ateşte, kapağı kapalı olarak suyunu çekene kadar pişirin.
8. Ocaktan alın, kapağın altına bir kâğıt havlu koyup demlenmeye bırakın.

## Su oranı

Bulgur pilavında su miktarı bulgurun türüne göre değişir. Genel olarak bulgurun bir buçuk ila iki katı su kullanılır. İlk denemede ölçünüzü not alarak bir sonraki pilavınızda ayarlayabilirsiniz.

## Demleme

Demleme, bulgurun tanelerinin açılmasını ve yumuşak kalmasını sağlar. Servis etmeden önce pilavı çatalla hafifçe havalandırın.

## Varyasyonlar

- **Şehriyeli bulgur pilavı:** Bulgurdan önce bir avuç arpa şehriyeyi tereyağında kavurun.
- **Nohutlu bulgur pilavı:** Haşlanmış nohut ekleyin.
- **Etli bulgur pilavı:** Kuşbaşı et ile hazırlayarak tek başına doyurucu bir yemek elde edin.

## Servis

Bulgur pilavını cacık, ayran ya da yoğurtla servis edin. Ekonomik ve besleyici olduğu için yeni evlilerin haftalık menüsünde sık yer alabilecek bir tariftir.

${NOT_TARIF}`,
    faq: [
      { q: "Bulgur pilavı neden lapa olur?", a: "İnce bulgur kullanmak, fazla su eklemek ya da demleme sırasında kapağı açmak pilavın lapa olmasına yol açabilir." },
      { q: "Bulgur pilavı için hangi bulgur kullanılır?", a: "Pilavlık iri bulgur kullanılır. İnce köftelik bulgur pilava uygun değildir." },
      { q: "Bulgur pilavında su oranı nedir?", a: "Bulgurun türüne göre değişir; genellikle bulgurun bir buçuk ila iki katı su kullanılır." },
    ],
    services: MUTFAK,
    related: ["dugun-pilavi-tarifi", "kuru-fasulye-tarifi", "tavuk-sote-tarifi", "etli-nohut-tarifi"],
  },
  {
    slug: "izmir-kofte-tarifi",
    title: "İzmir Köfte Tarifi: Fırında Patatesli ve Biberli Köfte",
    metaTitle: "İzmir Köfte Tarifi: Fırında Patatesli Köfte Nasıl Yapılır?",
    description: "Fırında İzmir köfte nasıl yapılır? Köfte harcı, patatesleri hazırlama, köfte ve patatesi önceden pişirme, domates sosu, fırınlama ve servis.",
    audience: "cift",
    keywords: ["izmir köfte tarifi", "fırında izmir köfte", "patatesli köfte", "fırında köfte", "misafir yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Fırında patates ve biberle pişen klasik İzmir köfte tarifi.",
    body: `İzmir köfte, köfte, patates, biber ve domates sosunun fırında buluştuğu klasik bir ev yemeğidir. Hem aile sofralarında hem de misafir davetlerinde sevilen bu yemek, tek bir tepside tam bir öğün sunar.

## Malzemeler (4–6 kişilik)

Köfte için:
- Orta boy bir kâse dolusu kıyma
- 1 adet kuru soğan (rendelenmiş)
- 1 dilim bayat ekmek içi
- 1 adet yumurta
- 2 diş sarımsak
- Kimyon, karabiber, tuz
- Kıyılmış maydanoz

Fırın için:
- 3–4 adet orta boy patates
- 3–4 adet sivri biber
- 2 adet domates

Sos için:
- 1 yemek kaşığı domates salçası
- 1,5 su bardağı sıcak su
- 1 yemek kaşığı sıvı yağ
- Tuz

## Köfte harcı

Tüm köfte malzemelerini geniş bir kapta iyice yoğurun. Harcı buzdolabında bir süre dinlendirmek köftelerin şekil almasını kolaylaştırır. Ardından harçtan parmak şeklinde uzun köfteler hazırlayın.

## Ön pişirme

1. Patatesleri soyup elma dilim şeklinde doğrayın.
2. Patatesleri az yağda ya da fırında hafifçe kızartın. Tamamen pişmeleri gerekmez.
3. Köfteleri tavada ya da fırında her tarafı hafifçe renk alana kadar pişirin.

Ön pişirme, köftelerin fırında dağılmasını ve patateslerin geç pişmesini önler.

## Fırınlama

1. Köfte ve patatesleri fırın kabına sırayla dizin.
2. Aralarına biberleri ve domates dilimlerini yerleştirin.
3. Salçayı sıcak su, yağ ve tuzla karıştırıp sos hazırlayın ve kabın üzerine gezdirin.
4. Önceden ısıtılmış orta ısılı fırında patatesler tamamen pişene ve sos hafif çekene kadar pişirin.

## Servis

İzmir köfte, pilav ya da bulgur pilavıyla servis edilir. Yanına cacık ya da çoban salata çok yakışır.

## Önceden hazırlama

Köfte harcını bir gün önceden hazırlayıp buzdolabında saklayabilirsiniz. Misafir günü ön pişirme ve fırınlama adımları kısa sürede tamamlanır.

## Hafif versiyon

Köfte ve patatesleri kızartmak yerine fırında ön pişirmeye tabi tutarak daha hafif bir İzmir köfte elde edebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "İzmir köfte neden dağılır?", a: "Köfteler ön pişirme yapılmadan fırına verilirse sosun içinde dağılabilir. Köfteleri önce hafifçe pişirin." },
      { q: "İzmir köftede patatesler neden geç pişer?", a: "Patatesleri önceden hafifçe kızartmak ya da fırınlamak, fırında eşit pişmelerini sağlar." },
      { q: "İzmir köfte önceden hazırlanabilir mi?", a: "Köfte harcını bir gün önceden hazırlayabilirsiniz. Fırınlamayı servis günü yapmak en iyi sonucu verir." },
    ],
    services: MUTFAK,
    related: ["karniyarik-tarifi", "bulgur-pilavi-tarifi", "firin-ve-ocak-secimi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "firinda-tavuk-ve-patates-tarifi",
    title: "Fırında Tavuk ve Patates Tarifi: Tek Tepside Kolay Akşam Yemeği",
    metaTitle: "Fırında Tavuk ve Patates: Soslu ve Kıtır Tarif",
    description: "Fırında tavuk ve patates nasıl yapılır? Tavuk baget ya da but için sos hazırlama, marine etme, patates ve sebzeleri dizme, fırın ısısı ve süresi.",
    audience: "cift",
    keywords: ["fırında tavuk ve patates", "fırında tavuk baget", "soslu fırın tavuk", "tek tepside yemek", "kolay akşam yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hazırlaması kolay, bulaşığı az tek tepside fırın tavuk ve patates tarifi.",
    body: `Fırında tavuk ve patates, hazırlaması kolay, bulaşığı az ve herkesin sevdiği bir akşam yemeğidir. Malzemeleri tepsiye dizip fırına vermek yeterlidir. Çalışan çiftler için hafta içi akşamlarının kurtarıcı tariflerinden biridir.

## Malzemeler (4 kişilik)

- 8 adet tavuk baget ya da 4 adet tavuk but
- 4 adet orta boy patates
- 1 adet kuru soğan
- 2 adet biber
- Birkaç diş sarımsak

Sos için:
- 3 yemek kaşığı zeytinyağı
- 1 yemek kaşığı domates salçası
- 1 tatlı kaşığı biber salçası (isteğe bağlı)
- 1 tatlı kaşığı kekik
- 1 tatlı kaşığı pul biber
- 1 tatlı kaşığı toz kırmızı biber
- Tuz, karabiber
- Yarım limonun suyu

## Marine etme

Sos malzemelerini bir kâsede karıştırın. Tavukları sosla iyice ovun ve mümkünse buzdolabında bir süre bekletin. Marine süresi uzadıkça tavuk daha lezzetli ve yumuşak olur. Akşam yemeği için sabahtan marine etmek pratik bir yöntemdir.

## Sebze hazırlığı

Patatesleri soyup elma dilim şeklinde doğrayın. Soğanı iri parçalara, biberleri şeritlere bölün. Sebzeleri kalan sosla ya da biraz zeytinyağı, tuz ve baharatla harmanlayın.

## Fırınlama

1. Fırın tepsisine sebzeleri yayın.
2. Tavukları sebzelerin üzerine ya da aralarına yerleştirin.
3. İsterseniz tepsinin dibine yarım çay bardağı sıcak su ekleyin; bu sebzelerin kurumasını önler.
4. Tepsinin üzerini alüminyum folyo ile kapatıp önceden ısıtılmış fırında pişirmeye başlayın.
5. Tavuklar pişmeye yaklaştığında folyoyu kaldırın ve üzerleri kızarana kadar pişirmeye devam edin.

## Tavuğun pişip pişmediğini anlamak

Tavuğun en kalın yerine bıçakla dokunduğunuzda çıkan su berrak olmalı, içinde pembe kısım kalmamalıdır. Tavuğun tamamen pişmesi gıda güvenliği açısından önemlidir.

## Servis

Fırından çıkan tavuk ve patatesleri tepside ya da servis tabağında sunun. Yanına yoğurt, cacık ya da yeşil salata iyi gider.

## Varyasyonlar

Patates yerine havuç, kabak ve tatlı patates gibi farklı sebzeler kullanabilirsiniz. Hardal ve bal karışımı sos, tavuğa tatlımsı ve farklı bir lezzet katar.

${NOT_TARIF}`,
    faq: [
      { q: "Fırında tavuk neden kuru olur?", a: "Marine edilmeden ya da folyosuz uzun süre pişirilen tavuk kuruyabilir. Marine etmek ve başta folyo kullanmak sulu kalmasını sağlar." },
      { q: "Tavuğun piştiği nasıl anlaşılır?", a: "En kalın yerinden çıkan su berrak olmalı ve içinde pembe kısım kalmamalıdır." },
      { q: "Tavuk ne kadar marine edilmeli?", a: "Kısa bir süre bile lezzet katar, ancak birkaç saat buzdolabında bekletmek daha iyi sonuç verir." },
    ],
    services: MUTFAK,
    related: ["tavuk-sote-tarifi", "firin-kaplari-secimi", "firin-ve-ocak-secimi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "firin-makarna-tarifi",
    title: "Fırın Makarna Tarifi: Beşamel Soslu ve Peynirli",
    metaTitle: "Fırın Makarna Tarifi: Beşamel Soslu Peynirli Makarna",
    description: "Beşamel soslu fırın makarna nasıl yapılır? Makarnayı haşlama, beşamel sos hazırlama, peynirle katlama, fırınlama ve dilimleme.",
    audience: "cift",
    keywords: ["fırın makarna tarifi", "beşamel soslu makarna", "peynirli fırın makarna", "kalabalık için yemek", "kolay makarna tarifi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kalabalık sofraların ve çocukların sevdiği beşamel soslu fırın makarna tarifi.",
    body: `Fırın makarna, beşamel sosu ve üzerindeki kızarmış peyniriyle hem çocukların hem yetişkinlerin sevdiği bir yemektir. Önceden hazırlanabilmesi ve kalabalığa yetmesi nedeniyle aile buluşmalarında ve misafir sofralarında sıkça tercih edilir.

## Malzemeler (6 kişilik)

- 1 paket kalem ya da burgu makarna
- 1 su bardağı rendelenmiş kaşar peyniri
- Yarım su bardağı ufalanmış beyaz peynir (isteğe bağlı)

Beşamel sos için:
- 3 yemek kaşığı tereyağı
- 3 yemek kaşığı un
- 4 su bardağı süt
- Tuz, karabiber
- Bir tutam muskat (isteğe bağlı)

## Makarnayı haşlama

Makarnayı bol tuzlu kaynar suda, paket üzerindeki süreden biraz daha kısa haşlayın. Makarna fırında pişmeye devam edeceği için tam pişmemesi gerekir. Süzdükten sonra üzerine biraz yağ ekleyip karıştırın; bu yapışmasını önler.

## Beşamel sos

1. Tereyağını tencerede eritin.
2. Unu ekleyip kokusu çıkana kadar kısık ateşte kavurun. Un yanmamalı, sadece hafif renk almalıdır.
3. Sütü azar azar, sürekli çırparak ekleyin. Sütü bir anda eklemek topaklanmaya yol açar.
4. Sos koyulaşana kadar karıştırarak pişirin.
5. Tuz, karabiber ve muskatı ekleyip ocaktan alın.

## Katlama ve fırınlama

1. Haşlanmış makarnayı beşamel sosun yarısıyla karıştırın.
2. İsterseniz beyaz peyniri bu aşamada ekleyin.
3. Karışımı yağlanmış bir fırın kabına yayın.
4. Kalan beşamel sosu üzerine dökün.
5. Rendelenmiş kaşarı serpin.
6. Önceden ısıtılmış fırında üzeri altın rengi alana kadar pişirin.

## Dilimleme

Fırın makarnayı fırından çıkar çıkmaz kesmek dağılmasına yol açar. Birkaç dakika dinlendirip öyle dilimlemek düzgün kareler elde etmenizi sağlar.

## Varyasyonlar

- **Kıymalı fırın makarna:** Makarna katmanlarının arasına kavrulmuş kıymalı sos ekleyin.
- **Tavuklu fırın makarna:** Didiklenmiş haşlanmış tavuk ekleyin.
- **Sebzeli fırın makarna:** Mantar, bezelye ya da ıspanak ekleyin.

## Önceden hazırlama

Fırın makarnayı fırınlamadan önce hazırlayıp buzdolabında bekletebilirsiniz. Misafir geldiğinde yalnızca fırınlamanız yeterlidir.

${NOT_TARIF}`,
    faq: [
      { q: "Beşamel sos neden topaklanır?", a: "Süt bir anda eklendiğinde topaklanma olur. Sütü azar azar ve sürekli çırparak eklemek pürüzsüz bir sos sağlar." },
      { q: "Fırın makarna için makarna tam haşlanır mı?", a: "Hayır. Fırında pişmeye devam edeceği için paket süresinden biraz daha kısa haşlanmalıdır." },
      { q: "Fırın makarna önceden hazırlanabilir mi?", a: "Evet. Fırınlamadan önce hazırlayıp buzdolabında bekletebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["dugunde-cocuk-menusu", "yeni-evliler-icin-haftalik-yemek-plani", "firin-kaplari-secimi", "izmir-kofte-tarifi"],
  },
  {
    slug: "manti-tarifi",
    title: "Mantı Tarifi: Evde Ev Mantısı Nasıl Yapılır?",
    metaTitle: "Ev Mantısı Tarifi: Hamurdan Servise Adım Adım Mantı",
    description: "Evde mantı nasıl yapılır? Mantı hamuru, kıymalı iç harç, açma ve kesme, kapatma teknikleri, haşlama, sarımsaklı yoğurt ve tereyağlı sos.",
    audience: "cift",
    keywords: ["mantı tarifi", "ev mantısı", "mantı hamuru nasıl yapılır", "kayseri mantısı", "mantı dondurma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Biraz emek isteyen ama birlikte yapıldığında keyifli olan ev mantısı tarifi.",
    body: `Mantı, Anadolu'nun en sevilen hamur işlerinden biridir. Hazırlaması emek ister, ama birlikte yapıldığında keyifli bir mutfak etkinliğine dönüşür. Bazı yörelerde gelin adaylarının mantı yapma becerisinin sohbet konusu olduğu da anlatılır. Bir kez öğrendiğinizde, dondurucuda saklayarak dilediğiniz zaman pratik bir yemek elde edebilirsiniz.

## Malzemeler (4–6 kişilik)

Hamur için:
- 3 su bardağı un
- 1 adet yumurta
- 1 tatlı kaşığı tuz
- Yaklaşık 1 su bardağı ılık su

İç harç için:
- Küçük bir kâse kıyma
- 1 adet küçük kuru soğan (rendelenmiş)
- Tuz, karabiber

Sos için:
- 2 su bardağı yoğurt
- 2 diş sarımsak
- 2 yemek kaşığı tereyağı
- 1 tatlı kaşığı domates salçası (isteğe bağlı)
- Pul biber, kuru nane

## Hamur

Un, yumurta ve tuzu karıştırıp ılık suyu azar azar ekleyerek sert ama esnek bir hamur yoğurun. Hamuru üzeri örtülü olarak bir süre dinlendirin. Dinlenen hamur daha kolay açılır.

## İç harç

Kıyma, rendelenmiş soğan, tuz ve karabiberi iyice yoğurun. Harcın çok sulu olmaması için soğanın suyunu hafifçe sıkabilirsiniz.

## Açma ve kesme

Hamuru bezelere ayırın ve oklavayla ya da makarna makinesiyle ince açın. Açtığınız hamuru küçük kareler halinde kesin. Karelerin küçüklüğü mantının inceliğini belirler.

## Kapatma

Her karenin ortasına nohut büyüklüğünde iç harç koyun. Karşılıklı köşeleri birleştirerek bohça şeklinde kapatın. Kapatılan mantıları unlanmış bir tepsiye aralıklı dizin.

## Haşlama

Bol tuzlu kaynar suda mantıları yüzeye çıkana kadar ve hamuru yumuşayana kadar haşlayın. Süzerek servis tabaklarına alın.

## Sos

Yoğurdu ezilmiş sarımsakla karıştırın. Tereyağını eritip isteğe göre salça ve pul biberi ekleyin. Mantının üzerine önce sarımsaklı yoğurdu, ardından tereyağlı sosu gezdirin. Üzerine kuru nane serpin.

## Dondurma

Kapatılmış mantıları tepsiye aralıklı dizip dondurucuya koyun. Donduktan sonra poşetlere alarak saklayın. Dondurulmuş mantıyı çözdürmeden doğrudan kaynar suya atarak haşlayabilirsiniz.

## Birlikte mantı yapmak

Mantı yapmak, kalabalık bir aile ya da çift için güzel bir ortak etkinliktir. Biri hamuru açarken diğeri iç harcı koyabilir. Hafta sonu birlikte yapılan mantı, hafta içi akşamları için de hazır bir yemek demektir.

${NOT_TARIF}`,
    faq: [
      { q: "Mantı hamuru nasıl olmalı?", a: "Sert ama esnek bir hamur olmalıdır. Dinlendirmek hamurun kolay açılmasını sağlar." },
      { q: "Mantı dondurulur mu?", a: "Evet. Kapatılan mantıları tepsiye dizip dondurduktan sonra poşetlerde saklayabilirsiniz." },
      { q: "Dondurulmuş mantı nasıl haşlanır?", a: "Çözdürmeden doğrudan kaynar tuzlu suya atarak haşlayabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["evde-birlikte-yemek-yapmak", "derin-dondurucu-secimi", "yeni-evliler-icin-mutfaga-baslangic", "yoresel-dugun-yemekleri"],
  },
  {
    slug: "mucver-tarifi",
    title: "Mücver Tarifi: Kabaklı ve Dereotlu, Tavada ya da Fırında",
    metaTitle: "Mücver Tarifi: Dağılmayan Kabak Mücveri Nasıl Yapılır?",
    description: "Kabak mücveri nasıl yapılır? Kabağın suyunu alma, dereotu ve peynirli harç, tavada kızartma ve fırında hafif mücver seçenekleri.",
    audience: "cift",
    keywords: ["mücver tarifi", "kabak mücveri", "fırında mücver", "dağılmayan mücver", "kabak yemekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kabaklı ve dereotlu, dağılmayan mücver tarifi ve fırında hafif versiyonu.",
    body: `Mücver, kabağın en sevilen hallerinden biridir. Dereotu ve peynirle zenginleşen harcı, dışı kıtır içi yumuşak bir lezzet sunar. Hem ana yemek hem meze hem de kahvaltılık olarak servis edilebilir. Vejetaryen misafirler için de güzel bir seçenektir.

## Malzemeler (4 kişilik)

- 3 adet orta boy kabak
- 2 adet yumurta
- Yarım su bardağı un
- Yarım su bardağı ufalanmış beyaz peynir
- 3–4 dal yeşil soğan
- Yarım demet dereotu
- Birkaç dal taze nane (isteğe bağlı)
- 1 çay kaşığı kabartma tozu
- Tuz, karabiber, pul biber
- Kızartmak için sıvı yağ

## Kabağın suyunu alma

Mücverin dağılmaması için en önemli adım kabağın suyunu iyice almaktır. Kabakları rendeleyin, üzerine biraz tuz serpip bir süre bekletin. Ardından avuçlarınızla ya da temiz bir tülbentle iyice sıkarak suyunu çıkarın.

## Harç

1. Suyu alınmış kabakları geniş bir kaba alın.
2. Yumurtaları, ufalanmış peyniri ve ince kıyılmış yeşillikleri ekleyin.
3. Un ve kabartma tozunu ekleyin.
4. Tuz ve baharatları ilave edip karıştırın. Peynir tuzlu olduğu için tuzu az kullanın.
5. Harç kaşıkla alındığında akmamalı, şeklini korumalıdır. Çok sulu ise biraz daha un ekleyin.

## Tavada mücver

Tavada sıvı yağı ısıtın. Harçtan kaşıkla alıp tavaya dökün ve hafifçe bastırarak yassılaştırın. Her iki yüzü altın rengi alana kadar orta ateşte kızartın. Kızaran mücverleri kâğıt havlu üzerine alın.

## Fırında mücver

Daha hafif bir versiyon için harcı yağlı kâğıt serili bir tepsiye kaşıkla küçük porsiyonlar halinde dizin ya da yağlanmış bir fırın kabına yayın. Önceden ısıtılmış fırında üzeri kızarana kadar pişirin. Fırında mücver kızartma kadar kıtır olmasa da hafif ve lezzetlidir.

## Dağılmaması için

- Kabağın suyunu iyice sıkın.
- Yağın yeterince sıcak olmasını bekleyin.
- Mücveri ilk yüzü iyice kızarmadan çevirmeyin.

## Servis

Mücveri sarımsaklı yoğurtla servis edin. Kahvaltı sofralarında, misafir mezelerinde ya da hafif bir akşam yemeğinde güzel bir seçenektir.

${NOT_TARIF}`,
    faq: [
      { q: "Mücver neden dağılır?", a: "Kabağın suyu iyice alınmazsa ya da yağ yeterince sıcak değilse mücver dağılabilir." },
      { q: "Mücver fırında yapılır mı?", a: "Evet. Harcı tepsiye ya da fırın kabına yayarak daha hafif bir mücver hazırlayabilirsiniz." },
      { q: "Mücverin yanına ne gider?", a: "Sarımsaklı yoğurt mücverin en klasik eşlikçisidir." },
    ],
    services: MUTFAK,
    related: ["zeytinyagli-taze-fasulye-tarifi", "menemen-tarifi", "kahvalti-sofrasi-hazirlama", "tava-seti-secimi"],
  },
];
