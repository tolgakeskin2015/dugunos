import type { Guide } from "./types";

/** 101. dalga: çeyiz senedi, eşe doğum günü sürprizi, kız isteme ve nişan aynı gün, yeni evde böcek önlemi, düğün sonu toplama listesi, gelinlik bakmaya kimlerle gidilir. */
const D = "2026-12-18";

export const EK_YUZBIR: Guide[] = [
  {
    slug: "ceyiz-senedi",
    title: "Çeyiz Senedi Nedir? Nasıl Hazırlanır?",
    metaTitle: "Çeyiz Senedi Nedir, Nasıl Yazılır? Genel Bilgiler",
    description: "Çeyiz senedi nedir, neden hazırlanır ve nasıl yazılır? Çeyiz listesinin kayıt altına alınması, imza ve tanıklar, saklama ve dikkat edilecek noktalar için genel rehber.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["çeyiz senedi", "çeyiz senedi nedir", "çeyiz senedi nasıl yazılır", "çeyiz listesi imza", "çeyiz eşyası kime ait"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çeyiz senedinin ne olduğu ve nasıl hazırlandığına dair genel bilgiler.",
    body: `Çeyiz senedi, gelinin evliliğe getirdiği eşyaların listesinin yazılı olarak kayıt altına alındığı belgedir. Bazı yörelerde ve ailelerde yaygın bir gelenektir; bazılarında ise hiç bilinmez. Amacı, ileride herhangi bir anlaşmazlık olduğunda hangi eşyaların kime ait olduğunu göstermeye yardımcı olmaktır.

> **Önemli:** Bu rehber genel bilgi amaçlıdır ve hukuki tavsiye yerine geçmez. Çeyiz senedinin hukuki etkisi ve nasıl düzenlenmesi gerektiği somut duruma göre değişebilir. Kesin bilgi için bir avukata ya da noterliğe danışın.

## Çeyiz senedi neden hazırlanır?

Evlilikte kişisel eşyalar ve ortak alınan mallar zaman zaman karışabilir. Çeyiz senedi, gelinin evlilik öncesinde sahip olduğu ya da ailesinin verdiği eşyaları belgelemenin bir yoludur. Mal rejimi ve kişisel mallar konusunda genel bilgi için: [Evlilikte mal rejimi](/rehber/evlilikte-mal-rejimi)

## Çeyiz senedinde neler yer alır?

- Eşyaların listesi ve mümkünse marka, model ya da açıklaması
- Eşyaların alındığı tarih ve varsa fatura bilgileri
- Tarafların adı, soyadı ve imzaları
- Tanıkların adı ve imzaları
- Senedin düzenlendiği tarih ve yer

Faturaları saklamak, listeyi destekleyen en güçlü belgelerdendir: [Çeyiz ürünlerinde garanti ve fatura](/rehber/ceyiz-urunlerinde-garanti-ve-fatura)

## Nasıl hazırlanır?

1. **Listeyi çıkarın:** Çeyiz listesini oda oda gözden geçirerek eksiksiz yazın: [Çeyiz listesi](/rehber/ceyiz-listesi)
2. **Belgeleri toplayın:** Fatura, fiş ve fotoğrafları bir dosyada birleştirin.
3. **Taraflar ve tanıklar:** Senet genellikle çift ve aileler ile tanıklar huzurunda imzalanır.
4. **Kopyalar:** İmzalı nüshayı çoğaltıp taraflarda birer kopya kalmasını sağlayın.

Bazı aileler senedi noterde düzenletmeyi tercih eder; bu konuda noterliğe danışabilirsiniz.

## Takılar ne olacak?

Düğünde takılan takıların kime ait olduğu ayrı bir konudur ve çeyiz senedinden bağımsız değerlendirilebilir: [Düğün takıları kime aittir?](/rehber/dugun-takilari-kime-aittir). Takıları da ayrıca kayıt altına almak faydalıdır: [Takı ve hediye kaydı](/rehber/taki-ve-hediye-kaydi)

## Hassas bir konu

Çeyiz senedi bazı ailelerde güvensizlik işareti gibi algılanabilir. Bunu bir anlaşmazlık beklentisi değil, düzenli kayıt tutma alışkanlığı olarak anlatmak ve iki ailenin de görüşünü almak, konuyu kırgınlık yaratmadan çözmeye yardımcı olur. Aileler arasındaki iletişim için: [Ailelerin ilk tanışması](/rehber/ailelerin-ilk-tanismasi)

> **Not:** Bu listeyi DüğünOS'taki ücretsiz [Çeyiz Listesi](/panel/ceyiz) aracına aktarıp alınanları, bütçeyi ve eksikleri birlikte takip edebilirsiniz.`,
    faq: [
      { q: "Çeyiz senedi nedir?", a: "Gelinin evliliğe getirdiği eşyaların listesinin yazılı olarak kayıt altına alındığı, taraflar ve tanıklarca imzalanan belgedir." },
      { q: "Çeyiz senedi zorunlu mu?", a: "Hayır, zorunlu değildir; bazı yörelerde ve ailelerde yaygın bir gelenektir. Hukuki etkisi için bir avukata danışmanız önerilir." },
      { q: "Çeyiz senedinde neler yazılır?", a: "Eşyaların listesi, alındığı tarih ve fatura bilgileri, tarafların ve tanıkların adları ile imzaları, düzenlendiği tarih ve yer yazılır." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["evlilikte-mal-rejimi", "dugun-takilari-kime-aittir", "ceyiz-listesi", "taki-ve-hediye-kaydi"],
  },
  {
    slug: "ese-dogum-gunu-surprizi",
    title: "Eşe Doğum Günü Sürprizi: Evliliğin İlk Doğum Günü",
    metaTitle: "Eşe Doğum Günü Sürprizi ve Hediye Fikirleri",
    description: "Evlendikten sonraki ilk doğum günü için eşinize nasıl bir sürpriz yapabilirsiniz? Evde kutlama, anı temalı hediyeler, deneyim hediyeleri ve bütçe dostu fikirler bu rehberde.",
    audience: "cift",
    keywords: ["eşe doğum günü sürprizi", "eşe doğum günü hediyesi", "kocama doğum günü sürprizi", "karıma doğum günü sürprizi", "evde doğum günü sürprizi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evli çiftler için doğum günü sürprizi ve hediye fikirleri.",
    body: `Evlendikten sonraki ilk doğum günü, yeni hayatınızda birlikte kutlayacağınız ilk özel günlerden biridir. Büyük bütçeler gerekmez; eşinizi iyi tanıdığınızı gösteren düşünülmüş detaylar her zaman daha etkilidir. Nişanlılık dönemi için: [Nişanlıya doğum günü hediyesi](/rehber/nisanliya-dogum-gunu-hediyesi)

## Evde sürpriz kutlama

- **Sabah sürprizi:** Güne yatakta kahvaltı ve küçük bir notla başlamak.
- **Süslenmiş ev:** Eşiniz eve gelmeden önce salonu ışık zinciri, fotoğraflar ve birkaç balonla süslemek.
- **Özel akşam yemeği:** Sevdiği yemekleri hazırlayıp sofrayı özenle kurmak: [Evde romantik akşam yemeği](/rehber/evde-romantik-aksam-yemegi)

## Anı temalı hediyeler

- Düğün ve nişan fotoğraflarından hazırlanmış bir albüm ya da kolaj
- Birlikte geçirdiğiniz önemli anları anlatan bir mektup
- İlk buluşma yerinin ya da düğün tarihinin yazılı olduğu kişiselleştirilmiş bir obje

Fotoğrafları düzenlemek için: [Düğün fotoğraflarını saklama](/rehber/dugun-fotograflarini-saklama)

## Deneyim hediyeleri

Eşya yerine birlikte yaşanacak bir deneyim, uzun süre hatırlanır: bir hafta sonu kaçamağı, bir atölye çalışması, konser ya da eşinizin uzun süredir yapmak istediği bir aktivite. Fikirler için: [Çiftler için hafta sonu aktiviteleri](/rehber/ciftler-icin-hafta-sonu-aktiviteleri)

## Arkadaşlarla sürpriz parti

Eşiniz kalabalıktan hoşlanıyorsa yakın arkadaşları ve aileyi davet ederek sürpriz bir parti düzenleyebilirsiniz. Herkesin sırrı tutabileceğinden ve eşinizin o gün yorgun olmayacağından emin olun.

## Bütçe dostu fikirler

- Evde film gecesi ve sevdiği atıştırmalıklar
- Gün boyunca bulacağı küçük notlar
- Sevdiği bir yemeği ilk kez sizin pişirmeniz
- Eşinizin ev işlerinden bir günlük izin kuponu

Bütçe planı için: [Yeni evliler için tasarruf](/rehber/yeni-evliler-icin-tasarruf)

## Aileleri dahil etmek

İlk doğum gününde iki ailenin de kutlamaya katılması, yeni aile bağlarını güçlendirir. Kayınvalide ve kayınpederi de küçük bir kutlamaya davet etmek ya da onlardan eşinizin çocukluk fotoğraflarını istemek güzel bir sürpriz olabilir.

## Zamanlama

Doğum günü hafta içine denk geliyorsa kutlamayı bir akşam yemeğiyle sınırlı tutup asıl sürprizi hafta sonuna bırakmak, ikinizin de yorgun olmadığı bir zamanda keyfini çıkarmanızı sağlar. Hediyeyi gün boyunca beklettirmek yerine sabah küçük bir ipucuyla merak uyandırabilirsiniz.

## Dikkat edilecekler

Eşinizin sürprizlerden gerçekten hoşlanıp hoşlanmadığını düşünün. Bazı kişiler sakin ve planlı bir kutlamayı tercih eder; bu durumda sürprizi küçük tutmak daha doğru olur.`,
    faq: [
      { q: "Eşe doğum günü sürprizi nasıl yapılır?", a: "Evi süslemek, sevdiği yemeklerle özel bir akşam hazırlamak, anı temalı bir hediye vermek ya da birlikte bir deneyim planlamak güzel seçeneklerdir." },
      { q: "Evlendikten sonra ilk doğum gününde ne hediye edilir?", a: "Düğün fotoğraflarından bir albüm, kişisel bir mektup ya da birlikte yaşanacak bir deneyim anlamlı hediyelerdir." },
      { q: "Bütçe dostu doğum günü sürprizi nasıl olur?", a: "Evde film gecesi, gün boyu bulunacak küçük notlar ve kendi hazırladığınız özel bir yemek az bütçeyle etkili sürprizlerdir." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Çiçekçi", href: "/kategori/cicekci" },
    ],
    related: ["nisanliya-dogum-gunu-hediyesi", "evde-romantik-aksam-yemegi", "evliligin-ilk-yili", "evlilik-yildonumu-kutlama-fikirleri"],
  },
  {
    slug: "kiz-isteme-ve-nisan-ayni-gun",
    title: "Kız İsteme ve Nişan Aynı Gün Yapılır mı?",
    metaTitle: "Kız İsteme ve Nişan Aynı Gün: Akış ve Hazırlık",
    description: "Kız isteme ve nişan aynı gün yapılabilir mi? Avantajları, tören akışı, kıyafet, ikram, mekân seçimi ve ailelerle konuşulması gerekenler için pratik rehber.",
    audience: "cift",
    keywords: ["kız isteme ve nişan aynı gün", "kız isteme nişan birlikte", "nişan salonunda kız isteme", "aynı gün söz nişan", "kız isteme nişan akışı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kız isteme ile nişanı aynı günde birleştirmek isteyen çiftler için rehber.",
    body: `Geleneksel sırada önce kız istenir, söz kesilir, ardından ayrı bir günde nişan yapılır. Ancak son yıllarda zaman ve bütçe nedeniyle kız isteme ile nişanı aynı gün yapmak giderek yaygınlaşıyor. Geleneksel sıralama için: [Kız isteme rehberi](/rehber/kiz-isteme-rehberi) ve [Nişan ve söz organizasyonu](/rehber/nisan-ve-soz-organizasyonu)

> **Not:** Bu tercih bazı ailelerde kolayca kabul görürken bazılarında geleneğe aykırı bulunabilir. Kararı iki ailenin büyükleriyle birlikte vermeniz önerilir.

## Avantajları

- **Tek hazırlık:** Kıyafet, süsleme ve ikram için tek bir organizasyon yeterli olur.
- **Şehir dışı aileler için kolaylık:** Ailelerden biri uzakta yaşıyorsa tek yolculuk yeterli olur.
- **Daha az bekleme:** Süreç kısalır ve nişanlılık dönemi daha erken başlar.

## İki farklı yapı

**1. Ayrı bölümler:** Önce aile içinde, küçük bir odada kız isteme yapılır; ardından misafirlerin beklediği salonda nişan töreni başlar.

**2. Tek tören:** Kız isteme konuşması tüm misafirlerin önünde yapılır ve hemen ardından yüzükler takılır. Bu yapı daha kısa ama daha resmî bir hava taşır.

## Örnek akış

1. Erkek tarafının gelişi ve karşılama
2. Kız isteme konuşması ve izin: [Kız isteme konuşması](/rehber/kiz-isteme-konusmasi)
3. Kahve ve şerbet ikramı: [Tuzlu kahve geleneği](/rehber/tuzlu-kahve-gelenegi)
4. Yüzüklerin takılması ve kurdelenin kesilmesi
5. Takı töreni, pasta ve tebrikler
6. Yemek ya da ikram ile kutlama

## Kıyafet

Gelin, kız isteme bölümünde daha sade bir kıyafet, nişan bölümünde ise nişanlık giyebilir. Tek kıyafet tercih edilecekse iki bölüme de uygun, zarif bir nişan elbisesi seçin: [Kız isteme kıyafeti](/rehber/kiz-isteme-kiyafeti) ve [Nişan elbisesi seçimi](/rehber/nisan-elbisesi-secimi)

## Mekân

Kalabalık olmayan bir aile töreni için ev yeterli olabilir: [Evde nişan nasıl yapılır?](/rehber/evde-nisan-nasil-yapilir). Daha kalabalık bir tören için kız istemeye uygun ayrı bir odası bulunan bir nişan salonu ya da restoran pratik olur.

## Getirilecekler

Erkek tarafı kız isteme için çiçek ve çikolatayı, nişan için yüzük ve takıları birlikte getirir: [Kız isteme çikolatası ve çiçeği](/rehber/kiz-isteme-cikolatasi-ve-cicegi) ve [Nişan için neler alınır?](/rehber/nisan-icin-neler-alinir)

## Dikkat edilecekler

Kız isteme bölümünün aceleye getirilmemesi, ailelerin birbirini tanımasına zaman tanınması önemlidir. Programı kalabalık misafir beklerken sıkıştırmamaya özen gösterin.`,
    faq: [
      { q: "Kız isteme ve nişan aynı gün yapılır mı?", a: "Evet, son yıllarda giderek yaygınlaşmaktadır; ancak bazı ailelerde geleneğe aykırı bulunabileceği için kararı ailelerle birlikte vermek önerilir." },
      { q: "Aynı gün kız isteme ve nişanda sıralama nasıldır?", a: "Önce kız isteme konuşması ve kahve ikramı, ardından yüzüklerin takılması, kurdele kesimi ve takı töreni yapılır." },
      { q: "Kız isteme ve nişan aynı günse gelin ne giyer?", a: "İki bölüm için ayrı kıyafetler giyilebilir ya da iki bölüme de uygun, zarif bir nişan elbisesi seçilebilir." },
    ],
    services: [
      { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" },
      { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" },
    ],
    related: ["kiz-isteme-rehberi", "nisan-ve-soz-organizasyonu", "nisan-toreni-akisi", "evde-nisan-nasil-yapilir"],
  },
  {
    slug: "yeni-evde-bocek-onlemi",
    title: "Yeni Evde Böcek ve Haşereye Karşı Önlemler",
    metaTitle: "Yeni Eve Taşınırken Böcek ve Haşere Önleme Rehberi",
    description: "Yeni eve taşınırken böcek ve haşere nasıl önlenir? Taşınmadan önce kontrol, mutfakta gıda saklama, nem ve çöp düzeni, doğal önlemler ve profesyonel ilaçlama ne zaman gerekir.",
    audience: "cift",
    keywords: ["yeni evde böcek", "evde haşere önleme", "taşınmadan önce ilaçlama", "mutfakta böcek önleme", "evde hamam böceği önlemi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evde böcek ve haşere sorununu baştan önlemenin yolları.",
    body: `Yeni bir eve taşınırken akla gelen son şey böceklerdir; ancak uzun süre boş kalmış ya da önceki kiracılardan kalmış evlerde haşere sorunu sık karşılaşılan bir durumdur. Taşınmadan önce alınacak birkaç önlem, ilerideki büyük sorunları engeller. Taşınma planı için: [Yeni eve taşınma](/rehber/yeni-eve-tasinma)

> **Not:** İlaçlama ve kimyasal kullanımı sağlık açısından dikkat gerektirir. Profesyonel ilaçlama için yetkili ve belgeli firmalarla çalışın; ürün talimatlarına uyun ve ilaçlama sonrası evi yeterince havalandırın.

## Taşınmadan önce kontrol

- Mutfak dolaplarının içini, lavabo ve fırın altını, banyo giderlerini fenerle kontrol edin.
- Böcek dışkısı, yumurta kılıfı ya da kemirilmiş ambalaj izlerine bakın.
- Ev sahibine ya da önceki kiracıya daha önce haşere sorunu olup olmadığını sorun: [Kiralık ev tutarken dikkat edilecekler](/rehber/kiralik-ev-tutarken-dikkat)

Bir sorun varsa eşyalar gelmeden önce ilaçlama yaptırmak çok daha kolay ve etkilidir.

## Giriş noktalarını kapatın

Boru geçişleri, süpürgelik araları ve pencere kenarlarındaki çatlaklar böceklerin giriş yollarıdır. Silikon ya da uygun dolgu malzemesiyle bu boşlukları kapatın. Giderlere kapaklı süzgeç takmak da işe yarar.

## Mutfakta gıda düzeni

- Kuru gıdaları hava geçirmez kaplarda saklayın: [Kiler ve erzak dolabı düzeni](/rehber/kiler-ve-erzak-dolabi-duzeni)
- Tezgâhta kırıntı ve açık yiyecek bırakmayın.
- Evcil hayvan mamasını gece boyunca açıkta bırakmayın.

## Nem ve su

Böcekler nemli ortamları sever. Sızdıran musluk ve gider borularını hemen tamir ettirin, banyoyu kullanım sonrası havalandırın ve lavabo altını kuru tutun.

## Çöp düzeni

Çöp kutularını kapaklı seçin ve çöpü düzenli olarak dışarı çıkarın. Geri dönüşüm kutularındaki ambalajları kısa bir çalkalamayla temizlemek koku ve böcek çekmesini azaltır: [Yeni evde geri dönüşüm](/rehber/yeni-evde-geri-donusum)

## Taşıma kolilerine dikkat

Uzun süre depoda ya da bodrumda bekleyen kolileri eve almadan önce kontrol edin. Kolileri boşalttıktan sonra evde biriktirmeyin.

## Profesyonel ilaçlama ne zaman?

Tüm önlemlere rağmen böcek görmeye devam ediyorsanız ya da evde kemirgen izi varsa profesyonel destek alın. Bina genelinde bir sorun varsa yönetimle birlikte toplu ilaçlama daha etkili olur.

## Düzenli temizlik

Haftalık temizlik rutini, böceklerin barınabileceği köşeleri ortadan kaldırır: [Haftalık ev temizliği planı](/rehber/haftalik-ev-temizligi-plani)`,
    faq: [
      { q: "Yeni eve taşınmadan önce ilaçlama yapılmalı mı?", a: "Kontrollerde böcek izi görülürse ya da evde daha önce sorun yaşandıysa, eşyalar gelmeden önce yetkili bir firmaya ilaçlama yaptırmak en etkili yoldur." },
      { q: "Mutfakta böcek nasıl önlenir?", a: "Kuru gıdaları hava geçirmez kaplarda saklamak, tezgâhta kırıntı bırakmamak, nemi kontrol etmek ve kapaklı çöp kutusu kullanmak etkilidir." },
      { q: "Böcekler eve nereden girer?", a: "Boru geçişleri, süpürgelik araları, pencere kenarlarındaki çatlaklar ve giderler başlıca giriş noktalarıdır." },
    ],
    services: [
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["tasinmadan-once-ev-temizligi", "kiler-ve-erzak-dolabi-duzeni", "yeni-ev-bakim-takvimi", "haftalik-ev-temizligi-plani"],
  },
  {
    slug: "dugun-sonu-toplama-listesi",
    title: "Düğün Bitince Yapılacaklar: Salondan Çıkış Listesi",
    metaTitle: "Düğün Sonu Kontrol Listesi: Takılar, Hediyeler, Eşyalar",
    description: "Düğün bitince salondan çıkarken neler yapılmalı? Takı ve zarfların güvenliği, hediyelerin toplanması, kiralık ürünlerin iadesi, ödemeler ve unutulan eşyalar için kontrol listesi.",
    audience: "cift",
    keywords: ["düğün bitince yapılacaklar", "düğün sonu kontrol listesi", "düğünden sonra hediyeler", "düğün salonundan çıkış", "düğün sonrası toplama"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün gecesinin sonunda hiçbir şeyin unutulmaması için kontrol listesi.",
    body: `Düğünün son şarkısı çaldığında gelin ve damat yorgun ve heyecanlıdır; tam da bu anda takılar, hediyeler ve kiralık eşyalar unutulabilir. Önceden hazırlanmış bir kontrol listesi ve birkaç sorumlu kişi, gecenin sorunsuz kapanmasını sağlar. Gecenin kapanışı için: [Düğün kapanışı fikirleri](/rehber/dugun-kapanisi-fikirleri)

## Sorumluları önceden belirleyin

Düğünden önce iki ya da üç güvendiğiniz kişiye görev verin: biri takı ve zarflardan, biri hediyelerden, biri kiralık ürünler ve ödemelerden sorumlu olsun. Görev dağılımı için: [Düğün günü koordinatörü](/rehber/dugun-gunu-koordinatoru)

## Takı ve zarflar

- Takı keselerini ve zarfları gece boyunca kilitli bir çanta ya da kutuda toplayın.
- Salondan çıkarken bu çantayı güvenilir bir aile üyesine teslim edin.
- Takı kaydını aynı gece kapatın: [Takı ve hediye kaydı](/rehber/taki-ve-hediye-kaydi)

Güvenlik önlemleri için: [Düğünde takı ve para güvenliği](/rehber/dugunde-taki-ve-para-guvenligi)

## Hediyeler

Hediye masasındaki paketleri bir araca yükleyin ve kimden geldiğini gösteren kartları paketlerden ayırmayın. Kartsız gelen hediyeler için bir not alın.

## Kiralık ürünler ve süslemeler

Kiralanan masa süsleri, şamdanlar, sandalye kılıfları ya da kına tahtı gibi ürünlerin kim tarafından ve ne zaman iade edileceğini netleştirin. Firmaların toplama saati ile salonun kapanış saatinin uyumlu olduğundan emin olun.

## Kişisel eşyalar

- Gelinin ve damadın yedek kıyafetleri, ayakkabıları ve çantaları
- Anı defteri, fotoğraf köşesi malzemeleri ve masa isimlikleri
- Pastanın üst katı ya da saklanacak süslemeler
- Gelin buketi: [Gelin buketi saklama](/rehber/gelin-buketi-saklama)

## Ödemeler

Kalan ödemelerin ve bahşişlerin kim tarafından, ne zaman yapılacağı önceden belli olsun. Bahşiş konusunda: [Düğünde bahşiş](/rehber/dugunde-bahsis)

## Ulaşım

Gelin ve damadın salondan otele ya da eve ulaşımı ile yaşlı misafirlerin dönüşü önceden planlanmalıdır. Hediye ve eşyaları taşıyacak aracın gelin arabasından ayrı olması, karışıklığı önler: [Düğünde misafir ulaşımı ve otopark](/rehber/dugunde-misafir-ulasimi-ve-otopark)

## Son tur

Salondan çıkmadan önce bir kişinin tüm masaları, gelin odasını ve vestiyeri son kez kontrol etmesi unutulan eşyaları önler. Misafirlerden kalan eşyalar için salon yönetimiyle iletişim bilgilerini paylaşın.

## Ertesi gün

Ertesi gün iade edilecek ürünleri ve teşekkür edilecek kişileri listeleyin: [Düğün sonrası yapılacaklar](/rehber/dugun-sonrasi-yapilacaklar)`,
    faq: [
      { q: "Düğün bitince takılar ne yapılmalı?", a: "Gece boyunca kilitli bir çanta ya da kutuda toplanmalı, salondan çıkarken güvenilir bir aile üyesine teslim edilmeli ve kaydı aynı gece kapatılmalıdır." },
      { q: "Düğün hediyeleri nasıl toplanır?", a: "Hediye masasındaki paketler bir araca yüklenir; kimden geldiğini gösteren kartlar paketlerden ayrılmamalıdır." },
      { q: "Düğünden sonra kiralık ürünleri kim iade eder?", a: "Önceden belirlenen bir sorumlu kişi, firmaların toplama saatine göre iadeyi takip etmelidir." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-kapanisi-fikirleri", "dugun-sonrasi-yapilacaklar", "dugunde-taki-ve-para-guvenligi", "dugun-gunu-koordinatoru"],
  },
  {
    slug: "gelinlik-bakmaya-kimlerle-gidilir",
    title: "Gelinlik Bakmaya Kimlerle Gidilir? Doğru Ekip",
    metaTitle: "Gelinlik Bakmaya Kimlerle Gitmeli? Gelin İçin İpuçları",
    description: "Gelinlik bakmaya kimlerle gidilmeli, kaç kişi götürmeli? Anne, kardeş, nedime ve arkadaşların rolü, fikir ayrılıklarıyla başa çıkma ve randevu günü için pratik ipuçları.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik bakmaya kimlerle gidilir", "gelinlik seçimine kimler gelmeli", "gelinlik provasına kimlerle", "gelinlik alışverişi", "gelinlik mağazası randevu"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinlik alışverişinde yanınızda kimlerin olması gerektiğine dair rehber.",
    body: `Gelinlik alışverişi heyecan verici ama yorucu bir süreçtir. Yanınıza aldığınız kişiler, bu deneyimi ya keyifli bir ana ya da kafa karıştırıcı bir tartışmaya dönüştürebilir. Gelinlik seçim süreci için: [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi)

## Kaç kişi gitmeli?

Genellikle bir ile üç kişi idealdir. Kalabalık bir grup çok sayıda farklı fikir demektir ve kararı zorlaştırır. Mağazaların deneme odaları da çoğu zaman sınırlı kişiyi rahat ağırlayacak büyüklüktedir; randevu alırken kaç kişiyle geleceğinizi sorun.

## Kimleri götürmeli?

- **Fikrine güvendiğiniz biri:** Size dürüst ama nazik geri bildirim verebilecek bir kişi.
- **Tarzınızı bilen biri:** Sizi en iyi tanıyan kardeş ya da yakın arkadaş.
- **Anne:** Pek çok gelin için annenin bu anda yanında olması duygusal açıdan çok değerlidir.

Nedime seçimi için: [Nedime nasıl seçilir?](/rehber/nedime-nasil-secilir)

## Kimleri götürmemeli?

Sürekli eleştiren, kendi zevkini dayatan ya da bütçenizi zorlamanız için baskı yapabilecek kişileri ilk ziyaretlere götürmemek daha sağlıklı olabilir. Kırgınlık yaratmamak için onları son prova ya da seçim sonrasına davet edebilirsiniz.

## Damat gelmeli mi?

Gelenekte damadın gelinliği düğünden önce görmemesi tercih edilir; ancak bu bir zorunluluk değildir. Kararı çift olarak verin. İnanışlar için: [Düğün inanışları](/rehber/dugun-inanislari)

## Fikir ayrılıkları olursa

Son karar her zaman sizindir. Kendinizi bir gelinlikte nasıl hissettiğinize odaklanın; başkalarının beğenisi ikinci planda kalmalıdır. Kararsız kaldığınızda fotoğraf çekip ertesi gün sakin kafayla bakmak yardımcı olur.

## Randevu günü ipuçları

1. Bütçenizi yanınızdakilere önceden söyleyin.
2. Beğendiğiniz modellerin fotoğraflarını götürün.
3. Uygun iç çamaşırı ve topuklu bir ayakkabı yanınızda olsun: [Gelinlik altına ne giyilir?](/rehber/gelinlik-altina-ne-giyilir)
4. Sorularınızı önceden hazırlayın: [Gelinlikçiye sorulacak sorular](/rehber/gelinlikciye-sorulacak-sorular)
5. Aynı gün çok fazla mağaza gezmeyin; yorgunluk karar vermeyi zorlaştırır.

## Kaç mağaza gezmeli?

Önceden araştırma yapıp beğendiğiniz modellerin bulunduğu birkaç mağazaya randevu almak, sonsuz bir arayışa dönüşmesini önler. Her mağaza ziyaretinden sonra beğendiklerinizi not alın ve fotoğraflarını tek bir klasörde toplayın.

## Uzaktaki sevdikleriniz

Annesi ya da yakınları başka şehirde olan gelinler için görüntülü arama, bu anı paylaşmanın güzel bir yoludur. Mağazaya bunun mümkün olup olmadığını önceden sorun.`,
    faq: [
      { q: "Gelinlik bakmaya kaç kişiyle gidilmeli?", a: "Genellikle bir ile üç kişi idealdir; kalabalık gruplar çok fazla fikir demektir ve kararı zorlaştırır." },
      { q: "Damat gelinlik seçimine gelmeli mi?", a: "Gelenekte damadın gelinliği düğünden önce görmemesi tercih edilir; ancak zorunlu değildir ve karar çifte aittir." },
      { q: "Gelinlik seçiminde fikir ayrılığı olursa ne yapmalı?", a: "Son karar gelinindir; kendinizi nasıl hissettiğinize odaklanın, kararsız kalırsanız fotoğraflara ertesi gün sakin kafayla bakın." },
    ],
    services: [
      { label: "Gelinlik", href: "/kategori/gelinlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["gelinlik-secimi-rehberi", "gelinlikciye-sorulacak-sorular", "gelinlik-secerken-yapilan-hatalar", "gelinlik-provasi"],
  },
];
