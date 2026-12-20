import type { Guide } from "./types";

/** 135. dalga: çiçek türüne göre gelin buketi — şakayık, gül, orkide, lale, kır çiçekleri, ortanca, gala zambağı, kuru çiçek. */
const D = "2026-12-19";

const NOT_CICEK = "> **Not:** Çiçeklerin bulunabildiği dönem, bölgeye, yetiştirme koşullarına ve yıla göre değişebilir. Seçiminizi kesinleştirmeden önce çiçekçinize düğün tarihinizi söyleyip o dönemde hangi çiçekleri sağlayabileceğini sorun.";

const SERVIS = [
  { label: "Çiçekçi", href: "/kategori/cicekci" },
  { label: "Organizasyon", href: "/kategori/organizasyon" },
];

export const EK_YUZOTUZBES: Guide[] = [
  {
    slug: "sakayik-gelin-buketi",
    title: "Şakayık Gelin Buketi: Romantik ve Dolgun Bir Seçim",
    metaTitle: "Şakayık Gelin Buketi: Renkler, Mevsim ve Bakım",
    description: "Şakayık gelin buketi için renk seçenekleri, hangi dönemde bulunduğu, yakışan çiçek kombinasyonları, gelinlikle uyum, dayanıklılık ve düğün günü bakım önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["şakayık gelin buketi", "şakayık buket", "pembe şakayık gelin çiçeği", "şakayık ne zaman bulunur", "şakayıklı gelin buketi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Dolgun yaprakları ve romantik görünümüyle şakayık gelin buketi seçmek isteyenler için ayrıntılı rehber.",
    body: `Şakayık, dolgun ve katmanlı yaprakları, yumuşak renkleri ve hafif kokusuyla gelin buketlerinin en sevilen çiçeklerinden biridir. Tek başına bile gösterişli bir buket oluşturur, diğer çiçeklerle birleştiğinde ise romantik ve zengin bir görünüm sağlar.

## Renk seçenekleri

- **Beyaz ve krem:** Klasik ve zarif, her gelinliğe uyumlu.
- **Pudra ve açık pembe:** Romantik ve yumuşak.
- **Mercan:** Canlı ve modern, yaz düğünlerine yakışır.
- **Koyu pembe ve bordo:** Derin ve dikkat çekici.

## Hangi dönemde bulunur?

Şakayık genellikle ilkbahar sonu ve yaz başında doğal mevsimindedir. Bu dönem dışında bulunabilirliği azalabilir ve fiyatı yükselebilir. Mevsim dışı bir tarihte şakayık istiyorsanız, benzer görünümde bahçe gülleri ya da ranunculus gibi alternatifleri çiçekçinizle konuşun.

## Yakışan kombinasyonlar

- Şakayık ve bahçe gülü
- Şakayık ve okaliptüs
- Şakayık ve ranunculus
- Şakayık ve beyaz frezya

## Gelinlikle uyum

Şakayığın dolgun yapısı, prenses ve A kesim gelinliklerle çok iyi uyum sağlar. Sade gelinliklerde ise buketin kendisi görünümün odak noktası olabilir. Buket modelleri için [gelin buketi seçimi](/rehber/gelin-buketi-secimi) yazısına bakabilirsiniz.

## Açılma süresi

Şakayık tomurcukları birkaç gün içinde açılır. Çiçekçiniz buketin düğün günü en güzel halinde olması için çiçekleri doğru zamanda temin eder. Bu yüzden buketi çok erken hazırlatmamak önemlidir.

## Dayanıklılık

Şakayık yaprakları sıcakta ve güneşte çabuk açılıp dökülebilir. Dış çekimlerde buketi gölgede tutmak ve aralarda serin bir yerde bekletmek dayanıklılığı artırır.

## Buketi saklamak

Şakayık kurutmaya ve preslemeye uygun bir çiçektir. Saklama yöntemleri için [gelin buketi saklama](/rehber/gelin-buketi-saklama) yazısına göz atabilirsiniz.

${NOT_CICEK}`,
    faq: [
      { q: "Şakayık hangi mevsimde bulunur?", a: "Genellikle ilkbahar sonu ve yaz başında doğal mevsimindedir; bu dönem dışında bulunabilirliği azalabilir." },
      { q: "Şakayık yerine ne kullanılabilir?", a: "Bahçe gülleri ve ranunculus benzer dolgun bir görünüm sağlar." },
      { q: "Şakayık buketi sıcakta dayanır mı?", a: "Sıcak ve güneşte yapraklar çabuk açılabilir; buketi gölgede ve serin bir yerde bekletmek önerilir." },
    ],
    services: SERVIS,
    related: ["gelin-buketi-secimi", "gelin-buketi-cicek-anlamlari", "gelin-buketi-saklama"],
  },
  {
    slug: "gul-gelin-buketi",
    title: "Gül Gelin Buketi: Zamansız ve Her Mevsime Uygun",
    metaTitle: "Gül Gelin Buketi: Çeşitler, Renkler ve Modeller",
    description: "Gül gelin buketi için standart gül, bahçe gülü ve dal gül farkları, renk anlamları, buket modelleri, yakışan kombinasyonlar, dayanıklılık ve fotoğraf ipuçları.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gül gelin buketi", "beyaz gül gelin buketi", "kırmızı gül gelin çiçeği", "bahçe gülü buket", "dal gül gelin buketi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Klasik gülden bahçe gülüne, gül gelin buketinin çeşitleri, renkleri ve modelleri hakkında rehber.",
    body: `Gül, aşkın en bilinen simgesi olarak gelin buketlerinin vazgeçilmezidir. Yıl boyunca bulunabilmesi, renk çeşitliliği ve dayanıklılığı nedeniyle hem klasik hem modern buketlerde güvenli bir seçimdir.

## Gül çeşitleri

- **Standart gül:** Klasik, tek başlı ve sıkı formlu.
- **Bahçe gülü:** Çok yapraklı, dolgun ve romantik; şakayığa benzer bir görünüm.
- **Dal gül:** Bir dalda birden fazla küçük gül; doğal ve zarif buketler için.

## Renk anlamları

Beyaz saflık ve yeni başlangıç, pembe zarafet ve şükran, kırmızı tutku ve aşk ile ilişkilendirilir. Krem ve şampanya tonları ise beyaz ve kırık beyaz gelinliklerle yumuşak bir uyum sağlar. Daha fazla bilgi için [gelin buketi çiçek anlamları](/rehber/gelin-buketi-cicek-anlamlari) yazısına göz atabilirsiniz.

## Buket modelleri

- **Yuvarlak buket:** Sıkı dizilmiş güllerle klasik ve düzenli görünüm.
- **Şelale buket:** Aşağı doğru dökülen formuyla uzun gelinliklere yakışır.
- **Serbest el buketi:** Bahçe gülleri ve yeşilliklerle doğal görünüm.
- **Tek tür monokrom buket:** Tek renk güllerle modern ve sade.

## Yakışan kombinasyonlar

Gül; okaliptüs, cipso, frezya, şakayık ve ortancayla kolayca birleşir. Kırmızı güller koyu yeşil yapraklarla, pudra güller gümüşi yeşilliklerle zarif görünür.

## Dayanıklılık

Gül, diğer birçok çiçeğe göre daha dayanıklıdır ve uzun düğün günlerinde formunu korur. Saplarının suyla beslenmesi ve buketin serin yerde bekletilmesi tazeliğini uzatır.

## Fotoğrafta görünüm

Koyu kırmızı güller fotoğraflarda çok koyu görünebilir; açık tonlarla dengelemek ya da hafif açık bir kırmızı seçmek daha iyi sonuç verebilir.

## Damat yaka çiçeği

Buketteki güllerden biriyle hazırlanan yaka çiçeği, gelin ve damadı uyumlu gösterir: [damat yaka çiçeği](/rehber/damat-yaka-cicegi)

## Bütçe

Gül, yıl boyunca bulunabildiği için genellikle bütçe dostu bir seçenektir. Bahçe gülleri ise standart güllere göre daha pahalı olabilir.

${NOT_CICEK}`,
    faq: [
      { q: "Gül gelin buketi her mevsim yapılır mı?", a: "Gül yıl boyunca bulunabildiği için her mevsim tercih edilebilir; bazı özel çeşitlerin bulunabilirliği değişebilir." },
      { q: "Bahçe gülü ile standart gül farkı nedir?", a: "Bahçe gülü çok yapraklı ve dolgun, standart gül ise tek başlı ve sıkı formludur." },
      { q: "Kırmızı gül fotoğrafta nasıl görünür?", a: "Koyu kırmızı güller fotoğrafta çok koyu çıkabilir; açık tonlarla dengelemek iyi sonuç verir." },
    ],
    services: SERVIS,
    related: ["gelin-buketi-secimi", "gelin-buketi-cicek-anlamlari", "damat-yaka-cicegi"],
  },
  {
    slug: "orkide-gelin-buketi",
    title: "Orkide Gelin Buketi: Zarif, Egzotik ve Modern",
    metaTitle: "Orkide Gelin Buketi: Türler, Modeller ve Bakım",
    description: "Orkide gelin buketi için orkide türleri, şelale ve modern buket modelleri, yakışan gelinlikler, renk seçenekleri, dayanıklılık, sıcak hava ve bütçe önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["orkide gelin buketi", "beyaz orkide buket", "şelale orkide buket", "orkideli gelin çiçeği", "modern gelin buketi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Zarif ve modern bir gelin görünümü için orkide buketi türleri, modelleri ve bakım önerileri.",
    body: `Orkide, egzotik ve zarif görünümüyle modern ve şık gelinlerin tercih ettiği bir çiçektir. Uzun saplı ve akışkan formu sayesinde özellikle şelale buketlerde çok etkileyici bir görüntü oluşturur.

## Orkide türleri

- **Kelebek orkide:** En yaygın tür; geniş ve düz yapraklı çiçekler.
- **Dendrobium:** Küçük çiçekleri dal boyunca dizili, hafif ve zarif.
- **Cymbidium:** Daha iri ve dayanıklı çiçekler.

Çiçekçiniz düğün tarihinize ve bütçenize göre en uygun türü önerecektir.

## Buket modelleri

- **Şelale buket:** Orkidenin doğal formuna en uygun model; aşağı doğru akan bir görünüm.
- **Kompakt modern buket:** Az sayıda orkideyle sade ve grafik bir tasarım.
- **Tek dal orkide:** Minimalist gelinler için tek bir uzun dal.
- **Karma buket:** Orkide ile gül ya da kala zambağı birleşimi.

## Yakışan gelinlikler

Saten, krep ve sade kesimli gelinlikler, orkidenin modern ve zarif yapısıyla çok uyumludur. Balık ve düz kesim modellerde şelale buket silueti tamamlar. Model fikirleri için [sade gelinlik modelleri](/rehber/sade-gelinlik-modelleri) yazısına bakabilirsiniz.

## Renkler

Beyaz orkide en klasik seçimdir. Pembe, mor ve yeşilimsi tonlar ise daha modern ve dikkat çekici buketler için tercih edilebilir.

## Dayanıklılık

Orkideler genellikle uzun süre taze kalır ve düğün günü boyunca formunu korur. Ancak çiçek yaprakları darbelere karşı hassastır; buketi taşırken ve bırakırken dikkatli olun.

## Sıcak havada

Orkideler doğrudan güneşe ve aşırı sıcağa uzun süre maruz kaldığında solabilir. Dış çekim ve yaz düğünlerinde buketi gölgede tutmak önemlidir.

## Bütçe

Şelale orkide buketleri çok sayıda dal gerektirdiği için diğer buketlere göre daha yüksek bütçe isteyebilir. Kompakt bir model ya da yeşilliklerle desteklenmiş bir tasarım maliyeti dengeleyebilir. Çiçek bütçesi için [düğün çiçeği fiyatları](/rehber/dugun-cicegi-fiyatlari) yazısına göz atabilirsiniz.

## Düğünden sonra

Canlı saksı orkideleri düğün sonrası eve hatıra olarak alınabilir; masa süslemelerinde saksı orkide kullanmak bu açıdan da değerlidir.

${NOT_CICEK}`,
    faq: [
      { q: "Orkide gelin buketi hangi gelinliğe yakışır?", a: "Saten, krep ve sade kesimli gelinlikler, özellikle balık ve düz kesim modeller orkideyle çok uyumludur." },
      { q: "Orkide buket dayanıklı mı?", a: "Genellikle uzun süre taze kalır, ancak yaprakları darbelere ve doğrudan güneşe karşı hassastır." },
      { q: "Şelale orkide buket pahalı mı?", a: "Çok sayıda dal gerektirdiği için daha yüksek bütçe isteyebilir; kompakt modeller maliyeti dengeleyebilir." },
    ],
    services: SERVIS,
    related: ["gelin-buketi-secimi", "sade-gelinlik-modelleri", "dugun-cicegi-fiyatlari"],
  },
  {
    slug: "lale-gelin-buketi",
    title: "Lale Gelin Buketi: İlkbahar Gelinleri İçin Zarif Bir Seçim",
    metaTitle: "Lale Gelin Buketi: Renkler, Modeller ve İpuçları",
    description: "Lale gelin buketi için mevsim, renk seçenekleri, lale türleri, buket modelleri, lalenin su ihtiyacı ve hareketi, yakışan kombinasyonlar ve fotoğraf önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["lale gelin buketi", "beyaz lale buket", "laleli gelin çiçeği", "ilkbahar gelin buketi", "lale buket modelleri"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "İlkbaharın simgesi lale ile sade ve zarif bir gelin buketi hazırlamak için öneriler.",
    body: `Lale, sade ve zarif formuyla ilkbahar düğünlerinin en karakteristik çiçeklerinden biridir. Kültürümüzde de özel bir yeri olan lale, tek başına kullanıldığında modern ve şık, diğer çiçeklerle birleştiğinde ise taze ve neşeli bir buket oluşturur.

## Mevsim

Lale genellikle ilkbaharda doğal mevsimindedir. Sera üretimi sayesinde kış sonundan itibaren de bulunabilir. Yaz ve sonbahar düğünlerinde bulunabilirliği azalabilir.

## Renk seçenekleri

- **Beyaz:** Saf ve klasik bir gelin görünümü.
- **Pudra ve pembe:** Romantik ve yumuşak.
- **Sarı ve şeftali:** Neşeli ve canlı.
- **Mor ve bordo:** Derin ve dikkat çekici.

## Lale türleri

Klasik kadeh formlu laleler sade buketlere, çift katlı ve fırfırlı laleler ise daha dolgun ve romantik buketlere uygundur. Çift katlı laleler uzaktan şakayığı andıran bir görünüm verebilir.

## Buket modelleri

- **Tek tür lale buketi:** Uzun saplarıyla sade ve modern.
- **Kol buketi:** Kolda taşınan, sapları görünür zarif bir model.
- **Karma buket:** Lale, sümbül, frezya ve yeşilliklerle ilkbahar buketi.

## Lalenin özellikleri

Laleler kesildikten sonra da büyümeye ve ışığa doğru eğilmeye devam eder. Bu yüzden buket birkaç saat içinde şekil değiştirebilir. Çiçekçinizin bunu hesaba katarak buketi hazırlaması ve düğün sabahı düzenlemesi önemlidir. Laleler suya düşkündür; buketi aralarda suda bekletmek tazeliği korur.

## Yakışan gelinlikler

Sade, akışkan ve ince askılı gelinlikler lalenin zarif yapısıyla çok uyumludur. Bohem ve doğal tarzdaki gelinliklerde karma ilkbahar buketleri güzel durur.

## Fotoğraf ipuçları

Lalelerin uzun sapları fotoğraflarda zarif bir çizgi oluşturur. Kol buketi tarzında taşımak bu çizgiyi öne çıkarır. Buket seçimi için [gelin buketi seçimi](/rehber/gelin-buketi-secimi) yazısına bakabilirsiniz.

## Mevsimsel düğün

İlkbahar düğünü planlıyorsanız diğer hazırlıklar için [ilkbahar ve sonbahar düğünü](/rehber/ilkbahar-ve-sonbahar-dugunu) yazısına göz atabilirsiniz.

${NOT_CICEK}`,
    faq: [
      { q: "Lale gelin buketi hangi mevsimde yapılır?", a: "Lale genellikle ilkbaharda doğal mevsimindedir; sera üretimiyle kış sonundan itibaren de bulunabilir." },
      { q: "Laleler buket içinde şekil değiştirir mi?", a: "Evet, kesildikten sonra büyümeye ve ışığa eğilmeye devam ederler. Çiçekçinin bunu hesaba katması önemlidir." },
      { q: "Laleyle hangi çiçekler birleştirilir?", a: "Sümbül, frezya, ranunculus ve yeşilliklerle güzel bir ilkbahar buketi oluşturulabilir." },
    ],
    services: SERVIS,
    related: ["gelin-buketi-secimi", "ilkbahar-ve-sonbahar-dugunu", "gelin-buketi-cicek-anlamlari"],
  },
  {
    slug: "kir-cicekleri-gelin-buketi",
    title: "Kır Çiçekleri Gelin Buketi: Doğal ve Serbest Bir Görünüm",
    metaTitle: "Kır Çiçekleri Gelin Buketi ve Papatyalı Buketler",
    description: "Kır çiçekleri ve papatyalı gelin buketi için çiçek seçenekleri, serbest el buket modeli, renk dengesi, rustik ve bohem düğünlerle uyum, dayanıklılık ve bütçe önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["kır çiçekleri gelin buketi", "papatyalı gelin buketi", "doğal gelin buketi", "kır düğünü gelin çiçeği", "serbest gelin buketi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Papatya, lavanta ve mevsim çiçekleriyle doğal ve serbest bir gelin buketi hazırlamak için öneriler.",
    body: `Kır çiçekleri buketi, sanki bir çayırdan yeni toplanmış gibi görünen doğal ve serbest yapısıyla özellikle kır, bahçe ve bohem düğünlerinde çok sevilir. Kusursuz simetriden çok canlılık ve samimiyet hissi verir.

## Hangi çiçekler kullanılır?

- Papatya ve margarit
- Lavanta
- Cipso ve küçük çiçekli dallar
- Gelincik ve düğün çiçeği gibi mevsim çiçekleri
- Başak ve kuru otlar
- Okaliptüs, biberiye ve zeytin dalı gibi yeşillikler

Bazı kır çiçekleri kesildikten sonra çabuk solabilir; çiçekçiniz dayanıklı türleri seçerek benzer bir görünüm yaratabilir.

## Serbest el buket modeli

Kır çiçekleri buketi genellikle sapları bağlanmış, farklı yükseklikteki çiçeklerden oluşan serbest el buketi şeklinde hazırlanır. Kurdele, dantel ya da keten bağlama doğal görünümü tamamlar.

## Renk dengesi

Rengarenk bir buket neşeli bir görünüm sağlar; beyaz, krem ve yeşil ağırlıklı bir buket ise daha sakin ve zarif durur. Düğününüzün renk paletine göre ton seçimi yapın: [düğün renk paleti](/rehber/dugun-renk-paleti)

## Hangi düğünlere uygun?

Kır, bağ, bahçe ve sahil düğünleri, rustik ve bohem temalar kır çiçekleri buketiyle çok uyumludur. Tema fikirleri için [rustik düğün teması](/rehber/rustik-dugun-temasi) ve [bohem düğün teması](/rehber/bohem-dugun-temasi) yazılarına bakabilirsiniz.

## Yakışan gelinlikler

Bohem, dantel detaylı ve akışkan gelinlikler, çiçek taç ve dalgalı saçla birlikte kır çiçekleri buketi tamamlayıcı bir görünüm oluşturur.

## Dayanıklılık

Papatya ve lavanta gibi çiçekler görece dayanıklıdır; ancak gelincik gibi narin çiçekler sıcakta çabuk solabilir. Buketi gölgede tutmak ve aralarda suda bekletmek önemlidir.

## Bütçe

Mevsim çiçekleri ve yeşilliklerle hazırlanan kır çiçekleri buketi çoğu zaman bütçe dostudur. Aynı çiçekleri masa süslemelerinde de kullanmak bütünlük sağlar.

## Doğaya saygı

Kır çiçeklerini doğadan toplamak yerine çiçekçiden ya da yetiştiricilerden temin etmek, korunan türlere zarar vermemek açısından önemlidir.

${NOT_CICEK}`,
    faq: [
      { q: "Kır çiçekleri buketinde hangi çiçekler olur?", a: "Papatya, lavanta, cipso, mevsim çiçekleri, başak ve okaliptüs gibi yeşillikler sık kullanılır." },
      { q: "Kır çiçekleri buketi dayanıklı mı?", a: "Papatya ve lavanta görece dayanıklıdır; gelincik gibi narin çiçekler sıcakta çabuk solabilir." },
      { q: "Kır çiçekleri doğadan toplanabilir mi?", a: "Korunan türlere zarar vermemek için çiçekçiden ya da yetiştiricilerden temin etmek daha doğrudur." },
    ],
    services: SERVIS,
    related: ["rustik-dugun-temasi", "bohem-dugun-temasi", "gelin-buketi-secimi"],
  },
  {
    slug: "ortanca-gelin-buketi",
    title: "Ortanca Gelin Buketi: Hacimli ve Yaz Düğünlerine Uygun",
    metaTitle: "Ortanca Gelin Buketi: Renkler, Mevsim ve Bakım",
    description: "Ortanca gelin buketi için renk seçenekleri, mevsim, hacimli buket ve masa süslemesinde kullanım, su ihtiyacı ve solmayı önleme, yakışan kombinasyonlar ve bütçe avantajı.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["ortanca gelin buketi", "mavi ortanca buket", "beyaz ortanca gelin çiçeği", "ortancalı düğün süsleme", "ortanca buket bakımı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Hacimli ve bulut gibi görünümüyle ortanca gelin buketi ve süslemeleri için öneriler.",
    body: `Ortanca, tek bir dalında yüzlerce küçük çiçek barındıran hacimli yapısıyla az sayıda dalla dolgun bir buket oluşturmayı mümkün kılar. Yumuşak renkleri ve bulut gibi görünümüyle hem gelin buketlerinde hem de masa süslemelerinde çok kullanılır.

## Renk seçenekleri

- **Beyaz:** Temiz, ferah ve klasik.
- **Mavi:** Yaz ve sahil düğünlerinde serin bir etki.
- **Pembe ve pudra:** Romantik ve yumuşak.
- **Mor ve lila:** Derin ve dikkat çekici.
- **Yeşilimsi ve antik tonlar:** Mevsim sonunda görülen vintage renkler.

## Mevsim

Ortanca genellikle yaz aylarında doğal mevsimindedir. Sera üretimiyle farklı dönemlerde de bulunabilir; düğün tarihinizde bulunabilirliğini çiçekçinize sorun.

## Su ihtiyacı ve solma

Ortanca suya çok düşkün bir çiçektir ve sıcakta çabuk sararabilir. Çiçekçiler genellikle saplarını özel yöntemlerle hazırlayıp su ile beslenmesini sağlar. Buketi aralarda suda bekletmek ve doğrudan güneşten korumak tazeliği korur. Solmaya başlayan ortanca, çiçek başlarının suya batırılmasıyla tazelenebilir; bu işlemi çiçekçinize danışarak yapın.

## Yakışan kombinasyonlar

- Ortanca ve gül
- Ortanca ve şakayık
- Ortanca ve okaliptüs
- Ortanca ve frezya

## Buket modelleri

Tek tür ortanca buketi hacimli ve sade bir görünüm sağlar. Küçük bir ortanca başı, minimalist gelinler için de zarif bir mini buket olabilir.

## Masa süslemesinde ortanca

Hacmi sayesinde ortanca, masa merkez süslemelerinde az dalla etkili bir sonuç verir. Bu da bütçe açısından avantaj sağlar. Masa fikirleri için [düğün masa süsleme](/rehber/dugun-masa-susleme) yazısına bakabilirsiniz.

## Yakışan temalar

Mavi ortanca sahil ve lacivert temalı düğünlere, beyaz ortanca minimalist ve klasik düğünlere, pudra ortanca romantik temalara uyar. Tema fikirleri için [lacivert ve altın düğün teması](/rehber/lacivert-ve-altin-dugun-temasi) yazısına göz atabilirsiniz.

## Kurutma

Ortanca kurutulduğunda da güzel görünür ve düğün sonrası hatıra olarak saklanabilir: [gelin buketi saklama](/rehber/gelin-buketi-saklama)

${NOT_CICEK}`,
    faq: [
      { q: "Ortanca buket sıcakta dayanır mı?", a: "Ortanca suya düşkündür ve sıcakta çabuk solabilir; aralarda suda bekletmek ve güneşten korumak önemlidir." },
      { q: "Ortanca hangi temalara yakışır?", a: "Mavi ortanca sahil ve lacivert temalara, beyaz klasik ve minimalist düğünlere, pudra romantik temalara uyar." },
      { q: "Ortanca masa süslemesinde avantajlı mı?", a: "Evet, hacmi sayesinde az dalla dolgun bir görünüm sağlar ve bütçeyi rahatlatabilir." },
    ],
    services: SERVIS,
    related: ["gelin-buketi-secimi", "dugun-masa-susleme", "gelin-buketi-saklama"],
  },
  {
    slug: "gala-zambagi-gelin-buketi",
    title: "Gala Zambağı Gelin Buketi: Zarif ve Grafik Bir Çizgi",
    metaTitle: "Gala (Kala) Zambağı Gelin Buketi",
    description: "Gala ya da kala zambağı gelin buketi için mini ve uzun saplı türler, renk seçenekleri, kol buketi ve modern modeller, yakışan gelinlikler, dayanıklılık ve yaka çiçeği önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gala gelin buketi", "kala zambağı buket", "beyaz gala çiçeği gelin", "modern gelin buketi", "gala yaka çiçeği"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Zarif ve grafik formuyla gala zambağı gelin buketi seçmek isteyenler için modeller ve öneriler.",
    body: `Gala zambağı (kala), huni şeklindeki zarif çiçeği ve uzun, düz sapıyla modern ve sofistike buketlerin vazgeçilmez çiçeklerindendir. Grafik çizgisi sayesinde az sayıda çiçekle bile etkileyici bir buket oluşturur.

## Türler

- **Uzun saplı gala:** Kol buketleri ve uzun, sade buketler için.
- **Mini gala:** Kompakt el buketleri, nedime buketleri ve yaka çiçekleri için.

## Renk seçenekleri

Beyaz ve krem gala en klasik seçimdir. Sarı, şeftali, pembe, mor ve koyu bordoya yakın tonlar ise modern ve dikkat çekici buketler için tercih edilebilir.

## Buket modelleri

- **Kol buketi:** Uzun saplı galaların kolda taşındığı zarif bir model.
- **Kompakt el buketi:** Mini galaların sıkı bir şekilde bir araya getirildiği modern tasarım.
- **Karma buket:** Gala ile gül, orkide ya da okaliptüs birleşimi.

Sapların kurdele ya da saten ile sarılması buketin şık görünümünü tamamlar.

## Yakışan gelinlikler

Saten, krep ve sade kesimli, özellikle düz ve balık modeller galanın zarif çizgisiyle çok uyumludur. Minimalist bir görünüm isteyen gelinler için iyi bir seçimdir. Ayrıntılar için [minimalist düğün](/rehber/minimalist-dugun) yazısına göz atabilirsiniz.

## Dayanıklılık

Gala görece dayanıklı bir çiçektir ve düğün günü boyunca formunu iyi korur. Çiçek kenarları darbeyle kararabileceği için buketi dikkatli taşımak önemlidir.

## Yaka çiçeği

Mini gala, damat yaka çiçeği için en sık kullanılan çiçeklerden biridir. Gelin buketiyle uyumlu bir yaka çiçeği, fotoğraflarda bütünlük sağlar: [damat yaka çiçeği](/rehber/damat-yaka-cicegi)

## Nedime buketleri

Mini galalardan hazırlanan küçük buketler nedimeler için zarif ve uyumlu bir seçenektir. Nedime çiçekleri için [nedime buketi ve çiçekleri](/rehber/nedime-buketi-ve-cicekleri) yazısına bakabilirsiniz.

## Bütçe

Uzun saplı galalar mini galalara göre daha pahalı olabilir. Sade bir kol buketi az sayıda çiçekle yapılabildiği için bütçeyi dengeleyebilir.

${NOT_CICEK}`,
    faq: [
      { q: "Gala zambağı hangi gelinliğe yakışır?", a: "Saten, krep ve sade kesimli düz ya da balık gelinlikler galanın zarif çizgisiyle çok uyumludur." },
      { q: "Gala buket dayanıklı mı?", a: "Görece dayanıklıdır ve gün boyu formunu korur; çiçek kenarları darbeyle kararabileceği için dikkatli taşınmalıdır." },
      { q: "Damat yaka çiçeği gala olabilir mi?", a: "Evet, mini gala damat yaka çiçeği için sık tercih edilen bir çiçektir." },
    ],
    services: SERVIS,
    related: ["damat-yaka-cicegi", "nedime-buketi-ve-cicekleri", "minimalist-dugun"],
  },
  {
    slug: "kuru-cicek-gelin-buketi",
    title: "Kuru Çiçek Gelin Buketi: Kalıcı ve Doğal Bir Alternatif",
    metaTitle: "Kuru Çiçek Gelin Buketi: Artıları ve Seçim Rehberi",
    description: "Kuru çiçek gelin buketi için kullanılan çiçekler ve otlar, renk paletleri, artıları ve dikkat edilecekler, bohem ve rustik düğünlerle uyum, saklama ve hazırlık zamanı önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["kuru çiçek gelin buketi", "kurutulmuş çiçek buket", "pampas otu gelin buketi", "kalıcı gelin buketi", "bohem gelin buketi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Pampas otu, lavanta ve kurutulmuş çiçeklerle kalıcı ve doğal bir gelin buketi için rehber.",
    body: `Kuru çiçek buketleri, doğal dokuları, toprak tonları ve kalıcılığıyla son yıllarda özellikle bohem ve rustik düğünlerde çok tercih edilir. Canlı çiçek gibi solmaz, önceden hazırlanabilir ve düğünden sonra yıllarca saklanabilir.

## Kullanılan çiçek ve otlar

- Pampas otu
- Lavanta
- Kurutulmuş güller
- Başak ve kuru otlar
- Kurutulmuş okaliptüs
- Ölmez çiçek gibi doğal olarak kuru görünen çiçekler

## Renk paletleri

Kuru çiçek buketleri genellikle bej, krem, kum, terrakota ve kahve gibi doğal tonlarda hazırlanır. Bazı çiçekler boyanarak pudra, bordo ya da yeşil tonlarda da kullanılabilir.

## Artıları

- Solmaz ve sıcaktan etkilenmez.
- Düğünden haftalar önce hazırlanabilir.
- Düğünden sonra uzun süre saklanabilir.
- Mevsimden bağımsız olarak bulunabilir.

## Dikkat edilecekler

- Kuru çiçekler kırılgan olabilir; buketi taşırken ve fotoğraf çekiminde dikkatli olun.
- Bazı otlar ve pampas tüyleri dökülebilir; gelinliğe ve takım elbiseye takılmamasına dikkat edin.
- Alerjisi olan kişiler için polen ve toz durumu önceden değerlendirilmelidir.

## Karma buket

Kuru çiçekleri canlı çiçeklerle birleştiren karma buketler, hem kalıcı hem de taze bir görünüm sunar. Canlı ve yapay çiçek karşılaştırması için [gelin buketi canlı mı yapay mı](/rehber/gelin-buketi-canli-mi-yapay-mi) yazısına bakabilirsiniz.

## Yakışan temalar

Kuru çiçek buketi bohem, rustik ve kır düğünleriyle çok uyumludur. Tema fikirleri için [bohem düğün teması](/rehber/bohem-dugun-temasi) yazısına göz atabilirsiniz.

## Kendin yap

Kuru çiçekler, kendi buketini hazırlamak isteyen gelinler için de uygun bir malzemedir. Ayrıntılar için [kendin yap gelin buketi](/rehber/kendin-yap-gelin-buketi) yazısına bakabilirsiniz.

## Saklama

Kuru çiçek buketini doğrudan güneş ışığından ve nemden uzak bir yerde saklamak renklerinin uzun süre korunmasını sağlar.

${NOT_CICEK}`,
    faq: [
      { q: "Kuru çiçek gelin buketi ne zaman hazırlanır?", a: "Solmadığı için düğünden haftalar önce hazırlanabilir." },
      { q: "Kuru çiçek buketin dezavantajı var mı?", a: "Kırılgan olabilir ve bazı otlar dökülebilir; dikkatli taşımak gerekir." },
      { q: "Kuru çiçek buket nasıl saklanır?", a: "Doğrudan güneş ışığından ve nemden uzak bir yerde saklamak renklerini korur." },
    ],
    services: SERVIS,
    related: ["gelin-buketi-canli-mi-yapay-mi", "bohem-dugun-temasi", "kendin-yap-gelin-buketi"],
  },
];
