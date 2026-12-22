import type { Guide } from "./types";

/** Gelenekler, süsleme ve evlilik sonrası (5. dalga). Yöresel uygulamalar örnek olarak verilir, genelleme yapılmaz. */
const D = "2026-12-16";

export const EK_GELENEK: Guide[] = [
  {
    slug: "gelin-hamami-nedir",
    title: "Gelin Hamamı Nedir? Gelenek, Hazırlık ve Modern Alternatifler",
    metaTitle: "Gelin Hamamı Nedir? Nasıl Yapılır, Neler Götürülür?",
    description: "Gelin hamamı geleneği nedir, ne zaman ve nasıl yapılır? Hamama götürülecekler, ikramlar, müzik, kimlerin davet edileceği ve spa ya da otel hamamında modern gelin hamamı fikirleri.",
    audience: "gelin",
    topic: "kina",
    keywords: ["gelin hamamı", "gelin hamamı nedir", "gelin hamamına ne götürülür", "gelin hamamı organizasyonu", "hamam eğlencesi"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Düğün öncesinin en eski kadın geleneklerinden biri: gelin hamamının anlamı, hazırlığı ve modern yorumları.",
    body: `Gelin hamamı, düğünden önce gelinin kadın akrabaları ve arkadaşlarıyla birlikte hamama gittiği, müzikli, ikramlı ve eğlenceli bir gelenektir. Anadolu'nun ve Balkanların birçok yerinde yüzyıllardır yaşatılır. Günümüzde hem geleneksel tarihi hamamlarda hem de otel ve spa hamamlarında yeniden popüler hale geliyor.

## Gelin hamamının anlamı

Geleneksel olarak gelin hamamı, gelinin baba evinden ayrılmadan önce arınması, bakım görmesi ve kadın büyükleriyle vedalaşmasının bir simgesidir. Aynı zamanda iki ailenin kadınlarının tanıştığı ve kaynaştığı bir buluşma olarak da işlev görür. Ayrıntılar yöreden yöreye değişir; bazı yerlerde damat tarafının kadınları da davet edilir.

## Ne zaman yapılır?

Gelin hamamı genellikle düğünden veya kına gecesinden birkaç gün önce yapılır. Kına gecesiyle aynı güne denk getirmek gelini yorabilir. Ciltte kızarıklık oluşabileceği için düğünden hemen önceki güne koymamak da iyi bir fikirdir; yoğun kese ve sıcak, hassas ciltlerde geçici kızarıklık yapabilir.

## Gelin hamamına kimler davet edilir?

- Gelinin annesi, kız kardeşleri ve yakın kadın akrabaları
- Damadın annesi ve kız kardeşleri (aileye göre)
- Gelinin yakın kadın arkadaşları
- Nedimeler

Hamamın kapasitesi sınırlı olduğu için davetli sayısını mekânla birlikte belirleyin.

## Geleneksel akış

1. **Karşılama:** Misafirler hamamda toplanır, peştemallerini kuşanır.
2. **Gelinin girişi:** Bazı yörelerde gelin, başında tülle ve mumlar eşliğinde hamama alınır.
3. **Kese ve köpük:** Gelin, natır veya yakınları tarafından keselenir, köpüklenir.
4. **Müzik ve eğlence:** Darbuka, def ve türkülerle eğlenilir. Bazı yörelerde hamama özel maniler söylenir.
5. **İkram:** Şerbet, lokum, meyve ve hamur işleri ikram edilir.
6. **Kapanış:** Gelin ve misafirler dinlenme alanında sohbet eder.

## Gelin hamamına ne götürülür?

- Peştemal ve havlu
- Nalın veya kaymaz terlik
- Kese, sabun, şampuan
- Tarak, saç tokası ve saç kurutma için havlu
- Temiz iç çamaşırı ve rahat kıyafet
- Nemlendirici krem
- Gelin için özel bir bornoz veya işlemeli peştemal (hatıra olarak)

Hamamın neleri sağladığını önceden sorun; birçok hamam peştemal, havlu ve kese hizmeti verir.

## İkram fikirleri

- Gül veya demirhindi şerbeti
- Lokum ve akide şekeri
- Taze meyve tabağı
- Börek ve kurabiye
- Bol su ve soğuk içecekler (sıcakta su kaybı olur)

Hamamın dışarıdan yiyecek getirilmesine izin verip vermediğini sorun.

## Modern gelin hamamı

Tarihi hamam bulmak zorsa veya daha konforlu bir ortam isteniyorsa:

- **Otel veya spa hamamı:** Özel kiralanabilen alanlar, masaj ve bakım hizmetleriyle birleştirilebilir.
- **Spa günü:** Hamam yerine bir spa merkezinde cilt bakımı ve masajla geçen bir gün.
- **Tematik parti:** Hamam konseptli, peştemal ve nalınlarla süslenmiş bir ev partisi.

Gelin hamamını bekârlığa veda partisinin yerine de yapabilirsiniz. Fikirler için [bekârlığa veda partisi fikirleri](/rehber/bekarliga-veda-partisi-fikirleri) rehberimize bakın.

## Sağlık ve güvenlik notları

- Hamile, tansiyon veya kalp rahatsızlığı olan misafirler sıcak bölümde uzun süre kalmamalıdır.
- Kaygan zeminlere karşı nalın veya kaymaz terlik kullanın.
- Bol su için ve sıcak bölümde dinlenme molaları verin.

Düğün öncesi bakım takvimi için [gelin cilt bakımı](/rehber/gelin-cilt-bakimi) yazımıza göz atın.`,
    faq: [
      { q: "Gelin hamamı nedir?", a: "Düğünden önce gelinin kadın akrabaları ve arkadaşlarıyla birlikte hamama gittiği, müzikli ve ikramlı geleneksel bir kutlamadır. Gelinin arınması ve baba evinden ayrılmadan önce vedalaşmasının simgesi olarak bilinir." },
      { q: "Gelin hamamı ne zaman yapılır?", a: "Genellikle düğünden veya kına gecesinden birkaç gün önce yapılır. Cilt kızarıklığı riski nedeniyle düğünden hemen önceki güne koymamak önerilir." },
      { q: "Gelin hamamına ne götürülür?", a: "Peştemal, havlu, nalın veya kaymaz terlik, kese, sabun, şampuan, tarak, temiz kıyafet ve nemlendirici. Hamamın neleri sağladığını önceden sorun." },
    ],
    services: [{ label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" }, { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }],
    related: ["kina-gecesi-nasil-yapilir", "bekarliga-veda-partisi-fikirleri", "gelin-cilt-bakimi"],
  },
  {
    slug: "gelin-alma-gelenekleri",
    title: "Gelin Alma Gelenekleri: Kırmızı Kuşak, Kapı Tutma ve Uğurlama",
    metaTitle: "Gelin Alma Gelenekleri: Kırmızı Kuşak ve Kapı Tutma",
    description: "Gelin alma nasıl yapılır? Kırmızı kuşak bağlama, kapı tutma ve bahşiş, gelinin baba evinden uğurlanması, konvoy ve yeni eve giriş gelenekleri ile planlama ipuçları.",
    audience: "cift",
    keywords: ["gelin alma", "gelin alma gelenekleri", "kırmızı kuşak", "kapı tutma bahşiş", "gelin çıkarma"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Düğün gününün en duygusal anı: gelin almanın gelenekleri, anlamları ve sorunsuz geçmesi için planlama.",
    body: `Gelin alma, düğün gününde damat ve ailesinin gelini baba evinden alıp düğün yerine veya yeni evine götürdüğü geleneksel bölümdür. Hem duygusal hem eğlenceli anlar içerir. Gelenekler yöreden yöreye değişse de bazı unsurlar Türkiye'nin pek çok yerinde ortaktır.

## Gelin almanın genel akışı

1. Damat, ailesi ve yakınları konvoy halinde gelinin evine gelir.
2. Kapıda gelin tarafının gençleri kapıyı tutar ve bahşiş ister.
3. İçeride gelinin beline kırmızı kuşak bağlanır.
4. Gelin, ailesiyle vedalaşır ve dualarla uğurlanır.
5. Gelin ve damat gelin arabasıyla düğün yerine veya yeni eve geçer.

## Kırmızı kuşak

Gelinin beline kırmızı kuşak bağlanması, gelin almanın en bilinen geleneklerinden biridir. Kuşağı genellikle gelinin babası, ağabeyi veya ailenin bir erkek büyüğü bağlar. Kuşak bağlanırken iyi dilekler söylenir ve dua edilir.

Geleneksel olarak kuşağın anlamı hakkında farklı yorumlar vardır; çoğu aile için bu an, babanın kızını yeni hayatına uğurlamasının ve ailenin hayır duasının simgesidir. Kuşağın üç kez dolanması veya düğümün belirli bir şekilde atılması gibi ayrıntılar yöreye göre değişir.

## Kapı tutma ve bahşiş

Gelinin evinin kapısında, gelinin kardeşleri veya genç akrabaları kapıyı tutar ve damat tarafından "bahşiş" ister. Bu gelenek eğlenceli bir pazarlık şeklinde geçer.

- Sağdıcın yanında bahşiş için ayrılmış bir zarf bulunsun.
- Bahşiş miktarı konusunda önceden ailelerle konuşmak, kapıda uzun beklemeleri önler.
- Pazarlık eğlenceli tutulmalı; zaman planını aksatacak kadar uzamamalıdır.

Bazı yörelerde gelin arabasının önü de kesilir ve benzer şekilde bahşiş istenir.

## Gelinin uğurlanması

Gelinin baba evinden ayrılışı genellikle duygusal anlara sahne olur:

- Gelin, anne babasının elini öper ve helallik alınır.
- Bazı ailelerde gelinin arkasından Kur'an okunur veya dua edilir.
- Bazı yörelerde gelin, evden çıkarken arkasına dönüp bakmaz; bunun yeni yuvasında kalıcı olmasını simgelediği söylenir.

Bu anlar için fotoğrafçınızla konuşun; en doğal ve duygusal kareler genellikle burada çıkar.

## Yeni eve giriş gelenekleri

Bazı yörelerde gelin, yeni evine girerken küçük ritüellerle karşılanır:

- Kapının eşiğinde nar kırılması (bereket dileği olarak)
- Gelinin eline bal sürülüp kapıya dokundurulması (tatlı dilli bir yuva dileği olarak)
- Gelin kapıdan girerken başından para veya şeker serpilmesi

Bu gelenekler bölgeden bölgeye değişir ve her ailede uygulanmaz. Ailenizin büyüklerine sorarak sizin için anlamlı olanları seçin.

## Gelin alma için zaman planı

Gelin alma, düğün gününün takviminde en çok gecikme yaşanan bölümlerden biridir. Zaman planı yaparken:

- Kuaför ve makyajın bitiş saatini gelin alma saatine göre ayarlayın.
- Konvoyun yol süresine trafik payı ekleyin.
- Kapı tutma ve vedalaşma için en az yarım saat ayırın.
- Gelin alma sonrası fotoğraf çekimi planlanıyorsa onu da hesaba katın.

Konvoy ve araç için [gelin arabası süsleme](/rehber/gelin-arabasi-susleme), günün tamamı için [düğün günü akışı](/rehber/dugun-gunu-akisi) rehberlerimize bakın.`,
    faq: [
      { q: "Gelin alırken kırmızı kuşağı kim bağlar?", a: "Genellikle gelinin babası, ağabeyi veya ailenin bir erkek büyüğü bağlar. Uygulama aileye ve yöreye göre değişebilir." },
      { q: "Kapı tutma nedir?", a: "Gelin almada gelinin kardeşleri veya genç akrabalarının kapıyı tutup damat tarafından eğlenceli bir pazarlıkla bahşiş istemesi geleneğidir." },
      { q: "Gelin alma ne kadar sürer?", a: "Aileye ve geleneklere göre değişir. Kapı tutma ve vedalaşma için en az yarım saat ayırmak, konvoyun yol süresine de trafik payı eklemek önerilir." },
    ],
    services: [{ label: "Gelin arabası", href: "/kategori/gelin-arabasi" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }],
    related: ["dugun-gunu-akisi", "gelin-arabasi-susleme", "yoresel-dugun-gelenekleri"],
  },
  {
    slug: "yoresel-dugun-gelenekleri",
    title: "Yöresel Düğün Gelenekleri: Anadolu'nun Dört Bir Yanından Örnekler",
    metaTitle: "Yöresel Düğün Gelenekleri: Anadolu'dan Örnekler",
    description: "Türkiye'de düğün gelenekleri yöreden yöreye nasıl değişir? Düğün bayrağı, davul zurna, horon, zeybek, halay, çeyiz taşıma gibi gelenekler ile iki yöreden ailenin düğünü.",
    audience: "cift",
    keywords: ["düğün gelenekleri", "yöresel düğün", "anadolu düğün gelenekleri", "karadeniz düğünü", "türk düğün gelenekleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Davul zurnadan horona, düğün bayrağından çeyiz taşımaya: Anadolu düğün geleneklerinden örnekler ve iki farklı yöreden ailelerin düğünü.",
    body: `Türkiye'de düğün yalnızca bir gecelik kutlama değil, çoğu zaman günlere yayılan ve yöreden yöreye farklılaşan bir gelenekler bütünüdür. Aynı il içinde bile köyden köye değişen uygulamalar bulunur. Bu yazıda yaygın geleneklerden örnekler veriyoruz; ailenizin yöresindeki uygulamaları en iyi büyükleriniz bilir.

> Aşağıdaki örnekler genelleme değildir. Bir bölgede anlatılan gelenek, o bölgenin her yerinde aynı şekilde uygulanmayabilir.

## Anadolu'nun birçok yerinde ortak gelenekler

- **Kız isteme ve söz:** Damat tarafının ailesiyle birlikte kız evini ziyaret etmesi ve "Allah'ın emri, Peygamber'in kavli ile" sözüyle kızı istemesi. Ayrıntılar için [kız isteme rehberi](/rehber/kiz-isteme-rehberi).
- **Kına gecesi:** Gelinin ellerine kına yakılan, türkülerle duygusal anların yaşandığı gece. [Kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir).
- **Çeyiz serme ve taşıma:** Gelinin çeyizinin sergilenmesi ve yeni eve taşınması. [Çeyiz serme geleneği](/rehber/ceyiz-serme-gelenegi).
- **Takı töreni:** Düğünde gelin ve damada takı takılması.
- **Gelin alma:** Kırmızı kuşak, kapı tutma ve uğurlama. [Gelin alma gelenekleri](/rehber/gelin-alma-gelenekleri).

## Düğün bayrağı

Anadolu'nun bazı yörelerinde düğün evine, düğünün başladığını haber veren bir bayrak dikilir. Bayrağın direğinin ucuna elma, soğan veya ayna gibi süsler takılabilir. Bayrağın kim tarafından, ne zaman ve nasıl dikileceği yöreye göre değişir; bazı yerlerde bayrak dikme ayrı bir tören olarak eğlenceyle kutlanır.

## Müzik ve oyunlar

Müzik, yöresel düğünlerin en belirgin farkıdır:

- **Davul zurna:** Anadolu'nun pek çok yerinde düğünün vazgeçilmezidir. Gelin almadan halaya kadar günün her bölümüne eşlik eder.
- **Halay:** Doğu ve Güneydoğu Anadolu'nun yanı sıra Türkiye'nin her yerinde düğünlerin en kalabalık anlarındandır.
- **Horon ve kemençe:** Karadeniz düğünlerinin simgesidir.
- **Zeybek:** Ege'de düğünlerde sık oynanan, ağırbaşlı ve gösterişli bir oyundur.
- **Karşılama ve çiftetelli:** Trakya ve Marmara'da sık görülen, hareketli oyunlardır.
- **Bağlama ve yerel türküler:** İç Anadolu ve birçok yörede düğünlerin ve kına gecelerinin temel müziğidir.

Müzik ekibinizle ailelerinizin yöresine ait türküleri ve oyun havalarını önceden konuşun. Ayrıntılar için [düğün müziği: DJ mi orkestra mı](/rehber/dugun-muzigi-dj-orkestra).

## Düğün yemeği gelenekleri

Bazı yörelerde düğün yemeği hâlâ kazanlarda, düğün evinde veya köy meydanında pişirilir. Düğün çorbası, keşkek, etli pilav, zerde ve yöresel tatlılar bu sofraların bilinen lezzetleridir. Salon düğünlerinde bile yöresel bir yemeği menüye eklemek misafirleri mutlu eder. Fikirler için [düğün yemeği menüsü](/rehber/dugun-yemegi-menusu).

## Düğünün süresi

Şehir düğünleri genellikle tek bir akşamda tamamlanırken, bazı yörelerde düğünler kına gecesi, düğün günü ve sonrasındaki ziyaretlerle birkaç güne yayılır. Şehir dışından gelecek misafirler için bu programı önceden paylaşmak önemlidir.

## Farklı yörelerden iki aile

Gelin ve damadın aileleri farklı yörelerden geliyorsa düğün, iki kültürün buluşma noktası olabilir:

- **Önce konuşun:** Her ailenin hangi gelenekleri önemsediğini öğrenin ve bir liste yapın.
- **Dengeyi kurun:** Kına gecesi bir ailenin, düğün müziği iki ailenin geleneklerini yansıtabilir.
- **Misafirleri bilgilendirin:** Bilinmeyen bir gelenek uygulanacaksa sunucunun kısa bir açıklama yapması misafirlerin katılımını artırır.
- **Esneklik:** Her geleneği eksiksiz uygulamak zorunda değilsiniz. Sizin için anlamlı olanları seçin.

## Gelenekleri yaşatmanın modern yolları

- Davetiyede veya düğün programında ailelerin yöresine ait bir motif kullanmak
- Nikâh şekeri olarak yöresel bir lezzet vermek; fikirler için [nikâh şekeri fikirleri](/rehber/nikah-sekeri-fikirleri)
- Masa isimlerini ailelerin memleketlerinden yer adlarıyla belirlemek
- Büyüklerden geleneklerle ilgili anılarını anlatan kısa bir video hazırlamak`,
    faq: [
      { q: "Türk düğün gelenekleri nelerdir?", a: "Kız isteme ve söz, kına gecesi, çeyiz serme, gelin alma, kırmızı kuşak, takı töreni, davul zurna ve halay Türkiye'nin birçok yerinde görülen geleneklerdendir. Ayrıntılar yöreden yöreye değişir." },
      { q: "Düğün bayrağı nedir?", a: "Anadolu'nun bazı yörelerinde düğün evine düğünün başladığını haber vermek için dikilen bayraktır. Direğin ucuna elma, soğan veya ayna gibi süsler takılabilir; uygulama yöreye göre değişir." },
      { q: "Farklı yörelerden ailelerin düğünü nasıl planlanır?", a: "Her ailenin önemsediği gelenekleri önceden konuşup listeleyin, müzik ve programda iki tarafa da yer verin ve bilinmeyen gelenekleri misafirlere kısaca açıklayın." },
    ],
    services: [{ label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Catering", href: "/kategori/catering" }],
    related: ["gelin-alma-gelenekleri", "kina-gecesi-nasil-yapilir", "ceyiz-serme-gelenegi"],
  },
  {
    slug: "kina-gecesi-susleme",
    title: "Kına Gecesi Süsleme Fikirleri: Mekân, Gelin Tahtı ve Renkler",
    metaTitle: "Kına Gecesi Süsleme Fikirleri: Gelin Tahtı ve Dekor",
    description: "Kına gecesi nasıl süslenir? Gelin tahtı ve oturma alanı, kırmızı ve mor renk paleti, mumlar, fenerler, masa süsleme, evde ve salonda kına gecesi dekoru için uygulanabilir fikirler.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına gecesi süsleme", "kına süslemesi", "gelin tahtı", "kına gecesi dekor", "evde kına süsleme"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Gelin tahtından mumlu fenerlere: kına gecenizi geleneksel ve şık bir atmosfere büründürecek süsleme fikirleri.",
    body: `Kına gecesinin atmosferi, büyük ölçüde süslemeyle oluşur. Geleneksel kırmızı ve mor tonları, mum ışığı ve işlemeli kumaşlar, gecenin duygusal anlarını daha da özel kılar. İster evde ister salonda yapın, birkaç doğru dokunuşla etkileyici bir dekor kurabilirsiniz.

## Renk paleti

Kına gecesinin geleneksel renkleri kırmızı ve mordur. Bu renkler gelinin kınalığı ve kına örtüsüyle uyum sağlar. Alternatif paletler:

- **Klasik:** Kırmızı, bordo ve altın
- **Romantik:** Mor, lila ve gümüş
- **Modern:** Pudra, gül kurusu ve altın
- **Bohem:** Hardal, terrakota ve kahverengi

Seçtiğiniz paleti gelinin kınalığıyla birlikte düşünün; gelin, dekorun içinde kaybolmamalı, öne çıkmalıdır. Kınalık seçimi için [kınalık ve bindallı seçimi](/rehber/kinalik-ve-bindalli-secimi).

## Gelin tahtı ve oturma alanı

Gelin tahtı, kına gecesinin odak noktasıdır ve gelinin oturduğu, kınanın yakıldığı alandır:

- **Taht veya özel koltuk:** Kadife kaplı, oymalı veya varaklı bir koltuk.
- **Arka plan:** Kırmızı veya mor perdeler, çiçek duvarı, işlemeli bir örtü veya ışıklı bir fon.
- **Zemin:** Kilim, halı veya minderler. Gelinin etrafında dönülecek alanı boş bırakın.
- **Yan masalar:** Kına tepsisi ve mumlar için küçük sehpalar.

Bu alan gecenin en çok fotoğraflanan yeri olacağı için ışığını iyi ayarlayın.

## Işık ve mumlar

- **Mumlar:** Kına yakma anında ışıkların kısılıp mumların yakılması geleneğin en etkileyici anıdır. Mekânın açık alev kurallarını sorun.
- **Fenerler:** Bakır veya metal fenerler, oryantal bir atmosfer yaratır.
- **Zincir ışıklar:** Tavandan veya duvarlardan sarkıtılan sıcak ışıklar.
- **LED mumlar:** Açık alevin yasak olduğu mekânlarda veya çocukların bulunduğu alanlarda güvenli bir seçenek.

## Masa süsleme

- Kırmızı veya mor masa örtüleri ve altın rengi runner
- Masaların ortasında mumlar, gül yaprakları ve küçük kına kaseleri
- Lokum, akide şekeri veya kına keselerinin masalarda sergilenmesi
- Bakır tepsiler ve geleneksel çay bardakları

Masa süslemesi için genel fikirler [düğün masa süsleme](/rehber/dugun-masa-susleme) rehberimizde.

## Evde kına gecesi süsleme

Evde yapılan kına geceleri samimi ve bütçe dostudur:

- Salonun bir köşesini gelin tahtı olarak düzenleyin.
- Mobilyaları kenarlara alarak dans ve halay için alan açın.
- Kapıya kırmızı kurdele ve "Kına gecesine hoş geldiniz" yazılı bir pano asın.
- Balkon veya bahçe varsa zincir ışıklar ve fenerlerle süsleyin.
- Minderler ve yer yastıklarıyla ek oturma alanı oluşturun.

## Fotoğraf köşesi

- İsim panosu ve kına gecesi temalı bir fon
- Fesler, yemeniler ve tefler gibi eğlenceli aksesuarlar
- Gelin ve arkadaşları için bir "kına kızları" köşesi

## Güvenlik

- Mumları perdelerden, kına örtüsünden ve kalabalıktan uzak tutun.
- Gelinin etrafında mumlarla dönülürken uzun saçlara ve uçuşan kumaşlara dikkat edin.
- Çocukların mumlara erişememesini sağlayın.

Kına tepsisi için [kına tepsisi ve kına keseleri](/rehber/kina-tepsisi-ve-kina-keseleri), oyunlar için [kına gecesi oyunları](/rehber/kina-gecesi-oyunlari) yazılarımıza bakın.`,
    faq: [
      { q: "Kına gecesi süslemesi hangi renk olmalı?", a: "Geleneksel renkler kırmızı ve mordur. Pudra, gül kurusu ve altın gibi modern paletler de tercih edilir. Renkleri gelinin kınalığıyla uyumlu seçin." },
      { q: "Gelin tahtı nedir?", a: "Kına gecesinde gelinin oturduğu ve kınasının yakıldığı, özel olarak süslenmiş koltuk ve çevresidir. Gecenin odak noktası ve en çok fotoğraflanan alanıdır." },
      { q: "Evde kına gecesi nasıl süslenir?", a: "Salonun bir köşesini gelin tahtı olarak düzenleyin, dans için alan açın, kırmızı veya mor tonlarda kumaşlar, mumlar ve zincir ışıklar kullanın, minderlerle ek oturma alanı oluşturun." },
    ],
    services: [{ label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "Çiçekçi", href: "/kategori/cicekci" }],
    related: ["kina-gecesi-nasil-yapilir", "kina-tepsisi-ve-kina-keseleri", "kina-gecesi-oyunlari"],
  },
];
