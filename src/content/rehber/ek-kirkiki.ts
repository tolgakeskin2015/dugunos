import type { Guide } from "./types";

/** 42. dalga: havlu ve bornoz seçimi, yemek masası seçimi, gardırop seçimi, küçük evde depolama, evlilikte ev işleri paylaşımı, yeni ev dekorasyon fikirleri. */
const D = "2026-12-17";

export const EK_KIRKIKI: Guide[] = [
  {
    slug: "havlu-ve-bornoz-secimi",
    title: "Havlu ve Bornoz Seçimi: Çeyiz İçin Kalite Rehberi",
    metaTitle: "Havlu ve Bornoz Seçimi: Pamuk, Bambu ve Kalite Rehberi",
    description: "Çeyiz için havlu ve bornoz nasıl seçilir? Pamuk, penye, bambu ve pike kumaş farkları, ağırlık ve emicilik, kaç adet gerektiği, renk seçimi ve ilk yıkamadan itibaren bakım ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["havlu seçimi", "bornoz seçimi", "çeyiz havlu seti", "bambu havlu", "kaliteli havlu nasıl anlaşılır"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Havlu ve bornoz kumaşları, kalite göstergeleri, kaç adet gerektiği ve bakım ipuçları.",
    body: `Havlu ve bornoz, çeyizin her gün kullanılan ama çoğu zaman en az düşünülerek seçilen parçalarıdır. Oysa iyi bir havlu yıllarca yumuşaklığını ve emiciliğini korur, kötü bir havlu ise birkaç yıkamada sertleşir ve tüy döker. Doğru seçim için kumaşa, ağırlığa ve dokumaya bakmak gerekir.

## Kumaş türleri

### Pamuk

En yaygın ve güvenilir seçenektir. Uzun lifli pamuklardan üretilen havlular daha yumuşak, dayanıklı ve az tüy dökendir.

### Bambu karışımı

İpeksi bir dokusu vardır, nemi hızlı çeker ve yumuşaktır. Hassas ciltler için sık tercih edilir. Kuruması pamuğa göre biraz daha uzun sürebilir.

### Penye ve kadife yüzey

Kadife yüzeyli havlular şık görünür ve bornozlarda sık kullanılır; ancak emicilikleri havlu yüzeyli olanlara göre daha düşük olabilir.

### Pike ve peştamal

İnce, hafif ve çabuk kurur. Plaj, hamam ve yaz ayları için idealdir; küçük banyolarda pratiktir.

## Kalite nasıl anlaşılır?

- **Ağırlık:** Metrekare başına ağırlık arttıkça havlu genellikle daha dolgun ve emici olur. Satıcıya ürünün gramajını sorun.
- **Havlar:** Sık ve düzgün dokunmuş, uzun havlar yumuşaklık ve emicilik sağlar.
- **Kenar dikişi:** Çift dikişli ve sağlam kenarlar havlunun ömrünü uzatır.
- **Tüy dökme:** İlk yıkamalarda hafif tüy dökme normaldir; uzun süre devam ediyorsa kalite düşüktür.

## Kaç adet gerekir?

İki kişilik bir ev için genellikle şunlar yeterlidir:

- Her kişi için en az iki-üç banyo havlusu
- Her kişi için iki-üç el-yüz havlusu
- Misafirler için ayrı bir set
- Her kişi için bir bornoz (bir yedekle birlikte)
- Ayak havlusu ve mutfak havluları

Banyo çeyizinin tamamı için bkz. [Banyo çeyiz listesi](/rehber/banyo-ceyiz-listesi).

## Renk seçimi

- Beyaz ve krem tonlar otel ferahlığı verir ve kaynatılabilir; ancak leke gösterir.
- Gri, antrasit ve toprak tonları pratik ve modern görünür.
- Banyonun fayans ve aksesuar renkleriyle uyumlu iki-üç renk seçmek düzenli bir görünüm sağlar.

## Bornoz seçimi

- Kalın havlu bornozlar kışın sıcak tutar; pike ve waffle dokulu olanlar yaz için hafiftir.
- Kapüşonlu modeller saçı kurutmak için pratiktir.
- Beden seçiminde biraz bol olanı tercih edin; yıkamada hafif çekebilir.

## Bakım

1. İlk kullanımdan önce yıkayın; havlar açılır ve emicilik artar.
2. Fazla yumuşatıcı kullanmayın; havların üzerini kaplayarak emiciliği düşürür.
3. Koyu ve açık renkleri ayrı yıkayın.
4. Tamamen kurutmadan katlamayın; kötü koku ve küf oluşabilir.

Nevresim ve diğer tekstil ürünleri için bkz. [Nevresim ve ev tekstili seçimi](/rehber/nevresim-ve-ev-tekstili-secimi).`,
    faq: [
      { q: "Kaliteli havlu nasıl anlaşılır?", a: "Yüksek gramaj, sık ve düzgün dokunmuş uzun havlar, çift dikişli sağlam kenarlar ve birkaç yıkamadan sonra tüy dökmemesi kaliteli havlunun göstergeleridir." },
      { q: "Çeyiz için kaç havlu gerekir?", a: "İki kişilik bir ev için her kişiye iki-üç banyo ve el-yüz havlusu, misafirler için ayrı bir set, bornozlar, ayak ve mutfak havluları çoğu zaman yeterlidir." },
      { q: "Yumuşatıcı havluyu bozar mı?", a: "Fazla yumuşatıcı havların üzerini kaplayarak emiciliği düşürebilir. Az kullanmak veya her yıkamada kullanmamak önerilir." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["banyo-ceyiz-listesi", "nevresim-ve-ev-tekstili-secimi", "ceyiz-listesi", "yastik-ve-yorgan-secimi"],
  },
  {
    slug: "yemek-masasi-secimi",
    title: "Yemek Masası Seçimi: Ölçü, Şekil ve Malzeme Rehberi",
    metaTitle: "Yemek Masası Seçimi: Ölçü, Şekil ve Malzeme Rehberi",
    description: "Yeni ev için yemek masası nasıl seçilir? Yuvarlak, dikdörtgen ve açılır masaların farkları, kişi sayısına göre ölçü, ahşap, cam ve mermer görünümlü malzemeler, sandalye uyumu.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yemek masası seçimi", "açılır yemek masası", "yuvarlak masa mı", "yemek masası ölçüsü", "küçük ev yemek masası"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yemek masasının şekli, ölçüsü, malzemesi ve sandalye seçimi; küçük evler için açılır çözümler.",
    body: `Yemek masası, ailenin bir araya geldiği, misafirlerin ağırlandığı ve bayram sofralarının kurulduğu yerdir. Yeni bir ev için masa seçerken bugünkü ihtiyacınızın yanında kalabalık misafir günlerini de düşünmek gerekir.

## Şekil seçimi

### Dikdörtgen

En yaygın seçenektir. Uzun ve dar odalara iyi uyar, çok kişiyi oturtur.

### Yuvarlak

Küçük ve kare odalarda yer kazandırır; herkesin birbirini gördüğü samimi bir sofra kurar. Köşe olmadığı için çocuklu evlerde de güvenlidir.

### Oval

Dikdörtgenin oturma kapasitesini, yuvarlağın yumuşak hatlarıyla birleştirir.

### Kare

Dört kişilik küçük sofralar için uygundur; açılır modelleri ile kapasite artırılabilir.

## Açılır masa: küçük evlerin kurtarıcısı

Günlük kullanımda iki-dört kişilik, misafir geldiğinde altı-sekiz kişilik olabilen açılır masalar yeni evler için çok pratiktir. Açılma mekanizmasının kolay ve sağlam olduğunu mağazada deneyin.

## Ölçü ve yerleşim

- Her kişi için masada rahat yemek yiyebileceği bir genişlik hesaplayın.
- Masanın çevresinde, sandalyeler geriye çekildiğinde rahat geçilebilecek bir boşluk bırakın.
- Masanın açılmış hâlinin de odaya sığdığından emin olun.
- Avizenin masanın ortasına hizalı olması bütünlük sağlar. Bkz. [Avize ve aydınlatma seçimi](/rehber/avize-ve-aydinlatma-secimi).

**İpucu:** Masanın ölçüsünü zemine bantla çizip etrafında sandalye çekiyormuş gibi hareket ederek alanı test edin.

## Malzeme seçimi

- **Masif ahşap:** Sıcak, dayanıklı ve uzun ömürlüdür; yıllar içinde zımparalanıp yenilenebilir.
- **Kaplamalı ahşap (MDF, sunta üzeri kaplama):** Daha ekonomiktir; suya ve darbeye karşı dikkat ister.
- **Cam:** Küçük odaları ferah gösterir; parmak izi ve çizik gösterebilir.
- **Mermer ve seramik yüzey:** Şık ve ısıya dayanıklıdır; ağırdır ve bazı türleri leke tutabilir.

## Sandalye uyumu

- Sandalye yüksekliğinin masa yüksekliğine uygun olmasına dikkat edin.
- Kolçaklı sandalyeler konforludur ama daha fazla yer kaplar.
- Kumaş kaplı sandalyelerde silinebilir veya leke tutmaz kumaş tercih edin.
- Masanın bir tarafında bank kullanmak, küçük alanlarda daha fazla kişiyi oturtur.

## Diğer mobilyalarla uyum

Yemek masası çoğu zaman salonla aynı alandadır; koltuk takımı ve halıyla renk ve stil uyumunu düşünün. Bkz. [Koltuk takımı seçimi](/rehber/koltuk-takimi-secimi) ve [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi).

Sofra için bkz. [Yemek takımı seçimi](/rehber/yemek-takimi-secimi).`,
    faq: [
      { q: "Küçük ev için hangi yemek masası uygundur?", a: "Yuvarlak masalar küçük ve kare odalarda yer kazandırır. Açılır masalar ise günlük kullanımda küçük, misafir geldiğinde büyük olabildiği için çok pratiktir." },
      { q: "Yemek masasının çevresinde ne kadar boşluk bırakılmalı?", a: "Sandalyeler geriye çekildiğinde rahat geçilebilecek kadar boşluk bırakılmalıdır. Masanın açılmış hâlinin de odaya sığdığını kontrol edin." },
      { q: "Masif ahşap masa mı, kaplamalı masa mı?", a: "Masif ahşap daha dayanıklı ve uzun ömürlüdür, yıllar içinde yenilenebilir. Kaplamalı masalar daha ekonomiktir ama suya ve darbeye karşı dikkat ister." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["yeni-ev-mobilya-secimi", "koltuk-takimi-secimi", "avize-ve-aydinlatma-secimi", "yemek-takimi-secimi"],
  },
  {
    slug: "gardirop-secimi",
    title: "Gardırop Seçimi: Kapaklı, Sürgülü ve Giyinme Odası",
    metaTitle: "Gardırop Seçimi: Kapaklı mı Sürgülü mü? İç Düzen Rehberi",
    description: "Yeni ev için gardırop nasıl seçilir? Kapaklı, sürgülü ve gömme dolap farkları, iki kişilik iç düzen, askı, raf ve çekmece planı, ölçü alma ve giyinme odası fikirleri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["gardırop seçimi", "sürgülü dolap mı kapaklı mı", "gardırop iç düzeni", "giyinme odası", "yatak odası dolabı"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Gardırop türleri, iki kişilik iç düzen planı, ölçü alma ve giyinme odası fikirleri.",
    body: `Gardırop, yatak odasının en büyük ve en çok kullanılan mobilyasıdır. İki kişinin kıyafetlerini, çeyiz tekstilini ve mevsimlik eşyalarını bir arada tutabilmesi için hem yeterli hacme hem de akıllı bir iç düzene sahip olması gerekir.

## Gardırop türleri

### Kapaklı gardırop

Klasik ve yaygın seçenektir. Kapaklar tamamen açıldığı için içi bir bakışta görülür.

- **Dikkat:** Kapakların açılması için önünde yeterli boşluk gerekir; dar yatak odalarında sorun olabilir.

### Sürgülü gardırop

Kapaklar yana kayarak açılır; önünde açılma alanı gerekmez.

- **Artıları:** Dar odalarda yer kazandırır, aynalı kapaklar odayı geniş gösterir.
- **Eksileri:** Aynı anda dolabın sadece bir bölümü açılabilir; ray bakımı gerekir.

### Gömme dolap

Duvara veya nişe özel ölçüyle yapılır; tavana kadar uzanarak alanı en verimli kullanır. Kiralık evlerde taşınamayacağını unutmayın.

### Giyinme odası

Yeterli alan varsa küçük bir odayı veya odanın bir bölümünü açık raflı bir giyinme alanına dönüştürmek hem pratik hem şıktır.

## İki kişilik iç düzen

Dolabı ikiye bölmek yerine kullanım türüne göre planlamak daha verimlidir:

- **Uzun askı bölümü:** Elbise, palto, takım elbise.
- **Kısa askı bölümü (çift sıra):** Gömlek, ceket, bluz; aynı yükseklikte iki sıra askı kapasiteyi ikiye katlar.
- **Raflar:** Katlanan kazak, tişört ve pantolonlar.
- **Çekmeceler:** İç çamaşırı, çorap ve aksesuarlar.
- **Üst bölüm:** Mevsim dışı kıyafetler, valizler ve yedek nevresimler.
- **Alt bölüm:** Ayakkabı kutuları veya ayakkabılık.

Her eşin hangi bölümleri kullanacağını önceden konuşmak ilk günlerdeki karmaşayı önler.

## Ölçü alma

1. Duvar genişliğini, tavan yüksekliğini ve pencere, priz, kalorifer konumlarını ölçün.
2. Kapaklı dolaplarda kapak açılma alanını, sürgülülerde ray derinliğini hesaba katın.
3. Dolabın eve girebileceğini kontrol edin: kapı, merdiven ve asansör ölçüleri. Birçok gardırop parça halinde gelir ve yerinde kurulur.

## Malzeme ve kalite

- Gövde malzemesinin kalınlığı ve rafların taşıma kapasitesini sorun.
- Menteşe ve ray mekanizmalarının kalitesi dolabın ömrünü belirler.
- Arka panelin nemli duvarlara karşı dayanıklı olmasına dikkat edin.

## Çeyiz saklama için

Çeyiz tekstilini dolabın üst bölümünde nefes alan kutularda saklayabilirsiniz. Bkz. [Çeyiz saklama](/rehber/ceyiz-saklama).

Yatak odasının diğer mobilyaları için bkz. [Yatak seçimi](/rehber/yatak-secimi) ve [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi).`,
    faq: [
      { q: "Sürgülü dolap mı kapaklı dolap mı?", a: "Dar yatak odalarında sürgülü dolap önünde açılma alanı gerektirmediği için yer kazandırır. Kapaklı dolap ise iç kısmın tamamını bir bakışta görmeyi sağlar." },
      { q: "İki kişilik gardırop iç düzeni nasıl olmalı?", a: "Uzun ve kısa askı bölümleri, raflar, çekmeceler, mevsim dışı eşyalar için üst bölüm ve ayakkabı için alt bölüm planlamak verimli bir düzen sağlar." },
      { q: "Gömme dolap kiralık eve yapılır mı?", a: "Yapılabilir, ancak taşındığınızda götüremeyeceğinizi unutmayın. Kiralık evlerde ev sahibiyle önceden konuşmak gerekir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["yatak-secimi", "yeni-ev-mobilya-secimi", "ceyiz-saklama", "kucuk-evde-depolama-fikirleri"],
  },
  {
    slug: "kucuk-evde-depolama-fikirleri",
    title: "Küçük Evde Depolama Fikirleri: Yeni Evliler İçin Düzen Rehberi",
    metaTitle: "Küçük Evde Depolama Fikirleri: Yeni Evliler İçin Düzen",
    description: "Küçük bir evde çeyiz ve eşyalar nasıl sığar? Sandıklı baza, duvar rafları, kapı arkası düzenleyiciler, çok amaçlı mobilyalar ve oda oda pratik depolama ve düzen fikirleri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["küçük evde depolama", "küçük ev düzenleme", "dar alan çözümleri", "çeyiz nereye sığar", "ev düzeni fikirleri"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Küçük evlerde çeyiz ve eşyaları sığdırmak için oda oda depolama ve düzen fikirleri.",
    body: `Birçok yeni evli çift hayatına küçük bir evde başlar. Çeyiz, düğün hediyeleri ve iki kişinin eşyaları bir araya geldiğinde alan hızla daralabilir. Doğru depolama çözümleriyle küçük bir ev hem düzenli hem ferah görünebilir.

## Temel ilkeler

1. **Önce azaltın:** Taşınmadan önce kullanmayacağınız eşyaları ayıklayın. İki kişiden gelen aynı eşyalardan (iki ütü, iki tost makinesi gibi) birini bağışlayın veya satın.
2. **Dikey düşünün:** Zemin alanı sınırlıysa duvarları kullanın.
3. **Çok amaçlı mobilya:** Her mobilya mümkünse iki işe yarasın.
4. **Her şeyin bir yeri olsun:** Eşyaların kalıcı bir yeri olduğunda dağınıklık azalır.

## Oda oda fikirler

### Yatak odası

- **Sandıklı baza:** Yorgan, yedek nevresim ve mevsim dışı kıyafetler için büyük bir depolama alanı sunar. Bkz. [Yatak seçimi](/rehber/yatak-secimi).
- **Tavana kadar gardırop:** Üst bölümler valiz ve mevsimlik eşyalar için. Bkz. [Gardırop seçimi](/rehber/gardirop-secimi).
- **Vakumlu saklama torbaları:** Kalın yorgan ve kışlıkların hacmini azaltır.

### Salon

- **Sandıklı puf ve sehpa:** Hem oturma hem saklama alanı.
- **Duvar rafları ve kitaplıklar:** Dekoratif objeler ve kitaplar için; zemini boş bırakır.
- **Televizyon ünitesi:** Kapaklı bölümleri olan modeller dağınıklığı gizler.
- **Açılır yemek masası:** Günlük kullanımda küçük kalır. Bkz. [Yemek masası seçimi](/rehber/yemek-masasi-secimi).

### Mutfak

- Dolap içi raf ve çekmece düzenleyicileri, kapasiteyi belirgin şekilde artırır.
- Duvara monte edilen askılık ve raylar; tencere kapakları ve sık kullanılan aletler için.
- Üst üste konabilen saklama kapları dolapları düzenli tutar.
- Az kullanılan küçük ev aletlerini üst dolaplara kaldırın. Bkz. [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi).

### Banyo

- Klozet üstü raf ünitesi ve kapı arkası askılar.
- Ayna dolapları kişisel bakım ürünlerini gizler.
- Lavabo altı düzenleyiciler temizlik malzemeleri için.

### Antre

- Duvara monte ayakkabılık ve askılık.
- Anahtar ve posta için küçük bir duvar rafı.

## Çeyizi akıllıca saklamak

Hemen kullanmayacağınız çeyiz parçalarını etiketli, nefes alan kutularda saklayın ve bir liste tutun; neyin nerede olduğunu bilmek hem zaman kazandırır hem de gereksiz alışverişi önler. Bkz. [Çeyiz saklama](/rehber/ceyiz-saklama).

## Düzeni korumak

- Haftada bir kısa bir toparlama rutini oluşturun.
- Yeni bir eşya aldığınızda eskisini çıkarmayı alışkanlık edinin.
- Görev paylaşımı için bkz. [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi).`,
    faq: [
      { q: "Küçük evde çeyiz nereye sığar?", a: "Sandıklı baza, tavana kadar uzanan gardırop, sandıklı puf ve vakumlu saklama torbaları çeyiz için büyük alan sağlar. Hemen kullanılmayacak parçaları etiketli kutularda saklamak işi kolaylaştırır." },
      { q: "Küçük salon nasıl ferah gösterilir?", a: "Zemin alanını boş bırakan duvar rafları, kapaklı televizyon üniteleri, çok amaçlı mobilyalar ve açılır yemek masası salonu ferah ve düzenli gösterir." },
      { q: "Yeni evliler eşyaları nasıl ayıklamalı?", a: "Taşınmadan önce iki kişiden gelen aynı eşyaların birini bağışlamak veya satmak ve kullanılmayacak eşyaları ayıklamak alan kazandırır." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["gardirop-secimi", "ceyiz-saklama", "yeni-eve-tasinma", "yeni-ev-mobilya-secimi"],
  },
  {
    slug: "evlilikte-ev-isleri-paylasimi",
    title: "Evlilikte Ev İşleri Paylaşımı: Adil ve Huzurlu Bir Düzen",
    metaTitle: "Evlilikte Ev İşleri Paylaşımı: Adil ve Huzurlu Düzen",
    description: "Yeni evliler ev işlerini nasıl paylaşmalı? Görünmeyen işler, iş listesi çıkarma, yeteneğe ve programa göre dağılım, haftalık rutin ve tartışmaları önleyen konuşma yöntemleri.",
    audience: "cift",
    keywords: ["ev işleri paylaşımı", "evlilikte iş bölümü", "yeni evliler ev işleri", "ev işi listesi", "eşler arası iş paylaşımı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evlilikte ev işlerini adil paylaşmak için iş listesi, rutin ve konuşma yöntemleri.",
    body: `Evliliğin ilk aylarında en sık yaşanan küçük gerginliklerden biri ev işleridir. Bulaşığı kimin yıkayacağı ya da faturaları kimin takip edeceği gibi basit görünen konular, konuşulmadığında birikebilir. İyi haber şu ki, açık bir konuşma ve basit bir düzen bu gerginliklerin çoğunu baştan önler.

## Önce tüm işleri görün

Çoğu tartışma, işlerin bir kısmının "görünmez" olmasından kaynaklanır. Birlikte oturup evin tüm işlerini yazın:

### Günlük işler

Yemek hazırlama, bulaşık, mutfak toparlama, çöp, yatak toplama.

### Haftalık işler

Çamaşır, ütü, toz alma, süpürme, banyo temizliği, market alışverişi.

### Aylık ve dönemsel işler

Fatura ödemeleri, kira veya aidat, cam silme, dolap düzenleme, mevsimlik kıyafet değişimi.

### Görünmeyen işler

Neyin bittiğini takip etmek, alışveriş listesi yapmak, aile ziyaretlerini ve doğum günlerini hatırlamak, tamirci çağırmak, randevu almak. Bu işler zaman ve zihinsel enerji ister; mutlaka listeye ekleyin.

## Paylaşım yöntemleri

1. **Tercihe göre:** Her biriniz sevdiğiniz veya daha az sıkıldığınız işleri seçin.
2. **Programa göre:** Mesai saatleri farklıysa, evde daha çok vakti olan o dönem daha fazla iş üstlenebilir; ancak bu dengenin dönem dönem gözden geçirilmesi gerekir.
3. **Sıralı:** Kimsenin sevmediği işleri haftalık olarak dönüşümlü yapın.
4. **Birlikte:** Haftalık büyük temizliği birlikte, müzik eşliğinde yapmak işi hızlandırır.

## Haftalık rutin önerisi

- Her akşam on beş dakikalık kısa bir toparlama.
- Haftada bir gün çamaşır ve ütü.
- Haftada bir gün büyük temizlik ve market alışverişi.
- Ayda bir faturalar ve bütçe kontrolü. Bkz. [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce).

Bu rutini bir buzdolabı listesi veya ortak bir telefon notunda tutmak, kimin neyi yaptığını görünür kılar.

## Tartışmaları önleyen konuşma ipuçları

- **Suçlamak yerine ihtiyacı söyleyin:** "Hiç yardım etmiyorsun" yerine "Bu hafta çok yoruldum, akşam yemeğini sen hazırlayabilir misin?"
- **Standartları konuşun:** "Temiz" kelimesi iki kişi için farklı anlamlar taşıyabilir; ortak bir beklenti belirleyin.
- **Teşekkür edin:** Yapılan işi fark etmek ve teşekkür etmek motivasyonu artırır.
- **Düzenli gözden geçirin:** Ayda bir kez paylaşımın adil olup olmadığını birlikte değerlendirin.

## Aile beklentileri

Bazen ailelerin geleneksel beklentileri eşler arasındaki paylaşımı etkileyebilir. Kendi düzeninizi birlikte kurmak ve aile büyüklerine nazikçe anlatmak önemlidir. Bkz. [Kayınvalide ile ilişki](/rehber/kayinvalide-ile-iliski).

İlk yılın diğer konuları için bkz. [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili).`,
    faq: [
      { q: "Yeni evliler ev işlerini nasıl paylaşmalı?", a: "Önce görünmeyen işler dahil tüm işleri birlikte listeleyin. Sonra tercihe, programa ve sıraya göre dağıtın ve paylaşımı düzenli olarak birlikte gözden geçirin." },
      { q: "Görünmeyen işler nelerdir?", a: "Neyin bittiğini takip etmek, alışveriş listesi yapmak, faturaları ve randevuları hatırlamak, aile ziyaretlerini planlamak gibi zaman ve zihinsel enerji isteyen işlerdir." },
      { q: "Ev işleri yüzünden çıkan tartışmalar nasıl önlenir?", a: "Suçlamak yerine ihtiyacı ifade etmek, temizlik standartlarını konuşmak, yapılan işe teşekkür etmek ve paylaşımı düzenli gözden geçirmek tartışmaları azaltır." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["evliligin-ilk-yili", "evlilikte-ortak-butce", "kayinvalide-ile-iliski", "kucuk-evde-depolama-fikirleri"],
  },
  {
    slug: "yeni-ev-dekorasyon-fikirleri",
    title: "Yeni Ev Dekorasyon Fikirleri: Bütçeyi Zorlamadan Sıcak Bir Yuva",
    metaTitle: "Yeni Ev Dekorasyon Fikirleri: Uygun Bütçeyle Sıcak Bir Yuva",
    description: "Yeni evliler evlerini nasıl dekore eder? Renk paleti, tekstil, bitki, duvar dekoru, aydınlatma ve kişisel anılarla sıcak bir yuva kurmanın adım adım ve bütçe dostu yolları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yeni ev dekorasyon", "ev dekorasyon fikirleri", "yeni evliler ev dekorasyonu", "uygun ev dekorasyonu", "salon dekorasyonu"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Renk paleti, tekstil, bitki, duvar dekoru ve anılarla yeni evi sıcak bir yuvaya dönüştürme fikirleri.",
    body: `Yeni bir ev, iki kişinin zevklerini ve hayallerini bir araya getirdiği ilk ortak alandır. Dekorasyon büyük bütçeler gerektirmez; doğru bir renk paleti, birkaç iyi seçilmiş tekstil ve kişisel dokunuşlarla bir ev kısa sürede yuvaya dönüşür.

## Önce ortak bir stil belirleyin

- Beğendiğiniz evlerin fotoğraflarını ayrı ayrı toplayın, sonra birlikte bakın; ortak noktaları bulun.
- Sade ve modern, sıcak ve doğal, klasik veya bohem gibi bir yön belirlemek alışverişte kararsızlığı azaltır.
- İkinizin farklı zevkleri varsa, nötr bir temel üzerine her birinizin sevdiği küçük detayları eklemek iyi bir uzlaşmadır.

## Renk paleti

- Duvarlar ve büyük mobilyalar için nötr bir temel (beyaz, krem, açık gri, bej) seçin.
- Bir-iki vurgu rengi belirleyin ve kırlent, perde, halı ve objelerde tekrarlayın.
- Düğün renk paletinizi evde de sürdürmek güzel bir hatıra olabilir. Bkz. [Düğün renk paleti](/rehber/dugun-renk-paleti).

## Tekstil ile sıcaklık

Tekstil, bir odanın havasını en hızlı ve en ekonomik değiştiren unsurdur:

- Kırlentler ve battaniyeler koltuğa renk ve doku katar.
- Halı, odayı tanımlar ve sıcaklık verir. Bkz. [Yeni ev halı seçimi](/rehber/yeni-ev-hali-secimi).
- Perdeler ışığı ve atmosferi belirler. Bkz. [Yeni ev perde seçimi](/rehber/yeni-ev-perde-secimi).

## Bitkiler

- Saksı bitkileri evi canlı ve ferah gösterir.
- Bakımı kolay türlerle başlayın; ışık alan ve almayan köşelere uygun bitkileri seçin.
- Farklı yüksekliklerde saksılar gruplanarak doğal bir köşe oluşturulabilir.

## Duvar dekoru

- **Düğün fotoğrafları:** En sevdiğiniz kareleri çerçeveleyip bir duvar galerisi oluşturun. Bkz. [Düğün albümü seçimi](/rehber/dugun-albumu-secimi).
- **Aynalar:** Küçük odaları geniş ve aydınlık gösterir.
- **Raflar:** Kitap, bitki ve küçük objelerle hem dekor hem depolama sağlar.
- **Aile yadigârları:** Çerçevelenmiş bir el işi veya eski bir fotoğraf eve hikâye katar. Bkz. [El işi çeyiz](/rehber/el-isi-ceyiz).

## Aydınlatma

Tek bir tavan ışığı yerine lambader, abajur ve dekoratif ışıklar kullanmak akşamları evi çok daha sıcak gösterir. Bkz. [Avize ve aydınlatma seçimi](/rehber/avize-ve-aydinlatma-secimi).

## Bütçe dostu ipuçları

1. **Zamana yayın:** Her şeyi ilk ay almak zorunda değilsiniz; ev zamanla şekillenir.
2. **Önce temel ihtiyaçlar:** Yatak, oturma grubu ve mutfak; dekoratif objeler sonra gelir.
3. **Yenileyin:** Eski bir mobilyayı boyamak veya kumaşını değiştirmek yeni almaktan daha ekonomik olabilir.
4. **Düğün hediyelerini değerlendirin:** Hediye listesi oluşturduysanız dekorasyon ihtiyaçlarını oraya ekleyin. Bkz. [Düğün hediye listesi](/rehber/dugun-hediye-listesi).

## Kişisel dokunuşlar

- Balayından getirdiğiniz bir obje,
- Tanıştığınız şehrin haritası,
- Düğün buketinizden kurutulmuş çiçekler. Bkz. [Gelin buketi saklama](/rehber/gelin-buketi-saklama).

Bu küçük detaylar, evinizi gerçekten size ait kılar.`,
    faq: [
      { q: "Yeni evliler eve dekorasyona nereden başlamalı?", a: "Önce ortak bir stil ve nötr bir renk paleti belirleyin. Yatak, oturma grubu ve mutfak gibi temel ihtiyaçları tamamladıktan sonra tekstil, bitki ve duvar dekoruyla devam edin." },
      { q: "Uygun bütçeyle ev nasıl dekore edilir?", a: "Alışverişi zamana yaymak, tekstil ile renk ve sıcaklık katmak, eski mobilyaları yenilemek ve düğün hediye listesine dekorasyon ihtiyaçlarını eklemek bütçeyi korur." },
      { q: "Eşlerin zevkleri farklıysa ne yapılmalı?", a: "Nötr bir temel üzerine her birinizin sevdiği küçük detayları eklemek iyi bir uzlaşmadır. Beğendiğiniz örnekleri birlikte inceleyip ortak noktaları bulmak da işe yarar." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Çiçekçi", href: "/kategori/cicekci" },
    ],
    related: ["yeni-ev-mobilya-secimi", "yeni-ev-hali-secimi", "yeni-ev-perde-secimi", "avize-ve-aydinlatma-secimi"],
  },
];
