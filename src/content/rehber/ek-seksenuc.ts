import type { Guide } from "./types";

/** 83. dalga (yeni ev ve nikâh): robot süpürge, su ısıtıcısı, tost makinesi, saklama kapları, nikâhta imza, sofra kurma. */
const D = "2026-12-18";

const EV = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
];

const MUTFAK = [
  { label: "Çeyiz", href: "/kategori/ceyiz" },
  { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
];

export const EK_SEKSENUC: Guide[] = [
  {
    slug: "robot-supurge-secimi",
    title: "Robot Süpürge Nasıl Seçilir? Yeni Evliler İçin Rehber",
    metaTitle: "Robot Süpürge Seçimi: Nelere Dikkat Edilmeli?",
    description: "Robot süpürge alırken nelere bakılır? Haritalama, emiş gücü, paspas özelliği, istasyon, ev tipi ve evcil hayvan durumuna göre seçim ipuçları yeni evliler için bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["robot süpürge seçimi", "robot süpürge alırken nelere dikkat edilmeli", "çeyize robot süpürge", "paspaslı robot süpürge", "robot süpürge mi dikey süpürge mi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Robot süpürge alırken hangi özelliklere bakmalı, hangisi size uygun?",
    body: `Robot süpürge, yeni evlilerin çeyiz ve küçük ev aletleri listesinde giderek daha sık yer alıyor. Doğru model, günlük temizliğin büyük kısmını üstlenir; yanlış model ise köşede bekleyen bir cihaza dönüşebilir. Diğer cihazlar için [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi).

## Robot süpürge ne işe yarar, ne yapamaz?

Robot süpürge, zemindeki toz, kırıntı ve tüyleri düzenli olarak toplar. Ancak derin temizlik, merdiven, koltuk üstü ve köşelerin tamamı için klasik bir süpürgeye ihtiyaç sürer. Bu yüzden birçok çift robot süpürgeyi ana süpürgenin tamamlayıcısı olarak düşünür: [Elektrik süpürgesi seçimi](/rehber/elektrik-supurgesi-secimi).

## Seçerken bakılacak özellikler

- **Haritalama ve navigasyon:** Lazer (LiDAR) ya da kamera tabanlı haritalama, evi oda oda tanır ve düzenli rota izler. Rastgele gezen modeller daha basittir ama daha az verimlidir.
- **Emiş gücü:** Halı ağırlıklı evlerde daha güçlü emiş önemlidir. Değerler markalar arasında farklı ölçülebildiği için yalnızca sayıya değil, kullanıcı deneyimlerine de bakın.
- **Paspas özelliği:** Silme yapan modeller toz almayı tamamlar. Titreşimli ya da dönen pedler sabit bezlerden daha etkilidir.
- **Boşaltma istasyonu:** Toz haznesini kendisi boşaltan istasyon, haftalarca elle müdahaleyi azaltır; yer kaplar ve gürültülü olabilir.
- **Yükseklik:** Kanepe ve yatak altına girebilmesi için mobilya altı boşluğunu ölçün.
- **Uygulama ve yasak bölgeler:** Halı, kablo ya da mama kabı çevresini yasak bölge olarak tanımlayabilmek günlük kullanımı kolaylaştırır.
- **Servis ve yedek parça:** Fırça, filtre ve pedler düzenli değişir. Yedek parçanın kolay bulunması uzun vadede önemlidir.

## Ev tipine göre seçim

| Ev durumu | Öne çıkan özellik |
| --- | --- |
| Küçük, tek katlı daire | Kompakt boyut, temel haritalama |
| Geniş, çok odalı ev | Lazer haritalama, uzun pil ömrü |
| Halı ağırlıklı | Güçlü emiş, halı algılama |
| Parke ve seramik | Paspas özelliği |
| Evcil hayvan var | Dolanmaya dayanıklı fırça, büyük hazne |

## Robot süpürgeyi verimli kullanmak

- Zemindeki kablo, çorap ve küçük eşyaları toplamak robotun takılmasını önler.
- Haftalık bir program kurup evde yokken çalıştırmak gürültüyü sorun olmaktan çıkarır.
- Fırçadaki saç ve tüyleri düzenli temizlemek performansı korur.
- Halıların saçaklarını yasak bölge yapmak sıkışmayı engeller.

## Çeyiz listesinde yeri

Robot süpürge bir zorunluluk değil, konfor ürünüdür. Bütçe kısıtlıysa önce temel elektrik süpürgesi alınabilir, robot süpürge düğün hediyesi listesine eklenebilir: [Düğün hediye listesi](/rehber/dugun-hediye-listesi). Temizlik düzeni için: [Ev temizlik malzemeleri listesi](/rehber/ev-temizlik-malzemeleri-listesi)

## Kısa kontrol listesi

- Evin metrekaresini ve zemin türünü not edin
- Mobilya altı yüksekliğini ölçün
- Paspas ve istasyon ihtiyacınıza karar verin
- Garanti, servis ve yedek parça erişimini kontrol edin`,
    faq: [
      { q: "Robot süpürge klasik süpürgenin yerini tutar mı?", a: "Günlük toz ve kırıntı için büyük ölçüde evet; ancak derin temizlik, koltuk, merdiven ve köşeler için klasik ya da dikey bir süpürge yine de faydalıdır." },
      { q: "Paspaslı robot süpürge gerekli mi?", a: "Parke ve seramik ağırlıklı evlerde günlük silme işini hafifletir. Halı ağırlıklı evlerde öncelik emiş gücü ve fırça yapısı olmalıdır." },
      { q: "Robot süpürge evcil hayvanlı evlerde işe yarar mı?", a: "Tüy toplamada oldukça yardımcıdır; dolanmaya dayanıklı fırça ve büyük toz haznesi olan modeller bu evlerde daha rahat kullanılır." },
    ],
    services: EV,
    related: ["elektrik-supurgesi-secimi", "kucuk-ev-aletleri-listesi", "ev-temizlik-malzemeleri-listesi", "evlilikte-ev-isleri-paylasimi"],
  },
  {
    slug: "su-isiticisi-ve-kettle-secimi",
    title: "Kettle (Su Isıtıcısı) Nasıl Seçilir? Çeyiz İçin Rehber",
    metaTitle: "Kettle Seçimi: Çelik mi Cam mı, Kaç Litre Olmalı?",
    description: "Kettle ya da su ısıtıcısı alırken nelere dikkat edilir? Çelik, cam ve plastik gövde farkı, kapasite, sıcaklık ayarı, kireç filtresi ve temizlik ipuçları bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["kettle seçimi", "su ısıtıcısı nasıl seçilir", "çelik kettle mi cam kettle mi", "sıcaklık ayarlı kettle", "çeyiz kettle"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kettle alırken gövde malzemesi, kapasite ve sıcaklık ayarı rehberi.",
    body: `Kettle, yeni evde en sık kullanılan küçük ev aletlerinden biridir: çay, kahve, bitki çayı, hazır çorba ve hatta makarna suyunu hızlandırmak için. Doğru seçim hem güvenli hem de uzun ömürlü kullanım sağlar. Çay için ayrı bir makine düşünüyorsanız: [Çay makinesi seçimi](/rehber/cay-makinesi-secimi).

## Gövde malzemesi

- **Paslanmaz çelik:** Dayanıklıdır, koku tutmaz, uzun ömürlüdür. Dış yüzeyi ısınabilir; çift cidarlı modeller bu sorunu azaltır.
- **Cam:** Suyun kaynamasını görmek keyiflidir, kireç birikimi kolay fark edilir. Daha kırılgandır, düzenli temizlik ister.
- **Plastik:** Hafif ve uygun fiyatlıdır. Gıdayla temasa uygun malzemeden üretildiğini belirten ürünleri tercih edin.

## Kapasite

İki kişilik bir ev için orta boy bir kettle çoğu zaman yeterlidir. Sık misafir ağırlayacaksanız ya da çaydanlığı kettle ile dolduracaksanız daha büyük bir hazne işinizi kolaylaştırır. Ancak her seferinde yalnızca ihtiyaç kadar su kaynatmak hem zaman hem enerji tasarrufu sağlar.

## Faydalı özellikler

- **Sıcaklık ayarı:** Yeşil çay, beyaz çay ve filtre kahve kaynar sudan daha düşük sıcaklıkta daha iyi sonuç verir. Kahve meraklıları için önemli bir özelliktir: [Kahve makinesi seçimi](/rehber/kahve-makinesi-secimi)
- **Sıcak tutma:** Suyu bir süre belirli sıcaklıkta tutar.
- **Kireç filtresi:** Ağızdaki filtre, kireç parçacıklarının bardağa geçmesini azaltır.
- **Otomatik kapanma ve susuz çalışmayı önleme:** Güvenlik için mutlaka bakılması gereken özelliklerdir.
- **Gizli rezistans:** Düz tabanlı iç yüzey temizliği kolaylaştırır.
- **Su seviyesi göstergesi:** Ne kadar su koyduğunuzu görmenizi sağlar.

## Kettle mı, çay makinesi mi?

Kettle hızlıdır ve çok amaçlıdır; çay makinesi ise demlemeyi de üstlenir. Mutfağınız küçükse ve çayı demlikte demlemeyi seviyorsanız kettle tek başına yeterli olabilir. İkisini birden almak isterseniz tezgâh alanını önceden planlayın: [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi)

## Kireç ve temizlik

Sert sulu bölgelerde kireç hızla birikir. Kettle'ın içini düzenli aralıklarla sirkeli su ya da limon tuzuyla kaynatıp ardından birkaç kez temiz suyla çalkalamak yaygın bir yöntemdir. Üreticinin temizlik talimatı her zaman önceliklidir. Arıtılmış su kullanmak kireci azaltır: [Su arıtma cihazı seçimi](/rehber/su-aritma-cihazi-secimi)

## Kısa kontrol listesi

- Gövde malzemesine karar verin
- Otomatik kapanma ve susuz çalışma korumasını kontrol edin
- Sıcaklık ayarı ihtiyacınızı düşünün
- Tezgâhta yer ve priz konumunu planlayın`,
    faq: [
      { q: "Çelik kettle mi cam kettle mi daha iyi?", a: "Çelik daha dayanıklıdır ve koku tutmaz; cam ise kireci ve kaynamayı görmeyi sağlar ama daha kırılgandır. Kullanım alışkanlığınıza göre seçebilirsiniz." },
      { q: "Kettle içindeki kireç nasıl temizlenir?", a: "Yaygın yöntem sirkeli su ya da limon tuzu ile kaynatıp ardından birkaç kez temiz suyla çalkalamaktır. Önce üreticinin talimatına bakın." },
      { q: "Sıcaklık ayarlı kettle gerekli mi?", a: "Yeşil çay ya da filtre kahve sık içiyorsanız faydalıdır; yalnızca siyah çay ve genel kullanım için standart bir kettle yeterli olur." },
    ],
    services: EV,
    related: ["cay-makinesi-secimi", "kahve-makinesi-secimi", "kucuk-ev-aletleri-listesi", "mutfak-ceyiz-listesi"],
  },
  {
    slug: "tost-makinesi-secimi",
    title: "Tost Makinesi Nasıl Seçilir? Izgara ve Plaka Rehberi",
    metaTitle: "Tost Makinesi Seçimi: Çıkarılabilir Plaka, Izgara, Boyut",
    description: "Tost makinesi alırken nelere dikkat edilir? Izgara ve düz plaka, çıkarılabilir plaka, yapışmaz kaplama, boyut ve temizlik kolaylığına göre seçim ipuçları bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["tost makinesi seçimi", "çıkarılabilir plakalı tost makinesi", "ızgaralı tost makinesi", "çeyiz tost makinesi", "tost makinesi nasıl temizlenir"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tost makinesi alırken plaka türü, boyut ve temizlik rehberi.",
    body: `Tost makinesi, Türk mutfağının ve kahvaltı sofralarının vazgeçilmezlerinden biridir. Yeni evlilerin çeyiz listesinde neredeyse her zaman yer alır. Doğru model yalnızca tost değil; ızgara sebze, köfte ve hatta waffle için de kullanılabilir. Diğer cihazlar için: [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi)

## Plaka türleri

- **Izgara (oluklu) plaka:** Klasik tost izi bırakır, fazla yağın akmasını sağlar. Ekmek dışında köfte, tavuk ve sebze için de uygundur.
- **Düz plaka:** Kaşarın eşit erimesi ve gözleme, lavaş gibi ince hamurlar için kullanışlıdır.
- **Değiştirilebilir plakalar:** Bazı modellerde ızgara, düz ve waffle plakaları değiştirilebilir. Çok amaçlı kullanım isteyenler için idealdir.

## Çıkarılabilir plaka neden önemli?

Tost makinesinin en zor yanı temizliktir. Çıkarılabilir plakalar lavaboda ya da (üretici izin veriyorsa) bulaşık makinesinde yıkanabilir. Sabit plakalı modellerde ise cihaz soğuduktan sonra nemli bir bezle silmek gerekir ve kenarlardaki yağ zamanla birikebilir.

## Seçerken bakılacak diğer özellikler

- **Yapışmaz kaplama:** Kaliteli kaplama yağ ihtiyacını azaltır ve temizliği kolaylaştırır. Metal çatal bıçak kullanmamak kaplamayı korur.
- **Boyut:** İki kişilik evde orta boy yeterlidir; kalabalık kahvaltılar için aynı anda daha çok tost yapabilen geniş modeller tercih edilebilir.
- **Yükseklik ayarı:** Kalın ekmekler ve dolgulu tostlar için üst plakanın yüksekliği ayarlanabilmeli.
- **180 derece açılma:** Bazı modeller tamamen açılarak iki ayrı ızgara yüzeyine dönüşür.
- **Yağ toplama haznesi:** Izgara yaparken akan yağı toplar.
- **Sıcaklık ayarı ve gösterge ışığı:** Pişirmeyi kontrol etmenizi kolaylaştırır.

## Tost makinesi mi, yağsız fritöz mü?

İkisi farklı işler görür. Tost makinesi bastırarak pişirir; fritöz ise sıcak hava ile kızartma ve fırın işlevi görür. Tezgâh alanı sınırlıysa önceliğinizi mutfak alışkanlığınıza göre belirleyin: [Yağsız fritöz seçimi](/rehber/yagsiz-fritoz-secimi)

## Temizlik ipuçları

- Cihaz ılıkken (sıcak değilken) yağları kâğıt havluyla silin.
- Plakalar arasındaki yanmış peyniri ıslak bir bezi birkaç dakika üzerinde bekleterek yumuşatın.
- Çelik yün ve aşındırıcı süngerlerden kaçının.

## Kısa kontrol listesi

- Izgara mı düz mü, ikisi birden mi karar verin
- Çıkarılabilir plaka tercih edin
- Kapasiteyi kahvaltı alışkanlığınıza göre seçin
- Tezgâhta saklama yerini planlayın: [Mutfak dolabı düzenleme](/rehber/mutfak-dolabi-duzenleme)`,
    faq: [
      { q: "Çıkarılabilir plakalı tost makinesi daha mı iyi?", a: "Temizlik açısından çok daha pratiktir. Sabit plakalı modeller de iş görür ama kenarlarda biriken yağı temizlemek daha zordur." },
      { q: "Tost makinesinde köfte pişirilir mi?", a: "Izgara plakalı ve yağ toplama haznesi olan modellerde köfte, tavuk ve sebze pişirilebilir. Kullanım kılavuzundaki önerilere bakmak iyi olur." },
      { q: "Tost makinesi nasıl temizlenir?", a: "Cihaz ılıkken kâğıt havluyla yağı silin, yapışan peyniri nemli bezle yumuşatın; aşındırıcı süngerden kaçının. Çıkarılabilir plakalar üreticinin izin verdiği şekilde yıkanabilir." },
    ],
    services: EV,
    related: ["kucuk-ev-aletleri-listesi", "yagsiz-fritoz-secimi", "mutfak-ceyiz-listesi", "mikrodalga-firin-secimi"],
  },
  {
    slug: "mutfak-saklama-kaplari",
    title: "Mutfak Saklama Kapları Nasıl Seçilir? Cam, Plastik, Vakum",
    metaTitle: "Saklama Kabı Seçimi: Cam mı Plastik mi? Yeni Ev Rehberi",
    description: "Yeni ev için saklama kabı seçimi: cam, plastik ve çelik kaplar, vakumlu kaplar, kuru gıda bidonları, buzdolabı düzeni ve çeyiz listesinde kaç parça gerektiği bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["saklama kabı seçimi", "cam saklama kabı", "kuru gıda saklama kabı", "vakumlu saklama kabı", "çeyiz saklama kabı seti"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Saklama kaplarında malzeme, boyut ve mutfak düzeni rehberi.",
    body: `Saklama kapları, yeni evde ilk haftadan itibaren ihtiyaç duyulan ama çeyiz listelerinde sıkça unutulan ürünlerdendir. Doğru setle hem buzdolabı hem kiler düzenli kalır, yemek israfı azalır. Mutfağın geri kalanı için: [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi)

## Malzemeye göre saklama kapları

- **Cam (borosilikat):** Koku ve renk tutmaz, fırına ve mikrodalgaya girebilen modelleri vardır. Ağırdır ve kırılabilir.
- **Plastik:** Hafif, uygun fiyatlı ve dayanıklıdır. Gıdayla temasa uygun olduğunu belirten ürünleri seçin; çizilen ve renk değiştiren kapları zamanla yenileyin.
- **Paslanmaz çelik:** Kuru gıda ve buzdolabı için dayanıklı bir seçenektir; mikrodalgaya girmez.
- **Seramik ve porselen:** Hem saklama hem servis için kullanılabilen şık seçenekler.

## Kullanım alanına göre

| Kullanım | Uygun kap |
| --- | --- |
| Artan yemek | Cam, kapaklı, fırına uygun |
| İş ya da okul yemeği | Hafif, sızdırmaz kilitli kap |
| Kuru gıda (bakliyat, un, makarna) | Şeffaf, hava geçirmez bidon |
| Dondurucu | Dondurucuya uygun plastik ya da cam |
| Baharat | Küçük, etiketlenebilir kavanozlar |

## Kapak sistemi

Kilitli (dört yandan klipsli) kapaklar sızdırmaz olduğu için çantada taşımaya uygundur. Vakumlu kaplar, içindeki havayı azaltarak bazı gıdaların daha uzun süre taze kalmasına yardımcı olur. Kapak contalarının çıkarılıp yıkanabilmesi hijyen açısından önemlidir.

## Mutfak düzeni için ipuçları

- **Aynı seriden almak:** Üst üste ve iç içe dizilebilen kaplar dolapta çok daha az yer kaplar.
- **Etiketlemek:** Kuru gıda bidonlarına içerik ve tarih yazmak, eskiyi önce kullanmayı kolaylaştırır.
- **Şeffaf seçmek:** Buzdolabında neyin bittiğini bir bakışta görürsünüz.
- **Kapak kaybını önlemek:** Kapakları ayrı bir sepet ya da çekmece bölmesinde saklayın.

Dolap düzeni için: [Mutfak dolabı düzenleme](/rehber/mutfak-dolabi-duzenleme). Haftalık yemek hazırlığı yapacaksanız saklama kabı ihtiyacınız artar: [Yeni evliler için haftalık yemek planı](/rehber/yeni-evliler-icin-haftalik-yemek-plani)

## Kaç parça yeterli?

Kesin bir sayı yoktur; yemek yapma sıklığınıza bağlıdır. Başlangıç için farklı boyutlarda bir cam set, birkaç kuru gıda bidonu ve taşınabilir yemek kapları çoğu ev için iyi bir temel oluşturur. İhtiyaç arttıkça aynı seriden tamamlamak düzeni korur.

## Bakım

- Cam kapları ani sıcaklık değişiminden koruyun (dondurucudan doğrudan sıcak fırına koymayın).
- Plastik kapları yüksek ısıda ısıtmak yerine yemeği tabağa alıp ısıtmayı tercih edin.
- Contaları düzenli çıkarıp yıkayın.`,
    faq: [
      { q: "Cam saklama kabı mı plastik mi daha iyi?", a: "Cam koku ve leke tutmaz, fırın ve mikrodalgaya uygun olabilir; plastik ise hafif ve taşınabilir. Çoğu ev ikisini birlikte kullanır." },
      { q: "Kuru gıdalar nasıl saklanmalı?", a: "Hava geçirmez kapaklı, şeffaf bidonlar kuru gıdaları nemden ve böceklerden korur. Etiketleyip tarih yazmak düzeni kolaylaştırır." },
      { q: "Vakumlu saklama kabı gerekli mi?", a: "Zorunlu değildir; bazı gıdaların daha uzun süre taze kalmasına yardımcı olabilir. Önce temel bir cam ve plastik setle başlamak yeterlidir." },
    ],
    services: MUTFAK,
    related: ["mutfak-ceyiz-listesi", "mutfak-dolabi-duzenleme", "yeni-evliler-icin-haftalik-yemek-plani", "buzdolabi-secimi"],
  },
  {
    slug: "nikahta-imza",
    title: "Nikâhta İmza Nasıl Atılır? Gelin ve Damat İçin Rehber",
    metaTitle: "Nikâhta İmza: Hangi İmza Atılır, Ne Zaman, Nasıl?",
    description: "Nikâhta imza nasıl atılır, hangi imza kullanılır, imzayı önce kim atar? Nikâh defteri, şahitlerin imzası, soyadı konusu ve imza anı için pratik ipuçları bu rehberde.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikahta imza", "nikahta hangi imza atılır", "nikahta imzayı önce kim atar", "evlenince imza değişir mi", "nikah defteri imza"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Nikâhta imza anı: hangi imza, kim önce atar, nelere dikkat edilir?",
    body: `Nikâh töreninin en heyecanlı anlarından biri, "Evet" dedikten sonra atılan imzalardır. Birçok gelin ve damat bu anda "Hangi imzayı atmalıyım?", "Önce kim imzalar?" gibi sorular sorar. Bu rehber, imza anına hazırlıklı gitmeniz için pratik bir çerçeve sunar. Törenin tamamı için: [Nikâh töreni nasıl olur?](/rehber/nikah-toreni-nasil-olur)

> **Önemli:** Bu rehber genel bilgi amaçlıdır. İmza sırası, hangi belgelerin imzalanacağı ve soyadı tercihi gibi konularda nikâh memurunun yönlendirmesi ve güncel mevzuat esastır. Emin olmadığınız konuları nikâh başvurusu sırasında evlendirme dairesine sorun.

## Nikâhta ne imzalanır?

Tören sırasında gelin, damat ve şahitler evlendirme memurunun gösterdiği kayda imza atar. Ardından evlilik cüzdanı düzenlenir ve çifte verilir. Hangi belgelerin hangi sırayla imzalanacağını memur tören sırasında belirtir; sizin yapmanız gereken, gösterilen yere sakin bir şekilde imzanızı atmaktır. Evlilik cüzdanı hakkında: [Evlilik cüzdanı nedir?](/rehber/evlilik-cuzdani-nedir)

## Hangi imzayı atmalıyım?

Genel olarak kimlik ve resmî işlemlerde kullandığınız, alışık olduğunuz imzanızı atmanız önerilir. Tören heyecanıyla yeni bir imza denemek, ileride resmî işlemlerde imza farklılığına yol açabilir.

Gelinin soyadı tercihi ve evlilikten sonra imzanın değişip değişmeyeceği sık sorulan konulardır. Soyadı ile ilgili düzenlemeler değişebildiği için bu konuyu başvuru sırasında evlendirme dairesine danışmak en doğrusudur: [Evlenince soyadı](/rehber/evlenince-soyadi). Evlilikten sonra imzanızı değiştirmek isterseniz, bunu kimlik yenileme ve banka gibi kurumlarda ayrıca güncellemeniz gerekebilir.

## Önce kim imzalar?

İmza sırası memurun yönlendirmesine göre belirlenir; çoğu törende gelin ve damat sırayla, ardından şahitler imzalar. Halk arasında "önce kim imzalarsa söz onun olur" gibi şakalar yapılır; bu tamamen eğlencelik bir gelenektir. Benzer bir gelenek için: [Nikâhta ayağa basma](/rehber/nikahta-ayaga-basma)

## Şahitlerin imzası

Şahitlerin kimlikleriyle törene gelmesi ve imza sırasında masada hazır olması gerekir. Şahit seçimi ve sorumlulukları için: [Nikâh şahidi](/rehber/nikah-sahidi). Gerekli belgelerin tamamı için: [Nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler)

## İmza anı için pratik ipuçları

- **Kalem:** Masada genellikle kalem bulunur; yine de çantanızda yedek bir kalem olması iyi olur. Bazı çiftler hatıra olarak özel bir kalem kullanır.
- **Eldiven:** Gelin eldiven giyiyorsa imza öncesi çıkarmak ya da parmak ucu açık model seçmek işi kolaylaştırır.
- **Buket ve gelinlik:** İmza sırasında buketi nedimeye ya da yakınına verin; uzun kollu ya da tüllü gelinlikte kolu tutmak mürekkep bulaşmasını önler.
- **Acele etmeyin:** Memur nereye imza atacağınızı gösterir; sakin olun.
- **Fotoğraf:** İmza anı törenin en çok fotoğraflanan anlarındandır. Fotoğrafçıya önceden haber verin: [Nikâh fotoğraf pozları](/rehber/nikah-fotograf-pozlari)

## İmzadan sonra

İmzaların ardından evlilik cüzdanı genellikle törenin sonunda geline verilir. Ardından tebrikler, fotoğraflar ve nikâh şekeri dağıtımı başlar. Törende sorulan sorular için: [Nikâhta ne sorulur?](/rehber/nikahta-ne-sorulur)`,
    faq: [
      { q: "Nikâhta hangi imza atılır?", a: "Genellikle kimlikte ve resmî işlemlerde kullandığınız, alışık olduğunuz imzayı atmanız önerilir. Kesin yönlendirme için nikâh memurunu dinleyin." },
      { q: "Nikâhta imzayı önce kim atar?", a: "Sıra memurun yönlendirmesine göre belirlenir; çoğu törende gelin ve damat sırayla, ardından şahitler imzalar. 'Önce imzalayanın sözü geçer' inanışı eğlencelik bir gelenektir." },
      { q: "Evlendikten sonra imza değiştirmek gerekir mi?", a: "Zorunlu bir imza değişikliği beklenmez; değiştirmek isterseniz kimlik, banka gibi kurumlarda ayrıca güncelleme gerekebilir. Soyadı konusunu evlendirme dairesine danışın." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
    ],
    related: ["nikah-toreni-nasil-olur", "nikah-sahidi", "evlenince-soyadi", "nikah-icin-gerekli-belgeler"],
  },
  {
    slug: "sofra-nasil-kurulur",
    title: "Sofra Nasıl Kurulur? Yeni Evliler İçin Masa Düzeni Rehberi",
    metaTitle: "Sofra Nasıl Kurulur? Tabak, Çatal, Bardak Yerleşimi",
    description: "Sofra nasıl kurulur, çatal bıçak ve bardak nereye konur? Günlük, misafir ve davet sofrası düzeni, peçete katlama ve yeni evliler için sofra hazırlama ipuçları bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["sofra nasıl kurulur", "masa düzeni nasıl olmalı", "çatal bıçak nereye konur", "misafir sofrası hazırlama", "yemek masası düzeni"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Günlük ve misafir sofrasında tabak, çatal, bıçak ve bardak yerleşimi.",
    body: `Yeni evde ilk misafir davetleri genellikle aileler ve yakın arkadaşlarla başlar. "Çatal hangi tarafa konur?", "Bardak nereye gelir?" gibi sorular bu dönemde sıkça akla gelir. Bu rehber, günlük ve misafir sofrası için sade bir düzen sunar. Misafir ağırlama için: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)

## Temel yerleşim kuralı

- **Tabak:** Sandalyenin tam karşısında, masa kenarından bir parmak kadar içeride.
- **Çatal:** Tabağın solunda.
- **Bıçak:** Tabağın sağında, ağzı tabağa dönük.
- **Kaşık:** Bıçağın sağında.
- **Bardak:** Bıçağın üst ucunda, sağ üstte.
- **Peçete:** Tabağın üzerinde ya da çatalın solunda.

Akılda tutmanın kolay yolu: Çatal sol elde, bıçak ve kaşık sağ elde kullanılır; dolayısıyla o taraflara yerleştirilir.

## Çok çeşitli yemek varsa

Birden fazla çatal ve bıçak kullanılacaksa dıştan içe doğru sıralanır: ilk servis edilecek yemeğin çatal ve bıçağı en dışta olur. Tatlı kaşığı ya da çatalı tabağın üst kısmına yatay olarak konabilir. Su bardağı ve meşrubat bardağı sağ üstte yan yana dizilir. Takımlar için: [Çatal bıçak takımı seçimi](/rehber/catal-bicak-takimi-secimi) ve [Bardak ve cam eşya seçimi](/rehber/bardak-ve-cam-esya-secimi)

## Günlük sofra

Günlük kullanımda düz bir yemek tabağı, bir çatal, bir bıçak, bir kaşık ve bir bardak yeterlidir. Çorba varsa çorba kâsesi ya da derin tabak, düz tabağın üzerine konur. Ekmek tabağı sol üst köşeye yerleştirilebilir.

## Misafir sofrası

| Öğe | Nereye? |
| --- | --- |
| Servis tabağı (supla) | En altta, yemek tabağının altında |
| Yemek tabağı | Servis tabağının üzerinde |
| Çorba kâsesi | Yemek tabağının üzerinde |
| Ekmek tabağı | Sol üst |
| Tatlı kaşığı ya da çatalı | Tabağın üstünde, yatay |
| Bardaklar | Sağ üst, büyükten küçüğe |

Yemek takımı seçimi için: [Yemek takımı seçimi](/rehber/yemek-takimi-secimi)

## Masa örtüsü, runner ve peçete

Masa örtüsü sofraya bütünlük kazandırır; runner (masa koşucusu) daha modern ve sade bir görünüm sağlar. Kumaş peçeteler misafir sofrasını şıklaştırır. Basit bir dikdörtgen ya da üçgen katlama çoğu sofra için yeterlidir. Tekstil seçimi için: [Masa örtüsü ve mutfak tekstili](/rehber/masa-ortusu-ve-mutfak-tekstili)

## Servis ve sunum ipuçları

- Ortak servis tabaklarını masanın ortasına, herkesin uzanabileceği şekilde yerleştirin.
- Tuzluk ve biberliği masada birkaç noktaya koyun.
- Masanın ortasındaki süsleme alçak tutulmalı; karşılıklı sohbeti engellememeli.
- Kalabalık sofralarda büfe düzeni daha rahat olabilir.

## Masa boyutu ve kişi sayısı

Her kişi için rahat oturma alanı bırakmak sofranın keyfini artırır. Masanız küçükse açılır bir masa ya da ek sehpa işinizi görebilir: [Yemek masası seçimi](/rehber/yemek-masasi-secimi)`,
    faq: [
      { q: "Sofrada çatal hangi tarafa konur?", a: "Çatal tabağın soluna, bıçak ve kaşık sağına konur. Bıçağın ağzı tabağa dönük olmalıdır." },
      { q: "Bardak sofrada nereye konur?", a: "Bardak, bıçağın üst ucuna, tabağın sağ üst köşesine yerleştirilir. Birden fazla bardak varsa yan yana dizilir." },
      { q: "Servis tabağı (supla) gerekli mi?", a: "Zorunlu değildir; misafir sofrasına şıklık katar ve masa örtüsünü korur. Günlük sofrada genellikle kullanılmaz." },
    ],
    services: MUTFAK,
    related: ["yeni-evde-ilk-misafir-agirlama", "yemek-takimi-secimi", "catal-bicak-takimi-secimi", "masa-ortusu-ve-mutfak-tekstili"],
  },
];
