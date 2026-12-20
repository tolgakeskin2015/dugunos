import type { Guide } from "./types";

/** 153. dalga: yeni evde temizlik 2 — bulaşık ve çamaşır makinesi, buzdolabı, mikrodalga, çaydanlık kireci, cam, lavabo, gümüş ve bakır. */
const D = "2026-12-19";

const NOT_TEMIZLIK = "> **Önemli:** Temizlik ürünlerini birbirine karıştırmayın; çamaşır suyu ile asit ya da amonyak içeren ürünlerin karışması zararlı gaz oluşturabilir. Ürün etiketindeki kullanım ve güvenlik talimatlarına, kumaş ya da yüzey üreticisinin bakım önerilerine uyun ve ortamı havalandırın.";

const BEYAZ = [
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];

export const EK_YUZELLIUC: Guide[] = [
  {
    slug: "bulasik-makinesi-temizligi",
    title: "Bulaşık Makinesi Temizliği: Filtre, Kol ve Koku Giderme",
    metaTitle: "Bulaşık Makinesi Temizliği Nasıl Yapılır? Adım Adım",
    description: "Bulaşık makinesi nasıl temizlenir? Filtre temizliği, püskürtme kolları, conta bakımı, kötü koku ve kireç için düzenli bakım adımları.",
    audience: "cift",
    keywords: ["bulaşık makinesi temizliği", "bulaşık makinesi filtresi", "bulaşık makinesi koku", "bulaşık makinesi kireç", "makine bakımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Bulaşıklarınız pırıl pırıl çıksın diye makinenin kendisine de bakım yapın.",
    body: `Bulaşık makinesi her gün bulaşıkları temizler ama kendisi de zamanla yemek artığı, yağ ve kireç biriktirir. Bulaşıkların lekeli çıkması, kötü koku ya da suyun tabanda kalması çoğu zaman bakım ihtiyacının işaretidir. Yeni evde ilk aylardan düzenli bir bakım alışkanlığı edinmek makinenin ömrünü uzatır.

## Filtre temizliği

Filtre, makinenin en sık bakım isteyen parçasıdır. Alt sepeti çıkarın, tabandaki filtreyi kullanma kılavuzundaki yöne çevirerek yerinden alın. Akan suyun altında yumuşak bir fırça ile yemek artıklarını ve yağı temizleyin. Yağlı birikintiler için ılık sabunlu su kullanabilirsiniz. Filtreyi yerine oturduğundan emin olarak takın; yanlış takılan filtre makineye zarar verebilir.

## Püskürtme kolları

Kolların üzerindeki küçük delikler zamanla kireç ya da artıkla tıkanır. Kolları kılavuzdaki gibi çıkarın, delikleri kürdan ya da ince bir telle açın ve suyla durulayın. Kolların serbestçe döndüğünü kontrol edin.

## Conta ve kapak kenarları

Kapak contası, kirin ve nemin en çok biriktiği yerdir. Nemli bir bezle contanın kıvrımlarını silin. Kapağın alt kenarı ve deterjan haznesinin çevresi de unutulmamalıdır.

## Koku ve kireç için bakım yıkaması

Makine boşken, üreticinin önerdiği bakım ürünüyle ya da kılavuz izin veriyorsa üst sepete yerleştirilen bir kâse beyaz sirkeyle en sıcak programı çalıştırabilirsiniz. Ardından tabana serpilen az miktarda karbonatla kısa bir program kokuyu azaltır. Sirke ve karbonatı aynı programda birlikte kullanmayın; birbirlerinin etkisini azaltırlar.

## Günlük alışkanlıklar

- Tabakları makineye koymadan önce büyük artıkları çöpe sıyırın.
- Tuz ve parlatıcı haznelerini makine uyarı verdiğinde doldurun; suyunuz sertse bu daha da önemlidir.
- Programdan sonra kapağı bir süre aralık bırakarak nemin çıkmasını sağlayın.

## Ne sıklıkla?

Filtreyi düzenli aralıklarla, bakım yıkamasını ise kullanım yoğunluğunuza göre daha seyrek yapın. Kesin süreler için makinenizin kılavuzuna bakın.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Bulaşık makinesi neden kötü kokar?", a: "Filtrede biriken yemek artıkları ve kapak contasındaki nem en yaygın nedenlerdir. Filtreyi temizlemek ve kapağı aralık bırakmak çoğu zaman sorunu giderir." },
      { q: "Bulaşıklar neden beyaz lekeli çıkar?", a: "Genellikle sert su ve kireçten kaynaklanır. Tuz ve parlatıcı seviyelerini kontrol edin, gerekirse su sertliği ayarını kılavuza göre yapın." },
      { q: "Sirke makineye zarar verir mi?", a: "Bazı üreticiler sirke kullanımını önermez. Kılavuzunuzu kontrol edin; emin değilseniz üreticinin önerdiği bakım ürününü kullanın." },
    ],
    services: BEYAZ,
    related: ["bulasik-makinesi-secimi", "haftalik-ev-temizligi-plani", "ev-temizlik-malzemeleri-listesi"],
  },
  {
    slug: "camasir-makinesi-temizligi",
    title: "Çamaşır Makinesi Temizliği: Koku, Küf ve Kireç Bakımı",
    metaTitle: "Çamaşır Makinesi Temizliği: Conta, Filtre ve Hazne",
    description: "Çamaşır makinesi nasıl temizlenir? Conta küfü, deterjan haznesi, pompa filtresi, tambur temizleme programı ve kötü kokuyu önleme ipuçları.",
    audience: "cift",
    keywords: ["çamaşır makinesi temizliği", "çamaşır makinesi koku", "çamaşır makinesi conta küf", "çamaşır makinesi filtresi", "tambur temizleme"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Temiz çamaşır için önce temiz bir makine: conta, hazne ve filtre bakımı.",
    body: `Çamaşırlar yıkandığı hâlde rutubet kokuyorsa, sorun büyük olasılıkla makinenin kendisindedir. Kapak contasında biriken su, deterjan artıkları ve tüyler zamanla küf ve koku oluşturur. Düzenli bakım hem çamaşırların kokusunu hem de makinenin performansını korur.

## Kapak contası

Önden yüklemeli makinelerde contanın kıvrımları suyun ve tüylerin biriktiği yerdir. Contayı parmaklarınızla açarak nemli bir bezle silin, içindeki tüy, bozuk para ve küçük eşyaları çıkarın. Kararmış küf lekeleri için üreticinin önerdiği ürünü kullanın. Her yıkamadan sonra contayı kuru bir bezle silmek küf oluşumunu büyük ölçüde azaltır.

## Deterjan haznesi

Hazne genellikle çekilerek çıkarılabilir. Ilık suyun altında yumuşak bir fırçayla deterjan ve yumuşatıcı birikintilerini temizleyin. Haznenin yerleştiği boşluğun iç tavanını da silmeyi unutmayın; burası küfün sık görüldüğü bir noktadır.

## Pompa filtresi

Makinenin ön alt kısmındaki küçük kapağın arkasında pompa filtresi bulunur. Altına bir kap ve bez koyun; filtreyi açtığınızda bir miktar su gelecektir. Filtreyi çıkarıp tüy ve küçük eşyalardan temizleyin, yerine sıkıca takın. Bu işlemi kılavuzda belirtilen aralıklarla yapın.

## Tambur temizleme programı

Birçok makinede tambur temizleme programı bulunur. Makine boşken bu programı ya da en sıcak programı üreticinin önerdiği temizlik ürünüyle çalıştırın. Programdan sonra kapağı ve hazneyi açık bırakarak kurumasını sağlayın.

## Kokuyu önleyen alışkanlıklar

- Yıkama bittiğinde çamaşırları makinede bekletmeyin.
- Kapağı ve deterjan haznesini kullanım dışında aralık bırakın.
- Deterjanı ölçülü kullanın; fazlası artık bırakır.
- Ara sıra yüksek sıcaklıkta bir yıkama yapmak, düşük sıcaklıkta biriken kalıntıları temizler.

## Kireç

Suyunuz sertse rezistansta kireç birikebilir. Üreticinin önerdiği kireç önleyici ürünler ya da bakım programları kullanılabilir. Makineye uygun olmayan ürünler contaya zarar verebileceği için etiketi mutlaka okuyun.

## Bakım takvimi önerisi

Contayı her yıkamadan sonra kurulamak, hazneyi ve pompa filtresini düzenli aralıklarla temizlemek ve tambur bakımını daha seyrek yapmak pratik bir düzen oluşturur. Bu işleri ev bakım takviminize eklerseniz unutmazsınız. Makine garantideyse, kullanıcının yapabileceği bakım adımlarını kılavuzdan kontrol edin; servis gerektiren işlemleri kendiniz yapmayın.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Çamaşır makinesi neden rutubet kokar?", a: "Contada ve haznede kalan nem ile deterjan artıkları küf oluşturur. Kapağı aralık bırakmak ve contayı kurulamak en etkili önlemdir." },
      { q: "Pompa filtresi ne sıklıkla temizlenmeli?", a: "Üreticiye göre değişir; kullanım kılavuzunda belirtilir. Su tahliyesinde yavaşlama fark ederseniz hemen kontrol edin." },
      { q: "Conta küfü tamamen geçer mi?", a: "Yüzeysel küf temizlenebilir. Contanın içine işlemiş koyu lekeler kalıcı olabilir; bu durumda servis ile conta değişimi konuşulabilir." },
    ],
    services: BEYAZ,
    related: ["camasir-makinesi-secimi", "camasir-yikama-rehberi", "yeni-evde-nem-ve-kuf"],
  },
  {
    slug: "buzdolabi-temizligi",
    title: "Buzdolabı Temizliği: Raf, Conta ve Koku Giderme Rehberi",
    metaTitle: "Buzdolabı Temizliği Nasıl Yapılır? Koku ve Leke Giderme",
    description: "Buzdolabı nasıl temizlenir? Boşaltma sırası, raf ve çekmece temizliği, conta bakımı, kötü kokuyu gidermek ve arka ızgaranın tozunu almak.",
    audience: "cift",
    keywords: ["buzdolabı temizliği", "buzdolabı koku giderme", "buzdolabı conta temizliği", "buzdolabı rafları", "mutfak temizliği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kokusuz ve düzenli bir buzdolabı için adım adım temizlik rehberi.",
    body: `Buzdolabı mutfağın en çok açılıp kapanan cihazıdır ve dökülen sıvılar, unutulan yiyecekler zamanla kokuya yol açar. Düzenli bir temizlik hem hijyen hem de cihazın verimli çalışması için önemlidir. Düzenleme önerileri için ayrı rehberimize bakabilirsiniz; burada temizliğe odaklanıyoruz.

## Hazırlık

Temizliği alışveriş öncesine, dolabın en boş olduğu güne planlayın. Çabuk bozulan yiyecekleri soğutma çantasına alın. Son kullanma tarihi geçmiş ürünleri ayıklayın. Elektrik çarpması riskine karşı ve enerji tasarrufu için kılavuz öneriyorsa cihazın fişini çekin.

## Raflar ve çekmeceler

Cam raflar ve sebzelikleri çıkarın. Soğuk cam rafları doğrudan sıcak suyla yıkamayın; ani ısı farkı camı çatlatabilir, önce oda sıcaklığına gelmelerini bekleyin. Ilık su ve az bulaşık deterjanıyla yıkayıp iyice kurulayın.

## İç yüzeyler

İç duvarları ılık su ve bir miktar karbonat karışımıyla silin. Bu hem temizler hem de kokuyu azaltır. Arka duvardaki su tahliye deliğini kontrol edin; tıkanmışsa üreticinin önerdiği şekilde açın, aksi hâlde dolabın tabanında su birikebilir.

## Kapı contası

Conta kıvrımlarında kir ve küf birikebilir. Yumuşak bir bez ya da eski bir diş fırçasıyla temizleyin. Contanın sıkı kapanıp kapanmadığını kontrol etmek için kapıyı bir kâğıt sıkıştırarak kapatın; kâğıt kolayca kayıyorsa conta değişimi gerekebilir.

## Koku giderme

Ağzı açık bir kap içinde karbonat ya da kahve telvesini bir rafa koymak kokuyu emer. Kokunun asıl kaynağını bulmak önemlidir: dökülmüş bir sıvı, unutulmuş bir yiyecek ya da tıkalı tahliye deliği çoğu zaman sebeptir.

## Arka ızgara ve alt kısım

Bazı modellerde arka ya da alt ızgarada toz birikir ve cihazın verimini düşürür. Fişi çekili durumda, kılavuzdaki uyarılara dikkat ederek elektrik süpürgesinin fırça ucuyla tozu alın.

## Düzenli alışkanlıklar

- Dökülenleri hemen silin.
- Haftada bir kısa bir ayıklama yapın.
- Yiyecekleri kapalı kaplarda saklayın.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Buzdolabı ne sıklıkla temizlenmeli?", a: "Dökülenler hemen silinmeli, kapsamlı temizlik ise ihtiyaca göre düzenli aralıklarla yapılmalıdır. Kötü koku fark ettiğinizde beklemeyin." },
      { q: "Buzdolabı kokusu nasıl geçer?", a: "Önce kaynağını bulun. Ardından iç yüzeyleri karbonatlı suyla silin ve bir kap karbonatı rafta bırakın." },
      { q: "Buzdolabında hangi temizlik ürünü kullanılır?", a: "Yiyeceklerle temas eden yüzeyler için ılık su, az bulaşık deterjanı ve karbonat yeterlidir. Güçlü kokulu kimyasallardan kaçının." },
    ],
    services: BEYAZ,
    related: ["buzdolabi-duzenleme", "buzdolabi-secimi", "haftalik-ev-temizligi-plani"],
  },
  {
    slug: "mikrodalga-temizligi",
    title: "Mikrodalga Temizliği: Buharla Kolay Yağ ve Koku Giderme",
    metaTitle: "Mikrodalga Fırın Temizliği: Limon ve Buhar Yöntemi",
    description: "Mikrodalga fırın nasıl temizlenir? Limonlu ve sirkeli buhar yöntemi, döner tabla, kapak ve iç tavan temizliği, kokuyu gidermek için ipuçları.",
    audience: "cift",
    keywords: ["mikrodalga temizliği", "mikrodalga nasıl temizlenir", "mikrodalga koku", "limonlu buhar", "mutfak temizliği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Birkaç dakikada pırıl pırıl bir mikrodalga için buhar yöntemi.",
    body: `Mikrodalga fırında ısıtılan yemeklerin sıçrattığı yağ ve sos, zamanla iç yüzeylere yapışır ve koku yapar. Neyse ki mikrodalga, en kolay temizlenen mutfak aletlerinden biridir; çoğu zaman buhar yöntemi yeterli olur.

## Buhar yöntemi

1. Mikrodalgaya uygun bir kâseye bir su bardağı su koyun.
2. İçine yarım limonun suyunu sıkın ve kabuğunu da atın. Limon yerine bir yemek kaşığı beyaz sirke de kullanabilirsiniz.
3. Kâseyi mikrodalgaya koyun ve su kaynayıp buhar çıkana kadar çalıştırın.
4. Kapağı açmadan birkaç dakika bekleyin; buhar yapışmış lekeleri yumuşatır.
5. Kâseyi dikkatle çıkarın, sıcak olabilir. İç yüzeyleri, tavanı ve kapağın iç kısmını yumuşak bir bezle silin.

Suyun aşırı kaynayıp taşmasını önlemek için kâseye tahta bir kaşık koyabilirsiniz.

## Döner tabla ve halka

Cam tablayı ve altındaki tekerlekli halkayı çıkarın. Ilık sabunlu suyla yıkayıp kurulayın. Tabla soğuksa sıcak suyla yıkamayın; çatlayabilir.

## Kapak ve dış yüzey

Kapağın camı ve kenarlarındaki birikintiler için nemli bezle silin. Kontrol panelini fazla ıslatmadan, hafif nemli bir bezle temizleyin. Paslanmaz çelik yüzeylerde üreticinin önerdiği temizlik ürününü kullanın.

## İnatçı lekeler

Buhar yönteminden sonra kalan lekeler için karbonat ve suyla hazırladığınız macunu yumuşak bir süngerle sürün, kısa süre bekletip silin. Çelik yün ya da sert ovma süngeri kullanmayın; iç kaplamaya zarar verebilir.

## Koku giderme

Balık ya da baharatlı yemeklerden sonra kalan kokular için limonlu buhar yöntemini tekrarlayın. Kapağı bir süre açık bırakmak da kokunun dağılmasına yardımcı olur.

## Kaçınılması gerekenler

- Metal kap ya da alüminyum folyo kullanmayın.
- Mikrodalgayı boş çalıştırmayın.
- Temizliği cihaz soğukken ve fişi çekiliyken yapın; buhar yönteminde ise yalnızca kâse içindeki suyu ısıtın.

## Ne sıklıkla temizlemeli?

Sıçrayan yemekleri o gün içinde silmek, kapsamlı temizlik ihtiyacını büyük ölçüde azaltır. Yemekleri ısıtırken mikrodalgaya uygun bir kapak kullanmak da sıçramayı önler. Haftalık temizlik planınıza kısa bir buhar temizliği eklemek, mikrodalganızı her zaman kokusuz tutar.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Mikrodalga limonla nasıl temizlenir?", a: "Bir kâse suya limon sıkıp mikrodalgada buhar çıkana kadar ısıtın, birkaç dakika bekletin ve yumuşayan lekeleri bezle silin." },
      { q: "Mikrodalgadaki yanık kokusu nasıl geçer?", a: "Limonlu ya da sirkeli buhar yöntemini birkaç kez tekrarlamak ve kapağı açık bırakarak havalandırmak kokuyu azaltır." },
      { q: "Mikrodalganın içi çizilirse ne olur?", a: "İç kaplamanın zarar görmesi cihazın güvenliğini etkileyebilir. Hasar fark ederseniz yetkili servise danışın." },
    ],
    services: BEYAZ,
    related: ["mikrodalga-firin-secimi", "firin-temizligi-nasil-yapilir", "ev-temizlik-malzemeleri-listesi"],
  },
  {
    slug: "caydanlik-ve-kettle-kireci-temizleme",
    title: "Çaydanlık ve Kettle Kireci Nasıl Temizlenir?",
    metaTitle: "Çaydanlık ve Kettle Kireci Temizleme: Sirke ve Limon",
    description: "Çaydanlık, demlik ve su ısıtıcısındaki kireç nasıl temizlenir? Sirke, limon tuzu ve limon yöntemleri, durulama ve kireci önleme ipuçları.",
    audience: "cift",
    keywords: ["çaydanlık kireci", "kettle kireç temizleme", "su ısıtıcısı kireç", "demlik kireci", "kireç nasıl çıkar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çayın tadını bozan kireci çaydanlıktan ve kettle'dan kolayca temizleyin.",
    body: `Türk evlerinde çaydanlık neredeyse hiç dinlenmez. Sert su bölgelerinde çaydanlığın ve su ısıtıcısının tabanında beyaz bir kireç tabakası hızla birikir. Bu tabaka hem çayın tadını değiştirir hem de suyun daha geç kaynamasına neden olur. Çeyizden gelen yeni çaydanlığınızı uzun süre ilk günkü gibi korumak için düzenli kireç temizliği önemlidir.

## Sirke yöntemi

1. Çaydanlığı ya da kettle'ı yarı yarıya su ve beyaz sirke karışımıyla doldurun.
2. Karışımı kaynatın ve ocağı kapatın ya da kettle'ı kapatıp bekletin.
3. Kireç yumuşayana kadar bir süre bekletin. Kalın tabakalarda işlemi tekrarlayın.
4. Karışımı dökün, içini yumuşak bir fırçayla temizleyin.

## Limon tuzu yöntemi

Bir su bardağı suya bir tatlı kaşığı limon tuzu ekleyip kaynatın ve bir süre bekletin. Limon tuzu, sirkeye göre daha az koku bırakır. Kullanırken ürün etiketindeki uyarılara dikkat edin ve eldiven kullanın.

## Limon yöntemi

Hafif kireçler için birkaç dilim limonu suyla birlikte kaynatmak yeterli olabilir. Bu yöntem daha yumuşaktır ve hoş bir koku bırakır.

## Durulama

Hangi yöntemi kullanırsanız kullanın, işlemden sonra çaydanlığa temiz su doldurup en az bir iki kez kaynatıp dökün. Böylece sirke ya da limon tadı çaya geçmez.

## Malzemeye göre dikkat

- Paslanmaz çelik çaydanlıklar bu yöntemlere genellikle dayanıklıdır.
- Emaye ya da özel kaplamalı ürünlerde üreticinin önerisine uyun.
- Elektrikli kettle'ın gövdesini ve tabanını asla suya batırmayın; yalnızca iç haznesini temizleyin.
- Porselen ve cam demlikleri ani ısı değişimine maruz bırakmayın.

## Kireci önlemek

- Her kullanımdan sonra kalan suyu boşaltın.
- Mümkünse filtrelenmiş su kullanın.
- Kireç temizliğini tabaka kalınlaşmadan, düzenli aralıklarla yapın.

## Kireçlenmenin işaretleri

Suyun eskisinden daha geç kaynaması, çayın yüzeyinde ince bir tabaka oluşması ya da kettle'ın daha gürültülü çalışması kireç biriktiğini gösterir. Bu işaretleri fark ettiğinizde beklemeden temizlemek, tabakanın kalınlaşmasını ve temizliğin zorlaşmasını önler.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Çaydanlıktaki kireç sağlığa zararlı mı?", a: "Kireç genellikle suyun içindeki minerallerden oluşur. Yine de çayın tadını bozduğu ve ısıtmayı yavaşlattığı için düzenli temizlemek iyi olur. Sağlıkla ilgili sorularınızı bir uzmana danışın." },
      { q: "Sirke kokusu nasıl gider?", a: "Temizlikten sonra temiz suyla birkaç kez kaynatıp dökmek kokuyu giderir." },
      { q: "Kettle kireci ne sıklıkla temizlenmeli?", a: "Su sertliğine ve kullanım sıklığına bağlıdır. Tabanda belirgin beyaz tabaka gördüğünüzde temizlemek yeterli bir ölçüdür." },
    ],
    services: BEYAZ,
    related: ["cay-makinesi-secimi", "banyo-kirec-temizligi", "turk-kahvesi-nasil-pisirilir"],
  },
  {
    slug: "cam-silme-teknigi",
    title: "Cam Silme Tekniği: İz Bırakmadan Pırıl Pırıl Camlar",
    metaTitle: "Cam Nasıl Silinir? İz Bırakmayan Cam Silme Tekniği",
    description: "Camlar iz bırakmadan nasıl silinir? Doğru malzeme, ev yapımı cam suyu, çekçek kullanımı, çerçeve ve pervaz temizliği, dış camda güvenlik.",
    audience: "cift",
    keywords: ["cam silme", "cam nasıl silinir", "iz bırakmayan cam", "cam suyu yapımı", "pencere temizliği"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Leke ve iz bırakmadan cam silmenin püf noktaları ve güvenlik önlemleri.",
    body: `Cam silmek kolay görünür ama sonuçta kalan izler ve lekeler çoğu kişiyi yorar. Doğru malzeme, doğru zamanlama ve basit bir teknikle camlarınız iz bırakmadan parlayabilir. Yeni eve taşınırken ve bayram temizliklerinde en çok yapılan işlerden biri olduğu için tekniği öğrenmek zaman kazandırır.

## Doğru zaman

Camları güneşin doğrudan vurmadığı bir saatte silin. Güneş altında temizlik suyu hızla kurur ve iz bırakır. Bulutlu bir gün ya da sabah erken saatler idealdir.

## Malzemeler

- Mikrofiber bez (en az iki adet: biri ıslak, biri kuru)
- Lastik uçlu çekçek
- Kova ve ılık su
- Cam temizleyici ya da ev yapımı karışım

## Ev yapımı cam suyu

Bir kovaya ılık su ve bir miktar beyaz sirke ekleyebilirsiniz. Çok kirli camlarda suya bir iki damla bulaşık deterjanı eklemek yağlı lekeyi çözer; fazla deterjan ise iz bırakır. Sirke ile çamaşır suyunu asla karıştırmayın.

## Teknik

1. Önce çerçeve ve pervazdaki tozu ve kiri silin, böylece cam silerken kir akmaz.
2. Camı ıslak mikrofiberle ıslatın.
3. Çekçeği camın üst köşesinden başlayarak yatay ya da "S" hareketiyle aşağı doğru çekin. Her çekişten sonra lastiği kuru bir bezle silin.
4. Kenarlarda kalan suyu kuru mikrofiberle alın.
5. Camın bir yüzünü yatay, diğer yüzünü dikey silmek, izin hangi tarafta kaldığını anlamanızı kolaylaştırır.

## Gazete mi, bez mi?

Eskiden cam gazeteyle silinirdi. Bugün mikrofiber bezler daha az iz bırakır ve mürekkep bulaştırmaz. Kâğıt havlu ise tüy bırakabilir.

## Dış camlar ve güvenlik

Yüksek katlarda dış camları silmek için asla pencereden sarkmayın ya da korkuluğa çıkmayın. Uzun saplı çekçek, iki taraflı mıknatıslı cam silecekleri ya da içeriden açılabilen pencere sistemleri kullanın. Erişilemeyen dış camlar için profesyonel bir temizlik hizmetinden destek alın.

## Çerçeve ve ray temizliği

Sürgülü pencere ve balkon kapısı raylarında biriken tozu önce süpürgenin ince ucuyla çekin, ardından nemli bezle silin.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Cam neden iz bırakır?", a: "Güneş altında silmek, fazla deterjan kullanmak ya da kirli bezle silmek en yaygın nedenlerdir. Temiz mikrofiber ve çekçek kullanmak izi azaltır." },
      { q: "Cam silmek için en iyi bez hangisi?", a: "Mikrofiber bezler tüy ve iz bırakmadığı için genellikle en iyi sonucu verir." },
      { q: "Yüksek kattaki dış camlar nasıl silinir?", a: "Güvenliğiniz için pencereden sarkmayın. Uzun saplı ya da mıknatıslı aletler kullanın, gerekirse profesyonel destek alın." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["tasinmadan-once-ev-temizligi", "haftalik-ev-temizligi-plani", "perde-yikama-rehberi"],
  },
  {
    slug: "lavabo-tikanikligi-acma",
    title: "Lavabo Tıkanıklığı Nasıl Açılır? Evde Güvenli Yöntemler",
    metaTitle: "Lavabo Tıkanıklığı Açma: Pompa, Sifon ve Karbonat",
    description: "Tıkanan lavabo ve gider nasıl açılır? Sıcak su, pompa, sifon temizliği, karbonat yöntemi, ne zaman usta çağırılacağı ve tıkanmayı önlemek.",
    audience: "cift",
    keywords: ["lavabo tıkanıklığı", "lavabo nasıl açılır", "gider tıkanıklığı", "sifon temizliği", "mutfak lavabosu tıkandı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Suyun yavaş aktığı lavaboyu ustaya gerek kalmadan açmanın güvenli yolları.",
    body: `Yeni evde ilk karşılaşılan küçük sorunlardan biri yavaş akan ya da tamamen tıkanan lavabodur. Mutfakta yağ ve yemek artıkları, banyoda saç ve sabun kalıntıları en yaygın nedenlerdir. Hafif tıkanıklıkları evde basit yöntemlerle açmak mümkündür; ancak bazı durumlarda bir ustaya başvurmak en güvenli yoldur.

## Önce basit kontrol

Lavabonun süzgecini ya da tıpasını çıkarın. Banyo lavabolarında saç birikintisi çoğu zaman hemen süzgecin altındadır ve elle ya da ince bir aparatla çıkarılabilir.

## Sıcak su

Mutfak lavabolarındaki hafif yağ tıkanıklıklarında gidere yavaşça sıcak su dökmek yağı çözebilir. Plastik borular için kaynar su yerine çok sıcak musluk suyu tercih edin.

## Pompa

Lavabo pompası, tıkanıklıkları basınçla açan basit bir alettir. Lavaboya pompanın lastiğini örtecek kadar su doldurun. Taşma deliğini ıslak bir bezle kapatın, ardından pompayı dikey olarak birkaç kez bastırıp çekin.

## Karbonat ve sirke

Gidere birkaç yemek kaşığı karbonat dökün, ardından bir su bardağı sirke ekleyin. Köpürme duruncaya kadar ağzını kapatıp bekletin ve sonra sıcak suyla durulayın. Bu yöntem hafif birikintiler içindir; ciddi tıkanıklıkları açmayabilir.

## Sifon temizliği

Lavabonun altındaki kıvrımlı boru sifondur ve tıkanıklıklar çoğu zaman burada birikir. Altına bir kova koyun, sifonun vidalı bağlantılarını elle gevşetip çıkarın, içini temizleyin ve contaları yerine oturtarak sıkıca geri takın. Sonra suyu açıp sızıntı olup olmadığını kontrol edin.

## Kimyasal gider açıcılar

Hazır gider açıcılar güçlü kimyasallar içerebilir. Kullanacaksanız etiketteki talimatlara harfiyen uyun, eldiven ve gözlük kullanın, başka bir ürünle karıştırmayın ve sonrasında pompa kullanmayın; kimyasal sıçrayabilir.

## Ne zaman usta çağırılmalı?

Birden fazla gider aynı anda tıkanıyorsa, kötü koku ve su geri tepmesi varsa ya da yukarıdaki yöntemler işe yaramadıysa sorun ana hatta olabilir. Bu durumda bir tesisat ustasına başvurun. Kiracıysanız ev sahibinizi de bilgilendirin.

## Tıkanmayı önlemek

- Kızartma yağını lavaboya dökmeyin; soğutup kapalı bir kapta atın.
- Lavabo süzgeci kullanın.
- Haftada bir sıcak su ile gideri yıkayın.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Lavabo tıkanıklığı karbonatla açılır mı?", a: "Hafif birikintilerde karbonat ve sirke yardımcı olabilir. Ciddi tıkanıklıklarda pompa ya da sifon temizliği daha etkilidir." },
      { q: "Kızartma yağı lavaboya dökülür mü?", a: "Dökülmemelidir. Yağ borularda katılaşarak tıkanmaya yol açar. Soğuttuktan sonra kapalı bir kapta atın ya da atık yağ toplama noktalarına verin." },
      { q: "Sifonu kendim sökebilir miyim?", a: "Çoğu lavabo sifonu elle sökülebilir. Emin değilseniz ya da bağlantılar sıkışmışsa bir ustadan destek almak daha güvenlidir." },
    ],
    services: BEYAZ,
    related: ["yeni-ev-bakim-takvimi", "ev-temizlik-malzemeleri-listesi", "banyo-kirec-temizligi"],
  },
  {
    slug: "gumus-ve-bakir-temizligi",
    title: "Gümüş ve Bakır Temizliği: Çeyiz Takımlarını Parlatmak",
    metaTitle: "Gümüş ve Bakır Nasıl Temizlenir? Çeyiz Takımı Bakımı",
    description: "Kararmış gümüş ve bakır nasıl temizlenir? Gümüş çatal bıçak, bakır cezve ve tepsiler için yöntemler, kaplama uyarısı ve saklama ipuçları.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["gümüş temizliği", "kararmış gümüş", "bakır temizliği", "bakır cezve temizleme", "çeyiz bakımı"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çeyizden gelen gümüş ve bakır takımları kararmadan ilk günkü gibi saklayın.",
    body: `Gümüş çatal bıçak takımları, gümüş tepsiler, bakır cezveler ve bakır sahanlar pek çok çeyizin değerli parçalarıdır. Bu metaller hava ve nemle temas ettikçe kararır ya da yeşilimsi bir tabaka oluşturur. Doğru yöntemle temizlenip saklandıklarında yıllarca kullanılabilirler.

## Önce malzemeyi tanıyın

Temizliğe başlamadan önce parçanın masif mi, kaplama mı olduğunu öğrenin. Gümüş ya da bakır kaplama ürünlerde aşındırıcı yöntemler kaplamayı inceltebilir. Antika ya da aile yadigârı parçalarda bir kuyumcuya ya da uzmana danışmak en güvenli yoldur.

## Gümüş için folyo ve karbonat yöntemi

1. Plastik ya da cam bir kabın tabanına alüminyum folyo serin, parlak yüzü yukarı gelsin.
2. Gümüş parçaları folyonun üzerine, folyoya temas edecek şekilde yerleştirin.
3. Üzerlerine birkaç yemek kaşığı karbonat serpin ve parçaları örtecek kadar sıcak su dökün.
4. Kararma azalana kadar bekletin, ardından parçaları çıkarıp yıkayın ve yumuşak bir bezle hemen kurulayın.

Bu yöntem taşlı, yapıştırılmış ya da oksitlenmiş desenli parçalar için uygun olmayabilir; desendeki koyuluk da silinebilir.

## Gümüş için hafif bakım

Hafif kararmalarda yumuşak bir bez ve az miktarda gümüş parlatma ürünü yeterlidir. Ovarken dairesel değil, düz hareketler yapın.

## Bakır için limon ve tuz

Yarım limonun kesik yüzünü tuza batırın ve bakır yüzeye sürün. Kararma çözüldükçe ılık suyla durulayın ve iyice kurulayın. Bakır cezvelerin iç yüzeyi genellikle kalayla kaplanır; içini aşındırıcı yöntemlerle ovmayın. Kalayı aşınmış bakır kapları yemek pişirmek için kullanmadan önce bir kalaycıya gösterin.

## Saklama

- Gümüşleri kuru, hava almayan torbalarda ya da kadife kutularda saklayın.
- Lastik bantlar ve bazı kâğıtlar gümüşü kararttığı için temas etmesin.
- Bakır eşyaları nemsiz bir yerde tutun ve kullanımdan sonra hemen kurulayın.
- Gümüş çatal bıçakları bulaşık makinesinde yıkamadan önce üretici önerisine bakın.

## Düzenli kullanımın faydası

Şaşırtıcı ama gerçek: Sık kullanılan ve hemen kurulanan gümüş daha az kararır. Takımlarınızı yalnızca özel günlerde değil, ara sıra sofraya çıkararak da koruyabilirsiniz.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Kararmış gümüş evde nasıl temizlenir?", a: "Folyo, karbonat ve sıcak su yöntemi yaygındır. Kaplama, taşlı ya da antika parçalarda önce bir uzmana danışın." },
      { q: "Bakır cezvenin içi nasıl temizlenir?", a: "İç yüzey kalaylı olduğu için aşındırıcı kullanılmamalıdır. Ilık suyla yıkayıp kurulayın; kalay aşınmışsa bir kalaycıya gösterin." },
      { q: "Gümüş çatal bıçak bulaşık makinesinde yıkanır mı?", a: "Üreticiye göre değişir. Pek çok gümüş takımın elde yıkanıp hemen kurulanması önerilir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Kuyumcu", href: "/kategori/kuyumcu" },
    ],
    related: ["yuzuk-temizligi-ve-bakimi", "bardak-ve-cam-esya-secimi", "turk-kahvesi-nasil-pisirilir"],
  },
];
