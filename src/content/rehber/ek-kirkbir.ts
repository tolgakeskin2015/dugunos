import type { Guide } from "./types";

/** 41. dalga: tencere seti seçimi, yatak seçimi, koltuk takımı seçimi, çatal bıçak takımı seçimi, çay ve kahve takımı seçimi, avize ve aydınlatma seçimi. */
const D = "2026-12-17";

export const EK_KIRKBIR: Guide[] = [
  {
    slug: "tencere-seti-secimi",
    title: "Tencere Seti Seçimi: Çelik, Granit, Döküm ve Teflon Farkları",
    metaTitle: "Tencere Seti Seçimi: Çelik, Granit, Döküm Karşılaştırması",
    description: "Çeyiz için tencere seti nasıl seçilir? Çelik, granit, döküm, emaye ve yapışmaz kaplama tencerelerin farkları, ocak uyumu, kaç parça gerektiği ve uzun ömürlü kullanım ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["tencere seti seçimi", "çeyiz tencere seti", "çelik mi granit mi", "döküm tencere", "indüksiyon tencere"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Tencere malzemelerinin karşılaştırması, ocak uyumu ve çeyiz için doğru set seçimi.",
    body: `Tencere seti, mutfağın her gün kullanılan temel ekipmanıdır. Doğru seçilmiş bir set yıllarca dayanır; yanlış seçim ise kısa sürede yapışan, eğrilen ya da ocağa uymayan tencerelerle uğraşmak demektir. Seçim yaparken önce malzemeyi, sonra ocak uyumunu ve ihtiyacınız olan parça sayısını düşünün.

## Malzemeler ve farkları

### Paslanmaz çelik

- Uzun ömürlü, sağlam ve hijyeniktir; çizilmeye ve yüksek ısıya dayanıklıdır.
- Kızartma ve kavurma için idealdir, ancak doğru ısı ve yağ kullanılmazsa yapışma olabilir.
- Kalın ve çok katmanlı tabanlı modeller ısıyı daha eşit dağıtır.

### Granit ve seramik kaplama

- Yapışmaz yüzeyi sayesinde az yağla pişirmeye uygundur, temizlemesi kolaydır.
- Kaplamanın ömrü kullanıma bağlıdır; metal kaşık ve sert süngerlerden kaçınmak gerekir.

### Döküm

- Isıyı çok iyi tutar ve eşit dağıtır; güveç, et yemekleri ve fırın kullanımı için mükemmeldir.
- Ağırdır; emaye kaplamasız modeller düzenli yağlama bakımı ister.

### Emaye

- Döküm veya çelik üzerine cam benzeri kaplamadır; renkli ve şık görünür.
- Darbelere karşı dikkatli olunmalıdır; kaplama çatlayabilir.

### Yapışmaz kaplamalı alüminyum

- Hafif ve hızlı ısınır; günlük kullanım için pratiktir.
- Kaplama çizildiğinde değiştirilmesi gerekir; yüksek ısıda boş ısıtmaktan kaçının.

## Ocak uyumu

- **İndüksiyon ocak:** Tencerenin tabanının manyetik olması gerekir. Çelik ve döküm genellikle uyumludur; alüminyum modellerde indüksiyon tabanı olup olmadığına bakın.
- **Gazlı ocak:** Hemen her malzeme uygundur.
- **Seramik ve elektrikli ocak:** Düz tabanlı tencereler verimi artırır.

Evinizin ocak tipini öğrenmeden set almayın. Beyaz eşya için bkz. [Beyaz eşya alırken dikkat](/rehber/beyaz-esya-alirken-dikkat).

## Kaç parça gerekir?

İki kişilik yeni bir ev için genellikle şu parçalar yeterlidir:

- Küçük, orta ve büyük boy tencere
- Basık tencere veya sote tavası
- Bir-iki tava (biri yapışmaz)
- Düdüklü tencere (bakliyat ve et için zaman kazandırır)
- Sütlük ve cezve

Çok parçalı setlerde bazı parçaları hiç kullanmayabilirsiniz; ihtiyaca göre seçmek hem yer hem bütçe tasarrufu sağlar.

## Uzun ömür için bakım

1. İlk kullanımdan önce üreticinin talimatına göre yıkayın.
2. Yapışmaz yüzeylerde ahşap veya silikon kaşık kullanın.
3. Sıcak tencereyi soğuk suya sokmayın; deformasyona yol açabilir.
4. Bulaşık makinesine uygun olup olmadığını kontrol edin.

Mutfağın diğer çeyiz parçaları için bkz. [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi).`,
    faq: [
      { q: "Çelik tencere mi granit tencere mi daha iyi?", a: "Çelik uzun ömürlü ve dayanıklıdır, kavurma ve kızartmada başarılıdır. Granit ise yapışmaz yüzeyi sayesinde az yağla pişirmeye ve kolay temizliğe uygundur. Birçok ev ikisini birlikte kullanır." },
      { q: "İndüksiyon ocak için hangi tencere alınmalı?", a: "Tabanı manyetik olan tencereler gerekir. Paslanmaz çelik ve döküm genellikle uyumludur; alüminyum modellerde indüksiyon tabanı olup olmadığına bakın." },
      { q: "Yeni bir ev için kaç parça tencere gerekir?", a: "İki kişilik bir ev için küçük, orta, büyük boy tencere, bir basık tencere, bir-iki tava, düdüklü tencere, sütlük ve cezve çoğu zaman yeterlidir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["mutfak-ceyiz-listesi", "yemek-takimi-secimi", "kucuk-ev-aletleri-listesi", "ceyiz-listesi"],
  },
  {
    slug: "yatak-secimi",
    title: "Yatak Seçimi: Yeni Evliler İçin Doğru Yatak Nasıl Seçilir?",
    metaTitle: "Yatak Seçimi: Yaylı, Visko, Lateks ve Ölçü Rehberi",
    description: "Yeni ev için yatak nasıl seçilir? Yaylı, cep yaylı, visko ve lateks yatakların farkları, sertlik derecesi, çift kişilik ölçüler, baza ve başlık seçimi, deneme ve bakım ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yatak seçimi", "çift kişilik yatak ölçüsü", "visko yatak", "yaylı yatak", "yeni evliler yatak"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yatak türleri, sertlik, ölçü ve baza seçimi; iki kişinin farklı uyku alışkanlıklarına uygun çözümler.",
    body: `Hayatınızın üçte birine yakınını yatakta geçirirsiniz. Yeni evliler için yatak seçimi ayrıca önemlidir, çünkü iki farklı kişinin uyku alışkanlıklarına aynı anda uyum sağlaması gerekir. İyi bir yatak hem uyku kalitesini hem de günlük enerjinizi doğrudan etkiler.

## Yatak türleri

### Bonel yaylı

Birbirine bağlı yaylardan oluşan klasik yataktır. Ekonomiktir, ancak bir kişinin hareketi diğerine daha çok yansıyabilir.

### Cep yaylı (paket yaylı)

Her yay ayrı bir kumaş cebin içindedir ve bağımsız çalışır. Vücudu noktasal olarak destekler ve eşlerden birinin hareketinin diğerine yansımasını azaltır. Çiftler için sık tercih edilir.

### Visko (hafızalı sünger)

Vücut ısısı ve ağırlığıyla şekil alır, basınç noktalarını rahatlatır. Bazı kişiler için sıcak tutabilir; nefes alan katmanlı modellere bakın.

### Lateks

Esnek, nefes alan ve dayanıklı bir malzemedir. Hem destek hem de esneklik sunar.

### Hibrit

Cep yay ile visko veya lateks katmanlarını birleştirir; destek ve konforu bir arada sunar.

## Sertlik derecesi

- **Yumuşak:** Yan yatanlar ve hafif kişiler için uygun olabilir.
- **Orta sert:** Çoğu kişi için dengeli bir seçimdir ve çiftlerde en sık tercih edilendir.
- **Sert:** Sırt ve yüz üstü yatanlar ile bel desteği isteyenler için.

Eşlerin tercihi çok farklıysa, iki tek kişilik yatağın tek bazada birleştirildiği çözümler veya iki tarafı farklı sertlikte olan modeller düşünülebilir.

## Ölçü seçimi

- Türkiye'de çift kişilik yataklar için yaygın genişlikler bulunur; yatak odanızın ölçüsüne ve rahat hareket alanına göre seçin.
- Yatağın etrafında rahat yürüyebileceğiniz bir boşluk bırakın.
- Nevresim, çarşaf ve yorgan ölçülerini yatak ölçüsüne göre alın. Bkz. [Nevresim ve ev tekstili seçimi](/rehber/nevresim-ve-ev-tekstili-secimi) ve [Yastık ve yorgan seçimi](/rehber/yastik-ve-yorgan-secimi).

## Baza ve başlık

- **Sandıklı baza:** Altında geniş saklama alanı sunar; küçük evlerde çok kullanışlıdır.
- **Karyola:** Daha dekoratif bir görünüm sağlar; yatağın altında havalanma alanı bırakır.
- **Başlık:** Yatak odasının stilini belirler; kumaş kaplı başlıklar sıcak bir görünüm verir.

Yatak odası takımı ile birlikte seçmek için bkz. [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi).

## Satın almadan önce

1. Mağazada en az birkaç dakika, kendi uyku pozisyonunuzda birlikte uzanarak deneyin.
2. Deneme süresi ve iade koşullarını sorun.
3. Garanti süresini ve kapsamını öğrenin.
4. Teslimat ve eski yatağın alınması gibi hizmetleri konuşun.

## Bakım

- Yatak koruyucu ve alez kullanın.
- Üreticinin önerisine göre yatağı belirli aralıklarla döndürün.
- Odayı düzenli havalandırın; nem yatağın ömrünü kısaltır.

Yatak odasının diğer ihtiyaçları için bkz. [Yatak odası çeyiz listesi](/rehber/yatak-odasi-ceyiz-listesi).`,
    faq: [
      { q: "Çiftler için hangi yatak türü daha uygundur?", a: "Cep yaylı ve hibrit yataklar, eşlerden birinin hareketinin diğerine yansımasını azalttığı için çiftler arasında sık tercih edilir." },
      { q: "Yatak sertliği nasıl seçilmeli?", a: "Orta sert yataklar çoğu kişi için dengelidir. Yan yatanlar daha yumuşak, sırt ve yüz üstü yatanlar daha sert yatakları tercih edebilir." },
      { q: "Eşlerin yatak tercihi farklıysa ne yapılmalı?", a: "İki tek kişilik yatağın tek bazada birleştirildiği çözümler veya iki tarafı farklı sertlikte olan modeller düşünülebilir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["yeni-ev-mobilya-secimi", "yatak-odasi-ceyiz-listesi", "yastik-ve-yorgan-secimi", "nevresim-ve-ev-tekstili-secimi"],
  },
  {
    slug: "koltuk-takimi-secimi",
    title: "Koltuk Takımı Seçimi: Salonunuza Uygun Oturma Grubu",
    metaTitle: "Koltuk Takımı Seçimi: Köşe Koltuk mu, Üçlü-İkili mi?",
    description: "Yeni ev için koltuk takımı nasıl seçilir? Köşe koltuk, üçlü-ikili-tekli takım ve kanepe seçenekleri; salon ölçüsü, kumaş türleri, renk, oturum konforu ve leke dayanımı.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["koltuk takımı seçimi", "köşe koltuk mu", "salon koltuk takımı", "koltuk kumaşı", "yeni ev koltuk"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Köşe koltuk ve takım seçenekleri, salon ölçüsüne uygunluk, kumaş ve renk seçimi.",
    body: `Koltuk takımı, salonun merkezidir ve evdeki en uzun ömürlü mobilyalardan biridir. Misafir ağırlarken de, akşam birlikte dinlenirken de kullanılır. Seçim yaparken görünüş kadar ölçü, konfor ve dayanıklılık da önemlidir.

## Takım türleri

### Köşe koltuk

L şeklinde, geniş oturma alanı sunan modeldir.

- **Artıları:** Çok kişiyi rahat oturtur, uzanmaya uygundur, modern görünür.
- **Eksileri:** Salonun bir köşesini tamamen kaplar; taşınmada ve farklı evlere uyumda esneklik daha azdır.

### Üçlü, ikili ve tekli takım

Klasik ve esnek bir düzendir.

- **Artıları:** Farklı salon düzenlerine uyarlanabilir; parçalar taşınırken veya yer değiştirirken kolaylık sağlar.
- **Eksileri:** Uzanmak için köşe koltuk kadar rahat değildir.

### Kanepe ve berjer

Küçük evler için bir kanepe ve iki berjer şık ve kompakt bir çözümdür.

### Yataklı koltuk

Misafir odası olmayan evlerde gece misafiri ağırlamak için pratiktir. Açma mekanizmasının kolay ve sağlam olduğundan emin olun.

## Ölçü almak

1. Salonun duvar uzunluklarını ve pencere, kapı, kalorifer konumlarını ölçün.
2. Koltuk ile sehpa arasında rahat geçiş için yeterli boşluk bırakın.
3. Televizyon ile koltuk arasındaki mesafeyi düşünün.
4. Koltuğun eve girebileceğini kontrol edin: kapı genişliği, merdiven ve asansör ölçüleri.

**İpucu:** Koltuğun kapladığı alanı zemine bantla çizerek odada nasıl duracağını önceden görün.

## Kumaş seçimi

- **Kadife:** Zengin ve sıcak görünür; tüy tutabilir.
- **Keten ve keten görünümlü kumaşlar:** Doğal ve ferah; buruşmaya yatkın olabilir.
- **Leke tutmaz kumaşlar:** Çocuklu ve evcil hayvanlı evler için pratiktir.
- **Deri ve suni deri:** Kolay silinir; ancak sıcak havalarda terletebilir.

Kumaş örneğini evinize götürüp gün ışığında ve akşam ışığında görmek renk seçiminde yanılma riskini azaltır.

## Renk seçimi

- Gri, bej ve krem gibi nötr renkler uzun yıllar modası geçmeyen seçimlerdir; kırlent ve halıyla renk katabilirsiniz.
- Koyu renkler lekeyi daha az gösterir ama küçük salonları daraltabilir.
- Halı ve perdeyle uyumu düşünün. Bkz. [Yeni ev halı seçimi](/rehber/yeni-ev-hali-secimi) ve [Yeni ev perde seçimi](/rehber/yeni-ev-perde-secimi).

## Konfor ve dayanıklılık

- Oturum derinliği ve yüksekliğini mağazada birlikte deneyin.
- Sünger yoğunluğu ve iskelet malzemesini sorun; dayanıklılığı doğrudan etkiler.
- Kılıfların çıkarılıp yıkanabilir olması uzun vadede büyük kolaylıktır.
- Garanti süresini ve kapsamını öğrenin.

Diğer mobilyalar için bkz. [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi).`,
    faq: [
      { q: "Köşe koltuk mu, üçlü-ikili takım mı?", a: "Geniş oturma alanı ve uzanma rahatlığı için köşe koltuk, farklı salon düzenlerine uyum ve taşınma esnekliği için üçlü-ikili-tekli takım öne çıkar." },
      { q: "Çocuklu evde hangi koltuk kumaşı seçilmeli?", a: "Leke tutmaz kumaşlar veya kılıfı çıkarılıp yıkanabilen modeller çocuklu ve evcil hayvanlı evler için pratiktir." },
      { q: "Koltuk alırken hangi ölçüler alınmalı?", a: "Salonun duvar uzunlukları, pencere ve kapı konumları, sehpa ile geçiş boşluğu ve koltuğun eve girebilmesi için kapı, merdiven ve asansör ölçüleri alınmalıdır." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["yeni-ev-mobilya-secimi", "yeni-ev-hali-secimi", "yeni-ev-perde-secimi", "yeni-eve-tasinma"],
  },
  {
    slug: "catal-bicak-takimi-secimi",
    title: "Çatal Bıçak Takımı Seçimi: Kaç Parça, Hangi Çelik?",
    metaTitle: "Çatal Bıçak Takımı Seçimi: Kaç Parça, Hangi Çelik?",
    description: "Çeyiz için çatal bıçak takımı nasıl seçilir? Kaç kişilik olmalı, paslanmaz çelik kalitesi, parça listesi, mat ve parlak yüzey, altın renkli takımlar ve bulaşık makinesi bakımı.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["çatal bıçak takımı", "çatal bıçak seti kaç parça", "çeyiz çatal bıçak", "paslanmaz çelik çatal bıçak"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çatal bıçak takımının kişi sayısı, malzeme kalitesi, parça listesi ve bakımı.",
    body: `Çatal bıçak takımı her öğünde kullanılan, sofranın en çok el değen parçasıdır. İyi bir takım elde dengeli durur, kolay paslanmaz ve yıllarca ilk günkü gibi kalır. Çeyiz için seçerken yemek takımınızla aynı kişi sayısını ve stili düşünmek uyumu kolaylaştırır.

## Kaç kişilik olmalı?

- Çeyiz için en yaygın tercih **on iki kişilik** takımdır; yemek takımınızla aynı sayıda olması sofrayı tamamlar. Bkz. [Yemek takımı seçimi](/rehber/yemek-takimi-secimi).
- Günlük kullanım için ayrı, daha sade bir takım ayırmak misafir takımınızı korur.

## Parça listesi

Takımlar genellikle şu parçaları içerir:

- Yemek çatalı, yemek bıçağı, yemek kaşığı
- Tatlı çatalı ve tatlı kaşığı
- Çay kaşığı
- Bazı takımlarda pasta çatalı, servis kaşığı, kepçe ve servis çatalı

"Parça sayısı" yüksek olan takımlarda hangi parçadan kaç adet olduğunu mutlaka kontrol edin.

## Malzeme kalitesi

- **Paslanmaz çelik** en yaygın malzemedir. Çeliğin bileşimi, paslanmaya ve lekelenmeye karşı direnci belirler; satıcıya çelik kalitesini sorun.
- Bıçakların kesici kenarının sağlam ve tırtıklı ya da düz olmasına bakın.
- Ağırlık: Elde hafif bir ağırlık hissi genellikle kaliteli bir takımın göstergesidir; ancak bu kişisel tercihe de bağlıdır.

## Yüzey ve renk

- **Parlak:** Klasik ve şık; parmak izi gösterebilir.
- **Mat (saten):** Modern görünür, çizikleri daha az gösterir.
- **Altın, siyah veya bakır renkli:** Kaplamalı takımlar dekoratiftir; kaplamanın bulaşık makinesine dayanıklı olup olmadığını mutlaka sorun.

## Sofra uyumu

- Yemek takımınızın stili sadeyse, desenli veya renkli bir çatal bıçak sofraya karakter katar.
- Yaldızlı yemek takımlarıyla aynı metal tonunda takım seçmek bütünlük sağlar.

## Bakım

1. Yıkadıktan sonra bekletmeden kurulayın; su lekesi oluşmasını önler.
2. Bulaşık makinesinde tuzlu ve asitli yiyecek artıklarıyla uzun süre bekletmeyin.
3. Kaplamalı takımlarda üreticinin yıkama talimatına uyun.
4. Gümüş takımları diğer metallerden ayrı yıkayın ve saklayın.

Mutfağın diğer parçaları için bkz. [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi) ve [Tencere seti seçimi](/rehber/tencere-seti-secimi).`,
    faq: [
      { q: "Çeyiz için çatal bıçak takımı kaç kişilik olmalı?", a: "En yaygın tercih on iki kişiliktir. Yemek takımınızla aynı kişi sayısında olması sofrayı tamamlar." },
      { q: "Altın renkli çatal bıçak bulaşık makinesinde yıkanır mı?", a: "Kaplamaya göre değişir. Bazı kaplamalar bulaşık makinesine dayanıklı değildir; satın almadan önce üreticinin yıkama talimatını kontrol edin." },
      { q: "Çatal bıçak neden lekelenir?", a: "Bekletilen su, tuzlu ve asitli yiyecek artıkları ve düşük kaliteli çelik lekelenmeye neden olabilir. Yıkadıktan sonra hemen kurulamak lekeleri önler." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["yemek-takimi-secimi", "mutfak-ceyiz-listesi", "tencere-seti-secimi", "cay-ve-kahve-takimi-secimi"],
  },
  {
    slug: "cay-ve-kahve-takimi-secimi",
    title: "Çay ve Kahve Takımı Seçimi: Çeyizin Misafir Ağırlayan Parçaları",
    metaTitle: "Çay ve Kahve Takımı Seçimi: Fincan, Bardak ve Tepsi",
    description: "Çeyiz için çay ve kahve takımı nasıl seçilir? Türk kahvesi fincanı, çay bardağı, çaydanlık, kupa ve tepsi seçimi; kaç kişilik olmalı ve malzeme farkları.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["kahve takımı", "çay takımı", "türk kahvesi fincan takımı", "çeyiz çay bardağı", "çaydanlık seçimi"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Türk kahvesi fincanı, çay bardağı, çaydanlık ve tepsi seçimi; kaç kişilik ve hangi malzemeden?",
    body: `Türk misafirperverliğinin iki temel taşı çay ve kahvedir. Bu yüzden çay ve kahve takımları, çeyizin en sık kullanılan ve en çok göz önünde olan parçaları arasındadır. Kız istemede ikram edilen kahveden yeni evdeki ilk misafire kadar, bu takımlar birçok anıya eşlik eder.

## Türk kahvesi takımı

### Fincan

- **Porselen:** Isıyı iyi korur, ince ve zarif görünür; çeyiz için en yaygın tercihtir.
- **Kemik porselen:** Daha ince ve hafiftir; özel günler için idealdir.
- **Bakır veya gümüş zarflı fincanlar:** Geleneksel ve dekoratif bir görünüm sunar.

### Kaç kişilik?

Altı kişilik takım günlük ve küçük misafirlikler için yeterlidir. Kalabalık aile ziyaretleri için on iki kişilik takım veya iki ayrı altılı takım tercih edilebilir.

### Yanında

- Kahve tepsisi ve su bardakları
- Lokum veya çikolata tabağı
- Cezve (bakır veya çelik) ve gerekirse kahve makinesi. Bkz. [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi).

Kız isteme kahvesi için bkz. [Tuzlu kahve geleneği](/rehber/tuzlu-kahve-gelenegi) ve [Kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## Çay takımı

### Çay bardağı

- **İnce belli bardak:** Klasik ve vazgeçilmez seçimdir. Cam kalitesi ısıya dayanıklılığı belirler.
- **Tabaklar ve kaşıklar:** Bardaklarla uyumlu bir set seçmek sofrayı bütünlüklü gösterir.
- **Kulplu çay bardakları:** Sıcak tutmayı kolaylaştırır; özellikle yaşlı misafirler için pratiktir.

### Çaydanlık

- **Paslanmaz çelik:** Dayanıklı ve uzun ömürlüdür.
- **Emaye ve porselen demlik:** Şık ve dekoratiftir; demin lezzetini koruduğu düşünülür.
- **Elektrikli çay makinesi:** Kalabalık evlerde ve sık misafir ağırlayanlarda zaman kazandırır.

Ocağınıza (özellikle indüksiyon) uyumlu olduğundan emin olun.

## Kupa ve fincanlar

Filtre kahve, bitki çayı ve sıcak içecekler için birkaç kupa ve büyük fincan da günlük kullanımda çok işe yarar.

## Tepsi ve servis

- Çay ve kahve servisi için en az bir büyük ve bir küçük tepsi.
- Tatlı ve kurabiye için servis tabakları.
- Şekerlik ve kaşıklık.

## Seçim ipuçları

1. Yemek takımınızla aynı stil ailesinden seçmek bütünlük sağlar. Bkz. [Yemek takımı seçimi](/rehber/yemek-takimi-secimi).
2. Misafir takımını günlük kullanımdan ayırın.
3. Bulaşık makinesi uygunluğunu sorun; yaldızlı parçalar genellikle elde yıkanmalıdır.
4. Kırılan parçanın tek tek temin edilip edilemeyeceğini öğrenin.

Misafir ağırlama için bkz. [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama).`,
    faq: [
      { q: "Çeyiz için kahve takımı kaç kişilik olmalı?", a: "Altı kişilik takım günlük ve küçük misafirlikler için yeterlidir. Kalabalık aile ziyaretleri için on iki kişilik takım veya iki ayrı altılı takım tercih edilebilir." },
      { q: "Türk kahvesi fincanı hangi malzemeden olmalı?", a: "Porselen ısıyı iyi korur ve en yaygın tercihtir. Kemik porselen daha ince ve zariftir; bakır veya gümüş zarflı fincanlar ise geleneksel bir görünüm sunar." },
      { q: "Yaldızlı fincanlar bulaşık makinesinde yıkanır mı?", a: "Yaldızlı parçalar genellikle bulaşık makinesine uygun değildir ve elde yıkanmalıdır. Üreticinin talimatını kontrol edin." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["yemek-takimi-secimi", "mutfak-ceyiz-listesi", "tuzlu-kahve-gelenegi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "avize-ve-aydinlatma-secimi",
    title: "Avize ve Aydınlatma Seçimi: Yeni Ev İçin Oda Oda Rehber",
    metaTitle: "Avize ve Aydınlatma Seçimi: Yeni Ev İçin Oda Oda Rehber",
    description: "Yeni ev için avize ve aydınlatma nasıl seçilir? Salon, yatak odası, mutfak ve banyo için ışık türleri, avize boyutu, sıcak ve beyaz ışık farkı, tasarruf ve katmanlı aydınlatma.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["avize seçimi", "salon avizesi", "yatak odası aydınlatma", "sıcak beyaz ışık", "yeni ev aydınlatma"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Oda oda aydınlatma önerileri, avize boyutu, ışık rengi ve katmanlı aydınlatma ipuçları.",
    body: `Aydınlatma, bir evin atmosferini en çok değiştiren unsurlardan biridir. Aynı oda, doğru ışıkla sıcak ve davetkâr; yanlış ışıkla soğuk ve yorucu görünebilir. Yeni bir ev kurarken avizeleri yalnızca görünüşüne göre değil, odanın ihtiyacına göre seçmek gerekir.

## Katmanlı aydınlatma

İyi aydınlatılmış bir oda genellikle üç katmandan oluşur:

1. **Genel aydınlatma:** Avize, tavan lambası veya gömme spotlar; odanın tamamını aydınlatır.
2. **Görev aydınlatması:** Okuma lambası, mutfak tezgâh altı ışığı, ayna ışığı; belirli bir iş için.
3. **Dekoratif aydınlatma:** Lambader, abajur, ışık zinciri; atmosfer yaratır.

Tek bir tavan ışığına güvenmek yerine bu katmanları birlikte düşünmek, her duruma uygun bir ortam sağlar.

## Işık rengi

- **Sıcak ışık (sarımsı):** Salon ve yatak odası için rahatlatıcı ve samimi bir ortam oluşturur.
- **Gün ışığı (nötr beyaz):** Mutfak, banyo ve çalışma alanları için net ve ferah.
- **Soğuk beyaz (mavimsi):** Uzun süreli kullanımda yorucu olabilir; dinlenme alanlarında genellikle tercih edilmez.

Aynı odada farklı renklerde ampuller kullanmak dağınık bir görünüm yaratabilir; oda başına tek bir ışık rengi seçin.

## Oda oda öneriler

### Salon

- Avizenin boyutu odaya ve tavan yüksekliğine uygun olmalı; çok büyük avize alçak tavanlı salonu daraltır.
- Yemek masası üzerinde, masanın ortasına hizalı ayrı bir sarkıt avize şık bir çözümdür.
- Okuma köşesi için bir lambader ekleyin.

### Yatak odası

- Yumuşak ve sıcak genel ışık.
- Komodinlerin üzerinde abajur veya duvar apliği; birinin okurken diğerini rahatsız etmemesi için ayrı anahtarlar idealdir.

### Mutfak

- Güçlü ve nötr beyaz genel aydınlatma.
- Tezgâh altı ışıklar, kesme ve hazırlık alanlarını gölgesiz aydınlatır.

### Banyo

- Nem ve suya dayanıklı, bu alan için uygun armatürler seçin.
- Ayna çevresinde yüzü gölgesiz aydınlatan ışık, makyaj ve tıraş için önemlidir.

### Antre ve koridor

- Hareket sensörlü veya kısılabilir ışıklar hem pratik hem tasarrufludur.

## Tasarruf ve pratiklik

- Enerji verimli ampuller uzun vadede elektrik tüketimini azaltır.
- Işık şiddeti ayarlanabilen (dimmer) anahtarlar, akşamları daha yumuşak bir ortam sağlar.
- Akıllı ampuller ve zamanlayıcılar, dışarıdayken evi aydınlatmak için kullanılabilir.

## Montaj ve güvenlik

- Avize montajını ehil bir elektrikçiye yaptırın; özellikle ağır avizelerde tavan bağlantısı önemlidir.
- Taşınmadan önce hangi odalarda tavan bağlantısı olduğunu kontrol edin. Bkz. [Yeni eve taşınma](/rehber/yeni-eve-tasinma).

Evin diğer seçimleri için bkz. [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi) ve [Koltuk takımı seçimi](/rehber/koltuk-takimi-secimi).`,
    faq: [
      { q: "Salon için hangi ışık rengi seçilmeli?", a: "Salon ve yatak odası gibi dinlenme alanlarında sıcak ışık rahatlatıcı ve samimi bir ortam oluşturur. Mutfak ve banyo için nötr beyaz ışık daha uygundur." },
      { q: "Avize boyutu nasıl seçilir?", a: "Avize odanın büyüklüğüne ve tavan yüksekliğine uygun olmalıdır. Çok büyük avize alçak tavanlı odaları daraltır; yemek masası üzerindeki avize masanın ortasına hizalanmalıdır." },
      { q: "Katmanlı aydınlatma nedir?", a: "Genel, görev ve dekoratif aydınlatmanın birlikte kullanılmasıdır. Tek bir tavan ışığı yerine bu katmanlar her duruma uygun bir ortam sağlar." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ses ve ışık sistemleri", href: "/kategori/ses-ve-isik-sistemleri" },
    ],
    related: ["yeni-ev-mobilya-secimi", "koltuk-takimi-secimi", "yeni-ev-perde-secimi", "yeni-eve-tasinma"],
  },
];
