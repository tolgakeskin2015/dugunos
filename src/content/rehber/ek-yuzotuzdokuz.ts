import type { Guide } from "./types";

/** 139. dalga: paylaşım ve tebrik sözleri — düğün fotoğrafı, balayı, söz, katılamama, kız isteme, yeni ev, bekarlığa veda, evlilik teklifi. */
const D = "2026-12-19";

const NOT_SOZ = "> **Not:** Bu sayfadaki cümleler DüğünOS ekibi tarafından örnek olarak yazılmıştır. Dilediğiniz gibi uyarlayabilirsiniz; şarkı sözü ve başkasına ait şiir paylaşırken eserin sahibini belirtmeyi unutmayın.";

const FOTO = [
  { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
  { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
];

export const EK_YUZOTUZDOKUZ: Guide[] = [
  {
    slug: "dugun-fotografi-paylasim-sozleri",
    title: "Düğün Fotoğrafı Paylaşım Sözleri: Kısa ve Anlamlı Notlar",
    metaTitle: "Düğün Fotoğrafı İçin Paylaşım Sözleri ve Açıklamalar",
    description: "Düğün fotoğraflarınızı paylaşırken kullanabileceğiniz kısa, romantik, esprili ve teşekkür içeren açıklama sözleri, ilk paylaşım için öneriler ve paylaşırken dikkat edilecekler.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün fotoğrafı paylaşım sözleri", "düğün paylaşımı açıklama", "evlendik paylaşımı", "düğün instagram sözleri", "düğün fotoğrafı için söz"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Düğün fotoğraflarınızın altına yazabileceğiniz özgün ve kısa paylaşım sözleri.",
    body: `Düğünden sonra ilk fotoğrafları paylaşmak, o günün heyecanını sevdiklerinizle yeniden yaşamanın güzel bir yoludur. Açıklama kısmına ne yazacağınızı bulmak ise bazen fotoğrafı seçmekten daha zordur. Aşağıdaki örnekleri kendi hikâyenize göre değiştirerek kullanabilirsiniz.

## Kısa ve sade sözler

- Bugünden sonra hep "biz".
- Ve sonsuza dek başladı.
- Aynı yola, aynı hayale.
- Bir ömür boyu yan yana.
- Evet dedik, iyi ki dedik.

## Romantik sözler

- Hayatımın en güzel gününü, hayatımın insanıyla yaşadım.
- Seninle başlayan her sabah, yeni bir mutluluk demek.
- Bir ömrü paylaşmak için seni seçtim, her gün yeniden seçeceğim.
- Elini tuttuğum gün, evimi buldum.

## Esprili sözler

- Resmî olarak birbirimize katlanma belgemizi aldık.
- Artık kumanda kimde olacak tartışmasını yasal zeminde yapacağız.
- Düğün bitti, şimdi asıl macera başlıyor: ortak dolap.

## Teşekkür içeren paylaşımlar

- Bu günü bizimle paylaşan herkese gönülden teşekkür ederiz. Siz olmasaydınız bu kadar güzel olmazdı.
- Ailelerimize, dostlarımıza ve emeği geçen herkese sevgiyle.
- Fotoğraflar için sevgili fotoğrafçımıza, her an için siz değerli misafirlerimize teşekkürler.

## Aile ve gelenek temalı

- İki aile, bir sofra, bir ömür.
- Büyüklerimizin duasıyla, yeni yuvamıza.

## İlk paylaşım için öneriler

İlk paylaşımda en sevdiğiniz tek bir kare, uzun bir albümden daha etkili olabilir. Profesyonel fotoğraflar gelene kadar misafirlerin çektiği anlık karelerle küçük bir teşekkür paylaşımı yapabilirsiniz. Fotoğrafçınızın fotoğrafları paylaşırken kendisini etiketlemenizi isteyip istemediğini sormak da nazik bir adımdır.

## Paylaşırken dikkat edilecekler

Misafirlerin ve özellikle çocukların yer aldığı fotoğrafları paylaşmadan önce onların ya da ailelerinin rızasını almak önemlidir. Düğün tarihi, adres ve konaklama bilgilerini anlık paylaşmak güvenlik açısından risk oluşturabilir. Ortak bir düğün etiketi belirlemek, tüm fotoğrafları tek yerde toplamanıza yardımcı olur.

${NOT_SOZ}`,
    faq: [
      { q: "Düğün fotoğrafının altına ne yazılır?", a: "Kısa ve samimi bir cümle, bir teşekkür notu ya da ikinize özel bir espri en çok beğenilen paylaşım açıklamalarıdır." },
      { q: "Düğün fotoğrafları ne zaman paylaşılmalı?", a: "Bu tamamen çiftin tercihidir. Bazı çiftler aynı gece anlık bir kare, profesyonel fotoğraflar gelince albüm paylaşır." },
      { q: "Misafirlerin fotoğraflarını paylaşmak doğru mu?", a: "Paylaşmadan önce özellikle çocukların ve yakın plan görünen misafirlerin ya da ailelerinin rızasını almak doğru olur." },
    ],
    services: FOTO,
    related: ["dugun-sosyal-medya-paylasimi", "dugun-sonrasi-tesekkur-mesajlari", "misafir-fotograflarini-toplama", "evlilik-tebrik-mesajlari"],
  },
  {
    slug: "balayi-paylasim-sozleri",
    title: "Balayı Paylaşım Sözleri: Fotoğraflarınız İçin Kısa Notlar",
    metaTitle: "Balayı Paylaşım Sözleri ve Fotoğraf Açıklamaları",
    description: "Balayı fotoğraflarınız için romantik, kısa, esprili ve doğa temalı paylaşım sözleri; deniz, şehir ve dağ balayıları için örnekler ve balayında güvenli paylaşım önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["balayı paylaşım sözleri", "balayı instagram sözleri", "balayı fotoğrafı açıklama", "balayı sözleri kısa", "deniz balayı sözleri"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Balayı fotoğraflarınızı paylaşırken kullanabileceğiniz özgün ve kısa sözler.",
    body: `Balayı, evliliğin ilk ortak yolculuğudur ve çoğu çift bu anları paylaşmak ister. Fotoğraf hazır, peki altına ne yazılır? Aşağıdaki örnekleri kendi rotanıza ve tarzınıza göre uyarlayabilirsiniz.

## Kısa balayı sözleri

- İlk yolculuğumuz, ilk hatıramız.
- Evlilik, bu manzarayla başlar.
- Yeni soyadı, yeni rota.
- İkimiz, bir bavul, sonsuz yol.
- Balayındayız, lütfen rahatsız etmeyin.

## Romantik sözler

- Dünyanın neresine gidersek gidelim, en güzel manzara yanımdaki.
- Bu yolculuk birkaç günlük, bizimki bir ömürlük.
- Gün batımı güzel ama seninle izlemek daha güzel.

## Deniz ve sahil için

- Dalgalar sakin, kalbimiz hâlâ düğün heyecanında.
- Tuzlu su, sıcak kum ve bir ömürlük söz.
- Deniz mavisi, yeni başlangıçların rengi.

## Şehir balayı için

- Yeni sokaklar, aynı el.
- Haritada kaybolmak, seninle bulunmak.
- Her köşede bir kahve, her kahvede bir hatıra.

## Dağ ve doğa için

- Bulutlara yakın, birbirimize daha yakın.
- Sessiz bir orman, sıcak bir kahve ve sen.

## Dönüşte paylaşılacak albüm için

- Bavullar boşaldı, anılar dolu.
- Döndük ama aklımız hâlâ orada.
- İlk ortak tatilimizden geriye kalan en güzel şey: birbirimizi daha çok tanımak.

## Fotoğraf seçerken

Balayı albümünde her gün için bir ya da iki kare seçmek, uzun ve tekrar eden bir albümden daha keyifli bir hikâye anlatır. Manzara fotoğraflarının yanında ikinizin doğal ve samimi anlarını da ekleyin. Telefonla çekilen fotoğraflarda güneşi arkanıza almamak ve sabah ya da akşamüstü ışığını tercih etmek daha güzel sonuç verir.

## Esprili sözler

- Düğünün yorgunluğunu atıyoruz, düğün borçlarını sonra düşüneceğiz.
- Balayında öğrendiğimiz ilk şey: Bavulu kimin hazırladığını sorgulamamak.

## Balayında güvenli paylaşım

Konumunuzu anlık paylaşmak yerine fotoğrafları birkaç saat sonra ya da dönüşte paylaşmak, hem güvenlik hem de mahremiyet açısından daha rahat olabilir. Evinizin boş olduğunu herkese duyurmamak da önemli bir önlemdir. Telefon başında geçen saatleri sınırlamak ise balayının asıl amacını, birlikte vakit geçirmeyi korur.

${NOT_SOZ}`,
    faq: [
      { q: "Balayı fotoğrafının altına ne yazılır?", a: "Rotanıza uygun kısa bir cümle, romantik bir not ya da ikinize özel bir espri en çok tercih edilen açıklamalardır." },
      { q: "Balayında anlık konum paylaşmak doğru mu?", a: "Güvenlik ve mahremiyet açısından fotoğrafları bir süre sonra ya da dönüşte paylaşmak daha rahat olabilir." },
      { q: "Balayı paylaşımlarında şarkı sözü kullanılabilir mi?", a: "Kullanılabilir, ancak eserin sahibini belirtmek doğru olur. Kendi yazdığınız kısa bir cümle ise paylaşımı daha kişisel kılar." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["balayi-planlama-rehberi", "dugun-sosyal-medya-paylasimi", "dugun-fotografi-paylasim-sozleri", "balayi-valizi-listesi"],
  },
  {
    slug: "soz-tebrik-mesajlari",
    title: "Söz Tebrik Mesajları: Hayırlı Olsun Sözleri ve Notları",
    metaTitle: "Söz Tebrik Mesajları ve Hayırlı Olsun Sözleri",
    description: "Söz kesen çifte ve ailelerine gönderilecek tebrik mesajları: samimi, resmî, kısa ve dualı hayırlı olsun sözleri, çiftin kendi söz paylaşımı için cümleler ve mesaj yazma ipuçları.",
    audience: "cift",
    topic: "kina",
    keywords: ["söz tebrik mesajları", "söz hayırlı olsun mesajı", "söz kesme mesajı", "söz paylaşım sözleri", "sözlenen çifte mesaj"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Söz kesen çifte ve ailelerine gönderebileceğiniz özgün tebrik ve hayırlı olsun mesajları.",
    body: `Söz, iki ailenin birbirine verdiği ilk resmî sözdür ve çoğu zaman yakın bir çevreyle kutlanır. Davette bulunamayanlar ya da tebriklerini yazılı iletmek isteyenler için kısa ve içten bir mesaj çok değerlidir.

## Samimi mesajlar (arkadaşa ve kardeşe)

- Sözünüz hayırlı olsun! Bu güzel yolun ilk adımında hep yanınızdayız.
- Yüzükleriniz uğurlu, gönülleriniz hep bir olsun. Nice güzel günlere!
- Seni bu kadar mutlu görmek çok güzel. Söz yüzüğün hep parlasın.
- Kardeşim, sözün hayırlı olsun. Düğününde ilk halayı ben çekeceğim.

## Resmî mesajlar (iş arkadaşı ve akraba)

- Söz merasiminizi tebrik eder, hayırlı ve mutlu bir birliktelik dileriz.
- İki ailenin bu güzel gününü kutlar, sözünüzün hayırlı olmasını dileriz.
- Değerli ailenize ve sözlenen çiftimize sağlık, huzur ve mutluluk dileklerimizle.

## Dualı ve geleneksel mesajlar

- Allah bir yastıkta kocatsın, sözünüz hayırlı olsun.
- Rabbim gönüllerinizi hep bir eylesin, mutluluğunuz daim olsun.

## Kısa kart notları

- Sözünüz hayırlı olsun.
- Mutluluğunuz hep sürsün.
- Bu güzel başlangıca sevgilerimizle.

## Çiftin kendi paylaşımı için

- Ailelerimizin huzurunda, ilk sözümüzü verdik.
- Bir söz, bir yüzük ve bir ömrün başlangıcı.
- Ve resmen sözlüyüz.

## Ailelere gönderilecek mesajlar

Söz, ailelerin de mutluluğudur. Çiftin anne ve babasına "Çocuklarınızın sözü hayırlı olsun, mutluluklarını görmek nasip olsun" gibi kısa bir mesaj göndermek, özellikle büyükler tarafından çok takdir edilir.

## Mesaj yazarken dikkat edilecekler

Mesajı çiftin size yakınlığına göre ayarlayın; çok resmî bir dil yakın bir arkadaşa soğuk, çok esprili bir dil ise büyüklere uygunsuz gelebilir. Kalabalık gruplara toplu mesaj yerine kısa ama kişisel bir not daha etkilidir. Söz bazen yalnızca yakın aileye duyurulur; çift henüz paylaşmadıysa sosyal medyada tebrik etmeden önce bekleyin.

${NOT_SOZ}`,
    faq: [
      { q: "Söz kesen birine ne denir?", a: "En yaygın tebrik \"Sözünüz hayırlı olsun\" sözüdür. Buna yakınlığınıza göre kısa ve içten bir dilek ekleyebilirsiniz." },
      { q: "Söz ve nişan tebrikleri farklı mı?", a: "Benzerdir. Sözde genellikle \"hayırlı olsun\" vurgusu öne çıkar; nişan mesajları için ayrı rehberimize de bakabilirsiniz." },
      { q: "Sosyal medyada söz tebriki yapmak uygun mu?", a: "Çift sözü kendisi paylaştıysa uygundur. Henüz duyurmadıysa özel mesajla tebrik etmek daha nazik olur." },
    ],
    services: [
      { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" },
      { label: "Alyans", href: "/kategori/alyans" },
    ],
    related: ["nisan-tebrik-mesajlari", "nisan-ve-soz-organizasyonu", "soz-yuzugu-ve-nisan-yuzugu", "evlilik-tebrik-mesajlari"],
  },
  {
    slug: "dugune-katilamama-mesaji",
    title: "Düğüne Katılamama Mesajı: Nazikçe Özür Dileme Örnekleri",
    metaTitle: "Düğüne Gelemeyeceğini Nasıl Söylersin? Mesaj Örnekleri",
    description: "Düğüne katılamayacağınızı nazikçe nasıl bildirirsiniz? Yakın arkadaş, akraba ve iş arkadaşı için mesaj örnekleri, ne zaman haber verilmeli, hediye göndermek ve sonradan tebrik.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["düğüne katılamama mesajı", "düğüne gelemeyeceğim mesajı", "düğün davetine olumsuz yanıt", "lcv katılamıyorum", "düğüne gidemeyince ne yapılır"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün davetine katılamayacağınızı kırmadan bildirmenin yolları ve örnek mesajlar.",
    body: `Her davete katılmak mümkün olmayabilir: iş, sağlık, şehir dışı ya da aynı güne denk gelen başka bir plan. Önemli olan, katılamayacağınızı zamanında ve nazikçe bildirmektir. Bu, çiftin planlamasına da büyük kolaylık sağlar.

## Ne zaman haber verilmeli?

Davetiyede LCV tarihi varsa bu tarihten önce yanıt verin. Yoksa katılamayacağınızı öğrendiğiniz anda haber vermek en doğrusudur. Salon ve yemek sayısı genellikle düğünden birkaç hafta önce kesinleştiği için geç kalan bir olumsuz yanıt çifte maliyet ve düzen açısından zorluk çıkarabilir.

## Yakın arkadaş için

- Canım, düğününüzde yanınızda olamayacağım için çok üzgünüm. O gün aklım tamamen sizde olacak. Döndüğümde ikinizi baş başa kutlamak istiyorum.
- Gelemiyorum ama kalbim orada olacak. Size bir ömür mutluluk diliyorum, fotoğrafları sabırsızlıkla bekliyorum.

## Akraba için

- Düğününüze katılamayacağımız için çok üzgünüz. Dualarımız ve sevgimiz sizinle. Hayırlı olsun, bir yastıkta kocayın.
- O gün şehir dışında olacağız, ama sizi en kısa zamanda ziyaret edip tebrik etmek istiyoruz.

## İş arkadaşı ve resmî davetler için

- Nazik davetiniz için teşekkür ederim. Maalesef o tarihte başka bir yükümlülüğüm bulunduğu için katılamayacağım. Mutlu bir ömür dilerim.
- Davetiniz için çok teşekkürler. Katılamayacağım için üzgünüm; size ve eşinize en iyi dileklerimi iletiyorum.

## Sebep vermek zorunda mısınız?

Hayır. Kısa ve kibar bir mazeret yeterlidir. Çok ayrıntılı açıklamalar bazen gereksiz bir savunma gibi algılanabilir. Ancak yakın ilişkilerde kısa bir neden belirtmek, kırgınlığı önleyebilir.

## Hediye göndermek

Katılamadığınız bir düğün için hediye göndermek zorunlu değildir, ama yakın ilişkilerde güzel bir jesttir. Çiftin bir hediye listesi varsa oradan seçim yapabilir, yerel gelenekte takı ya da hediye çeki yaygınsa bunu sonradan ziyaretinizde iletebilirsiniz.

## Düğünden sonra

Düğünden sonra kısa bir tebrik mesajı göndermek ve fırsat bulunca çifti ziyaret etmek ilişkinizi güçlü tutar. Çiftin paylaşımlarına sıcak bir yorum yazmak da yakınlığınızı gösterir.`,
    faq: [
      { q: "Düğüne gelemeyeceğimi ne zaman söylemeliyim?", a: "LCV tarihi varsa ondan önce, yoksa katılamayacağınızı öğrendiğiniz anda haber vermek en doğrusudur." },
      { q: "Katılamadığım düğün için hediye göndermeli miyim?", a: "Zorunlu değildir, ama yakın ilişkilerde güzel bir jesttir. Hediye listesi ya da sonradan yapılan bir ziyaret iyi seçeneklerdir." },
      { q: "Neden gelemediğimi açıklamam gerekir mi?", a: "Hayır, kısa ve kibar bir mazeret yeterlidir. Yakın ilişkilerde kısa bir neden belirtmek kırgınlığı önleyebilir." },
    ],
    services: [
      { label: "Davetiye", href: "/kategori/davetiye" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["lcv-nedir", "evlilik-tebrik-mesajlari", "dugun-sonrasi-tesekkur-mesajlari", "dugun-hediyesi-fikirleri"],
  },
  {
    slug: "kiz-isteme-hayirli-olsun-mesajlari",
    title: "Kız İsteme Hayırlı Olsun Mesajları ve Tebrik Sözleri",
    metaTitle: "Kız İsteme Hayırlı Olsun Mesajları ve Sözleri",
    description: "Kız isteme sonrası gönderilecek hayırlı olsun mesajları: çifte, kızın ve oğlanın ailesine, kısa, samimi ve dualı sözler ile çiftin kendi paylaşımı için cümle önerileri.",
    audience: "cift",
    topic: "kina",
    keywords: ["kız isteme hayırlı olsun mesajı", "kız isteme tebrik", "kız isteme sonrası mesaj", "kız isteme sözleri", "hayırlı olsun mesajları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kız isteme sonrası çifte ve ailelere gönderebileceğiniz özgün hayırlı olsun mesajları.",
    body: `Kız isteme, iki ailenin tanışıp gönüllerin birleştiği ilk resmî buluşmadır. "Hayırlı olsun" demek için çoğu zaman bir telefon ya da kısa bir mesaj yeterlidir. İşte farklı ilişkiler için kullanabileceğiniz örnekler.

## Çifte gönderilecek mesajlar

- Kız isteme hayırlı olsun! Bu güzel yolun her adımı mutlulukla dolsun.
- Bugün iki ailenin gönlü bir oldu. Size bir ömür mutluluk dilerim.
- Çok sevindim! Kahvelerin tuzlusu, hayatınızın tatlısı olsun.
- Hayırlı olsun canlarım. Nişanda ve düğünde de hep yanınızdayız.

## Kızın ailesine

- Kızınızı hayırlı bir kapıya verdiniz, hayırlı olsun. Mutluluklarını görmek nasip olsun.
- Gönlünüz ferah olsun, kızınızın yolu açık, yuvası huzurlu olsun.

## Oğlanın ailesine

- Oğlunuzun mutluluğu hayırlı olsun. Gelininizle birlikte nice güzel günler görmenizi dileriz.
- Yeni bir gelin, yeni bir aile, nice bereketli günlere.

## Dualı ve geleneksel sözler

- Allah tamamına erdirsin.
- Hayırlısıyla, gönüllerinizce olsun.
- Rabbim bir yastıkta kocatsın.

## Çiftin kendi paylaşımı için

- Bugün ailelerimiz tanıştı, gönüllerimiz zaten birdi.
- Kahvem tuzlu, kalbim tatlı.
- Büyüklerimizin izniyle, yeni bir yolculuğa başlıyoruz.

## Ne zaman ve nasıl iletilmeli?

Kız isteme çoğu zaman yakın aile arasında yapılır ve haber bir süre sadece yakın çevrede kalabilir. Çift henüz duyurmadıysa sosyal medyada tebrik etmek yerine özel mesaj ya da telefonla iletmek daha doğrudur. Büyüklere yazılı mesaj yerine telefon açmak genellikle daha samimi karşılanır.

## Kısa bir hatırlatma

Mesajınızı ailelerin geleneklerine ve sizin yakınlığınıza göre ayarlayın. Bazı ailelerde dualı sözler çok değerli, bazılarında ise daha modern bir dil tercih edilir. Çiftin bir sonraki adımı olan söz ya da nişan için de ayrı tebrik mesajı örneklerimize göz atabilirsiniz.

${NOT_SOZ}`,
    faq: [
      { q: "Kız isteme sonrası ne denir?", a: "En yaygın söz \"Hayırlı olsun\" ve \"Allah tamamına erdirsin\" dileğidir. Buna kısa ve kişisel bir cümle eklenebilir." },
      { q: "Kız isteme tebriği sosyal medyada yapılır mı?", a: "Çift paylaştıysa yapılabilir. Henüz duyurmadıysa özel mesaj ya da telefon daha nazik bir yoldur." },
      { q: "Ailelere ayrıca mesaj gönderilmeli mi?", a: "Yakınlığınız varsa evet. Kızın ve oğlanın ailesine kısa bir hayırlı olsun mesajı ya da telefon çok takdir edilir." },
    ],
    services: [
      { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" },
      { label: "Çiçekçi", href: "/kategori/cicekci" },
    ],
    related: ["kiz-isteme-rehberi", "kiz-isteme-konusmasi", "soz-tebrik-mesajlari", "nisan-tebrik-mesajlari"],
  },
  {
    slug: "yeni-ev-tebrik-mesajlari",
    title: "Yeni Ev Tebrik Mesajları: Hayırlı Olsun Sözleri",
    metaTitle: "Yeni Ev Tebrik Mesajları ve Hayırlı Olsun Sözleri",
    description: "Yeni evlenip eve taşınan çiftlere yeni ev tebrik mesajları: hayırlı olsun sözleri, kart notları, dualı dilekler, hediye notları ve çiftin kendi paylaşımı.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yeni ev tebrik mesajı", "yeni ev hayırlı olsun", "ev hayırlı olsun sözleri", "yeni eve taşınma mesajı", "yeni ev kart notu"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evlerine taşınan çiftlere gönderebileceğiniz özgün tebrik ve hayırlı olsun mesajları.",
    body: `Yeni bir ev, yeni evliler için düğün kadar heyecan verici bir başlangıçtır. Çeyiz serilir, perdeler takılır, ilk misafirler ağırlanır. Bu güzel adımı kutlamak için kısa bir "hayırlı olsun" mesajı ya da hediyeye eklenen bir not, çiftin yüzünü güldürür.

## Kısa hayırlı olsun mesajları

- Yeni eviniz hayırlı olsun! Kapınız hep güler yüzle açılsın.
- Yuvanız huzurla, sofranız bereketle dolsun.
- Her köşesinde güzel anılar biriktireceğiniz bir ev olsun.
- Hayırlı olsun, ilk çayı bize demlemeyi unutmayın.

## Samimi mesajlar

- Evinizi bu kadar özenle hazırladığınızı görmek çok güzel. Duvarları kahkahalarınızla dolsun.
- İlk evinizde ilk kahvenizi içerken bizi de hatırlayın. Hayırlı olsun canlarım.
- Yeni evinizde ilk misafiriniz olmaya hazırız, haber bekliyoruz.

## Dualı dilekler

- Allah huzurunu, bereketini versin.
- Rabbim evinizi kazadan beladan korusun, içinde hep mutlulukla yaşayın.

## Hediyeye eklenecek notlar

- Bu küçük hediye, yeni evinizde güzel bir anıya eşlik etsin.
- Evinize bereket getirsin diye.
- Sofranızda kullanırken bizi hatırlayın.

## Çiftin kendi paylaşımı için

- Anahtar teslim alındı, hayaller yerleşmeye başladı.
- İlk evimiz, ilk sofra, ilk "evdeyiz".
- Kutular bitmedi ama ev çoktan yuva oldu.

## Uzaktan tebrik edenler için

- Yanınızda olamasak da yeni evinizin kapısından ilk giren dualarımız olsun.
- Ziyarete geldiğimizde ilk çay bizden, şimdiden hayırlı olsun.

## Ziyaret ederken

Yeni evi ziyarete giderken önceden haber vermek ve çiftin yerleşme sürecinin yorucu olduğunu hatırlamak nazik bir yaklaşımdır. Gelenekte ekmek ve tuz, şeker ya da bir bitki götürmek yaygındır. Kısa tutulan ilk ziyaretler genellikle daha çok takdir edilir.

## Mesajı kişiselleştirmek

Çiftin evle ilgili paylaştığı bir ayrıntıya, örneğin balkonuna, manzarasına ya da yeni mutfağına değinmek mesajı çok daha samimi kılar. Kısa ama kişisel bir not, uzun ve genel bir mesajdan daha akılda kalıcıdır.

${NOT_SOZ}`,
    faq: [
      { q: "Yeni ev için ne denir?", a: "En yaygın söz \"Yeni eviniz hayırlı olsun\" dileğidir. Buna huzur ve bereket dileyen kısa bir cümle eklenebilir." },
      { q: "Yeni ev ziyaretine ne götürülür?", a: "Gelenekte ekmek ve tuz, şeker ya da bir bitki yaygındır. Çiftin ihtiyacını biliyorsanız işlevsel küçük bir hediye de iyi bir seçimdir." },
      { q: "Yeni ev hediyesine not eklemek gerekli mi?", a: "Gerekli değildir, ama kısa ve kişisel bir not hediyeyi daha anlamlı kılar." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["yeni-evde-ilk-misafir-agirlama", "yeni-ev-dekorasyon-fikirleri", "evlilik-tebrik-mesajlari", "yeni-evde-komsularla-tanisma"],
  },
  {
    slug: "bekarliga-veda-paylasim-sozleri",
    title: "Bekarlığa Veda Paylaşım Sözleri: Eğlenceli ve Kısa",
    metaTitle: "Bekarlığa Veda Paylaşım Sözleri ve Açıklamalar",
    description: "Bekarlığa veda partisi fotoğrafları için eğlenceli, kısa ve duygusal paylaşım sözleri; gelin, damat ve arkadaşlar için örnekler, pankart yazıları ve paylaşırken dikkat edilecekler.",
    audience: "cift",
    topic: "kina",
    keywords: ["bekarlığa veda sözleri", "bekarlığa veda paylaşım", "bekarlığa veda pankart yazıları", "bekarlığa veda instagram", "son bekar gece sözleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Bekarlığa veda partisi paylaşımları ve pankartları için özgün, eğlenceli sözler.",
    body: `Bekarlığa veda partisi, düğün telaşının arasında arkadaşlarla kahkaha dolu bir moladır. Fotoğrafları paylaşırken ya da pankart hazırlarken kullanabileceğiniz eğlenceli ve kısa sözleri aşağıda bulabilirsiniz.

## Gelinin paylaşımı için

- Son bekar gece, en iyi kızlarla.
- Bekarlığa veda, kızlara asla.
- Yakında soyadım değişiyor, arkadaşlarım değişmiyor.
- Gelinlikten önce son özgür dans.

## Damadın paylaşımı için

- Son bekar maç, son bekar sohbet.
- Takım elbise hazır, kafamız henüz değil.
- Bekarlığa veda ettim, arkadaşlarıma asla.

## Arkadaşların paylaşımı için

- Gelinimiz gidiyor ama bizden kurtuluş yok.
- Ona bir ömür mutluluk, bize bir gece eğlence.
- Kaybettiğimiz bir bekar değil, kazandığımız bir enişte.

## Pankart ve süsleme yazıları

- Gelin yolda!
- Takımın kaptanı evleniyor.
- Son bekar gece.
- Bir ömürlük evet öncesi son eğlence.

## Duygusal paylaşımlar

- Hayatımın her döneminde yanımda olan kızlarla, yeni dönemin eşiğinde.
- Bu gece, yıllardır birlikte biriktirdiğimiz anılara bir teşekkür.

## Temalı partiler için

- Pijama partisi: Son bekar pijama gecesi, en sevdiğim kızlarla.
- Tekne ya da plaj: Dalgalar kadar coşkulu bir veda.
- Kır kahvaltısı: Bekarlığa veda, sabah kahvesiyle.
- Spa günü: Gelinliğe hazırlık, arkadaşlarla dinlenme.

## Hikâye ve kısa video için

Kısa videolarda üzerine yazı eklemek için tek kelimelik ifadeler daha iyi çalışır: "Hazırlık", "Sürpriz", "Son dans" gibi. Partinin sonunda grupça çekilen bir fotoğrafın altına herkesin geline ya da damada kısa bir dileğini yazdığı bir paylaşım da güzel bir hatıra olur.

## Paylaşırken dikkat edilecekler

Bekarlığa veda partileri bazen esprili ve abartılı anlarla dolar. Herkesin her fotoğrafın paylaşılmasından memnun olmayabileceğini düşünün ve özellikle gelinin ya da damadın onayını alın. İş hayatındaki kişilerin ya da ailelerin de göreceği hesaplarda paylaşım seçmek akıllıcadır. Partinin yapıldığı yeri ve saati anlık paylaşmak yerine sonradan paylaşmak güvenlik açısından daha rahattır.

## Gruba özel bir etiket

Arkadaş grubuna özel bir etiket belirlemek, herkesin çektiği fotoğrafları tek yerde toplamanızı sağlar. Bu etiketi düğün etiketiyle bağlantılı seçmek de güzel bir bütünlük oluşturur.

${NOT_SOZ}`,
    faq: [
      { q: "Bekarlığa veda pankartına ne yazılır?", a: "\"Gelin yolda\", \"Son bekar gece\" gibi kısa ve eğlenceli ifadeler pankartlar için en çok tercih edilen yazılardır." },
      { q: "Bekarlığa veda fotoğrafları paylaşılmalı mı?", a: "Paylaşılabilir, ancak her fotoğraf için özellikle gelinin ya da damadın ve görünen arkadaşların onayını almak doğrudur." },
      { q: "Damat için bekarlığa veda sözleri farklı mı?", a: "Tarz olarak benzer olsa da damadın paylaşımlarında genellikle maç, arkadaşlık ve esprili bir dil öne çıkar." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["bekarliga-veda-partisi-fikirleri", "erkek-bekarliga-veda", "bekarliga-veda-oyunlari", "kina-gecesi-mesajlari"],
  },
  {
    slug: "evlilik-teklifi-paylasim-sozleri",
    title: "Evlilik Teklifi Paylaşım Sözleri: Evet Dedim Duyurusu",
    metaTitle: "Evlilik Teklifi Paylaşım Sözleri: \"Evet Dedim\" Notları",
    description: "Evlilik teklifinden sonra evet dedim duyurusu için kısa, romantik ve esprili paylaşım sözleri, yüzük fotoğrafı açıklamaları, ailelere haber verme sırası ve paylaşım zamanlaması.",
    audience: "cift",
    topic: "kina",
    keywords: ["evet dedim paylaşımı", "evlilik teklifi paylaşım sözleri", "yüzük fotoğrafı sözleri", "teklif paylaşımı", "evlilik teklifi instagram"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Evlilik teklifinden sonra mutlu haberi paylaşmak için özgün ve kısa sözler.",
    body: `Teklif yapıldı, cevap evet. Şimdi sıra mutlu haberi paylaşmakta. Bu rehber, teklif sırasında söylenecek sözlerden farklı olarak, sonrasında yapılacak duyuru paylaşımına odaklanır.

## Önce kime haber verilir?

Haberi önce ailelere ve en yakın arkadaşlara telefonla ya da yüz yüze vermek, büyüklerin ve yakınların haberi sosyal medyadan öğrenmesini önler. Bu küçük sıra, birçok ailede çok önemsenir. Paylaşımı ikiniz birlikte, aynı anda yapmak da güzel bir ortaklık hissi verir.

## Kısa "evet dedim" sözleri

- Evet dedim!
- Sorusu kısa, cevabı bir ömür.
- En kolay "evet".
- Ve hikâyemizin en güzel bölümü başlıyor.
- Sonsuza bir adım daha yakın.

## Romantik sözler

- Bir soru sordun, bütün hayatımı cevap olarak verdim.
- Yanında her şey daha kolay, bu "evet" de öyle oldu.
- Bugün yalnızca bir yüzük değil, bir ömür boyu söz taktık.

## Esprili sözler

- Kaçamadım, iyi ki de kaçamadım.
- Artık resmen "nişanlım" diyebiliyorum, alışmam biraz sürebilir.
- Sordu, ağladım, sonra evet dedim. Sırası tam olarak buydu.

## Yüzük fotoğrafı açıklamaları

- Parmakta küçük, kalpte kocaman.
- Ömürlük bir sözün ilk işareti.
- Işıltısı yüzükte, mutluluğu bizde.

## Damadın paylaşımı için

- Sordum, evet dedi. Dünyanın en şanslı insanı olabilirim.
- Hayatımın en heyecanlı sorusunun en güzel cevabı.

## Paylaşım zamanlaması

Bazı çiftler teklifin hemen ardından, bazıları ise aileler bir araya geldikten, kız isteme ya da söz yapıldıktan sonra paylaşmayı tercih eder. Ailelerinizin geleneklerine ve beklentilerine uygun bir zaman seçmek, olası kırgınlıkları önler. Teklif fotoğrafçısıyla çalıştıysanız profesyonel kareleri bekleyip ilk duyuruyu onlarla yapabilirsiniz.

## Teşekkür etmeyi unutmayın

Teklifin hazırlanmasında yardım eden arkadaşlar, aileler ya da organizasyon ekibine paylaşımda ya da özel bir mesajla teşekkür etmek güzel bir jesttir.

${NOT_SOZ}`,
    faq: [
      { q: "Evlilik teklifini önce kime söylemeliyiz?", a: "Önce ailelere ve en yakın arkadaşlara telefonla ya da yüz yüze haber vermek, sonra sosyal medyada paylaşmak yaygın ve nazik bir sıradır." },
      { q: "Teklif paylaşımı hemen mi yapılmalı?", a: "Bu çiftin tercihine ve ailelerin geleneklerine bağlıdır. Bazı çiftler kız isteme ya da söz sonrasını bekler." },
      { q: "Yüzük fotoğrafının altına ne yazılır?", a: "\"Evet dedim\" gibi kısa bir ifade ya da ikinize özel romantik bir cümle en çok tercih edilen açıklamalardır." },
    ],
    services: [
      { label: "Alyans", href: "/kategori/alyans" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["evlilik-teklifi-sozleri", "evlilik-teklifinden-sonra", "soz-tebrik-mesajlari", "dugun-sosyal-medya-paylasimi"],
  },
];
