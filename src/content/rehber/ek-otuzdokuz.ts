import type { Guide } from "./types";

/** 39. dalga: yemek takımı seçimi, yastık ve yorgan seçimi, el işi çeyiz, kına mekânı seçimi, balayı bütçesi planlama, yeni evde ilk misafir ağırlama. */
const D = "2026-12-17";

export const EK_OTUZDOKUZ: Guide[] = [
  {
    slug: "yemek-takimi-secimi",
    title: "Yemek Takımı Seçimi: Kaç Kişilik, Hangi Malzeme?",
    metaTitle: "Yemek Takımı Seçimi: Kaç Kişilik, Porselen mi Seramik mi?",
    description: "Çeyiz için yemek takımı nasıl seçilir? Kaç kişilik olmalı, porselen, kemik porselen, seramik ve stoneware farkları, parça listesi, renk ve desen seçimi, bakım ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yemek takımı seçimi", "yemek takımı kaç kişilik olmalı", "çeyiz yemek takımı", "porselen yemek takımı", "kemik porselen"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Yemek takımının kişi sayısı, malzemesi, parça listesi ve uzun ömürlü kullanım için seçim ipuçları.",
    body: `Yemek takımı, çeyizin en uzun ömürlü ve en sık kullanılan parçalarından biridir. Hem günlük sofrada hem de misafir ağırlarken kullanılacağı için seçimi dikkat ister. Doğru takım; kişi sayınıza, kullanım alışkanlığınıza ve mutfağınızın saklama alanına uygun olandır.

## Kaç kişilik olmalı?

- **Altı kişilik:** Küçük aileler ve az misafir ağırlayanlar için yeterlidir; saklaması kolaydır.
- **On iki kişilik:** Türkiye'de çeyiz için en yaygın tercih edilen boyuttur. Kalabalık aile yemeklerinde ve bayramlarda rahat ettirir.
- **On sekiz kişilik ve üzeri:** Çok kalabalık misafir ağırlayan aileler için; ancak saklama alanını önceden düşünün.

**İpucu:** Bir günlük kullanım takımı ve bir misafir takımı ayırmak, misafir takımının yıllarca yeni gibi kalmasını sağlar.

## Malzeme farkları

### Porselen

Dayanıklı, ince ve şık görünümlüdür. Bulaşık makinesine genellikle uygundur. Hem günlük hem misafir kullanımına uyar.

### Kemik porselen

Porselenin daha ince, hafif ve ışık geçiren türüdür. Zarif görünümü nedeniyle misafir takımı olarak sık tercih edilir. Sıcak suya ve darbeye karşı dikkat ister.

### Seramik ve stoneware

Daha kalın ve rustik görünümlüdür. Günlük kullanım için samimi ve sıcak bir sofra kurar; ancak porselene göre daha ağır ve kırılmaya daha yatkın olabilir.

### Opal cam

Hafif ve dayanıklıdır; günlük kullanım ve çocuklu evler için pratiktir.

## Tipik parça listesi

Takımlar markaya ve modele göre farklılık gösterir, ancak genellikle şunları içerir:

- Servis tabağı ve düz yemek tabağı
- Çukur tabak (çorba tabağı)
- Pasta veya tatlı tabağı
- Çorba kâsesi veya kase
- Servis tabağı, salata kâsesi ve sosluk gibi servis parçaları

Takımın içinde ne olduğunu mutlaka liste halinde isteyin; "parça sayısı" yüksek görünen takımlar bazen çok sayıda küçük parçadan oluşabilir.

## Renk ve desen

- **Beyaz ve krem:** Her sofraya uyar, yemekleri öne çıkarır, kırılan parçanın yenisini bulmak daha kolaydır.
- **Altın veya platin yaldızlı:** Misafir takımı için şıktır; ancak çoğu zaman bulaşık makinesine ve mikrodalgaya uygun değildir.
- **Desenli:** Sofraya karakter katar; masa örtüsü ve peçetelerle uyumunu düşünün.

## Satın alırken sorulacaklar

1. Bulaşık makinesi ve mikrodalgaya uygun mu?
2. Kırılan parçalar tek tek temin edilebiliyor mu?
3. Model ne kadar süre üretimde kalacak?
4. Kutusuyla saklamak için uygun mu?

Diğer mutfak çeyizi için bkz. [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi) ve [Çeyiz listesi](/rehber/ceyiz-listesi).`,
    faq: [
      { q: "Çeyiz için yemek takımı kaç kişilik olmalı?", a: "Türkiye'de en yaygın tercih on iki kişiliktir. Küçük aileler için altı kişilik yeterli olabilir; çok misafir ağırlayanlar daha büyük takımları tercih eder." },
      { q: "Porselen mi kemik porselen mi daha iyi?", a: "Porselen dayanıklı ve çok yönlüdür. Kemik porselen daha ince, hafif ve zariftir; genellikle misafir takımı olarak tercih edilir ve daha özenli kullanım ister." },
      { q: "Yaldızlı yemek takımı bulaşık makinesinde yıkanır mı?", a: "Altın veya platin yaldızlı takımlar çoğu zaman bulaşık makinesine ve mikrodalgaya uygun değildir. Üreticinin bakım talimatını mutlaka kontrol edin." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["mutfak-ceyiz-listesi", "ceyiz-listesi", "yeni-ev-ilk-alisveris-listesi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "yastik-ve-yorgan-secimi",
    title: "Yastık ve Yorgan Seçimi: Çeyiz İçin Doğru Uyku Seti",
    metaTitle: "Yastık ve Yorgan Seçimi: Çeyiz İçin Doğru Uyku Seti",
    description: "Çeyiz için yastık ve yorgan nasıl seçilir? Kaz tüyü, elyaf, yün, pamuk ve bambu dolguların farkları, uyku pozisyonuna göre yastık, mevsime göre yorgan ve bakım ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yastık seçimi", "yorgan seçimi", "çeyiz yorgan", "kaz tüyü yorgan", "uyku pozisyonuna göre yastık"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Yastık ve yorgan dolgu türleri, uyku pozisyonuna ve mevsime göre seçim, bakım ipuçları.",
    body: `Yastık ve yorgan, çeyizde görünmeyen ama her gece hissedilen parçalardır. İyi bir uyku seti hem konforu hem de sağlığı doğrudan etkiler. Seçim yaparken yalnızca görünüşe değil, dolgu türüne, uyku alışkanlıklarınıza ve alerji durumunuza bakmak gerekir.

## Dolgu türleri

### Kaz ve ördek tüyü

Hafif, havadar ve çok sıcak tutar. Uzun ömürlüdür. Tüy ve kuş tüyü oranı ürüne göre değişir; kuş tüyü oranı arttıkça yumuşaklık artar. Alerjisi olanlar için uygun olmayabilir.

### Elyaf (silikonlu, mikrofiber)

Uygun fiyatlı, kolay yıkanan ve alerjiye karşı genellikle daha uygun bir seçenektir. Zamanla topaklanabilir; kaliteli elyaf bu sorunu azaltır.

### Yün

Nefes alır, nemi dengeler ve doğal olarak sıcak tutar. Kış aylarında konforludur; bakımı daha özenli yapılmalıdır.

### Pamuk

Doğal ve nefes alan bir dolgudur; yaz aylarında serin tutar. Zamanla sıkışabilir.

### Bambu ve modal karışımlar

Serin tutan, nem çeken yapısıyla sıcak uyuyanlar ve yaz ayları için uygundur.

### Visko (hafızalı köpük) yastık

Baş ve boyun şekline uyum sağlar; boyun ağrısı yaşayanlar tarafından sık tercih edilir.

## Uyku pozisyonuna göre yastık

- **Yan yatanlar:** Omuz ile baş arasındaki boşluğu dolduracak, daha yüksek ve sıkı yastıklar.
- **Sırt üstü yatanlar:** Orta yükseklikte, boynu destekleyen yastıklar.
- **Yüz üstü yatanlar:** İnce ve yumuşak yastıklar; boyun açısını zorlamaz.

Eşlerin uyku pozisyonu farklıysa her biri için ayrı yastık seçmek en doğrusudur.

## Mevsime göre yorgan

- **Yazlık (ince) yorgan:** Pamuk, bambu veya ince elyaf.
- **Kışlık yorgan:** Kaz tüyü, yün veya kalın elyaf.
- **Dört mevsim yorgan:** Birbirine bağlanabilen iki ayrı yorgandan oluşur; yazın ince, baharda orta, kışın ikisi birlikte kullanılır. Çeyiz için pratik bir seçimdir.

## Ölçü seçimi

- Yorgan, yatağınızın genişliğinden her iki yanda sarkacak kadar geniş olmalıdır.
- Nevresim takımlarınızı yorgan ölçüsüne göre alın. Bkz. [Nevresim ve ev tekstili seçimi](/rehber/nevresim-ve-ev-tekstili-secimi).

## Bakım ve saklama

1. Yastık ve yorganları düzenli olarak havalandırın; doğrudan ve uzun süre güneşe maruz bırakmayın.
2. Yıkama talimatına uyun; tüy ürünler genellikle özel yıkama gerektirir.
3. Alez ve yastık koruyucu kullanmak ürünlerin ömrünü uzatır.
4. Kullanılmayan yorganları nefes alan kumaş torbalarda saklayın. Bkz. [Çeyiz saklama](/rehber/ceyiz-saklama).

Yatak odasının diğer çeyiz parçaları için bkz. [Yatak odası çeyiz listesi](/rehber/yatak-odasi-ceyiz-listesi).`,
    faq: [
      { q: "Çeyiz için hangi yorgan alınmalı?", a: "Dört mevsim yorgan pratik bir seçimdir; birbirine bağlanabilen iki parçası sayesinde yaz ve kış kullanılabilir. Alerji durumu varsa elyaf dolgulu ürünler tercih edilebilir." },
      { q: "Yan yatanlar için nasıl yastık seçilmeli?", a: "Yan yatanlar için omuz ile baş arasındaki boşluğu dolduran, daha yüksek ve sıkı yastıklar boyun hizasını korur." },
      { q: "Kaz tüyü yorgan alerji yapar mı?", a: "Tüy alerjisi olanlarda yapabilir. Bu durumda elyaf, bambu veya pamuk dolgulu ürünler daha uygun olabilir." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["nevresim-ve-ev-tekstili-secimi", "yatak-odasi-ceyiz-listesi", "ceyiz-saklama", "ceyiz-listesi"],
  },
  {
    slug: "el-isi-ceyiz",
    title: "El İşi Çeyiz: Dantel, Oya ve Nakışla Kuşaktan Kuşağa",
    metaTitle: "El İşi Çeyiz: Dantel, Oya, Nakış ve Modern Kullanım",
    description: "El işi çeyiz nedir, neler hazırlanır? Dantel, iğne oyası, tığ işi, nakış ve kanaviçe; geleneksel parçalar, modern evlere uyarlama, saklama yöntemleri ve aile yadigârlarını yaşatma.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["el işi çeyiz", "çeyiz dantel", "iğne oyası", "tığ işi çeyiz", "nakışlı çeyiz", "kanaviçe"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Dantel, oya ve nakış gibi el işi çeyiz parçaları, modern evlere uyarlanması ve saklama yöntemleri.",
    body: `El işi çeyiz, Anadolu'da kuşaktan kuşağa aktarılan bir emek ve sevgi geleneğidir. Annelerin, anneannelerin ve genç kızların yıllarca işledikleri danteller, oyalar ve nakışlar, yeni kurulan evin en kişisel parçaları olur. Günümüzde hazır ürünler yaygınlaşsa da el işi parçalar hem duygusal değeri hem de benzersizliğiyle çeyizde özel bir yere sahiptir.

## Geleneksel el işi teknikleri

### Dantel ve tığ işi

İnce ipliklerle tığ kullanılarak örülen parçalardır. Sehpa örtüleri, masa örtüleri, yastık kenarları ve perde süslemelerinde kullanılır.

### İğne oyası

İğne ve iplikle düğüm düğüm işlenen, çiçek ve yaprak motifli ince bir sanattır. Yazma ve tülbent kenarlarında, havlu ve nevresim süslemelerinde görülür. Her yörenin kendine özgü motifleri ve anlamları vardır.

### Nakış ve kanaviçe

Kumaş üzerine renkli ipliklerle işlenen desenlerdir. Kanaviçe, sayılarak işlenen çapraz iğne tekniğiyle yapılır. Yastık kılıfları, masa örtüleri ve duvar süslemelerinde kullanılır.

### Mekik ve firkete oyası

Daha az bilinen ama çok zarif tekniklerdir; özellikle kenar süslemelerinde tercih edilir.

## En çok hazırlanan el işi parçalar

- Sehpa ve masa örtüleri
- Yatak örtüsü ve yastık kenarları
- Havlu ve bornoz kenar oyaları
- Seccade ve namaz örtüsü
- Bohça örtüleri. Bkz. [Gelin bohçası](/rehber/gelin-bohcasi).
- Tülbent ve yazma kenarları

## Modern evlere uyarlama

El işi parçalar her zaman "klasik" görünmek zorunda değildir:

- **Az ama öz:** Her yüzeye dantel koymak yerine bir iki özel parçayı öne çıkarın.
- **Çerçeveleme:** Anneannenizin işlediği bir oya ya da nakışı çerçeveleyip duvara asmak modern bir dekorasyon öğesine dönüşür.
- **Doğal renkler:** Krem, bej ve beyaz tonlardaki danteller sade ve modern evlere kolayca uyar.
- **Yeni kullanım alanları:** Dantel kenarlı keten peçeteler, oyalı nikâh şekeri keseleri veya kına keseleri. Bkz. [Kına tepsisi ve kına keseleri](/rehber/kina-tepsisi-ve-kina-keseleri).

## Aile yadigârlarını yaşatmak

- Annenizden veya anneannenizden kalan parçaları çeyizinize dahil edin; her birinin hikâyesini not alın.
- Bozulmuş veya sararmış parçalar, uzman ellerde onarılabilir.
- Çeyiz sergilenecekse bu parçaları öne çıkarmak güzel bir saygı ifadesidir. Bkz. [Çeyiz serme geleneği](/rehber/ceyiz-serme-gelenegi).

## Saklama ve bakım

1. El işi parçaları nefes alan pamuklu torbalarda veya asitsiz kâğıtla saklayın; naylon poşetler nem hapseder.
2. Doğrudan güneş ışığından uzak tutun; renkler solabilir, beyazlar sararabilir.
3. Hassas parçaları elde, ılık suyla ve yumuşak bir deterjanla yıkayın; sıkmadan düz bir yüzeyde kurutun.
4. Katlama yerlerini zaman zaman değiştirin; sürekli aynı yerden katlanan danteller yıpranır.

Daha fazla bilgi için bkz. [Çeyiz saklama](/rehber/ceyiz-saklama) ve [Çeyiz sandığı](/rehber/ceyiz-sandigi).`,
    faq: [
      { q: "El işi çeyizde en çok hangi parçalar hazırlanır?", a: "Sehpa ve masa örtüleri, yastık kenarları, havlu oyaları, seccade, bohça örtüleri ve tülbent kenarları en çok hazırlanan parçalardır." },
      { q: "Dantel çeyiz modern evlere uyar mı?", a: "Uyar. Az sayıda özel parçayı öne çıkarmak, nakış ve oyaları çerçeveleyip duvara asmak ve doğal renkler seçmek el işi parçaları modern evlere uyarlamanın yollarıdır." },
      { q: "El işi çeyiz nasıl saklanır?", a: "Nefes alan pamuklu torbalarda veya asitsiz kâğıtla, güneş ışığından uzakta saklanmalı ve katlama yerleri zaman zaman değiştirilmelidir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["ceyiz-listesi", "ceyiz-saklama", "ceyiz-sandigi", "ceyiz-serme-gelenegi", "gelin-bohcasi"],
  },
  {
    slug: "kina-mekani-secimi",
    title: "Kına Mekânı Seçimi: Ev, Bahçe, Salon ya da Restoran?",
    metaTitle: "Kına Mekânı Seçimi: Ev, Bahçe, Salon ya da Restoran?",
    description: "Kına gecesi nerede yapılmalı? Evde, bahçede, kına salonunda, restoranda veya otelde kına seçeneklerinin artıları ve eksileri; mekâna sorulacak sorular ve seçim kriterleri.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına mekanı", "kına gecesi nerede yapılır", "kına salonu", "bahçede kına", "restoranda kına gecesi"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Ev, bahçe, kına salonu, restoran ve otel seçeneklerinin karşılaştırması ve mekâna sorulacak sorular.",
    body: `Kına gecesinin atmosferini belirleyen en önemli karar mekândır. Geleneksel olarak gelinin baba evinde yapılan kına, günümüzde bahçelerde, kına salonlarında, restoranlarda ve otellerde de düzenleniyor. Doğru mekân; misafir sayısına, kına geleneklerinize ve bütçenize göre değişir.

## Seçenekler

### Evde kına

En samimi ve geleneksel seçenektir. Yakın aile ve arkadaşlarla sıcak bir gece geçirmek isteyenler için idealdir.

- **Artıları:** Samimi atmosfer, esnek saatler, geleneğe yakınlık.
- **Eksileri:** Sınırlı alan, ev sahibi ailenin yoğun hazırlık ve temizlik yükü, komşu ve ses konuları.

Ayrıntılar için bkz. [Evde kına gecesi](/rehber/evde-kina-gecesi).

### Bahçede veya açık havada kına

Yaz aylarında çok sevilen, geniş ve ferah bir seçenektir.

- **Artıları:** Kalabalık misafir, halay ve davul zurna için alan; fotoğraf için güzel ortam.
- **Eksileri:** Hava durumuna bağımlılık, ses ve saat kısıtlamaları, ışık ve oturma düzeni için kurulum gereksinimi.

Yağmur ihtimaline karşı bkz. [Düğünde yağmur B planı](/rehber/dugunde-yagmur-b-plani).

### Kına salonu

Kına gecesine özel hizmet veren salonlar; dekor, ses, ikram ve bazen kına kıyafetleri ile paket sunar.

- **Artıları:** Hazır altyapı, organizasyon yükü az, kalabalık misafir kapasitesi.
- **Eksileri:** Saat sınırı, belirli paket seçenekleri, kişisel dokunuş alanının daralması.

### Restoran ve kafe

Daha küçük ve modern kına geceleri için uygundur; yemek ve servis hazırdır.

- **Artıları:** Yemek ve servis dahil, merkezi konum.
- **Eksileri:** Diğer müşterilerle aynı alanda olma ihtimali, müzik ve dans için kısıtlı alan.

### Otel

Şehir dışından gelen misafirler varsa ve kına ile düğün aynı otelde yapılacaksa pratik bir seçenektir. Bkz. [Otel düğünü rehberi](/rehber/otel-dugunu-rehberi).

## Seçim kriterleri

1. **Misafir sayısı:** Kesin sayıya yakın bir tahminle başlayın.
2. **Kına gelenekleri:** Gelin çıkışı, kına yakma, halay ve oyunlar için yeterli alan var mı? Bkz. [Kına gecesi oyunları](/rehber/kina-gecesi-oyunlari).
3. **Ulaşım:** Misafirlerin, özellikle yaşlıların, kolayca ulaşabileceği bir yer mi?
4. **Ses ve saat:** Müzik ve davul zurna hangi saate kadar serbest?
5. **Tarih:** Kına düğünden bir gün önce yapılacaksa mekânın düğün mekânına yakınlığı önemlidir. Bkz. [Kına gecesi ne zaman yapılır](/rehber/kina-gecesi-ne-zaman-yapilir).

## Mekâna sorulacak sorular

- Kapasite ve oturma düzeni nasıl?
- Fiyata neler dahil: dekor, ses sistemi, ikram, servis personeli?
- Dışarıdan organizasyon ekibi, pasta veya ikram getirilebilir mi?
- Kına yakma bölümü için özel bir alan veya sahne var mı?
- Ödeme planı, iptal ve tarih değişikliği koşulları neler? Bkz. [Düğün sözleşmesi nelere dikkat](/rehber/dugun-sozlesmesi-nelere-dikkat).

Kınanın genel planı için bkz. [Kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir).`,
    faq: [
      { q: "Kına gecesi evde mi salonda mı yapılmalı?", a: "Samimi ve küçük bir kına için ev, kalabalık misafir ve hazır altyapı için kına salonu daha uygundur. Misafir sayısı ve ev sahibinin hazırlık yükü belirleyicidir." },
      { q: "Kına salonuna hangi sorular sorulmalı?", a: "Kapasite, fiyata dahil hizmetler, dışarıdan ekip ve ikram getirme izni, saat sınırı ve iptal koşulları mutlaka sorulmalıdır." },
      { q: "Bahçede kına yaparken nelere dikkat edilmeli?", a: "Hava durumu için kapalı bir alternatif, ses ve saat kısıtlamaları, aydınlatma ve oturma düzeni önceden planlanmalıdır." },
    ],
    services: [
      { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" },
      { label: "Düğün mekânları", href: "/kategori/dugun-mekanlari" },
      { label: "Kır düğünü", href: "/kategori/kir-dugunu" },
    ],
    related: ["kina-gecesi-nasil-yapilir", "evde-kina-gecesi", "kina-gecesi-ne-zaman-yapilir", "nisan-mekani-secimi"],
  },
  {
    slug: "balayi-butcesi-planlama",
    title: "Balayı Bütçesi Nasıl Planlanır? Kalem Kalem Rehber",
    metaTitle: "Balayı Bütçesi Nasıl Planlanır? Kalem Kalem Rehber",
    description: "Balayı bütçesi nasıl hazırlanır? Ulaşım, konaklama, yemek, aktivite ve alışveriş kalemleri; düğün bütçesiyle dengeleme, tasarruf yolları ve beklenmedik masraflar için pay.",
    audience: "cift",
    topic: "balayi",
    keywords: ["balayı bütçesi", "balayı masrafları", "balayı için ne kadar para", "uygun balayı", "balayı bütçe planı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Balayı masraflarını kalem kalem planlamak, düğün bütçesiyle dengelemek ve tasarruf etmek için rehber.",
    body: `Balayı, düğün telaşından sonra birlikte geçireceğiniz ilk tatildir. Düğün masraflarının ardından gelen bu tatili rahat geçirmek için bütçeyi önceden ve gerçekçi şekilde planlamak gerekir. İyi bir plan, tatil boyunca para hesabı yapmak yerine anın tadını çıkarmanızı sağlar.

## Önce toplam çerçeve

- Balayı bütçesini düğün bütçesinin bir parçası olarak düşünün; düğün harcamaları arttıkça balayının sıkışmaması için baştan bir pay ayırın. Bkz. [Düğün bütçesi nasıl hazırlanır](/rehber/dugun-butcesi-nasil-hazirlanir).
- Ortak bir hesap veya bütçe tablosu kullanmak, iki tarafın da harcamaları görmesini sağlar. Bkz. [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce).
- Düğün takılarını veya hediyelerini balayına harcayıp harcamayacağınıza önceden karar verin.

## Kalem kalem balayı masrafları

### Ulaşım

- Uçak, otobüs veya araç masrafları
- Havalimanı transferleri
- Gidilen yerde yerel ulaşım ve araç kiralama

### Konaklama

- Otel, butik otel veya villa
- Her şey dahil, yarım pansiyon ya da sadece oda seçenekleri
- Balayı çiftlerine özel oda veya ekstralar

Bkz. [Balayı oteli seçimi](/rehber/balayi-oteli-secimi).

### Yemek ve içecek

Konaklama türüne göre değişir. Her şey dahil olmayan tatillerde günlük yemek bütçesi belirlemek iyi bir yöntemdir.

### Aktiviteler

Tekne turu, dalış, müze girişleri, spa, rehberli turlar gibi deneyimler.

### Belgeler ve hazırlık

- Yurt dışı için pasaport, vize ve seyahat sağlık sigortası
- Valiz, kıyafet ve kişisel bakım ürünleri. Bkz. [Balayı valizi listesi](/rehber/balayi-valizi-listesi).

### Alışveriş ve hediyeler

Ailelere ve yakınlara getirilecek hediyeler için küçük ama ayrı bir pay.

### Beklenmedik masraflar

Bütçenin sonuna mutlaka bir yedek pay ekleyin: kayıp eşya, sağlık, gecikme veya fiyat farkları için.

## Tasarruf yolları

1. **Erken rezervasyon:** Uçak ve konaklamayı erken ayırmak çoğu zaman avantajlıdır.
2. **Sezon dışı tarih:** Yoğun sezonun hemen öncesi veya sonrası daha uygun koşullar sunabilir.
3. **Yurt içi rotalar:** Türkiye'de balayı için çok güzel alternatifler var. Bkz. [Yurt içi balayı rotaları](/rehber/yurt-ici-balayi-rotalari).
4. **Konaklama türü:** Her şey dahil, dışarıda yemek yemeyecekseniz toplamda daha öngörülebilir olabilir.
5. **Balayı hediye fonu:** Misafirlere hediye listesi yerine balayına katkı seçeneği sunabilirsiniz. Bkz. [Düğün hediye listesi](/rehber/dugun-hediye-listesi).

## Bütçe tablosu nasıl tutulur?

- Her kalemi "planlanan" ve "gerçekleşen" olarak iki sütunda takip edin.
- Rezervasyon onaylarını ve ödeme tarihlerini aynı tabloya not edin.
- Tatil sırasında harcamaları günlük olarak işaretlemek, son günlerde sürpriz yaşamanızı önler.

Düğün bütçenizi planlamak için ücretsiz [düğün bütçesi planlayıcısını](/araclar) da kullanabilirsiniz. Genel planlama için bkz. [Balayı planlama rehberi](/rehber/balayi-planlama-rehberi).`,
    faq: [
      { q: "Balayı bütçesi nasıl belirlenir?", a: "Balayı bütçesini düğün bütçesinin bir parçası olarak baştan ayırın. Ulaşım, konaklama, yemek, aktivite, belgeler, hediyeler ve beklenmedik masraflar için ayrı kalemler belirleyin." },
      { q: "Balayında tasarruf etmenin yolları nelerdir?", a: "Erken rezervasyon, sezon dışı tarih seçimi, yurt içi rotalar ve öngörülebilir konaklama türleri bütçeyi korumanın başlıca yollarıdır." },
      { q: "Balayı bütçesine yedek pay eklemek gerekir mi?", a: "Evet. Kayıp eşya, sağlık, gecikme veya fiyat farkları gibi beklenmedik durumlar için bütçenin sonuna yedek pay eklemek önemlidir." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
      { label: "VIP transfer", href: "/kategori/vip-transfer" },
    ],
    related: ["balayi-planlama-rehberi", "balayi-oteli-secimi", "yurt-ici-balayi-rotalari", "dugun-butcesi-nasil-hazirlanir"],
  },
  {
    slug: "yeni-evde-ilk-misafir-agirlama",
    title: "Yeni Evde İlk Misafir Ağırlama: Yeni Evliler İçin Rehber",
    metaTitle: "Yeni Evde İlk Misafir Ağırlama: Yeni Evliler İçin Rehber",
    description: "Yeni evliler ilk misafirlerini nasıl ağırlar? Gelin görmeye gelenler, aile ziyaretleri ve ev daveti için hazırlık, ikram listesi, sofra düzeni ve görev paylaşımı.",
    audience: "cift",
    keywords: ["yeni evde ilk misafir", "gelin görmeye gelenlere ne ikram edilir", "yeni evliler misafir ağırlama", "ev daveti", "yeni ev ikram"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sonrası ilk misafirler için hazırlık, ikram, sofra düzeni ve eşler arası görev paylaşımı.",
    body: `Düğün ve balayının ardından yeni evinizin kapısı çalmaya başlar: gelin görmeye gelen akrabalar, aile ziyaretleri ve "hayırlı olsun" diyen arkadaşlar. İlk misafir ağırlamaları biraz heyecan verici olabilir, ancak küçük bir hazırlıkla hem siz hem misafirleriniz keyifli vakit geçirir.

## Kimler, ne zaman gelir?

- **Gelin görmeye gelenler:** Düğünden sonraki haftalarda akrabalar, komşular ve aile dostları gelini ve yeni evi görmeye gelir. Bkz. [Gelin görmeye gitmek](/rehber/gelin-gormeye-gitmek).
- **Aile ziyaretleri:** Anne, baba ve kardeşler genellikle ilk ziyaretçiler arasındadır.
- **Arkadaşlar:** Genellikle bir ev daveti veya akşam yemeği şeklinde.

Ziyaretleri hafta sonlarına toplayıp kısa aralıklarla planlamak hem yorgunluğu azaltır hem de evin düzenini korumayı kolaylaştırır.

## Hazırlık listesi

1. **Ev:** Salon, mutfak ve misafir tuvaleti hazır olmalı; henüz yerleşmemiş odaların kapısını kapatabilirsiniz. Bkz. [Yeni eve taşınma](/rehber/yeni-eve-tasinma).
2. **Terlik:** Girişte birkaç misafir terliği bulundurun.
3. **Çay ve kahve takımı:** Temiz, hazır ve kolay ulaşılabilir olsun.
4. **Kolonya ve şeker:** Geleneksel karşılama için girişte veya salonda hazır bulundurun.
5. **Çeyiz sergisi:** Gelin görmeye gelenler çoğu zaman çeyizi merak eder; göstermek isteyip istemediğinize önceden karar verin. Bkz. [Çeyiz serme geleneği](/rehber/ceyiz-serme-gelenegi).

## Ne ikram edilir?

### Kısa ziyaretler için

- Türk kahvesi veya çay
- Kolonya ve lokum ya da çikolata
- Bir tatlı ve bir tuzlu ikram (kurabiye, börek, poğaça)

### Yemekli davetler için

- Önceden hazırlanabilen yemekler seçin; misafir gelmeden mutfağı toparlamış olun.
- Bir ana yemek, bir pilav veya makarna, bir salata ve bir tatlı çoğu zaman yeterlidir.
- Misafirlerinize alerji veya özel beslenme durumlarını önceden sorun.

İkram ve sofra için gerekenler: [Yemek takımı seçimi](/rehber/yemek-takimi-secimi).

## Sofra ve servis düzeni

- Yemek takımınızı ilk kez kullanacaksanız bir gün önce yıkayın ve kontrol edin.
- Masa örtüsü, peçete ve küçük bir çiçek sofrayı tamamlar.
- Çay ve kahve servisini aynı tepside hazırlamak işi hızlandırır.

## İki kişilik ev sahipliği

Yeni evlilikte ev sahipliği iki kişinin ortak işidir:

- Biriniz misafirleri karşılarken diğeriniz ikramları hazırlasın.
- Kimin hangi işi üstleneceğini önceden konuşun: mutfak, servis, sohbet, bulaşık.
- Misafir gittikten sonra toparlamayı birlikte yapmak hem hızlı hem keyifli olur.

İlk aylardaki diğer konular için bkz. [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili).

## Gelenekler ve incelikler

- Gelin görmeye gelenler genellikle küçük bir hediye ile gelir; teşekkür etmeyi ve gerekiyorsa not almayı unutmayın.
- Ziyaret karşılığı ileride iade ziyareti yapmak birçok ailede önemsenir.
- Düğüne katılan ve hediye getirenlere ayrıca teşekkür mesajı göndermek de güzel bir inceliktir. Bkz. [Düğün sonrası teşekkür mesajları](/rehber/dugun-sonrasi-tesekkur-mesajlari).`,
    faq: [
      { q: "Gelin görmeye gelenlere ne ikram edilir?", a: "Genellikle Türk kahvesi veya çay, kolonya ve lokum ya da çikolata ile birlikte bir tatlı ve bir tuzlu ikram sunulur." },
      { q: "Yeni evliler ilk davette ne yemek yapmalı?", a: "Önceden hazırlanabilen yemekler seçmek en pratik yoldur. Bir ana yemek, bir pilav veya makarna, bir salata ve bir tatlı çoğu zaman yeterlidir." },
      { q: "Gelin görmeye gelenlere çeyiz gösterilir mi?", a: "Birçok yörede gösterilir, ancak zorunlu değildir. Göstermek isteyip istemediğinize önceden karar verin ve evi buna göre hazırlayın." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["gelin-gormeye-gitmek", "evliligin-ilk-yili", "yeni-eve-tasinma", "yemek-takimi-secimi"],
  },
];
