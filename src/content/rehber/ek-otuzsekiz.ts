import type { Guide } from "./types";

/** 38. dalga: mehir nedir, kına gecesi ne zaman yapılır, kaç davetiye bastırılmalı, yeni ev perde seçimi, yeni ev halı seçimi, düğünde yemek servisi türleri. */
const D = "2026-12-17";

export const EK_OTUZSEKIZ: Guide[] = [
  {
    slug: "mehir-nedir",
    title: "Mehir Nedir? Dinî Nikâhta Mehrin Anlamı ve Belirlenmesi",
    metaTitle: "Mehir Nedir? Dinî Nikâhta Mehrin Anlamı ve Belirlenmesi",
    description: "Mehir nedir, kime verilir, nasıl belirlenir? Peşin ve ertelenmiş mehir farkı, dinî nikâhta mehrin söylenmesi, resmî nikâhla ilişkisi ve mehir konuşulurken dikkat edilecekler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["mehir nedir", "mehir ne demek", "mehir ne kadar olmalı", "mehr-i muaccel", "mehr-i müeccel", "dini nikahta mehir"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Dinî nikâhta mehrin anlamı, türleri, nasıl belirlendiği ve resmî nikâhla ilişkisi.",
    body: `Dinî nikâh kıyılırken en çok merak edilen kavramlardan biri **mehir**dir. Mehir, İslam hukukunda evlilik akdiyle birlikte erkeğin kadına vermeyi üstlendiği, kadının şahsi hakkı olan mal veya değerdir. Bir "başlık parası" ya da kız tarafına yapılan bir ödeme değildir; doğrudan kadına aittir.

> Bu yazı genel bilgilendirme amaçlıdır. Dinî hükümlerle ilgili ayrıntılı sorularınız için Diyanet İşleri Başkanlığı'nın resmî kaynaklarına veya bir din görevlisine danışın.

## Mehrin anlamı ve amacı

- Mehir, evliliğin ciddiyetini ve erkeğin kadına karşı sorumluluğunu simgeler.
- Kadının mülkiyetindedir; dilediği gibi kullanabilir, saklayabilir veya bağışlayabilir.
- Aile büyüklerine ya da kız tarafına yapılan bir ödeme olarak görülmemelidir.

## Mehir türleri

### Peşin mehir (mehr-i muaccel)

Nikâh sırasında veya hemen sonrasında verilen mehirdir. Çoğu zaman takı, altın ya da belirli bir değer olarak teslim edilir.

### Ertelenmiş mehir (mehr-i müeccel)

İleride, belirlenen bir zamanda veya evliliğin sona ermesi durumunda verilmesi kararlaştırılan mehirdir. Kadına güvence sağlama amacı taşır.

Mehrin bir kısmı peşin, bir kısmı ertelenmiş olarak da belirlenebilir.

## Mehir nasıl belirlenir?

- Mehrin miktarı veya ne olacağı **tarafların karşılıklı rızasıyla** belirlenir; dinen sabit bir miktar şartı yoktur.
- Erkeğin imkânlarını aşan, onu borç altına sokacak bir mehir uygun görülmez; sembolik olmakla birlikte anlamlı bir değer olması tavsiye edilir.
- Mehir para, altın, takı, ev eşyası gibi değeri olan bir şey olabilir.
- Dinî nikâh sırasında mehir, nikâhı kıyan kişi tarafından taraflara sorulur ve açıkça söylenir.

Dinî ve resmî nikâh arasındaki farklar için bkz. [Dinî nikâh ve resmî nikâh](/rehber/dini-nikah-ve-resmi-nikah).

## Resmî nikâhla ilişkisi

- Türkiye'de evliliğin hukuki geçerliliği **resmî nikâh** ile sağlanır. Mehir, resmî nikâh işlemlerinin bir parçası değildir.
- Mehir hakkında bir anlaşmazlık durumunda hukuki sonuçları karmaşık olabilir; ertelenmiş mehir gibi önemli bir taahhüt varsa bunu yazılı hale getirmek ve gerekirse bir avukata danışmak faydalıdır.
- Evlilikte mal paylaşımı resmî nikâhın tabi olduğu mal rejimine göre belirlenir. Bkz. [Evlilikte mal rejimi](/rehber/evlilikte-mal-rejimi).

## Mehir konuşulurken dikkat edilecekler

1. **Önceden konuşun:** Mehri nikâh anında ilk kez gündeme getirmek tarafları zor durumda bırakabilir. Kız isteme veya nişan sonrasında aileler arasında sakin bir ortamda konuşun.
2. **Gelinin görüşü esastır:** Mehir kadının hakkıdır; karar sürecinde gelinin kendi tercihi belirleyicidir.
3. **Takılarla karıştırmayın:** Düğünde takılan takılar ile mehir farklı kavramlardır. Bkz. [Düğün takıları kime aittir](/rehber/dugun-takilari-kime-aittir).
4. **Gösterişten kaçının:** Mehir bir rekabet konusu değildir; tarafların imkânına uygun ve samimi olması önemlidir.

## Sık karıştırılan kavramlar

- **Başlık parası:** Kız tarafına yapılan bir ödemedir ve mehirle aynı şey değildir.
- **Takı:** Düğünde misafirlerin ve ailelerin taktığı altın ve hediyelerdir.
- **Çeyiz:** Evin kurulması için hazırlanan eşyalardır. Bkz. [Çeyiz listesi](/rehber/ceyiz-listesi).`,
    faq: [
      { q: "Mehir kime verilir?", a: "Mehir doğrudan kadına verilir ve kadının şahsi hakkıdır. Kız tarafına veya aile büyüklerine yapılan bir ödeme değildir." },
      { q: "Mehir ne kadar olmalı?", a: "Dinen sabit bir miktar yoktur; mehir tarafların karşılıklı rızasıyla belirlenir. Erkeğin imkânlarını aşmayan, sembolik ama anlamlı bir değer olması tavsiye edilir." },
      { q: "Mehir resmî nikâhta da söylenir mi?", a: "Hayır. Mehir dinî nikâhın bir parçasıdır; resmî nikâh işlemlerinde yer almaz. Önemli bir ertelenmiş mehir taahhüdü varsa yazılı hale getirmek faydalıdır." },
    ],
    services: [
      { label: "Kuyumcu", href: "/kategori/kuyumcu" },
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["dini-nikah-ve-resmi-nikah", "evlilikte-mal-rejimi", "dugun-takilari-kime-aittir", "nikah-gelenekleri"],
  },
  {
    slug: "kina-gecesi-ne-zaman-yapilir",
    title: "Kına Gecesi Ne Zaman Yapılır? Tarih ve Saat Seçimi",
    metaTitle: "Kına Gecesi Ne Zaman Yapılır? Tarih ve Saat Seçimi",
    description: "Kına gecesi düğünden kaç gün önce yapılır? Bir gün önce, hafta önce veya aynı gün kına seçeneklerinin artıları ve eksileri, saat seçimi ve misafir planlaması.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına gecesi ne zaman yapılır", "kına düğünden kaç gün önce", "kına gecesi saat kaçta", "kına ve düğün aynı gün"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına gecesinin düğüne göre zamanlaması, farklı seçeneklerin artıları ve eksileri, saat planı.",
    body: `Kına gecesi geleneksel olarak gelinin baba evinden ayrılmadan önceki son gecesidir. Bu yüzden en yaygın uygulama, kınanın düğünden hemen önceki akşam yapılmasıdır. Ancak günümüzde yorgunluk, misafir planı ve mekân müsaitliği gibi nedenlerle farklı zamanlamalar da tercih ediliyor.

## Seçenek 1: Düğünden bir gün önce

En geleneksel zamanlamadır.

### Artıları

- Geleneğin anlamına en uygun olanıdır: gelinin baba evindeki son gecesi.
- Şehir dışından gelen misafirler hem kınaya hem düğüne tek seyahatle katılabilir.

### Eksileri

- Gelin düğün sabahı yorgun ve uykusuz kalabilir.
- Kına yakıldığı için ellerde düğün günü kına izi olur; bu bazı gelinler için istenmeyen bir durumdur.
- Hazırlık telaşı iki güne sıkışır.

## Seçenek 2: Düğünden birkaç gün veya bir hafta önce

Son yıllarda giderek yaygınlaşan bir tercih.

### Artıları

- Gelin düğün gününe dinlenmiş girer.
- Kına izi düğüne kadar hafifler.
- Mekân ve organizasyon ekibi bulmak daha kolay olabilir.

### Eksileri

- Şehir dışı misafirlerin iki ayrı seyahat yapması gerekebilir.
- Bazı aile büyükleri geleneğe uygun bulmayabilir; önceden konuşun.

## Seçenek 3: Düğünle aynı gün

Küçük düğünlerde veya zaman kısıtı olan çiftlerde görülür: gündüz kına, akşam düğün ya da düğünün içinde kısa bir kına bölümü.

- Zaman ve bütçe açısından verimli olabilir.
- Ancak gelinin iki farklı kıyafet ve hazırlık yapması gerekir; günü çok yoğunlaştırır. Bkz. [Düğünde ikinci elbise](/rehber/dugunde-ikinci-elbise).

## Kına gecesi saat kaçta başlar?

- Genellikle **akşam yemeğinden sonra** başlar ve gece yarısına doğru biter.
- Kına yakma bölümü gecenin ikinci yarısında, misafirlerin çoğu gelmişken yapılır. Bkz. [Kına yakma nasıl yapılır](/rehber/kina-yakma-nasil-yapilir).
- Yaşlı misafirler ve çocuklar için başlangıcı çok geç tutmayın.

## Karar verirken sorulacak sorular

1. Misafirlerin ne kadarı şehir dışından gelecek?
2. Gelin düğün sabahı kaçta hazırlığa başlayacak? Bkz. [Gelin hazırlığı kaç saat sürer](/rehber/gelin-hazirligi-kac-saat-surer).
3. Ailelerin gelenek konusundaki beklentisi ne?
4. Kına izinin düğün fotoğraflarında görünmesi sizin için sorun mu?

## Pratik ipuçları

- Kına düğünden bir gün önce yapılacaksa geceyi erken bitirmeyi planlayın.
- Kınayı avucun ortasına küçük bir nokta olarak yaktırmak, düğün gününde belirgin iz kalmasını önler.
- Kına gecesinin genel planı için bkz. [Kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir).`,
    faq: [
      { q: "Kına gecesi düğünden kaç gün önce yapılır?", a: "Geleneksel olarak düğünden bir gün önce yapılır. Son yıllarda gelinin dinlenmesi için birkaç gün veya bir hafta önce yapılan kınalar da yaygınlaşmıştır." },
      { q: "Kına ve düğün aynı gün yapılabilir mi?", a: "Evet, özellikle küçük düğünlerde gündüz kına, akşam düğün şeklinde yapılabilir. Ancak gün çok yoğunlaşır ve gelinin iki ayrı hazırlık yapması gerekir." },
      { q: "Kına gecesi saat kaçta başlar?", a: "Genellikle akşam yemeğinden sonra başlar ve gece yarısına doğru biter. Kına yakma bölümü misafirlerin çoğu geldikten sonra yapılır." },
    ],
    services: [
      { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" },
      { label: "Düğün mekânları", href: "/kategori/dugun-mekanlari" },
    ],
    related: ["kina-gecesi-nasil-yapilir", "kina-yakma-nasil-yapilir", "evde-kina-gecesi", "kinaya-ne-giyilir"],
  },
  {
    slug: "davetiye-kac-adet-bastirilmali",
    title: "Kaç Davetiye Bastırılmalı? Davetli Sayısından Davetiye Adedine",
    metaTitle: "Kaç Davetiye Bastırılmalı? Davetiye Adedi Hesaplama",
    description: "Düğün için kaç davetiye bastırmalı? Davetli sayısından hane sayısına geçiş, aile ve çift davetiyeleri, yedek pay, nişan ve kına davetiyeleri için pratik hesaplama yöntemi.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["kaç davetiye bastırılmalı", "davetiye adedi", "davetiye sayısı hesaplama", "davetiye kaç tane", "yedek davetiye"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Davetli sayısını davetiye adedine dönüştürmenin pratik yolu ve yedek pay önerileri.",
    body: `Davetiye siparişinde en sık yapılan hata, davetli sayısı kadar davetiye bastırmaktır. Oysa bir aileye ya da bir çifte genellikle tek davetiye gönderilir. Doğru adedi bulmak için kişi sayısını **hane sayısına** çevirmek gerekir.

## Adım 1: Davetli listesini netleştirin

Önce tüm davetlileri kişi bazında listeleyin; aile, akraba, arkadaş, iş çevresi ve komşular gibi gruplara ayırın. Bkz. [Davetli listesi nasıl hazırlanır](/rehber/davetli-listesi-nasil-hazirlanir).

## Adım 2: Kişileri hanelere çevirin

- **Aile:** Anne, baba ve birlikte yaşayan çocuklar için tek davetiye.
- **Evli veya nişanlı çift:** Tek davetiye.
- **Bekâr yetişkin:** Ayrı yaşıyorsa genellikle ayrı davetiye.
- **Ailesiyle yaşayan yetişkin çocuklar:** Bazı aileler ayrı davetiye gönderir; bu tercih ve geleneğe göre değişir.
- **İş arkadaşları:** Kişi başı veya ekip olarak tek davetiye.

Bu hesaplamadan sonra davetiye adedi genellikle davetli sayısının belirgin şekilde altına düşer.

## Adım 3: Yedek pay ekleyin

- Son dakikada hatırlanan misafirler,
- Adres hataları ve kaybolan davetiyeler,
- Hatıra olarak saklamak istedikleriniz (siz, aileleriniz, fotoğrafçı için),
- Yazım hataları nedeniyle bozulan zarflar.

Bu nedenlerle hesapladığınız adedin üzerine **küçük bir yedek pay** eklemek iyi bir uygulamadır. Sonradan küçük adetli ek baskı yaptırmak çoğu zaman daha zahmetli olur ve renk tonu farklı çıkabilir.

## Adım 4: Zarfları ayrıca hesaplayın

Zarf yazımında hata yapma ihtimali yüksektir. Davetiye adedinden biraz daha fazla zarf istemek, yazım hatası olduğunda rahat etmenizi sağlar. Bkz. [Davetiye zarfı nasıl yazılır](/rehber/davetiye-zarfi-nasil-yazilir).

## Nişan, kına ve dijital davetiye

- **Nişan ve kına:** Davetli listesi genellikle daha dardır; ayrı ayrı hesaplayın. Kına davetini düğün davetiyesinin içine küçük bir kartla eklemek adedi azaltır.
- **Dijital davetiye:** Gençler ve uzaktaki misafirler için dijital davetiye gönderirseniz basılı adet azalır. Aile büyükleri için basılı davetiye ise hâlâ önemlidir. Bkz. [Dijital davetiye](/rehber/dijital-davetiye).

## Örnek hesaplama mantığı

1. Davetli listenizdeki tüm kişileri yazın.
2. Her satırın yanına hangi haneye ait olduğunu not edin.
3. Hane sayısını sayın: bu, temel davetiye adedinizdir.
4. Üzerine yedek pay ekleyin.
5. Zarf için birkaç adet daha ekleyin.

## Matbaaya sorulacaklar

- En düşük sipariş adedi ve ek baskı koşulları nelerdir?
- Prova baskı görebilir miyim?
- Teslim süresi ne kadar? Bkz. [Davetiye ne zaman gönderilir](/rehber/davetiye-ne-zaman-gonderilir).`,
    faq: [
      { q: "Davetli sayısı kadar davetiye mi bastırılır?", a: "Hayır. Bir aileye veya çifte genellikle tek davetiye gönderilir. Kişi sayısını hane sayısına çevirip üzerine küçük bir yedek pay eklemek gerekir." },
      { q: "Yedek davetiye bastırmak gerekir mi?", a: "Evet. Son dakika misafirleri, adres hataları ve hatıra için küçük bir yedek pay eklemek iyi bir uygulamadır. Sonradan ek baskı yaptırmak daha zahmetli olabilir." },
      { q: "Zarf sayısı davetiye sayısıyla aynı mı olmalı?", a: "Yazım hatası ihtimaline karşı davetiye adedinden biraz daha fazla zarf istemek rahat etmenizi sağlar." },
    ],
    services: [
      { label: "Davetiye", href: "/kategori/davetiye" },
    ],
    related: ["davetli-listesi-nasil-hazirlanir", "davetiye-rehberi", "davetiye-zarfi-nasil-yazilir", "davetiye-ne-zaman-gonderilir"],
  },
  {
    slug: "yeni-ev-perde-secimi",
    title: "Yeni Ev Perde Seçimi: Oda Oda Perde Rehberi",
    metaTitle: "Yeni Ev Perde Seçimi: Oda Oda Perde ve Kumaş Rehberi",
    description: "Yeni evlenenler için perde nasıl seçilir? Tül, fon, stor, zebra ve blackout perde farkları; salon, yatak odası, mutfak ve çocuk odası için öneriler ve doğru ölçü alma yöntemi.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["perde seçimi", "yeni ev perde", "çeyiz perde", "salon perdesi", "yatak odası perdesi", "perde ölçüsü nasıl alınır"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Perde türleri, oda oda öneriler, renk ve kumaş seçimi ile doğru ölçü alma yöntemi.",
    body: `Perde, bir evin havasını en hızlı değiştiren tekstil ürünüdür. Işığı, mahremiyeti ve odanın sıcaklığını doğrudan etkiler. Yeni bir eve taşınırken perdeleri eşyalarla birlikte planlamak, sonradan uyumsuz görüntüler oluşmasını önler.

## Perde türleri

### Tül perde

İnce ve ışık geçiren kumaştır. Gündüz mahremiyet sağlar, odayı aydınlık tutar. Türkiye'de hemen her evde fon perdeyle birlikte kullanılır.

### Fon perde

Tülün iki yanına veya önüne asılan, daha kalın kumaştan perdedir. Dekoratif etki sağlar, akşamları kapatıldığında ışığı keser.

### Stor ve zebra perde

Yukarı aşağı toplanan, düz görünümlü perdelerdir. Mutfak, banyo ve çalışma odası gibi alanlarda pratiktir. Zebra perde, şeritleri sayesinde ışık ayarı yapmanızı sağlar.

### Karartma perde

Işığı büyük ölçüde engelleyen kumaştır. Yatak odaları ve vardiyalı çalışanlar için idealdir.

## Oda oda öneriler

- **Salon:** Tül ve fon perde kombinasyonu en klasik seçimdir. Fon perdenin rengini koltuk veya halı ile uyumlu seçin. Bkz. [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi).
- **Yatak odası:** Tül ve karartma özellikli fon perde, sabah ışığının uykunuzu bölmesini önler. Nevresim ve yatak örtüsüyle renk uyumu kurun. Bkz. [Yatak odası çeyiz listesi](/rehber/yatak-odasi-ceyiz-listesi).
- **Mutfak:** Kolay temizlenen stor veya kısa tül perdeler; ocağa yakın pencerelerde uzun ve uçuşan perdelerden kaçının. Bkz. [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi).
- **Çalışma ve misafir odası:** Zebra veya stor perde pratik ve ferahtır.
- **Banyo:** Neme dayanıklı, kolay yıkanan stor perdeler uygundur.

## Renk ve kumaş seçimi

- Açık renkler küçük odaları ferah gösterir; koyu renkler büyük salonlara sıcaklık katar.
- Güneş alan cephelerde kolay solmayan kumaşlar seçin.
- Keten, pamuk ve karışım kumaşlar doğal görünür; kadife daha zengin ve ağır bir etki verir.
- Sık yıkanacak perdelerde makinede yıkanabilir kumaşları tercih edin.

## Doğru ölçü alma

1. **Genişlik:** Korniş veya rayın uzunluğunu ölçün. Tül perdelerde dolgun bir görünüm için kumaş genişliği genellikle korniş uzunluğunun yaklaşık iki-üç katı olarak hesaplanır; satıcınıza pile sıklığını sorun.
2. **Boy:** Korniş veya raydan yere kadar ölçün; yere değmemesi için birkaç santim pay bırakın ya da yere hafif dökülen bir görünüm isteyip istemediğinize karar verin.
3. **Stor perde:** Pencere içine mi dışına mı takılacağına göre pencere açıklığını ya da dış çerçeveyi ölçün.
4. Her pencereyi ayrı ölçün; aynı görünen pencereler farklı olabilir.

## Bütçe ve zamanlama

- Perdeler genellikle ölçüye göre dikildiği için teslim süresi olabilir; taşınma tarihinden önce sipariş verin. Bkz. [Yeni eve taşınma](/rehber/yeni-eve-tasinma).
- Önce yaşam alanlarını (salon, yatak odası) tamamlayın, diğer odaları zamana yayın.
- Korniş ve ray montajını perde siparişinden önce planlayın.`,
    faq: [
      { q: "Salon perdesi nasıl seçilir?", a: "Tül ve fon perde kombinasyonu en klasik seçimdir. Fon perdenin rengini koltuk ve halıyla uyumlu seçmek salonu bütünlüklü gösterir." },
      { q: "Tül perde için ne kadar kumaş gerekir?", a: "Dolgun bir görünüm için kumaş genişliği genellikle korniş uzunluğunun yaklaşık iki-üç katı olarak hesaplanır. Kesin oran pile tipine göre değişir; satıcınıza danışın." },
      { q: "Yatak odası için hangi perde uygundur?", a: "Tül ve karartma özellikli fon perde kombinasyonu, gündüz mahremiyet sağlar ve sabah ışığının uykuyu bölmesini önler." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["nevresim-ve-ev-tekstili-secimi", "yeni-ev-mobilya-secimi", "yeni-ev-hali-secimi", "ceyiz-listesi"],
  },
  {
    slug: "yeni-ev-hali-secimi",
    title: "Yeni Ev Halı Seçimi: Ölçü, Malzeme ve Renk Rehberi",
    metaTitle: "Yeni Ev Halı Seçimi: Ölçü, Malzeme ve Renk Rehberi",
    description: "Yeni ev için halı nasıl seçilir? Salon, yatak odası ve koridor için doğru ölçü; yün, akrilik, polyester ve doğal lif halıların farkları, renk uyumu ve bakım ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["halı seçimi", "yeni ev halı", "salon halısı ölçüsü", "çeyiz halı", "halı nasıl seçilir"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Oda oda halı ölçüsü, malzeme farkları, renk uyumu ve uzun ömürlü kullanım için bakım ipuçları.",
    body: `Halı, bir odanın zeminini tamamlayan ve mobilyaları bir araya bağlayan parçadır. Yanlış ölçüde bir halı odayı küçük ya da dağınık gösterebilir. Yeni bir ev kurarken halıyı mobilyalardan sonra, ama perdelerle birlikte planlamak en doğru yaklaşımdır.

## Önce ölçü

### Salon

- Halının en azından koltukların **ön ayaklarının altına girecek** büyüklükte olması, oturma grubunu bir bütün gibi gösterir.
- Halı ile duvar arasında zemin görünecek kadar boşluk bırakmak odayı ferah gösterir.
- Yemek masası alanında halı, sandalyeler geriye çekildiğinde bile halının üzerinde kalacak kadar geniş olmalıdır.

### Yatak odası

- Yatağın alt üçte ikisinin altına giren geniş bir halı veya yatağın iki yanına yerleştirilen yolluklar sabah ayaklarınızın soğuk zemine basmasını önler.

### Koridor ve giriş

- Koridorlarda dar ve uzun yolluklar, girişte ise kir tutan, kolay temizlenen paspas niteliğinde halılar pratiktir.

**İpucu:** Halıyı almadan önce zemine maskeleme bandıyla halının sınırlarını çizin; odanın nasıl görüneceğini önceden görürsünüz.

## Malzeme farkları

- **Yün:** Doğal, sıcak ve uzun ömürlüdür; kir tutmaya karşı nispeten dirençlidir. Bakımı özen ister.
- **Akrilik:** Yüne benzer yumuşak dokusuyla daha ekonomik bir alternatiftir.
- **Polyester ve polipropilen:** Leke tutmaya dirençli, kolay temizlenir; çocuklu ve evcil hayvanlı evler için pratiktir.
- **Pamuk ve kilim:** İnce, yıkanabilir ve hafiftir; mutfak ve çocuk odası için uygundur.
- **Jüt ve sisal gibi doğal lifler:** Doğal ve dokulu görünür; nemli alanlar için uygun değildir.

## Renk ve desen uyumu

- Koltuklar düz renkse desenli bir halı odaya canlılık katar; koltuklar desenliyse düz veya hafif desenli halı seçin.
- Açık renkli halılar odayı ferah gösterir ama leke riskine karşı dikkatli olmak gerekir.
- Halı, perde ve kırlentlerde ortak bir ton kullanmak odayı bütünlüklü gösterir. Bkz. [Yeni ev perde seçimi](/rehber/yeni-ev-perde-secimi).

## Pratik ihtiyaçlar

- **Yerden ısıtma:** Bu sisteme uygun, ince ve ısı geçiren halılar seçin.
- **Kaymaz taban:** Parke ve seramik zeminlerde kaymayı önlemek için kaymaz taban veya altlık kullanın.
- **Alerji:** Kısa havlı ve kolay temizlenen halılar toz birikimini azaltır.

## Bakım ipuçları

1. Haftada en az bir kez süpürün; havlı halılarda uygun başlık kullanın.
2. Dökülen sıvıları ovmadan, kurulayarak alın.
3. Güneş alan yerlerdeki halıları zaman zaman döndürün; renk solması eşit olur.
4. Yün halıları belirli aralıklarla profesyonel temizliğe verin.

Evin diğer eşyaları için bkz. [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi) ve [Yeni ev ilk alışveriş listesi](/rehber/yeni-ev-ilk-alisveris-listesi).`,
    faq: [
      { q: "Salon halısı hangi ölçüde olmalı?", a: "Halının en azından koltukların ön ayaklarının altına girecek büyüklükte olması oturma grubunu bütün gösterir. Halı ile duvar arasında zemin görünecek bir boşluk bırakmak odayı ferah gösterir." },
      { q: "Çocuklu evde hangi halı tercih edilmeli?", a: "Leke tutmaya dirençli, kolay temizlenen polyester veya polipropilen halılar ya da yıkanabilir pamuklu halılar pratiktir." },
      { q: "Halı ve perde renkleri uyumlu mu olmalı?", a: "Birebir aynı olmaları gerekmez, ancak halı, perde ve kırlentlerde ortak bir ton kullanmak odayı bütünlüklü gösterir." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["yeni-ev-perde-secimi", "yeni-ev-mobilya-secimi", "yeni-ev-ilk-alisveris-listesi", "ceyiz-listesi"],
  },
  {
    slug: "dugunde-yemek-servisi-turleri",
    title: "Düğünde Yemek Servisi Türleri: Servisli, Açık Büfe, Kokteyl",
    metaTitle: "Düğünde Yemek Servisi Türleri: Servisli, Açık Büfe, Kokteyl",
    description: "Düğün yemeği nasıl sunulmalı? Masaya servis, açık büfe, istasyon, kokteyl ve aile usulü servisin farkları; misafir sayısı, mekân ve program akışına göre doğru seçim.",
    audience: "cift",
    keywords: ["düğün yemek servisi", "açık büfe düğün", "servisli düğün yemeği", "kokteyl düğün yemeği", "düğün catering servis türleri"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Servisli, açık büfe, istasyon, kokteyl ve aile usulü servisin karşılaştırması ve seçim ipuçları.",
    body: `Düğün yemeğinin ne olduğu kadar **nasıl sunulduğu** da misafir deneyimini belirler. Servis türü; programın akışını, personel ihtiyacını, mekân düzenini ve misafirlerin birbiriyle etkileşimini doğrudan etkiler.

## Masaya servis

Misafirler oturur, yemekler garsonlar tarafından masaya getirilir.

- **Artıları:** Resmî ve düzenli bir görünüm; misafirler yerinden kalkmaz; yaşlı misafirler için en rahatıdır.
- **Eksileri:** Daha fazla personel gerektirir; menü seçenekleri genellikle sınırlıdır.
- **Uygun olduğu durumlar:** Klasik salon ve otel düğünleri.

## Açık büfe

Yemekler bir veya birkaç büfede sunulur, misafirler kendileri alır.

- **Artıları:** Çeşit fazladır; farklı damak tatlarına ve beslenme tercihlerine hitap eder.
- **Eksileri:** Kalabalık düğünlerde büfe önünde kuyruk oluşabilir; yaşlı misafirlerin tabak taşıması zorlaşabilir.
- **İpucu:** Büfeyi iki taraflı kurmak ve yaşlı misafirlere garsonla tabak servis ettirmek kuyrukları ve zorluğu azaltır.

## İstasyon servisi

Makarna, ızgara, meze, tatlı gibi farklı temalarda ayrı istasyonlar kurulur; bazıları canlı hazırlanır.

- **Artıları:** Etkileşimli ve eğlenceli; misafirler dolaşırken sosyalleşir.
- **Eksileri:** Mekânda geniş alan ve ek personel ister.

## Kokteyl servisi

Ayakta, küçük porsiyonlu ikramlar garsonlarla dolaştırılır veya küçük istasyonlarda sunulur.

- **Artıları:** Rahat ve modern bir atmosfer; misafirler kolayca kaynaşır.
- **Eksileri:** Doyurucu bir akşam yemeği beklentisi olan misafirler için yetersiz kalabilir; oturma alanı yine de gereklidir.
- Ayrıntılar için bkz. [Kokteyl düğün](/rehber/kokteyl-dugun).

## Aile usulü servis

Büyük tabaklar masaya konur, misafirler paylaşarak yer.

- **Artıları:** Samimi ve sıcak bir atmosfer; geleneksel sofra kültürüne yakın.
- **Eksileri:** Masalarda geniş yer ister; süsleme alanı daralır.

## Seçim yaparken düşünülecekler

1. **Misafir sayısı:** Çok kalabalık düğünlerde masaya servis veya çok noktalı büfe akışı daha iyi yönetir.
2. **Misafir profili:** Yaşlı misafir oranı yüksekse oturarak servis tercih edin. Bkz. [Düğünde yaşlı ve engelli misafirler](/rehber/dugunde-yasli-ve-engelli-misafirler).
3. **Mekân:** Büfe ve istasyonlar için yeterli alan var mı?
4. **Program akışı:** Masaya servis, konuşmalar ve ilk dans gibi anları planlamayı kolaylaştırır. Bkz. [Düğün günü akışı](/rehber/dugun-gunu-akisi).
5. **Özel beslenme:** Vejetaryen, glütensiz ve alerjisi olan misafirler için seçenekleri önceden konuşun.

## Catering firmasına sorulacaklar

- Servis türüne göre kaç garson ve görevli çalışacak?
- Tadım yapılabiliyor mu?
- Fazla yemek ve artanlar için uygulama nedir?
- Kesin misafir sayısını ne zamana kadar bildirmeniz gerekiyor?

Menü önerileri için bkz. [Düğün yemeği menüsü](/rehber/dugun-yemegi-menusu).`,
    faq: [
      { q: "Düğünde açık büfe mi servisli yemek mi daha iyi?", a: "Misafir profiline ve mekâna göre değişir. Yaşlı misafir oranı yüksek ve resmî düğünlerde masaya servis, çeşit ve esneklik isteyen düğünlerde açık büfe öne çıkar." },
      { q: "Açık büfede kuyruk nasıl önlenir?", a: "Büfeyi iki taraflı veya birkaç noktada kurmak, masaları sırayla davet etmek ve yaşlı misafirlere garsonla servis yapmak kuyrukları azaltır." },
      { q: "Kokteyl düğünde misafirler doyar mı?", a: "Porsiyonlar küçük olduğu için akşam yemeği saatinde yapılan düğünlerde yetersiz kalabilir. İkram çeşitliliğini ve miktarını catering firmasıyla birlikte planlayın." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["dugun-yemegi-menusu", "kokteyl-dugun", "yemekli-mi-yemeksiz-mi-dugun", "dugun-icecek-menusu"],
  },
];
