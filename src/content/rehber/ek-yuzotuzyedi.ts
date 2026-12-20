import type { Guide } from "./types";

/** 137. dalga: yeni evde temizlik ve bakım — halı, perde, fırın, kireç, leke, ütü, yatak, koltuk. */
const D = "2026-12-19";

const NOT_TEMIZLIK = "> **Önemli:** Temizlik ürünlerini birbirine karıştırmayın; çamaşır suyu ile asit ya da amonyak içeren ürünlerin karışması zararlı gaz oluşturabilir. Ürün etiketindeki kullanım ve güvenlik talimatlarına, kumaş ya da yüzey üreticisinin bakım önerilerine uyun ve ortamı havalandırın.";

const TEKSTIL = [
  { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];
const ALET = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
];

export const EK_YUZOTUZYEDI: Guide[] = [
  {
    slug: "evde-hali-temizligi",
    title: "Evde Halı Temizliği: Günlük Bakımdan Yıkamaya Rehber",
    metaTitle: "Evde Halı Temizliği Nasıl Yapılır? Pratik Rehber",
    description: "Yeni evde halı temizliği nasıl yapılır? Düzenli süpürme, leke müdahalesi, halı türüne göre bakım, evde yıkama mı halı yıkama firması mı kararı ve kurutma önerileri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["evde halı temizliği", "halı nasıl temizlenir", "halı lekesi çıkarma", "halı yıkama", "halı bakımı"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Halıların uzun ömürlü olması için günlük bakım, leke müdahalesi ve yıkama kararı.",
    body: `Çeyizle gelen ya da yeni eve alınan halılar, doğru bakımla yıllarca ilk günkü görünümünü koruyabilir. Halı temizliği büyük bir yıllık işten çok, küçük ve düzenli alışkanlıklarla kolaylaşır.

## Düzenli süpürme

Halının en büyük düşmanı liflerin arasına yerleşen toz ve kumdur. Yürüdükçe bu parçacıklar lifleri aşındırır. Sık kullanılan alanlardaki halıları haftada birkaç kez, az kullanılan odalardakileri haftada bir süpürmek çoğu ev için yeterlidir. Süpürgeyi önce tüy yönünde, sonra ters yönde gezdirmek dibe inen tozu daha iyi çeker. Saçaklı halılarda saçakları emiş başlığına kaptırmamaya dikkat edin.

## Lekeye hemen müdahale

Dökülen bir sıvıyı ovalamak yerine temiz ve emici bir bezle bastırarak alın. Ovalamak lekeyi yayar ve lifleri bozar. Ardından ılık su ve az miktarda yumuşak deterjanla nemlendirilmiş bir bezle dıştan içe doğru bastırarak çalışın. Kullanacağınız ürünü önce görünmeyen bir köşede deneyin. Sonra temiz suyla nemlendirilmiş bezle kalıntıyı alın ve kuru bezle bastırarak kurulayın.

## Halı türüne göre bakım

Yün ve el dokuması halılar sıcak suya, sert fırçaya ve güçlü kimyasallara hassastır. Makine halıları genellikle daha dayanıklıdır, ancak etiketinde yazan bakım önerisine bakmak gerekir. İpek ve antika halılarda evde müdahaleyi en aza indirip uzman desteği almak daha güvenlidir.

## Evde mi, firmada mı yıkanmalı?

Küçük paspas ve banyo halıları çoğu zaman etiketine uygun olarak çamaşır makinesinde yıkanabilir. Büyük salon halılarını evde yıkamak hem zor hem de kuruma sorunu yaratır; içeride iyi kurumayan halıda koku ve küf oluşabilir. Bu nedenle büyük halılar için halı yıkama firmalarından teklif almak çoğu zaman daha pratiktir. Firma seçerken teslim süresini, halının nasıl kurutulduğunu ve hasar durumunda nasıl bir süreç izlendiğini sorun.

## Kurutma ve havalandırma

Evde nemlendirdiğiniz bir halıyı tamamen kurumadan üzerine mobilya koymayın. Pencereleri açmak ve halının altını havalandırmak kurumayı hızlandırır. Doğrudan güneş ışığı bazı halılarda renk solmasına yol açabilir.

## Uzun ömür için küçük alışkanlıklar

Halıların yönünü yılda birkaç kez çevirmek aşınmayı eşitler. Kapı girişine paspas koymak ve evde ayakkabıyla dolaşmamak içeri giren kumu belirgin biçimde azaltır. Mobilya ayaklarının altına keçe koymak da kalıcı izleri önler.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Halı ne sıklıkla yıkatılmalı?", a: "Kullanım yoğunluğuna, evde evcil hayvan ya da çocuk olup olmamasına göre değişir. Düzenli süpürülen halılar için yıkama sıklığı azalır; halı yıkama firmasının ve halı üreticisinin önerisini dikkate alın." },
      { q: "Halıdaki lekeyi ovalamak doğru mu?", a: "Hayır. Ovalamak lekeyi yayar ve liflere zarar verir. Emici bir bezle bastırarak çalışmak daha doğrudur." },
      { q: "Büyük halıyı evde yıkayabilir miyim?", a: "Mümkün olsa da kurutması zordur ve iyi kurumayan halıda koku oluşabilir. Büyük halılar için çoğu zaman profesyonel yıkama daha pratiktir." },
    ],
    services: TEKSTIL,
    related: ["yeni-ev-hali-secimi", "haftalik-ev-temizligi-plani", "ev-temizlik-malzemeleri-listesi", "buharli-temizleyici-secimi"],
  },
  {
    slug: "perde-yikama-rehberi",
    title: "Perde Yıkama Rehberi: Tül, Fon ve Stor Perde Bakımı",
    metaTitle: "Perde Nasıl Yıkanır? Tül, Fon ve Stor Perde Bakımı",
    description: "Tül perde, fon perde ve stor perde nasıl yıkanır? Etiket okuma, makine ayarı, sararmayı önleme, kırışmadan asma ve perdeleri yıkamadan tazeleme önerileri bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["perde yıkama", "tül perde nasıl yıkanır", "fon perde yıkama", "stor perde temizliği", "tül sararması"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Tül, fon ve stor perdeleri zarar vermeden temizlemek için adım adım öneriler.",
    body: `Perdeler evin en çok toz tutan tekstilleri arasındadır, ama çoğu zaman yalnızca bayram temizliklerinde hatırlanır. Doğru yöntemle yıkandığında hem daha uzun ömürlü olur hem de evdeki tozu azaltır.

## Önce etiketi okuyun

Perdenin dikiş yerindeki bakım etiketi, yıkama sıcaklığını, sıkma uygunluğunu ve ütü ayarını gösterir. Etiket yoksa satın aldığınız yerden kumaş türünü öğrenmeye çalışın. Bilinmeyen kumaşlarda en hassas program ve soğuk su en güvenli başlangıçtır.

## Tül perde

Tüller ince ve hassastır. Asma aparatlarını çıkarın, tülü katlayarak bir yıkama filesine koyun ve makinenin hassas ya da elde yıkama programını seçin. Makineyi tamamen doldurmamak kırışmayı azaltır. Yüksek devirde sıkmak tülde kalıcı kırışıklık bırakabilir, bu yüzden düşük sıkma ya da sıkmasız program tercih edilebilir.

## Sararmayı önlemek

Tüllerin zamanla sararmasının başlıca nedenleri güneş, mutfak buharı ve sigara dumanıdır. Düzenli yıkamak sararmayı geciktirir. Beyazlatıcı ürün kullanacaksanız kumaşa uygun olup olmadığını etiketinden kontrol edin; her ürün her kumaşa uygun değildir.

## Fon perde

Kalın fon perdeler ağırdır ve bazıları astarlıdır. Astarlı, kadife ya da özel dokulu fon perdelerde kuru temizleme daha güvenli olabilir. Makinede yıkanabilen fon perdeleri tek tek yıkayın ve makinenin kapasitesini aşmayın.

## Stor ve jaluzi perde

Stor perdelerin çoğu makinede yıkanmaz. Düzenli olarak yumuşak başlıkla süpürmek ya da nemli bezle silmek yeterlidir. Leke olduğunda üreticinin önerdiği yöntemi kullanın. Mekanizmanın ıslanmamasına dikkat edin.

## Kırışmadan asma

Tülü makineden çıkarır çıkarmaz nemliyken yerine asmak, kendi ağırlığıyla düzleşmesini sağlar ve çoğu zaman ütü ihtiyacını ortadan kaldırır. Altına bir havlu sermek damlayan suyun zemine zarar vermesini önler.

## Yıkamadan tazeleme

İki yıkama arasında perdeleri hafifçe silkelemek, süpürgenin yumuşak başlığıyla tozunu almak ve odayı havalandırmak tozu azaltır. Buharlı temizleyici ya da buharlı ütüyle dikey buhar vermek bazı kumaşlarda kırışıklığı ve kokuyu alır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Tül perde makinede yıkanır mı?", a: "Etiketi izin veriyorsa çoğu tül, yıkama filesinde ve hassas programda makinede yıkanabilir. Düşük sıkma kırışmayı azaltır." },
      { q: "Tül ütülemeden nasıl düzleşir?", a: "Makineden çıkar çıkmaz nemliyken yerine asarsanız kendi ağırlığıyla büyük ölçüde düzleşir." },
      { q: "Stor perde nasıl temizlenir?", a: "Çoğu stor perde yerinde süpürülerek ya da nemli bezle silinerek temizlenir. Üreticinin önerisine uyun ve mekanizmayı ıslatmayın." },
    ],
    services: TEKSTIL,
    related: ["yeni-ev-perde-secimi", "camasir-yikama-rehberi", "haftalik-ev-temizligi-plani", "buharli-temizleyici-secimi"],
  },
  {
    slug: "firin-temizligi-nasil-yapilir",
    title: "Fırın Temizliği Nasıl Yapılır? İç, Cam ve Tel Izgaralar",
    metaTitle: "Fırın Temizliği Nasıl Yapılır? Adım Adım Rehber",
    description: "Yanmış yağ ve kirden kurtulmak için fırın temizliği nasıl yapılır? İç yüzey, fırın camı, tel ızgara ve tepsiler için adımlar, kendi kendini temizleme modları ve önleyici öneriler.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["fırın temizliği", "fırın nasıl temizlenir", "fırın camı temizliği", "fırın teli temizleme", "pirolitik temizleme"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Fırını zarar vermeden temizlemek ve kirlenmesini önlemek için pratik bir rehber.",
    body: `Fırın, mutfakta en hızlı kirlenen ama en geç temizlenen cihazlardan biridir. Biriken yağ hem kötü kokuya hem de pişirme sırasında dumana yol açabilir. Küçük ve düzenli temizlikler, büyük ve yorucu temizlik günlerini azaltır.

## Başlamadan önce

Fırının tamamen soğuduğundan ve mümkünse elektrik bağlantısının kesildiğinden emin olun. Kullanım kılavuzunu açıp iç yüzeyin türüne bakın. Emaye, katalitik ve pirolitik yüzeyler farklı bakım ister. Katalitik panellerde aşındırıcı ürün ve sert sünger kullanmak yüzeye zarar verebilir.

## Tel ızgara ve tepsiler

Izgaraları ve tepsileri çıkarıp ılık sabunlu suda bekletmek yapışmış kiri yumuşatır. Ardından yumuşak bir fırça ya da süngerle temizleyin. Bulaşık makinesine uygun olup olmadıklarını kılavuzdan kontrol edin.

## İç yüzey

Hafif kirlerde ılık su ve bulaşık deterjanıyla nemlendirilmiş bir bez yeterlidir. Yanmış yağlarda, evde sık kullanılan karbonat ve su karışımından yapılan bir macun yüzeye sürülüp bir süre bekletildikten sonra nemli bezle silinebilir. Hazır fırın temizleyicisi kullanacaksanız eldiven takın, ortamı havalandırın ve ürünün sizin fırın yüzeyinize uygun olduğundan emin olun. Isıtıcı rezistanslara ve fan bölümüne ürün sıkmayın.

## Fırın camı

Cam kapaktaki lekeler genellikle iç yüzdedir. Bazı modellerde cam katmanları çıkarılarak arası temizlenebilir; bunu yalnızca kılavuz izin veriyorsa ve anlatılan şekilde yapın. Camı çizmemek için metal kazıyıcı yerine yumuşak sünger tercih edin.

## Kendi kendini temizleme modları

Pirolitik fırınlar yüksek sıcaklıkla kiri küle dönüştürür; işlem bittikten sonra kalan külü nemli bezle silmek yeterlidir. Bu işlem sırasında mutfağı havalandırın ve kılavuzdaki uyarılara uyun. Buharlı temizleme modları ise hafif kirleri yumuşatmaya yöneliktir.

## Kirlenmeyi önlemek

Sulu ve yağlı yemekleri kapaklı kapta ya da fırın torbasında pişirmek sıçramayı azaltır. Alt rafa bir tepsi koymak taşan sıvıyı tutar. Fırın ılıkken hafif kirleri silmek, yağın yanıp kalıcı hale gelmesini önler.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Fırın ne sıklıkla temizlenmeli?", a: "Kullanım sıklığınıza göre değişir. Görünür sıçramaları fırın ılıkken silmek, kapsamlı temizlik ihtiyacını azaltır." },
      { q: "Karbonat her fırında kullanılabilir mi?", a: "Emaye yüzeylerde sık kullanılır, ancak katalitik paneller gibi özel yüzeylerde kılavuza bakmadan uygulamayın." },
      { q: "Pirolitik temizleme güvenli mi?", a: "Üreticinin talimatlarına uygun kullanıldığında bu amaçla tasarlanmıştır. İşlem sırasında mutfağı havalandırın ve kılavuzdaki uyarılara uyun." },
    ],
    services: ALET,
    related: ["firin-ve-ocak-secimi", "firin-kaplari-secimi", "ev-temizlik-malzemeleri-listesi", "kucuk-mutfak-duzenleme"],
  },
  {
    slug: "banyo-kirec-temizligi",
    title: "Banyoda Kireç Temizliği: Armatür, Duşakabin ve Fayans",
    metaTitle: "Banyoda Kireç Nasıl Temizlenir? Pratik Öneriler",
    description: "Banyoda kireç temizliği nasıl yapılır? Armatür, duş başlığı, duşakabin camı, fayans ve derzlerde kireç ve sabun kalıntısını yüzeye zarar vermeden temizleme ve önleme yolları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["banyo kireç temizliği", "duşakabin kireç", "armatür kireç çıkarma", "duş başlığı kireç", "fayans derz temizliği"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Kireçli suyun banyoda bıraktığı izleri temizlemek ve önlemek için öneriler.",
    body: `Kireçli suyun olduğu şehirlerde banyo, birkaç hafta içinde matlaşmış armatürler ve beyaz lekeli camlarla dolabilir. Kireç bir kez kalınlaştığında temizlemesi zorlaşır, bu yüzden düzenli ve hafif müdahale en etkili yöntemdir.

## Kireç neden oluşur?

Sert su buharlaştığında içindeki mineraller yüzeyde kalır. Sabun ve şampuan kalıntısıyla birleşince camda ve fayansta matlık oluşur. Suyun sertliği bölgeden bölgeye değişir; yeni taşındığınız evde bunu birkaç hafta içinde fark edersiniz.

## Armatür ve musluklar

Krom ve parlak yüzeylerde aşındırıcı tozlar ve sert teller çizik bırakır. Sirke ve su karışımına batırılmış bir bezi musluğun üzerine sarıp bir süre bekletmek kireci yumuşatır, ardından yumuşak bezle silip durulayın. Altın rengi, mat siyah ya da özel kaplamalı armatürlerde sirke dahil asidik ürün kullanmadan önce üreticinin önerisine bakın.

## Duş başlığı

Delikleri tıkanan duş başlığı zayıf ve dağınık su akıtır. Başlık sökülebiliyorsa sirkeli suda bir süre bekletip yumuşak bir fırçayla deliklerini temizleyebilirsiniz. Sökülemiyorsa sirkeli suyla doldurulmuş bir poşeti başlığa bağlamak pratik bir yöntemdir.

## Duşakabin camı

Her duştan sonra camı bir silecekle çekmek kireç oluşumunu büyük ölçüde engeller ve en etkili önlemdir. Biriken lekeleri seyreltilmiş sirke ya da cam için uygun kireç çözücüyle temizleyip bol suyla durulayın.

## Fayans ve derzler

Derzler gözenekli olduğundan kiri ve küfü tutar. Yumuşak bir fırça ve uygun bir temizleyiciyle derz yönünde çalışın. Doğal taş, mermer ve traverten yüzeylerde sirke ve asidik ürünler yüzeye zarar verebilir; bu yüzeylerde taşa uygun ürün kullanın.

## Önleme

Banyoyu her kullanımdan sonra havalandırmak, ıslak yüzeyleri kısa bir silmeyle kurulamak ve haftalık hafif bir temizlik yapmak kireci kontrol altında tutar. Bazı evlerde su yumuşatma sistemleri de tercih edilir; ihtiyaç ve uygunluk için bir uzmana danışın.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Sirke her yüzeyde kullanılabilir mi?", a: "Hayır. Mermer, traverten gibi doğal taşlarda ve bazı özel kaplamalı armatürlerde zarar verebilir. Önce üreticinin önerisine bakın." },
      { q: "Duşakabinde kirecin oluşmasını nasıl önlerim?", a: "Her duştan sonra camı bir silecekle çekmek ve banyoyu havalandırmak en etkili ve kolay önlemdir." },
      { q: "Kireç çözücü ile çamaşır suyu birlikte kullanılır mı?", a: "Hayır. Asidik kireç çözücüler ile çamaşır suyunu karıştırmak zararlı gaz oluşturabilir. Ürünleri ayrı ayrı kullanın ve arada bol suyla durulayın." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["banyo-duzenleme", "banyo-ceyiz-listesi", "ev-temizlik-malzemeleri-listesi", "haftalik-ev-temizligi-plani"],
  },
  {
    slug: "kiyafet-lekesi-cikarma",
    title: "Kıyafet Lekesi Çıkarma: Çay, Kahve, Yağ, Ruj ve Fazlası",
    metaTitle: "Kıyafet Lekesi Nasıl Çıkar? Leke Türüne Göre Rehber",
    description: "Çay, kahve, yağ, ruj, fondöten, çimen ve ter lekesi nasıl çıkar? Leke türüne göre ilk müdahale, kumaşı korumak için dikkat edilecekler ve kuru temizlemeye ne zaman gidilmeli.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["kıyafet lekesi çıkarma", "yağ lekesi nasıl çıkar", "çay lekesi çıkarma", "ruj lekesi", "fondöten lekesi"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Günlük hayatta en sık karşılaşılan lekelere doğru ilk müdahale yöntemleri.",
    body: `Lekeyle başa çıkmanın en önemli kuralı hızdır. Kuruyan ve ısıyla sabitlenen leke çok daha zor çıkar. Bu rehber, gelinlikteki lekeler için ayrı rehberimizi tamamlar ve günlük kıyafetlerde en sık karşılaşılan lekelere odaklanır.

## Genel kurallar

Lekeyi ovalamadan, emici bir bezle bastırarak fazlasını alın. Kumaşın tersinden soğuk su akıtmak lekeyi liflerden dışarı iter. Leke tamamen çıktığından emin olmadan kurutma makinesine atmayın ve ütülemeyin, çünkü ısı lekeyi kalıcı hale getirebilir. Her ürünü önce kumaşın görünmeyen bir yerinde deneyin ve bakım etiketine uyun.

## Çay ve kahve

Hemen soğuk suyla durulayın. Ardından az miktarda sıvı deterjanı lekeye yedirip bir süre bekletin ve etiketteki sıcaklıkta yıkayın. Sütlü kahvede protein de olduğundan sıcak suyla başlamamak gerekir.

## Yağ lekesi

Önce fazla yağı bir kağıt havluyla bastırarak alın. Mısır nişastası ya da talk pudrası gibi emici bir toz serpip bir süre bekletmek yağı çeker. Toz fırçalandıktan sonra bulaşık deterjanı gibi yağ çözücü bir ürünle lekeyi nazikçe işleyin ve yıkayın.

## Ruj ve fondöten

Makyaj ürünleri yağ ve pigment içerir. Fazlasını kenardan kazıyarak alın, ovalamayın. Makyaj temizleme suyu ya da sıvı deterjanla bastırarak çalışın. Düğün ve davetlerde yakada kalan fondöten izleri için bu yöntem işe yarar.

## Çimen ve toprak

Kır düğünü ve dış çekimlerden sonra sık görülür. Toprağı önce kurumaya bırakıp fırçalayın, ardından deterjanla ön işlem yapıp yıkayın. Çimen lekesinde enzimli deterjanlar etkili olabilir.

## Ter ve deodorant izi

Beyaz kıyafetlerde koltuk altı sararması ve koyu kıyafetlerde beyaz deodorant izi sık görülür. Yıkamadan önce sıvı deterjanla ön işlem yapmak ve kıyafeti uzun süre kirli bekletmemek faydalıdır.

## Ne zaman kuru temizlemeye gidilmeli?

İpek, yün, kadife, işlemeli ya da "kuru temizleme" etiketli kıyafetlerde evde müdahaleyi bastırarak fazlasını almakla sınırlayın. Kuru temizlemeciye lekenin ne olduğunu ve ne zaman oluştuğunu söylemek doğru işlemi seçmelerine yardımcı olur.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Lekeye sıcak su mu soğuk su mu?", a: "Çoğu lekede soğuk suyla başlamak daha güvenlidir. Sıcak su özellikle kan, süt ve yumurta gibi protein içeren lekeleri sabitleyebilir." },
      { q: "Lekeli kıyafeti ütüleyebilir miyim?", a: "Leke tamamen çıkmadan ütülemeyin ve kurutma makinesine atmayın. Isı lekeyi kalıcı hale getirebilir." },
      { q: "Gelinlikteki leke için de aynı yöntemler geçerli mi?", a: "Hayır. Gelinlik kumaşları hassastır; gelinlik lekeleri için ayrı rehberimize bakın ve uzman temizleme desteği alın." },
    ],
    services: TEKSTIL,
    related: ["gelinlik-lekesi-cikarma", "camasir-yikama-rehberi", "camasir-makinesi-secimi", "ev-temizlik-malzemeleri-listesi"],
  },
  {
    slug: "gomlek-utuleme-teknigi",
    title: "Gömlek Ütüleme Tekniği: Adım Adım Kırışıksız Sonuç",
    metaTitle: "Gömlek Nasıl Ütülenir? Adım Adım Ütüleme Rehberi",
    description: "Gömlek nasıl ütülenir? Doğru sıra, kumaşa göre ütü ayarı, yaka ve manşet püf noktaları, pantolon ütüleme ve ütü yükünü azaltan yıkama ve asma alışkanlıkları bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["gömlek ütüleme", "gömlek nasıl ütülenir", "pantolon ütüleme", "ütü ayarı", "kırışıksız ütü"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Gömleği ve pantolonu kısa sürede, kırışıksız ütülemek için sıra ve teknikler.",
    body: `Ütü, yeni evde paylaşılması gereken işlerden biridir ve doğru teknikle çok daha kısa sürer. Bu rehber, ütü seçimi yazımızdan sonra gelen adımı, yani ütüyü verimli kullanmayı anlatır.

## Ütü ayarını kumaşa göre seçin

Etiketteki ütü simgesindeki nokta sayısı sıcaklık seviyesini gösterir. Sentetik ve karışık kumaşlar düşük, pamuk orta ile yüksek, keten yüksek ısı ister. Emin değilseniz düşük ısıyla başlayıp kumaşın tepkisine göre artırın. Hassas ve koyu kumaşları tersinden ütülemek parlama izini önler.

## Gömleği hafif nemli ütüleyin

Tamamen kurumuş gömlek zor düzleşir. Kurutmadan biraz nemli çıkarılan ya da bir sprey şişesiyle hafifçe nemlendirilen gömlek çok daha kolay ütülenir. Buharlı ütüde buhar ayarı da aynı işi görür.

## Doğru sıra

Önce yakayı içten dışa, uçlardan ortaya doğru ütüleyin. Ardından manşetleri, sonra kolları ütüleyin. Kolu dikiş çizgisinden düz yatırmak düzgün bir kat sağlar. Daha sonra omuz bölümünü masanın sivri ucuna geçirerek ütüleyin. En son ön ve arka gövdeye geçin. Düğme aralarında ütünün ucunu kullanın, düğmelerin üzerinden geçmeyin.

## Asma ve katlama

Ütülenen gömleği hemen askıya asıp en üst düğmeyi iliklemek şeklini korur. Ilık gömleği hemen dolaba sıkıştırmak yeni kırışıklık oluşturur; birkaç dakika açıkta bekletin.

## Pantolon

Kumaş pantolonu ütülerken önce cep astarlarını ve bel kısmını, ardından paçaları dikiş çizgilerini üst üste getirerek ütüleyin. Ön çizgi isteniyorsa araya ince bir bez koymak parlamayı önler.

## Ütü yükünü azaltmak

Çamaşırları makinede uzun süre bekletmemek, yıkama biter bitmez silkeleyip askıda kurutmak ve kurutma makinesinde aşırı kurutmamak ütü ihtiyacını belirgin biçimde azaltır. Kırışmaz ya da kolay ütü etiketli gömlekler de iş yoğunluğu olan çiftler için pratik bir tercihtir.

## Güvenlik

Ütüyü prizdeyken başından ayrılmayın, kullanımdan sonra soğumaya bırakıp çocukların ve evcil hayvanların ulaşamayacağı bir yerde saklayın. Kablonun hasar görmediğini düzenli olarak kontrol edin.`,
    faq: [
      { q: "Gömlek ütülemeye nereden başlanır?", a: "Yaka ile başlamak, sonra manşet ve kollara, ardından omuz ve gövdeye geçmek en düzenli sonucu verir." },
      { q: "Ütü parlama izi nasıl önlenir?", a: "Koyu ve hassas kumaşları tersinden ütüleyin ya da kumaşla ütü arasına ince bir bez koyun." },
      { q: "Ütü ihtiyacını nasıl azaltabilirim?", a: "Çamaşırları makinede bekletmeden çıkarıp silkeleyerek askıda kurutmak ve aşırı kurutmamak ütü işini azaltır." },
    ],
    services: ALET,
    related: ["utu-secimi", "camasir-yikama-rehberi", "evlilikte-ev-isleri-paylasimi", "kiyafet-dolabi-duzenleme"],
  },
  {
    slug: "yatak-ve-yastik-temizligi",
    title: "Yatak ve Yastık Temizliği: Hijyenik Bir Yatak Odası",
    metaTitle: "Yatak ve Yastık Nasıl Temizlenir? Bakım Rehberi",
    description: "Yatak ve yastık nasıl temizlenir? Yatak koruyucu, havalandırma, yatak çevirme, leke müdahalesi, yastık ve yorgan yıkama ile çeyizden gelen ürünlerin uzun ömürlü kullanımı.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yatak temizliği", "yastık yıkama", "yorgan yıkama", "yatak koruyucu", "yatak nasıl temizlenir"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yatak, yastık ve yorganları hijyenik ve uzun ömürlü tutmak için bakım alışkanlıkları.",
    body: `Yatak ve yastık, evde her gün kullandığımız ama en az temizlediğimiz ürünlerdendir. Çeyizle gelen yorgan, yastık ve nevresimler doğru bakımla uzun yıllar kullanılabilir.

## Yatak koruyucu ile başlayın

Yatak koruyucu, yatağı terden, dökülen sıvılardan ve tozdan koruyan en kolay önlemdir. Koruyucuyu çarşaflarla birlikte düzenli olarak yıkamak, yatağın kendisini yıkamak zorunda kalmamanızı sağlar. Sıvı geçirmez modeller özellikle yeni yataklarda tercih edilir.

## Havalandırma

Sabah kalkar kalkmaz yatağı toplamak yerine örtüyü açıp odayı bir süre havalandırmak, gece biriken nemin uçmasını sağlar. Mevsim değişimlerinde yatağı ve yorganları güneş almayan ama havadar bir ortamda havalandırmak tazelik verir.

## Yatağı çevirmek

Birçok yatak, yerleşik çökmeleri önlemek için belirli aralıklarla baş ve ayak yönü değiştirilerek çevrilir. Bazı yataklar çift taraflı, bazıları tek taraflıdır; çevirme yöntemi için yatağın kullanım kılavuzuna bakın.

## Yatak yüzeyi temizliği

Yatağın yüzeyini süpürgenin döşeme başlığıyla süpürmek tozu ve ölü deri parçacıklarını azaltır. Lekeye ovalamadan, az nemli bir bez ve yumuşak bir temizleyiciyle bastırarak müdahale edin; yatağı ıslatmayın, çünkü içeri işleyen nem kuruması zor sorunlara yol açabilir. Kokuyu azaltmak için bazı evlerde yüzeye karbonat serpip bir süre bekletip süpürme yöntemi kullanılır.

## Yastık ve yorgan yıkama

Elyaf yastık ve yorganların çoğu etiketine uygunsa makinede yıkanabilir; ancak büyük yorganlar ev tipi makinelerin kapasitesini aşabilir. Kaz tüyü ve yün ürünler daha hassastır ve çoğu zaman özel yıkama gerektirir. Yıkanan ürünü tamamen kurutmadan kullanmayın; içi nemli kalan yastık koku yapabilir. Kurutma makinesine uygunsa birkaç temiz tenis topu ya da kurutma topu dolgunun topaklanmasını azaltabilir.

## Ne zaman yenilemeli?

Katlandığında eski haline dönmeyen, topaklanan ya da kokusu giderilemeyen yastıklar yenileme sinyali verir. Yatak için de belirgin çökme ve sabah ağrıyla uyanma bir uzmana ya da satıcıya danışma nedenidir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Yatak koruyucu gerekli mi?", a: "Zorunlu değildir, ama yatağı leke ve terden koruyarak yatağın kendisini temizleme ihtiyacını büyük ölçüde azaltır." },
      { q: "Yastık makinede yıkanır mı?", a: "Elyaf yastıkların çoğu etiketine uygunsa yıkanabilir. Kaz tüyü ve yün ürünler için etiketteki talimata ya da profesyonel yıkamaya başvurun." },
      { q: "Yatak ne zaman çevrilmeli?", a: "Yatağın türüne göre değişir. Çift taraflı ve tek taraflı yatakların çevirme yöntemi farklıdır; kullanım kılavuzuna bakın." },
    ],
    services: TEKSTIL,
    related: ["yatak-secimi", "yatak-odasi-takimi-secimi", "yatak-odasi-ceyiz-listesi", "yatak-ortusu-secimi"],
  },
  {
    slug: "koltuk-ve-kanepe-temizligi",
    title: "Koltuk ve Kanepe Temizliği: Kumaş, Deri ve Kadife",
    metaTitle: "Koltuk Nasıl Temizlenir? Kumaş, Deri, Kadife Bakımı",
    description: "Koltuk ve kanepe nasıl temizlenir? Etiket kodları, kumaş, deri ve kadife döşemede leke müdahalesi, düzenli bakım, koltuk yıkama hizmeti ve döşemeyi koruma önerileri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["koltuk temizliği", "kanepe nasıl temizlenir", "deri koltuk bakımı", "kadife koltuk temizliği", "koltuk yıkama"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evin koltuk takımını leke ve aşınmadan korumak için temizlik ve bakım rehberi.",
    body: `Koltuk takımı, yeni evin en görünür ve çoğu zaman en büyük yatırımlarından biridir. Döşemenin türüne uygun bakım yapılmadığında kısa sürede lekelenebilir, solabilir ya da tüylenebilir.

## Önce etiket ve kılavuz

Birçok koltuk ve kanepenin altında ya da minder fermuarının yanında bir bakım etiketi bulunur. Bu etiketler kumaşın suyla mı, yalnızca kuru yöntemle mi temizlenebileceğini gösterir. Satın aldığınız mağazadan döşemenin bakım talimatını istemek, ilk lekede doğru adımı atmanızı sağlar.

## Düzenli bakım

Koltuğu haftada bir süpürgenin döşeme başlığıyla süpürmek, minderlerin arasında biriken kırıntıları ve tozu temizler. Minderleri ters çevirip yer değiştirmek aşınmayı ve çökmeyi eşitler. Doğrudan güneş alan koltuklarda renk solması olabileceğinden perde ya da yer değişikliği düşünülebilir.

## Kumaş döşeme

Dökülen sıvıyı hemen emici bir bezle bastırarak alın. Etiket suyla temizlemeye izin veriyorsa az nemli bir bez ve yumuşak bir temizleyiciyle dıştan içe bastırarak çalışın. Kumaşı ıslatmayın; süngere işleyen nem koku ve iz bırakabilir. Minder kılıfları çıkıyor olsa bile her kılıf makinede yıkanmaz; çekme ve renk farkı olabileceği için etikete bakın.

## Deri koltuk

Deri yüzeyi kuru ya da az nemli yumuşak bir bezle silmek düzenli bakım için yeterlidir. Deri için üretilmiş temizleyici ve bakım ürünleri, yüzeyin kurumasını ve çatlamasını önlemeye yardımcı olur. Alkollü ve aşındırıcı ürünler deriye zarar verebilir. Deri koltukları ısıtıcı ve sobaya yakın koymamak da önemlidir.

## Kadife koltuk

Kadife, tüy yönüne hassastır. Yumuşak bir fırçayla tüy yönünde fırçalamak görünümünü tazeler. Lekelere bastırarak müdahale edin, ovalamayın. Buharlı ütüyle uzaktan buhar vermek bazı kadifelerde ezilmiş tüyleri kaldırır; önce görünmeyen bir yerde deneyin.

## Koltuk yıkama hizmeti

Yoğun kir, koku ya da büyük lekelerde koltuk yıkama hizmeti veren firmalardan destek almak, döşemeye zarar verme riskini azaltır. Firmaya döşemenin türünü ve etiket bilgisini iletin, kuruma süresini sorun.

## Döşemeyi korumak

Yıkanabilir koltuk örtüleri ve şallar, özellikle evcil hayvan ya da çocuk olan evlerde koltuğu korur. Koltukta yemek yemeyi sınırlamak da en basit ama en etkili önlemdir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Koltuk minder kılıfları makinede yıkanır mı?", a: "Her kılıf yıkanmaz. Çekme ve renk farkı oluşabileceği için önce etikete ve üreticinin talimatına bakın." },
      { q: "Deri koltuk neyle temizlenir?", a: "Yumuşak ve hafif nemli bir bez düzenli bakım için yeterlidir. Daha kapsamlı temizlik için deriye uygun ürünler kullanın; alkollü ürünlerden kaçının." },
      { q: "Koltuk yıkama firması ne zaman çağrılmalı?", a: "Yoğun kir, giderilemeyen koku ya da büyük lekelerde profesyonel destek, döşemeye zarar verme riskini azaltır." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["kucuk-salon-duzenleme", "haftalik-ev-temizligi-plani", "evde-hali-temizligi", "buharli-temizleyici-secimi"],
  },
];
