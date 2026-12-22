import type { Guide } from "./types";

/** 56. dalga: düğün menü tadımı, nikâh randevusu online alınır mı, düğünde slayt gösterisi, salon yerleşim planı, çadır düğünü, düğün günü gelin ve damat ne yemeli. */
const D = "2026-12-17";

export const EK_ELLIALTI: Guide[] = [
  {
    slug: "dugun-menu-tadimi",
    title: "Düğün Menü Tadımı: Nasıl Yapılır, Nelere Dikkat Edilir?",
    metaTitle: "Düğün Menü Tadımı: Nasıl Yapılır, Nelere Dikkat Edilir?",
    description: "Düğün menü tadımı ne zaman ve nasıl yapılır? Tadıma kimlerle gidilir, porsiyon ve sunum kontrolü, özel beslenme seçenekleri, sorulacak sorular ve tadım sonrası değerlendirme.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün menü tadımı", "düğün yemeği tadımı", "menü tadımı nasıl yapılır", "düğün salonu tadım", "catering tadımı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün menü tadımına hazırlık, tadımda kontrol edilecekler, sorulacak sorular ve sonrası.",
    body: `Düğün yemeği, misafirlerin en çok hatırladığı detaylardan biridir. Menü tadımı ise yemeğin lezzetini, sunumunu ve porsiyonlarını düğünden önce görmenin tek yoludur. İyi hazırlanmış bir tadım, düğün günü sürprizleri önler. Menü planlaması için [Düğün yemeği menüsü](/rehber/dugun-yemegi-menusu).

## Tadım ne zaman yapılır?

Tadım genellikle mekân veya catering firmasıyla sözleşme imzalandıktan sonra, menü seçenekleri netleşince yapılır. Bazı firmalar sözleşme öncesinde de tadım imkânı sunar; bu, karar vermeyi kolaylaştırır. Düğüne çok yakın bir tarihe bırakmamak, değişiklik için zaman tanır.

## Tadıma kimlerle gidilmeli?

- Gelin ve damat mutlaka.
- İsterseniz anne babalardan birer kişi. Kalabalık bir grup karar vermeyi zorlaştırabilir.
- Özel beslenme ihtiyacı olan bir yakınınız varsa onun da görüşünü almak faydalı olabilir.

## Tadımda kontrol edilecekler

- **Lezzet:** Yemeklerin tuzu, pişme derecesi ve sıcaklığı.
- **Porsiyon:** Düğün günü servis edilecek porsiyonun gerçek boyutu.
- **Sunum:** Tabak düzeni ve görünüm.
- **Sıcaklık:** Kalabalık bir salonda yemeklerin servis sırasında soğumaması için hangi önlemlerin alındığı.
- **Çeşitlilik:** Menünün farklı damak tatlarına hitap edip etmediği.
- **Tatlı ve içecekler:** Düğün pastası dışında tatlı servisi ve içecek seçenekleri. Bkz. [Düğün içecek menüsü](/rehber/dugun-icecek-menusu).

## Sorulacak sorular

- Tadımdaki yemekler düğün günü aynı şef ve ekip tarafından mı hazırlanacak?
- Kaç misafire kaç garson düşecek? Servis türü ne olacak? Bkz. [Düğünde yemek servisi türleri](/rehber/dugunde-yemek-servisi-turleri).
- Vejetaryen, çocuk menüsü veya alerjiye uygun seçenekler var mı?
- Fazla gelen misafir olursa ek porsiyon nasıl sağlanacak?
- Malzemelerde değişiklik yapılabilir mi?
- Menüde son değişiklik için son tarih ne?

Mekâna sorulacak diğer sorular için [Düğün salonuna sorulacak sorular](/rehber/dugun-salonuna-sorulacak-sorular).

## Notlar alın

Tadım sırasında her yemek için kısa notlar alın ve fotoğraf çekin. Birden fazla firmayı karşılaştırıyorsanız bu notlar karar vermeyi kolaylaştırır. Değerlendirme için basit bir tablo kullanabilirsiniz:

| Yemek | Lezzet | Sunum | Porsiyon | Not |
| --- | --- | --- | --- | --- |
| Çorba | | | | |
| Ara sıcak | | | | |
| Ana yemek | | | | |
| Tatlı | | | | |

## Tadımdan sonra

- Değiştirmek istediğiniz yemekleri ve detayları firmaya yazılı olarak bildirin.
- Kesinleşen menüyü sözleşmeye veya ek protokole işletin. Bkz. [Düğün sözleşmesi nelere dikkat](/rehber/dugun-sozlesmesi-nelere-dikkat).
- Kesin misafir sayısını firmanın istediği tarihe kadar bildirin.

## Catering ile çalışıyorsanız

Mekân dışı bir catering firmasıyla çalışıyorsanız mutfak koşullarını, ekipmanı ve servis ekibini de sorun. Bkz. [Catering seçimi](/rehber/catering-secimi).

Yemekli ve yemeksiz düğün kararı için [Yemekli mi yemeksiz mi düğün](/rehber/yemekli-mi-yemeksiz-mi-dugun) yazımıza bakabilirsiniz.`,
    faq: [
      { q: "Düğün menü tadımı ne zaman yapılmalı?", a: "Genellikle sözleşme imzalandıktan ve menü seçenekleri netleştikten sonra yapılır. Değişiklik için zaman kalması adına düğüne çok yakın bir tarihe bırakılmamalıdır." },
      { q: "Menü tadımına kaç kişi gitmeli?", a: "Gelin ve damadın yanında isterseniz anne babalardan birer kişi yeterlidir. Kalabalık grup karar vermeyi zorlaştırabilir." },
      { q: "Menü tadımında nelere dikkat edilmeli?", a: "Lezzet, gerçek porsiyon boyutu, sunum, servis sırasında yemeklerin sıcaklığı ve özel beslenme seçenekleri kontrol edilmelidir." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-yemegi-menusu", "catering-secimi", "dugunde-yemek-servisi-turleri", "dugun-salonuna-sorulacak-sorular"],
  },
  {
    slug: "nikah-randevusu-online",
    title: "Nikâh Randevusu Online Alınır mı? Belediye ve e-Devlet Seçenekleri",
    metaTitle: "Nikâh Randevusu Online Alınır mı? Belediye ve e-Devlet",
    description: "Nikâh tarihi ve saati online alınabilir mi? Belediyelerin internet sitesi ve e-Devlet üzerinden randevu seçenekleri, şahsen başvuru zorunluluğu, belgeler ve yoğun dönem ipuçları.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikah randevusu online", "e-devlet nikah randevusu", "nikah tarihi alma", "online nikah başvurusu", "belediye nikah randevu"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh tarihi ve saatini online almak için belediye ve e-Devlet seçenekleri, şahsen başvuru adımı ve ipuçları.",
    body: `Nikâh tarihini almak, düğün planlamasının ilk ve en kritik adımlarından biridir. Özellikle özel tarihler ve yoğun sezonlarda nikâh salonları hızla dolar. Pek çok çift bu yüzden randevuyu online alıp alamayacağını merak eder.

> **Önemli:** Online randevu ve başvuru uygulamaları belediyeden belediyeye farklılık gösterir ve zamanla değişebilir. Nikâhı kıydırmak istediğiniz belediyenin internet sitesini kontrol edin veya evlendirme birimini arayın.

## Online randevu mümkün mü?

Bazı belediyeler, nikâh tarihi ve saati için internet siteleri üzerinden veya e-Devlet Kapısı'nda yer alan belediye hizmetleri aracılığıyla **ön randevu** veya **tarih rezervasyonu** imkânı sunmaktadır. Bu hizmet her belediyede bulunmayabilir. Bazı belediyelerde ise randevu yalnızca telefonla veya şahsen alınır.

## Online randevu sonrası şahsen başvuru

Online randevu almış olsanız bile evlenme başvurusunu tamamlamak için genellikle çiftin belgeleriyle birlikte belediyeye **şahsen** gitmesi gerekir. Evlenme beyannamesinin imzalanması ve belgelerin kontrolü bu aşamada yapılır. Belirtilen süre içinde başvuruyu tamamlamazsanız rezervasyonunuz iptal olabilir. Bkz. [Evlilik başvurusu nasıl yapılır](/rehber/evlilik-basvurusu-nasil-yapilir).

## Gerekli belgeler

Online randevuya geçmeden önce belgelerinizi hazırlamak süreci hızlandırır:

- Kimlik kartları
- Evlenmeye engel hastalık bulunmadığını gösteren sağlık raporu. Bkz. [Evlilik sağlık raporu](/rehber/evlilik-saglik-raporu)
- Vesikalık fotoğraflar
- Gerekirse ek belgeler

Ayrıntılı liste için [Nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler).

## Hangi salonu ve saati seçmeli?

- Belediyelerin birden fazla nikâh salonu olabilir; kapasite ve konumlarını karşılaştırın.
- Düğünle aynı gün nikâh kıyılacaksa saatin düğün programıyla uyumlu olmasına dikkat edin. Bkz. [Nikâh ve düğün aynı gün](/rehber/nikah-ve-dugun-ayni-gun).
- Salon dışında nikâh istiyorsanız bunun online sistemde mümkün olup olmadığını sorun. Bkz. [Nikâh salon dışında kıyılabilir mi](/rehber/salon-disinda-nikah).

Salon seçimi için [Nikâh salonu rezervasyonu](/rehber/nikah-salonu-rezervasyonu).

## Özel tarihler ve yoğun dönemler

Özel sayılar içeren tarihler, hafta sonları ve yaz ayları çok erken dolabilir. Bu tarihler için randevu sisteminin ne zaman açıldığını öğrenin ve o gün hazır olun. Bkz. [Özel nikâh tarihleri 2027](/rehber/ozel-nikah-tarihleri-2027).

## Müftülük seçeneği

Belediyenin yanı sıra il ve ilçe müftülükleri de resmî nikâh kıyabilmektedir. Müftülüklerin randevu uygulamaları farklı olabilir. Bkz. [Müftülükte nikâh](/rehber/muftulukte-nikah).

## Pratik ipuçları

- Randevu onayını ekran görüntüsü veya çıktı olarak saklayın.
- Randevu bilgilerinde isim ve tarih hatası olup olmadığını kontrol edin.
- Davetiyeleri, nikâh tarihi kesinleşmeden bastırmayın.`,
    faq: [
      { q: "Nikâh randevusu e-Devlet'ten alınır mı?", a: "Bazı belediyeler e-Devlet üzerinden veya kendi internet siteleri aracılığıyla nikâh randevusu imkânı sunar. Bu hizmet her belediyede bulunmayabilir; belediyenizi kontrol edin." },
      { q: "Online randevu aldıktan sonra belediyeye gitmek gerekir mi?", a: "Genellikle evet. Başvurunun tamamlanması, belgelerin kontrolü ve evlenme beyannamesinin imzalanması için çiftin belgeleriyle birlikte şahsen gitmesi gerekir." },
      { q: "Nikâh tarihi ne kadar önceden alınmalı?", a: "Özel tarihler, hafta sonları ve yaz ayları erken dolar. Randevu sisteminin ne zaman açıldığını öğrenip mümkün olduğunca erken başvurmak gerekir." },
    ],
    services: [
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
      { label: "Davetiye", href: "/kategori/davetiye" },
    ],
    related: ["evlilik-basvurusu-nasil-yapilir", "nikah-salonu-rezervasyonu", "nikah-icin-gerekli-belgeler", "ozel-nikah-tarihleri-2027"],
  },
  {
    slug: "dugunde-slayt-gosterisi",
    title: "Düğünde Slayt Gösterisi ve Hikâye Videosu Nasıl Hazırlanır?",
    metaTitle: "Düğünde Slayt Gösterisi ve Hikâye Videosu Hazırlama",
    description: "Düğünde gösterilecek slayt ve hikâye videosu nasıl hazırlanır? Fotoğraf seçimi, süre, müzik, ne zaman gösterileceği, teknik kontrol ve misafirleri duygulandıran fikirler.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün slayt gösterisi", "düğün hikaye videosu", "düğünde gösterilecek video", "çift hikayesi videosu", "düğün slayt fotoğrafları"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Düğünde gösterilecek slayt ve hikâye videosu için fotoğraf seçimi, süre, müzik ve teknik hazırlık.",
    body: `Gelin ve damadın çocukluk fotoğraflarından tanışma anına, evlilik teklifinden düğün hazırlıklarına uzanan bir slayt gösterisi, misafirleri hem güldürür hem duygulandırır. Doğru hazırlanmış kısa bir video, gecenin en sevilen anlarından biri olabilir.

## Hangi fotoğraflar seçilmeli?

Hikâyenizi bir akış içinde anlatın:

1. **Çocukluk:** Gelin ve damadın bebeklik ve çocukluk fotoğrafları. Yan yana konan benzer pozlar çok eğlenceli olur.
2. **Gençlik:** Okul yılları, aile tatilleri, arkadaşlarla anlar.
3. **Tanışma:** İlk birlikte çekilen fotoğraflar.
4. **Birlikte geçen yıllar:** Geziler, özel günler, aile buluşmaları.
5. **Teklif ve nişan:** Bkz. [Nişan fotoğraf çekimi](/rehber/nisan-fotograf-cekimi).
6. **Düğün hazırlıkları:** Dış çekim veya save the date karelerinden birkaçı. Bkz. [Düğün dış çekim fikirleri](/rehber/dugun-dis-cekim-fikirleri).

Fotoğrafları ailelerden toplarken eski albümleri telefonla taramak yerine iyi ışıkta, düz bir şekilde çekin veya tarayıcı kullanın.

## Süre

Kısa ve öz bir gösteri en etkilisidir. Çok uzun gösteriler misafirlerin ilgisini kaybetmesine yol açabilir. Her fotoğrafın ekranda kalma süresini kısa tutun ve en anlamlı kareleri seçin.

## Müzik

- Hikâyenin ritmine uygun bir veya iki şarkı seçin: çocukluk bölümü için neşeli, tanışma ve teklif bölümü için romantik.
- Sözlerin anlamına dikkat edin. Bkz. [İlk dans şarkısı seçimi](/rehber/ilk-dans-sarkisi-secimi).
- Videoyu internette paylaşacaksanız müziklerin telif durumunu göz önünde bulundurun.

## Ne zaman gösterilmeli?

- **Misafir girişi sırasında:** Misafirler yerleşirken arka planda döngü hâlinde oynatılabilir.
- **Yemek arası:** Yemek servisinin ardından kısa bir gösteri, dikkatleri toplar.
- **Giriş öncesi:** Gelin ve damadın salona girişinden hemen önce, heyecanı artıran bir açılış olarak. Bkz. [Gelin ve damat giriş fikirleri](/rehber/dugun-giris-fikirleri).
- **Kına gecesinde:** Daha samimi bir ortamda, ailelerin anılarıyla birlikte.

Gösterinin zamanını gün akışına yazın ve sunucuya bildirin. Bkz. [Düğün günü akışı](/rehber/dugun-gunu-akisi).

## Duygusal fikirler

- Anne babaların gençlik ve düğün fotoğraflarına yer verin.
- Hayatta olmayan sevdiklerinizi saygıyla anan kısa bir bölüm ekleyin.
- Arkadaşlardan ve ailelerden kısa video mesajlar toplayıp araya serpiştirin.
- Sonda "Bugün buradayız" diyen güncel bir fotoğrafla bitirin.

## Teknik kontrol

- Mekânda projeksiyon veya ekran olup olmadığını, hangi dosya formatını desteklediğini sorun.
- Ses sistemine bağlantıyı önceden test edin. Bkz. [Düğünde ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi).
- Videonun yedeğini hem bellekte hem telefonda bulundurun.
- Salon ışıkları açıkken ekranın görünür olup olmadığını kontrol edin.

## Kim hazırlamalı?

Videoyu kendiniz hazırlayabilir, bu işi yetenekli bir arkadaşınıza bırakabilir veya video ekibinden destek isteyebilirsiniz. Bkz. [Düğün klibi ve video](/rehber/dugun-klibi-ve-video).`,
    faq: [
      { q: "Düğün slayt gösterisi ne kadar sürmeli?", a: "Kısa ve öz tutmak en etkilisidir. Çok uzun gösteriler misafirlerin ilgisini dağıtabilir; en anlamlı kareleri seçmek gerekir." },
      { q: "Düğünde slayt ne zaman gösterilir?", a: "Misafir girişi sırasında döngü hâlinde, yemek arasında veya gelin ve damadın girişinden hemen önce gösterilebilir. Kına gecesinde de çok sevilir." },
      { q: "Slayt gösterisine hangi fotoğraflar konur?", a: "Çocukluk ve gençlik fotoğrafları, tanışma, birlikte geçen yıllar, teklif ve nişan anları ile düğün hazırlıklarından kareler bir hikâye akışı içinde sıralanır." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Ses ve ışık sistemleri", href: "/kategori/ses-ve-isik-sistemleri" },
    ],
    related: ["dugun-klibi-ve-video", "dugun-giris-fikirleri", "dugun-ses-ve-isik-sistemi", "dugun-gunu-akisi"],
  },
  {
    slug: "dugun-salonu-yerlesim-plani",
    title: "Düğün Salonu Yerleşim Planı: Pist, Sahne ve Masa Düzeni",
    metaTitle: "Düğün Salonu Yerleşim Planı: Pist, Sahne ve Masa Düzeni",
    description: "Düğün salonunda yerleşim planı nasıl yapılır? Dans pisti, sahne ve gelin-damat masası konumu, masa dizilimi, ikram ve fotoğraf köşeleri, giriş akışı ve erişilebilirlik.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün salonu yerleşim planı", "düğün masa düzeni", "dans pisti yerleşimi", "düğün salonu oturma düzeni", "düğün sahne yerleşimi"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Dans pisti, sahne, gelin-damat masası ve misafir masalarının yerleşimini planlamak için öneriler.",
    body: `Salonun yerleşim planı, misafirlerin rahatı ve gecenin akışı açısından en az menü kadar önemlidir. İyi bir yerleşim; herkesin pisti görmesini, servisin kolay yapılmasını ve fotoğrafların güzel çıkmasını sağlar. Misafirlerin hangi masaya oturacağı için ayrıca [Oturma planı nasıl yapılır](/rehber/oturma-plani-nasil-yapilir).

## Önce salonun planını isteyin

Mekândan ölçülü bir salon planı isteyin. Sütunlar, kapılar, mutfak girişi, tuvaletler ve teknik alanlar planda görünmelidir. Böylece yerleşim kararlarını gerçekçi verebilirsiniz.

## Dans pisti

- Pist, salonun merkezinde ve tüm masalardan görülebilecek bir yerde olmalıdır.
- Pistin büyüklüğü, misafir sayısına ve halay gibi geniş alan isteyen oyunlara göre belirlenmelidir.
- Pistin etrafında kablo, sandalye veya engel bırakılmamalıdır.

Oyun havaları için [Düğünde halay ve oyun havaları](/rehber/dugunde-halay-ve-oyun-havalari).

## Sahne ve müzik ekibi

- DJ veya orkestra, pistin hemen yanında, gelin-damat masasını ve pisti görebilecek şekilde konumlanmalıdır.
- Hoparlörlerin yaşlı misafirlerin masalarına çok yakın olmamasına dikkat edin.
- Elektrik bağlantıları ve kabloların güvenli şekilde döşendiğinden emin olun. Bkz. [Düğünde ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi).

## Gelin ve damat masası

Gelin-damat masası salonun en görünür noktasında, pisti ve misafirleri karşıdan gören bir konumda olmalıdır. Arka planın fotoğraflar için sade ve şık olmasına özen gösterin. Bkz. [Gelin damat masası](/rehber/gelin-damat-masasi).

## Misafir masaları

- **Aileler ve büyükler:** Pist ve gelin-damat masasına yakın, ancak hoparlörlerden uzak.
- **Gençler ve arkadaşlar:** Pistin yakınında; eğlenceye hızlı katılırlar.
- **Çocuklu aileler:** Çıkışlara ve tuvaletlere yakın masalar pratik olur. Bkz. [Düğünde çocuklar](/rehber/dugunde-cocuklar).
- **Yaşlı ve engelli misafirler:** Girişe yakın, rahat ulaşılabilir masalar. Bkz. [Düğünde yaşlı ve engelli misafirler](/rehber/dugunde-yasli-ve-engelli-misafirler).

## Masa dizilimi

- **Yuvarlak masalar:** Sohbeti kolaylaştırır, salonda en yaygın düzendir.
- **Uzun masalar:** Kır ve rustik düğünlerde samimi bir hava yaratır.
- **Karma düzen:** Ailelere uzun, arkadaşlara yuvarlak masalar.

Masalar arasında garsonların ve misafirlerin rahatça geçebileceği koridorlar bırakın. Masa süsleme fikirleri için [Düğün masa süsleme](/rehber/dugun-masa-susleme).

## Diğer alanlar

- **Karşılama alanı:** Girişte karşılama panosu ve oturma planı. Bkz. [Düğün karşılama panosu](/rehber/dugun-karsilama-panosu).
- **Fotoğraf köşesi:** Girişe yakın ama akışı tıkamayan bir köşe. Bkz. [Düğün fotoğraf köşesi](/rehber/dugun-fotograf-kosesi).
- **Pasta masası:** Pist yakınında, fotoğraf için iyi ışık alan bir nokta.
- **Takı töreni alanı:** Misafirlerin sıraya girebileceği ve akışın bozulmayacağı bir yer. Bkz. [Takı töreni nasıl yapılır](/rehber/taki-toreni-nasil-yapilir).

## Son kontrol

Düğünden önce mekânda yerleşimi yerinde görmek, olası sorunları fark etmenizi sağlar. Çiziminizin bir kopyasını organizasyon ekibine ve mekân yetkilisine verin.`,
    faq: [
      { q: "Düğünde dans pisti nereye konmalı?", a: "Pist salonun merkezinde ve tüm masalardan görülebilecek bir yerde olmalıdır. Büyüklüğü misafir sayısına ve oynanacak oyunlara göre belirlenir." },
      { q: "Gelin damat masası nerede olmalı?", a: "Salonun en görünür noktasında, pisti ve misafirleri karşıdan gören bir konumda, fotoğraflar için sade ve şık bir arka planla yerleştirilmelidir." },
      { q: "Yaşlı misafirler hangi masalara oturtulmalı?", a: "Girişe yakın, rahat ulaşılabilir ve hoparlörlerden uzak masalar yaşlı misafirler için en uygunudur." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["oturma-plani-nasil-yapilir", "gelin-damat-masasi", "dugun-masa-susleme", "dugun-ses-ve-isik-sistemi"],
  },
  {
    slug: "cadir-dugunu",
    title: "Çadır Düğünü: Kurulum, Zemin, Aydınlatma ve Hava Koşulları",
    metaTitle: "Çadır Düğünü: Kurulum, Zemin, Aydınlatma ve Hava",
    description: "Çadır düğünü nasıl planlanır? Çadır türleri, kurulum alanı, zemin ve kaplama, aydınlatma, ısıtma ve serinletme, elektrik, tuvalet, rüzgâr ve yağmura karşı önlemler.",
    audience: "cift",
    topic: "mekan",
    keywords: ["çadır düğünü", "düğün çadırı", "çadırda düğün nasıl yapılır", "kır düğünü çadır", "düğün çadırı kiralama"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Çadır düğünü için çadır türleri, zemin, aydınlatma, iklimlendirme ve hava koşullarına karşı önlemler.",
    body: `Çadır düğünü, açık havanın ferahlığını kapalı bir mekânın güvencesiyle birleştirir. Bahçede, bağda, köy meydanında veya bir sahilde kurulan çadırlar; yağmur ve rüzgâra karşı koruma sağlarken doğanın içinde bir düğün yapmanıza imkân tanır. Kır düğünü genel planı için [Kır düğünü rehberi](/rehber/kir-dugunu-rehberi).

## Çadır türleri

- **Direkli (gergi) çadırlar:** Zarif ve romantik görünümlü; kır düğünlerinde çok tercih edilir.
- **Çerçeveli (kurulumlu) çadırlar:** İç direk gerektirmeyen yapısıyla geniş, kesintisiz bir alan sunar.
- **Şeffaf çadırlar:** Gece gökyüzünü ve manzarayı görmeyi sağlar; romantik ama sıcak havada içerisi ısınabilir.
- **Yan duvarı açılabilir çadırlar:** Hava güzelse duvarlar açılır, kötüleşirse kapatılır.

## Kurulum alanı

- Zeminin düz ve sağlam olması gerekir; eğimli alanlar ek platform gerektirebilir.
- Çadırın sabitlenebileceği bir zemin olup olmadığını kontrol edin.
- Ağaçlar, elektrik hatları ve su birikintisi olabilecek alanlardan uzak durun.
- Kurulum ve söküm için ne kadar süre gerektiğini firmaya sorun; mekân sahibinin buna izin verdiğinden emin olun.

## Zemin

Çim veya toprak zemin, yağmurda çamurlaşabilir ve ince topuklu ayakkabılar için zorlayıcıdır. Ahşap platform veya halı kaplama hem konfor hem de görünüm sağlar. Dans pisti için ayrıca sert bir zemin döşetin.

## Aydınlatma

- Zincir ampuller ve sarkıt lambalar sıcak ve romantik bir atmosfer yaratır.
- Avizeler klasik bir hava katar.
- Çadır dışındaki yürüme yollarını da aydınlatmayı unutmayın.

Aydınlatma ve ses için [Düğünde ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi).

## Isıtma ve serinletme

- **Yaz:** Gündüz çadır içi çok ısınabilir. Gölgelik, havalandırma ve fan sistemleri planlayın.
- **Kış ve serin akşamlar:** Güvenli ısıtıcılar, yan duvarlar ve battaniyeler. Isıtıcıların güvenlik koşullarını firmayla konuşun.

## Altyapı

- **Elektrik:** Müzik, aydınlatma ve catering için yeterli güç kaynağı veya jeneratör.
- **Tuvalet:** Mekânda yoksa mobil tuvalet çözümü.
- **Catering alanı:** Yemeklerin hazırlanacağı ve servis edileceği ayrı bir bölüm. Bkz. [Catering seçimi](/rehber/catering-secimi).
- **Otopark ve ulaşım:** Misafirlerin araçlarını bırakabileceği alan. Bkz. [Düğünde misafir ulaşımı ve otopark](/rehber/dugunde-misafir-ulasimi-ve-otopark).

## Rüzgâr ve yağmur

- Çadırın rüzgâr dayanımını ve sabitleme yöntemini sorun.
- Yağmur suyunun çadır içine akmaması için zemin eğimini ve oluk düzenini kontrol edin.
- Hava tahminini düğünden önceki günlerde takip edin. Bkz. [Düğünde yağmur B planı](/rehber/dugunde-yagmur-b-plani).

## Sözleşme

Çadır firmasıyla yaptığınız sözleşmede kurulum ve söküm saatleri, hasar sorumluluğu, kötü hava durumunda yapılacaklar ve ek ekipmanlar açıkça yazılmalıdır. Bkz. [Düğün sözleşmesi nelere dikkat](/rehber/dugun-sozlesmesi-nelere-dikkat).

Süsleme fikirleri için [Kır düğünü süsleme](/rehber/kir-dugunu-susleme).`,
    faq: [
      { q: "Çadır düğünü için hangi zemin gerekir?", a: "Düz ve sağlam bir zemin gerekir. Çim ve toprak zeminlerde ahşap platform veya halı kaplama, dans pisti için de sert bir zemin döşenmesi önerilir." },
      { q: "Çadır düğünü yağmurda yapılır mı?", a: "Evet, çadırın amacı hava koşullarına karşı korumaktır. Ancak rüzgâr dayanımı, sabitleme ve yağmur suyunun içeri akmaması için önlemler önceden planlanmalıdır." },
      { q: "Çadır düğününde nelere ihtiyaç vardır?", a: "Çadırın yanında zemin kaplaması, aydınlatma, iklimlendirme, yeterli elektrik, tuvalet, catering alanı ve otopark planlanmalıdır." },
    ],
    services: [
      { label: "Kır düğünü", href: "/kategori/kir-dugunu" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
      { label: "Ses ve ışık sistemleri", href: "/kategori/ses-ve-isik-sistemleri" },
    ],
    related: ["kir-dugunu-rehberi", "dugunde-yagmur-b-plani", "kir-dugunu-susleme", "sahil-dugunu-rehberi"],
  },
  {
    slug: "dugun-gunu-gelin-damat-ne-yemeli",
    title: "Düğün Günü Gelin ve Damat Ne Yemeli? Aç Kalmamak İçin Plan",
    metaTitle: "Düğün Günü Gelin ve Damat Ne Yemeli? Beslenme Planı",
    description: "Düğün günü gelin ve damat ne yemeli, ne zaman yemeli? Sabah kahvaltısı, hazırlık atıştırmalıkları, su tüketimi, düğünde yemek yiyebilmek için plan ve kaçınılacak yiyecekler.",
    audience: "cift",
    keywords: ["düğün günü ne yenir", "gelin düğün günü beslenme", "düğünde gelin damat yemek", "düğün günü aç kalmamak", "gelin atıştırmalık"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün günü gelin ve damadın enerjisini koruması için kahvaltı, atıştırmalık, su ve yemek planı.",
    body: `Düğün günü heyecan, yoğun program ve sürekli fotoğraf çekimi arasında birçok gelin ve damat gün boyu neredeyse hiçbir şey yemeden kalır. Bu da baş dönmesi, halsizlik ve gece ilerledikçe yorgunluk demektir. Basit bir beslenme planıyla günü enerjik geçirebilirsiniz. Düğünden önceki haftalar için [Düğün öncesi beslenme](/rehber/dugun-oncesi-beslenme).

## Sabah kahvaltısı

Günün en önemli öğünü kahvaltıdır. Kuaföre gitmeden önce mutlaka kahvaltı yapın.

- Yumurta, peynir ve tam tahıllı ekmek gibi tok tutan yiyecekler.
- Taze meyve ve sebzeler.
- Şişkinlik yapabilecek ağır, yağlı ve çok tuzlu yiyeceklerden kaçının.

Gelin kahvaltısı geleneği ve fikirleri için [Gelin kahvaltısı](/rehber/gelin-kahvaltisi).

## Hazırlık sırasında atıştırmalıklar

Saç, makyaj ve giyinme saatler sürebilir. Bu sürede küçük ve kolay yenen atıştırmalıklar hazırlayın:

- Kuruyemiş ve kuru meyve
- Küçük sandviçler veya dürümler
- Muz, elma dilimleri gibi meyveler
- Peynir küpleri

Ruj ve makyajı bozmamak için küçük lokmalar ve pipet tercih edin. Gelinliği giydikten sonra yemekten kaçının; leke riski artar. Bkz. [Gelinlik nasıl giyilir](/rehber/gelinlik-nasil-giyilir).

## Su

Gün boyu düzenli su için. Heyecan ve yoğun tempo susuzluğu fark etmenizi zorlaştırır. Yanınızda pipetli bir şişe su bulundurun. Bkz. [Gelin acil durum çantası](/rehber/gelin-dugun-gunu-cantasi).

## Düğünde yemek yiyebilmek için

Pek çok çift düğünde misafirlerle ilgilenirken kendi yemeğini kaçırır.

- **Yemek molası planlayın:** Gün akışına gelin ve damadın oturup yemek yiyeceği kısa bir mola ekleyin. Bkz. [Düğün günü akışı](/rehber/dugun-gunu-akisi).
- **Tabağınızı ayırtın:** Garsonlara gelin-damat masasına öncelikli servis yapılmasını söyleyin.
- **Masa ziyaretlerini sonraya bırakın:** Önce yemeğinizi yiyin, sonra masaları dolaşın.
- **Paket isteyin:** Yiyemediyseniz mekândan yemeğinizi paketlemesini rica edin; gece sonunda çok işinize yarar.

## Kaçınılacaklar

- Daha önce denemediğiniz, alerji riski olan yiyecekler.
- Gaz ve şişkinlik yapan baklagiller ve gazlı içecekler.
- Çok baharatlı ve sarımsaklı yemekler.
- Aşırı kafein; heyecanı artırabilir.
- Aç karnına alkol.

## Gece için

Gecenin sonunda eğlenceyle birlikte açlık geri döner. Otel odasına veya eve hafif bir şeyler hazırlatmak güzel bir fikir olabilir. Bkz. [Düğün gecesi otel odası](/rehber/dugun-gecesi-otel-odasi).

## Damatlar için not

Damadın da sabah kahvaltısını atlamaması, hazırlık sırasında su içmesi ve gün boyu küçük atıştırmalıklarla enerjisini koruması önemlidir. Sağdıç bu konuda yardımcı olabilir. Bkz. [Sağdıç nedir, görevleri](/rehber/sagdic-nedir-gorevleri).`,
    faq: [
      { q: "Düğün günü gelin ne yemeli?", a: "Sabah tok tutan, hafif bir kahvaltı; hazırlık sırasında kuruyemiş, meyve ve küçük sandviçler gibi atıştırmalıklar ve gün boyu bol su önerilir." },
      { q: "Düğünde gelin ve damat yemek yiyebilir mi?", a: "Gün akışına kısa bir yemek molası eklemek, gelin-damat masasına öncelikli servis istemek ve masa ziyaretlerini sonraya bırakmak yemek yiyebilmeyi sağlar." },
      { q: "Düğün günü hangi yiyeceklerden kaçınmalı?", a: "Daha önce denenmemiş, gaz yapan, çok baharatlı ve sarımsaklı yiyeceklerden, aşırı kafeinden ve aç karnına alkolden kaçınmak gerekir." },
    ],
    services: [
      { label: "Catering", href: "/kategori/catering" },
      { label: "Kuaför", href: "/kategori/kuafor" },
    ],
    related: ["gelin-kahvaltisi", "dugun-oncesi-beslenme", "gelin-dugun-gunu-cantasi", "dugun-gunu-akisi"],
  },
];
