import type { Guide } from "./types";

/** 60. dalga: temizlik malzemeleri listesi, yeni ev abonelikleri, küçük balkon, düğün provası, haftalık yemek planı, yeni evde güvenlik. */
const D = "2026-12-17";

export const EK_ALTMIS: Guide[] = [
  {
    slug: "ev-temizlik-malzemeleri-listesi",
    title: "Yeni Ev Temizlik Malzemeleri Listesi: Eksiksiz Kontrol Listesi",
    metaTitle: "Yeni Ev Temizlik Malzemeleri Listesi: Kontrol Listesi",
    description: "Yeni eve taşınırken hangi temizlik malzemeleri alınmalı? Mutfak, banyo, zemin ve çamaşır için temel liste, güvenli kullanım ve saklama önerileriyle yeni evliler için rehber.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["temizlik malzemeleri listesi", "yeni ev temizlik listesi", "çeyiz temizlik malzemeleri", "ev temizliği için gerekenler", "yeni evliler temizlik"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Mutfak, banyo, zemin ve çamaşır için temel temizlik listesi ve güvenli kullanım.",
    body: `Çeyiz listelerinde çoğu zaman unutulan ama taşınma günü ilk ihtiyaç duyulan şey temizlik malzemeleridir. Eve eşyalar yerleşmeden önce yapılacak bir temizlik, sonradan yapılacak olandan çok daha kolaydır. Taşınma planı için [Yeni eve taşınma](/rehber/yeni-eve-tasinma).

## Temel araçlar

- Süpürge ve yedek torba ya da filtre: [Elektrik süpürgesi seçimi](/rehber/elektrik-supurgesi-secimi)
- Paspas ve kova (sıkmalı modeller işi kolaylaştırır)
- Farklı renklerde temizlik bezleri (mutfak, banyo ve toz için ayrı renk)
- Mikrofiber bezler, cam silme bezi
- Sünger, tel olmayan ovma süngeri
- Eldiven (en az iki çift)
- Faraş ve el süpürgesi
- Çöp kovaları ve çöp torbası

## Mutfak

- Bulaşık deterjanı ve makine kullanacaksanız tablet ya da toz deterjan, parlatıcı ve tuz: [Bulaşık makinesi seçimi](/rehber/bulasik-makinesi-secimi)
- Yağ çözücü
- Ocak ve fırın temizleyici
- Kireç çözücü (su ısıtıcısı ve musluklar için)
- Buzdolabı için koku giderici

## Banyo

- Banyo yüzey temizleyici
- Tuvalet temizleyici ve fırçası
- Kireç ve sabun lekesi için temizleyici
- Gider açıcı (yalnızca gerektiğinde ve talimatına uygun)
- Duşakabin için silecek

## Zemin ve yüzeyler

- Zemin türünüze uygun temizleyici (laminat, parke ve seramik farklı ürünler isteyebilir)
- Çok amaçlı yüzey temizleyici
- Cam temizleyici
- Mobilya için uygun bakım ürünü

## Çamaşır

- Çamaşır deterjanı (beyazlar ve renkliler için)
- Yumuşatıcı
- Leke çıkarıcı
- Çamaşır sepeti, kurutmalık ve mandal

Çamaşır makinesi için [Çamaşır makinesi seçimi](/rehber/camasir-makinesi-secimi).

## Güvenli kullanım ve saklama

> **Önemli:** Çamaşır suyu gibi klorlu ürünleri asit içeren ürünlerle (örneğin bazı kireç çözücüler) veya amonyaklı ürünlerle asla karıştırmayın. Karışım zararlı gazlar oluşturabilir. Her ürünün etiketindeki uyarılara uyun.

- Temizlik ürünlerini yiyeceklerden ayrı, çocukların ve evcil hayvanların ulaşamayacağı bir dolapta saklayın
- Ürünleri orijinal ambalajında tutun; başka şişelere aktarmayın
- Temizlik yaparken ortamı havalandırın

## Az ürünle sade temizlik

Her yüzey için ayrı ürün almak zorunda değilsiniz. Çok amaçlı bir temizleyici, bir yağ çözücü, bir kireç çözücü ve mikrofiber bezlerle evin büyük kısmını temizleyebilirsiniz. Depolama için [Küçük evde depolama fikirleri](/rehber/kucuk-evde-depolama-fikirleri).`,
    faq: [
      { q: "Yeni eve taşınırken ilk hangi temizlik malzemeleri alınmalı?", a: "Süpürge, paspas ve kova, bezler, eldiven, çok amaçlı temizleyici, banyo ve tuvalet temizleyici, bulaşık deterjanı ve çöp torbası ilk gün işinizi görür." },
      { q: "Temizlik ürünleri birbirine karıştırılır mı?", a: "Hayır. Özellikle çamaşır suyu, asitli veya amonyaklı ürünlerle karıştırılmamalıdır. Etiket uyarılarına mutlaka uyun." },
    ],
    services: [
      { label: "Çeyiz firmaları", href: "/kategori/ceyiz" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["yeni-eve-tasinma", "yeni-ev-ilk-alisveris-listesi", "evlilikte-ev-isleri-paylasimi", "banyo-ceyiz-listesi"],
  },
  {
    slug: "yeni-eve-abonelik-islemleri",
    title: "Yeni Eve Abonelik İşlemleri: Elektrik, Su, Doğalgaz, İnternet",
    metaTitle: "Yeni Eve Abonelik: Elektrik, Su, Doğalgaz ve İnternet",
    description: "Yeni eve taşınırken elektrik, su, doğalgaz ve internet aboneliği nasıl açılır? Gerekli belgeler, sıralama, e-Devlet seçenekleri ve eski abonelikleri kapatma için kontrol listesi.",
    audience: "cift",
    keywords: ["yeni eve abonelik", "elektrik aboneliği nasıl açılır", "su aboneliği", "doğalgaz aboneliği", "taşınırken abonelik işlemleri"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Elektrik, su, doğalgaz ve internet aboneliği için belgeler, sıralama ve ipuçları.",
    body: `Yeni eve taşınırken en çok zaman alan işlerden biri aboneliklerdir. Taşınma gününden önce plan yaparsanız eve girdiğiniz gün ışığınız, suyunuz ve ısınmanız hazır olur. Genel liste için [Yeni eve taşınma](/rehber/yeni-eve-tasinma).

> **Önemli:** Abonelik süreçleri, gerekli belgeler ve başvuru kanalları şehre, dağıtım şirketine ve belediyeye göre farklılık gösterir. Güncel bilgiyi ilgili kurumun resmî kanallarından ve e-Devlet'ten kontrol edin.

## Genellikle istenen belgeler

- Kimlik kartı
- Kiracıysanız kira sözleşmesi, ev sahibiyseniz tapu bilgisi
- Zorunlu deprem sigortası (DASK) poliçesi: birçok abonelik işleminde istenebilir. Bkz. [DASK ve konut sigortası](/rehber/dask-ve-konut-sigortasi)
- Bazı durumlarda güvence bedeli ödemesi

## Önerilen sıralama

1. **DASK poliçesi:** Diğer aboneliklerde istenebileceği için ilk sırada yaptırın.
2. **Elektrik:** Bölgenizdeki elektrik dağıtım ve tedarik şirketinin kanallarından başvurun.
3. **Su:** Belediyenizin su ve kanalizasyon idaresinden başvurun.
4. **Doğalgaz:** Bölgenizin doğalgaz dağıtım şirketine başvurun. Gaz açılışı için tesisatın uygunluğu kontrol edilebilir; bu yüzden erken başvurun.
5. **İnternet:** Altyapı kontrolü ve kurulum randevusu zaman alabileceği için taşınmadan önce başvurun.

## e-Devlet ve çevrim içi başvuru

Birçok kurum, abonelik başvurularını e-Devlet üzerinden ya da kendi internet siteleri ve uygulamaları aracılığıyla kabul eder. Böylece kurumlara tek tek gitmeden işlem yapabilirsiniz. Hangi kurumun hangi işlemi çevrim içi sunduğunu e-Devlet'te kurum adıyla aratarak öğrenebilirsiniz.

## Ev sahibi ile netleştirilecekler

Kiracıysanız aboneliklerin kimin adına açılacağını ve güvence bedelinin kimin tarafından ödeneceğini ev sahibiyle önceden konuşun. Önceki kiracıdan kalma bir borç varsa, bunun size yansımaması için sayaç değerlerini teslim tutanağına yazdırın. Aidat, ortak gider ve yakıt paylaşımı gibi konuları da yönetimden öğrenin.

## Eski evdeki abonelikler

- Eski evinizdeki elektrik, su ve doğalgaz aboneliklerini kapatmayı ya da devretmeyi unutmayın
- Kapatma gününde sayaç değerlerinin fotoğrafını çekin
- Güvence bedelinin iadesi için nasıl başvurulacağını sorun

## Taşınma günü kontrolü

- Tüm sayaçların fotoğrafını çekin ve okunan değerleri not edin
- Kiracıysanız önceki kiracının borcu olup olmadığını öğrenin
- Kombinin ve tesisatın çalıştığını kontrol edin: [Yeni evde ısınma ve kombi](/rehber/yeni-evde-isinma-ve-kombi)

## Adres değişikliği

Yeni adresinize taşındıktan sonra adres kaydınızı güncellemeyi unutmayın. Evlilikle birlikte yapılacak diğer işlemler için [Evlendikten sonra yapılacak resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler).`,
    faq: [
      { q: "Abonelik için DASK zorunlu mu?", a: "Birçok abonelik işleminde zorunlu deprem sigortası poliçesi istenebilir. Güncel uygulamayı ilgili kurumdan öğrenin ve poliçeyi önceden yaptırın." },
      { q: "Abonelikler e-Devlet'ten açılabilir mi?", a: "Birçok kurum e-Devlet veya kendi çevrim içi kanalları üzerinden başvuru kabul eder. Kurumunuzun hizmetlerini e-Devlet'te aratarak kontrol edin." },
      { q: "İnternet aboneliği ne zaman başvurulmalı?", a: "Altyapı kontrolü ve kurulum randevusu zaman alabileceğinden taşınmadan birkaç hafta önce başvurmak iyi olur." },
    ],
    services: [
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["yeni-eve-tasinma", "dask-ve-konut-sigortasi", "evlilik-sonrasi-resmi-islemler", "kiralik-ev-tutarken-dikkat"],
  },
  {
    slug: "kucuk-balkon-duzenleme",
    title: "Küçük Balkon Düzenleme Fikirleri: Yeni Evliler İçin Keyifli Köşe",
    metaTitle: "Küçük Balkon Düzenleme Fikirleri: Keyifli Köşe Önerileri",
    description: "Küçük balkon nasıl düzenlenir? Katlanır mobilya, dikey bitkilendirme, aydınlatma, zemin kaplama ve mahremiyet çözümleriyle yeni evliler için balkon düzenleme fikirleri.",
    audience: "cift",
    keywords: ["küçük balkon düzenleme", "balkon dekorasyonu", "balkon fikirleri", "dar balkon düzenleme", "balkon bitkileri"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Dar balkonu kahve köşesine dönüştürmek için mobilya, bitki ve aydınlatma fikirleri.",
    body: `Küçük bir balkon bile doğru düzenlendiğinde sabah kahvesinin ve akşam sohbetlerinin en sevilen yeri olabilir. Yeni evliler için balkon, evin içine sığmayan bir nefes alanıdır. Evin geneli için [Yeni ev dekorasyon fikirleri](/rehber/yeni-ev-dekorasyon-fikirleri).

## Önce ölçün ve planlayın

- Balkonun genişliğini, derinliğini ve kapı açılış alanını ölçün
- Güneşin hangi saatlerde geldiğini gözlemleyin
- Balkonu ne için kullanacağınıza karar verin: kahve köşesi, bitki alanı, çamaşır kurutma ya da hepsi

## Yer kazandıran mobilyalar

- **Katlanır masa ve sandalyeler:** Kullanmadığınızda kenara kalkar.
- **Duvara monte katlanır masa:** Dar balkonlarda tek kişilik kahve masası olur.
- **Sandık bank:** Oturma yeri ve içinde saklama alanı sunar.
- **Yer minderleri:** Sandalye sığmayan balkonlarda rahat bir oturma çözümüdür.

Dış mekâna dayanıklı malzemeleri seçin; yağmur ve güneş, iç mekân mobilyalarını çabuk yıpratır.

## Bitkilerle canlandırın

- Dikey bahçe panelleri ve korkuluk saksıları yerden tasarruf sağlar
- Güneş alan balkonda sardunya ve aromatik bitkiler, gölge balkonda yapraklı bitkiler tercih edilebilir
- Mutfakta kullanabileceğiniz fesleğen, nane ve maydanoz küçük saksılarda yetiştirilebilir

> **Önemli:** Korkuluğa asılan saksıları sağlam sabitleyin ve sulama sırasında alt kata su akmamasına dikkat edin. Ağır saksıları balkon taşıma kapasitesini düşünerek yerleştirin.

## Aydınlatma

Akşam saatlerinde balkonu kullanmak için sıcak tonlu ışıklar atmosfer yaratır. Güneş enerjili ya da pilli ışık zincirleri, elektrik bağlantısı gerektirmeden kolayca kullanılabilir.

## Zemin ve tekstil

- Takılıp sökülebilen ahşap görünümlü zemin karoları balkonu sıcaklaştırır
- Dış mekân halısı ve suya dayanıklı minderler konfor sağlar
- Kiracıysanız kalıcı değişiklik yapmadan önce ev sahibine danışın: [Kiralık ev tutarken dikkat](/rehber/kiralik-ev-tutarken-dikkat)

## Mahremiyet

Komşulara yakın balkonlarda bambu panel, bitki perdesi ya da dış mekân perdesi hem mahremiyet hem gölge sağlar. Apartman yönetiminin dış cephe kurallarını önceden öğrenin.

## Mevsime göre kullanım

Yazın gölgelik ya da tente, balkonu öğle saatlerinde de kullanılabilir kılar. Kışın ise minderleri ve tekstilleri içeri alarak yıpranmalarını önleyebilirsiniz. Kapalı ya da camla çevrili balkonlarda küçük bir okuma köşesi tüm yıl kullanılabilir.

## Çamaşır alanı ile uyum

Balkonu çamaşır kurutmak için de kullanacaksanız katlanır ya da duvara monte kurutmalık seçin. Böylece oturma alanı ile çamaşır alanı birbirine karışmaz.`,
    faq: [
      { q: "Çok dar balkona ne konur?", a: "Duvara monte katlanır masa, iki katlanır sandalye ya da yer minderi ve korkuluk saksıları dar balkonlarda bile keyifli bir köşe oluşturur." },
      { q: "Kiralık evde balkon düzenlemesi yapılabilir mi?", a: "Sökülebilen zemin karoları, katlanır mobilya ve askılı saksılar gibi kalıcı olmayan çözümler kiracılar için uygundur. Kalıcı değişiklikler için ev sahibine danışın." },
    ],
    services: [
      { label: "Çeyiz firmaları", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["yeni-ev-dekorasyon-fikirleri", "kucuk-evde-depolama-fikirleri", "yeni-ev-mobilya-secimi", "kiralik-ev-tutarken-dikkat"],
  },
  {
    slug: "dugun-provasi",
    title: "Düğün ve Nikâh Provası: Tören Öncesi Son Kontrol Nasıl Yapılır?",
    metaTitle: "Düğün ve Nikâh Provası: Tören Öncesi Son Kontrol",
    description: "Düğün provası nedir, nasıl yapılır? Giriş, ilk dans, nikâh masası, pasta kesimi ve konuşmaları mekânda denemek için katılımcılar ve kontrol listesiyle prova rehberi.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün provası", "nikâh provası", "düğün öncesi prova", "düğün akış provası", "tören provası"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Mekânda tören akışını denemek: katılımcılar, sıralama ve kontrol listesi.",
    body: `Düğün günü her şeyin akıcı ilerlemesini istiyorsanız, töreni önceden bir kez denemek büyük fark yaratır. Prova, gelin ve damadın heyecanını azaltır, görevlilerin ne zaman nerede olacağını netleştirir. Gün akışını planlamak için [Düğün günü akışı](/rehber/dugun-gunu-akisi).

## Prova ne zaman yapılır?

Prova genellikle düğünden birkaç gün önce, mümkünse düğünün yapılacağı mekânda yapılır. Mekânın müsait olduğu saatleri önceden sorun; bazı mekânlar yoğun sezonda kısa bir süre ayırabilir.

## Kimler katılmalı?

- Gelin ve damat
- Nikâh şahitleri: [Nikâh şahidi](/rehber/nikah-sahidi)
- Sağdıç ve nedimeler
- Anne ve babalar (özellikle girişte ve baba kız dansında görevi olanlar)
- Organizatör ya da mekân sorumlusu
- Mümkünse DJ veya müzik ekibi ve sunucu

## Neler denenmeli?

1. **Giriş:** Kapıdan pisteye yürüyüş, müziğin başlama anı ve efektler: [Düğün giriş fikirleri](/rehber/dugun-giris-fikirleri)
2. **Nikâh masası:** Kim nerede oturacak, şahitler hangi tarafta duracak: [Nikâh töreni nasıl olur](/rehber/nikah-toreni-nasil-olur)
3. **İlk dans:** Pistin ölçüsüne göre hareketlerin uyumu: [İlk dans hazırlığı](/rehber/ilk-dans-hazirligi)
4. **Pasta kesimi:** Pastanın nerede duracağı ve geçiş anı
5. **Konuşmalar:** Kimin ne zaman konuşacağı ve mikrofonun kimde olacağı
6. **Takı merasimi:** Sıranın nasıl oluşacağı ve kimin anons yapacağı

## Gelinlik ve ayakkabı

Gelinlikle provaya katılmak genellikle mümkün olmaz; ama aynı topuk yüksekliğinde ayakkabıyla yürüyüşü denemek ve kuyruk uzunluğuna benzer bir kumaşla hareketi denemek faydalı olabilir. Bkz. [Gelinlikle yürümek ve hareket etmek](/rehber/gelinlikle-pratik-ipuclari).

## Teknik kontroller

- Ses sisteminin ve mikrofonların çalışması
- Işık geçişleri ve sahne efektleri: [Düğün ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi)
- Slayt gösterisi varsa ekran ve projeksiyon testi

## Görev kartları hazırlayın

Provada herkesin görevini kısa kartlara yazıp dağıtmak işleri kolaylaştırır. Örneğin sağdıcın alyansları getireceği an, nedimenin buketi tutacağı zaman ya da takı merasiminde sırayı düzenleyecek kişi. Görev paylaşımı için [Kız tarafı ve erkek tarafı görevleri](/rehber/kiz-tarafi-erkek-tarafi-gorevleri) ve [Düğünde anne baba görevleri](/rehber/dugunde-anne-baba-gorevleri).

## Prova sonrası

Provada fark ettiğiniz değişiklikleri hemen akış planına işleyin ve ilgili kişilerle paylaşın. Düğün sabahı herkesin elinde aynı güncel akış olmalıdır.

> **Önemli:** Resmî nikâh işlemleri belediye ya da yetkili nikâh memuru tarafından yürütülür. Prova yalnızca tören düzenini denemek içindir; nikâhın resmî adımlarını değiştirmez.`,
    faq: [
      { q: "Düğün provası şart mı?", a: "Şart değildir ama özellikle girişi, ilk dansı ve takı merasimi kalabalık olan düğünlerde akışı kolaylaştırır ve heyecanı azaltır." },
      { q: "Prova ne kadar sürer?", a: "Akışın uzunluğuna göre değişir. Ana bölümleri bir kez denemek için genellikle kısa bir süre yeterlidir; mekânla önceden saat belirleyin." },
    ],
    services: [
      { label: "Organizasyon firmaları", href: "/kategori/organizasyon" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-gunu-akisi", "ilk-dans-hazirligi", "dugun-giris-fikirleri", "nikah-toreni-nasil-olur"],
  },
  {
    slug: "yeni-evliler-icin-haftalik-yemek-plani",
    title: "Yeni Evliler İçin Haftalık Yemek Planı: Pratik Menü Hazırlama",
    metaTitle: "Yeni Evliler İçin Haftalık Yemek Planı ve Pratik Menü",
    description: "Yeni evliler haftalık yemek planını nasıl yapar? Menü hazırlama adımları, alışveriş listesi, önceden hazırlık, iş bölümü ve israfı azaltma önerileriyle pratik mutfak rehberi.",
    audience: "cift",
    keywords: ["haftalık yemek planı", "yeni evliler yemek", "haftalık menü", "pratik akşam yemekleri", "yemek planı nasıl yapılır"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Haftalık menü, alışveriş listesi ve önceden hazırlıkla mutfağı kolaylaştırma.",
    body: `Evliliğin ilk aylarında en sık sorulan soru belki de "Bu akşam ne yiyoruz?" sorusudur. Haftalık yemek planı, hem zaman hem bütçe tasarrufu sağlar hem de bu soruyu her akşam tartışma konusu olmaktan çıkarır. İlk yılın genel ipuçları için [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili).

## Adım adım haftalık plan

1. **Haftayı gözden geçirin:** Hangi akşamlar evde, hangileri dışarıda ya da misafirde olacaksınız?
2. **Yemek sayısını belirleyin:** Evde yenecek akşam yemeklerini sayın.
3. **Dengeli bir dağılım yapın:** Baklagil, sebze, et ya da tavuk, balık ve hamur işi günlerini sırayla dağıtın.
4. **Artanları planlayın:** Bir akşam fazla pişirip ertesi günün öğle yemeğine ayırın.
5. **Listeyi yazın:** Menüden alışveriş listesini çıkarın.

## Örnek bir hafta iskeleti

| Gün | Tür |
|---|---|
| Pazartesi | Baklagil (mercimek, nohut, kuru fasulye) |
| Salı | Sebze yemeği ve pilav |
| Çarşamba | Tavuk |
| Perşembe | Artanlar ya da hızlı makarna |
| Cuma | Balık ya da dışarıda |
| Cumartesi | Birlikte yeni bir tarif |
| Pazar | Kahvaltı ağırlıklı gün ve hafif akşam |

Bu bir şablondur; damak zevkinize göre değiştirin.

## Alışveriş listesi ve stok

- Temel stok listesi oluşturun: bakliyat, makarna, pirinç, salça, baharat, yağ
- Haftalık listede yalnızca menü için gerekenleri ekleyin
- Taze ürünleri hafta başında, dayanıklıları ayda bir alın

Mutfak düzeni için [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi).

## Önceden hazırlık

Hafta sonu bir saat ayırarak:

- Sebzeleri yıkayıp doğrayabilir
- Bakliyatları haşlayıp porsiyonlayabilir
- Soğanı kavurup küçük kaplarda dondurabilirsiniz

Saklama kapları ve buzdolabı düzeni için [Buzdolabı seçimi](/rehber/buzdolabi-secimi).

## İş bölümü

Biri pişirirken diğerinin bulaşığı üstlenmesi ya da haftanın günlerini paylaşmak, mutfağı ortak bir alan haline getirir. Bkz. [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi).

## İsrafı azaltmak

- Buzdolabındaki ürünleri son kullanma tarihine göre öne dizin
- Haftada bir "buzdolabını boşaltma" yemeği yapın
- Fazla pişen yemeği porsiyonlayıp dondurun

Bütçe ipuçları için [Yeni evliler için tasarruf](/rehber/yeni-evliler-icin-tasarruf).`,
    faq: [
      { q: "Haftalık yemek planı nasıl yapılır?", a: "Haftanın programına bakın, evde yenecek akşamları sayın, yemek türlerini dengeli dağıtın, artanları planlayın ve menüden alışveriş listesini çıkarın." },
      { q: "Yemek planı bütçeye katkı sağlar mı?", a: "Plansız alışverişi ve israfı azalttığı için genellikle mutfak harcamalarını kontrol etmeyi kolaylaştırır." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["evliligin-ilk-yili", "evlilikte-ev-isleri-paylasimi", "yeni-evliler-icin-tasarruf", "mutfak-ceyiz-listesi"],
  },
  {
    slug: "yeni-evde-guvenlik",
    title: "Yeni Evde Güvenlik: Kilit, Alarm ve Taşınma Sonrası Kontroller",
    metaTitle: "Yeni Evde Güvenlik: Kilit, Alarm ve Güvenlik Kontrolleri",
    description: "Yeni eve taşınınca güvenlik için ne yapılmalı? Kilit değişimi, çelik kapı, alarm ve kamera, yangın ve gaz önlemleri, deprem hazırlığı ve tatile çıkarken alınacak tedbirler.",
    audience: "cift",
    keywords: ["yeni evde güvenlik", "kilit değişimi", "ev alarmı", "ev güvenliği önlemleri", "taşınınca kilit değiştirmek"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Kilit değişimi, alarm, yangın ve gaz önlemleri ve deprem hazırlığı.",
    body: `Yeni bir eve taşınmak heyecan vericidir; ama evin anahtarlarının daha önce kimlerde olduğunu bilmezsiniz. Birkaç temel güvenlik adımı, yeni yuvanızda içinizin rahat etmesini sağlar. Taşınma listesi için [Yeni eve taşınma](/rehber/yeni-eve-tasinma).

## Kilit değişimi

Taşındıktan hemen sonra kapı kilidinin barelini (silindirini) değiştirmek en basit ve etkili önlemdir. Önceki kiracıların, ustaların ya da emlakçıların elinde anahtar kalmış olabilir. Kiracıysanız bu değişikliği ev sahibine bildirin ve çıkarken eski bareli geri takmanın gerekip gerekmediğini konuşun: [Kiralık ev tutarken dikkat](/rehber/kiralik-ev-tutarken-dikkat).

## Kapı ve pencereler

- Çelik kapı yoksa kapının sağlamlığını ve menteşelerini kontrol ettirin
- Kapı dürbünü ya da görüntülü diyafonun çalıştığını kontrol edin
- Giriş ve alt katlarda pencere kilitleri ve gerekirse korumalar düşünün
- Balkon kapısının kilitlendiğinden emin olun

## Alarm ve kamera

Alarm sistemi ve kameralar ek güvenlik sağlar. Seçerken:

- Abonelik gerektirip gerektirmediğini
- Kayıtların nerede saklandığını
- Mobil bildirim özelliği olup olmadığını öğrenin.

> **Önemli:** Kameraları yalnızca kendi alanınızı görecek şekilde yerleştirin. Ortak alanları ve komşuların özel alanlarını kaydetmek hukuki sorunlara yol açabilir; apartmanda kamera kurmadan önce yönetimin kurallarını öğrenin.

## Yangın ve gaz önlemleri

- Mutfağa yakın bir yere duman dedektörü takın
- Doğalgaz kullanılan evlerde gaz alarm cihazı düşünün
- Küçük bir yangın söndürücü bulundurun ve kullanımını öğrenin
- Kombi bakımını düzenli yaptırın: [Yeni evde ısınma ve kombi](/rehber/yeni-evde-isinma-ve-kombi)

## Deprem hazırlığı

- Dolapları, kitaplıkları ve ağır eşyaları duvara sabitleyin
- Yatağın üstüne ağır tablo ya da raf asmayın
- Bir deprem çantası hazırlayın ve aile buluşma noktanızı belirleyin
- Zorunlu deprem sigortanızı yaptırın: [DASK ve konut sigortası](/rehber/dask-ve-konut-sigortasi)

## Tatile ve balayına çıkarken

- Kapı ve pencereleri kontrol edin, doğalgaz vanasını ihtiyaca göre kapatın
- Güvendiğiniz bir komşu ya da yakınınızdan eve göz atmasını isteyin
- Sosyal medyada evden uzakta olduğunuzu anlık paylaşmamaya dikkat edin

Balayı hazırlığı için [Balayı valizi listesi](/rehber/balayi-valizi-listesi).

## Düğün takıları için

Düğünde takılan altın ve takıları evde uzun süre saklamak yerine güvenli bir yer planlayın: [Takı saklama](/rehber/dugun-takilarini-saklama).`,
    faq: [
      { q: "Yeni eve taşınınca kilit değiştirilmeli mi?", a: "Evet, önceki anahtarların kimde olduğunu bilemeyeceğiniz için barel değişimi önerilir. Kiracıysanız ev sahibine bildirin." },
      { q: "Evde hangi güvenlik ekipmanları olmalı?", a: "Duman dedektörü, doğalgaz kullanılıyorsa gaz alarmı, küçük bir yangın söndürücü ve deprem çantası temel önlemlerdir." },
      { q: "Balayına çıkarken ev için ne yapılmalı?", a: "Kapı ve pencereleri kontrol edin, güvendiğiniz birinden eve göz atmasını isteyin ve uzakta olduğunuzu anlık paylaşmayın." },
    ],
    services: [
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["yeni-eve-tasinma", "dask-ve-konut-sigortasi", "yeni-evde-isinma-ve-kombi", "dugunde-taki-ve-para-guvenligi"],
  },
];
