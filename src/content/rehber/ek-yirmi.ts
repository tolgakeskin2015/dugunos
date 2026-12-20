import type { Guide } from "./types";

/** 20. dalga: evlenince yetim aylığı, çiçek çocuğu, telefonsuz düğün, gelin evi süsleme, düğün öncesi spor, evde evlilik teklifi. */
const D = "2026-12-17";

export const EK_YIRMI: Guide[] = [
  {
    slug: "evlenince-yetim-ayligi",
    title: "Evlenince Yetim Aylığı Kesilir mi? Evlenme Ödeneği Rehberi",
    metaTitle: "Evlenince Yetim Aylığı Kesilir mi? SGK Evlenme Ödeneği",
    description: "Anne veya babasından ölüm (yetim) aylığı alan kız çocukları evlenince ne olur? Aylığın kesilmesi, SGK evlenme ödeneği, başvuru ve boşanma halinde yeniden bağlanma.",
    audience: "gelin",
    topic: "hukuk",
    keywords: ["evlenince yetim aylığı", "yetim aylığı evlenince kesilir mi", "evlenme ödeneği", "sgk çeyiz parası", "evlenme ikramiyesi", "yetim maaşı evlilik"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yetim aylığı alan gelin adaylarının en çok sorduğu soru: evlenince ne olur? Aylığın kesilmesi, evlenme ödeneği ve başvuru süreci.",
    body: `Anne veya babasının vefatı nedeniyle ölüm aylığı (halk arasında "yetim maaşı") alan kız çocuklarının evlilik öncesi en çok merak ettiği konu, evlendiklerinde bu aylığın ne olacağıdır. Bu yazıda genel kuralları ve dikkat edilmesi gerekenleri sade bir dille anlatıyoruz.

> Bu yazı genel bilgilendirme amaçlıdır. Sosyal güvenlik mevzuatı; hangi kanuna tabi olduğunuza (SGK kapsamındaki sigortalılar, memurlar vb.), aylığın bağlanma tarihine ve kişisel duruma göre farklılık gösterir. Kesin bilgi için SGK'ya veya bir sosyal güvenlik uzmanına danışın.

## Evlenince yetim aylığı kesilir mi?

Genel kural olarak, anne veya babasından ölüm aylığı alan kız çocuklarının **evlenmeleri hâlinde aylıkları kesilir**. Resmî nikâhın kıyılması ve evliliğin nüfus kayıtlarına işlenmesiyle birlikte SGK aylığı durdurur.

Önemli bir nokta: Evlenmesine rağmen aylığını almaya devam eden kişiden, sonradan yersiz ödemeler geri istenebilir. Bu nedenle evlendikten sonra durumu SGK'ya bildirmek ve aylığın kesildiğini kontrol etmek gerekir.

## Evlenme ödeneği nedir?

Evlenmesi nedeniyle aylığı kesilen kız çocuklarına, şartları taşımaları hâlinde **bir defaya mahsus evlenme ödeneği** verilir. Halk arasında "çeyiz parası" veya "evlenme ikramiyesi" olarak da bilinir.

- Ödeme tutarı, kişinin aldığı aylık tutarı üzerinden ve mevzuatta belirlenen sayıda aylık olarak hesaplanır; birçok durumda **iki yıllık aylık** tutarında peşin ödenir.
- Hangi kanun kapsamında aylık aldığınıza göre süre ve koşullar farklı olabilir.
- Ödeme kendiliğinden yapılmaz; **başvuru gerekir**.

## Başvuru nasıl yapılır?

1. Evlendikten sonra aylığı ödeyen **SGK il müdürlüğüne veya sosyal güvenlik merkezine** başvurun.
2. Genellikle evlenme kaydını gösteren belge ve kimlik istenir; çoğu bilgi sistemden kontrol edilir.
3. Bazı işlemler e-Devlet üzerinden de yürütülebilir; güncel başvuru kanalını SGK'dan öğrenin.

Başvuru için mevzuatta öngörülen süreler olabilir; evlendikten sonra başvuruyu geciktirmemeniz önerilir.

## Boşanma veya eşin vefatı hâlinde

Evlenme nedeniyle aylığı kesilen kız çocuğu, daha sonra **boşanır veya dul kalırsa**, belirli şartlar altında yeniden aylık bağlanması için başvurabilir. Bu durumda daha önce aldığı evlenme ödeneğiyle ilgili özel kurallar uygulanabilir. Bu süreçte mutlaka SGK'dan bilgi alın.

## Sık yapılan hatalar

- **Dini nikâhla yetinmek:** Yalnızca dini nikâh kıyılması resmî bir evlilik değildir ve hukuki güvence sağlamaz. Resmî ve dini nikâh farkı için [Dini nikâh ve resmî nikâh](/rehber/dini-nikah-ve-resmi-nikah) yazımıza bakın.
- **Durumu bildirmemek:** Evlendikten sonra aylığın devam etmesi, ileride geri ödeme ve faiz yükü doğurabilir.
- **Başvuruyu geciktirmek:** Evlenme ödeneği için başvuruyu ertelemeyin.

## Diğer evlilik destekleri

Evlenecek çiftlere yönelik faizsiz evlilik kredisi ve çeyiz hesabı gibi destekler için [Evlilik kredisi ve devlet destekleri](/rehber/evlilik-kredisi-ve-devlet-destekleri) yazımıza göz atabilirsiniz. Evlendikten sonra yapılacak resmî işlemler için [Evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler) yazımıza bakın.`,
    faq: [
      { q: "Yetim aylığı alan kız evlenince aylığı kesilir mi?", a: "Genel kural olarak evet. Resmî evlilikle birlikte ölüm (yetim) aylığı kesilir. Kesin durum için SGK'ya danışın." },
      { q: "Evlenme ödeneği nedir ve ne kadar ödenir?", a: "Evlenmesi nedeniyle aylığı kesilen kız çocuklarına şartları taşımaları hâlinde bir defaya mahsus ödenen tutardır. Birçok durumda iki yıllık aylık tutarında peşin ödenir; kapsamınıza göre değişebilir." },
      { q: "Boşanırsam yetim aylığı yeniden bağlanır mı?", a: "Belirli şartlar altında yeniden aylık bağlanması için başvurulabilir. Bu durumda SGK'dan güncel bilgi almak gerekir." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["evlilik-kredisi-ve-devlet-destekleri", "evlilik-sonrasi-resmi-islemler", "dini-nikah-ve-resmi-nikah"],
    sources: [{ label: "Sosyal Güvenlik Kurumu (SGK)", href: "https://www.sgk.gov.tr" }, { label: "5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5510.pdf" }],
  },
  {
    slug: "cicek-cocugu",
    title: "Düğünde Çiçek Çocuğu ve Yüzük Taşıyıcı: Görevler ve Hazırlık",
    metaTitle: "Çiçek Çocuğu ve Yüzük Taşıyıcı: Düğünde Çocuklara Rol",
    description: "Düğünde çiçek çocuğu ve yüzük taşıyıcı ne yapar? Uygun yaş, kıyafet, prova, çocuğun rahat etmesi için ipuçları ve gerçek yüzükleri güvende tutmanın yolları.",
    audience: "cift",
    keywords: ["çiçek çocuğu", "yüzük taşıyıcı", "düğünde çiçek kız", "nikahta yüzük getiren çocuk", "çiçek çocuğu kıyafeti", "düğünde çocuk rolü"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğünün en sevimli anları çoğu zaman en küçük misafirlerden gelir. Çiçek çocuğu ve yüzük taşıyıcı için görevler ve hazırlık ipuçları.",
    body: `Gelinin önünde çiçek yaprakları serperek yürüyen küçük bir kız ya da nikâh masasına yüzükleri getiren minik bir oğlan, düğünlerin en sevimli ve en çok fotoğraflanan anlarındandır. Bu roller çoğu zaman ailenin yeğenlerine veya yakın arkadaşların çocuklarına verilir.

## Görevler

### Çiçek çocuğu

- Gelinin önünde, genellikle bir sepetten çiçek yaprakları serperek yürür.
- Bazen gelinin duvağının ucunu tutan "duvak taşıyıcı" görevini de üstlenir.

### Yüzük taşıyıcı

- Nikâh töreninde yüzükleri, üzerinde küçük bir yastık veya kutu ile nikâh masasına getirir.
- Bazı törenlerde yüzükler yerine "Gelin geliyor!" gibi yazılı küçük bir tabela taşır.

## Uygun yaş

Bu roller için genellikle okul öncesi ve ilkokul çağındaki çocuklar tercih edilir. Çok küçük çocuklar kalabalık karşısında çekinebilir veya kararsız kalabilir; bu tamamen normaldir. Çocuğun kişiliğini ve ailesinin görüşünü dikkate alın.

## Gerçek yüzükler güvende olsun

Yüzük taşıyıcının yastığında **gerçek yüzükler yerine temsilî yüzükler** kullanmak yaygın ve akıllıca bir uygulamadır. Asıl alyansları sağdıç veya güvendiğiniz bir yetişkin taşır. Böylece yüzüklerin düşmesi veya kaybolması riski ortadan kalkar. Sağdıcın görevleri için [Sağdıç nedir, görevleri nelerdir](/rehber/sagdic-nedir-gorevleri) yazımıza bakabilirsiniz.

## Kıyafet

- **Çiçek çocuğu:** Beyaz, krem veya düğün renklerinizle uyumlu rahat bir elbise; çiçek tacı veya saç aksesuarı.
- **Yüzük taşıyıcı:** Küçük bir takım, gömlek ve papyon ya da yelek.
- Kıyafetin rahat olması önemlidir; kaşındıran kumaşlar ve sıkı ayakkabılar çocuğu huzursuz eder.
- Kıyafet masraflarını kimin karşılayacağını aileyle önceden konuşun.

## Prova

- Düğünden önce mekânda veya evde kısa bir prova yapın.
- Çocuğa nereden başlayıp nereye yürüyeceğini gösterin.
- Yürüyüşün sonunda kimin yanına gideceğini (anne veya baba) belirleyin; çocuk yürüyüşü tamamladığında tanıdık bir yüz görmek ister.

## Düğün günü için ipuçları

- **Atıştırmalık ve su:** Aç veya susamış bir çocuk sabırsızlanır.
- **Dinlenme molası:** Uzun düğünlerde çocuğun dinlenebileceği sakin bir yer ayarlayın.
- **Esneklik:** Çocuk son anda yürümek istemezse zorlamayın; bu anlar da düğünün sevimli hatıraları arasına girer.
- **Teşekkür:** Görevini tamamlayan çocuğa küçük bir hediye vermek onu çok mutlu eder.

## Çiçek yaprakları için dikkat

Bazı mekânlar zemin temizliği ve kayma riski nedeniyle gerçek çiçek yapraklarına izin vermeyebilir. Mekânın kurallarını önceden sorun; alternatif olarak kumaş yapraklar kullanılabilir.

Düğünde çocuklarla ilgili diğer planlama konuları için [Düğünde çocuklar](/rehber/dugunde-cocuklar), nikâh töreninin akışı için [Nikâh töreni nasıl olur](/rehber/nikah-toreni-nasil-olur) yazılarımıza göz atabilirsiniz.`,
    faq: [
      { q: "Çiçek çocuğu ne yapar?", a: "Gelinin önünde, genellikle bir sepetten çiçek yaprakları serperek yürür; bazen duvağın ucunu da tutar." },
      { q: "Yüzük taşıyıcı gerçek yüzükleri mi taşır?", a: "Genellikle temsilî yüzükler kullanılır; asıl alyansları sağdıç veya güvenilir bir yetişkin taşır. Böylece kaybolma riski ortadan kalkar." },
      { q: "Çiçek çocuğu kaç yaşında olmalı?", a: "Genellikle okul öncesi ve ilkokul çağındaki çocuklar tercih edilir. Çocuğun kişiliği ve ailesinin görüşü dikkate alınmalıdır." },
    ],
    services: [{ label: "Çiçekçi", href: "/kategori/cicekci" }, { label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["dugunde-cocuklar", "nikah-toreni-nasil-olur", "sagdic-nedir-gorevleri"],
  },
  {
    slug: "telefonsuz-dugun",
    title: "Telefonsuz Düğün: Misafirlerden Telefonları Bırakmalarını İstemek",
    metaTitle: "Telefonsuz Düğün Nedir? Misafirlere Nasıl Duyurulur?",
    description: "Telefonsuz düğün nedir, neden tercih edilir? Nikâh veya törende telefonsuz an, misafirlere nazikçe duyurma, fotoğrafçının işini kolaylaştırma ve sosyal medya paylaşım kuralları.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["telefonsuz düğün", "unplugged wedding", "düğünde telefon yasağı", "düğün sosyal medya paylaşımı", "düğünde fotoğraf çekmeyin", "telefonsuz nikah"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Yüzlerce telefon ekranı yerine misafirlerinizin yüzlerini görmek ister misiniz? Telefonsuz düğün ve nazik duyuru önerileri.",
    body: `Düğün fotoğraflarında gelin koridorda yürürken misafirlerin yüzleri yerine yükseltilmiş telefon ekranları görmek giderek yaygınlaşan bir durum. Bu nedenle bazı çiftler, en azından törenin belirli bir bölümünde misafirlerinden telefonlarını bırakmalarını rica ediyor. Bu yaklaşım "telefonsuz düğün" olarak biliniyor.

## Neden telefonsuz düğün?

- **Anı yaşamak:** Misafirler anı ekrandan değil, kendi gözleriyle izler.
- **Daha güzel fotoğraflar:** Profesyonel fotoğrafçının karelerinde telefonlar, flaşlar ve önüne geçen misafirler olmaz.
- **Mahremiyet:** Düğününüzün fotoğrafları sizden önce sosyal medyada yayılmaz.
- **Duygusal bağ:** Çift, karşısında gülümseyen yüzleri görür.

## Tamamen mi, kısmen mi?

- **Yalnızca tören:** En yaygın uygulamadır. Nikâh veya giriş sırasında telefonlar kapalı, sonrasında serbest.
- **Belirli anlar:** İlk dans veya pasta kesimi gibi anlarda kısa bir rica.
- **Tamamen telefonsuz:** Daha küçük ve samimi düğünlerde uygulanabilir; ancak kalabalık düğünlerde uygulaması zordur.

Çoğu çift için "tören telefonsuz, gece serbest" dengesi en iyi sonucu verir.

## Misafirlere nazikçe duyurmak

- **Davetiye veya dijital davetiye:** "Törenimizi sizinle gözlerinizle paylaşmak istiyoruz; fotoğrafları biz paylaşacağız" gibi kısa bir not.
- **Girişte tabela:** Şık bir tabela, örneğin: "Telefonlarınızı bir süreliğine bırakın, bu anı bizimle yaşayın."
- **Anons:** Tören başlamadan önce nikâh memuru, sunucu veya bir aile büyüğünün kısa bir hatırlatması.

Davetiye metni için [Davetiye sözleri](/rehber/davetiye-sozleri) yazımıza bakabilirsiniz.

## Misafirlere fotoğraf sözü verin

Misafirler genellikle "bu anı kaçırırsam fotoğrafını göremem" endişesiyle telefonlarını çıkarır. Bu endişeyi gidermek için:

- Fotoğrafları ne zaman ve nasıl paylaşacağınızı söyleyin.
- Düğünden sonra misafirlerle paylaşacağınız ortak bir dijital albüm bağlantısı hazırlayın.
- Gecenin ilerleyen saatlerinde bir fotoğraf köşesi kurarak misafirlerin eğlenceli fotoğraflar çektirmesini sağlayın. Fikirler için [Düğün fotoğraf köşesi](/rehber/dugun-fotograf-kosesi) yazımıza bakın.

## Sosyal medya paylaşım kuralları

Telefonları tamamen yasaklamak istemiyorsanız bile birkaç rica iletebilirsiniz:

- Gelinliğin ve çiftin ilk fotoğrafının çift tarafından paylaşılmasını beklemek,
- Çocukların fotoğraflarını ailelerinin izni olmadan paylaşmamak,
- Düğün için belirlediğiniz bir etiketi kullanmak.

## Fotoğrafçıyla koordinasyon

Telefonsuz bir tören, fotoğrafçının işini kolaylaştırır. Fotoğrafçınıza bu kararı önceden bildirin; böylece misafirlerin doğal tepkilerini yakalamaya odaklanabilir. Fotoğrafçı seçimi için [Düğün fotoğrafçısı nasıl seçilir](/rehber/dugun-fotografcisi-nasil-secilir) yazımıza göz atın.

## Uzaktaki misafirler

Telefonsuz bir tören yaparken uzaktaki misafirleriniz için resmî bir canlı yayın düzenleyebilirsiniz. Ayrıntılar için [Düğünü canlı yayınlamak](/rehber/dugun-canli-yayin) yazımıza bakın.`,
    faq: [
      { q: "Telefonsuz düğün nedir?", a: "Çiftin, törenin tamamında veya belirli bölümlerinde misafirlerden telefonlarını kullanmamalarını rica ettiği düğündür." },
      { q: "Telefonsuz düğün misafirlere nasıl duyurulur?", a: "Davetiyeye kısa bir not, girişe şık bir tabela ve tören öncesi kısa bir anonsla nazikçe duyurulabilir." },
      { q: "Misafirler fotoğrafları nasıl görecek?", a: "Düğünden sonra paylaşılacak ortak bir dijital albüm bağlantısı ve fotoğraf köşesi ile misafirlerin fotoğraflara ulaşması sağlanabilir." },
    ],
    services: [{ label: "Fotoğrafçı", href: "/kategori/fotografci" }, { label: "Video çekimi", href: "/kategori/video-cekimi" }],
    related: ["dugun-fotograf-kosesi", "dugun-canli-yayin", "dugun-fotografcisi-nasil-secilir"],
  },
  {
    slug: "gelin-evi-susleme",
    title: "Gelin Evi Süsleme: Kapı, Balkon ve Salon İçin Fikirler",
    metaTitle: "Gelin Evi Süsleme Fikirleri: Kapı, Balkon ve Gelin Alma Hazırlığı",
    description: "Gelin evi nasıl süslenir? Gelin alma öncesi kapı ve balkon süslemesi, bayrak geleneği, salon düzeni, ikram masası ve fotoğraf için doğru köşeyi hazırlama önerileri.",
    audience: "cift",
    keywords: ["gelin evi süsleme", "gelin kapısı süsleme", "gelin alma ev süsleme", "gelin evi balkon süsleme", "gelin evi bayrak", "kız evi süsleme"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Gelin alma günü gelin evi bayram yerine döner. Kapıdan balkona, salondan ikram masasına süsleme ve hazırlık fikirleri.",
    body: `Gelin alma günü, gelin evi hem aile hem de misafirler için bir buluşma noktasına dönüşür. Damat tarafı gelini almaya geldiğinde evin süslü ve hazır olması, hem bu anın havasını yükseltir hem de güzel fotoğraflar için zemin hazırlar.

## Kapı süslemesi

- **Çiçekli çelenk:** Kapıya asılan bir çelenk, gelin evinin girişini hemen belli eder.
- **Kurdele ve tül:** Beyaz, kırmızı veya düğün renklerinde kurdeleler.
- **İsim tabelası:** Gelin ve damadın isimlerinin yazılı olduğu küçük bir pano.
- **Apartman girişi:** Apartmanda yaşıyorsanız bina girişine küçük bir süsleme yapmak için yönetimden izin alın.

## Balkon ve bayrak geleneği

Anadolu'nun birçok yöresinde gelin evinin balkonuna veya çatısına **Türk bayrağı** asılır; bu, evde düğün olduğunu duyuran geleneksel bir işarettir. Bazı yörelerde bayrağın yanına kırmızı kurdele veya çiçekler de eklenir. Balkon süslemesi yaparken rüzgâra karşı sağlam bağlamaya ve güvenliğe dikkat edin.

## Salon ve oturma düzeni

- Damat tarafının oturacağı alanı önceden belirleyin.
- Yaşlı misafirler için rahat koltukları ayırın.
- Gelinin çıkacağı oda ile salonun arasındaki yolu boş ve düzenli tutun.
- Kalabalık bekleniyorsa ek sandalye ayarlayın.

## İkram masası

Gelin alma sırasında misafirlere genellikle şu ikramlar sunulur:

- Şerbet veya meşrubat,
- Lokum, çikolata ve kuruyemiş,
- Börek, kurabiye ve tatlılar,
- Çay ve kahve.

İkram fikirleri için [Düğün şerbeti](/rehber/dugun-serbeti) yazımıza bakabilirsiniz.

## Gelin odası ve fotoğraf köşesi

- Gelinin hazırlandığı odayı düzenli tutun; fotoğrafçı burada da çekim yapacaktır.
- Kuşak bağlama ve vedalaşma anları için ışığı iyi alan bir köşe belirleyin.
- Arka planda dağınıklık olmamasına dikkat edin.

Gelin sabahı fotoğrafları için [Gelin sabahı hazırlık çekimi](/rehber/gelin-sabahi-hazirlik-cekimi), kırmızı kuşak için [Kırmızı kuşak](/rehber/gelin-kusagi-kirmizi-kusak) yazılarımıza göz atın.

## Gelin alma gelenekleri için hazırlık

- **Kapı tutma:** Kapıyı tutacak gençleri ve bahşiş zarflarını önceden belirleyin.
- **Sandık başı:** Bazı yörelerde gelinin kardeşi çeyiz sandığına oturur ve bahşiş ister.
- **Müzik:** Davul zurna veya hareketli bir müzik gelin alma anını coşkulu hâle getirir.

Bu geleneklerin ayrıntıları için [Gelin alma gelenekleri](/rehber/gelin-alma-gelenekleri) yazımıza bakın.

## Komşular ve güvenlik

- Apartmanda kalabalık ve müzik olacaksa komşuları önceden bilgilendirin.
- Merdiven ve asansör önlerini boş tutun.
- Gelin arabasının ve konvoyun park edeceği alanı önceden planlayın; trafiği kapatmamaya özen gösterin.

## Düğünden sonra

Süslemeleri toplamakla kimin ilgileneceğini önceden belirleyin. Gelin odasının süslemesi için [Gelin odası süsleme](/rehber/gelin-odasi-susleme) yazımıza da göz atabilirsiniz.`,
    faq: [
      { q: "Gelin evi nasıl süslenir?", a: "Kapıya çiçekli çelenk ve kurdeleler, balkona bayrak ve çiçekler, salona düzenli bir oturma alanı ve ikram masası hazırlanır." },
      { q: "Gelin evine neden bayrak asılır?", a: "Anadolu'nun birçok yöresinde balkona veya çatıya asılan bayrak, evde düğün olduğunu duyuran geleneksel bir işarettir." },
      { q: "Gelin alma sırasında ne ikram edilir?", a: "Şerbet, meşrubat, lokum, çikolata, börek, kurabiye, çay ve kahve yaygın ikramlardır." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Çiçekçi", href: "/kategori/cicekci" }],
    related: ["gelin-alma-gelenekleri", "gelin-odasi-susleme", "gelin-kusagi-kirmizi-kusak"],
  },
  {
    slug: "dugun-oncesi-spor",
    title: "Düğün Öncesi Spor ve Form: Gelin ve Damat İçin Sağlıklı Plan",
    metaTitle: "Düğün Öncesi Spor: Gelin ve Damat İçin Sağlıklı Hazırlık",
    description: "Düğün öncesi forma girmek için sağlıklı bir plan: erken başlama, düzenli egzersiz, duruşu güzelleştiren hareketler, uyku, su, şok diyetlerden kaçınma ve uzmana danışma önerileri.",
    audience: "cift",
    topic: "guzellik",
    keywords: ["düğün öncesi spor", "gelin spor programı", "düğün öncesi forma girmek", "gelin diyeti", "damat spor", "düğün öncesi sağlıklı yaşam"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün gününe enerjik ve iyi hissederek girmek için sağlıklı bir plan. Şok diyetlere değil, sürdürülebilir alışkanlıklara odaklanın.",
    body: `Birçok çift, düğün günü kendini en iyi hissedeceği formda olmak ister. Ancak düğün stresiyle birleşen aceleci diyetler ve aşırı egzersiz programları, enerjiyi düşürüp sağlığı riske atabilir. Bu yazıda sağlıklı ve sürdürülebilir bir hazırlık için genel öneriler bulacaksınız.

> Bu yazı genel bilgilendirme amaçlıdır, tıbbi veya beslenme tavsiyesi değildir. Bir sağlık sorununuz varsa ya da beslenme düzeninizi değiştirmeyi düşünüyorsanız bir hekime veya diyetisyene danışın.

## Erken başlayın

- Hedefinize düğünden birkaç ay önce başlamak, vücudunuzu zorlamadan ilerlemenizi sağlar.
- Son haftalara bırakılan yoğun programlar sakatlık ve yorgunluk riskini artırır.
- Gelinlik ve damatlık provalarını, beden değişikliklerini hesaba katarak planlayın.

## Düzenli egzersiz

- **Yürüyüş ve hafif kardiyo:** Enerjiyi artırır ve stresi azaltır.
- **Kuvvet çalışmaları:** Duruşu güzelleştirir ve vücudu daha sıkı gösterir.
- **Esneme, yoga ve pilates:** Duruşu düzeltir, gerginliği azaltır.
- **Dans dersleri:** Hem eğlenceli bir egzersiz hem de ilk dans provası. Ayrıntılar için [İlk dans hazırlığı](/rehber/ilk-dans-hazirligi) yazımıza bakın.

Birlikte spor yapmak, düğün telaşı içinde çift olarak vakit geçirmenin de güzel bir yoludur.

## Duruş

Fotoğraflarda en çok fark yaratan şeylerden biri duruştur. Omuzları geride ve sırtı dik tutmaya yönelik basit egzersizler, gelinlik ve damatlığın daha iyi görünmesini sağlar.

## Beslenme

- **Şok diyetlerden kaçının:** Çok düşük kalorili ve aceleci diyetler halsizlik, baş dönmesi ve cilt sorunlarına yol açabilir.
- **Dengeli tabak:** Sebze, meyve, protein ve tam tahıllar.
- **Su:** Gün boyu yeterli su içmek enerjiniz ve cildiniz için önemlidir.
- **Düğün günü kahvaltı:** Düğün sabahı mutlaka bir şeyler yiyin; aç kalmak bayılma ve halsizlik riskini artırır.

## Uyku ve dinlenme

- Düzenli ve yeterli uyku, hem enerji hem de cilt görünümü için kritik öneme sahiptir.
- Düğün hazırlıklarının stresini azaltmak için kendinize dinlenme zamanı ayırın. Öneriler için [Düğün stresiyle başa çıkma](/rehber/dugun-stresiyle-basa-cikma) yazımıza bakın.

## Son haftalar

- Yeni ve yoğun bir egzersiz programına başlamayın.
- Sakatlık riski yüksek sporlardan kaçının.
- Hafif yürüyüşler ve esneme hareketleriyle formunuzu koruyun.

Son haftanın genel planı için [Düğünden önceki son hafta](/rehber/dugun-oncesi-son-hafta) yazımıza göz atın.

## Cilt ve bakım

Spor ve beslenme düzeni cilde de yansır. Cilt bakımı için [Gelin cilt bakımı](/rehber/gelin-cilt-bakimi), damat için [Damat bakımı](/rehber/damat-bakimi) yazılarımıza bakabilirsiniz.`,
    faq: [
      { q: "Düğün öncesi spora ne zaman başlanmalı?", a: "Düğünden birkaç ay önce başlamak, vücudu zorlamadan ilerlemeyi sağlar. Son haftalara bırakılan yoğun programlar sakatlık riskini artırır." },
      { q: "Düğün öncesi şok diyet yapılmalı mı?", a: "Hayır. Şok diyetler halsizlik ve sağlık sorunlarına yol açabilir. Dengeli beslenme tercih edilmeli, gerekirse bir diyetisyene danışılmalıdır." },
      { q: "Düğün sabahı kahvaltı yapılmalı mı?", a: "Evet. Aç kalmak gün içinde halsizlik ve bayılma riskini artırır." },
    ],
    services: [{ label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" }],
    related: ["dugun-stresiyle-basa-cikma", "gelin-cilt-bakimi", "damat-bakimi"],
  },
  {
    slug: "evde-evlilik-teklifi",
    title: "Evde Evlilik Teklifi: Romantik ve Sade Fikirler",
    metaTitle: "Evde Evlilik Teklifi Fikirleri: Romantik ve Sade Öneriler",
    description: "Evde evlilik teklifi nasıl yapılır? Mum ve ışık süslemesi, anı duvarı, yemek sürprizi, mesajlı bulmaca ve fotoğraf için hazırlık; evde romantik bir teklif için adım adım fikirler.",
    audience: "damat",
    keywords: ["evde evlilik teklifi", "evde teklif fikirleri", "evlilik teklifi süsleme", "romantik evlilik teklifi", "sade evlilik teklifi", "evlilik teklifi nasıl yapılır evde"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "En romantik teklifler her zaman en kalabalık olanlar değildir. Evde, baş başa ve kişisel bir evlilik teklifi için fikirler.",
    body: `Evlilik teklifi için büyük organizasyonlar şart değildir. Evde, baş başa ve size özel bir teklif, çoğu zaman en samimi ve en unutulmaz olanıdır. Bu yazıda evde evlilik teklifi için romantik ve uygulanabilir fikirleri derledik.

## Evde teklifin avantajları

- Kalabalık ve seyirci baskısı yoktur.
- Zamanı ve ortamı tamamen siz kontrol edersiniz.
- Daha kişisel ve samimi bir atmosfer yaratılır.
- Bütçe esnek tutulabilir.

## Süsleme fikirleri

- **Mum ve ışık:** Pilli mumlar ve ışık zincirleri sıcak bir atmosfer yaratır; gerçek mum kullanacaksanız güvenliğe dikkat edin.
- **Çiçek yaprakları:** Kapıdan teklif yapacağınız noktaya uzanan bir yol.
- **Balonlar:** Tavana bağlanmış kalp balonlar veya "Benimle evlenir misin?" yazılı harf balonlar.
- **Anı duvarı:** Birlikte çekildiğiniz fotoğraflardan oluşan bir duvar veya ip üzerinde asılı fotoğraflar.

## Kişisel sürpriz fikirleri

- **İlk buluşmanızı yeniden yaşatmak:** İlk randevunuzdaki yemeği evde hazırlayın.
- **Bulmaca veya hazine avı:** Evin farklı yerlerine bırakılan notlarla son noktada yüzüğe ulaşılması.
- **Film gecesi sürprizi:** Ortak anılarınızdan oluşan kısa bir video ve videonun sonunda teklif.
- **Mektup:** Ona olan duygularınızı anlattığınız bir mektubu okumak ve sonunda diz çökmek.
- **Sabah sürprizi:** Kahvaltı tepsisinin üzerinde yüzük kutusu.

## Teklif anı

- Ne söyleyeceğinizi önceden düşünün; ama ezberlemeye çalışmayın. Samimi birkaç cümle yeterlidir.
- Yüzüğü güvenli bir yerde saklayın ve teklif anına kadar fark edilmemesine dikkat edin.
- Telefonunuzu sessize alın.

Yüzük seçimi için [Tek taş yüzük seçimi](/rehber/tek-tas-yuzuk-secimi), ölçü için [Yüzük ölçüsü nasıl öğrenilir](/rehber/yuzuk-olcusu-nasil-ogrenilir) yazılarımıza bakabilirsiniz.

## Fotoğraf ve video

- Bu anı kaydetmek istiyorsanız telefonunuzu gizli bir yere sabitleyip videoya alabilirsiniz.
- Bir arkadaşınızdan gizlice fotoğraf çekmesini rica edebilirsiniz; ancak bunun mahremiyeti bozmamasına dikkat edin.
- Profesyonel bir fotoğrafçıyla da gizli bir çekim planlanabilir.

## Partnerinizi tanıyın

- Partneriniz büyük sürprizlerden hoşlanıyor mu, yoksa sade anları mı tercih ediyor?
- Teklif sırasında makyajlı ve hazır olmak isteyebileceğini düşünün; ona uygun bir bahaneyle hazırlanmasını sağlayabilirsiniz.
- Ailesinin de sonradan dahil olmasını istiyorsa teklif sonrası küçük bir kutlama planlayın.

## Tekliften sonra

Teklif kabul edildikten sonra aileleri bilgilendirmek ve kız isteme sürecini planlamak gelir. Ayrıntılar için [Kız isteme rehberi](/rehber/kiz-isteme-rehberi) yazımıza bakın. Daha fazla teklif fikri için [Evlilik teklifi nasıl yapılır](/rehber/evlilik-teklifi-nasil-yapilir) yazımıza göz atabilirsiniz.`,
    faq: [
      { q: "Evde evlilik teklifi nasıl süslenir?", a: "Pilli mumlar, ışık zincirleri, çiçek yaprakları, balonlar ve ortak fotoğraflardan oluşan bir anı duvarı ile romantik bir ortam yaratılabilir." },
      { q: "Evde teklif sırasında ne söylenir?", a: "Önceden düşünülmüş ama ezberlenmemiş, samimi birkaç cümle yeterlidir. Ona olan duygularınızı ve neden onunla evlenmek istediğinizi anlatabilirsiniz." },
      { q: "Evde teklif anı nasıl kaydedilir?", a: "Telefonu gizli bir yere sabitleyerek video çekebilir, bir arkadaşınızdan gizlice fotoğraf çekmesini rica edebilir ya da profesyonel bir fotoğrafçıyla çalışabilirsiniz." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Çiçekçi", href: "/kategori/cicekci" }, { label: "Fotoğrafçı", href: "/kategori/fotografci" }],
    related: ["evlilik-teklifi-nasil-yapilir", "tek-tas-yuzuk-secimi", "yuzuk-olcusu-nasil-ogrenilir"],
  },
];
