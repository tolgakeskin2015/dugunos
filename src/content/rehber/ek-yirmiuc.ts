import type { Guide } from "./types";

/** 23. dalga: evlilik başvurusu, nişan için neler alınır, damat ayakkabısı, baba-kız dansı, gelin ve damadın birbirine hediyesi, gelinin ilk bayramı. */
const D = "2026-12-17";

export const EK_YIRMIUC: Guide[] = [
  {
    slug: "evlilik-basvurusu-nasil-yapilir",
    title: "Evlilik Başvurusu Nasıl Yapılır? Adım Adım Nikâh Başvurusu",
    metaTitle: "Evlilik Başvurusu Nasıl Yapılır? Adım Adım Nikâh Başvurusu",
    description: "Evlilik başvurusu nereye ve nasıl yapılır? Belediye evlendirme memurluğu ve müftülük, gerekli belgeler, evlenme beyannamesi, online randevu ve başvuru sonrası süreç.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlilik başvurusu nasıl yapılır", "nikah başvurusu", "evlenme başvurusu", "evlendirme memurluğu başvuru", "müftülük nikah başvurusu"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh için başvurunun nereye yapıldığı, hangi belgelerin istendiği ve başvurudan nikâh gününe kadar süreç.",
    body: `Resmî nikâh için ilk adım evlilik (evlenme) başvurusudur. Süreç zor değildir, ancak belgelerin eksiksiz olması ve tarihin erken planlanması işleri kolaylaştırır. Uygulama ayrıntıları belediyeden belediyeye değişebildiği için başvurmadan önce ilgili evlendirme memurluğunu aramanızı öneririz.

## Başvuru nereye yapılır?

- **Belediye evlendirme memurluğu:** En yaygın yoldur. Çiftlerden birinin yerleşim yerindeki belediyeye başvurulur.
- **İl ve ilçe müftülükleri:** Müftülükler de resmî nikâh kıyma yetkisine sahiptir. Başvuru ve belgeler belediyeye benzer şekildedir.
- **Yurt dışında:** Türk vatandaşları dış temsilciliklerde de evlenebilir. Ayrıntılar için [Yurt dışında evlenmek](/rehber/yurt-disinda-evlenmek).

## Gerekli belgeler (genel liste)

- Çiftin kimlik kartları,
- Vesikalık fotoğraflar (adet belediyeye göre değişir),
- Evlenmeye engel bir hastalık olmadığını gösteren sağlık raporu,
- Çiftin birlikte imzaladığı evlenme beyannamesi (başvuru sırasında doldurulur),
- Yabancı uyruklu eş için ek belgeler.

Belgelerin ayrıntısı için [Nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler) ve [Evlilik sağlık raporu](/rehber/evlilik-saglik-raporu) yazılarımıza bakın.

## Adım adım başvuru

1. **Tarih ve saat seçimi:** Nikâh salonlarında özellikle yaz aylarında ve hafta sonlarında yoğunluk olur. Önce uygun tarihleri öğrenin. Bkz. [Nikâh salonu rezervasyonu](/rehber/nikah-salonu-rezervasyonu).
2. **Sağlık raporu:** Aile hekiminden ya da yetkili sağlık kuruluşundan alınır; sonuçların çıkması birkaç gün sürebilir.
3. **Belgelerin hazırlanması:** Fotoğraf ve kimliklerin güncel olduğundan emin olun.
4. **Başvuru günü:** Çiftin birlikte gitmesi istenir. Evlenme beyannamesi memur önünde imzalanır.
5. **Ücretler:** Nikâh ücreti belediyeye, güne ve salona göre değişir; başvuru sırasında öğrenin.
6. **Şahitler:** Nikâh günü iki reşit şahit gerekir. Bkz. [Nikâh şahidi](/rehber/nikah-sahidi).

## Online randevu ve ön başvuru

Birçok belediye nikâh tarihi için internet sitesi üzerinden online randevu veya ön başvuru imkânı sunar. Bazı belediyelerin hizmetlerine e-Devlet üzerinden de ulaşılabilir. Ancak beyannamenin imzalanması için çoğu durumda çiftin evlendirme memurluğuna bizzat gitmesi gerekir.

## Başvuru sonrası

- Başvurudan sonra nikâh belirli bir süre içinde kıyılmalıdır; bu süre geçerse başvurunun yenilenmesi gerekebilir. Süreyi memurluğa sorun.
- Başka bir şehirde nikâh kıyılacaksa, başvurunun yapıldığı yerden evlenme izin belgesi alınır. Bkz. [Evlilik izni](/rehber/evlilik-izni).
- Nikâh sonrasında aile cüzdanı törende verilir. Ardından yapılacak işlemler için [Evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler) yazımıza göz atın.`,
    faq: [
      { q: "Evlilik başvurusu nereye yapılır?", a: "Çiftlerden birinin yerleşim yerindeki belediye evlendirme memurluğuna ya da il ve ilçe müftülüklerine yapılabilir." },
      { q: "Evlilik başvurusu online yapılabilir mi?", a: "Birçok belediye online randevu veya ön başvuru sunar; ancak evlenme beyannamesinin imzalanması için çoğu durumda çiftin memurluğa bizzat gitmesi gerekir." },
      { q: "Evlilik başvurusu için hangi belgeler gerekir?", a: "Genel olarak kimlik kartları, vesikalık fotoğraflar, sağlık raporu ve evlenme beyannamesi istenir; ayrıntılar belediyeye göre değişebilir." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["nikah-icin-gerekli-belgeler", "evlilik-saglik-raporu", "nikah-salonu-rezervasyonu"],
    sources: [{ label: "4721 sayılı Türk Medeni Kanunu", href: "https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4721&MevzuatTur=1&MevzuatTertip=5" }],
  },
  {
    slug: "nisan-icin-neler-alinir",
    title: "Nişan İçin Neler Alınır? Kız ve Erkek Tarafı Nişan Listesi",
    metaTitle: "Nişan İçin Neler Alınır? Kız ve Erkek Tarafı Nişan Listesi",
    description: "Nişan için neler alınır? Erkek tarafı ve kız tarafının hazırladıkları: nişan yüzüğü, takılar, nişan tepsisi, çikolata, kurdele, kıyafetler ve ikram listesi.",
    audience: "cift",
    keywords: ["nişan için neler alınır", "nişanda erkek tarafı ne alır", "nişanda kız tarafı ne alır", "nişan malzemeleri", "nişan listesi"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Nişan hazırlığında iki tarafın da alması gerekenleri tek listede topladık: yüzük, takı, tepsi, ikram ve kıyafet.",
    body: `Nişan, söz ile düğün arasındaki en önemli adımdır ve hazırlığı birkaç hafta sürebilir. Aşağıdaki liste yaygın gelenekleri özetler; yöreden yöreye ve aileden aileye değişebilir. İki ailenin önceden konuşması, eksik ya da fazla alımı önler.

## Erkek tarafının aldıkları (yaygın)

- **Nişan yüzükleri:** Kurdeleyle birbirine bağlanacak iki yüzük. Ayrıntılar için [Söz yüzüğü ve nişan yüzüğü](/rehber/soz-yuzugu-ve-nisan-yuzugu).
- **Geline takılar:** Bilezik, kolye, küpe ya da set; yöreye göre değişir.
- **Nişan bohçası:** Gelin için kıyafet, ayakkabı, çanta, parfüm ve kişisel bakım ürünleri.
- **Çikolata ve çiçek:** Kız evine götürülen çikolata ve çiçek.
- **Gelin için nişan elbisesi:** Bazı yörelerde erkek tarafı alır.

## Kız tarafının hazırladıkları (yaygın)

- **Nişan tepsisi:** Yüzüklerin konduğu süslü tepsi. Bkz. [Nişan tepsisi süsleme](/rehber/nisan-tepsisi-susleme).
- **Kurdele ve makas:** Genellikle kırmızı kurdele ve süslü makas.
- **Damat bohçası:** Damat için gömlek, kravat, kol düğmesi, saat ya da parfüm gibi hediyeler.
- **İkramlar:** Pasta, tatlı, kuru pasta, çay ve meşrubat; nişan yemekli ise yemek menüsü. Bkz. [Nişan yemeği menüsü](/rehber/nisan-yemegi-menusu).
- **Mekân ve süsleme:** Nişan evde değilse mekân, masa süslemesi ve müzik.

## Ortak hazırlıklar

- **Nişan pastası:** Bkz. [Nişan pastası seçimi](/rehber/nisan-pastasi-secimi).
- **Fotoğrafçı:** Nişan anlarını kaydetmek için. Bkz. [Nişan fotoğraf çekimi](/rehber/nisan-fotograf-cekimi).
- **Kıyafetler:** Gelin için nişan elbisesi, damat için takım elbise. Bkz. [Nişan elbisesi seçimi](/rehber/nisan-elbisesi-secimi).
- **Kuaför ve makyaj:** Bkz. [Nişan makyajı ve saçı](/rehber/nisan-makyaji-ve-saci).
- **Davet:** Misafir listesi ve davet mesajları.

## Kontrol listesi: nişan günü unutulmaması gerekenler

1. Yüzükler ve yüzük kutusu,
2. Kurdele ve makas,
3. Nişan tepsisi,
4. Takılar ve takı için iğneler,
5. Pasta bıçağı ve servis malzemeleri,
6. Konuşma yapacak büyüğün hazırlığı. Örnekler için [Nişan konuşması örnekleri](/rehber/nisan-konusmasi-ornekleri).

Nişan organizasyonunun genel akışı için [Nişan ve söz organizasyonu](/rehber/nisan-ve-soz-organizasyonu) yazımıza bakabilirsiniz.`,
    faq: [
      { q: "Nişanda erkek tarafı ne alır?", a: "Yaygın olarak nişan yüzükleri, geline takılar, nişan bohçası, çikolata ve çiçek erkek tarafı tarafından alınır; yöreye göre değişebilir." },
      { q: "Nişanda kız tarafı ne hazırlar?", a: "Nişan tepsisi, kurdele ve makas, damat bohçası, ikramlar ve çoğu zaman mekân ile süsleme kız tarafının hazırladıkları arasındadır." },
      { q: "Nişan yüzüğünü kim alır?", a: "Geleneksel olarak nişan yüzüklerini erkek tarafı alır; günümüzde çiftin birlikte seçmesi de yaygındır." },
    ],
    services: [{ label: "Alyans", href: "/kategori/alyans" }, { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" }],
    related: ["nisan-ve-soz-organizasyonu", "soz-yuzugu-ve-nisan-yuzugu", "nisan-tepsisi-susleme"],
  },
  {
    slug: "damat-ayakkabisi-secimi",
    title: "Damat Ayakkabısı Seçimi: Model, Renk ve Rahatlık Rehberi",
    metaTitle: "Damat Ayakkabısı Seçimi: Model, Renk ve Rahatlık Rehberi",
    description: "Damat ayakkabısı nasıl seçilir? Oxford, derby, loafer ve rugan modeller, takım elbise rengiyle uyum, kemer ve çorap kombini, alıştırma ve rahatlık için öneriler.",
    audience: "damat",
    keywords: ["damat ayakkabısı", "damatlık ayakkabı", "damat ayakkabısı modelleri", "rugan ayakkabı damat", "smokin ayakkabısı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Damatlığa uygun ayakkabı modelleri, renk uyumu ve düğün günü rahatlığı için bilmeniz gerekenler.",
    body: `Damat ayakkabısı, kombinin en çok gözden kaçan ama fotoğraflarda en çok fark edilen parçalarından biridir. Gün boyu ayakta kalacağınız ve dans edeceğiniz için şıklık kadar rahatlık da önemlidir.

## Ayakkabı modelleri

- **Oxford:** Bağcıkları kapalı sistemdir; en resmî ve klasik seçimdir. Takım elbise ve smokinle uyumludur.
- **Derby:** Bağcıkları açık sistemdir; oxford'a göre biraz daha rahat bir görünümü ve geniş ayaklar için konforu vardır.
- **Rugan (parlak deri):** Smokin ile klasik eşleşmedir; akşam düğünlerinde çok şık durur.
- **Loafer:** Bağcıksız modeldir; kır ve yaz düğünlerinde, daha rahat damatlıklarla tercih edilebilir.
- **Monk strap:** Tokalı modeldir; modern ve iddialı bir görünüm sağlar.

## Renk seçimi ve uyum

- **Siyah:** Siyah, lacivert ve koyu gri takımlarla en güvenli seçimdir; smokinde standarttır.
- **Kahverengi tonları:** Lacivert, gri, bej ve açık renk takımlarla, özellikle gündüz ve kır düğünlerinde şık durur.
- **Bordo/koyu kahve:** Lacivert takımlarla karakterli bir kombin oluşturur.
- **Kemer:** Ayakkabıyla aynı renk ve benzer deri tonunda olmalıdır.
- **Çorap:** Pantolon rengine yakın tonlar boyu uzun gösterir. Eğlenceli desenli çoraplar da fotoğraflarda hoş bir detay olabilir.

Takım seçimi için [Damat takım elbise ve smokin](/rehber/damat-takim-elbise-ve-smokin), tamamlayıcı parçalar için [Damat aksesuarları](/rehber/damat-aksesuarlari) yazılarımıza bakabilirsiniz.

## Rahatlık için öneriler

1. **Erken alın:** Ayakkabıyı düğünden birkaç hafta önce alın ve evde kısa sürelerle giyerek alıştırın.
2. **Akşam deneyin:** Ayaklar gün içinde hafifçe şiştiği için denemeyi akşam saatlerinde yapmak doğru numarayı bulmaya yardımcı olur.
3. **Taban kontrolü:** Yeni deri tabanlar kaygan olabilir; dans pistinde kaymamak için tabanı hafifçe pürüzlendirebilir ya da kaydırmaz taban yaptırabilirsiniz.
4. **Tabanlık:** Yumuşak bir tabanlık gün boyu konfor sağlar.
5. **Provada giyin:** Damatlık provasına ayakkabıyla gidin; pantolon boyu ayakkabıya göre ayarlanır.

## Düğün günü için küçük çanta

- Ayakkabı boyası veya parlatma süngeri,
- Yedek çorap,
- Yara bandı.

Gelinin ayakkabı seçimi için [Gelin ayakkabısı seçimi](/rehber/gelin-ayakkabisi-secimi) yazımıza da göz atabilirsiniz.`,
    faq: [
      { q: "Damat hangi ayakkabıyı giymeli?", a: "Klasik takım elbise ve smokinde oxford model en resmî seçimdir; smokinle rugan ayakkabı, kır ve yaz düğünlerinde loafer tercih edilebilir." },
      { q: "Lacivert damatlığa hangi renk ayakkabı gider?", a: "Siyah her zaman uyumludur; gündüz ve kır düğünlerinde kahverengi ve koyu bordo tonlar da lacivert takımla çok şık durur." },
      { q: "Damat ayakkabısı ne zaman alınmalı?", a: "Düğünden birkaç hafta önce alınıp evde kısa sürelerle giyilerek alıştırılmalı ve damatlık provasına ayakkabıyla gidilmelidir." },
    ],
    services: [{ label: "Damatlık", href: "/kategori/damatlik" }],
    related: ["damat-takim-elbise-ve-smokin", "damat-aksesuarlari", "damatlik-secimi-rehberi"],
  },
  {
    slug: "baba-kiz-dansi",
    title: "Baba Kız Dansı: Düğünde Gelin ve Babasının Dansı",
    metaTitle: "Baba Kız Dansı: Düğünde Gelin ve Babasının Dansı Rehberi",
    description: "Düğünde baba kız dansı nasıl planlanır? Şarkı seçerken dikkat edilecekler, dansın akıştaki yeri, prova, anne-oğul dansı ve duygusal anları fotoğraflama önerileri.",
    audience: "gelin",
    keywords: ["baba kız dansı", "gelin baba dansı", "baba kız dansı şarkıları", "anne oğul dansı", "düğün dansları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Gelin ile babasının dansını planlamak için şarkı seçiminden provaya ve fotoğraflamaya kadar öneriler.",
    body: `Baba kız dansı, düğünün en duygusal anlarından biridir. Son yıllarda Türkiye'de de giderek yaygınlaşan bu gelenek, gelinin babasıyla paylaştığı özel bir veda ve teşekkür anı olarak görülür.

## Dans akışın neresinde olmalı?

- **İlk danstan sonra:** En yaygın sıralama; çiftin ilk dansının ardından baba kız dansı gelir.
- **Anne-oğul dansıyla birlikte:** Baba kız dansının ortasında damat ve annesi piste katılabilir; ardından iki aile birlikte dans eder.
- **Pasta kesiminden önce:** Misafirlerin dikkatinin en yüksek olduğu bir zaman dilimi seçin.

Düğün akışının tamamı için [Düğün günü akışı](/rehber/dugun-gunu-akisi) yazımıza bakabilirsiniz.

## Şarkı seçimi

Şarkı tamamen size ve babanıza ait bir karardır. Seçerken şunları düşünün:

- **Ortak bir anı:** Çocukluğunuzda evde çalan, babanızın sevdiği ya da birlikte dinlediğiniz bir şarkı.
- **Sözler:** Baba-kız ilişkisini, büyümeyi ya da teşekkürü anlatan sözler.
- **Tür:** Türkçe pop, Türk sanat müziği, türkü ya da yabancı bir şarkı olabilir; önemli olan ikinizi anlatmasıdır.
- **Süre:** Dans için şarkının kısaltılmış bir versiyonu yeterlidir. DJ'inize şarkının hangi bölümde bitirileceğini önceden söyleyin.

Müzik planlaması için [DJ şarkı listesi hazırlama](/rehber/dj-sarki-listesi-hazirlama) yazımıza göz atın.

## Prova ve hazırlık

1. **Basit adımlar yeterli:** Koreografi şart değil; yavaş bir sallanma ve birkaç dönüş çok etkileyici olur.
2. **Birkaç prova:** Babanızla evde birkaç kez şarkı eşliğinde prova yapın.
3. **Gelinlikle uyum:** Kuyruğu olan bir gelinlikte dönüşleri ve adımları ona göre planlayın.
4. **Sürpriz istiyorsanız:** Yavaş başlayıp hareketli bir şarkıya geçen bir karışım misafirleri çok eğlendirir.

İlk dans için [İlk dans hazırlığı](/rehber/ilk-dans-hazirligi) yazımız da işinize yarayabilir.

## Babası yanında olmayan gelinler için

Baba kız dansı yapamayan gelinler için bu an; dede, amca, ağabey ya da hayatında baba rolü üstlenmiş biriyle paylaşılabilir. Bazı gelinler bu anı annesiyle dans ederek ya da babasını anan kısa bir müzikle değerlendirir.

## Fotoğraf ve video

- Fotoğrafçınıza ve video ekibinize bu dansın akıştaki yerini önceden bildirin.
- Işıkların yumuşatılması ve pistin boşaltılması duygusal bir atmosfer yaratır.
- Babanızın yüz ifadesini yakalayacak bir açı için ikinci çekim noktası istenebilir.`,
    faq: [
      { q: "Baba kız dansı ne zaman yapılır?", a: "En yaygın olarak çiftin ilk dansının hemen ardından yapılır; bazı düğünlerde anne-oğul dansıyla birleştirilir." },
      { q: "Baba kız dansı için hangi şarkı seçilmeli?", a: "İkinizin ortak anısı olan, babanızın sevdiği ya da baba-kız ilişkisini anlatan bir şarkı seçilebilir; tür tamamen size kalmıştır." },
      { q: "Babası olmayan gelin ne yapabilir?", a: "Bu an dede, amca, ağabey ya da hayatında baba rolü üstlenen biriyle paylaşılabilir veya annesiyle dans ederek değerlendirilebilir." },
    ],
    services: [{ label: "DJ", href: "/kategori/dj" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["ilk-dans-hazirligi", "dj-sarki-listesi-hazirlama", "dugun-gunu-akisi"],
  },
  {
    slug: "gelin-ve-damat-birbirine-hediye",
    title: "Gelin ve Damadın Birbirine Düğün Hediyesi: Fikirler",
    metaTitle: "Gelin ve Damadın Birbirine Düğün Hediyesi: Anlamlı Fikirler",
    description: "Damattan geline, gelinden damada düğün günü hediyesi ne olabilir? Kalıcı hediyeler, kişiye özel fikirler, mektup geleneği ve hediyenin ne zaman verileceği üzerine öneriler.",
    audience: "cift",
    keywords: ["damattan geline hediye", "gelinden damada hediye", "düğün sabahı hediye", "gelin damat birbirine hediye", "geline düğün hediyesi"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sabahı gelin ve damadın birbirine verebileceği anlamlı hediyeler ve mektup geleneği.",
    body: `Düğün sabahı, gelin ve damadın birbirine küçük bir hediye ve mektup göndermesi giderek yaygınlaşan güzel bir gelenektir. Hediyenin değerinden çok, taşıdığı anlam ve yanındaki birkaç satır hatırlanır.

## Ne zaman ve nasıl verilir?

- **Düğün sabahı:** En yaygın zaman; sağdıç ya da nedime aracılığıyla gönderilir. Gelin ve damadın hazırlık çekimlerinde bu an fotoğraflanır.
- **İlk bakış anında:** Düğün öncesi ilk bakış çekimi yapılıyorsa hediye o an verilebilir.
- **Düğün gecesi:** Daha özel bir an isteyen çiftler hediyeyi düğünün sonunda verebilir.

Hazırlık çekimi için [Gelin sabahı hazırlık çekimi](/rehber/gelin-sabahi-hazirlik-cekimi) yazımıza bakabilirsiniz.

## Damattan geline hediye fikirleri

- Gün boyu takabileceği bir kolye, küpe ya da bilezik,
- Düğün tarihinin kazındığı bir takı veya saat,
- Gelinin sevdiği bir koku,
- Düğün sabahı gönderilecek bir buket,
- Birlikte geçirdiğiniz anlardan oluşan küçük bir albüm,
- El yazısıyla yazılmış uzun bir mektup.

Takı seçimi için [Gelin takıları seçimi](/rehber/gelin-takilari-secimi) yazımıza göz atın.

## Gelinden damada hediye fikirleri

- Kol düğmesi ya da kravat iğnesi (düğün tarihi veya baş harflerle),
- Kişiye özel bir saat ya da saatin arkasına kısa bir not kazıtmak,
- Damadın hobisiyle ilgili özel bir hediye,
- Düğün günü kullanacağı bir parfüm,
- Bir mektup ve birlikte çekilmiş ilk fotoğrafınız.

Damat aksesuarları için [Damat aksesuarları](/rehber/damat-aksesuarlari) yazımıza bakın.

## Mektup geleneği

Hediye ne olursa olsun, yanına yazılan kısa bir mektup çoğu zaman hediyeden daha çok saklanır. Mektupta:

- Tanıştığınız günü,
- Birbirinizde en çok sevdiğiniz şeyleri,
- Birlikte kurmak istediğiniz hayatı,
- Düğün günü hissettiklerinizi anlatabilirsiniz.

Yemin ve söz örnekleri için [Evlilik yemini örnekleri](/rehber/evlilik-yemini-ornekleri) yazımız ilham verebilir.

## Bütçe ve beklenti

Düğün masraflarının yoğun olduğu bir dönemde hediyenin büyük olması gerekmez. Önceden birbirinize "küçük ama anlamlı" bir sınır koymak, iki tarafın da rahat etmesini sağlar.`,
    faq: [
      { q: "Damat geline düğün günü ne hediye eder?", a: "Gün boyu takılabilecek bir takı, düğün tarihi kazınmış bir saat ya da takı, bir koku veya el yazısıyla yazılmış bir mektup sık tercih edilen hediyelerdir." },
      { q: "Gelin damada ne hediye edebilir?", a: "Kişiye özel kol düğmesi, kazımalı bir saat, damadın hobisine yönelik bir hediye ya da bir mektup ve anlamlı bir fotoğraf verilebilir." },
      { q: "Düğün hediyesi ne zaman verilir?", a: "En yaygın olarak düğün sabahı sağdıç ya da nedime aracılığıyla gönderilir; ilk bakış anında veya düğün gecesi de verilebilir." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Takı", href: "/kategori/taki" }],
    related: ["nedime-ve-sagdic-hediyesi", "anne-babaya-tesekkur-hediyesi", "gelin-sabahi-hazirlik-cekimi"],
  },
  {
    slug: "gelinin-ilk-bayrami",
    title: "Gelinin İlk Bayramı: Ziyaretler, Gelenekler ve Hediyeler",
    metaTitle: "Gelinin İlk Bayramı: Bayram Ziyaretleri, Gelenek ve Hediye",
    description: "Evliliğin ilk bayramında gelin ve damat ne yapar? Bayram ziyaretlerinin sırası, kayınvalide ve aile büyükleri, bayramlık ve hediye gelenekleri, iki aileyi dengeleme önerileri.",
    audience: "cift",
    keywords: ["gelinin ilk bayramı", "evliliğin ilk bayramı", "gelin bayram ziyareti", "yeni gelin bayram hediyesi", "bayramda önce kimin ailesine gidilir"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evliliğin ilk bayramında ziyaret sırası, gelenekler ve iki aileyi memnun etmenin yolları.",
    body: `Evliliğin ilk bayramı, hem gelin hem damat hem de iki aile için özel bir gündür. Birçok yörede yeni gelinin ilk bayramına dair gelenekler vardır. Bu gelenekler yöreden yöreye değişir; en iyi yol, iki ailenin alışkanlıklarını önceden konuşmaktır.

## Ziyaret sırası: önce kime gidilir?

- **Geleneksel yaklaşım:** Birçok ailede bayramın ilk günü önce büyüklerin, çoğunlukla damadın ailesinin ziyaret edilmesi beklenir; ardından gelinin ailesine gidilir.
- **Mesafeye göre:** Aileler farklı şehirlerdeyse bayramı dönüşümlü geçirmek yaygın bir çözümdür.
- **Ortak kahvaltı:** Bazı çiftler iki aileyi ilk bayram sabahında ortak bir kahvaltıda buluşturur.

Ne seçerseniz seçin, kararı birlikte verin ve iki aileye de önceden haber verin. Aile ilişkileri için [Kayınvalide ile ilişki](/rehber/kayinvalide-ile-iliski) yazımıza bakabilirsiniz.

## Yaygın gelenekler

### Bayramlık

Bazı yörelerde yeni geline ilk bayramında damadın ailesi bayramlık (kıyafet, takı ya da kumaş) alır. Bazı yerlerde gelin de kayınvalidesi ve kayınpederi için bir hediye hazırlar.

### Bayram ziyareti hediyeleri

- Bayram şekeri, çikolata ya da lokum,
- Evde yapılmış tatlı ya da kurabiye,
- Çiçek.

### El öpme ve harçlık

Gelin ve damat aile büyüklerinin elini öper; bazı ailelerde yeni evli çifte ilk bayramlarında hediye ya da harçlık verilir.

### Kurban Bayramı

Kurban Bayramı'nda bazı yörelerde yeni evli çiftin evine kurban eti götürülmesi ya da çiftin ilk kurbanını iki aileyle paylaşması gibi gelenekler vardır.

## İlk bayramı evinizde ağırlamak

Bazı çiftler ilk bayramda aileleri kendi evlerinde ağırlamayı tercih eder:

- Basit ama özenli bir kahvaltı ya da öğle yemeği,
- Bayram tatlısı (baklava, şekerpare gibi),
- Çay ve kahve ikramı.

Yeni evde misafir ağırlamaya hazırlık için [Yeni eve taşınma](/rehber/yeni-eve-tasinma) yazımız işinize yarayabilir.

## İki aileyi dengelemek için öneriler

1. Bayram planını bayramdan önce iki aileyle konuşun.
2. Bir bayramı bir ailede, diğerini öbür ailede geçirmeyi düşünün.
3. Ziyaret edemediğiniz büyükleri telefonla ya da görüntülü arayın.
4. Hediyelerde iki aileye de benzer özen gösterin.

Evliliğin ilk dönemine dair öneriler için [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili) yazımıza göz atın.`,
    faq: [
      { q: "Bayramda önce kimin ailesine gidilir?", a: "Birçok ailede önce büyüklerin, çoğunlukla damadın ailesinin ziyaret edilmesi beklenir; ancak bu yöreye ve ailelere göre değişir. En iyisi iki aileyle önceden konuşmaktır." },
      { q: "Yeni gelinin ilk bayramında ne yapılır?", a: "Aile büyükleri ziyaret edilir, el öpülür; bazı yörelerde damadın ailesi geline bayramlık alır, gelin de kayınvalidesi ve kayınpederi için hediye hazırlar." },
      { q: "Aileler farklı şehirlerdeyse bayram nasıl planlanır?", a: "Bayramları dönüşümlü olarak iki ailede geçirmek ve ziyaret edilemeyen büyükleri telefonla aramak yaygın bir çözümdür." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["evliligin-ilk-yili", "kayinvalide-ile-iliski", "dunur-ziyareti"],
  },
];
