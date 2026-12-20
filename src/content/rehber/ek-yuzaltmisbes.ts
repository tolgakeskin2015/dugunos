import type { Guide } from "./types";

/** 165. dalga: reçel ve kış hazırlığı — çilek, vişne, kayısı, ayva, incir reçeli, portakal marmelatı, karışık, salatalık ve lahana turşusu, domates ve biber salçası, domates kurutma. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISBES: Guide[] = [
  {
    slug: "cilek-receli-tarifi",
    title: "Çilek Reçeli Tarifi: Tane Tane Ev Reçeli",
    metaTitle: "Çilek Reçeli Tarifi: Taneleri Dağılmayan Ev Reçeli",
    description: "Evde tane tane çilek reçeli nasıl yapılır? Çileği şekerle bekletme, köpüğünü alma, kıvam kontrolü, limon suyunun görevi ve kavanozda saklama püf noktaları.",
    audience: "cift",
    keywords: ["çilek reçeli tarifi", "tane tane çilek reçeli", "ev yapımı reçel", "çilek reçeli nasıl yapılır", "kahvaltılık reçel"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvaltı sofrasının yıldızı: taneleri bütün kalan ev yapımı çilek reçeli.",
    body: `Çilek reçeli, Türk kahvaltı sofralarının en sevilen tatlarından biridir. Mevsiminde, kokulu ve olgun çileklerle yapılan ev reçeli, hazır ürünlerin veremeyeceği bir tazelik taşır. Yeni evli çiftler için ilk kışlık hazırlığına çilek reçeliyle başlamak hem kolay hem keyiflidir. Püf noktası, çileklerin dağılmadan şekerini çekmesini sağlamaktır.

## Malzemeler (3-4 orta kavanoz)

- 6 su bardağı küçük ve olgun çilek
- 4 su bardağı toz şeker
- Yarım limonun suyu
- 1 su bardağı su (isteğe bağlı, çilek çok sulu değilse)

## Çileği seçme ve hazırlama

Küçük, sert ve kokulu çilekler reçelde bütün kalır. Çok iri ve sulu çilekler pişerken dağılabilir. Çilekleri yapraklarını koparmadan önce yıkayın; yaprağı önce koparırsanız içine su çekerler. Yıkadıktan sonra süzün ve yapraklarını ayıklayın. Büyük olanları ikiye bölebilirsiniz.

## Şekerle bekletme

1. Çilekleri geniş bir tencereye alın ve üzerine şekeri serpin.
2. Tencereyi hafifçe sallayarak şekerin dağılmasını sağlayın; kaşıkla karıştırmayın.
3. Ağzını kapatıp birkaç saat ya da bir gece bekletin.

Bu bekleme sırasında çilekler suyunu bırakır ve şekeri emer. Böylece pişerken daha az dağılır ve rengi canlı kalır.

## Pişirme

1. Tencereyi orta ateşe alın ve kaynamaya bırakın.
2. Kaynamaya başlayınca yüzeyde oluşan köpüğü bir kaşıkla alın.
3. Ateşi kısın ve reçeli ara ara tencereyi sallayarak pişirin.
4. Kıvamına gelmeye yakın limon suyunu ekleyin.

Limon suyu hem rengi korur hem de reçelin şekerlenmesini önlemeye yardımcı olur.

## Kıvam kontrolü

Soğuk bir tabağa bir damla reçel damlatın. Damla yayılmadan duruyor ve parmakla ittiğinizde yüzeyi kırışıyorsa reçel kıvamındadır. Reçelin sıcakken biraz sulu görünmesi normaldir; soğudukça koyulaşır. Fazla pişirilen reçel soğuyunca sertleşir ve şekerlenir.

## Kavanoz ve saklama

Reçel kavanozlarını kullanmadan önce sıcak sabunlu suyla yıkayın, iyice durulayın ve fırında ya da kaynar suda bekleterek sterilize edin. Kapakların iç contası sağlam ve paslanmamış olmalıdır. Reçeli sıcakken kavanozlara ağız kısmına bir parmak boşluk kalacak şekilde doldurun, kapağı sıkıca kapatıp ters çevirin ve soğumaya bırakın. Serin, karanlık bir kilerde saklayın; açılan kavanozu buzdolabına koyun. Yüzeyinde küf, köpürme, ekşi koku ya da kabarmış kapak görürseniz reçeli tüketmeyin.

## Servis ve kullanım

Çilek reçelini kahvaltıda tereyağı ve kaymakla, krepin ya da pankekin üzerinde ya da kekin arasında kullanabilirsiniz. Küçük kavanozlarda hazırlanıp kurdeleyle süslenen ev reçeli, yeni ev ziyaretlerinde ya da düğün sonrası teşekkür hediyesi olarak samimi bir ikramdır.

${NOT_TARIF}`,
    faq: [
      { q: "Çilek reçeli neden dağılır?", a: "Çilekler çok iri ve sulu olduğunda ya da pişerken kaşıkla karıştırıldığında dağılır. Tencereyi sallamak yeterlidir." },
      { q: "Reçel neden şekerlenir?", a: "Fazla pişirmek ya da limon suyu eklememek şekerlenmeye neden olabilir." },
      { q: "Çilek reçeli kaç ay saklanır?", a: "Doğru sterilize edilmiş kapalı kavanozda serin ve karanlık yerde birkaç ay saklanabilir. Açıldıktan sonra buzdolabında tutun." },
    ],
    services: MUTFAK,
    related: ["kahvalti-sofrasi-hazirlama", "yeni-evde-kislik-hazirlik", "kiler-ve-erzak-dolabi-duzeni"],
  },
  {
    slug: "visne-receli-tarifi",
    title: "Vişne Reçeli Tarifi: Çekirdeksiz Ev Usulü",
    metaTitle: "Vişne Reçeli Tarifi: Çekirdek Çıkarma ve Kıvam Rehberi",
    description: "Ev usulü vişne reçeli nasıl yapılır? Vişnenin çekirdeğini çıkarma yöntemleri, şekerle bekletme, köpük alma, kıvam testi ve reçel şurubunu değerlendirme önerileri.",
    audience: "cift",
    keywords: ["vişne reçeli tarifi", "çekirdeksiz vişne reçeli", "ev yapımı vişne reçeli", "vişne reçeli nasıl yapılır", "yaz reçelleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ekşi ve tatlının dengesi: koyu kırmızı vişne reçeli.",
    body: `Vişne reçeli, ekşimsi tadı ve koyu kırmızı rengiyle reçeller arasında ayrı bir yere sahiptir. Yaz başında kısa bir süre bulunan taze vişneyle yapılır ve kış boyunca kahvaltı sofrasına yaz tadı taşır. En zahmetli kısmı çekirdeklerin çıkarılmasıdır; bunun için birkaç pratik yöntem işinizi kolaylaştırır.

## Malzemeler (3-4 orta kavanoz)

- 6 su bardağı taze vişne
- 4 su bardağı toz şeker
- Yarım limonun suyu

## Çekirdek çıkarma

Vişneleri yıkayıp saplarını ayıklayın. Çekirdekleri çıkarmak için vişne çekirdeği çıkarma aleti, ucu yuvarlak bir saç tokası ya da bir pipet kullanabilirsiniz. Pipeti vişnenin sap tarafından bastırdığınızda çekirdek diğer taraftan çıkar. Bu işlemi bir kâsenin üzerinde yapın, böylece akan suyu da tencereye ekleyebilirsiniz. Eldiven giymek ellerinizin boyanmasını önler.

## Şekerle bekletme

Çekirdeği çıkmış vişneleri tencereye alın, şekeri üzerine katman katman serpin. Ağzını kapatıp bir gece bekletin. Sabah vişnelerin bol su saldığını ve şekerin büyük kısmının eridiğini göreceksiniz. Bu şurup reçelin temelini oluşturur.

## Pişirme

1. Tencereyi orta ateşe alın ve şeker tamamen eriyene kadar ara ara sallayın.
2. Kaynamaya başlayınca köpüğünü alın.
3. Ateşi kısarak pişirmeye devam edin.
4. Şurup koyulaşmaya başladığında limon suyunu ekleyin ve birkaç dakika daha pişirin.

Vişne reçelinde şurup bol olabilir; meyveler kıvama geldiğinde şurubun biraz akışkan kalması sorun değildir.

## Kıvam testi

Soğuk bir tabağa bir damla şurup damlatın ve birkaç saniye bekleyin. Damla yayılmıyor ve hafifçe jöle gibi duruyorsa reçel hazırdır. Soğudukça biraz daha koyulaşacağını unutmayın.

## Kavanoz ve saklama

Reçel kavanozlarını kullanmadan önce sıcak sabunlu suyla yıkayın, iyice durulayın ve fırında ya da kaynar suda bekleterek sterilize edin. Kapakların iç contası sağlam ve paslanmamış olmalıdır. Reçeli sıcakken kavanozlara ağız kısmına bir parmak boşluk kalacak şekilde doldurun, kapağı sıkıca kapatıp ters çevirin ve soğumaya bırakın. Serin, karanlık bir kilerde saklayın; açılan kavanozu buzdolabına koyun. Yüzeyinde küf, köpürme, ekşi koku ya da kabarmış kapak görürseniz reçeli tüketmeyin.

## Şurubu değerlendirme

Reçelden artan şurubu ayrı bir şişede saklayıp soğuk su ile karıştırarak vişne şerbeti yapabilirsiniz. Ayrıca sütlaç, muhallebi ya da dondurmanın üzerine gezdirmek için de idealdir. Vişne reçeli, peynirli tatlıların ve cheesecake gibi pastaların üzerinde de çok yakışır.

${NOT_TARIF}`,
    faq: [
      { q: "Vişne reçeli çekirdekli yapılabilir mi?", a: "Yapılabilir, ancak servis ederken dikkat gerekir. Çekirdeksiz reçel daha pratik tüketilir." },
      { q: "Vişne reçeli neden sulu kalır?", a: "Yeterince pişirilmemiş olabilir. Kıvam testini yapın; soğudukça koyulaştığını da hesaba katın." },
      { q: "Donmuş vişneyle reçel yapılır mı?", a: "Yapılabilir. Vişneleri çözdürüp sularıyla birlikte kullanın." },
    ],
    services: MUTFAK,
    related: ["cilek-receli-tarifi", "cheesecake-tarifi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "kayisi-receli-tarifi",
    title: "Kayısı Reçeli Tarifi: Parlak ve Kokulu Ev Reçeli",
    metaTitle: "Kayısı Reçeli Tarifi: Ev Usulü Kayısı Reçeli Nasıl Yapılır?",
    description: "Ev usulü kayısı reçeli nasıl yapılır? Kayısı seçimi, ikiye bölüp şekerle bekletme, köpük alma, kıvam kontrolü, badem ekleme seçeneği ve saklama ipuçları.",
    audience: "cift",
    keywords: ["kayısı reçeli tarifi", "ev yapımı kayısı reçeli", "kayısı reçeli nasıl yapılır", "bademli kayısı reçeli", "yaz reçeli"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Altın renginde, mis kokulu ev yapımı kayısı reçeli.",
    body: `Kayısı reçeli, altın sarısı rengi ve hafif mayhoş tadıyla kahvaltı sofralarının klasiklerindendir. Yazın en bol kayısı zamanında yapılır ve kışın kahvaltıya güneşli bir renk katar. Pasta ve tart yapımında da çok kullanılır. Kayısının olgunluğu ve doğru pişirme süresi, reçelin hem rengini hem kıvamını belirler.

## Malzemeler (3-4 orta kavanoz)

- 6 su bardağı olgun ama sert kayısı
- 4 su bardağı toz şeker
- Yarım limonun suyu
- İsteğe göre bir avuç çiğ badem içi

## Kayısı seçimi

Reçel için olgun, kokulu ama ezilmemiş kayısılar seçin. Çok yumuşak kayısılar pişerken dağılır ve reçel marmelata dönüşür. Kayısıları yıkayıp ikiye bölün ve çekirdeklerini çıkarın. Büyük olanları dörde bölebilirsiniz.

## Şekerle bekletme

Kayısıları kesik yüzleri yukarı gelecek şekilde tencereye dizin ve her katın arasına şeker serpin. Ağzını kapatıp bir gece bekletin. Kayısılar suyunu bırakır ve şekeri emer. Bu bekleme, meyvelerin pişerken dağılmamasını sağlar.

## Pişirme

1. Tencereyi orta ateşe alıp şekerin erimesini bekleyin.
2. Kaynamaya başlayınca köpüğünü dikkatle alın.
3. Ateşi kısın ve tencereyi ara ara sallayarak pişirin.
4. Kıvama yaklaştığında limon suyunu ve isterseniz badem içlerini ekleyin.
5. Birkaç dakika daha pişirip ocaktan alın.

Kayısı reçeli fazla pişerse rengi koyulaşır ve tadı karamelleşir. Rengi parlak turuncu kalırken ocaktan almak en iyisidir.

## Bademli versiyon

Badem içlerini önce sıcak suda bekletip kabuklarını soyabilirsiniz. Reçelin son birkaç dakikasında eklenen badem, hafif bir çıtırlık ve aroma katar. Bazı bölgelerde kayısı çekirdeğinin içi de kullanılır; ancak acı kayısı çekirdeği tüketimi önerilmez, bu nedenle tatlı badem tercih edin.

## Kavanoz ve saklama

Reçel kavanozlarını kullanmadan önce sıcak sabunlu suyla yıkayın, iyice durulayın ve fırında ya da kaynar suda bekleterek sterilize edin. Kapakların iç contası sağlam ve paslanmamış olmalıdır. Reçeli sıcakken kavanozlara ağız kısmına bir parmak boşluk kalacak şekilde doldurun, kapağı sıkıca kapatıp ters çevirin ve soğumaya bırakın. Serin, karanlık bir kilerde saklayın; açılan kavanozu buzdolabına koyun. Yüzeyinde küf, köpürme, ekşi koku ya da kabarmış kapak görürseniz reçeli tüketmeyin.

## Pasta ve tatlılarda kullanım

Kayısı reçeli, tart ve turtaların üzerine parlaklık vermek için biraz suyla ısıtılıp fırçayla sürülebilir. Kekin arasına, kurabiyelerin ortasına ya da yoğurdun üzerine eklemek de çok lezzetlidir. Ev davetlerinde peynir tabağının yanında da şık bir eşlikçi olur.

${NOT_TARIF}`,
    faq: [
      { q: "Kayısı reçeli neden koyulaşır ve kararır?", a: "Fazla pişirildiğinde şeker karamelleşir ve renk koyulaşır." },
      { q: "Kayısı kabuğu soyulur mu?", a: "Genellikle soyulmaz. Kabuk reçele renk ve doku katar." },
      { q: "Kuru kayısıyla reçel yapılır mı?", a: "Yapılabilir. Kuru kayısıyı önce suda bekletip yumuşatmak gerekir." },
    ],
    services: MUTFAK,
    related: ["cilek-receli-tarifi", "elmali-turta-tarifi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "ayva-receli-tarifi",
    title: "Ayva Reçeli Tarifi: Kırmızı Renkli Rendelenmiş Ayva",
    metaTitle: "Ayva Reçeli Tarifi: Renkli ve Kıvamlı Ev Usulü Ayva Reçeli",
    description: "Ev usulü ayva reçeli nasıl yapılır? Ayvayı rendeleme ya da doğrama, çekirdeklerin kıvam veren görevi, kırmızı rengi elde etme, pişirme ve saklama ipuçları.",
    audience: "cift",
    keywords: ["ayva reçeli tarifi", "rendelenmiş ayva reçeli", "ayva reçeli nasıl yapılır", "kırmızı ayva reçeli", "kış reçeli"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sonbaharın kokusu: rengi kızıla dönen ayva reçeli.",
    body: `Ayva reçeli, sonbaharın en karakteristik reçelidir. Pişerken açık sarıdan kızıl pembeye dönen rengi ve kendine has kokusuyla mutfağı doldurur. Ayva doğal olarak kıvam veren bir meyve olduğundan reçeli kolay koyulaşır. Rendelenmiş ya da ince dilimlenmiş olarak yapılabilir.

## Malzemeler (3-4 orta kavanoz)

- 3 büyük ayva
- 4 su bardağı toz şeker
- 3 su bardağı su
- Yarım limonun suyu
- Ayva çekirdekleri (tülbente sarılmış)
- İsteğe göre 2-3 karanfil

## Ayvayı hazırlama

Ayvaların tüylerini bir bezle silerek temizleyin ve yıkayın. Kabuklarını soyun, ortasındaki çekirdekli kısmı çıkarın. Çekirdekleri atmayın; bir tülbente sarıp bağlayın. Ayvayı iri delikli rendeyle rendeleyin ya da ince kibrit çöpü şeklinde doğrayın. Kararmaması için rendelediğiniz ayvayı limonlu suyun içinde bekletin.

## Pişirme

1. Su ve şekeri tencereye alıp şeker eriyene kadar karıştırın.
2. Süzülmüş ayvaları ve tülbente sarılı çekirdekleri ekleyin.
3. Kaynamaya başlayınca köpüğünü alın ve ateşi kısın.
4. Ağzı yarı açık şekilde, ayvalar yumuşayıp renk alana kadar pişirin.
5. Son birkaç dakikada limon suyunu ekleyin ve çekirdek kesesini çıkarın.

## Rengin sırrı

Ayvanın kırmızıya dönmesi, uzun ve kısık ateşte pişirilmesiyle ilgilidir. Tencerenin kapağını bir süre kapalı tutmak rengin koyulaşmasına yardımcı olur. Çekirdekler hem rengi hem kıvamı destekler. Acele edip yüksek ateşte pişirirseniz reçel sarı kalabilir ve kıvamı erken gelir.

## Kıvam

Ayva çekirdeklerindeki doğal jöle reçelin kolay kıvam almasını sağlar. Soğuk tabak testiyle kontrol edin; damla yayılmıyorsa ocaktan alın. Ayva reçeli soğudukça belirgin şekilde koyulaşır, bu nedenle biraz akışkanken almak daha iyidir.

## Kavanoz ve saklama

Reçel kavanozlarını kullanmadan önce sıcak sabunlu suyla yıkayın, iyice durulayın ve fırında ya da kaynar suda bekleterek sterilize edin. Kapakların iç contası sağlam ve paslanmamış olmalıdır. Reçeli sıcakken kavanozlara ağız kısmına bir parmak boşluk kalacak şekilde doldurun, kapağı sıkıca kapatıp ters çevirin ve soğumaya bırakın. Serin, karanlık bir kilerde saklayın; açılan kavanozu buzdolabına koyun. Yüzeyinde küf, köpürme, ekşi koku ya da kabarmış kapak görürseniz reçeli tüketmeyin.

## Servis

Ayva reçeli kahvaltıda kaymakla, tahinle ya da peynirle çok uyumludur. Ayva tatlısının yanında ya da sade bir kekin üzerinde de kullanılabilir. Karanfil eklenmiş ayva reçeli kış sofralarında hoş bir koku bırakır.

${NOT_TARIF}`,
    faq: [
      { q: "Ayva reçeli neden kırmızı olmaz?", a: "Yüksek ateşte kısa süre pişirmek rengin açık kalmasına neden olur. Kısık ateşte uzun pişirin." },
      { q: "Ayva çekirdeği ne işe yarar?", a: "Çekirdekler doğal kıvam verir ve rengin koyulaşmasına yardımcı olur." },
      { q: "Ayva rendelenir mi doğranır mı?", a: "İkisi de olur. Rendelenmiş ayva daha yumuşak, doğranmış ayva daha belirgin bir doku verir." },
    ],
    services: MUTFAK,
    related: ["ayva-tatlisi-tarifi", "cilek-receli-tarifi", "yeni-evde-kislik-hazirlik"],
  },
  {
    slug: "incir-receli-tarifi",
    title: "İncir Reçeli Tarifi: Taze ve Kuru İncirle",
    metaTitle: "İncir Reçeli Tarifi: Taze İncir ve Kuru İncir Reçeli",
    description: "İncir reçeli nasıl yapılır? Taze yeşil ve mor incirle bütün ya da doğranmış reçel, kuru incir versiyonu, kabuk soyma, kıvam, ceviz ekleme ve saklama ipuçları.",
    audience: "cift",
    keywords: ["incir reçeli tarifi", "taze incir reçeli", "kuru incir reçeli", "bütün incir reçeli", "cevizli incir reçeli"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz sonunun tatlı hediyesi: ev yapımı incir reçeli.",
    body: `İncir reçeli, Ege ve Akdeniz mutfağının sevilen reçellerindendir. Taze incirle yapıldığında yumuşak ve bal gibi, kuru incirle yapıldığında daha yoğun ve çıtır çekirdekli bir lezzet verir. Peynirle eşleşmesi özellikle uyumludur. Taze incirin bulunmadığı aylarda kuru incirle de rahatlıkla hazırlanabilir.

## Malzemeler (3 orta kavanoz)

- 15-20 adet küçük taze incir ya da 2 su bardağı kuru incir
- 3 su bardağı toz şeker
- 2 su bardağı su
- Yarım limonun suyu
- İsteğe göre bir avuç ceviz içi

## Taze incir hazırlama

Reçel için küçük ve tam olgunlaşmamış, sert incirler bütün kalır. Olgun ve yumuşak incirler ise doğranarak yapılan reçel için uygundur. İncirleri yıkayıp saplarını kısaltın. Kabuklarını soymak isterseniz ince bir bıçakla dikkatle soyabilirsiniz; yeşil incirlerde kabuk genellikle bırakılır.

## Kuru incir hazırlama

Kuru incirlerin saplarını kesin ve birkaç saat ılık suda bekletin. Yumuşayan incirleri dörde bölün. Islatma suyunu şurup için kullanabilirsiniz. Kuru incir reçeli daha kısa sürede kıvama gelir.

## Pişirme

1. Su ve şekeri kaynatıp şurup hazırlayın.
2. İncirleri şuruba ekleyin ve kaynamaya başlayınca köpüğünü alın.
3. Ateşi kısın ve incirler şurubu çekip parlak bir görünüm alana kadar pişirin.
4. Son birkaç dakikada limon suyunu ve isterseniz ceviz içini ekleyin.

Bütün incir reçelinde incirleri bir gece şurupta bekletip ertesi gün kısa süre daha pişirmek, şurubun incirin içine iyice işlemesini sağlar.

## Kıvam

İncir doğal olarak yoğun bir meyvedir. Şurup soğuk tabakta yayılmadan duruyorsa reçel hazırdır. Fazla pişirilmiş incir reçeli soğuyunca sertleşebilir.

## Kavanoz ve saklama

Reçel kavanozlarını kullanmadan önce sıcak sabunlu suyla yıkayın, iyice durulayın ve fırında ya da kaynar suda bekleterek sterilize edin. Kapakların iç contası sağlam ve paslanmamış olmalıdır. Reçeli sıcakken kavanozlara ağız kısmına bir parmak boşluk kalacak şekilde doldurun, kapağı sıkıca kapatıp ters çevirin ve soğumaya bırakın. Serin, karanlık bir kilerde saklayın; açılan kavanozu buzdolabına koyun. Yüzeyinde küf, köpürme, ekşi koku ya da kabarmış kapak görürseniz reçeli tüketmeyin.

## Peynir tabağında incir reçeli

İncir reçeli, beyaz peynir, keçi peyniri ve olgun kaşarla çok iyi eşleşir. Ev davetlerinde peynir tabağının yanında küçük bir kâsede sunabilirsiniz. Ceviz eklenmiş incir reçeli, kahvaltının yanı sıra akşam çayına da güzel bir eşlikçidir.

${NOT_TARIF}`,
    faq: [
      { q: "İncir reçeli kabuklu yapılır mı?", a: "Yeşil ve küçük incirlerde kabuk genellikle bırakılır. Kalın kabuklu mor incirlerde soyabilirsiniz." },
      { q: "Kuru incir reçeli taze incirden farklı mı?", a: "Kuru incir daha yoğun ve tatlı, taze incir daha yumuşak ve sulu bir reçel verir." },
      { q: "İncir reçeline ne eklenir?", a: "Ceviz, badem, karanfil ya da limon kabuğu sık kullanılan eklemelerdir." },
    ],
    services: MUTFAK,
    related: ["cilek-receli-tarifi", "kahvalti-sofrasi-hazirlama", "muhammara-tarifi"],
  },
  {
    slug: "portakal-marmelati-tarifi",
    title: "Portakal Marmelatı Tarifi: Kabuklu Ev Marmelatı",
    metaTitle: "Portakal Marmelatı Tarifi: Acılığı Alınmış Kabuklu Marmelat",
    description: "Ev yapımı portakal marmelatı nasıl yapılır? Kabuğun acılığını alma, ince doğrama, posalı ve posasız seçenekler, kıvam testi ve kış aylarında saklama önerileri.",
    audience: "cift",
    keywords: ["portakal marmelatı tarifi", "portakal reçeli", "kabuklu portakal marmelatı", "turunç reçeli", "kış reçelleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış güneşi kavanozda: kabuklu ev yapımı portakal marmelatı.",
    body: `Portakal marmelatı, kışın en bol bulunan meyvesinden yapılan, hafif acımsı ve ferah bir sürülebilir reçeldir. Kabuğun ince doğranıp acılığının alınması, marmelatın lezzetini belirleyen en önemli adımdır. Kış aylarında kahvaltı sofrasına renk katar ve kek ile kurabiyelerde de sıkça kullanılır.

## Malzemeler (3 orta kavanoz)

- 4 büyük portakal
- 1 limon
- 3 su bardağı toz şeker
- 3 su bardağı su

## Portakalları seçme

Kabuğu ince, parlak ve ilaçsız olduğundan emin olduğunuz portakalları tercih edin; çünkü kabuk da marmelata girecek. Portakalları ılık suda iyice ovarak yıkayın. Turunç kullanmak isterseniz daha acımsı ve aromatik bir marmelat elde edersiniz.

## Acılığı alma

1. Portakalları bütün halde bir tencereye koyup üzerini geçecek kadar su ekleyin.
2. Kaynamaya başladıktan sonra birkaç dakika haşlayın ve suyunu dökün.
3. Bu işlemi iki üç kez tekrarlayın.

Haşlama, kabuğun acı tadını büyük ölçüde azaltır ve kabuğu yumuşatır. Acılığı seviyorsanız haşlama sayısını azaltabilirsiniz.

## Doğrama

Haşlanmış portakalları ikiye kesip çekirdeklerini çıkarın. Çekirdekleri bir tülbente sarın; doğal kıvam verirler. Portakalları kabuğuyla birlikte ince şeritler halinde doğrayın ya da daha pürüzsüz bir marmelat için rondodan geçirin.

## Pişirme

1. Doğranmış portakalları, limon suyunu, suyu ve çekirdek kesesini tencereye alın.
2. Kaynamaya başlayınca şekeri ekleyip eriyene kadar karıştırın.
3. Ateşi kısın ve dibi tutmaması için ara ara karıştırarak pişirin.
4. Kabuklar şeffaflaşıp marmelat koyulaştığında soğuk tabak testi yapın.
5. Kıvam geldiğinde çekirdek kesesini çıkarıp ocaktan alın.

## Kavanoz ve saklama

Reçel kavanozlarını kullanmadan önce sıcak sabunlu suyla yıkayın, iyice durulayın ve fırında ya da kaynar suda bekleterek sterilize edin. Kapakların iç contası sağlam ve paslanmamış olmalıdır. Reçeli sıcakken kavanozlara ağız kısmına bir parmak boşluk kalacak şekilde doldurun, kapağı sıkıca kapatıp ters çevirin ve soğumaya bırakın. Serin, karanlık bir kilerde saklayın; açılan kavanozu buzdolabına koyun. Yüzeyinde küf, köpürme, ekşi koku ya da kabarmış kapak görürseniz reçeli tüketmeyin.

## Kullanım önerileri

Portakal marmelatı kahvaltıda tereyağlı ekmeğin üzerine, kekin içine ya da kurabiyelerin ortasına kullanılabilir. Biraz ısıtılıp fırında tavuk ya da ördek için sos olarak da kullanılır. Kış düğünlerinin ve yılbaşı davetlerinin ev hediyeleri arasında da şık durur.

${NOT_TARIF}`,
    faq: [
      { q: "Portakal marmelatı neden acı olur?", a: "Kabuk yeterince haşlanmazsa acılık kalır. Haşlama işlemini birkaç kez tekrarlayın." },
      { q: "Marmelat ile reçel farkı nedir?", a: "Marmelat genellikle narenciyeden, kabukla birlikte yapılan daha pürüzsüz bir reçeldir." },
      { q: "Mandalina ile yapılır mı?", a: "Yapılabilir. Mandalina kabuğu daha ince olduğu için daha az haşlama gerekir." },
    ],
    services: MUTFAK,
    related: ["cilek-receli-tarifi", "havuclu-kek-tarifi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "karisik-tursu-tarifi",
    title: "Karışık Turşu Tarifi: Ev Usulü Çıtır Turşu",
    metaTitle: "Karışık Turşu Tarifi: Çıtır Kalan Ev Turşusu Nasıl Kurulur?",
    description: "Ev usulü karışık turşu nasıl kurulur? Sebze seçimi, salamura oranı, sirke ve tuz dengesi, çıtır kalma püf noktaları, kavanoza yerleştirme ve hazır olma süresi.",
    audience: "cift",
    keywords: ["karışık turşu tarifi", "ev turşusu nasıl kurulur", "çıtır turşu", "turşu salamurası", "kışlık turşu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış sofralarının vazgeçilmezi: çıtır çıtır ev usulü karışık turşu.",
    body: `Turşu, Türk mutfağında kış hazırlığının simgesidir. Sonbaharda kurulan karışık turşu, kış boyunca etli yemeklerin, kuru fasulyenin ve pilavın yanında sofraya gelir. Ev turşusunun çıtır kalması; taze sebzeye, doğru salamuraya ve sebzelerin havayla temas etmemesine bağlıdır.

## Malzemeler (2 büyük kavanoz)

- Küçük salatalık, yeşil domates, biber, havuç ve karnabahar (kavanozları dolduracak kadar)
- Birkaç diş sarımsak
- Birkaç dal dereotu ya da kereviz yaprağı
- 4 su bardağı su
- 1 su bardağı üzüm ya da elma sirkesi
- 2 yemek kaşığı kaya tuzu
- 1 tatlı kaşığı toz şeker (isteğe bağlı)
- Birkaç nohut tanesi (isteğe bağlı)

## Sebze seçimi

Turşu için taze, sert ve lekesiz sebzeler seçin. Salatalıkların küçük ve çekirdeksiz olması çıtırlığı artırır. Yeşil domatesler sert olmalıdır. Biberlerin saplarını kısaltıp birkaç yerinden çatalla delin; böylece salamura içine işler. Havuçları kalın dilimleyin, karnabaharı küçük çiçeklere ayırın.

## Salamura hazırlama

Suyu bir tencerede kaynatıp ılımaya bırakın. Kaya tuzunu ve isterseniz şekeri ekleyip eritin. Sirkeyi su ılıdıktan sonra ekleyin. Turşu için iyotsuz kaya tuzu kullanmak önemlidir; iyotlu sofra tuzu salamurayı bulandırabilir ve sebzeleri yumuşatabilir.

## Kavanoza yerleştirme

1. Kavanozun dibine sarımsak ve dereotu koyun.
2. Sebzeleri sıkıca, aralarında boşluk kalmayacak şekilde yerleştirin.
3. Arada birkaç nohut tanesi ekleyebilirsiniz; bazı ustalar fermantasyonu desteklediğini söyler.
4. Ilık salamurayı sebzelerin tamamen üzerini örtecek şekilde dökün.
5. Kapağı sıkıca kapatın.

## Çıtırlığın sırrı

Sebzelerin taze olması, salamuranın sıcak değil ılık dökülmesi ve sebzelerin sıkı dizilmesi çıtırlığı artırır. Asma ya da vişne yaprağı eklemek de bazı yörelerde çıtırlık için kullanılan geleneksel bir yöntemdir.

## Güvenli saklama

Turşu kavanozlarını iyice yıkayıp kurulayın. Sebzeler salamuranın altında kalmalıdır; havayla temas eden kısımlar yumuşar ve bozulur. Bunun için sebzelerin üzerine temiz bir taş ya da küçük bir tabak koyabilirsiniz. Turşuyu ilk günlerde ılık bir ortamda, ardından serin bir yerde bekletin. Salamurada koyu renkli küf, kötü koku ya da yapışkan bir kıvam görürseniz turşuyu tüketmeyin. Açılan kavanozu buzdolabında saklayın.

## Ne zaman hazır olur?

Karışık turşu ortam sıcaklığına bağlı olarak genellikle birkaç hafta içinde hazır olur. Sebzelerin rengi solmaya başladığında ve tadı ekşimsi bir hal aldığında bir tane deneyerek kontrol edin. Turşu suyunu da atmayın; soğuk olarak içilebilir ya da başka turşular için kullanılabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Turşu neden yumuşar?", a: "Bayat sebze, iyotlu tuz, sıcak salamura ya da havayla temas eden sebzeler yumuşamaya neden olur." },
      { q: "Turşuya şeker konur mu?", a: "Az miktar şeker isteğe bağlıdır; ekşiliği dengeler." },
      { q: "Turşu suyu bulanık olur mu?", a: "Fermantasyon sırasında hafif bulanıklık normaldir. Kötü koku ya da koyu küf varsa tüketmeyin." },
    ],
    services: MUTFAK,
    related: ["yeni-evde-kislik-hazirlik", "kiler-ve-erzak-dolabi-duzeni", "kuru-fasulye-tarifi"],
  },
  {
    slug: "salatalik-tursusu-tarifi",
    title: "Salatalık Turşusu Tarifi: Kornişon ve Ev Usulü",
    metaTitle: "Salatalık Turşusu Tarifi: Çıtır Kornişon Turşu Nasıl Yapılır?",
    description: "Ev usulü salatalık ve kornişon turşusu nasıl yapılır? Sirkeli ve limonlu salamura, dereotu ve sarımsak, çıtır kalma yöntemleri, kavanoz düzeni ve bekleme süresi.",
    audience: "cift",
    keywords: ["salatalık turşusu tarifi", "kornişon turşu", "ev yapımı salatalık turşusu", "çıtır salatalık turşusu", "dereotlu turşu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sandviçlerin ve kahvaltının çıtır eşlikçisi: ev yapımı salatalık turşusu.",
    body: `Salatalık turşusu, en kolay kurulan ve en sevilen turşulardandır. Küçük kornişon salatalıklarla yapıldığında çıtır çıtır olur ve sandviçlerden kahvaltı tabağına, hamburgerden pilavın yanına kadar her yere yakışır. Dereotu ve sarımsakla kurulan klasik versiyonu, yeni başlayanlar için ideal bir ilk turşudur.

## Malzemeler (2 orta kavanoz)

- Kavanozları dolduracak kadar küçük kornişon salatalık
- 4-5 diş sarımsak
- Birkaç dal taze dereotu
- 3 su bardağı su
- 1 su bardağı üzüm sirkesi
- 1,5 yemek kaşığı kaya tuzu
- Birkaç tane karabiber (isteğe bağlı)
- 1-2 adet kuru acı biber (isteğe bağlı)

## Salatalık hazırlama

Salatalıkları yıkayıp birkaç saat soğuk suda bekletin; bu sertleşmelerini sağlar. Uçlarını çok az keserek temizleyin; çiçek tarafının ucu yumuşatıcı enzimler içerebilir. İri salatalık kullanıyorsanız boyuna dörde bölebilirsiniz.

## Salamura

Suyu kaynatıp ılıtın, kaya tuzunu eritin ve sirkeyi ekleyin. Sirke miktarını damak zevkinize göre biraz artırıp azaltabilirsiniz. Daha hafif bir tat için sirkenin bir kısmı yerine limon suyu kullanılabilir. Salamuranın tadı biraz tuzlu ve ekşi olmalıdır.

## Kurulum

1. Kavanozun dibine sarımsak, dereotu ve baharatları yerleştirin.
2. Salatalıkları dik şekilde ve sıkıca dizin.
3. Üst kısma tekrar biraz dereotu koyun.
4. Ilık salamurayı salatalıkların üzerini tamamen kaplayacak şekilde dökün.
5. Kapağı kapatıp kavanozu serin bir yere kaldırın.

## Çıtır kalması için

Salatalıkları toplandıktan sonra en kısa sürede turşuya kurun. Soğuk suda bekletmek, iyotsuz tuz kullanmak ve sebzeleri sıkı dizmek çıtırlığı korur. Asma yaprağı ya da vişne yaprağı eklemek geleneksel bir yöntemdir.

## Güvenli saklama

Turşu kavanozlarını iyice yıkayıp kurulayın. Sebzeler salamuranın altında kalmalıdır; havayla temas eden kısımlar yumuşar ve bozulur. Bunun için sebzelerin üzerine temiz bir taş ya da küçük bir tabak koyabilirsiniz. Turşuyu ilk günlerde ılık bir ortamda, ardından serin bir yerde bekletin. Salamurada koyu renkli küf, kötü koku ya da yapışkan bir kıvam görürseniz turşuyu tüketmeyin. Açılan kavanozu buzdolabında saklayın.

## Hazır olma ve servis

Salatalık turşusu genellikle birkaç hafta içinde hazır olur. Yeşil rengi zeytin yeşiline döndüğünde deneyebilirsiniz. Kahvaltı tabaklarında, sandviçlerde, Rus salatasında ve patates salatasında kullanabilirsiniz. Turşu suyu da soğuk içecek olarak sevilir.

${NOT_TARIF}`,
    faq: [
      { q: "Salatalık turşusu kaç günde olur?", a: "Ortam sıcaklığına bağlı olarak genellikle birkaç hafta sürer." },
      { q: "Turşuya limon tuzu konur mu?", a: "Bazı tariflerde kullanılır, ancak sirke ve tuz tek başına yeterlidir." },
      { q: "Salatalık turşusu neden içi boş olur?", a: "Bekletilmiş ya da çok iri salatalıklarda içi boşalma görülebilir. Taze ve küçük salatalık kullanın." },
    ],
    services: MUTFAK,
    related: ["karisik-tursu-tarifi", "rus-salatasi-tarifi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "lahana-tursusu-tarifi",
    title: "Lahana Turşusu Tarifi: Beyaz ve Kırmızı Lahana",
    metaTitle: "Lahana Turşusu Tarifi: Ev Usulü Lahana Turşusu Nasıl Kurulur?",
    description: "Lahana turşusu nasıl kurulur? Beyaz ve kırmızı lahana seçimi, doğrama, tuzla ovma, salamura, sarma için yaprak turşusu ve fermantasyon sürecinde dikkat edilecekler.",
    audience: "cift",
    keywords: ["lahana turşusu tarifi", "kırmızı lahana turşusu", "sarmalık lahana turşusu", "ev usulü lahana turşusu", "kış turşusu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kışın en ferah turşusu: çıtır lahana turşusu ve sarmalık yaprak.",
    body: `Lahana turşusu, özellikle Karadeniz ve İç Anadolu'da kışın vazgeçilmezidir. Doğranmış lahanayla yapılan turşu yemeklerin yanında salata gibi tüketilirken, bütün yapraklarla kurulan turşu kış boyunca sarma yapımında kullanılır. Kırmızı lahana turşusu ise renkli görüntüsüyle sofraları canlandırır.

## Malzemeler (2 büyük kavanoz)

- 1 orta boy beyaz ya da kırmızı lahana
- 2-3 diş sarımsak
- 1 havuç (isteğe bağlı)
- 4 su bardağı su
- Yarım su bardağı sirke
- 2 yemek kaşığı kaya tuzu
- İsteğe göre birkaç tane karabiber

## Lahana seçimi

Sıkı, ağır ve yaprakları parlak lahanalar seçin. Dış yaprakları ayıklayın. Doğranmış turşu için lahanayı ince şeritler halinde kesin. Kırmızı lahana daha sert olduğu için daha ince doğranmalıdır. Havuç eklemek isterseniz ince rendeleyebilirsiniz.

## Doğranmış lahana turşusu

1. Doğradığınız lahanayı geniş bir kaba alın ve biraz tuzla hafifçe ovun.
2. Birkaç dakika bekleyince lahana suyunu bırakmaya başlar.
3. Lahanayı sarımsak ve havuçla birlikte kavanoza sıkıca bastırarak doldurun.
4. Salamurayı ılık olarak üzerine dökün ve lahananın tamamen altında kalmasını sağlayın.

## Sarmalık yaprak turşusu

Lahananın sap kısmını derin bir şekilde oyun ve bütün lahanayı kaynar suya kısa süre batırın. Yumuşayan yaprakları teker teker ayırın. Yaprakları rulo yapıp kavanoza sıkıca dizin ve salamurayı dökün. Kış boyunca bu yapraklarla lahana sarması yapabilirsiniz.

## Fermantasyon süreci

Lahana turşusu ilk günlerde gaz çıkarabilir; kapağı her gün kısa süre açıp havasını almak faydalıdır. Salamura seviyesi düşerse biraz tuzlu su ekleyin. Lahananın rengi soluklaştığında ve tadı ekşidiğinde turşu hazırdır.

## Güvenli saklama

Turşu kavanozlarını iyice yıkayıp kurulayın. Sebzeler salamuranın altında kalmalıdır; havayla temas eden kısımlar yumuşar ve bozulur. Bunun için sebzelerin üzerine temiz bir taş ya da küçük bir tabak koyabilirsiniz. Turşuyu ilk günlerde ılık bir ortamda, ardından serin bir yerde bekletin. Salamurada koyu renkli küf, kötü koku ya da yapışkan bir kıvam görürseniz turşuyu tüketmeyin. Açılan kavanozu buzdolabında saklayın.

## Servis

Doğranmış lahana turşusunu biraz zeytinyağı ve pul biberle salata gibi servis edebilirsiniz. Etli kuru fasulyenin, pilavın ve kebapların yanında çok yakışır. Sarmalık yapraklar ise kışın lahana sarması için idealdir.

${NOT_TARIF}`,
    faq: [
      { q: "Lahana turşusu kaç günde olur?", a: "Ortama göre değişmekle birlikte genellikle birkaç hafta içinde hazır olur." },
      { q: "Kırmızı lahana turşusu neden renk verir?", a: "Kırmızı lahananın doğal pigmentleri salamuraya geçer; bu normaldir." },
      { q: "Sarmalık turşu yaprakları nasıl kullanılır?", a: "Kullanmadan önce yaprakları suda bekletip tuzunu alabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["lahana-sarmasi-tarifi", "karisik-tursu-tarifi", "yeni-evde-kislik-hazirlik"],
  },
  {
    slug: "ev-yapimi-domates-salcasi",
    title: "Ev Yapımı Domates Salçası: Ocakta ve Güneşte",
    metaTitle: "Ev Yapımı Domates Salçası Nasıl Yapılır? Ocakta ve Güneşte",
    description: "Ev yapımı domates salçası nasıl yapılır? Domates seçimi, rendeleme ve süzme, ocakta koyulaştırma, güneşte kurutma yöntemi, tuz dengesi ve kavanozda saklama.",
    audience: "cift",
    keywords: ["domates salçası nasıl yapılır", "ev yapımı salça", "güneşte salça", "ocakta salça", "kışlık salça"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış yemeklerinin temeli: ev yapımı koyu domates salçası.",
    body: `Ev yapımı domates salçası, Türk mutfağında kış hazırlığının en önemli parçasıdır. Yaz sonunda olgun domateslerle yapılan salça, kış boyunca yemeklere hem renk hem derin bir lezzet katar. Geleneksel olarak güneşte koyulaştırılır; ancak şehir evlerinde ocakta da rahatlıkla hazırlanabilir.

## Malzemeler (3-4 orta kavanoz)

- Bir kasa olgun, kırmızı ve etli domates
- Her kavanoz için 1 yemek kaşığı kaya tuzu (damak zevkine göre)
- Üzeri için zeytinyağı

## Domates seçimi

Salça için iyice olgunlaşmış, kırmızı, etli ve az sulu domatesler idealdir. Sulu domatesler daha uzun pişirme ister ve daha az salça verir. Domatesleri yıkayın, lekeli ve çürük kısımları ayıklayın.

## Rendeleme ve süzme

Domatesleri ikiye kesip rendeleyin ya da doğrayıp blenderdan geçirin. Kabuk ve çekirdekleri ayırmak için ince bir süzgeçten geçirin. Domates püresini bir süre tülbentte ya da süzgeçte bekletmek fazla suyunu atmasına yardımcı olur ve pişirme süresini kısaltır.

## Ocakta koyulaştırma

1. Domates püresini geniş ve kalın tabanlı bir tencereye alın.
2. Orta ateşte kaynatın, ardından ateşi kısın.
3. Dibi tutmaması için sık sık karıştırarak pişirin.
4. Püre koyulaşıp kaşıkla çizdiğinizde iz kalmaya başladığında tuzu ekleyin.
5. İstediğiniz koyuluğa gelene kadar pişirmeye devam edin.

Geniş tencere, buharlaşma yüzeyini artırdığı için salçanın daha hızlı koyulaşmasını sağlar. Son aşamada salça sıçrayabilir; uzun saplı kaşık kullanın.

## Güneşte koyulaştırma

Ocakta bir süre kaynatıp suyunu azalttığınız püreyi geniş ve sığ tepsilere yayın. Tepsilerin üzerini tülbentle örterek böceklerden koruyun. Güneşli günlerde birkaç gün boyunca, akşamları içeri alarak ve gün içinde karıştırarak koyulaştırın. Güneşte kuruyan salça daha koyu renkli ve yoğun aromalı olur.

## Saklama

Salçayı temiz ve kuru kavanozlara bastırarak doldurun ve hava kabarcığı kalmamasına dikkat edin. Üzerine ince bir tabaka zeytinyağı dökmek havayla teması azaltır. Kapağı sıkıca kapatıp serin ve karanlık bir yerde saklayın. Açtığınız kavanozu buzdolabına koyun ve her seferinde temiz, kuru bir kaşık kullanın. Yüzeyde küf, ekşi ya da alkolümsü bir koku görürseniz salçayı tüketmeyin.

## Yemeklerde kullanım

Ev salçası hazır salçaya göre daha yoğun olabilir; ilk kullanımlarda azar azar ekleyerek tadını kontrol edin. Kuru fasulye, nohut, köfte, çorba ve sulu yemeklerde kullanılır. Tuzlu olduğu için yemeğe ekleyeceğiniz tuzu da buna göre azaltın.

${NOT_TARIF}`,
    faq: [
      { q: "Domates salçası kaç saatte koyulaşır?", a: "Domatesin suluğuna, tencereye ve ateşe göre değişir. Geniş tencerede daha kısa sürer." },
      { q: "Salçaya tuz ne zaman eklenir?", a: "Püre koyulaşmaya başladığında eklemek tuz miktarını ayarlamayı kolaylaştırır." },
      { q: "Salça neden ekşir?", a: "Yeterince koyulaşmamış, az tuzlu ya da hava alan salça ekşiyebilir." },
    ],
    services: MUTFAK,
    related: ["biber-salcasi-tarifi", "yeni-evde-kislik-hazirlik", "kiler-ve-erzak-dolabi-duzeni"],
  },
  {
    slug: "biber-salcasi-tarifi",
    title: "Biber Salçası Tarifi: Tatlı ve Acı Ev Salçası",
    metaTitle: "Biber Salçası Tarifi: Ev Yapımı Tatlı ve Acı Biber Salçası",
    description: "Ev yapımı biber salçası nasıl yapılır? Kapya ve acı biber seçimi, çekirdek ayıklama, haşlama ve çekme, ocakta ve güneşte koyulaştırma, saklama ve kullanım.",
    audience: "cift",
    keywords: ["biber salçası tarifi", "ev yapımı biber salçası", "acı biber salçası", "tatlı biber salçası", "kışlık biber salçası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yemeklere renk ve ateş katan ev yapımı biber salçası.",
    body: `Biber salçası, Güneydoğu ve Akdeniz mutfağının temel lezzetlerindendir. Kapya biberle yapılan tatlı salça yemeklere renk ve derinlik katarken, acı biber eklenmiş versiyonu çiğ köfteden lahmacuna kadar pek çok tarifte kullanılır. Domates salçasına göre biraz daha zahmetli olsa da kış boyunca mutfağın en değerli malzemesi olur.

## Malzemeler (3-4 orta kavanoz)

- Bir kasa kırmızı kapya biber
- İsteğe göre birkaç avuç kırmızı acı biber
- Her kavanoz için 1 yemek kaşığı kaya tuzu (damak zevkine göre)
- Üzeri için zeytinyağı

## Biberleri hazırlama

Biberleri yıkayıp saplarını ve çekirdeklerini çıkarın. Acı biberlerle çalışırken mutlaka eldiven kullanın ve ellerinizi yüzünüze, gözlerinize sürmeyin. Acılık oranını tatlı ve acı biberi karıştırarak ayarlayabilirsiniz.

## Çekme

Biberleri iri doğrayıp birkaç dakika haşlayın ya da buharda yumuşatın. Yumuşayan biberleri kıyma makinesinden ya da blenderdan geçirin. Kabuk parçalarından kurtulmak isterseniz püreyi süzgeçten geçirebilirsiniz. Bazı yörelerde biberler çiğ olarak çekilir; bu yöntem daha uzun koyulaştırma gerektirir.

## Ocakta pişirme

1. Biber püresini geniş tabanlı bir tencereye alın.
2. Orta ateşte kaynatıp ateşi kısın.
3. Sık sık karıştırarak suyunu çekmesini bekleyin.
4. Koyulaşmaya başladığında tuzu ekleyin.
5. Kaşıkla çizdiğinizde tencerenin dibi görünür hale gelene kadar pişirin.

Biber salçası koyulaştıkça sıçrar; kapağı aralık tutabilir ve uzun saplı kaşık kullanabilirsiniz.

## Güneşte kurutma

Geleneksel yöntemde biber püresi, tuzlanıp tepsilere yayılır ve günlerce güneşte bekletilir. Her gün karıştırılır ve akşamları içeri alınır. Güneşte kuruyan biber salçası koyu kırmızı bir renk ve yoğun bir aroma kazanır.

## Saklama

Salçayı temiz ve kuru kavanozlara bastırarak doldurun ve hava kabarcığı kalmamasına dikkat edin. Üzerine ince bir tabaka zeytinyağı dökmek havayla teması azaltır. Kapağı sıkıca kapatıp serin ve karanlık bir yerde saklayın. Açtığınız kavanozu buzdolabına koyun ve her seferinde temiz, kuru bir kaşık kullanın. Yüzeyde küf, ekşi ya da alkolümsü bir koku görürseniz salçayı tüketmeyin.

## Kullanım

Biber salçası köfte, kuru fasulye, ezme, çiğ köfte, lahmacun harcı ve kahvaltılık sos yapımında kullanılır. Biraz zeytinyağı ve kekikle karıştırılarak kahvaltıda ekmeğe sürülebilir. Domates salçasıyla birlikte kullanıldığında yemeklere dengeli bir lezzet verir.

${NOT_TARIF}`,
    faq: [
      { q: "Biber salçası acı mı olur?", a: "Kullandığınız biberlere bağlıdır. Sadece kapyayla tatlı, acı biber ekleyerek acı salça yapılır." },
      { q: "Biber salçası neden koyu renk olur?", a: "Güneşte uzun süre kurutulması rengini koyulaştırır." },
      { q: "Biber salçası kaç ay dayanır?", a: "Doğru saklandığında kış boyunca kullanılabilir. Açılan kavanozu buzdolabında tutun." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-domates-salcasi", "ev-yapimi-lahmacun-tarifi", "etsiz-cig-kofte-tarifi"],
  },
  {
    slug: "evde-domates-kurutma",
    title: "Evde Domates Kurutma: Fırında ve Güneşte",
    metaTitle: "Evde Domates Kurutma: Fırında ve Güneşte Kuru Domates",
    description: "Evde domates nasıl kurutulur? Fırında ve güneşte kurutma, domates seçimi, tuzlama, kurutma süresini anlama, zeytinyağlı kuru domates ve saklama önerileri.",
    audience: "cift",
    keywords: ["domates kurutma", "fırında domates kurutma", "güneşte kuru domates", "zeytinyağlı kuru domates", "kışlık kurutma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz domatesini kışa saklamanın en lezzetli yolu: ev yapımı kuru domates.",
    body: `Kuru domates, yaz domatesinin aromasını kış aylarına taşımanın geleneksel yollarından biridir. Güneşte ya da fırında kurutulan domatesler, salatalarda, makarnalarda, kahvaltılarda ve mezelerde yoğun bir lezzet katar. Zeytinyağı ve otlarla kavanozlanan kuru domates, ev sofralarında hem şık hem pratik bir meze olur.

## Malzemeler (1-2 orta kavanoz)

- Olgun ve etli domates (salkım ya da uzun domates idealdir)
- Kaya tuzu
- İsteğe göre kekik, fesleğen ve sarımsak
- Kavanozlamak için zeytinyağı

## Domates seçimi ve kesme

Kurutma için etli ve az sulu domatesler seçin; uzun domatesler en iyi sonucu verir. Domatesleri yıkayıp ikiye kesin, çok iriyse dörde bölün. Çekirdekli kısmı kaşıkla biraz alırsanız kuruma süresi kısalır.

## Tuzlama

Kesilmiş domatesleri kesik yüzleri yukarı gelecek şekilde tepsiye dizin ve üzerine kaya tuzu serpin. Tuz, domatesin suyunu çekmesini hızlandırır ve kurutma sırasında koruyucu görev görür.

## Güneşte kurutma

Domatesleri kesik yüzleri yukarıda olacak şekilde temiz tepsilere ya da hasırlara dizin. Üzerlerini tülbentle örterek böceklerden koruyun. Sıcak ve güneşli günlerde, akşamları içeri alarak birkaç gün kurutun. Domatesler esnek, kurumuş ama kırılmayacak kıvamda olmalıdır.

## Fırında kurutma

1. Fırını en düşük sıcaklığa ayarlayın.
2. Domatesleri yağlı kâğıt serili tepsiye dizin.
3. Fırın kapağını hafif aralık bırakarak nemin çıkmasını sağlayın.
4. Domatesler büzülüp kenarları kuruyana kadar saatlerce kurutun.

Kurutma süresi domatesin büyüklüğüne ve fırına göre değişir; ara ara kontrol edin ve kuruyanları erkenden alın.

## Saklama

Tamamen kurumuş domatesleri bez torbalarda ya da hava almayan kavanozlarda serin ve kuru bir yerde saklayabilirsiniz. Zeytinyağlı saklamak için domatesleri kısa süre sirkeli sıcak suda bekletip iyice kurulayın, ardından otlarla birlikte kavanoza dizip üzerini zeytinyağıyla kapatın ve buzdolabında saklayın.

> **Önemli:** Zeytinyağı içinde saklanan çiğ sarımsak ve otlar, uygun koşullarda saklanmadığında gıda güvenliği riski oluşturabilir. Zeytinyağlı kuru domatesi buzdolabında saklayın, kısa sürede tüketin ve kavanozda koku, kabarma ya da bulanıklık görürseniz tüketmeyin.

## Kullanım

Kuru domatesi kahvaltıda peynirle, makarnada, pizza üzerinde, salatalarda ve mezelerde kullanabilirsiniz. Kuru domatesli ve cevizli ezme, davet sofraları için kolay ve etkileyici bir mezedir.

${NOT_TARIF}`,
    faq: [
      { q: "Kuru domates kaç günde kurur?", a: "Güneşte havaya bağlı olarak birkaç gün sürer. Fırında birkaç saatte kurur." },
      { q: "Kuru domates neden küflenir?", a: "Tam kurumadan saklandığında küflenebilir. Esnek ama nemsiz olana kadar kurutun." },
      { q: "Kuru domates nasıl yumuşatılır?", a: "Kullanmadan önce kısa süre ılık suda bekletebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-domates-salcasi", "muhammara-tarifi", "yeni-evde-kislik-hazirlik"],
  },
];
