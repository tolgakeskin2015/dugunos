import type { Guide } from "./types";

/** Çeyiz ve ev kurma kümesi. Kural: uydurma rakam/fiyat yok; marka önerisi yok. */
const D = "2026-12-16";

export const EK_CEYIZ: Guide[] = [
  {
    slug: "mutfak-ceyiz-listesi",
    title: "Mutfak Çeyiz Listesi: Eksiksiz ve Öncelik Sıralı",
    metaTitle: "Mutfak Çeyiz Listesi: Eksiksiz ve Öncelik Sıralı Liste",
    description: "Eksiksiz mutfak çeyiz listesi: tencere ve tava, yemek takımı, çatal-kaşık, saklama kapları, pişirme gereçleri ve küçük aletler. Öncelik sırası ve malzeme seçimi ipuçları.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["mutfak çeyiz listesi", "mutfak çeyizi", "çeyiz listesi mutfak eşyaları", "tencere seti seçimi", "yemek takımı"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Tencereden saklama kabına kadar mutfakta ihtiyacınız olan her şey; önce ne alınmalı, malzeme nasıl seçilmeli?",
    body: `Mutfak, çeyizde en uzun listeye sahip odadır. Bu listeyi üç önceliğe ayırdık: **taşındığınız gün lazım olanlar**, **ilk ay içinde lazım olanlar** ve **zamanla alınabilecekler**. Genel liste için [çeyiz listesi](/rehber/ceyiz-listesi) rehberimize bakın.

## Taşındığınız gün lazım olanlar

- Çaydanlık ve cezve
- Bir orta boy tencere, bir tava
- 4–6 kişilik günlük tabak, kase ve bardak
- Çatal, kaşık, bıçak
- Kesme tahtası ve bir şef bıçağı
- Kepçe, spatula, süzgeç
- Bulaşık süngeri, deterjan, mutfak havlusu
- Çöp kovası

## İlk ay içinde lazım olanlar

### Pişirme
- Tencere seti (farklı boylarda)
- Düdüklü tencere (kullanıyorsanız)
- Tava seti, sahan, ızgara tava
- Fırın tepsisi, fırın kabı (cam veya seramik)
- Kek kalıbı

### Hazırlık
- Bıçak seti ve bıçak bileyici
- Rende, soyacak, sarımsak ezici
- Karıştırma kapları
- Ölçü kabı ve mutfak tartısı

### Saklama
- Saklama kapları (cam veya BPA içermeyen)
- Baharatlık
- Bakliyat ve kuru gıda kavanozları
- Streç film ve alüminyum folyo

### Servis
- Yemek takımı (misafir için)
- Kahvaltı takımı
- Çay bardağı seti, kahve fincanları
- Su ve meşrubat bardakları
- Servis tabakları, salata kasesi
- Çatal-kaşık-bıçak takımı (misafir için)

## Zamanla alınabilecekler

- Özel pişirme gereçleri (wok, döküm tencere, güveç)
- Pasta servis takımları
- Fondü, raclette gibi özel setler
- Dekoratif sunum ürünleri

## Malzeme seçimi

| Malzeme | Artıları | Dikkat |
|---|---|---|
| Paslanmaz çelik | Dayanıklı, uzun ömürlü | Yapışmaz değil; ısı dağılımı tabana bağlı |
| Granit / yapışmaz kaplama | Az yağla pişirme, kolay temizlik | Metal kaşıkla çizilebilir, kaplama ömrü sınırlı |
| Döküm | Isıyı iyi tutar, çok uzun ömürlü | Ağır, bakım ister |
| Cam / seramik (fırın kabı) | Sağlıklı, temiz | Ani sıcaklık değişimine dikkat |

**Ocak uyumu:** İndüksiyon ocağınız varsa tencere ve tavaların indüksiyona uygun olduğundan emin olun.

## Tasarruf ipuçları

- Set ürünlerde kullanmayacağınız parçalar için fazla ödemeyin; tek tek almak bazen daha mantıklıdır.
- Misafir takımlarını, misafir ağırlama sıklığınıza göre planlayın.
- Ailenizde kullanılmayan, iyi durumdaki ürünleri değerlendirin.

Küçük ev aletleri için [küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi) rehberimize bakın.`,
    faq: [
      { q: "Mutfak çeyizinde olmazsa olmazlar nelerdir?", a: "Tencere ve tava, çaydanlık, cezve, temel tabak-bardak ve çatal-kaşık takımı, kesme tahtası, bıçak, kepçe, süzgeç ve saklama kapları olmazsa olmazlardır." },
      { q: "Çelik mi granit tencere mi?", a: "Çelik dayanıklı ve uzun ömürlüdür; granit kaplama yapışmaz ve kolay temizlenir ama kaplama ömrü sınırlıdır ve çizilebilir. Birçok çift her ikisinden de birkaç parça tercih eder." },
    ],
    services: [{ label: "Mutfak gereçleri", href: "/kategori/mutfak-gerecleri" }, { label: "Çeyiz", href: "/kategori/ceyiz" }],
    related: ["ceyiz-listesi", "kucuk-ev-aletleri-listesi", "banyo-ceyiz-listesi"],
  },
  {
    slug: "banyo-ceyiz-listesi",
    title: "Banyo Çeyiz Listesi: Havlu, Bornoz ve Düzenleme",
    metaTitle: "Banyo Çeyiz Listesi: Havlu, Bornoz ve Banyo Düzeni",
    description: "Banyo çeyiz listesi: havlu ve bornoz setleri, banyo paspası, düzenleyiciler, temizlik ürünleri. Havlu kumaşı nasıl seçilir, kaç takım gerekir, banyo düzeni ipuçları.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["banyo çeyiz listesi", "havlu seti", "bornoz seti", "banyo çeyizi", "pamuklu havlu seçimi"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Havludan bornoza, paspastan düzenleyiciye: banyo çeyizi için eksiksiz liste ve kaliteli havlu seçmenin püf noktaları.",
    body: `Banyo çeyizi kısa görünse de günlük konforu doğrudan etkiler. Özellikle havlu ve bornoz kalitesi, yıllarca kullanılacak ürünler olduğu için önemlidir.

## Havlular

- **Banyo havlusu:** Kişi başı en az iki adet (biri kullanımda, biri yıkamada).
- **El havlusu:** Lavabo için birkaç adet.
- **Yüz havlusu:** Kişi başı birkaç adet.
- **Ayak havlusu / paspas havlusu**
- **Misafir havluları:** Misafir ağırlama sıklığınıza göre.

### Kaliteli havlu nasıl seçilir?

- **Kumaş:** Yüksek oranda pamuklu havlular su emiciliği açısından tercih edilir. Ürün etiketindeki kumaş içeriğini okuyun.
- **Gramaj (g/m²):** Yüksek gramaj genellikle daha kalın ve yumuşak havlu demektir; ancak kuruma süresi uzayabilir.
- **İlmek:** Sıkı dokunmuş, ilmekleri düzgün havlular daha uzun ömürlüdür.
- **İlk yıkama:** Yeni havluları kullanmadan önce yıkayın; su emiciliği artar.

## Bornoz

- Kişi başı bir bornoz; kış için kalın, yaz için ince seçenek düşünebilirsiniz.
- Çift bornoz setleri çeyizde sık tercih edilir.

## Banyo tekstili

- Banyo paspası (kaymaz tabanlı)
- Duş perdesi (duşakabin yoksa)
- Klozet takımı (isteğe bağlı)

## Düzenleme ve aksesuarlar

- Diş fırçalık, sabunluk, sıvı sabun dispenseri
- Havluluk ve askılar
- Banyo dolabı veya raf düzenleyiciler
- Kirli sepeti
- Çöp kovası
- Ayna (yoksa)

## Temizlik

- Kova, paspas ve fırça seti
- Klozet fırçası
- Temizlik bezleri
- Temel temizlik ürünleri

## Renk ve düzen

Tüm havluları aynı renk ailesinden seçmek, banyoyu otel gibi düzenli gösterir. Beyaz havlular klasik ve kolay eşleştirilir; renkli havlularda ilk yıkamalarda renk akmasına dikkat edin.

Diğer odalar için [mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi) ve [yatak odası çeyizi](/rehber/yatak-odasi-ceyiz-listesi).`,
    faq: [
      { q: "Çeyiz için kaç havlu gerekir?", a: "Pratik bir ölçü, kişi başı en az iki banyo havlusu ile birkaç yüz ve el havlusudur; misafir sıklığınıza göre ek takım planlayın." },
      { q: "Kaliteli havlu nasıl anlaşılır?", a: "Yüksek oranda pamuklu kumaş, uygun gramaj ve sıkı dokunmuş düzgün ilmekler kaliteli havlunun işaretleridir. Etiketteki kumaş içeriğini kontrol edin." },
    ],
    services: [{ label: "Ev tekstili", href: "/kategori/ev-tekstili" }, { label: "Çeyiz", href: "/kategori/ceyiz" }],
    related: ["ceyiz-listesi", "yatak-odasi-ceyiz-listesi", "nevresim-ve-ev-tekstili-secimi"],
  },
  {
    slug: "yatak-odasi-ceyiz-listesi",
    title: "Yatak Odası Çeyiz Listesi: Yatak, Nevresim ve Düzen",
    metaTitle: "Yatak Odası Çeyiz Listesi: Yatak, Nevresim ve Düzen",
    description: "Yatak odası çeyiz listesi: yatak ve baza seçimi, yastık ve yorgan, nevresim takımı sayısı, pike ve battaniye, gardırop düzenleyiciler ve aydınlatma.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["yatak odası çeyiz listesi", "yatak seçimi", "nevresim takımı", "çeyiz yatak odası", "yorgan seçimi"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "İyi bir uyku için yatak, yastık ve yorgan seçimi; kaç nevresim takımı gerekir, gardırop nasıl düzenlenir?",
    body: `Yatak odası, evin en kişisel alanıdır. Burada yapılacak doğru seçimler, her gece uyku kalitenize yansır. Bu yüzden yatak odası çeyizinde estetik kadar konfora da öncelik verin.

## Mobilya (damat veya gelin tarafı, aileye göre)

- Karyola veya baza
- Yatak
- Gardırop
- Komodin
- Şifonyer veya makyaj masası (isteğe bağlı)

Mobilyayı almadan önce odanın ölçülerini, kapı genişliğini ve pencerelerin yerini kontrol edin. Ayrıntılar için [mobilya alırken](/kategori/mobilya) kategorimize bakabilirsiniz.

## Yatak seçimi

- **Mutlaka deneyin:** Mağazada birlikte birkaç dakika uzanın.
- **Sertlik:** İkinizin tercihleri farklıysa orta sertlik bir uzlaşma olabilir; bazı modeller iki tarafı farklı sertlikte üretilir.
- **Ölçü:** Karyola veya baza ile uyumlu olmalı.
- **Garanti ve deneme süresi:** Satıcının koşullarını yazılı alın.

## Uyku tekstili

- **Yastık:** Kişi başı en az bir, tercihen iki. Uyku pozisyonunuza (yan, sırt, yüzüstü) uygun yükseklik seçin.
- **Yorgan veya uyku seti:** Mevsime göre bir yazlık, bir kışlık düşünebilirsiniz.
- **Alez:** Yatağı korur, yatağın ömrünü uzatır.
- **Battaniye ve pike**
- **Yatak örtüsü:** Odanın genel görünümünü belirler.

## Nevresim takımı

- **En az üç takım:** Biri kullanımda, biri yıkamada, biri yedekte.
- Kumaş seçimi için [nevresim ve ev tekstili seçimi](/rehber/nevresim-ve-ev-tekstili-secimi) rehberimize bakın.
- Yatağınızın ölçüsüne uygun (çift kişilik, king size vb.) takımlar alın.

## Düzen ve aydınlatma

- Gardırop düzenleyiciler, askı seti, vakumlu saklama torbaları
- Komodin lambası veya aplikler
- Karartma perde (iyi uyku için)
- Halı veya yatak yanı kilim

## Yatak odası çeyiz kontrol listesi

| Ürün | Adet önerisi |
|---|---|
| Yatak + baza/karyola | 1 |
| Yastık | Kişi başı 1–2 |
| Yorgan / uyku seti | Yazlık + kışlık |
| Alez | 1–2 |
| Nevresim takımı | En az 3 |
| Pike / battaniye | 1–2 |
| Yatak örtüsü | 1 |
| Karartma perde | Pencere sayısı kadar |`,
    faq: [
      { q: "Çeyiz için kaç nevresim takımı gerekir?", a: "En az üç takım önerilir: biri kullanımda, biri yıkamada, biri yedekte." },
      { q: "Yatak nasıl seçilir?", a: "Mağazada birlikte deneyerek, uyku pozisyonunuza ve sertlik tercihinize göre seçin. Ölçünün karyolayla uyumunu ve garanti koşullarını kontrol edin." },
    ],
    services: [{ label: "Mobilya", href: "/kategori/mobilya" }, { label: "Ev tekstili", href: "/kategori/ev-tekstili" }, { label: "Çeyiz", href: "/kategori/ceyiz" }],
    related: ["nevresim-ve-ev-tekstili-secimi", "ceyiz-listesi", "banyo-ceyiz-listesi"],
  },
  {
    slug: "beyaz-esya-alirken-dikkat",
    title: "Beyaz Eşya Alırken Nelere Dikkat Edilmeli? Yeni Ev İçin Rehber",
    metaTitle: "Beyaz Eşya Alırken Dikkat Edilecekler: Yeni Ev Rehberi",
    description: "Yeni ev için beyaz eşya nasıl seçilir? Buzdolabı, çamaşır ve bulaşık makinesi, fırın-ocak seçiminde ölçü, enerji sınıfı, kapasite, garanti, teslimat ve kurulum kontrol listesi.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["beyaz eşya alırken dikkat edilmesi gerekenler", "beyaz eşya seçimi", "enerji sınıfı", "buzdolabı seçimi", "çamaşır makinesi seçimi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ölçü, kapasite, enerji sınıfı ve garanti: beyaz eşya alışverişinde para ve zaman kaybetmemek için kontrol listesi.",
    body: `Beyaz eşya, ev kurarken yapılan en büyük harcamalardan biridir ve yıllarca kullanılır. Doğru seçim; mağazadaki görünüşten çok **ölçü, kapasite, enerji tüketimi ve servis** gibi konulara bağlıdır.

## Alışverişten önce: ölçüler

Beyaz eşya mağazasına gitmeden önce şunları ölçün:

- Buzdolabı, çamaşır ve bulaşık makinesinin gireceği alanların genişlik, derinlik ve yüksekliği
- Kapı, koridor ve asansör genişlikleri (teslimatta takılmaması için)
- Ankastre ürünler için dolap boşluklarının ölçüleri
- Su ve elektrik bağlantılarının yerleri

## Enerji sınıfı

Ürünlerin üzerindeki **enerji etiketi**, yıllık enerji tüketimini ve verimlilik sınıfını gösterir. Uzun yıllar kullanılacak ürünlerde verimli bir model, elektrik faturasına olumlu yansır. Etiketteki **yıllık tüketim (kWh)** değerini modeller arasında karşılaştırın.

## Ürün ürün dikkat edilecekler

### Buzdolabı
- Hane büyüklüğüne ve alışveriş alışkanlığınıza uygun hacim
- No-frost mu, statik mi?
- Dondurucu bölmesinin büyüklüğü
- Kapı açılış yönü (mutfak yerleşimine göre değiştirilebilir mi?)

### Çamaşır makinesi
- Yıkama kapasitesi (kg)
- Devir sayısı ve program çeşitliliği
- Ses seviyesi (özellikle açık mutfak veya küçük evlerde)
- Kurutmalı model mi, ayrı kurutma makinesi mi?

### Bulaşık makinesi
- Kapasite (kaç kişilik)
- Solo, ankastre veya tezgâh altı
- Su ve enerji tüketimi
- Hızlı ve ekonomik program seçenekleri

### Fırın ve ocak
- Ankastre mi solo mu?
- Ocak türü: doğalgazlı, elektrikli, indüksiyon. İndüksiyonda tencerelerinizin uyumuna dikkat edin.
- Fırın hacmi ve fonksiyonları

### Davlumbaz / aspiratör
- Ocak genişliğine uygun ölçü
- Bacaya bağlantı imkânı

## Satın alırken kontrol listesi

- Garanti süresi ve kapsamı faturada yazıyor mu?
- Teslimat ve **kurulum ücretsiz mi**? Kurulumu yetkili servis mi yapacak?
- Eski ürün değişim kampanyası var mı?
- Teslim tarihi taşınma tarihinize uygun mu?
- Bölgenizde yetkili servis var mı?

## Teslimat günü

- Ambalajı teslimatçının yanında açın; çizik ve hasarı hemen bildirin.
- Kurulumun ardından ürünü çalıştırarak kontrol edin.
- Faturaları ve garanti belgelerini bir klasörde saklayın.

Ev kurmanın diğer kalemleri için [küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi) ve [çeyiz listesi](/rehber/ceyiz-listesi).`,
    faq: [
      { q: "Beyaz eşya alırken en önemli kriter nedir?", a: "Önce alan ölçüleri ve hane büyüklüğüne uygun kapasite; ardından enerji tüketimi, garanti ve yetkili servis erişimi en önemli kriterlerdir." },
      { q: "Enerji etiketinde neye bakılmalı?", a: "Verimlilik sınıfının yanı sıra etiketteki yıllık enerji tüketimi (kWh) değerini modeller arasında karşılaştırın." },
      { q: "Beyaz eşya ne zaman alınmalı?", a: "Ev ölçüleri belli olduktan sonra, teslim tarihi taşınma tarihinize denk gelecek şekilde alınmalıdır." },
    ],
    services: [{ label: "Beyaz eşya", href: "/kategori/beyaz-esya" }, { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" }],
    related: ["kucuk-ev-aletleri-listesi", "ceyiz-listesi", "damat-tarafi-ne-alir"],
  },
  {
    slug: "kucuk-ev-aletleri-listesi",
    title: "Küçük Ev Aletleri Listesi: Yeni Evde Gerçekten Lazım Olanlar",
    metaTitle: "Küçük Ev Aletleri Listesi: Çeyizde Gerçekten Lazım Olanlar",
    description: "Çeyiz için küçük ev aletleri listesi: çay makinesi, tost makinesi, süpürge, ütü, blender ve daha fazlası. Hangileri şart, hangileri bekleyebilir, seçerken nelere dikkat edilir?",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["küçük ev aletleri listesi", "çeyiz elektronik listesi", "küçük ev aletleri çeyiz", "elektrikli süpürge seçimi", "çay makinesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Her mutfakta tozlanan aletlere para vermeyin. Önce ihtiyacınız olanlar, sonra yaşam tarzınıza göre eklenecekler.",
    body: `Küçük ev aletleri çeyizde en çok "nasılsa lazım olur" diye alınan ve dolapta en çok tozlanan ürünlerdir. Bu listede aletleri **gerçek kullanım sıklığına** göre sıraladık.

## Çoğu ev için şart olanlar

- **Çay makinesi veya kettle:** Günlük kullanımın en yoğun olduğu alet.
- **Elektrikli süpürge:** Ev büyüklüğüne göre kablolu, kablosuz veya robot.
- **Ütü ve ütü masası**
- **Saç kurutma makinesi**
- **Tost makinesi**

## Sık kullananlar için

- **El blenderi:** Çorba, sos ve smoothie için pratik.
- **Mikser:** Kek ve tatlı yapıyorsanız.
- **Türk kahvesi makinesi:** Kahveyi sık yapıyorsanız; misafir ağırlarken de pratik.
- **Filtre kahve / espresso makinesi:** Kahve alışkanlığınıza göre.
- **Doğrayıcı / rondo**

## Yaşam tarzına göre

- **Sıcak hava fritözü:** Az yağlı pişirme sevenler için.
- **Ekmek yapma makinesi**
- **Buharlı temizleyici**
- **Hava temizleyici / nem alma cihazı:** Eve ve iklime göre.
- **Robot süpürge:** Çalışan çiftler için zaman kazandırabilir; evin zemin ve eşya yapısına uygun olup olmadığını düşünün.

## Seçerken nelere dikkat edilmeli?

- **Kullanım sıklığı:** Her yıl birkaç kez kullanacağınız bir alet için büyük yatırım yapmayın.
- **Dolap alanı:** Mutfakta ve dolaplarda yer var mı?
- **Garanti ve servis:** Faturayı ve garanti belgesini saklayın.
- **Güç ve ses:** Özellikle süpürge ve blenderlarda.
- **Temizlik kolaylığı:** Parçaları kolay sökülüp yıkanabiliyor mu?

## Hediye listesi oluşturun

Küçük ev aletleri düğün hediyesi olarak sık tercih edilir. Aynı ürünün iki kez gelmemesi için yakınlarınızla bir **hediye listesi** paylaşabilirsiniz.

## Kontrol listesi

| Ürün | Öncelik |
|---|---|
| Çay makinesi / kettle | Şart |
| Elektrikli süpürge | Şart |
| Ütü + ütü masası | Şart |
| Saç kurutma makinesi | Şart |
| Tost makinesi | Şart |
| El blenderi | Sık kullanılan |
| Mikser | İhtiyaca göre |
| Kahve makinesi | Alışkanlığa göre |
| Sıcak hava fritözü | Yaşam tarzına göre |
| Robot süpürge | Yaşam tarzına göre |

Büyük aletler için [beyaz eşya alırken](/rehber/beyaz-esya-alirken-dikkat) rehberimize bakın.`,
    faq: [
      { q: "Çeyiz için hangi küçük ev aletleri şart?", a: "Çoğu ev için çay makinesi veya kettle, elektrikli süpürge, ütü, saç kurutma makinesi ve tost makinesi temel ihtiyaçtır. Diğerleri kullanım alışkanlığınıza göre eklenebilir." },
      { q: "Robot süpürge almaya değer mi?", a: "Çalışan ve zamanı kısıtlı çiftler için zaman kazandırabilir; ancak evin zemin yapısı, eşya yerleşimi ve kullanım alışkanlığınıza uygun olup olmadığını değerlendirin." },
    ],
    services: [{ label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" }, { label: "Beyaz eşya", href: "/kategori/beyaz-esya" }],
    related: ["beyaz-esya-alirken-dikkat", "mutfak-ceyiz-listesi", "ceyiz-listesi"],
  },
  {
    slug: "nevresim-ve-ev-tekstili-secimi",
    title: "Nevresim ve Ev Tekstili Seçimi: Kumaş, Ölçü ve Bakım",
    metaTitle: "Nevresim Takımı Seçimi: Kumaş, Ölçü ve Bakım Rehberi",
    description: "Nevresim takımı nasıl seçilir? Pamuk, saten, ranforce, pike ve keten kumaş farkları; ölçüler, iplik sıklığı, perde ve masa örtüsü seçimi, ev tekstili bakım ipuçları.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["nevresim takımı seçimi", "saten nevresim", "ranforce nevresim", "ev tekstili", "çeyiz nevresim"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Saten mi ranforce mi? Nevresim kumaşları arasındaki farklar, doğru ölçü ve uzun ömürlü ev tekstili için bakım ipuçları.",
    body: `Nevresim, perde, masa örtüsü ve kırlentler evin havasını belirler. Çeyizde ev tekstili seçerken yalnızca desene değil, kumaşın dokusuna ve bakımına da bakmak gerekir.

## Nevresim kumaşları

| Kumaş | Özellik | Kimler için? |
|---|---|---|
| Ranforce (pamuk) | Mat, dayanıklı, nefes alır, kolay bakım | Günlük kullanım |
| Saten (pamuk saten) | Hafif parlak, ipeksi dokulu, yumuşak | Şıklık ve yumuşaklık arayanlar |
| Pike | Dokulu, hafif | Yaz ayları |
| Keten | Doğal, serin, zamanla yumuşar; kırışmaya yatkın | Doğal kumaş sevenler |
| Polyester karışımlı | Ekonomik, az kırışır | Bütçe öncelikli tercih |

Pamuk saten ile polyester saten farklı kumaşlardır; ürün etiketindeki **kumaş içeriğini** mutlaka okuyun.

## İplik sıklığı

Etikette sık görülen iplik sıklığı (thread count), santimetrekare veya inçteki iplik sayısını gösterir. Daha yüksek değer genellikle daha sık ve yumuşak dokuma anlamına gelir; ancak kumaşın kalitesini yalnızca bu değer belirlemez. İpliğin türü ve dokuma kalitesi de önemlidir.

## Ölçü seçimi

- Yatağınızın ölçüsünü (ör. 160×200) önceden öğrenin.
- **Lastikli çarşaf**, yatağın kalınlığına uygun derinlikte olmalı.
- Yorganınızın ölçüsü nevresimle uyumlu olmalı.

## Kaç takım?

Yatak başına **en az üç nevresim takımı** önerilir. Misafir yatağı varsa ona da iki takım ekleyin.

## Perde

- Pencere ölçülerini (genişlik ve yükseklik) alın; pileli perde için kumaş genişliğinin pencereden fazla olması gerekir. Ölçüyü perdeci veya mağazayla birlikte hesaplayın.
- Yatak odasında **karartma** perde, salonda ışığı süzen tül tercih edilebilir.

## Masa ve salon tekstili

- Masa örtüsü ve runner (günlük ve misafir için)
- Peçete takımı
- Kırlentler ve battaniye

## Bakım ipuçları

- İlk kullanımdan önce yıkayın.
- Ürün etiketindeki yıkama sıcaklığına uyun; yüksek ısı rengi soldurabilir ve kumaşı çektirebilir.
- Saten nevresimleri ters yüz yıkayın.
- Kurutma makinesinde düşük ısı kullanın.

Yatak odası listesinin tamamı için [yatak odası çeyiz listesi](/rehber/yatak-odasi-ceyiz-listesi).`,
    faq: [
      { q: "Saten mi ranforce mi daha iyi?", a: "Ranforce mat, dayanıklı ve kolay bakımlıdır; saten ise daha yumuşak ve hafif parlak bir dokuya sahiptir. Günlük kullanım için ranforce, şıklık için saten sık tercih edilir." },
      { q: "Çeyiz için kaç nevresim takımı almalı?", a: "Yatak başına en az üç takım önerilir: biri kullanımda, biri yıkamada, biri yedekte." },
    ],
    services: [{ label: "Ev tekstili", href: "/kategori/ev-tekstili" }, { label: "Çeyiz", href: "/kategori/ceyiz" }],
    related: ["yatak-odasi-ceyiz-listesi", "banyo-ceyiz-listesi", "ceyiz-serme-gelenegi"],
  },
  {
    slug: "ceyiz-serme-gelenegi",
    title: "Çeyiz Serme Geleneği: Nasıl Yapılır, Nelere Dikkat Edilir?",
    metaTitle: "Çeyiz Serme Nedir, Nasıl Yapılır? Gelenek ve Düzen",
    description: "Çeyiz serme nedir, ne zaman ve nasıl yapılır? Çeyiz sergileme düzeni, misafir ağırlama, çeyiz sandığı ve bohçaların yeri; modern çeyiz serme fikirleri.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["çeyiz serme", "çeyiz sergileme", "çeyiz sandığı", "çeyiz serme nasıl yapılır", "çeyiz görme"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çeyizin sergilendiği geleneksel gün: ne zaman yapılır, nasıl düzenlenir, misafirlere ne ikram edilir?",
    body: `Çeyiz serme (çeyiz sergileme veya çeyiz görme), gelinin hazırladığı çeyizin yakınlara ve iki aileye gösterildiği geleneksel bir buluşmadır. Bazı yörelerde çok önemsenen, bazılarında ise artık yapılmayan bir gelenektir.

> Çeyiz serme âdetleri yöreden yöreye çok farklıdır. Ailelerinizle kendi geleneğinizi konuşun.

## Ne zaman yapılır?

Genellikle **düğünden kısa bir süre önce**, eşyalar yeni eve yerleştirildikten sonra yapılır. Bazı yörelerde kına gecesinden önceki günlere denk getirilir.

## Nerede yapılır?

- **Yeni evde:** En yaygın uygulama. Eşyalar evin içinde, kullanılacakları yerlerde sergilenir.
- **Gelinin baba evinde:** Bazı yörelerde çeyiz önce baba evinde sergilenir, sonra yeni eve taşınır.

## Çeyiz nasıl serilir?

- **Yatak odası:** Yatak, nevresim, yatak örtüsü ve dantel takımlar en özenli sergilenen alandır.
- **Salon:** El işi örtüler, kırlentler ve dekoratif ürünler.
- **Mutfak:** Yemek ve kahve takımları, vitrinde veya masada düzenli şekilde.
- **Banyo:** Havlu ve bornoz setleri, katlanmış ve renk uyumlu.
- **Çeyiz sandığı ve bohçalar:** El emeği dantel, oya ve işlemeler; varsa damat bohçası ([damat bohçası](/rehber/damat-bohcasi-nedir)).

Ürünleri ambalajlarından çıkarmak veya çıkarmamak ailenin tercihidir; kullanılacak ürünlerin ambalajdan çıkarılması evin daha yaşanmış görünmesini sağlar.

## Misafir ağırlama

- Çeyiz serme bir misafir kabulüdür; çay, kahve ve hafif ikramlar hazırlayın ([kına gecesi menüsü](/rehber/kina-gecesi-menusu) yazımızdaki ikram fikirleri burada da işe yarar).
- Misafirlerin evi rahat gezebilmesi için koridor ve kapı önlerini boş tutun.

## Modern çeyiz serme

Günümüzde birçok çift çeyiz sermeyi daha sade bir "ev açılışı" buluşmasına dönüştürüyor: yakın aile ve arkadaşlar yeni evi görmeye gelir, birlikte yemek yenir. Önemli olan, gelinin ve ailesinin emeğinin görülmesi ve yeni evin birlikte kutlanmasıdır.

## Dikkat edilecekler

- Çeyiz bir yarış veya kıyaslama konusu olmamalı; misafirlere bu hassasiyeti nazikçe hissettirin.
- Değerli eşyaların (takılar, altınlar) sergilenmesi yerine güvenli bir yerde saklanmasını tercih edin.

Tüm çeyiz listeleri için [çeyiz listesi](/rehber/ceyiz-listesi) rehberimize bakın.`,
    faq: [
      { q: "Çeyiz serme ne zaman yapılır?", a: "Genellikle düğünden kısa bir süre önce, eşyalar yeni eve yerleştirildikten sonra yapılır. Uygulama yöreye göre değişir." },
      { q: "Çeyiz sermede misafirlere ne ikram edilir?", a: "Genellikle çay, kahve, kuru pasta, börek ve tatlı gibi hafif ikramlar sunulur." },
    ],
    services: [{ label: "Çeyiz", href: "/kategori/ceyiz" }, { label: "Ev dekorasyonu", href: "/kategori/ev-dekorasyonu" }],
    related: ["ceyiz-listesi", "damat-bohcasi-nedir", "nevresim-ve-ev-tekstili-secimi"],
  },
];
