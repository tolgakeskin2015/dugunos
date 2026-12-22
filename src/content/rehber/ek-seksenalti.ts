import type { Guide } from "./types";

/** 86. dalga: kendin yap nikâh şekeri, akıllı ev ürünleri, dış çekim kıyafeti, düğünden sonra gelinlik, akraba ziyaretleri, kitaplık ve vitrin. */
const D = "2026-12-18";

const EV = [
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];

export const EK_SEKSENALTI: Guide[] = [
  {
    slug: "kendin-yap-nikah-sekeri",
    title: "Kendin Yap Nikâh Şekeri: Evde Hazırlama Rehberi",
    metaTitle: "Nikâh Şekeri Evde Nasıl Hazırlanır? Kendin Yap Fikirleri",
    description: "Nikâh şekeri evde nasıl hazırlanır? Malzeme listesi, paketleme seçenekleri, etiket ve not kartı, zaman planı ve el yapımı nikâh şekeri hazırlarken dikkat edilecekler bu rehberde.",
    audience: "cift",
    keywords: ["kendin yap nikah şekeri", "nikah şekeri evde nasıl yapılır", "el yapımı nikah şekeri", "nikah şekeri paketleme", "diy nikah şekeri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh şekerini evde, kendi elinizle hazırlamak için adım adım plan.",
    body: `Nikâh şekerini kendi elinizle hazırlamak hem kişisel bir dokunuş katar hem de hazırlık sürecini ailece paylaşılan keyifli bir etkinliğe dönüştürebilir. Ancak iyi planlanmazsa son haftaya sarkan yorucu bir işe de dönüşebilir. Hazır seçenekler ve fikirler için: [Nikâh şekeri fikirleri](/rehber/nikah-sekeri-fikirleri)

## Önce gerçekçi bir karar verin

- **Adet:** Kaç kişilik hazırlık yapacağınızı belirleyin: [Nikâh şekeri kaç adet olmalı?](/rehber/nikah-sekeri-kac-adet)
- **Zaman:** Paketleme, etiketleme ve kurdele bağlama işleri adet arttıkça uzar. Hafta sonlarını önceden ayırın.
- **Yardım:** Kardeşler, nedimeler ve arkadaşlarla bir "paketleme akşamı" düzenlemek işi hızlandırır ve eğlenceli hale getirir.

## İçerik seçenekleri

- Badem şekeri ya da çikolata (kapalı paketli ürünler hijyen açısından daha güvenlidir)
- Lokum
- Kahve çekirdeği ya da Türk kahvesi paketi
- Küçük kavanozlarda bal ya da reçel
- Tohum paketi ya da küçük saksı bitkisi
- Kokulu sabun ya da mum

Gıda ürünü kullanıyorsanız raf ömrü uzun, ambalajlı ve etiketli ürünleri tercih etmek misafir sağlığı açısından önemlidir.

## Paketleme malzemeleri

- Tül, keten ya da organze kese
- Karton kutu ya da kraft kutu
- Cam kavanoz ve kapak süsü
- Kurdele, sicim ya da rafya
- Kuru çiçek, okaliptüs dalı ya da küçük süs objeleri

Renkleri düğün paletinizle uyumlu seçmek bütünlük sağlar: [Düğün renk paleti](/rehber/dugun-renk-paleti)

## Etiket ve not kartı

İsimleriniz, nikâh tarihi ve kısa bir teşekkür notu içeren küçük kartlar, ev yazıcısıyla basılıp delgeç ve kurdeleyle bağlanabilir. Yazı fikirleri için: [Nikâh şekeri yazıları](/rehber/nikah-sekeri-yazilari)

## Zaman planı

| Ne zaman? | Ne yapılır? |
| --- | --- |
| 6-8 hafta önce | İçerik ve paketlemeye karar verin, deneme paketi yapın |
| 4-6 hafta önce | Malzemeleri toplu alın |
| 2-4 hafta önce | Etiketleri basın, paketlemeye başlayın |
| Son hafta | Gıda ürünlerini (gerekiyorsa) ekleyin, kutulara yerleştirin |

## Dikkat edilecekler

- Önce bir deneme paketi hazırlayıp nasıl göründüğüne birlikte karar verin.
- Malzemeleri biraz fazla alın; kırılan ve bozulan paketler olur.
- Hazırlananları nemden ve güneşten uzak, serin bir yerde saklayın.
- Dağıtımı kimin yapacağını önceden belirleyin: [Nikâh şekeri dağıtımı](/rehber/nikah-sekeri-dagitimi)

Şeker yerine bir hayır kurumuna bağış yapmayı düşünüyorsanız: [Nikâh şekeri yerine bağış](/rehber/nikah-sekeri-yerine-bagis)`,
    faq: [
      { q: "Nikâh şekeri evde nasıl hazırlanır?", a: "İçerik ve paketlemeye karar verip bir deneme paketi yapın, malzemeleri toplu alın, etiketleri basın ve düğünden birkaç hafta önce yardım alarak paketlemeye başlayın." },
      { q: "El yapımı nikâh şekerine ne konur?", a: "Ambalajlı badem şekeri, çikolata, lokum, kahve, küçük kavanozda bal ya da reçel, tohum paketi veya kokulu sabun sık tercih edilen seçeneklerdir." },
      { q: "Nikâh şekeri ne kadar önce hazırlanmalı?", a: "Paketlemeye düğünden 2-4 hafta önce başlamak rahat bir zaman tanır; gıda ürünlerini mümkünse son haftaya bırakın." },
    ],
    services: [
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["nikah-sekeri-fikirleri", "nikah-sekeri-kac-adet", "nikah-sekeri-yazilari", "nikah-sekeri-dagitimi"],
  },
  {
    slug: "akilli-ev-urunleri",
    title: "Yeni Ev İçin Akıllı Ev Ürünleri: Neler Gerçekten İşe Yarar?",
    metaTitle: "Akıllı Ev Ürünleri: Yeni Evliler İçin Başlangıç Rehberi",
    description: "Yeni ev için akıllı ev ürünleri nelerdir, hangisi gerçekten işe yarar? Akıllı priz, ampul, termostat, kamera, kapı kilidi ve robot süpürge seçerken dikkat edilecekler bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["akıllı ev ürünleri", "akıllı priz", "akıllı ampul", "akıllı termostat", "yeni ev akıllı ev sistemi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizi adım adım akıllı hale getirmek için pratik bir rehber.",
    body: `Akıllı ev ürünleri; ışıkları, ısıtmayı ve bazı cihazları telefondan ya da sesli komutla kontrol etmenizi sağlar. Yeni eve taşınırken bu ürünleri baştan planlamak, sonradan kablo ve priz değişikliği yapmaktan daha kolaydır. Ancak her ürün her ev için gerekli değildir. Taşınma hazırlığı için: [Yeni eve abonelik işlemleri](/rehber/yeni-eve-abonelik-islemleri)

## Önce ekosisteme karar verin

Akıllı ev ürünleri genellikle bir uygulama ya da sesli asistan üzerinden yönetilir. Farklı markaların ürünlerini aynı uygulamada toplayabilmek için ortak standartları destekleyen ürünleri seçmek ileride işinizi kolaylaştırır. Her ürün için ayrı uygulama kullanmak kısa sürede karmaşık hale gelir.

## Başlangıç için en kullanışlı ürünler

- **Akıllı priz:** Var olan bir cihazı (lamba, kettle, ısıtıcı) uzaktan açıp kapatmanızı ve zamanlamanızı sağlar. Akıllı eve en ucuz ve en kolay giriştir.
- **Akıllı ampul ya da şerit LED:** Renk ve parlaklığı ayarlayabilir, sabah uyanma ya da akşam film modu gibi senaryolar kurabilirsiniz. Aydınlatma planı için: [Avize ve aydınlatma seçimi](/rehber/avize-ve-aydinlatma-secimi)
- **Akıllı termostat:** Kombiyi zamanlayarak ve uzaktan kontrol ederek konforu artırır, gereksiz ısınmayı azaltmaya yardımcı olabilir: [Yeni evde ısınma ve kombi](/rehber/yeni-evde-isinma-ve-kombi)
- **Robot süpürge:** Günlük toz alma işini üstlenir: [Robot süpürge seçimi](/rehber/robot-supurge-secimi)

## Güvenlik ürünleri

- **Kapı ve pencere sensörü:** Açıldığında telefona bildirim gönderir.
- **İç ve dış kamera:** Balayı ya da tatil sırasında içiniz rahat eder.
- **Duman ve su kaçağı sensörü:** Erken uyarı sağlar.
- **Akıllı kapı kilidi:** Şifre ya da telefonla açılır; kurulumdan önce kapınızla uyumunu kontrol edin.

Ev güvenliğinin diğer adımları için: [Yeni evde güvenlik](/rehber/yeni-evde-guvenlik)

## Gizlilik ve güvenlik

- Cihazların varsayılan şifrelerini değiştirin.
- Uygulama ve cihaz güncellemelerini düzenli yapın.
- Kameraları yatak odası gibi özel alanlara yerleştirmeyin.
- Modeminizin şifresini güçlü tutun; mümkünse akıllı cihazlar için ayrı bir ağ kullanın.

## Adım adım ilerleyin

Her şeyi bir anda almak yerine, en çok kullanacağınız bir iki ürünle başlayın. Gerçekten işinize yarayanları gördükçe sistemi büyütmek bütçeyi korur. Akıllı ürünler aynı zamanda düğün hediye listesine eklenebilecek pratik seçeneklerdir: [Düğün hediye listesi](/rehber/dugun-hediye-listesi)`,
    faq: [
      { q: "Akıllı eve nereden başlanmalı?", a: "Akıllı priz ve akıllı ampul, kurulumu kolay ve uygun maliyetli oldukları için en iyi başlangıç ürünleridir." },
      { q: "Akıllı termostat işe yarar mı?", a: "Kombiyi zamanlama ve uzaktan kontrol imkânı sunar; konforu artırır ve gereksiz ısınmayı azaltmaya yardımcı olabilir. Kombinizle uyumunu önceden kontrol edin." },
      { q: "Akıllı ev cihazları güvenli mi?", a: "Varsayılan şifreleri değiştirmek, güncellemeleri düzenli yapmak ve güçlü bir modem şifresi kullanmak riskleri önemli ölçüde azaltır." },
    ],
    services: EV,
    related: ["robot-supurge-secimi", "yeni-evde-guvenlik", "avize-ve-aydinlatma-secimi", "kucuk-ev-aletleri-listesi"],
  },
  {
    slug: "dis-cekim-kiyafeti",
    title: "Dış Çekim Kıyafeti: Nişan ve Düğün Çekimi İçin Çift Kombinleri",
    metaTitle: "Dış Çekim Kıyafeti Nasıl Seçilir? Çift Kombin Fikirleri",
    description: "Nişan, save the date ve dış çekim için ne giyilir? Çift kombin fikirleri, renk uyumu, mekâna ve mevsime göre kıyafet, ayakkabı ve kıyafet değişimi ipuçları bu rehberde.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["dış çekim kıyafeti", "nişan çekimi kombin", "save the date kıyafet", "çift fotoğraf kombin", "dış çekimde ne giyilir"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Dış çekimde fotoğraflarda uyumlu ve rahat görünmek için kıyafet rehberi.",
    body: `Nişan çekimi, save the date ya da düğün öncesi dış çekimlerde kıyafet seçimi, fotoğrafların havasını doğrudan belirler. Gelinlik ve damatlık dışındaki bu çekimlerde daha özgür kombinler yapabilirsiniz; ama uyum ve rahatlık önemlidir. Çekim fikirleri için: [Düğün dış çekim fikirleri](/rehber/dugun-dis-cekim-fikirleri)

## Uyumlu ama aynı değil

Çiftlerin birebir aynı renkte giyinmesi yerine aynı renk ailesinden tamamlayıcı tonlar seçmesi fotoğraflarda daha doğal durur. Örneğin:

- Krem elbise ve bej ya da açık gri pantolon
- Toz pembe elbise ve lacivert gömlek
- Toprak tonları: hardal, kiremit ve haki
- Klasik bir seçim: Siyah ve beyaz

Genel uyum için: [Gelin ve damat kıyafet uyumu](/rehber/gelin-damat-kiyafet-uyumu)

## Mekâna göre kıyafet

| Mekân | Önerilen stil |
| --- | --- |
| Doğa, orman, kır | Akışkan elbise, keten gömlek, toprak tonları |
| Sahil | Hafif kumaşlar, açık renkler, sandalet |
| Şehir, tarihî sokaklar | Şık ve modern kombinler, ceket, trençkot |
| Stüdyo | Sade renkler ya da tek renk zemine uyumlu tonlar |

Mekân kararı için: [Stüdyo mu dış çekim mi?](/rehber/studyo-mu-dis-cekim-mi)

## Kaçınılması gerekenler

- Büyük logolar ve yazılı tişörtler
- Çok küçük ve yoğun desenler (kamerada titreşim etkisi yaratabilir)
- Neon renkler
- Yeni alınmış ve hiç denenmemiş ayakkabılar

## Mevsime göre

- **İlkbahar ve yaz:** Açık tonlar, pastel renkler, hafif kumaşlar
- **Sonbahar:** Bordo, hardal, kahverengi; triko ve ceketler
- **Kış:** Uzun kaban, atkı, bere; koyu ve sıcak tonlar karla güzel kontrast yaratır

## Kıyafet değişimi

Uzun bir çekimde iki farklı kombin hazırlamak fotoğraflara çeşitlilik katar: biri daha şık, diğeri daha gündelik. Değişim için mekânda uygun bir alan olup olmadığını fotoğrafçıya sorun. Saç ve makyajın her iki kombine de uyması önemlidir.

## Ayakkabı ve aksesuar

Doğa çekimlerinde yürüyüş için rahat bir ayakkabı yanınızda olsun; fotoğraf anında değiştirebilirsiniz. Şapka, hasır çanta ya da şal gibi aksesuarlar kareye hikâye katar. Nişan çekimi için ayrıca: [Nişan fotoğraf çekimi](/rehber/nisan-fotograf-cekimi)`,
    faq: [
      { q: "Dış çekimde çiftler aynı renk mi giymeli?", a: "Birebir aynı renk yerine aynı renk ailesinden tamamlayıcı tonlar seçmek fotoğraflarda daha doğal ve uyumlu durur." },
      { q: "Dış çekimde hangi kıyafetlerden kaçınılmalı?", a: "Büyük logolar, yazılı tişörtler, çok küçük yoğun desenler, neon renkler ve denenmemiş ayakkabılardan kaçınmak iyi olur." },
      { q: "Dış çekimde kaç kıyafet değiştirilir?", a: "Uzun bir çekimde biri şık, biri gündelik iki kombin çeşitlilik sağlar; mekânda değişim alanı olup olmadığını önceden sorun." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Abiye", href: "/kategori/abiye" },
    ],
    related: ["dugun-dis-cekim-fikirleri", "studyo-mu-dis-cekim-mi", "nisan-fotograf-cekimi", "gelin-damat-kiyafet-uyumu"],
  },
  {
    slug: "gelinlik-dugunden-sonra-ne-yapilir",
    title: "Gelinlik Düğünden Sonra Ne Yapılır? Saklama, Satma, Dönüştürme",
    metaTitle: "Düğünden Sonra Gelinlik Ne Yapılır? 5 Seçenek",
    description: "Düğünden sonra gelinlik ne yapılır? Saklamak, satmak, bağışlamak, kiraya vermek ya da dönüştürmek; her seçeneğin artıları, dikkat edilecekler ve karar verme ipuçları bu rehberde.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik düğünden sonra ne yapılır", "gelinlik satmak", "gelinlik bağışlamak", "gelinlik saklama", "gelinliği dönüştürmek"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Düğünden sonra gelinliğiniz için saklama, satma, bağış ve dönüştürme seçenekleri.",
    body: `Düğün bittikten sonra birçok gelinin aklına gelen ilk sorulardan biri "Gelinliğimi ne yapacağım?" olur. Kesin bir doğru yoktur; duygusal bağınız, evinizdeki yer ve gelinliğin durumu kararı belirler. Önce gelinliği temizletmek, hangi seçeneği seçerseniz seçin ilk adımdır: [Gelinlik temizliği ve saklama](/rehber/gelinlik-temizligi-ve-saklama)

## 1. Saklamak

Gelinliği bir hatıra olarak saklamak en yaygın tercihtir.

- Profesyonel temizlikten sonra asitsiz kâğıtla katlanmış şekilde, nefes alan bir kutuda saklayın.
- Plastik torbada uzun süre bekletmek sararmaya yol açabilir.
- Nem ve güneşten uzak, serin bir dolap idealdir.

Gelinliğin yanında buket, duvak ve ayakkabı gibi hatıraları da bir kutuda toplayabilirsiniz: [Düğün hatıra kutusu](/rehber/dugun-hatira-kutusu)

## 2. Satmak

İkinci el gelinlik pazarı oldukça canlıdır. Satmak isterseniz:

- Temizlenmiş ve gerekli küçük onarımları yapılmış olması değerini korur.
- Net, gün ışığında çekilmiş fotoğraflar ve doğru beden bilgisi verin.
- Tadilat yapıldıysa bunu açıkça belirtin.

Alıcı tarafın dikkat ettikleri için: [İkinci el gelinlik](/rehber/ikinci-el-gelinlik)

## 3. Kiraya vermek ya da ödünç vermek

Yakın bir arkadaşınıza ya da akrabanıza ödünç vermek gelinliğe ikinci bir anlam katar. Ödünç verirken tadilat ve temizlik konusunda önceden anlaşmak sonradan yaşanabilecek kırgınlıkları önler.

## 4. Bağışlamak

Bazı dernekler ve sosyal yardım kuruluşları, gelinlik alma imkânı olmayan gelinlere destek için gelinlik bağışı kabul eder. Bağış yapmadan önce kurumun gerçekten gelinlik kabul edip etmediğini ve teslim koşullarını sorun.

## 5. Dönüştürmek

- **Nikâh ya da kına kıyafeti:** Bir terzi gelinliği daha kısa ve sade bir elbiseye dönüştürebilir.
- **Hatıra objeleri:** Kumaştan yastık kılıfı, çerçeveli bir parça, bebek için bir örtü ya da yıldönümü için bir aksesuar.
- **Gelecek nesil:** Dantel ya da tül parçaları ileride çocuğunuzun düğününde bir detay olarak kullanılabilir.

Tadilat ve dönüşüm için: [Gelinlik tadilatı](/rehber/gelinlik-tadilati)

## Karar verirken

- Gelinliğe duygusal bağınız güçlüyse acele etmeyin; birkaç ay sonra karar vermek daha sağlıklı olabilir.
- Kiralık gelinlik kullandıysanız teslim tarihine ve temizlik koşullarına dikkat edin.
- Eviniz küçükse saklama alanı da hesaba katılmalı.`,
    faq: [
      { q: "Gelinlik düğünden sonra satılır mı?", a: "Evet, ikinci el gelinlik pazarı oldukça canlıdır. Temizlenmiş, onarılmış ve iyi fotoğraflanmış gelinlikler daha kolay alıcı bulur." },
      { q: "Gelinlik nasıl saklanır?", a: "Profesyonel temizlikten sonra asitsiz kâğıtla katlanıp nefes alan bir kutuda, nem ve güneşten uzak saklanmalıdır; plastik torba uzun sürede sararmaya yol açabilir." },
      { q: "Gelinlik başka bir şeye dönüştürülebilir mi?", a: "Bir terzi gelinliği kısa bir elbiseye dönüştürebilir; kumaşından yastık kılıfı ya da çerçeveli hatıra gibi objeler de yapılabilir." },
    ],
    services: [
      { label: "Gelinlik", href: "/kategori/gelinlik" },
      { label: "İkinci el ürünler", href: "/kategori/ikinci-el-urunler" },
    ],
    related: ["gelinlik-temizligi-ve-saklama", "ikinci-el-gelinlik", "gelinlik-tadilati", "dugun-hatira-kutusu"],
  },
  {
    slug: "dugun-sonrasi-akraba-ziyaretleri",
    title: "Düğün Sonrası Akraba Ziyaretleri: Kime, Ne Zaman, Nasıl?",
    metaTitle: "Düğünden Sonra Akraba Ziyareti: Sıra ve Görgü Kuralları",
    description: "Düğünden sonra akraba ziyaretleri nasıl yapılır? Ziyaret sırası, el öpme geleneği, ne götürülür, ziyaretlerin süresi ve yeni evli çiftin karşılama davetleri bu rehberde.",
    audience: "cift",
    keywords: ["düğün sonrası akraba ziyareti", "yeni evliler el öpmeye gider mi", "düğünden sonra ziyaret sırası", "yeni evli ziyareti", "yeni gelin ziyaret"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğünden sonraki akraba ziyaretlerini planlamak için pratik bir rehber.",
    body: `Düğün ve balayının ardından birçok ailede yeni evli çiftin büyükleri ziyaret etmesi beklenir. Bu ziyaretler hem düğüne gelen ve takı takan akrabalara teşekkür etmenin hem de yeni aileyle bağ kurmanın bir yoludur. Gelenekler yöreye ve aileye göre değişir; en doğrusu iki ailenin beklentilerini önceden konuşmaktır. Düğün sonrası diğer işler için: [Düğün sonrası yapılacaklar](/rehber/dugun-sonrasi-yapilacaklar)

## Ziyaret sırası

Yaygın bir yaklaşım, önce iki tarafın en yaşlı büyüklerini ziyaret etmektir: dedeler, nineler, ardından amca, dayı, hala ve teyzeler. İki taraf arasında denge kurmak, kimsenin kırılmaması için önemlidir. Bayram ziyaretlerinde olduğu gibi sıralamayı önceden konuşmak işleri kolaylaştırır: [Bayramda hangi aileye gidilir?](/rehber/bayramda-hangi-aileye-gidilir)

## Ne zaman yapılır?

Ziyaretler genellikle balayı dönüşünden sonraki ilk haftalarda başlar. Bazı yörelerde düğünün ertesi günleri yapılan özel gelenekler de vardır: [Paça günü](/rehber/paca-gunu). Çok yoğun bir program yerine, haftada birkaç ziyaretle yaymak hem sizi hem ev sahiplerini rahatlatır. İlk haftanın akışı için: [Düğünden sonraki ilk hafta](/rehber/dugunden-sonraki-ilk-hafta)

## El öpme ve karşılama

Birçok ailede yeni evli çift büyüklerin elini öper; büyükler de çifte hayır dualarıyla küçük bir hediye ya da harçlık verebilir. Bu gelenek ailenin alışkanlığına bağlıdır; eşinizin ailesinde nasıl yapıldığını önceden sormak iyi olur.

## Ne götürülür?

- Bir kutu çikolata ya da lokum
- Pastane tatlısı ya da kuru pasta
- Çiçek
- Balayından getirilen küçük bir hatıra

Pahalı hediyeler gerekmez; özen ve ziyaretin kendisi önemlidir.

## Ziyaretin süresi

Ziyaretler genellikle bir saat civarında tutulur. Yemek daveti varsa daha uzun sürebilir. Ev sahibinin yorulmaması, özellikle yaşlı büyükler söz konusu olduğunda önemlidir.

## Karşılama davetleri

Ziyaretlerin bir kısmını yeni evinizde, akrabaları davet ederek de tamamlayabilirsiniz. Böylece hem yeni evinizi göstermiş hem de birden fazla kişiyle aynı anda buluşmuş olursunuz: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)

## Teşekkür

Düğüne gelemeyen ya da uzakta yaşayan akrabalara bir telefon ya da mesajla teşekkür etmek de ilişkileri sıcak tutar: [Düğün sonrası teşekkür mesajları](/rehber/dugun-sonrasi-tesekkur-mesajlari)`,
    faq: [
      { q: "Düğünden sonra akrabalara ziyarete gidilir mi?", a: "Birçok ailede yeni evli çiftin büyükleri ziyaret etmesi beklenir; bu ziyaretler teşekkür etmek ve yeni aileyle bağ kurmak için güzel bir fırsattır." },
      { q: "Ziyaret sırası nasıl belirlenir?", a: "Yaygın yaklaşım önce iki tarafın en yaşlı büyüklerini ziyaret etmek ve taraflar arasında denge kurmaktır. Sıralamayı ailelerle önceden konuşmak iyi olur." },
      { q: "Akraba ziyaretine ne götürülür?", a: "Bir kutu çikolata, lokum, tatlı, çiçek ya da balayından getirilen küçük bir hatıra yeterlidir." },
    ],
    services: [
      { label: "Çiçekçi", href: "/kategori/cicekci" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["dugun-sonrasi-yapilacaklar", "dugunden-sonraki-ilk-hafta", "bayramda-hangi-aileye-gidilir", "dugun-sonrasi-tesekkur-mesajlari"],
  },
  {
    slug: "kitaplik-ve-vitrin-secimi",
    title: "Kitaplık ve Vitrin Seçimi: Yeni Ev İçin Rehber",
    metaTitle: "Kitaplık ve Vitrin Nasıl Seçilir? Ölçü ve Malzeme",
    description: "Yeni ev için kitaplık ve vitrin nasıl seçilir? Ölçü alma, malzeme, açık ve kapaklı raf farkı, duvara sabitleme, çeyiz ve porselen sergileme ile düzen ipuçları bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["kitaplık seçimi", "vitrin seçimi", "salon vitrini", "duvar kitaplığı", "çeyiz vitrini"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Kitaplık ve vitrin seçerken ölçü, malzeme ve güvenlik rehberi.",
    body: `Kitaplık ve vitrin, salonun karakterini belirleyen mobilyalardır. Kitaplar, fotoğraflar, çeyizden gelen porselen ve kristaller ya da hatıra objeleri bu raflarda sergilenir. Doğru seçim hem depolama hem de dekorasyon açısından fark yaratır. Diğer mobilyalar için: [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi)

## Önce ölçü alın

- Yerleştireceğiniz duvarın genişliğini ve tavan yüksekliğini ölçün.
- Kapı, pencere, priz ve kalorifer peteğinin yerini not edin.
- Kapaklı vitrinlerde kapakların açılma alanını hesaba katın.
- Merdiven ve asansörden geçip geçmeyeceğini kontrol edin.

## Kitaplık türleri

- **Açık raflı:** Hafif ve ferah görünür; toz tutar, düzenli tutulması gerekir.
- **Kapaklı ya da yarı kapaklı:** Alt kısmı kapaklı modeller dağınıklığı gizler.
- **Duvar rafı (modüler):** Küçük evlerde yer kazandırır; ihtiyaca göre büyütülebilir.
- **Merdiven tipi:** Dekoratif bir köşe için uygundur, depolama kapasitesi sınırlıdır.

## Vitrin seçimi

Vitrin, cam kapaklı yapısıyla porselen, kristal ve özel takımların sergilendiği mobilyadır. Seçerken:

- Camın kalınlığına ve menteşelerin sağlamlığına bakın.
- İç aydınlatma, sergilenen objeleri öne çıkarır.
- Raf yüksekliğinin ayarlanabilir olması farklı boyutta eşyaları yerleştirmeyi kolaylaştırır.

Çeyizden gelen takımlar için: [Yemek takımı seçimi](/rehber/yemek-takimi-secimi) ve [Bardak ve cam eşya seçimi](/rehber/bardak-ve-cam-esya-secimi)

## Malzeme

| Malzeme | Özellik |
| --- | --- |
| Masif ahşap | Dayanıklı ve ağır; uzun ömürlü |
| Kaplamalı sunta ya da MDF | Uygun fiyatlı, geniş renk seçeneği |
| Metal | Endüstriyel ve modern görünüm |
| Cam detaylı | Ferah görünüm, dikkatli kullanım ister |

## Güvenlik: duvara sabitleyin

Uzun ve dar mobilyalar devrilme riski taşır. Kitaplık ve vitrinleri mutlaka duvara sabitlemek, özellikle deprem riski olan bölgelerde ve ileride evde çocuk olacaksa çok önemlidir. Ağır eşyaları alt raflara koymak da dengeyi artırır. Ev güvenliği için: [Yeni evde güvenlik](/rehber/yeni-evde-guvenlik)

## Düzen ipuçları

- Kitapları renk ya da boy sırasına göre dizmek düzenli bir görünüm sağlar.
- Rafların bir kısmını boş bırakmak ya da birkaç objeyle dengelemek kalabalık görüntüyü önler.
- Düğün fotoğraflarınızı çerçeveleyip raflara yerleştirmek salona kişisel bir dokunuş katar.

Küçük salonlar için: [Küçük salon düzenleme](/rehber/kucuk-salon-duzenleme)`,
    faq: [
      { q: "Kitaplık ve vitrin duvara sabitlenmeli mi?", a: "Evet. Uzun ve dar mobilyalar devrilme riski taşır; özellikle deprem riski olan bölgelerde ve çocuklu evlerde duvara sabitlemek çok önemlidir." },
      { q: "Vitrinde neler sergilenir?", a: "Genellikle çeyizden gelen porselen ve kristal takımlar, özel bardaklar, hatıra objeleri ve aile fotoğrafları sergilenir." },
      { q: "Küçük salon için kitaplık mı vitrin mi?", a: "Küçük salonlarda modüler duvar rafları ya da alt kısmı kapaklı, sığ kitaplıklar daha az yer kaplar; vitrin ancak sergilenecek takımlar varsa tercih edilebilir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "İkinci el ürünler", href: "/kategori/ikinci-el-urunler" },
    ],
    related: ["yeni-ev-mobilya-secimi", "kucuk-salon-duzenleme", "tv-unitesi-secimi", "yemek-takimi-secimi"],
  },
];
