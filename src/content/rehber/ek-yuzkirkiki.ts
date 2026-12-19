import type { Guide } from "./types";

/** 142. dalga: düğün ikramları — tatlı masası, karşılama kokteyli, gece yarısı ikramı, özel beslenme, çocuk menüsü, kahve ve çay, artan yemek, yaz düğünü ikramları. */
const D = "2026-12-19";

const NOT_GIDA = "> **Önemli:** Gıda güvenliği, saklama koşulları ve alerjen bilgisi için catering firmanızın ve mekânın uygulamalarını sorun. Alerjisi ya da özel sağlık durumu olan misafirler için içerik bilgisini yazılı olarak isteyin; bu yazı genel bilgi içerir.";

const CATERING = [
  { label: "Catering", href: "/kategori/catering" },
  { label: "Düğün pastası", href: "/kategori/dugun-pastasi" },
];

export const EK_YUZKIRKIKI: Guide[] = [
  {
    slug: "dugun-tatli-masasi",
    title: "Düğün Tatlı Masası: Kurulum, Tatlı Seçimi ve Süsleme",
    metaTitle: "Düğün Tatlı Masası Nasıl Hazırlanır? Fikirler ve Plan",
    description: "Düğün tatlı masası nasıl hazırlanır? Tatlı çeşitleri, miktar planlaması, masa yerleşimi, tema ve renk uyumu, etiketleme, serinlik ve servis zamanlaması için pratik rehber.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün tatlı masası", "tatlı büfesi", "candy bar düğün", "nişan tatlı masası", "tatlı masası süsleme"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Misafirlerin en çok ilgi gösterdiği köşelerden biri olan tatlı masasını planlamak.",
    body: `Tatlı masası, düğün pastasının yanında ya da onun yerine kurulan, misafirlerin kendi seçtikleri tatlılara uzanabildiği bir ikram köşesidir. Doğru planlandığında hem lezzetli bir ikram hem de fotoğraflarda öne çıkan bir dekor unsuru olur.

## Tatlı çeşitleri

Tatlı masasında genellikle tek lokmalık ve elle alınabilen tatlılar tercih edilir. Mini pastalar, makaronlar, kurabiyeler, kek dilimleri, mini cheesecake'ler ve küçük kaplarda sunulan sütlü tatlılar sık kullanılır. Yerel tatlılar da masaya karakter katar: lokum, baklava dilimleri, şekerpare ve kurabiye gibi geleneksel tatlılar misafirlerin çok ilgisini çeker. Çeşitliliği abartmak yerine birkaç çeşidi bol miktarda sunmak daha düzenli bir görünüm sağlar.

## Miktar planlaması

Tatlı masası düğün pastasıyla birlikte sunulacaksa kişi başı daha az, pastanın yerine geçecekse daha fazla tatlı planlanmalıdır. Davetli sayınızı, yemek menüsünün ağırlığını ve düğünün saatini pastacınızla paylaşarak miktarı birlikte belirleyin. Gece boyu açık kalacak bir masada tatlıları tek seferde değil, parti parti yenilemek daha taze bir görünüm sağlar.

## Masa yerleşimi

Masayı farklı yüksekliklerde stantlar, kek tabakları ve tepsilerle kurmak görsel bir derinlik yaratır. En yüksek parçayı arkaya ya da ortaya, küçük tatlıları öne yerleştirin. Masanın misafir akışını engellemeyecek, ama görünür bir köşede olması önemlidir. Tatlı masasının arkasına bir pano ya da çiçek düzenlemesi koymak fotoğraf köşesi etkisi yaratır.

## Tema ve renk uyumu

Tatlıların renklerini düğün temanızla uyumlu seçebilirsiniz. Pudra pembe bir temada pembe ve beyaz tonlarda makaronlar, bordo temada koyu meyveli tatlılar uyum sağlar. Tatlı stantlarının ve tabakların renkleri de masa süslemesiyle birlikte düşünülmelidir.

## Etiketleme

Her tatlının yanına küçük bir isim kartı koymak hem şık durur hem de misafirlerin seçim yapmasını kolaylaştırır. Fındık, fıstık, süt ve gluten gibi alerjen içeren tatlıları belirtmek misafirleriniz için önemli bir inceliktir.

## Serinlik ve saklama

Kremalı ve çikolatalı tatlılar sıcakta bozulabilir. Yaz düğünlerinde ve dış mekânda tatlı masasını doğrudan güneş almayan bir yere kurun ve hassas tatlıları servise yakın zamanda çıkarın.

## Servis zamanlaması

Tatlı masası yemekten sonra, pasta kesiminin ardından ya da gecenin ortasında açılabilir. Açılış zamanını organizasyon ekibinizle konuşun ve masanın düzenini koruyacak birini görevlendirin.

${NOT_GIDA}`,
    faq: [
      { q: "Tatlı masası düğün pastasının yerine geçer mi?", a: "Geçebilir. Pasta kesimi geleneği için küçük bir pasta ile birlikte tatlı masası kurmak da yaygın bir tercihtir." },
      { q: "Tatlı masasında kaç çeşit olmalı?", a: "Çok sayıda çeşit yerine birkaç çeşidi bol miktarda sunmak daha düzenli ve şık bir görünüm verir." },
      { q: "Tatlıların içeriği belirtilmeli mi?", a: "Evet. Özellikle fındık, fıstık, süt ve gluten gibi alerjenleri küçük kartlarla belirtmek önemlidir." },
    ],
    services: CATERING,
    related: ["dugun-pastasi-alternatifleri", "dugun-pastasi-secimi", "yemeksiz-dugun-ikramlari", "dugun-masa-susleme"],
  },
  {
    slug: "karsilama-kokteyli-menusu",
    title: "Karşılama Kokteyli Menüsü: Düğün Öncesi İkram Fikirleri",
    metaTitle: "Düğün Karşılama Kokteyli Menüsü: İkram ve Servis",
    description: "Düğün karşılama kokteylinde ne ikram edilir? Tek lokmalık atıştırmalıklar, soğuk ve sıcak seçenekler, alkolsüz içecekler, süre ve miktar planlaması, servis şekli ve mekân düzeni.",
    audience: "cift",
    topic: "mekan",
    keywords: ["karşılama kokteyli", "düğün kokteyl menüsü", "kokteyl ikramları", "finger food düğün", "nikah öncesi ikram"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Tören öncesi misafirleri ağırlamak için karşılama kokteyli menüsü ve servis planı.",
    body: `Karşılama kokteyli, misafirlerin düğün mekânına gelip törenin başlamasını beklediği sürede sunulan hafif ikramdır. Misafirlerin birbirleriyle tanışıp sohbet ettiği bu kısa zaman, düğünün ilk izlenimini oluşturur.

## Karşılama kokteyli ne zaman yapılır?

Genellikle tören öncesinde, misafirlerin gelmeye başladığı saatte açılır ve tören başlayana kadar sürer. Bazı düğünlerde tören ile yemek arasında, gelin ve damat fotoğraf çekimindeyken de bir kokteyl sunulur. Kokteyl süresini çekim planınız ve tören saatinizle birlikte belirleyin.

## Tek lokmalık atıştırmalıklar

Kokteyl ikramları, ayakta ve tek elle yenilebilecek şekilde hazırlanmalıdır. Mini sandviçler, kanepeler, peynir ve zeytin şişleri, mini börekler, sebze çubukları ve küçük kaplarda sunulan salatalar sık tercih edilir. Akşam yemeği verilecekse kokteyl ikramlarını hafif tutmak, misafirlerin yemeğe iştahla oturmasını sağlar.

## Soğuk ve sıcak seçenekler

Soğuk ikramlar hazırlanması ve servisi kolay seçeneklerdir. Sıcak ikramlar ise özellikle kış düğünlerinde misafirleri memnun eder. Mini köfteler, peynirli tartlar ve sıcak börekler sık kullanılan sıcak seçeneklerdir. Sıcak ikramların taze kalması için mutfak ile servis alanı arasındaki mesafeyi catering firmanızla konuşun.

## İçecekler

Su, meyve suları, limonata ve ev yapımı şerbetler gibi alkolsüz içecekler herkes için uygundur. Yaz düğünlerinde soğuk içecekler, kış düğünlerinde sıcak çay ve bitki çayları tercih edilebilir. Alkol servisi yapılacaksa mekânın kurallarını ve yasal düzenlemeleri önceden öğrenin.

## Miktar planlaması

Kokteylin süresi uzadıkça kişi başı ikram miktarı artar. Davetli sayısını, kokteylin süresini ve ardından gelecek yemeğin ağırlığını catering firmanızla paylaşarak miktarı birlikte belirleyin. Tüm misafirlerin aynı anda gelmeyeceğini düşünerek ikramları dalgalar halinde sunmak daha verimlidir.

## Servis şekli

Garsonların tepsiyle dolaştırdığı servis, misafirlerin sohbetini bölmeden ikram almasını sağlar. Büfe şeklinde servis ise daha az personel gerektirir. İki yöntemi birleştirmek de mümkündür: içecekler büfeden, sıcak ikramlar tepsiyle sunulabilir.

## Mekân düzeni

Kokteyl alanında ayakta yemek için yüksek bistro masaları ve yaşlı misafirler için birkaç oturma alanı bulundurun. Peçete ve boş tabak bırakılacak alanlar da düzeni korur. Gelin ve damadın kokteyl sırasında nerede olacağını önceden belirleyin; bazı çiftler bu süreyi misafirleri karşılamak için kullanır.

${NOT_GIDA}`,
    faq: [
      { q: "Karşılama kokteylinde ne ikram edilir?", a: "Mini sandviç, kanepe, peynir şişleri, mini börekler gibi tek lokmalık atıştırmalıklar ve alkolsüz içecekler en yaygın ikramlardır." },
      { q: "Yemekli düğünde kokteyl gerekli mi?", a: "Zorunlu değildir, ama tören öncesi bekleme süresini keyifli hale getirir. Yemekli düğünlerde kokteyl ikramlarını hafif tutmak önerilir." },
      { q: "Kokteyl ne kadar sürmeli?", a: "Genellikle tören öncesindeki bekleme süresi kadardır. Süreyi tören saatiniz ve fotoğraf çekim planınızla birlikte belirleyin." },
    ],
    services: CATERING,
    related: ["kokteyl-dugun", "dugun-icecek-menusu", "dugun-misafir-karsilama", "dugunde-yemek-servisi-turleri"],
  },
  {
    slug: "gece-yarisi-ikrami",
    title: "Düğünde Gece Yarısı İkramı: Geç Saat Atıştırmalık Fikirleri",
    metaTitle: "Düğünde Gece Yarısı İkramı: Atıştırmalık Fikirleri",
    description: "Düğünde gece yarısı ikramı nedir, ne sunulur? Eğlencenin ortasında misafirlere sunulacak sıcak ve soğuk atıştırmalıklar, yöresel seçenekler, zamanlama, miktar ve servis önerileri.",
    audience: "cift",
    topic: "mekan",
    keywords: ["gece yarısı ikramı", "düğün gece atıştırmalık", "düğün sonu ikram", "düğünde tost ikramı", "düğün geç saat yemek"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Uzun düğün gecelerinde dans eden misafirlere enerji veren gece yarısı ikramları.",
    body: `Uzun süren düğünlerde, yemekten saatler sonra dans eden misafirler yeniden acıkabilir. Gece yarısı ikramı, eğlencenin ortasında sunulan küçük ve doyurucu atıştırmalıklardır. Son yıllarda özellikle geç saatlere kadar süren düğünlerde sevilen bir ayrıntı haline gelmiştir.

## Ne zaman sunulur?

Genellikle yemekten birkaç saat sonra, eğlencenin en yoğun olduğu saatlerde sunulur. Pasta kesiminin ardından ya da gecenin son bölümüne geçmeden önce de iyi bir zamanlamadır. Sürpriz şekilde getirilen ikramlar misafirlerde neşeli bir hava yaratır.

## Sıcak seçenekler

Mini tostlar, dürümler, mini pideler, kumpir ya da patates kızartması kapları sık tercih edilen sıcak ikramlardır. Kış düğünlerinde sıcak çorba kâseleri de çok sevilir. Bu ikramlar dans eden misafirlere hızlıca enerji verir.

## Soğuk ve tatlı seçenekler

Mini sandviçler, meyve kapları, kurabiyeler ve dondurma gibi soğuk ikramlar yaz düğünlerinde ferahlatıcıdır. Bazı çiftler gece yarısı ikramı olarak tatlı masasını açmayı tercih eder.

## Yöresel seçenekler

Bölgenize ya da ailenizin memleketine özgü bir atıştırmalık, ikrama kişisel bir dokunuş katar. Simit, gözleme, lahmacun ya da yöresel börekler misafirlerin aklında kalan ikramlar olabilir.

## Miktar

Gece yarısı ikramı ana yemek değildir; misafirlerin hepsi almayabilir. Gece yarısına kadar kalacak misafir sayısını tahmin ederek miktarı belirleyin. Bu tahmini catering firmanızla ve önceki düğün deneyimlerine sahip organizasyon ekibinizle birlikte yapmak daha isabetli sonuç verir.

## Servis

Garsonların tepsilerle dans pistinin çevresinde dolaşması, misafirlerin eğlenceyi bırakmadan ikram almasını sağlar. Küçük bir büfe ya da yemek arabası da eğlenceli bir alternatiftir. Tek elle yenebilen, peçeteyle tutulabilen ikramlar seçmek dağınıklığı azaltır.

## Mekân ve tedarikçi

Bazı mekânlar dışarıdan yemek getirilmesine izin vermez ya da ek ücret isteyebilir. Gece yarısı ikramını mekânın kendi mutfağıyla mı, catering firmanızla mı yoksa bir yemek arabasıyla mı yapacağınızı önceden belirleyin ve sözleşmeye ekleyin.

${NOT_GIDA}`,
    faq: [
      { q: "Gece yarısı ikramı gerekli mi?", a: "Zorunlu değildir, ama geç saatlere kadar süren düğünlerde misafirlerin enerjisini yükselten sevilen bir ayrıntıdır." },
      { q: "Gece yarısı ikramında ne sunulur?", a: "Mini tost, dürüm, mini pide, patates kızartması, çorba ya da tatlılar gibi tek elle yenebilen atıştırmalıklar sunulabilir." },
      { q: "Herkes için gece yarısı ikramı hazırlanmalı mı?", a: "Gece yarısına kadar kalacak misafir sayısını tahmin ederek miktarı belirlemek daha verimlidir." },
    ],
    services: CATERING,
    related: ["dugun-yemegi-menusu", "dugun-tatli-masasi", "catering-secimi", "dugunde-yemek-servisi-turleri"],
  },
  {
    slug: "dugunde-ozel-beslenme",
    title: "Düğünde Özel Beslenme: Vejetaryen, Glutensiz ve Alerji",
    metaTitle: "Düğünde Vejetaryen, Glutensiz ve Alerjili Misafirler",
    description: "Düğünde vejetaryen, vegan, glutensiz ve alerjili misafirler için menü planlama: ihtiyaçları öğrenmek, catering ile konuşmak, etiketleme ve çapraz bulaşma.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğünde vejetaryen menü", "düğün glutensiz yemek", "alerjili misafir düğün", "vegan düğün menüsü", "düğün özel menü"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Farklı beslenme ihtiyacı olan misafirler için düğün menüsünü planlamak.",
    body: `Her düğünde farklı beslenme ihtiyaçları olan misafirler bulunur. Vejetaryen ve vegan beslenenler, çölyak hastaları, besin alerjisi olanlar ya da sağlık nedeniyle diyet yapan misafirler için önceden planlama yapmak, herkesin düğünün tadını çıkarmasını sağlar.

## İhtiyaçları öğrenmek

En kolay yol, LCV sırasında misafirlere özel beslenme ihtiyaçlarını sormaktır. Davetiyeye ya da düğün sitesine kısa bir not eklemek yeterlidir. Yakın aile ve arkadaşların ihtiyaçlarını genellikle zaten bilirsiniz; emin olmadıklarınıza doğrudan sormak en doğrusudur.

## Catering firmasıyla konuşmak

Özel menü ihtiyacı olan misafir sayısını ve ihtiyaç türlerini catering firmanıza önceden bildirin. Firmanın bu tür menüleri nasıl hazırladığını, ayrı mutfak alanı ve ekipman kullanıp kullanmadığını sorun. Menü tadımında özel menülerin de tadılmasını isteyin.

## Vejetaryen ve vegan menü

Vejetaryen misafirler et, tavuk ve balık tüketmez; vegan misafirler ise buna ek olarak süt, yumurta ve bal gibi hayvansal ürünleri de tüketmez. Zeytinyağlı yemekler, sebze ve baklagil ağırlıklı ana yemekler, pilavlar ve salatalar Türk mutfağında doğal olarak bu ihtiyaçlara uygun pek çok seçenek sunar. Yemeklerde et suyu ya da tereyağı kullanılıp kullanılmadığını firmaya ayrıca sorun.

## Glutensiz menü

Çölyak hastaları için az miktarda gluten bile sorun yaratabilir. Glutensiz menü hazırlanırken ekmek, makarna ve unlu sosların yanı sıra çapraz bulaşma riskine de dikkat edilmelidir. Firmanın glutensiz yemekleri ayrı hazırlayıp hazırlamadığını öğrenin.

## Besin alerjileri

Fındık, fıstık, süt, yumurta, deniz ürünleri ve susam gibi alerjenler ciddi reaksiyonlara yol açabilir. Alerjisi olan misafirlerin bilgisini catering firmasına yazılı olarak iletin ve bu misafirlerin tabaklarının ayrı hazırlanmasını isteyin.

## Etiketleme ve servis

Büfe servisinde yemeklerin yanına içerik ve alerjen bilgisini gösteren küçük kartlar koymak misafirlerin güvenle seçim yapmasını sağlar. Masaya servis yapılan düğünlerde özel menülü misafirlerin masa ve sandalye numaralarını servis ekibine bildirin. Pasta ve tatlılarda da özel ihtiyaçlar unutulmamalıdır.

## Yöresel ve dini hassasiyetler

Bazı misafirler dini veya kültürel nedenlerle belirli yiyecekleri tüketmez. Menüde bu hassasiyetlere dikkat etmek ve yemeklerin içeriğini şeffaf şekilde belirtmek misafirlerinize gösterdiğiniz özenin bir parçasıdır.

${NOT_GIDA}`,
    faq: [
      { q: "Özel beslenme ihtiyacını misafirlere nasıl sorarım?", a: "LCV sırasında ya da davetiyeye eklenen kısa bir notla özel beslenme ihtiyaçlarını sorabilirsiniz." },
      { q: "Vejetaryen misafirler için ayrı menü gerekli mi?", a: "Türk mutfağında zeytinyağlı ve sebze yemekleri bol olduğu için kolayca bir vejetaryen seçenek planlanabilir. Catering firmasıyla önceden konuşun." },
      { q: "Alerjili misafir için ne yapılmalı?", a: "Alerji bilgisini catering firmasına yazılı iletin, tabağın ayrı hazırlanmasını isteyin ve servis ekibine misafirin yerini bildirin." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-yemegi-menusu", "catering-firmasina-sorulacak-sorular", "dugun-menu-tadimi", "lcv-nedir"],
  },
  {
    slug: "dugunde-cocuk-menusu",
    title: "Düğünde Çocuk Menüsü: Küçük Misafirler İçin İkram Planı",
    metaTitle: "Düğünde Çocuk Menüsü ve Çocuklar İçin İkram Fikirleri",
    description: "Düğünde çocuk menüsü nasıl planlanır? Çocukların sevdiği yemekler, porsiyon, servis zamanı, çocuk masası, sağlıklı atıştırmalıklar, içecekler ve alerjiye dikkat konusunda öneriler.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün çocuk menüsü", "düğünde çocuklara yemek", "çocuk masası düğün", "düğün çocuk ikramı", "düğünde çocuklar için ne yapılır"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğüne gelen çocuklar için menü, servis ve masa düzeni önerileri.",
    body: `Çocuklu misafirlerin katıldığı düğünlerde küçük davetlileri de düşünmek, hem çocukların hem de ebeveynlerin geceden keyif almasını sağlar. Çocuklar yetişkin menüsündeki yemekleri her zaman sevmeyebilir; basit bir çocuk menüsü bu sorunu kolayca çözer.

## Çocuk menüsü gerekli mi?

Düğününüze çok sayıda çocuk katılacaksa ayrı bir çocuk menüsü planlamak mantıklıdır. Birkaç çocuk için ise yetişkin menüsündeki sade yemeklerden küçük porsiyonlar hazırlanması yeterli olabilir. Çocuk sayısını LCV sırasında öğrenmek planlamayı kolaylaştırır.

## Çocukların sevdiği yemekler

Sade ve tanıdık yemekler çocuklar için en güvenli seçimdir. Izgara köfte, tavuk şiş, sade makarna, pilav, patates ve yoğurt sık tercih edilen seçeneklerdir. Çok baharatlı, soslu ya da alışılmadık yemekler çocuklar tarafından genellikle tabakta bırakılır.

## Porsiyon ve fiyat

Çocuk porsiyonları yetişkinlere göre daha küçüktür. Birçok catering firması ve mekân çocuklar için farklı fiyatlandırma uygular. Hangi yaşa kadar çocuk menüsü sayıldığını ve bebeklerin ücrete dahil olup olmadığını sözleşmede netleştirin.

## Servis zamanı

Çocuklar uzun süre beklemekte zorlanır. Çocuk menüsünü yetişkinlerden önce servis etmek, çocukların sakinleşmesine ve ebeveynlerin kendi yemeklerine rahatça oturmasına yardımcı olur.

## Çocuk masası

Çocuk sayısı fazlaysa ayrı bir çocuk masası kurmak eğlenceli bir çözüm olabilir. Masaya boyama kâğıtları, küçük oyunlar ya da çıkartmalar koymak çocukları oyalar. Küçük çocukların ebeveynlerinin yanında oturması ise daha güvenlidir; yaş grubuna göre karar verin.

## Atıştırmalıklar ve içecekler

Meyve kapları, kraker, mini sandviç ve kurabiye gibi atıştırmalıklar gece boyunca çocukların enerjisini korur. İçeceklerde su, ayran ve meyve suyu tercih edilebilir; gazlı ve kafeinli içecekleri sınırlamak ebeveynler tarafından takdir edilir.

## Alerji ve özel durumlar

Çocuklarda besin alerjileri yetişkinlere göre daha sık görülebilir. LCV sırasında ebeveynlere çocuklarının özel bir ihtiyacı olup olmadığını sormak ve bu bilgiyi catering firmasına yazılı olarak iletmek önemlidir.

## Çocuk animasyonu ile birlikte

Bazı düğünlerde çocuklar için ayrı bir oyun alanı ya da animatör bulunur. Bu durumda çocuk menüsünü oyun alanına yakın bir yerde sunmak pratik bir çözüm olabilir.

${NOT_GIDA}`,
    faq: [
      { q: "Düğünde çocuklar için ayrı menü gerekli mi?", a: "Çok sayıda çocuk katılacaksa önerilir. Birkaç çocuk için sade yemeklerden küçük porsiyonlar yeterli olabilir." },
      { q: "Çocuk menüsü ne zaman servis edilmeli?", a: "Yetişkinlerden önce servis etmek çocukların beklemesini kısaltır ve ebeveynlerin rahat yemek yemesini sağlar." },
      { q: "Çocuklar düğün ücretine dahil mi?", a: "Mekâna ve catering firmasına göre değişir. Yaş sınırını ve bebeklerin durumunu sözleşmede netleştirin." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["dugunde-cocuklar", "dugune-cocukla-gitmek", "dugun-yemegi-menusu", "davetiyeye-es-ve-cocuk-dahil-mi"],
  },
  {
    slug: "dugunde-kahve-ve-cay-ikrami",
    title: "Düğünde Kahve ve Çay İkramı: İstasyon ve Servis Fikirleri",
    metaTitle: "Düğünde Kahve ve Çay İkramı: Kahve Köşesi Fikirleri",
    description: "Düğünde kahve ve çay ikramı nasıl yapılır? Türk kahvesi ve çay servisi, kahve istasyonu, yanında sunulacak ikramlar, zamanlama, ekipman ve nişan ile kınada kahve ikramı.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün kahve ikramı", "düğün çay servisi", "kahve istasyonu düğün", "türk kahvesi ikramı", "nişan kahve ikramı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Yemekten sonra ya da gece boyunca misafirlere kahve ve çay ikramı için öneriler.",
    body: `Türk misafirperverliğinde yemekten sonra çay ve kahve ikramı neredeyse bir zorunluluktur. Düğünlerde bu ikram, özellikle yaşlı misafirler ve dans etmeyen davetliler tarafından çok takdir edilir. Doğru planlanmış bir kahve ve çay servisi, gecenin akışına sıcak bir mola ekler.

## Türk kahvesi ikramı

Türk kahvesi, nişan ve düğünlerde geleneksel bir ikramdır. Yemekten sonra masalara servis edilebilir ya da bir köşede taze pişirilerek sunulabilir. Yanında lokum ve su ikram etmek klasik bir inceliktir. Kalabalık düğünlerde Türk kahvesinin taze ve köpüklü servis edilmesi zaman ister; servis ekibinin bu konuda deneyimli olup olmadığını sorun.

## Çay servisi

Çay, özellikle Anadolu düğünlerinde ve kış aylarında gece boyunca talep görür. Semaver ya da büyük demlikle kurulan bir çay köşesi, misafirlerin istedikleri zaman çay almasını sağlar. İnce belli bardaklar geleneksel bir görünüm verir. Bitki çayları da kafein almak istemeyen misafirler için güzel bir alternatiftir.

## Kahve istasyonu

Filtre kahve, sütlü kahve çeşitleri ve sıcak çikolatanın sunulduğu bir kahve istasyonu, modern düğünlerde sevilen bir ayrıntıdır. Bazı çiftler bir barista hizmeti alarak misafirlere taze hazırlanmış kahveler sunar. İstasyonun yanına şeker, tatlandırıcı, süt ve bitkisel süt seçenekleri koymayı unutmayın.

## Yanında ne ikram edilir?

Lokum, kurabiye, çikolata, kuru meyve ve küçük tatlılar kahve ve çayın en iyi eşlikçileridir. Tatlı masası kurduysanız kahve istasyonunu tatlı masasının yanına konumlandırmak iki ikramı bir arada sunar.

## Zamanlama

Kahve ve çay genellikle yemekten sonra servis edilir. Gece boyunca açık kalan bir çay köşesi ise eğlencenin ortasında dinlenmek isteyen misafirlere hitap eder. Kahve servisini pasta kesimiyle birleştirmek de sık görülen bir uygulamadır.

## Ekipman ve elektrik

Kahve makineleri, semaverler ve su ısıtıcıları güçlü bir elektrik bağlantısı gerektirir. Mekânın bu ekipmanları destekleyip desteklemediğini, özellikle ses ve ışık sistemleriyle aynı hatta olup olmadığını önceden kontrol edin. Dış mekân düğünlerinde jeneratör kapasitesini de göz önünde bulundurun.

## Nişan ve kınada

Nişan ve kına gecelerinde Türk kahvesi ikramı geleneğin bir parçasıdır. Kız istemede gelinin pişirdiği kahve gibi, nişanda da kahvenin yanında sunulan lokum ve çikolata özenle seçilir.

${NOT_GIDA}`,
    faq: [
      { q: "Düğünde Türk kahvesi ikram edilmeli mi?", a: "Zorunlu değildir, ama özellikle nişan ve geleneksel düğünlerde çok sevilen bir ikramdır. Yanında lokum ve su sunulması klasik bir inceliktir." },
      { q: "Kahve istasyonu için nelere ihtiyaç var?", a: "Kahve makinesi, güçlü bir elektrik bağlantısı, fincan ve bardaklar, şeker, süt seçenekleri ve servis edecek bir görevli gerekir." },
      { q: "Çay ve kahve ne zaman servis edilir?", a: "Genellikle yemekten sonra servis edilir. Gece boyunca açık kalan bir çay köşesi de misafirler tarafından takdir edilir." },
    ],
    services: CATERING,
    related: ["dugun-icecek-menusu", "kiz-istemede-ikram", "dugun-tatli-masasi", "tuzlu-kahve-gelenegi"],
  },
  {
    slug: "dugunde-artan-yemek",
    title: "Düğünde Artan Yemek: İsrafı Azaltma ve Değerlendirme",
    metaTitle: "Düğünde Artan Yemek Ne Olur? İsrafı Önleme Rehberi",
    description: "Düğünde artan yemekleri değerlendirmek ve israfı azaltmak için öneriler: doğru miktar planlaması, catering sözleşmesi, paketleme, bağış seçenekleri ve gıda güvenliğine dikkat.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğünde artan yemek", "düğün yemek israfı", "artan yemek bağışı", "düğün yemeği paketleme", "düğün israfı önleme"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sonrası artan yemeklerin israf edilmemesi için planlama ve değerlendirme yolları.",
    body: `Düğünlerde yemek israfı sık karşılaşılan bir durumdur. Gelmeyen misafirler, büyük porsiyonlar ve fazla sipariş edilen ikramlar sonucu önemli miktarda yemek artabilir. Biraz planlamayla hem israfı azaltmak hem de artan yemeği değerlendirmek mümkündür.

## Doğru miktarı planlamak

İsrafı önlemenin ilk adımı doğru sayıdır. LCV yanıtlarını dikkatle takip etmek ve son katılım sayısını catering firmasına zamanında bildirmek, gereğinden fazla yemek hazırlanmasını önler. Yanıt vermeyen misafirlerle kısa bir hatırlatma mesajıyla iletişime geçmek sayıyı netleştirir.

## Porsiyon ve menü

Çok sayıda ara sıcak ve meze yerine iyi planlanmış birkaç çeşit sunmak hem maliyeti hem israfı azaltır. Büfe servisinde misafirler genellikle tabaklarına fazla yemek alır; daha küçük tabaklar kullanmak bu durumu azaltabilir. Masaya servis yapılan düğünlerde porsiyon büyüklüğünü menü tadımında konuşun.

## Catering sözleşmesi

Artan yemeklerin ne olacağı genellikle sözleşmede belirtilmez. Firmaya artan yemeğin paketlenip size teslim edilip edilemeyeceğini, bağışlanıp bağışlanamayacağını ve bunun ek bir maliyeti olup olmadığını önceden sorun. Bazı firmalar gıda güvenliği nedeniyle servise çıkmış yemeklerin dışarı verilmesine izin vermez; bu kurala saygı göstermek gerekir.

## Paketleme

Firmanın izin verdiği durumlarda, servise çıkmamış yemekler uygun kaplarla paketlenip aile ve yakınlara verilebilir. Paketleme için kapların kimin tarafından sağlanacağını ve yemeklerin ne kadar süre güvenle saklanabileceğini firmaya sorun.

## Bağış seçenekleri

Bazı şehirlerde artan yemekleri ihtiyaç sahiplerine ulaştıran dernekler ve gıda bankaları bulunur. Bu kuruluşların gıda kabul koşulları farklıdır; düğünden önce iletişime geçip hangi yemekleri, hangi koşullarda kabul ettiklerini öğrenin.

## Pasta ve tatlılar

Artan pasta ve tatlılar genellikle daha kolay değerlendirilir. Düğün ertesi aileyle birlikte yemek, komşulara ve düğünde çalışan ekibe ikram etmek güzel bir paylaşım olur.

## Çevre dostu düğün

İsrafı azaltmak, çevre dostu bir düğünün önemli adımlarından biridir. Tek kullanımlık plastik yerine yeniden kullanılabilir malzemeler tercih etmek ve süslemelerde yerel ve mevsimlik çiçekler kullanmak da bu yaklaşımın parçalarıdır.

${NOT_GIDA}`,
    faq: [
      { q: "Düğünde artan yemekler ne olur?", a: "Firmaya ve mekâna göre değişir. Önceden sorup sözleşmeye eklemek, paketleme ya da bağış seçeneklerini netleştirir." },
      { q: "Servise çıkmış yemek bağışlanabilir mi?", a: "Gıda güvenliği nedeniyle birçok firma ve bağış kuruluşu servise çıkmış yemeği kabul etmez. Kurallarını önceden öğrenin." },
      { q: "Yemek israfını nasıl azaltabilirim?", a: "LCV takibini düzenli yapmak, son katılım sayısını zamanında bildirmek ve menü çeşitlerini makul tutmak israfı azaltır." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["catering-firmasina-sorulacak-sorular", "davetli-sayisi-nasil-belirlenir", "lcv-nedir", "dugun-yemegi-menusu"],
  },
  {
    slug: "yaz-dugunu-ikramlari",
    title: "Yaz Düğünü İkramları: Sıcak Havada Ferah Menü Önerileri",
    metaTitle: "Yaz Düğünü İkramları: Serinleten Menü ve İçecekler",
    description: "Yaz düğünü için ne ikram edilir? Sıcak havada ferah menü, soğuk içecekler, şerbet ve limonata, dondurma ve meyve, gıda güvenliği, servis saatleri ve dış mekânda ikram önerileri.",
    audience: "cift",
    topic: "mekan",
    keywords: ["yaz düğünü ikramları", "yaz düğünü menüsü", "düğün soğuk içecek", "düğün dondurma ikramı", "sıcak havada düğün yemeği"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Sıcak yaz günlerinde yapılan düğünler için ferah ve güvenli ikram önerileri.",
    body: `Yaz düğünleri uzun günler, açık hava ve keyifli akşamlar sunar. Ancak sıcak hava, menü ve ikram seçimini doğrudan etkiler. Ağır ve yağlı yemekler sıcakta misafirleri yorabilir, bazı yiyecekler ise kısa sürede bozulabilir. Doğru planlanmış bir yaz menüsü, misafirlerin hem serinlemesini hem de keyifle yemesini sağlar.

## Hafif ve ferah menü

Zeytinyağlı yemekler, taze salatalar, ızgara sebzeler, balık ve tavuk ızgara yaz düğünleri için ideal seçeneklerdir. Ağır soslu ve kremalı yemekler yerine hafif ve taze lezzetler tercih edilebilir. Soğuk mezeler ve yoğurtlu yemekler sıcakta ferahlık verir, ancak saklama koşullarına dikkat edilmelidir.

## Soğuk içecekler

Bol su, limonata, ev yapımı şerbetler, ayran ve meyve suları yaz düğünlerinin vazgeçilmez içecekleridir. Misafirler geldiğinde onları serin bir içecekle karşılamak, özellikle dış mekân düğünlerinde büyük bir incelik olur. Buzun yeterli miktarda ve temiz koşullarda sağlandığından emin olun.

## Dondurma ve meyve

Dondurma arabası ya da dondurma istasyonu yaz düğünlerinde çok sevilen bir ikramdır. Mevsim meyvelerinden hazırlanan meyve tabakları ve karpuz gibi serinletici meyveler de iyi seçeneklerdir. Meyveyi kesildikten sonra uzun süre güneşte bekletmemek gerekir.

## Gıda güvenliği

Sıcak havada yiyeceklerin bozulma riski artar. Özellikle mayonezli, kremalı, yoğurtlu ve deniz ürünlü yiyeceklerin soğuk zincirde tutulması önemlidir. Büfe servisinde yiyeceklerin uzun süre açıkta kalmaması için parti parti servis yapılmasını catering firmanızla konuşun. Dış mekânda büfe alanını gölgeye kurun.

## Servis saatleri

Gündüz sıcağının en yoğun olduğu saatlerde ağır bir yemek yerine hafif ikramlar sunmak, ana yemeği hava serinledikten sonra servis etmek misafirlerin daha rahat etmesini sağlar. Gün batımı saatine göre planlanan bir yemek servisi, hem serinlik hem de güzel fotoğraflar sunar.

## Dış mekân düzeni

Masaların ve büfenin gölgede olması, şemsiye veya tente kullanımı misafirlerin konforunu artırır. Sineklere karşı yiyecekleri örten kapaklar ve file örtüler kullanmak hijyen için önemlidir. Su istasyonlarının kolay ulaşılır yerlerde olması, misafirlerin susuz kalmamasını sağlar.

## Pasta ve tatlılar

Kremalı pastalar sıcakta erime riskiyle karşı karşıyadır. Pastanın servise kadar serin bir yerde tutulması ve kesimden kısa süre önce çıkarılması gerekir. Yaz düğünlerinde meyveli ve hafif tatlılar tercih etmek de iyi bir seçenektir.

${NOT_GIDA}`,
    faq: [
      { q: "Yaz düğününde hangi yemekler tercih edilmeli?", a: "Zeytinyağlılar, taze salatalar, ızgara sebze, balık ve tavuk gibi hafif yemekler sıcak havada daha uygundur." },
      { q: "Dış mekânda büfe güvenli mi?", a: "Gölgede kurulması, yiyeceklerin parti parti servis edilmesi ve hassas yiyeceklerin soğuk zincirde tutulmasıyla risk azaltılabilir." },
      { q: "Yaz düğününde pasta erir mi?", a: "Kremalı pastalar sıcakta erime riski taşır. Pastayı servise kadar serin bir yerde tutmak ve kesime yakın çıkarmak gerekir." },
    ],
    services: CATERING,
    related: ["yaz-dugunu-rehberi", "dugun-icecek-menusu", "dugun-yemegi-menusu", "kir-dugunu-rehberi"],
  },
];
