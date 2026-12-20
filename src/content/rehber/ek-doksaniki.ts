import type { Guide } from "./types";

/** 92. dalga: gelin saç rengi, düğünde baba kıyafeti, kahvaltı sofrası, buzdolabı düzeni, çamaşır yıkama, bayram ikramları. */
const D = "2026-12-18";

const EV = [
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];

export const EK_DOKSANIKI: Guide[] = [
  {
    slug: "gelin-sac-rengi-secimi",
    title: "Gelin Saç Rengi Nasıl Seçilir? Düğün Öncesi Boya Rehberi",
    metaTitle: "Gelin Saç Rengi: Ten Tonuna ve Gelinliğe Göre Seçim",
    description: "Düğün için saç rengi nasıl seçilir? Ten tonuna ve gelinlik rengine göre saç rengi, röfle seçenekleri ve boyanın zamanlaması bu rehberde.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["gelin saç rengi", "düğün öncesi saç boyası", "gelin için saç rengi", "ten rengine göre saç rengi", "gelin röfle"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Düğün fotoğraflarında size en çok yakışacak saç rengini seçme rehberi.",
    body: `Düğün fotoğrafları yıllarca bakılan kareler olduğu için birçok gelin saç rengini yenilemek ister. Ancak düğünden hemen önce radikal bir renk değişikliği risklidir. Doğru renk seçimi ve iyi bir zamanlama, saçınızın düğün gününde canlı ve doğal görünmesini sağlar. Saç bakımı takvimi için: [Düğün öncesi saç bakımı](/rehber/dugun-oncesi-sac-bakimi)

## Radikal değişiklikten kaçının

Düğün günü, kendinize benzediğiniz gün olmalıdır. Saç renginizi tamamen değiştirmek yerine doğal renginizi canlandıran, bir iki ton açan ya da koyulaştıran dokunuşlar daha güvenlidir. Büyük bir değişiklik düşünüyorsanız bunu düğünden aylar önce yapıp alışmanız için zaman tanıyın.

## Ten tonuna göre

- **Sıcak alt ton:** Bal köpüğü, karamel, bakır ve altın tonlu kahveler iyi durur.
- **Soğuk alt ton:** Küllü kahve, soğuk sarı ve koyu çikolata tonları iyi durur.
- **Nötr alt ton:** Hem sıcak hem soğuk tonların yumuşak versiyonları uyum sağlar.

Ten tonunuzu gelinlik rengi seçerken de kullanabilirsiniz: [Ten rengine göre gelinlik rengi](/rehber/ten-rengine-gore-gelinlik-rengi)

## Gelinlik rengiyle uyum

- **Kar beyazı gelinlik:** Koyu ve canlı saç renkleriyle güçlü bir kontrast oluşturur.
- **Kırık beyaz ve fildişi:** Sıcak kahve ve bal tonlarıyla yumuşak bir bütünlük sağlar.
- **Şampanya ve krem:** Altın ve karamel tonlarıyla uyumludur.

## Röfle, ombre ve balyaj

Bu teknikler saça boyut ve ışık katar; özellikle topuz ve örgülü modellerde detayları ortaya çıkarır. Ancak dip boyası gerektirmeyen yumuşak geçişli teknikler, köklerin çıkması konusunda daha az endişe yaratır.

## Zamanlama

| Ne zaman? | Ne yapılır? |
| --- | --- |
| 2-3 ay önce | Yeni bir renk ya da teknik denenecekse ilk uygulama |
| 1 ay önce | Gerekirse renk düzeltmesi |
| 1-2 hafta önce | Dip boyası ve tonlama; rengin oturması için yeterli süre |
| Son hafta | Yeni bir işlem yapmayın |

Dip boyasını düğünden hemen önce yaptırmak, saç derisinde hassasiyete ya da rengin fazla parlak görünmesine yol açabilir.

## Saç denemesinden önce

Saç denemesini mümkünse boyadan sonra yapın; böylece saç modelinin yeni renkle nasıl göründüğünü görürsünüz: [Gelin saçı modelleri](/rehber/gelin-saci-modelleri)

## Boyalı saçın bakımı

- Renk koruyucu şampuan ve maske kullanın.
- Isıyla şekillendirmeden önce ısı koruyucu uygulayın.
- Güneşe ve klorlu suya çok maruz kalmamaya çalışın.

## Kuaförünüzle konuşun

Beğendiğiniz renklerin fotoğraflarını götürün, gelinliğinizin fotoğrafını gösterin ve düğün tarihinizi söyleyin. Deneyimli bir kuaför, zamanlamayı sizin için planlayabilir: [Gelin saç ve makyaj rehberi](/rehber/gelin-sac-ve-makyaj-rehberi)`,
    faq: [
      { q: "Düğünden ne kadar önce saç boyatılmalı?", a: "Yeni bir renk denenecekse 2-3 ay önce, dip boyası ve tonlama içinse 1-2 hafta önce yapılması yaygın bir öneridir. Son hafta yeni bir işlem yapmamak iyi olur." },
      { q: "Gelin saç rengini değiştirmeli mi?", a: "Radikal bir değişiklik yerine doğal renginizi canlandıran dokunuşlar daha güvenlidir; büyük bir değişiklik düşünüyorsanız düğünden aylar önce yapın." },
      { q: "Gelinliğe göre saç rengi nasıl seçilir?", a: "Kar beyazı gelinlik koyu renklerle kontrast oluşturur; kırık beyaz ve fildişi gelinlikler sıcak kahve ve bal tonlarıyla daha uyumludur." },
    ],
    services: [
      { label: "Kuaför", href: "/kategori/kuafor" },
      { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" },
    ],
    related: ["dugun-oncesi-sac-bakimi", "gelin-saci-modelleri", "ten-rengine-gore-gelinlik-rengi", "gelin-sac-ve-makyaj-rehberi"],
  },
  {
    slug: "dugunde-baba-kiyafeti",
    title: "Gelin ve Damadın Babası Düğünde Ne Giyer?",
    metaTitle: "Gelin Babası ve Damat Babası Kıyafeti: Takım ve Renk",
    description: "Gelin babası ve damat babası düğünde ne giymeli? Takım elbise renkleri, damatla uyum, kravat ve papyon seçimi, düğün saatine göre kıyafet ipuçları bu rehberde.",
    audience: "cift",
    keywords: ["gelin babası kıyafeti", "damat babası ne giyer", "düğünde baba kıyafeti", "kız babası takım elbise", "baba kravat rengi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelin ve damat babaları için düğün kıyafeti önerileri.",
    body: `Gelin ve damat anneleri için kıyafet seçimi çokça konuşulurken babalar genellikle son dakikaya kalır. Oysa babalar, gelin baba koluyla girişten aile fotoğraflarına kadar günün en çok görünen isimlerinden biridir. Annelerin kıyafeti için: [Gelin annesi kıyafeti](/rehber/gelin-annesi-kiyafeti) ve [Damat annesi kıyafeti](/rehber/damat-annesi-kiyafeti)

## Temel kural: damattan sade

Babaların kıyafeti şık ama damadınkinden daha sade olmalıdır. Damat smokin giyiyorsa babalar koyu renk takım elbise; damat açık renk bir takım giyiyorsa babalar daha koyu ve klasik bir takım tercih edebilir.

## Renk seçimi

- **Lacivert:** Hemen her düğüne ve her saate uyan güvenli bir seçimdir.
- **Antrasit ve koyu gri:** Klasik ve ağırbaşlı.
- **Siyah:** Akşam ve resmî düğünlerde uygundur.
- **Açık gri ve bej:** Gündüz, kır ve sahil düğünlerinde ferah bir görünüm sağlar.

Damatlık rengiyle uyum için: [Damatlık renkleri](/rehber/damatlik-renkleri)

## Kravat ve aksesuar

- Kravat ya da papyonun rengi düğünün renk paletine uyumlu seçilebilir; iki babanın aynı renk kravat takması fotoğraflarda uyumlu bir görüntü yaratır.
- Yaka çiçeği, babaları misafirlerden ayıran zarif bir detaydır; damadınkinden daha küçük ve sade olmalıdır: [Damat yaka çiçeği](/rehber/damat-yaka-cicegi)
- Cep mendili klasik bir dokunuş katar: [Cep mendili katlama](/rehber/cep-mendili-katlama)

## Düğünün türüne göre

| Düğün türü | Önerilen kıyafet |
| --- | --- |
| Akşam salon düğünü | Koyu takım elbise, kravat |
| Gündüz kır düğünü | Açık gri ya da bej takım, kravat isteğe bağlı |
| Sahil düğünü | Keten takım, açık renk gömlek |
| Nikâh ve yemek | Klasik takım elbise |

Kıyafet kodu için: [Düğün kıyafet kodu](/rehber/dugun-kiyafet-kodu)

## Prova ve ölçü

Babaların takımı kilo değişimi nedeniyle bollaşmış ya da daralmış olabilir. Yeni bir takım alınmayacaksa düğünden birkaç hafta önce mevcut takımı denemek ve gerekirse terziye vermek önemlidir. Ayakkabıların boyanması ve gömleğin ütülenmesi de son haftaya bırakılmamalıdır.

## Gün boyu rahatlık

Babalar gün boyu misafir karşılar, halaya katılır ve konuşma yapabilir. Rahat ayakkabı, nefes alan bir gömlek ve yedek bir mendil hayat kurtarır. Babaların görevleri için: [Düğünde anne baba görevleri](/rehber/dugunde-anne-baba-gorevleri)

## Özel anlar

Gelinin baba koluyla salona girişi ve baba-kız dansı, babanın kıyafetinin en çok fotoğraflandığı anlardır: [Gelin baba kolunda giriş](/rehber/gelin-baba-kolunda-giris) ve [Baba kız dansı](/rehber/baba-kiz-dansi)`,
    faq: [
      { q: "Gelin babası düğünde ne giyer?", a: "Lacivert, antrasit ya da koyu gri bir takım elbise ve düğünün renk paletine uyumlu bir kravat güvenli bir seçimdir; kıyafet damadınkinden sade olmalıdır." },
      { q: "İki babanın kıyafeti uyumlu olmalı mı?", a: "Zorunlu değildir, ancak aynı renk kravat ya da yaka çiçeği fotoğraflarda uyumlu bir görüntü sağlar." },
      { q: "Babalar yaka çiçeği takar mı?", a: "Birçok düğünde babalar damadınkinden daha küçük ve sade bir yaka çiçeği takar; bu onları misafirlerden ayıran zarif bir detaydır." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["gelin-annesi-kiyafeti", "damat-annesi-kiyafeti", "dugunde-anne-baba-gorevleri", "dugun-kiyafet-kodu"],
  },
  {
    slug: "kahvalti-sofrasi-hazirlama",
    title: "Kahvaltı Sofrası Nasıl Hazırlanır? Misafir Kahvaltısı Rehberi",
    metaTitle: "Kahvaltı Sofrası Hazırlama: Menü, Sunum ve Plan",
    description: "Misafir kahvaltı sofrası nasıl hazırlanır? Klasik Türk kahvaltısı menüsü, sıcaklar, sunum ve masa düzeni, önceden hazırlanabilecekler ve yeni evliler için pratik plan bu rehberde.",
    audience: "cift",
    keywords: ["kahvaltı sofrası hazırlama", "misafir kahvaltısı", "kahvaltı menüsü", "kahvaltı sunumu", "kahvaltıya ne yapılır"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizde misafirler için zengin ve pratik bir kahvaltı sofrası.",
    body: `Kahvaltı daveti, yeni evli çiftlerin aileleri ve arkadaşları ağırlamak için en sevilen buluşmalardan biridir. Akşam yemeğine göre daha rahat bir atmosferi vardır ve iyi planlanırsa hazırlığı da kolaydır. Gelin kahvaltısı geleneği için: [Gelin kahvaltısı](/rehber/gelin-kahvaltisi)

## Klasik kahvaltı menüsü

**Soğuklar**
- Birkaç çeşit peynir (beyaz, kaşar, tulum gibi)
- Siyah ve yeşil zeytin
- Domates, salatalık, biber, yeşillik
- Bal, kaymak, reçel ve tereyağı
- Tahin-pekmez ya da fındık ezmesi

**Sıcaklar**
- Menemen ya da sahanda yumurta
- Sucuklu yumurta ya da haşlanmış yumurta
- Börek veya pişi
- Patates kızartması ya da fırın patates
- Tost: [Tost makinesi seçimi](/rehber/tost-makinesi-secimi)

**İçecekler**
- Demlik çay
- Taze sıkılmış portakal suyu
- Türk kahvesi ya da filtre kahve

## Önceden hazırlanabilecekler

| Ne zaman? | Ne yapılır? |
| --- | --- |
| Bir gün önce | Börek hamuru, poğaça ya da kek; peynir ve zeytinlerin kâselere ayrılması |
| Sabah erken | Sebzelerin doğranması, çayın demlenmesi |
| Misafirler gelirken | Yumurta ve sıcakların pişirilmesi |

Çay için: [Çay makinesi seçimi](/rehber/cay-makinesi-secimi)

## Sunum ve masa düzeni

- Küçük kâseler ve tabakları masanın ortasına, herkesin uzanabileceği şekilde gruplayın.
- Sıcakları en son, misafirler oturduktan sonra getirin.
- Kahvaltılık takımlar ve küçük kâseler sofrayı zenginleştirir: [Çay ve kahve takımı seçimi](/rehber/cay-ve-kahve-takimi-secimi)
- Masa örtüsü ya da runner ve birkaç taze çiçek sofraya renk katar.

Genel sofra düzeni için: [Sofra nasıl kurulur?](/rehber/sofra-nasil-kurulur)

## Kaç kişiye ne kadar?

Kahvaltıda çeşit fazla olduğu için her çeşitten az miktarda koymak ve gerektikçe tazelemek israfı önler. Kalan peynir ve zeytinler buzdolabına geri kaldırılabilir; doğranmış sebze ve sıcaklar ise tüketilecek kadar hazırlanmalıdır.

## Özel ihtiyaçlar

Misafirler arasında glütensiz, vegan ya da şekersiz beslenen biri varsa önceden öğrenip en az bir iki uygun seçenek hazırlamak düşünceli bir jesttir.

## İşi paylaşın

Biri sıcaklarla ilgilenirken diğeri çay servisini ve masayı yönetebilir. Böylece ikiniz de misafirlerle vakit geçirebilirsiniz. Misafir ağırlama için: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)`,
    faq: [
      { q: "Misafir kahvaltısında neler olmalı?", a: "Birkaç çeşit peynir, zeytin, sebzeler, bal-kaymak ve reçel gibi soğukların yanında menemen, börek ya da pişi gibi sıcaklar ve demlik çay klasik bir kahvaltı sofrası oluşturur." },
      { q: "Kahvaltı için neler önceden hazırlanabilir?", a: "Börek, poğaça ve kek bir gün önce; sebzelerin doğranması ve çay sabah erken hazırlanabilir. Yumurta ve sıcaklar misafirler gelirken pişirilmelidir." },
      { q: "Kahvaltı sofrasında israf nasıl önlenir?", a: "Her çeşitten az miktarda koyup gerektikçe tazelemek ve sıcakları tüketilecek kadar hazırlamak israfı önler." },
    ],
    services: EV,
    related: ["gelin-kahvaltisi", "sofra-nasil-kurulur", "yeni-evde-ilk-misafir-agirlama", "cay-ve-kahve-takimi-secimi"],
  },
  {
    slug: "buzdolabi-duzenleme",
    title: "Buzdolabı Nasıl Düzenlenir? Raf Raf Yerleşim Rehberi",
    metaTitle: "Buzdolabı Düzenleme: Hangi Gıda Hangi Rafa Konur?",
    description: "Buzdolabı nasıl düzenlenir, hangi gıda hangi rafa konur? Raf yerleşimi, sebzelik ve kapak düzeni, dondurucu kullanımı, saklama kapları ve israfı azaltan ipuçları bu rehberde.",
    audience: "cift",
    keywords: ["buzdolabı düzenleme", "buzdolabı raf düzeni", "hangi gıda hangi rafa konur", "dondurucu düzenleme", "buzdolabı organizer"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Buzdolabında gıdaları doğru yerleştirerek tazeliği koruma rehberi.",
    body: `Buzdolabının her bölümü farklı sıcaklıktadır ve gıdaları doğru yere yerleştirmek hem tazeliği uzatır hem de israfı azaltır. Yeni evinizde buzdolabını baştan düzenli kurmak, ileride arama ve unutma sorunlarını önler. Buzdolabı seçimi için: [Buzdolabı seçimi](/rehber/buzdolabi-secimi)

> **Not:** Buzdolabı modellerine göre bölümlerin sıcaklıkları farklılık gösterebilir. Kullanım kılavuzunuzdaki önerileri esas alın.

## Raf raf yerleşim

- **Üst raflar:** Hazır yiyecekler, artık yemekler, içecekler ve tüketime hazır ürünler.
- **Orta raflar:** Süt ürünleri; yoğurt, peynir ve tereyağı.
- **Alt raf:** Genellikle en soğuk bölümdür. Çiğ et, tavuk ve balık burada, kapalı bir kapta saklanmalıdır; böylece sızıntılar diğer gıdalara damlamaz.
- **Sebzelik:** Sebze ve meyveler. Varsa nem ayarlı çekmecelerden birini sebzeler, diğerini meyveler için kullanın.
- **Kapak rafları:** En sıcak bölümdür; soslar, reçeller, içecekler ve uzun ömürlü ürünler için uygundur. Süt ve yumurtayı burada saklamak yerine iç raflara koymak daha doğrudur.

## Dondurucu

- Et ve tavuğu porsiyonlara bölerek dondurmak, ihtiyacınız kadarını çözmenizi sağlar.
- Poşet ve kapların üzerine içerik ve tarih yazın.
- Çözdürülen gıdaları yeniden dondurmayın.
- Dondurucuyu aşırı doldurmamak hava dolaşımını korur.

## Saklama kapları

Şeffaf ve üst üste dizilebilen kaplar, buzdolabında neyin olduğunu bir bakışta görmenizi sağlar. Artık yemekleri kapaklı kaplarda saklamak koku geçişini önler: [Mutfak saklama kapları](/rehber/mutfak-saklama-kaplari)

## İsrafı azaltmak

- **Önce eski:** Yeni alınan ürünleri arkaya, eskileri öne koyun.
- **"Önce tüket" kutusu:** Yakında tüketilmesi gereken ürünleri bir kutuda toplayın.
- **Haftalık plan:** Alışverişi yemek planına göre yapmak, buzdolabında unutulan ürünleri azaltır: [Yeni evliler için haftalık yemek planı](/rehber/yeni-evliler-icin-haftalik-yemek-plani)

## Temizlik

- Haftada bir buzdolabını gözden geçirip bozulan ürünleri atın.
- Ayda bir rafları ve çekmeceleri ılık su ve karbonatla silin.
- Kötü kokuya karşı bir kap karbonatı rafın arkasına koymak yaygın bir yöntemdir.

Temizlik planı için: [Haftalık ev temizliği planı](/rehber/haftalik-ev-temizligi-plani)

## Kapıyı az açın

Buzdolabının kapısını sık ve uzun süre açık tutmak iç sıcaklığı yükseltir ve enerji tüketimini artırır. Ne alacağınızı bilerek açmak hem tazeliği hem enerjiyi korur.`,
    faq: [
      { q: "Çiğ et buzdolabının neresinde saklanır?", a: "Genellikle en soğuk bölüm olan alt rafta, kapalı bir kapta saklanmalıdır; böylece sızıntılar diğer gıdalara damlamaz." },
      { q: "Süt buzdolabı kapağına konur mu?", a: "Kapak rafları buzdolabının en sıcak bölümü olduğu için süt ve yumurtayı iç raflarda saklamak daha doğrudur." },
      { q: "Buzdolabında koku nasıl önlenir?", a: "Yiyecekleri kapaklı kaplarda saklamak, bozulan ürünleri düzenli atmak ve rafın arkasına bir kap karbonat koymak kokuyu azaltır." },
    ],
    services: EV,
    related: ["buzdolabi-secimi", "mutfak-saklama-kaplari", "yeni-evliler-icin-haftalik-yemek-plani", "mutfak-dolabi-duzenleme"],
  },
  {
    slug: "camasir-yikama-rehberi",
    title: "Çamaşır Nasıl Yıkanır? Yeni Evliler İçin Ayırma ve Etiketler",
    metaTitle: "Çamaşır Yıkama Rehberi: Ayırma, Sıcaklık ve Etiketler",
    description: "Çamaşır nasıl ayrılır ve yıkanır? Renk ve kumaşa göre ayırma, yıkama sıcaklığı, etiketteki simgelerin anlamı, deterjan ve yumuşatıcı kullanımı ve çamaşır düzeni bu rehberde.",
    audience: "cift",
    keywords: ["çamaşır nasıl yıkanır", "çamaşır ayırma", "yıkama etiketleri anlamı", "çamaşır kaç derecede yıkanır", "yumuşatıcı kullanımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çamaşırları doğru ayırıp yıkayarak kıyafetlerin ömrünü uzatma rehberi.",
    body: `Yeni evde çamaşır yıkama, ilk haftalarda en çok soru doğuran ev işlerinden biridir. Beyaz bir gömleğin pembeleşmesi ya da sevilen bir kazağın küçülmesi, birkaç basit kurala dikkat ederek önlenebilir. Makine seçimi için: [Çamaşır makinesi seçimi](/rehber/camasir-makinesi-secimi)

> **Not:** Her kıyafetin etiketindeki yıkama talimatı önceliklidir. Aşağıdaki bilgiler genel öneri niteliğindedir.

## Çamaşırları ayırma

- **Beyazlar:** Beyaz tişört, gömlek, iç çamaşırı, nevresim
- **Açık renkler:** Pastel ve açık tonlar
- **Koyu renkler:** Siyah, lacivert, koyu gri; özellikle kotlar
- **Kırmızı ve canlı renkler:** İlk yıkamalarda boya verebilir; ayrı yıkanmalıdır
- **Havlular:** Hav bırakabildikleri için ayrı yıkamak iyi olur

Kumaş türüne göre de ayırın: hassas kumaşlar (ipek, dantel, yün) ayrı ve uygun programda yıkanmalıdır.

## Yıkama sıcaklığı

| Ürün | Genel öneri |
| --- | --- |
| Günlük renkliler | Düşük ve orta sıcaklık |
| Beyaz pamuklular | Daha yüksek sıcaklık (etikete göre) |
| Nevresim ve havlu | Orta ve yüksek sıcaklık |
| Yün ve hassaslar | Soğuk ya da yün programı |

Düşük sıcaklıkta yıkamak çoğu kıyafet için yeterlidir ve renklerin solmasını yavaşlatır.

## Etiketteki simgeler

- **Leğen simgesi:** Yıkama; içindeki sayı ya da nokta sayısı sıcaklığı, el simgesi elde yıkamayı gösterir.
- **Üçgen:** Ağartıcı kullanımı; üzerinde çarpı varsa kullanılmamalıdır.
- **Kare:** Kurutma; içindeki daire kurutma makinesini gösterir.
- **Ütü:** Nokta sayısı ütü sıcaklığını gösterir.
- **Daire:** Kuru temizleme.

Simgenin üzerinde çarpı varsa o işlem yapılmamalıdır.

## Deterjan ve yumuşatıcı

- Deterjanı makinenin ve ambalajın önerdiği miktarda kullanın; fazla deterjan kumaşta kalıntı bırakabilir.
- Havlularda sık yumuşatıcı kullanmak emiciliği azaltabilir.
- Renkliler için renk koruyucu deterjanlar, beyazlar için beyazlatıcı içerenler tercih edilebilir.

## Kurutma ve ütü

Kıyafetleri makineden çıkar çıkmaz silkeleyip asmak kırışıklığı azaltır. Kurutma makinesi kullanıyorsanız etiketi kontrol edin: [Kurutma makinesi gerekli mi?](/rehber/kurutma-makinesi-gerekli-mi). Ütü için: [Ütü seçimi](/rehber/utu-secimi)

## Çamaşır düzeni

- Banyoda ya da yatak odasında iki bölmeli bir kirli sepeti (açık ve koyu) ayırmayı kolaylaştırır.
- Haftada belirli günleri çamaşıra ayırmak birikmeyi önler.
- İşi paylaşmak için: [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi)

Çeyiz tekstillerinin ilk yıkaması için: [Çeyiz yıkama](/rehber/ceyiz-yikama)`,
    faq: [
      { q: "Çamaşırlar nasıl ayrılır?", a: "Beyazlar, açık renkler, koyu renkler ve canlı renkler ayrı yıkanmalı; havlular ve hassas kumaşlar da ayrı tutulmalıdır." },
      { q: "Çamaşır kaç derecede yıkanmalı?", a: "Etiketteki talimat esastır. Genel olarak günlük renkliler düşük-orta, beyaz pamuklular ve nevresimler daha yüksek sıcaklıkta yıkanabilir." },
      { q: "Yıkama etiketindeki çarpılı simge ne demek?", a: "Simgenin üzerinde çarpı varsa o işlem (yıkama, ağartma, kurutma, ütü ya da kuru temizleme) yapılmamalıdır." },
    ],
    services: EV,
    related: ["camasir-makinesi-secimi", "kurutma-makinesi-gerekli-mi", "utu-secimi", "evlilikte-ev-isleri-paylasimi"],
  },
  {
    slug: "bayram-ikramlari",
    title: "Bayramda Misafire Ne İkram Edilir? Yeni Evliler İçin Rehber",
    metaTitle: "Bayram İkramları: Tatlı, Çikolata ve Sunum Fikirleri",
    description: "Bayramda misafire ne ikram edilir? Ramazan ve Kurban Bayramı ikramları, tatlı, çikolata, kolonya ve sunum fikirleri, yeni evliler için bayram hazırlık listesi bu rehberde.",
    audience: "cift",
    keywords: ["bayram ikramları", "bayramda ne ikram edilir", "bayram tatlıları", "bayram misafiri ağırlama", "bayram ikramlık sunumu"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizde bayram misafirlerini ağırlamak için ikram ve sunum rehberi.",
    body: `Evliliğin ilk bayramlarında yeni evinize aile büyükleri, akrabalar ve komşular ziyarete gelir. Bayram ikramları, Türk misafirperverliğinin en sıcak geleneklerinden biridir. İyi bir hazırlıkla bayram günlerini telaşsız geçirebilirsiniz. İlk bayram gelenekleri için: [Gelinin ilk bayramı](/rehber/gelinin-ilk-bayrami)

## Klasik bayram ikramları

- **Kolonya:** Misafiri kapıda ya da oturunca kolonya ile karşılamak yaygın bir gelenektir.
- **Şeker ve çikolata:** Bayram şekeri, lokum ve çikolata kutuları.
- **Tatlı:** Baklava, şöbiyet, sütlü tatlılar ya da ev yapımı bir kek.
- **Kuru pasta ve kurabiye:** Önceden hazırlanabilir ve uzun süre taze kalır.
- **Çay ve Türk kahvesi:** Bayram ziyaretlerinin olmazsa olmazı.
- **Meyve ve şerbet ya da soğuk içecekler.**

## Ramazan Bayramı ve Kurban Bayramı

**Ramazan Bayramı (Şeker Bayramı):** Şeker, lokum, çikolata ve tatlılar ön plandadır.

**Kurban Bayramı:** Ziyaretler genellikle daha uzun olabilir; kavurma, et yemekleri ve öğle ya da akşam yemeği davetleri öne çıkar.

## Sunum fikirleri

- Çikolata ve şekerleri şık bir şekerlik ya da cam kâsede sunun.
- Bayram tatlılarını küçük porsiyonlar halinde tabaklara yerleştirin.
- Çay ve kahve takımlarınızı kullanma zamanı: [Çay ve kahve takımı seçimi](/rehber/cay-ve-kahve-takimi-secimi)
- Masaya küçük bir çiçek ve kolonya şişesi koymak sofrayı tamamlar.

## Hazırlık listesi

| Ne zaman? | Ne yapılır? |
| --- | --- |
| Bayramdan bir hafta önce | Ev temizliği, eksik takımların tamamlanması |
| İki üç gün önce | Kuru pasta, kurabiye ve tatlıların hazırlanması |
| Bir gün önce | Şeker ve çikolataların alınması, meyve alışverişi |
| Bayram sabahı | Çayın demlenmesi, ikramların tabaklara konması |

## Çocuk misafirler

Bayramda çocuklara harçlık ya da küçük hediyeler vermek yaygın bir gelenektir. Ailenizin alışkanlığına göre küçük zarflar ya da şeker paketleri hazırlayabilirsiniz.

## Ziyaret dengesi

Bayramda hem misafir ağırlayıp hem de ziyarete gitmek gerekebilir. Ev ziyaretlerinin saatini aile büyükleriyle önceden konuşmak her iki taraf için de kolaylık sağlar: [Bayramda hangi aileye gidilir?](/rehber/bayramda-hangi-aileye-gidilir)

## Bayramlık

Yeni evli çiftler için bayramlık giymek de güzel bir gelenektir; nişanlılık döneminde başlayan bu gelenek evlilikte de sürebilir: [Nişanlıya bayramlık](/rehber/nisanliya-bayramlik)

Misafir ağırlamanın genel ipuçları için: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)`,
    faq: [
      { q: "Bayramda misafire ne ikram edilir?", a: "Kolonya, şeker ve çikolata, baklava gibi tatlılar, kuru pasta ve kurabiye ile çay ve Türk kahvesi klasik bayram ikramlarıdır." },
      { q: "Bayram ikramları ne zaman hazırlanmalı?", a: "Kuru pasta ve tatlılar iki üç gün önce, şeker ve meyve bir gün önce alınabilir; bayram sabahı çay demlenip ikramlar tabaklara konur." },
      { q: "Kurban Bayramında ne ikram edilir?", a: "Tatlı ve şekerlemelerin yanında kavurma ve et yemekleri öne çıkar; ziyaretler daha uzun olabileceği için yemek davetleri de yaygındır." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["gelinin-ilk-bayrami", "bayramda-hangi-aileye-gidilir", "yeni-evde-ilk-misafir-agirlama", "cay-ve-kahve-takimi-secimi"],
  },
];
