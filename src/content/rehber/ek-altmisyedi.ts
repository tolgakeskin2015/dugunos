import type { Guide } from "./types";

/** 67. dalga: düğün web sitesi, damat sabahı hazırlığı, davetli sayısı, takı ve hediye kaydı, baba evinden ayrılmak, damadın kız tarafıyla ilişkisi. */
const D = "2026-12-17";

export const EK_ALTMISYEDI: Guide[] = [
  {
    slug: "dugun-web-sitesi",
    title: "Düğün Web Sitesi: Ne İşe Yarar, Neler Olmalı?",
    metaTitle: "Düğün Web Sitesi: Ne İşe Yarar, Neler Olmalı?",
    description: "Düğün web sitesi neden hazırlanır ve içinde neler olmalı? Tarih ve mekân bilgisi, ulaşım, katılım bildirimi, program akışı, fotoğraflar ve mahremiyet ayarları için çiftlere rehber.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["düğün web sitesi", "düğün sitesi", "online düğün davetiyesi", "düğün sayfası", "düğün katılım formu"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sayfasında bulunması gereken bilgiler, katılım formu ve mahremiyet.",
    body: `Basılı davetiyeye sığmayan bilgileri tek bir yerde toplamak için düğün web sitesi giderek yaygınlaşıyor. Misafirler adresi, saati ve ulaşım bilgisini tek bir bağlantıdan bulabilir; siz de katılım bildirimlerini düzenli takip edebilirsiniz. Davetiye seçenekleri için [Dijital davetiye](/rehber/dijital-davetiye).

## Neden bir düğün sayfası?

- Davetiyeye sığmayan ayrıntıları (otopark, ulaşım, kıyafet notu) paylaşmak
- Katılım bildirimlerini tek yerden toplamak
- Şehir dışından gelen misafirlere konaklama bilgisi vermek
- Program değişikliklerini herkese hızlıca duyurmak
- Düğün sonrası fotoğrafları paylaşmak

## Sayfada olması gerekenler

1. **Tarih, saat ve mekân:** Harita bağlantısıyla birlikte
2. **Program akışı:** Nikâh, yemek, pasta ve eğlence saatleri: [Düğün günü akışı](/rehber/dugun-gunu-akisi)
3. **Ulaşım ve otopark:** [Düğünde misafir ulaşımı ve otopark](/rehber/dugunde-misafir-ulasimi-ve-otopark)
4. **Katılım bildirimi formu:** Kişi sayısı ve özel beslenme ihtiyacı sorularıyla: [LCV nedir](/rehber/lcv-nedir)
5. **Kıyafet notu:** [Davetiyede kıyafet kodu](/rehber/dugun-kiyafet-kodu)
6. **İletişim:** Soruları için bir yakınınızın telefonu

## İsteğe bağlı bölümler

- Hikâyeniz: nasıl tanıştığınız ve teklif anı
- Nişan ve kına gecesi bilgileri
- Hediye listesi ya da bağış tercihi: [Düğün hediye listesi](/rehber/dugun-hediye-listesi)
- Şehir dışından gelenler için konaklama önerileri
- Düğün sonrası fotoğraf yükleme bağlantısı: [Misafir fotoğraflarını toplama](/rehber/misafir-fotograflarini-toplama)

## Mahremiyet ve güvenlik

> **Önemli:** Düğün sayfanızı herkese açık bir arama sonucunda görünmesini istemiyorsanız şifre korumalı ya da yalnızca bağlantıyla erişilen bir yapı tercih edin. Ev adresinizi, takı ve hediye ayrıntılarını ve çocukların fotoğraflarını herkese açık paylaşmayın.

Sosyal medya paylaşımları için de benzer ilkeler geçerlidir: [Düğünü sosyal medyada paylaşmak](/rehber/dugun-sosyal-medya-paylasimi).

## Paylaşım zamanlaması

- Tarih ve mekân kesinleştiğinde sayfayı yayına alın
- Bağlantıyı davetiyeye kısa bir adres ya da karekod olarak ekleyin
- Davetiyeler dağıtıldıktan sonra katılım bildirimi için son tarihi belirtin
- Düğünden bir hafta önce son bilgileri güncelleyip kısa bir hatırlatma gönderin

## Yaşlı misafirleri unutmayın

Her misafir internet kullanmayabilir. Aile büyükleri için bilgilerin telefonla ya da basılı davetiyeyle de iletildiğinden emin olun.`,
    faq: [
      { q: "Düğün web sitesinde neler olmalı?", a: "Tarih, saat ve mekân, program akışı, ulaşım ve otopark bilgisi, katılım bildirimi formu, kıyafet notu ve iletişim bilgisi temel bölümlerdir." },
      { q: "Düğün sitesi herkese açık olmalı mı?", a: "Mahremiyet için şifre korumalı ya da yalnızca bağlantıyla erişilen bir yapı tercih edilebilir; kişisel adres ve takı bilgisi paylaşılmamalıdır." },
    ],
    services: [
      { label: "Davetiye firmaları", href: "/kategori/davetiye" },
    ],
    related: ["dijital-davetiye", "lcv-nedir", "dugun-gunu-akisi", "dugun-hediye-listesi"],
  },
  {
    slug: "damat-sabahi-hazirlik",
    title: "Düğün Sabahı Damat Hazırlığı: Saat Saat Plan ve Kontrol Listesi",
    metaTitle: "Düğün Sabahı Damat Hazırlığı: Saat Saat Plan",
    description: "Düğün sabahı damat nasıl hazırlanır? Kahvaltı, tıraş ve kuaför, damatlığın giyilmesi, sağdıcın görevleri, belgeler ve alyanslar ile damat sabahı çekimi için saat saat plan.",
    audience: "damat",
    keywords: ["düğün sabahı damat", "damat hazırlığı", "damat sabahı", "düğün günü damat ne yapar", "damat hazırlık listesi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Damadın düğün sabahı için kahvaltıdan alyanslara saat saat planı.",
    body: `Düğün sabahı genellikle gelinin hazırlığı konuşulur; ama damadın sabahı da iyi planlanmazsa stresli geçebilir. Sağdıçla birlikte yapılan net bir plan, damadın gün boyu sakin ve hazır olmasını sağlar. Düğün öncesi tüm liste için [Damadın yapılacaklar listesi](/rehber/damadin-yapilacaklar-listesi).

## Bir gece önce

- Damatlığı, gömleği, ayakkabıyı ve aksesuarları bir arada hazırlayın: [Damat aksesuarları](/rehber/damat-aksesuarlari)
- Alyansları, nikâh belgelerini ve kimliği bir zarfta toplayın
- Telefonu şarj edin, alarmı kurun
- Erken yatın; geç saate kadar süren eğlenceleri bir önceki haftaya alın

## Sabah akışı (örnek)

| Zaman | Yapılacak |
|---|---|
| Uyanış | Bol su ve hafif bir kahvaltı |
| Sabah | Kısa bir yürüyüş ya da hafif egzersiz |
| Kuaför zamanı | Tıraş, saç ve cilt bakımı |
| Öğle | Hafif bir öğle yemeği |
| Hazırlık | Duş, giyinme, son kontroller |
| Çıkış | Gelin alma ya da tören için yola çıkma |

Saatleri düğün akışına göre uyarlayın: [Düğün günü akışı](/rehber/dugun-gunu-akisi).

## Tıraş ve bakım

Düğün sabahı ilk kez yeni bir tıraş ürünü ya da sakal modeli denemeyin. Kuaförle önceden prova yapmak ve tıraşı sabah değil bir gün önce düzeltmek tahrişi azaltabilir. Bkz. [Damat bakımı](/rehber/damat-bakimi) ve [Damat tıraşı](/rehber/damat-tirasi).

## Damatlığın giyilmesi

- Gömleği ütülü ve askıda tutun; en son giyin
- Kravat ya da papyonu bağlamayı önceden pratik edin
- Ceket düğmelerini ve yaka çiçeğini en son takın
- Ayakkabıları önceden alıştırın ve temizletin

Damatlık bakımı için [Damatlık bakımı ve saklama](/rehber/damatlik-bakimi-ve-saklama).

## Sağdıcın görevleri

Sağdıç, sabahın koordinatörüdür:

- Alyansları ve belgeleri taşır
- Zaman çizelgesini takip eder, damadı gereksiz telefonlardan korur
- Gelin arabası ve konvoy saatlerini kontrol eder

Bkz. [Sağdıç nedir, görevleri](/rehber/sagdic-nedir-gorevleri).

## Damat sabahı çekimi

Fotoğrafçınız varsa damadın hazırlık anlarını da çekebilir: kol düğmelerinin takılması, babayla bir an, sağdıçla kucaklaşma. Gelin tarafının çekimiyle saatleri koordine edin: [Gelin sabahı hazırlık çekimi](/rehber/gelin-sabahi-hazirlik-cekimi).

## Duygusal hazırlık

Gün yoğun ve duygusal geçecek. Annenize ve babanıza kısa bir teşekkür etmek ya da geline küçük bir not yazmak, sabahın en anlamlı anlarından biri olabilir. Hediye fikirleri için [Gelin ve damadın birbirine hediyesi](/rehber/gelin-ve-damat-birbirine-hediye).`,
    faq: [
      { q: "Damat düğün sabahı ne yapmalı?", a: "Hafif bir kahvaltı, kısa bir yürüyüş, kuaför randevusu, duş ve giyinme ile son kontroller damadın sabah akışını oluşturur." },
      { q: "Düğün sabahı alyansları kim taşır?", a: "Genellikle sağdıç taşır. Alyanslar, kimlikler ve nikâh belgeleri bir gece önce bir zarfta toplanmalıdır." },
    ],
    services: [
      { label: "Kuaförler", href: "/kategori/kuafor" },
      { label: "Damatlık firmaları", href: "/kategori/damatlik" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["damadin-yapilacaklar-listesi", "sagdic-nedir-gorevleri", "damat-bakimi", "gelin-sabahi-hazirlik-cekimi"],
  },
  {
    slug: "davetli-sayisi-nasil-belirlenir",
    title: "Düğüne Kaç Kişi Çağrılmalı? Davetli Sayısını Belirlemek",
    metaTitle: "Düğüne Kaç Kişi Çağrılmalı? Davetli Sayısını Belirlemek",
    description: "Düğün davetli sayısı nasıl belirlenir? Bütçe, mekân kapasitesi ve aile beklentilerini dengeleme, iki aile arasında kontenjan paylaşımı, katılım oranı ve liste hazırlama adımları.",
    audience: "cift",
    keywords: ["düğüne kaç kişi çağrılır", "davetli sayısı", "düğün davetli listesi", "davetli kontenjanı", "düğün kaç kişilik olmalı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Bütçe, kapasite ve aile beklentileriyle davetli sayısını belirleme adımları.",
    body: `Davetli sayısı, düğünün neredeyse her kararını etkiler: mekân, menü, davetiye adedi ve bütçe. Bu yüzden düğün planlamasının ilk adımlarından biri, yaklaşık bir davetli sayısı belirlemektir. Listeyi kısaltmak gerektiğinde: [Davetli listesi nasıl kısaltılır](/rehber/davetli-listesi-nasil-kisaltilir).

## Üç belirleyici

1. **Bütçe:** Kişi başı maliyetler (yemek, ikram, davetiye, nikâh şekeri) davetli sayısıyla çarpılır: [Düğün bütçesi nasıl hazırlanır](/rehber/dugun-butcesi-nasil-hazirlanir)
2. **Mekân kapasitesi:** Hayal ettiğiniz mekânın rahat oturma kapasitesi bir üst sınır koyar
3. **Aile beklentileri:** Geniş akraba çevresi olan ailelerde sayı kendiliğinden büyüyebilir

## Adım adım liste

1. Her biriniz ve aileleriniz ayrı ayrı "mutlaka olmalı" listesini yazsın.
2. Listeleri birleştirin ve tekrar eden isimleri ayıklayın.
3. Kişileri gruplara ayırın: yakın aile, geniş aile, arkadaşlar, iş çevresi, aile dostları.
4. Grupları önceliğe göre sıralayın.
5. Bütçe ve kapasiteye göre hangi gruba kadar davet edebileceğinizi belirleyin.

## Kontenjan paylaşımı

İki aile arasında davetli kontenjanı konusunda erken anlaşmak, sonradan çıkabilecek gerginlikleri azaltır. Bazı aileler eşit paylaşımı, bazıları masrafı üstlenen tarafın daha fazla davetli getirmesini tercih eder. Bkz. [Düğün masraflarını kim öder](/rehber/dugun-masraflarini-kim-oder) ve [Kız tarafı ve erkek tarafı görevleri](/rehber/kiz-tarafi-erkek-tarafi-gorevleri).

## Katılım oranını hesaba katın

Davet ettiğiniz herkes gelmeyebilir. Ancak katılım oranı; düğünün yapıldığı şehre, mevsime, hafta içi ya da hafta sonu olmasına göre değişir. Kesin sayı için katılım bildirimi toplamak en güvenli yoldur: [LCV nedir](/rehber/lcv-nedir).

## Eş ve çocuklar

Davetiyeye eş ve çocukların dahil olup olmadığı sayıyı ciddi şekilde etkiler. Bunu baştan netleştirin: [Davetiyeye eş ve çocuk dahil mi](/rehber/davetiyeye-es-ve-cocuk-dahil-mi).

## Sayı belli olunca

- Mekân rezervasyonunu kapasiteye göre yapın
- Davetiye adedini hesaplayın: [Davetiye kaç adet bastırılmalı](/rehber/davetiye-kac-adet-bastirilmali)
- Oturma planına başlayın: [Oturma planı nasıl yapılır](/rehber/oturma-plani-nasil-yapilir)

## Küçük mü büyük mü?

Kalabalık bir düğün de, sadece yakınların katıldığı küçük bir kutlama da güzeldir. Önemli olan ikinizin ve ailelerinizin rahat edeceği ölçeği bulmaktır. Küçük düğün fikirleri için [Küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi).`,
    faq: [
      { q: "Düğüne kaç kişi davet edilmeli?", a: "Kesin bir sayı yoktur. Bütçe, mekân kapasitesi ve aile beklentileri birlikte değerlendirilerek belirlenir." },
      { q: "Davetli kontenjanı iki aile arasında nasıl paylaşılır?", a: "Eşit paylaşım ya da masraf paylaşımına göre bir oran belirlenebilir. Önemli olan bunu erken ve açıkça konuşmaktır." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Düğün mekânları", href: "/kategori/dugun-mekanlari" },
    ],
    related: ["davetli-listesi-nasil-kisaltilir", "dugun-butcesi-nasil-hazirlanir", "lcv-nedir", "davetiye-kac-adet-bastirilmali"],
  },
  {
    slug: "taki-ve-hediye-kaydi",
    title: "Düğün Takı ve Hediye Kaydı: Kim Ne Taktı, Nasıl Not Edilir?",
    metaTitle: "Düğün Takı ve Hediye Kaydı: Kim Ne Taktı?",
    description: "Düğünde takılan takı ve hediyeler nasıl kayıt altına alınır? Takı defteri tutmak, görevli seçimi, zarfların takibi, güvenli saklama ve teşekkür için kayıtları kullanma önerileri.",
    audience: "cift",
    keywords: ["takı defteri", "düğün takı listesi", "kim ne taktı", "düğün hediye kaydı", "takı merasimi kayıt"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Takı defteri, görevli seçimi, zarf takibi ve teşekkür için kayıt.",
    body: `Türk düğünlerinde takı merasimi, misafirlerin çifte altın, para ya da takı hediye ettiği önemli bir gelenektir. Birçok aile, kimin ne taktığını not etmeyi hem teşekkür hem de ileride karşılık vermek için önemli görür. Takı merasiminin detayları için [Düğünde ne takılır](/rehber/dugunde-ne-takilir).

## Neden kayıt tutulur?

- Misafirlere kişisel teşekkür edebilmek için
- İleride onların düğünlerinde karşılık vermek isteyen aileler için
- Takıların güvenli şekilde teslim alındığını belgelemek için

Kayıt tutmak her ailenin geleneği değildir; tamamen sizin ve ailenizin tercihidir.

## Görevli seçin

Takı merasimi sırasında gelin ve damadın kayıt tutması mümkün değildir. Bu görevi güvenilir birine verin:

- Gelin ve damadın tarafından birer kişi
- Mümkünse kardeş, kuzen ya da yakın bir arkadaş
- Görevlinin merasim boyunca sahnenin yanında, takıları teslim alan kişinin yakınında durması

## Nasıl not edilir?

Basit bir defter ya da telefonda bir tablo yeterlidir. Her kayıtta:

- Takan kişinin adı ve yakınlık derecesi
- Takılan şey (altın, takı, zarf)
- Gerekirse kısa bir not

Zarflar için: zarfın üzerine isim yazılmamışsa görevli, zarfı teslim alırken üzerine kurşun kalemle isim not edebilir. Zarf yazımı için [Düğün zarfına ne yazılır](/rehber/dugun-zarfina-ne-yazilir).

## Hediye paketleri

Paketli hediyeler genellikle ayrı bir masada toplanır. Her paketin üzerinde gönderenin adı olduğundan emin olun; yoksa bir etiketle not edin. Hediyeleri düğünden sonra açarken listeyi tamamlayın.

## Güvenli saklama

> **Önemli:** Takılar ve zarflar merasim sonrası hemen kilitli bir çanta ya da kutuya konmalı ve güvenilir birine teslim edilmelidir. Kalabalık ortamlarda takıları gözetimsiz bırakmayın.

Ayrıntılar için [Düğünde takı ve para güvenliği](/rehber/dugunde-taki-ve-para-guvenligi) ve [Düğün takılarını saklama](/rehber/dugun-takilarini-saklama).

## Kayıtları nasıl kullanmalı?

- Düğün sonrası teşekkür mesajlarını kişiselleştirmek için: [Düğün sonrası teşekkür mesajları](/rehber/dugun-sonrasi-tesekkur-mesajlari)
- Defteri gizli tutun; kimin ne taktığını başkalarıyla paylaşmak kırgınlıklara yol açabilir
- Kayıtları bir karşılaştırma ya da yorum konusu yapmayın; her hediye gönülden verilmiştir

## Nişan ve kına için de

Aynı yöntem nişan ve kına gecesinde takılan takılar için de kullanılabilir. Nişan bozulursa takıların durumu için [Nişan bozulursa takılar](/rehber/nisan-bozulursa-takilar).`,
    faq: [
      { q: "Düğünde kim ne taktı nasıl takip edilir?", a: "Güvenilir bir görevli, takı merasimi sırasında bir deftere ya da telefondaki bir tabloya takanın adını ve takılanı not eder." },
      { q: "Takı defteri tutmak zorunlu mu?", a: "Hayır, bir gelenektir. Bazı aileler teşekkür ve karşılık için önemser, bazıları tutmaz; tamamen tercihe bağlıdır." },
    ],
    services: [
      { label: "Kuyumcular", href: "/kategori/kuyumcu" },
    ],
    related: ["dugunde-ne-takilir", "dugunde-taki-ve-para-guvenligi", "dugun-takilarini-saklama", "dugun-sonrasi-tesekkur-mesajlari"],
  },
  {
    slug: "baba-evinden-ayrilmak",
    title: "Baba Evinden Ayrılmak: Gelinin Duygusal Hazırlığı",
    metaTitle: "Baba Evinden Ayrılmak: Gelinin Duygusal Hazırlığı",
    description: "Baba evinden ayrılırken yaşanan duygular normal mi? Gelinin duygusal hazırlığı, aileyle son günler, uğurlama anı, yeni eve uyum ve ailesini özleyen gelinler için öneriler.",
    audience: "gelin",
    keywords: ["baba evinden ayrılmak", "gelin baba evinden çıkarken", "gelin duygusal hazırlık", "evlenince aileyi özlemek", "gelin uğurlama"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Ayrılık duygusu, aileyle son günler, uğurlama anı ve yeni eve uyum.",
    body: `Gelinlik giyip baba evinden çıkmak, birçok gelin için hem en mutlu hem de en hüzünlü anlardan biridir. Bu karışık duygular son derece doğaldır. Biraz hazırlık, bu geçişi hem sizin hem de aileniz için daha yumuşak hale getirebilir. Gelin alma gelenekleri için [Gelin alma gelenekleri](/rehber/gelin-alma-gelenekleri).

## Duygularınız normal

Heyecan, mutluluk, hüzün ve kaygı aynı anda hissedilebilir. Yıllarca yaşadığınız odadan, alışkanlıklarınızdan ve ailenizin günlük varlığından ayrılmak bir kayıp hissi yaratabilir. Bu, yeni hayatınızı istemediğiniz anlamına gelmez.

## Aileyle son günler

- Düğünden önceki haftalarda ailenizle sakin zamanlar planlayın
- Annenizle kahve, babanızla kısa bir yürüyüş gibi küçük ritüeller oluşturun
- Kardeşlerinizle eski fotoğraflara bakın
- Odanızdan götürmek istediğiniz anlamlı eşyaları seçin

Annenin kızına yazdığı mektuplar bu dönemin en duygusal hatıralarından olabilir: [Anneden kıza düğün mektubu](/rehber/anneden-kiza-dugun-mektubu).

## Kına gecesi

Kına gecesi, ayrılık duygusunun en yoğun yaşandığı gecelerden biridir. Türküler ve kına yakılırken dökülen gözyaşları bu geleneğin bir parçasıdır: [Kına gecesinde gelin ağlatma](/rehber/kina-gecesinde-gelin-aglatma).

## Uğurlama anı

- Uğurlama anının makyajınızı etkileyebileceğini bilerek suya dayanıklı ürünler tercih edin
- Babanızın ve annenizin elini öpmek, kısa bir sarılma, birkaç güzel söz bu anı unutulmaz kılar
- Kırmızı kuşak geleneği bu anın bir parçası olabilir: [Gelin kuşağı ve kırmızı kuşak](/rehber/gelin-kusagi-kirmizi-kusak)

## Yeni eve uyum

İlk haftalarda yeni evi "kendi evin" gibi hissetmek zaman alabilir:

- Evinize ailenizden küçük hatıralar yerleştirin
- İlk misafirliğe ailenizi davet edin: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama)
- Ailenizle düzenli görüşme günleri belirleyin

## Özlem ve denge

Ailenizi özlemek doğaldır. Ancak eşinizle yeni bir aile kurmanın da zamana ihtiyacı vardır. Sık ziyaretler ve telefon görüşmeleriyle yeni evin rutini arasında dengeyi birlikte kurun. Eşinizle bu duyguları paylaşmak bağınızı güçlendirir: [Evlilikte iletişim](/rehber/evlilikte-iletisim).

## Ailenize de zaman tanıyın

Anne ve babalar da bu ayrılığı yaşar. Özellikle ilk aylarda onları arayıp hâl hatır sormak, onlar için de geçişi kolaylaştırır.

> **Önemli:** Hüzün ve kaygı haftalarca geçmiyor ve günlük hayatınızı etkiliyorsa bir uzmandan destek almaktan çekinmeyin.

Düğün sonrası duygular için [Düğün sonrası boşluk hissi](/rehber/dugun-sonrasi-bosluk-hissi).`,
    faq: [
      { q: "Baba evinden ayrılırken üzülmek normal mi?", a: "Evet, son derece doğaldır. Mutluluk ve hüzün aynı anda hissedilebilir; bu yeni hayatınızı istemediğiniz anlamına gelmez." },
      { q: "Evlendikten sonra aileyi özlemek nasıl yönetilir?", a: "Düzenli görüşme günleri belirlemek, yeni eve ailenizden hatıralar yerleştirmek ve duygularınızı eşinizle paylaşmak yardımcı olur." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["gelin-alma-gelenekleri", "anneden-kiza-dugun-mektubu", "kina-gecesinde-gelin-aglatma", "dugun-sonrasi-bosluk-hissi"],
  },
  {
    slug: "damadin-kiz-tarafiyla-iliskisi",
    title: "Damadın Kız Tarafıyla İlişkisi: Kayınpeder ve Kayınvalideyle Uyum",
    metaTitle: "Damadın Kız Tarafıyla İlişkisi: Kayınpeder ve Kayınvalide",
    description: "Damat kız tarafıyla nasıl iyi ilişki kurar? Kayınpeder ve kayınvalideyle iletişim, bayram ve özel günler, sınırlar, aile ziyaretleri ve anlaşmazlıklarda dikkat edilecek incelikler.",
    audience: "damat",
    keywords: ["damat kız tarafı ilişkisi", "kayınpeder ile ilişki", "damat kayınvalide", "damat kız tarafı", "eşimin ailesiyle iyi geçinmek"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kayınpeder ve kayınvalideyle iletişim, özel günler, sınırlar ve uyum.",
    body: `Gelin ile kayınvalide ilişkisi çok konuşulur; damadın kız tarafıyla ilişkisi ise daha az. Oysa damadın eşinin ailesiyle kurduğu bağ, evliliğin huzuru için en az onun kadar önemlidir. Gelinin bakış açısı için [Kayınvalide ile ilişki](/rehber/kayinvalide-ile-iliski).

## İlk izlenimden itibaren

Kız isteme ve nişan süreci, damadın kız tarafıyla ilk resmî tanışmasıdır. Saygılı, samimi ve tutarlı bir tavır ilk günden güven oluşturur. Bkz. [Kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## Kayınpederle ilişki

- Ortak bir ilgi alanı bulun: spor, tarih, bahçe işleri, bir zanaat
- Fikrini sormak ve dinlemek, saygının en güçlü göstergesidir
- Babanın kızı için duyduğu korumacılık doğaldır; bunu bir tehdit gibi değil sevgi olarak görün
- Özel günlerde küçük bir jest anlamlıdır: [Kayınpedere hediye](/rehber/kayinpedere-hediye)

## Kayınvalideyle ilişki

- Yemeklerini ve emeğini takdir etmek küçük ama etkili bir jesttir
- Bayram ve anneler gününde aramayı ya da ziyaret etmeyi unutmayın
- Eşinizin ailesi hakkında eşinizin yanında olumsuz konuşmaktan kaçının

Hediye fikirleri için [Kayınvalideye hediye](/rehber/kayinvalideye-hediye).

## Kardeşler ve geniş aile

Eşinizin kardeşleriyle sıcak bir ilişki kurmak, aile toplantılarını daha rahat hale getirir. Bayramlarda büyüklerin elini öpmek, küçüklere ilgi göstermek geleneksel ailelerde çok önemsenir. İlk bayram için [Gelinin ilk bayramı](/rehber/gelinin-ilk-bayrami).

## Ziyaret dengesi

İki aileye de adil davranmak uzun vadede kırgınlıkları önler:

- Bayramları sırayla ya da aynı gün iki aileyi ziyaret ederek paylaşın
- Ziyaret sıklığını eşinizle birlikte belirleyin
- Ailelerden biri uzaktaysa telefon ve görüntülü görüşmelerle bağı koruyun

## Sınırlar

Sevgi ve saygı, sınırların olmadığı anlamına gelmez. Evlilikle ilgili kararlar önce çift arasında verilmelidir. Eşinizin ailesiyle bir anlaşmazlık olduğunda konuyu doğrudan onlarla değil, önce eşinizle konuşun; eşiniz kendi ailesiyle iletişimi üstlensin.

İletişim ipuçları için [Evlilikte iletişim](/rehber/evlilikte-iletisim).

## Düğün sürecinde

- Kız tarafının geleneklerine saygı gösterin: [Kız tarafı ne alır](/rehber/kiz-tarafi-ne-alir)
- Düğün konuşmasında kız tarafına teşekkür edin: [Düğün konuşması örnekleri](/rehber/dugun-konusmasi-ornekleri)
- Gelin alma sırasında büyüklerin elini öpmek geleneksel bir saygı göstergesidir

## Zamanla gelen güven

Güçlü bir ilişki bir günde kurulmaz. Tutarlı, saygılı ve sıcak bir tavır, zamanla sizi ailenin bir parçası haline getirir.`,
    faq: [
      { q: "Damat kayınpederle nasıl iyi ilişki kurar?", a: "Ortak ilgi alanları bulmak, fikrini sormak ve dinlemek, özel günlerde küçük jestler yapmak güven ve yakınlık oluşturur." },
      { q: "Eşimin ailesiyle anlaşmazlık olursa ne yapmalıyım?", a: "Konuyu önce eşinizle konuşun ve eşinizin kendi ailesiyle iletişimi üstlenmesini sağlayın. Kararları çift olarak verin." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["kayinvalide-ile-iliski", "kayinpedere-hediye", "evlilikte-iletisim", "kiz-isteme-rehberi"],
  },
];
