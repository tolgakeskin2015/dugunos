import type { Guide } from "./types";

/** 117. dalga: pastacıya, davetiyeciye ve video ekibine sorulacak sorular, güvenilir düğün firması nasıl seçilir, firma yorumları nasıl okunur, düğün firması gelmezse ne yapılır. */
const D = "2026-12-18";

export const EK_YUZONYEDI: Guide[] = [
  {
    slug: "dugun-pastacisina-sorulacak-sorular",
    title: "Düğün Pastacısına Sorulacak Sorular: Kontrol Listesi",
    metaTitle: "Düğün Pastası Siparişinde Sorulacak Sorular",
    description: "Düğün pastası siparişi vermeden önce pastacıya hangi sorular sorulmalı? Tadım, boyut ve porsiyon, tasarım, malzeme ve alerjen, teslimat ve kurulum, sıcak hava, ödeme ve iptal.",
    audience: "cift",
    keywords: ["düğün pastacısına sorulacak sorular", "düğün pastası siparişi", "pasta tadımı", "düğün pastası kaç kişilik", "pastacı seçimi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Pastacıyla görüşmeye giderken yanınıza alabileceğiniz soru listesi.",
    body: `Düğün pastası hem gecenin en çok fotoğraflanan anlarından birinin parçası hem de misafirlerin tadına baktığı son ikramdır. Pastacıyla görüşmeye hazırlıklı gitmek, beklentinizle teslim edilen pasta arasındaki farkı ortadan kaldırır. Genel seçim adımları için: [Düğün pastası seçimi](/rehber/dugun-pastasi-secimi)

## Önce mekâna sorun

Bazı mekânlar dışarıdan pasta getirilmesine izin vermez ya da ek ücret ister. Pastacıyla görüşmeden önce mekânın kuralını öğrenin.

## Tadım

- Tadım yapıyor musunuz, ücretli mi?
- Kaç farklı tat ve dolgu deneyebiliriz?
- Tadımda gördüğümüz lezzet düğün günü de aynı mı olacak?

## Boyut ve porsiyon

- Davetli sayımıza göre kaç kat ve hangi boyut öneriyorsunuz?
- Bir kısmı dekoratif, kesim için ayrı bir servis pastası hazırlıyor musunuz?
- Kesilen pastayı porsiyonlayıp servis eden kim olacak, mekân mı siz mi?

## Tasarım

- Daha önce yaptığınız düğün pastalarının fotoğraflarını görebilir miyiz?
- Getirdiğimiz örnek tasarıma ne kadar yaklaşabilirsiniz?
- Taze çiçek kullanılacaksa çiçekleri kim sağlıyor, gıdaya uygun mu?
- Pastanın üzerine yazı ya da figür eklenebilir mi? Fikirler için: [Pasta üzerine ne yazılır?](/rehber/pasta-uzerine-ne-yazilir)

## Malzeme ve alerjen

- Hangi malzemeleri kullanıyorsunuz?
- Kuruyemiş, gluten ya da süt ürünü hassasiyeti için seçenek var mı?
- Alerjen bilgisi yazılı olarak verilebilir mi?

## Teslimat ve kurulum

- Pastayı mekâna kim, ne zaman getirecek?
- Kurulumu sizin ekibiniz mi yapacak?
- Taşıma sırasında oluşabilecek hasarda sorumluluk kimde?
- Pasta masası, stand ve kesim bıçağı sizden mi?

## Sıcak hava ve bekleme süresi

Yaz düğünlerinde ve açık havada krema ve kaplamalar sıcaktan etkilenebilir. Pastanın soğuk ortamda ne kadar süre bekletilmesi gerektiğini ve hangi kaplamanın sıcakta daha dayanıklı olduğunu sorun.

## Ödeme ve iptal

- Kapora ve kalan ödeme ne zaman?
- Davetli sayısı değişirse siparişi ne zamana kadar güncelleyebiliriz?
- İptal ya da tarih değişikliğinde koşullar neler?

Bütün bu bilgileri yazılı bir sözleşmeye geçirin: [Düğün sözleşmesinde nelere dikkat edilmeli?](/rehber/dugun-sozlesmesi-nelere-dikkat) Kesim anı için: [Düğün pastası kesme](/rehber/dugun-pastasi-kesme)`,
    faq: [
      { q: "Düğün pastası siparişinden önce tadım yapılmalı mı?", a: "Evet. Tadım hem lezzeti hem de dolgu seçeneklerini görmenizi sağlar. Ücretli olup olmadığını ve kaç tat deneyebileceğinizi önceden sorun." },
      { q: "Düğün pastasını mekâna kim getirir?", a: "Bu pastacıya göre değişir. Teslimat saatini, kurulumu kimin yapacağını ve taşıma hasarında sorumluluğun kimde olduğunu yazılı olarak netleştirin." },
      { q: "Pastacıya alerjen bilgisi sorulmalı mı?", a: "Evet. Kuruyemiş, gluten ve süt ürünü gibi alerjenleri sorun ve mümkünse bu bilgiyi yazılı olarak alın." },
    ],
    services: [
      { label: "Düğün pastası", href: "/kategori/dugun-pastasi" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["dugun-pastasi-secimi", "pasta-uzerine-ne-yazilir", "dugun-pastasi-kesme"],
  },
  {
    slug: "davetiyeciye-sorulacak-sorular",
    title: "Davetiyeciye Sorulacak Sorular: Sipariş Öncesi Kontrol Listesi",
    metaTitle: "Davetiye Siparişi Öncesi Sorulacak Sorular",
    description: "Davetiye siparişi vermeden önce davetiyeciye hangi sorular sorulmalı? Numune, kâğıt ve baskı türü, kişiselleştirme, prova ve düzeltme, zarf ve isim yazımı, teslim süresi ve ödeme.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["davetiyeciye sorulacak sorular", "davetiye siparişi", "davetiye numunesi", "davetiye baskı türleri", "davetiye teslim süresi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Davetiyede yazım hatası, renk farkı ve gecikme yaşamamak için sorulacak sorular.",
    body: `Davetiye, misafirlerinizin düğününüzle ilgili ilk gördüğü şeydir. Sipariş sürecinde yapılan küçük bir hata, yüzlerce davetiyenin yeniden basılmasına yol açabilir. Davetiyeciyle görüşürken aşağıdaki soruları sormak, hem zamandan hem de bütçeden tasarruf ettirir. Davetiye süreci hakkında genel bilgi için: [Davetiye rehberi](/rehber/davetiye-rehberi)

## Numune ve tasarım

- Beğendiğimiz modellerin numunesini görebilir, elimize alabilir miyiz?
- Ekranda gördüğümüz renk ile baskı rengi arasında fark olur mu?
- Kendi tasarımımızı ya da monogramımızı kullanabilir miyiz?

## Kâğıt ve baskı türü

- Hangi kâğıt seçenekleri var, kalınlık farkları nedir?
- Dijital baskı, yaldız ya da kabartma gibi baskı türlerinin farkı nedir?
- Seçtiğimiz baskı türü teslim süresini uzatır mı?

## Metin ve yazım

- Metni biz mi hazırlıyoruz, yoksa örnek metinleriniz var mı? Fikirler için: [Davetiye sözleri](/rehber/davetiye-sozleri)
- Türkçe karakterler ve özel isimler doğru basılacak mı?
- Ailelerin isimleri ve unvanlar hangi sırayla yazılacak?

## Prova ve düzeltme

- Baskıdan önce son halin dijital provasını gönderiyor musunuz?
- Kaç kez düzeltme yapılabilir, ek ücreti var mı?
- Onayımızdan sonra çıkan bir hata kimin sorumluluğunda?

Provayı en az iki kişi, harf harf okumalıdır: tarih, saat, adres ve isimler en sık hata yapılan yerlerdir. Sık yapılan hatalar için: [Davetiyede yapılan hatalar](/rehber/davetiyede-yapilan-hatalar)

## Adet ve yedek

- En az kaç adet sipariş verilebilir?
- Sonradan ek baskı yaptırırsak renk ve fiyat aynı olur mu?
- Yedek davetiye ve zarf öneriyor musunuz?

Adet hesabı için: [Davetiye kaç adet bastırılmalı?](/rehber/davetiye-kac-adet-bastirilmali)

## Zarf, kurdele ve isim yazımı

- Zarflara isim yazımı ya da etiket hizmetiniz var mı?
- Kurdele, mühür ya da iç kart gibi eklemeler fiyata dahil mi?

## Teslim ve ödeme

- Onaydan sonra davetiyeler ne zaman teslim edilir?
- Kargo mu, mağazadan teslim mi?
- Kapora ve kalan ödeme ne zaman?

Davetiyeleri dağıtım tarihinden yeterince önce teslim alacak şekilde planlayın: [Davetiye ne zaman gönderilir?](/rehber/davetiye-ne-zaman-gonderilir)`,
    faq: [
      { q: "Davetiye siparişinden önce numune istenmeli mi?", a: "Evet. Ekranda görülen renk ve kâğıt hissi baskıdan farklı olabilir; numuneyi elinize alıp görmek en güvenli yoldur." },
      { q: "Davetiyede yazım hatası olursa kim sorumludur?", a: "Bu sizin onayınıza ve sözleşmeye bağlıdır. Baskıdan önce dijital prova isteyin ve onaydan sonraki hataların sorumluluğunu önceden konuşun." },
      { q: "Davetiye ne kadar sürede teslim edilir?", a: "Süre baskı türüne ve firmanın yoğunluğuna göre değişir. Onaydan sonraki teslim süresini sorup dağıtım tarihinize göre planlayın." },
    ],
    services: [
      { label: "Davetiye", href: "/kategori/davetiye" },
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
    ],
    related: ["davetiye-rehberi", "davetiyede-yapilan-hatalar", "davetiye-kac-adet-bastirilmali"],
  },
  {
    slug: "video-ekibine-sorulacak-sorular",
    title: "Düğün Video Ekibine Sorulacak Sorular: Kontrol Listesi",
    metaTitle: "Düğün Videografına Sorulacak Sorular",
    description: "Düğün video ekibiyle anlaşmadan önce sorulacak sorular: örnek filmler, kim çekecek, kamera ve ses, klip ve uzun film, drone, müzik, teslim süresi, ham görüntüler ve sözleşme.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün video ekibine sorulacak sorular", "düğün videosu çekimi", "düğün klibi", "videograf seçimi", "düğün videosu teslim süresi"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Video ekibi görüşmesinde sorulacak soruların ayrıntılı listesi.",
    body: `Düğün videosu, fotoğrafın yakalayamadığı sesleri, hareketleri ve duyguları saklar. Video ekibiyle görüşmeye hazırlıklı gitmek, beklentinizi doğru anlatmanızı ve paketleri adil şekilde karşılaştırmanızı sağlar. Video türleri hakkında genel bilgi için: [Düğün klibi ve video](/rehber/dugun-klibi-ve-video)

## Örnek işler

- Bir düğünün kısa klibi yerine uzun filmini de baştan sona izleyebilir miyiz?
- Benzer bir mekânda ya da ışıkta çektiğiniz örnek var mı?
- Kurgu tarzınızı nasıl tanımlarsınız: sinematik, belgesel, klasik?

## Kim çekecek?

- Düğünümüzü bizzat siz mi çekeceksiniz, ekibinizden kim gelecek?
- Kaç kameraman olacak?
- Fotoğrafçıyla birlikte mi çalışıyorsunuz, koordinasyonu nasıl sağlıyorsunuz?

## Ses

- Nikâh, konuşmalar ve yeminler için ayrı mikrofon kullanıyor musunuz?
- Mekânın ses sistemiyle bağlantı kuruyor musunuz?

Ses, videonun en çok ihmal edilen ama en önemli parçalarından biridir.

## Paket içeriği

- Hazırlık, gelin alma, dış çekim, nikâh ve düğünün hangileri dahil?
- Kısa klip, uzun film ve sosyal medya için kısa versiyon var mı?
- Klip ve filmin yaklaşık süresi ne?
- Ek saat ücreti nasıl hesaplanıyor?

Paketleri karşılaştırmak için: [Düğün videosu fiyatları](/rehber/dugun-videosu-fiyatlari)

## Drone ve özel çekimler

- Drone çekimi yapıyor musunuz, mekân ve izin konusunu kim takip ediyor?
- Kötü havada drone yerine ne yapılır?

Ayrıntılar için: [Düğün drone çekimi](/rehber/dugun-drone-cekimi)

## Müzik

- Videoda hangi müzikler kullanılabilir, telif konusunu nasıl yönetiyorsunuz?
- Kendi seçtiğimiz bir şarkıyı kullanabilir miyiz?

## Çekim günü düzeni

- Çekim günü bizimle ve fotoğrafçıyla önceden bir akış toplantısı yapıyor musunuz?
- Mekânda ışık yetersizse ek ışık kullanıyor musunuz, bu misafirleri rahatsız eder mi?
- Ekibin yemek ve mola ihtiyaçları için bizden ne bekliyorsunuz?

## Teslim

- Klip ve uzun film ne zaman teslim edilir?
- Hangi formatta ve çözünürlükte teslim ediyorsunuz?
- Ham görüntüleri verebiliyor musunuz?
- Görüntüleri ne kadar süre arşivliyorsunuz?

## Güvence ve sözleşme

- Yedek kamera ve kayıt kartlarınız var mı?
- Hastalık ya da acil bir durumda yerinize kim gelir?
- Kapora, kalan ödeme, iptal ve tarih değişikliği koşulları neler?

Fotoğrafçı için benzer liste: [Fotoğrafçıya sorulacak sorular](/rehber/fotografciya-sorulacak-sorular)`,
    faq: [
      { q: "Video ekibine neden uzun film örneği sorulmalı?", a: "Kısa klipler en iyi kareleri gösterir; uzun film ise ekibin bütün gün boyunca ses, ışık ve kurgu tutarlılığını görmenizi sağlar." },
      { q: "Düğün videosunda ses neden önemlidir?", a: "Nikâh, konuşmalar ve yeminler videonun en duygusal anlarıdır. Ayrı mikrofon kullanılmazsa bu anlar anlaşılmaz kalabilir." },
      { q: "Ham görüntüler teslim edilir mi?", a: "Bu ekibe göre değişir. Ham görüntülerin verilip verilmediğini ve arşivleme süresini sözleşmeden önce sorun." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["dugun-klibi-ve-video", "dugun-videosu-fiyatlari", "fotografciya-sorulacak-sorular"],
  },
  {
    slug: "guvenilir-dugun-firmasi-nasil-secilir",
    title: "Güvenilir Düğün Firması Nasıl Seçilir? Dolandırıcılığa Karşı Önlemler",
    metaTitle: "Güvenilir Düğün Firması Nasıl Anlaşılır?",
    description: "Güvenilir bir düğün firması nasıl anlaşılır? İşletme bilgileri, gerçek iş örnekleri, yazılı sözleşme, ödeme güvenliği, şüpheli işaretler ve dolandırıcılığa karşı önlemler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["güvenilir düğün firması", "düğün dolandırıcılığı", "kapora dolandırıcılığı", "düğün firması nasıl seçilir", "sahte düğün firması"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kapora vermeden önce firmanın güvenilirliğini kontrol etmek için adım adım öneriler.",
    body: `Düğün hazırlığında pek çok firmayla çalışılır ve çoğu zaman önemli miktarda kapora ödenir. Firmaların büyük çoğunluğu işini dürüstçe yapar; ancak az sayıda da olsa sorunlu ya da sahte işletmelerle karşılaşılabilir. Birkaç basit kontrol, sizi büyük bir hayal kırıklığından korur.

## İşletme bilgilerini kontrol edin

- Firmanın açık adresi, sabit iletişim bilgileri ve vergi bilgileri var mı?
- Fatura kesebiliyor mu?
- Mağaza ya da ofis varsa yerinde ziyaret edin.

Yalnızca sosyal medya hesabı ve cep telefonu olan, adres vermekten kaçınan firmalara karşı dikkatli olun.

## Gerçek iş örnekleri isteyin

Yalnızca en iyi birkaç fotoğraf değil, tamamlanmış bir işin bütününü görmek isteyin: bir düğünün tüm galerisi, bir organizasyonun farklı açılardan görüntüleri ya da bir gelinliğin provadaki hali. Başka sitelerden alınmış görseller, tutarsız tarz ve kalite farklarıyla kendini belli edebilir.

## Yorumları dikkatle okuyun

Yorumlar faydalıdır, ancak her yorumun gerçek olduğu varsayılmamalıdır. Nasıl okunacağı hakkında: [Düğün firması yorumları nasıl okunur?](/rehber/dugun-firmasi-yorumlari-nasil-okunur)

## Yazılı sözleşme şarttır

Sözlü anlaşma, anlaşmazlık durumunda sizi korumaz. Sözleşmede tarih, saat, hizmet kapsamı, toplam ücret, ödeme takvimi ve iptal koşulları açıkça yazmalıdır: [Düğün sözleşmesinde nelere dikkat edilmeli?](/rehber/dugun-sozlesmesi-nelere-dikkat)

## Ödeme güvenliği

- Kaporayı mümkünse firma adına açılmış bir hesaba ya da kartla ödeyin.
- Her ödeme için yazılı belge ya da dekont alın.
- Kişisel hesaplara ve elden yapılan belgesiz ödemelere dikkat edin.
- Toplam ücretin büyük bölümünü hizmetten çok önce ödemekten kaçının.

## Şüpheli işaretler

- Piyasanın çok altında, “kaçırılmayacak” fiyatlar
- “Bugün kapora vermezseniz tarih gider” gibi baskılar
- Sözleşme yapmaktan ya da fatura kesmekten kaçınma
- Mekânı ya da ofisi göstermeme
- İletişimin yalnızca mesajlaşma uygulamasıyla sınırlı kalması

## Bir sorun yaşarsanız

Sözleşmeniz, ödeme belgeleriniz ve yazışmalarınız en önemli kanıtlarınızdır; hepsini saklayın.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır. Bir uyuşmazlık ya da dolandırıcılık şüphesinde tüketici hakem heyeti, avukat ya da ilgili resmî kurumlara başvurabilirsiniz; güncel başvuru yollarını resmî kaynaklardan kontrol edin.

Kapora iadesi konusunda: [Düğün iptalinde kapora iadesi](/rehber/dugun-iptalinde-kapora-iadesi)`,
    faq: [
      { q: "Güvenilir bir düğün firması nasıl anlaşılır?", a: "Açık adresi ve fatura kesebilmesi, tamamlanmış işlerin bütününü göstermesi, yazılı sözleşme yapması ve ödemeleri belgeli alması güvenilirliğin önemli işaretleridir." },
      { q: "Kapora nasıl güvenle ödenir?", a: "Mümkünse firma adına açılmış hesaba ya da kartla ödeyin, her ödeme için belge alın ve toplam ücretin büyük kısmını hizmetten çok önce ödemekten kaçının." },
      { q: "Düğün firmasıyla sorun yaşarsam ne yapmalıyım?", a: "Sözleşme, dekont ve yazışmaları saklayın. Tüketici hakem heyeti, avukat ya da ilgili resmî kurumlara başvurabilirsiniz." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-sozlesmesi-nelere-dikkat", "dugun-iptalinde-kapora-iadesi", "dugun-firmalariyla-pazarlik"],
  },
  {
    slug: "dugun-firmasi-yorumlari-nasil-okunur",
    title: "Düğün Firması Yorumları Nasıl Okunur? Gerçek Yorumu Ayırt Etmek",
    metaTitle: "Düğün Firması Yorumları Nasıl Değerlendirilir?",
    description: "Düğün firması yorumları nasıl okunmalı? Gerçek ve şüpheli yorumları ayırt etmek, olumsuz yorumlara ve firmanın cevaplarına bakmak, tarih ve ayrıntıya dikkat etmek için öneriler.",
    audience: "cift",
    keywords: ["düğün firması yorumları", "sahte yorum nasıl anlaşılır", "düğün salonu yorumları", "fotoğrafçı yorumları", "firma yorumları güvenilir mi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yorumlardan gerçekten işe yarayan bilgiyi çıkarmak ve şüpheli yorumları fark etmek için yöntemler.",
    body: `Düğün firması seçerken yorumlar en çok başvurulan kaynaklardan biridir. Ancak yorumların sayısı ya da yıldızlar tek başına doğru bir fikir vermeyebilir. Yorumları doğru okumak, firmayı gerçekten tanımanıza yardım eder.

## Ayrıntılı yorumlar daha değerlidir

“Harika, çok memnun kaldık” gibi kısa yorumlar yerine; düğünün tarihini, mekânı, karşılaşılan küçük sorunları ve firmanın bunları nasıl çözdüğünü anlatan yorumlar daha bilgilendiricidir. Ayrıntı, yorumun gerçek bir deneyime dayandığının da işaretidir.

## Şüpheli işaretler

- Kısa süre içinde art arda yazılmış çok sayıda benzer yorum
- Birbirine çok benzeyen cümleler ve aynı ifadeler
- Hiçbir ayrıntı içermeyen, yalnızca övgü dolu yorumlar
- Yorum yazan hesapların başka hiçbir yorumu ya da geçmişi olmaması

Bu işaretler tek başına kesin bir kanıt değildir, ancak daha dikkatli bakmanız gerektiğini gösterir.

## Olumsuz yorumlara bakın

Hiç olumsuz yorumu olmayan bir firma, her zaman en iyi firma anlamına gelmez. Olumsuz yorumlarda şunlara dikkat edin:

- Şikâyet hangi konuda: gecikme mi, iletişim mi, kalite mi?
- Aynı şikâyet farklı kişilerde tekrar ediyor mu?
- Firma bu yoruma cevap vermiş mi, cevabı saygılı ve çözüm odaklı mı?

Tek bir olumsuz yorum herkesin başına gelebilir; tekrar eden şikâyetler ise önemli bir işarettir.

## Tarihe dikkat edin

Yıllar önceki yorumlar, firmanın bugünkü durumunu yansıtmayabilir. Ekip, sahip ya da hizmet değişmiş olabilir. Son dönem yorumlarına daha fazla ağırlık verin.

## Doğrulanmış deneyim

Hizmeti gerçekten almış kişilerin yazdığı doğrulanmış yorumlar, en güvenilir kaynaklardır. Mümkünse firmaya, daha önce çalıştığı çiftlerden biriyle görüşüp görüşemeyeceğinizi sorun.

## Yorumları tek kaynak yapmayın

Yorumları; iş örnekleri, yüz yüze görüşme, sözleşme şartları ve ödeme güvenliğiyle birlikte değerlendirin: [Güvenilir düğün firması nasıl seçilir?](/rehber/guvenilir-dugun-firmasi-nasil-secilir) Görüşmede sorulacaklar için: [Düğün salonuna sorulacak sorular](/rehber/dugun-salonuna-sorulacak-sorular) ve [Fotoğrafçıya sorulacak sorular](/rehber/fotografciya-sorulacak-sorular)

## Siz de yorum yazın

Düğününüzden sonra çalıştığınız firmalar hakkında dürüst ve ayrıntılı bir yorum yazmak, sonraki çiftlere büyük bir yardımdır.`,
    faq: [
      { q: "Sahte düğün firması yorumu nasıl anlaşılır?", a: "Kısa sürede art arda gelen benzer yorumlar, ayrıntısız övgüler ve geçmişi olmayan hesaplar şüpheli işaretlerdir; ancak tek başına kesin kanıt değildir." },
      { q: "Olumsuz yorumu olan firma tercih edilmez mi?", a: "Tek bir olumsuz yorum herkesin başına gelebilir. Önemli olan şikâyetin tekrar edip etmediği ve firmanın yoruma nasıl cevap verdiğidir." },
      { q: "Eski yorumlar güvenilir mi?", a: "Eski yorumlar firmanın bugünkü durumunu yansıtmayabilir; ekip ya da hizmet değişmiş olabilir. Son dönem yorumlarına daha fazla ağırlık verin." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["guvenilir-dugun-firmasi-nasil-secilir", "dugun-salonuna-sorulacak-sorular", "fotografciya-sorulacak-sorular"],
  },
  {
    slug: "dugun-firmasi-gelmezse",
    title: "Düğün Firması Gelmezse ya da Son Anda İptal Ederse Ne Yapılır?",
    metaTitle: "Düğün Firması İptal Ederse Ne Yapmalı?",
    description: "Düğün firması son anda iptal ederse ya da düğün günü gelmezse ne yapılır? Sözleşme maddeleri, yedek firma listesi, hızlı çözüm adımları, belgeleri saklamak ve hak arama yolları.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["düğün firması gelmedi", "fotoğrafçı gelmedi", "düğün firması iptal etti", "son dakika firma iptali", "düğün firması mağduriyeti"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Nadir ama stresli bir duruma karşı önceden hazırlıklı olmak ve hızlı çözüm bulmak için adımlar.",
    body: `Bir firmanın düğünden birkaç gün önce iptal etmesi ya da düğün günü hiç gelmemesi nadir görülen ama çok stresli bir durumdur. Önceden alınacak önlemler ve sakin bir hareket planı, bu durumun etkisini büyük ölçüde azaltır.

## Önce önlem: sözleşme

Sözleşmede firmanın iptal etmesi durumunda ne olacağı açıkça yazmalıdır:

- Firmanın iptal etmesi hâlinde ödenen tutarın iadesi
- Firmanın yerine aynı nitelikte bir ekip gönderme yükümlülüğü
- Hastalık ya da acil durumda yedek personel
- Firma adına imza atan kişinin bilgileri

Ayrıntılar için: [Düğün sözleşmesinde nelere dikkat edilmeli?](/rehber/dugun-sozlesmesi-nelere-dikkat)

## Son hafta teyit

Düğünden bir hafta önce ve bir gün önce her firmayla saatleri, adresi ve görevli kişiyi teyit edin. Ulaşılamayan bir firma, erken uyarı işaretidir. Son hafta kontrolü için: [Düğün öncesi son hafta](/rehber/dugun-oncesi-son-hafta)

## Yedek liste hazırlayın

Fotoğrafçı, kuaför, makyaj, gelin arabası ve müzik gibi kritik hizmetler için görüşüp beğendiğiniz ama seçmediğiniz firmaların iletişim bilgilerini saklayın. Acil durumda ilk arayacağınız yer burası olur.

## Düğün günü firma gelmezse

1. Sakin olun ve sorumlu kişiyi devreye sokun; gelin ve damadın bu işle uğraşmaması gerekir: [Düğün günü koordinatörü](/rehber/dugun-gunu-koordinatoru)
2. Firmayı ve sözleşmedeki yetkiliyi arayın, yazılı mesaj da gönderin.
3. Yedek listenizdeki firmalara ulaşın.
4. Mekânın ve diğer firmaların tanıdığı ekipleri sorun; çoğu zaman hızlı bir çözüm bulabilirler.
5. Fotoğrafçı gelmediyse, misafirlerden fotoğraf toplamak için bir yöntem belirleyin.

## Belgeleri saklayın

Sözleşme, ödeme dekontları, mesajlar ve arama kayıtları, daha sonra hak aramak için en önemli belgelerinizdir. Düğün sonrası, olayı tarih ve saatleriyle kısa bir notla yazın.

## Hak arama

Firmayla önce yazılı olarak iletişime geçip ödediğiniz tutarın iadesini ya da zararınızın karşılanmasını talep edin. Çözüm çıkmazsa tüketici hakem heyetine ya da tüketici mahkemesine başvurma yolları bulunur.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır, hukuki danışmanlık değildir. Başvuru yolları ve parasal sınırlar değişebilir; güncel bilgiyi resmî kaynaklardan kontrol edin ve gerekirse bir avukata danışın.

Firma seçerken baştan dikkat etmek için: [Güvenilir düğün firması nasıl seçilir?](/rehber/guvenilir-dugun-firmasi-nasil-secilir) Diğer olası sorunlar için: [Düğün günü aksilikler](/rehber/dugun-gunu-aksilikler)`,
    faq: [
      { q: "Düğün firması iptal ederse kapora iade edilir mi?", a: "Firmanın kendi iptali durumunda ödenen tutarın iadesi genellikle talep edilebilir; ancak koşullar sözleşmeye bağlıdır. Belgelerinizi saklayın ve gerekirse hukuki destek alın." },
      { q: "Düğün günü fotoğrafçı gelmezse ne yapılır?", a: "Firmayı ve yetkiliyi arayın, yedek listenizdeki fotoğrafçılara ve mekânın tanıdığı ekiplere ulaşın; bu sırada misafirlerden fotoğraf toplamak için bir yöntem belirleyin." },
      { q: "Firma iptaline karşı nasıl önlem alınır?", a: "Sözleşmeye firmanın iptal ve yedek personel yükümlülüklerini yazdırın, son hafta tüm firmalarla teyit yapın ve kritik hizmetler için yedek firma listesi tutun." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["dugun-sozlesmesi-nelere-dikkat", "guvenilir-dugun-firmasi-nasil-secilir", "dugun-gunu-aksilikler"],
  },
];
