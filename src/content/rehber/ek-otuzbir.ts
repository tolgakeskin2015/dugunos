import type { Guide } from "./types";

/** 31. dalga: yaşlı ve engelli misafirler, düğün öncesi saç bakımı, masa isimlikleri, kınaya ne götürülür, nikâh ve düğün aynı gün, düğünde ikinci elbise. */
const D = "2026-12-17";

export const EK_OTUZBIR: Guide[] = [
  {
    slug: "dugunde-yasli-ve-engelli-misafirler",
    title: "Düğünde Yaşlı ve Engelli Misafirler İçin Erişilebilirlik",
    metaTitle: "Düğünde Yaşlı ve Engelli Misafirler İçin Erişilebilirlik Rehberi",
    description: "Düğünde yaşlı ve engelli misafirlerin rahat etmesi için mekân erişimi, ulaşım, oturma düzeni, ses seviyesi, ikram ve programda dikkat edilecekler; pratik kontrol listesi.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğünde yaşlı misafirler", "engelli dostu düğün", "düğün mekanı erişilebilirlik", "tekerlekli sandalye düğün salonu", "aile büyükleri düğün"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Aile büyükleriniz ve engelli misafirleriniz için düğünü rahat ve erişilebilir kılacak pratik öneriler.",
    body: `Düğünün en değerli misafirleri arasında aile büyükleri vardır. Yaşlı ve engelli misafirlerin rahat edebileceği bir düğün planlamak, hem onlar hem de aileniz için günü çok daha güzel kılar.

## Mekân seçerken

- **Giriş:** Basamaksız giriş ya da rampa var mı?
- **Asansör:** Salon zemin katta değilse asansör tekerlekli sandalyeye uygun mu?
- **Tuvalet:** Engelli kullanımına uygun tuvalet bulunuyor mu?
- **Otopark:** Girişe yakın, engelli araç park yeri var mı?
- **Zemin:** Kır düğünlerinde çim ve çakıl zeminler yürüteç ve tekerlekli sandalye için zorlayıcı olabilir; sert zeminli yürüme yolları sorun.

Salon gezisinde sorulacaklar için [Düğün salonuna sorulacak sorular](/rehber/dugun-salonuna-sorulacak-sorular) yazımıza bakabilirsiniz.

## Ulaşım

- Aile büyüklerinin düğüne ulaşımını bir yakınınıza emanet edin.
- Şehir dışından gelen misafirler için konaklamanın mekâna yakın olmasına dikkat edin. Bkz. [Şehir dışı misafir konaklama](/rehber/sehir-disi-misafir-konaklama).
- Gece dönüşleri için araç planı yapın.

## Oturma düzeni

- Aile büyüklerini pistin ve gelin-damat masasının görüldüğü, ama hoparlörlerden uzak masalara yerleştirin.
- Tekerlekli sandalye kullanan misafirler için masada sandalye yerine boşluk bırakın.
- Tuvalete ve çıkışa yakın masalar tercih edin.
- Klimanın doğrudan estiği noktalardan kaçının.

Oturma planı için [Oturma planı nasıl yapılır](/rehber/oturma-plani-nasil-yapilir) yazımıza bakın.

## Ses, ışık ve program

- Yüksek müzik işitme cihazı kullananlar için rahatsız edici olabilir; DJ ile ses seviyesini konuşun.
- Konuşmaların ve anonsların net duyulması için mikrofon kullanımı önemlidir.
- Uzun süreli ayakta beklemeler (ör. toplu fotoğraf) için oturma imkânı sağlayın.
- Aile fotoğraflarını programın başında çekin; yaşlı misafirler erken ayrılabilir. Bkz. [Düğün aile fotoğrafı listesi](/rehber/dugun-aile-fotografi-listesi).
- Efekt (duman, kıvılcım) kullanımında hassas misafirleri önceden düşünün.

## İkram

- Diyabet, tansiyon ya da çiğneme güçlüğü gibi ihtiyaçlar için menüde uygun seçenekler isteyin.
- Garsonlardan aile büyüklerinin masasına servisi öncelikli yapmalarını rica edin.
- Masalarda su eksik olmasın.

## Bir "misafir sorumlusu" belirleyin

Aile büyükleri ve engelli misafirlerle ilgilenecek bir yakınınızı görevlendirin: geliş-gidiş, masaya yerleşme, ihtiyaçların takibi. Bu küçük görevlendirme günün akışını büyük ölçüde rahatlatır. Misafir karşılama için [Düğün misafir karşılama](/rehber/dugun-misafir-karsilama) yazımıza göz atın.`,
    faq: [
      { q: "Engelli misafirler için düğün salonunda nelere bakılmalı?", a: "Basamaksız giriş veya rampa, uygun asansör, engelli kullanımına uygun tuvalet ve girişe yakın otopark başlıca kontrol edilmesi gerekenlerdir." },
      { q: "Yaşlı misafirler nereye oturtulmalı?", a: "Pistin ve gelin-damat masasının görüldüğü, hoparlörlerden uzak, tuvalete ve çıkışa yakın masalar tercih edilmelidir." },
      { q: "Aile fotoğrafları ne zaman çekilmeli?", a: "Yaşlı misafirler erken ayrılabileceği için aile fotoğraflarını programın başında çekmek önerilir." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "VIP transfer", href: "/kategori/vip-transfer" }],
    related: ["dugun-misafir-karsilama", "oturma-plani-nasil-yapilir", "dugun-salonuna-sorulacak-sorular"],
  },
  {
    slug: "dugun-oncesi-sac-bakimi",
    title: "Düğün Öncesi Saç Bakımı: Gelin Saçı İçin Hazırlık Takvimi",
    metaTitle: "Düğün Öncesi Saç Bakımı: Gelin Saçı İçin Hazırlık Takvimi",
    description: "Gelin saçı için düğün öncesi bakım takvimi: kesim ve boya zamanlaması, bakım rutini, saç denemesi, kaynak ve postiş kararı, düğün sabahı saç yıkama ve uzun ömürlü model önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["düğün öncesi saç bakımı", "gelin saç bakımı", "düğünden önce saç boyası", "gelin saç denemesi", "düğün sabahı saç yıkanır mı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Düğün gününe sağlıklı ve şekil almaya hazır saçlarla girmek için aylar öncesinden başlayan bakım planı.",
    body: `Gelin saçı modeli kadar, saçın sağlığı ve şekil tutma kapasitesi de önemlidir. Düğünden aylar önce başlayan düzenli bir bakım, kuaförünüzün işini kolaylaştırır ve modelin gün boyu dayanmasını sağlar.

## Aylar öncesinden

- **Kuaförünüzü seçin:** Saç modeli ve deneme için kuaförünüzü erken belirleyin. Bkz. [Gelin saç ve makyaj rehberi](/rehber/gelin-sac-ve-makyaj-rehberi).
- **Model kararı:** Topuz, yarım toplama ya da açık saç; modele göre saçınızı uzatmanız gerekip gerekmediğini konuşun. Bkz. [Gelin saçı modelleri](/rehber/gelin-saci-modelleri).
- **Düzenli bakım:** Nem maskeleri, uç bakımı ve ısıl işlemleri azaltmak saçın sağlığını korur.
- **Büyük değişikliklerden kaçının:** Radikal kesim ve renk değişikliklerini düğüne yakın dönemde yapmayın.

## Kesim ve boya zamanlaması

- **Uç kesimi:** Düğünden birkaç hafta önce yapılan hafif bir uç kesimi, saçın sağlıklı görünmesini sağlar ve modelin oturması için zaman tanır.
- **Boya:** Dip boya ve renk tazeleme genellikle düğünden bir iki hafta önce yapılır; renk oturur ve fotoğraflarda doğal görünür.
- **Yeni bir renk denemek istiyorsanız:** Bunu düğünden çok önce yapın; sonuç beğenilmezse düzeltme için zaman kalsın.

## Saç denemesi

- Denemeye mümkünse gelinliğinizin yaka kesimini gösteren bir fotoğraf, duvak ve aksesuarlarla gidin.
- Denemeden sonra modeli gün boyu taşıyıp nasıl dayandığını gözlemleyin.
- Fotoğraf çekip farklı açılardan bakın.

## Kaynak ve postiş

Saçınız istediğiniz model için kısa ya da inceyse kaynak, postiş ya da topuz dolgusu kullanılabilir. Bu kararı deneme sırasında kuaförünüzle verin; renk uyumunu kontrol edin. Kısa saçlar için [Kısa saç gelin modelleri](/rehber/kisa-sac-gelin-modelleri) yazımıza bakabilirsiniz.

## Son hafta

- Yeni bir ürün denemeyin; alışık olduğunuz bakım rutinine devam edin.
- Saçınızı aşırı ısı ve güneşten koruyun.
- Bol su için ve uykunuza dikkat edin.

## Düğün sabahı

- Saçı ne zaman yıkamanız gerektiğini kuaförünüze sorun: Bazı modeller temiz saçla, bazıları ise bir gün önce yıkanmış saçla daha iyi şekil alır.
- Saçınız tamamen kuru olarak kuaföre gidin.
- Önü düğmeli bir gömlek giyin; saç yapıldıktan sonra kıyafetinizi başınızdan çıkarmak zorunda kalmayın.
- Rötuş için yanınıza toka, sprey ve küçük bir tarak alın. Bkz. [Gelin düğün günü çantası](/rehber/gelin-dugun-gunu-cantasi).`,
    faq: [
      { q: "Düğünden ne kadar önce saç boyatılmalı?", a: "Dip boya ve renk tazeleme genellikle düğünden bir iki hafta önce yapılır; yeni bir renk denenecekse düzeltme için zaman kalacak şekilde çok daha önce yapılmalıdır." },
      { q: "Düğün sabahı saç yıkanır mı?", a: "Modele göre değişir; bazı modeller temiz saçla, bazıları bir gün önce yıkanmış saçla daha iyi şekil alır. Kuaförünüze sorun ve saçınız tamamen kuru olarak gidin." },
      { q: "Gelin saç denemesine ne götürülür?", a: "Gelinliğin yaka kesimini gösteren bir fotoğraf, duvak ve kullanılacak saç aksesuarları götürülmelidir." },
    ],
    services: [{ label: "Kuaför", href: "/kategori/kuafor" }],
    related: ["gelin-saci-modelleri", "gelin-sac-ve-makyaj-rehberi", "dugun-oncesi-guzellik-islemleri"],
  },
  {
    slug: "masa-isimlikleri",
    title: "Düğün Masa İsimlikleri: Oturma Kartı ve Masa Numarası",
    metaTitle: "Düğün Masa İsimlikleri: Oturma Kartı, Masa Numarası ve Fikirler",
    description: "Düğün masa isimlikleri ve oturma kartları nasıl hazırlanır? Masa numarası ve masa ismi fikirleri, oturma planı panosu, isim yazımı, hediyelikle birleşen isimlik önerileri.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["düğün masa isimliği", "oturma kartı", "masa numarası düğün", "masa ismi fikirleri", "oturma planı panosu"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Misafirlerin yerini kolayca bulmasını sağlayan masa isimlikleri, oturma kartları ve oturma panosu fikirleri.",
    body: `Oturma planı yaptıysanız, misafirlerin masalarını kolayca bulması için isimlikler ve masa numaraları gerekir. Doğru hazırlanmış isimlikler hem karmaşayı önler hem de masalara şık bir dokunuş katar.

## Oturma planı panosu

Girişe yerleştirilen büyük bir pano, misafirlerin isimlerini ve masa numaralarını gösterir.

- İsimleri alfabetik sırayla ya da masa masa listeleyin.
- Panoyu girişte, kalabalık oluşmayacak geniş bir noktaya koyun.
- Yazı büyüklüğünün okunaklı olduğundan emin olun.

Oturma planının kendisi için [Oturma planı nasıl yapılır](/rehber/oturma-plani-nasil-yapilir) yazımıza bakın.

## Masa numarası ve masa ismi

- **Masa numarası:** En pratik yöntem; panoyla birlikte kullanılır.
- **Masa ismi:** Numara yerine şehir, çiçek, şarkı ya da birlikte gezdiğiniz yerlerin isimleri. Misafirler için sohbet konusu olur.
- **Fotoğraflı masa kartları:** Her masaya, çiftin o yıla ait bir fotoğrafı (ör. ilk tanıştığınız yıl, ilk tatiliniz).

## Kişisel oturma kartları

Her misafirin tabağının yanına konan isim kartları:

- Küçük katlanır kartlar,
- Akrilik ya da ahşap isimlikler,
- Kurdeleyle bağlanmış isim etiketleri,
- İsim yazılı küçük taşlar ya da yapraklar (kır düğünleri için).

## İsimlikle hediyeliği birleştirmek

İsim kartı aynı zamanda hediyelik olabilir:

- İsim etiketli nikâh şekeri kutusu,
- İsim yazılı küçük saksı bitkisi,
- İsimli kurabiye ya da çikolata,
- İsim kazınmış küçük ayna veya anahtarlık.

Nikâh şekeri fikirleri için [Nikâh şekeri fikirleri](/rehber/nikah-sekeri-fikirleri) ve [Nikâh şekeri yazıları](/rehber/nikah-sekeri-yazilari) yazılarımıza bakın.

## İsim yazımında dikkat

1. **İsimleri kontrol edin:** Yazım hatası, misafiri en çok kıran detaylardandır; listeyi iki kişi kontrol etsin.
2. **Hitap:** Aile büyükleri için "Ayşe Teyze", "Mehmet Amca" gibi aile içi hitaplar sıcak bir dokunuş olabilir; resmî misafirler için ad soyad tercih edin.
3. **Çiftler:** Aynı kartta iki isim mi, ayrı kartlar mı olacağına karar verin.
4. **Son değişiklikler:** Yedek boş kartlar ve uyumlu bir kalem bulundurun.

## Tasarım

- Davetiye ve renk paletiyle uyumlu tasarım seçin. Bkz. [Düğün renk paleti](/rehber/dugun-renk-paleti).
- Masa süslemesini kapatmayacak boyutta olsun. Bkz. [Düğün masa süsleme](/rehber/dugun-masa-susleme).`,
    faq: [
      { q: "Düğünde masa isimliği gerekli mi?", a: "Oturma planı yapıldıysa, misafirlerin yerlerini kolayca bulması için girişte bir oturma panosu ve masalarda numara veya isim kartları kullanmak önerilir." },
      { q: "Masa numarası yerine ne yazılabilir?", a: "Şehir, çiçek, şarkı isimleri ya da çiftin birlikte gezdiği yerler masa ismi olarak kullanılabilir; fotoğraflı masa kartları da tercih edilir." },
      { q: "İsim kartı hediyelikle birleştirilebilir mi?", a: "Evet; isim etiketli nikâh şekeri kutusu, isimli küçük saksı bitkisi ya da isimli kurabiye hem isimlik hem hediyelik olarak kullanılabilir." },
    ],
    services: [{ label: "Davetiye", href: "/kategori/davetiye" }, { label: "Nikah şekeri", href: "/kategori/nikah-sekeri" }],
    related: ["oturma-plani-nasil-yapilir", "nikah-sekeri-fikirleri", "dugun-masa-susleme"],
  },
  {
    slug: "kinaya-ne-goturulur",
    title: "Kınaya Ne Götürülür? Erkek Tarafı ve Misafirler İçin Rehber",
    metaTitle: "Kınaya Ne Götürülür? Erkek Tarafı ve Misafirler İçin Rehber",
    description: "Kına gecesine ne götürülür? Erkek tarafının kınaya götürdükleri (kına, tepsi, çikolata), geline takı, misafirlerin hediye seçenekleri ve yöresel farklar üzerine pratik rehber.",
    audience: "cift",
    topic: "kina",
    keywords: ["kınaya ne götürülür", "kınaya erkek tarafı ne götürür", "kına gecesine hediye", "kınada geline ne takılır", "kınaya giderken ne alınır"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Erkek tarafının kına gecesine götürdükleri ve misafirlerin geline hediye seçenekleri.",
    body: `Kına gecesi genellikle kız tarafının düzenlediği bir gecedir; ancak birçok yörede erkek tarafının kınaya götürmesi beklenen şeyler vardır. Misafirlerin de eli boş gitmemesi gelenektir. Aşağıdaki liste yaygın uygulamaları özetler; yöreden yöreye değişebilir.

## Erkek tarafının götürdükleri (yaygın)

- **Kına:** Birçok yörede kınayı erkek tarafı getirir; kına süslü bir tepside, mumlarla birlikte sunulur. Bkz. [Kına tepsisi ve kına keseleri](/rehber/kina-tepsisi-ve-kina-keseleri).
- **Geline takı:** Kına yakılırken gelinin avucuna konan altın ya da kayınvalidenin taktığı takı.
- **Çikolata ve şeker:** Misafirlere ikram için.
- **Kınalık veya bindallı:** Bazı yörelerde gelinin kınalığını erkek tarafı alır. Bkz. [Kınalık ve bindallı seçimi](/rehber/kinalik-ve-bindalli-secimi).
- **Kına bohçası:** Gelin için hazırlanan, kıyafet ve kişisel eşyalardan oluşan bohça.

Hangi kalemleri kimin üstleneceğini iki ailenin önceden konuşması tatsızlıkları önler. Kızın tarafının hazırlıkları için [Kına için neler alınır](/rehber/kina-icin-neler-alinir) yazımıza bakın.

## Kayınvalidenin rolü

Birçok yörede kayınvalide, kına yakma sırasında gelinin avucunu açması için ona altın ya da takı verir. Kayınvalidenin gelinle birlikte kına yaktırması da yaygın bir gelenektir.

## Misafirler ne götürür?

- **Geline takı:** Yakın akrabalar çoğunlukla takı takar.
- **Hediye:** Arkadaşlar için ev eşyası, kişisel bakım seti, şık bir kutu çikolata ya da çiçek.
- **Ortak hediye:** Arkadaş grubu olarak birleşip daha anlamlı bir hediye almak.
- **Kına gecesi için eğlenceli aksesuar:** Gelinin yakın arkadaşları kınaya tema uyumlu taç, kuşak ya da yazmalar götürebilir.

Kına gecesine ne giyileceği için [Kınaya ne giyilir](/rehber/kinaya-ne-giyilir) yazımıza göz atın.

## Düğün takısı ile kına takısı

Bazı misafirler hem kınada hem düğünde takı takar; bazıları yalnızca düğünde. Bu tamamen yakınlık derecesine ve yöre geleneğine bağlıdır. Düğünde ne takılacağı için [Düğünde ne takılır](/rehber/dugunde-ne-takilir) yazımıza bakın.

## Küçük nezaket önerileri

1. Kına gecesine elinizde bir şeyle gitmek güzel bir jesttir; büyük bir hediye şart değildir.
2. Hediyeye kısa bir not ekleyin. Bkz. [Kına gecesi mesajları](/rehber/kina-gecesi-mesajlari).
3. Kına yakma anında gelini ve ailesini rahat bırakın; bu, gecenin en duygusal anıdır.`,
    faq: [
      { q: "Kınaya erkek tarafı ne götürür?", a: "Yaygın olarak kına ve kına tepsisi, geline takı, misafirler için çikolata ve bazı yörelerde gelinin kınalığı ile kına bohçası erkek tarafınca götürülür." },
      { q: "Kına gecesine misafir olarak ne götürülür?", a: "Yakın akrabalar çoğunlukla takı takar; arkadaşlar için ev eşyası, kişisel bakım seti, çiçek ya da şık bir kutu çikolata uygun hediyelerdir." },
      { q: "Kınada da takı takılır mı?", a: "Bazı misafirler hem kınada hem düğünde takı takar, bazıları yalnızca düğünde; bu yakınlık derecesine ve yöre geleneğine göre değişir." },
    ],
    services: [{ label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["kina-icin-neler-alinir", "kina-tepsisi-ve-kina-keseleri", "kinaya-ne-giyilir"],
  },
  {
    slug: "nikah-ve-dugun-ayni-gun",
    title: "Nikâh ve Düğün Aynı Gün mü Olmalı? Artıları ve Planlama",
    metaTitle: "Nikâh ve Düğün Aynı Gün mü Olmalı? Artıları, Eksileri, Plan",
    description: "Nikâh ve düğünü aynı gün mü yapmalı, ayrı günlerde mi? İki seçeneğin artıları ve eksileri, aynı gün için zaman planı, mekânda nikâh ve ayrı günlerde yapanlar için öneriler.",
    audience: "cift",
    keywords: ["nikah ve düğün aynı gün", "nikah ayrı düğün ayrı", "düğünde nikah kıyılması", "nikah sonrası düğün", "aynı gün nikah düğün planı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâhı ve düğünü aynı gün ya da ayrı günlerde yapmanın artı ve eksileri ile iki seçenek için planlama önerileri.",
    body: `Bazı çiftler nikâhı ve düğünü aynı gün yapar, bazıları ise nikâhı önce kıyıp düğünü başka bir güne bırakır. İki seçeneğin de kendine göre artıları vardır; karar bütçe, misafir sayısı ve tercihlerinize bağlıdır.

## Aynı gün yapmanın artıları

- **Tek hazırlık:** Saç, makyaj, gelinlik ve fotoğrafçı için tek gün.
- **Misafir kolaylığı:** Özellikle şehir dışından gelen misafirler için tek yolculuk.
- **Bütünlük:** Nikâhtan düğüne kesintisiz bir duygu akışı.
- **Bütçe:** Bazı kalemler (kuaför, fotoğraf) tek sefer için ödenir.

## Aynı gün yapmanın zorlukları

- Uzun ve yorucu bir gün.
- Nikâh salonundan düğün mekânına geçiş için ulaşım ve zaman planı gerekir.
- Herhangi bir gecikme tüm programı etkiler.

## Mekânda nikâh

Birçok belediye, nikâhın düğün mekânında kıyılmasına imkân tanır. Bu durumda:

- Ulaşım sorunu ortadan kalkar.
- Nikâh töreni misafirlerin önünde, düğünün bir parçası olarak yapılır.
- Belediyenin mekânda nikâh için koşullarını ve ek ücretleri önceden öğrenin.

Nikâh başvurusu için [Evlilik başvurusu nasıl yapılır](/rehber/evlilik-basvurusu-nasil-yapilir), nikâh salonu için [Nikâh salonu rezervasyonu](/rehber/nikah-salonu-rezervasyonu) yazılarımıza bakın.

## Aynı gün için örnek akış

1. Sabah: Kuaför ve makyaj, hazırlık çekimi.
2. Öğleden sonra: Gelin alma ve dış çekim.
3. Akşamüstü: Nikâh töreni.
4. Akşam: Düğün ve kutlama.

Saatleri nikâh salonu ve düğün mekânı arasındaki mesafeye göre bolca pay bırakarak planlayın. Detaylı akış için [Düğün günü akışı](/rehber/dugun-gunu-akisi) yazımıza bakın.

## Ayrı günlerde yapmanın artıları

- Daha az yorucu iki gün.
- Nikâhı sade bir törenle yakın aileyle kıyıp düğünü daha kalabalık yapmak mümkün.
- Özel bir tarihte nikâh kıyıp düğünü uygun bir hafta sonuna almak. Bkz. [2027 özel nikâh tarihleri](/rehber/ozel-nikah-tarihleri-2027).
- Resmî işlemler (soyadı, belgeler) düğünden önce tamamlanabilir.

## Ayrı günlerde yapanlar için

- Nikâh için daha sade bir kıyafet tercih edilebilir. Bkz. [Nikâh elbisesi seçimi](/rehber/nikah-elbisesi-secimi).
- Nikâh sonrası küçük bir yemek düzenlenebilir. Bkz. [Küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi).
- Düğünde nikâh olmadığı için ilk dans ve takı töreni gecenin ana anları olur.`,
    faq: [
      { q: "Nikâh ve düğün aynı gün yapılabilir mi?", a: "Evet, birçok çift nikâhı ve düğünü aynı gün yapar; tek hazırlık ve misafir kolaylığı sağlar ama uzun ve yorucu bir gün olur." },
      { q: "Nikâh düğün mekânında kıyılabilir mi?", a: "Birçok belediye nikâhın düğün mekânında kıyılmasına imkân tanır; koşulları ve ek ücretleri belediyeden önceden öğrenmek gerekir." },
      { q: "Nikâhı önce kıyıp düğünü sonra yapmanın avantajı nedir?", a: "İki gün daha az yorucu olur, nikâh özel bir tarihte sade bir törenle kıyılabilir ve resmî işlemler düğünden önce tamamlanabilir." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["nikah-toreni-nasil-olur", "dugun-gunu-akisi", "kucuk-dugun-ve-nikah-yemegi"],
  },
  {
    slug: "dugunde-ikinci-elbise",
    title: "Düğünde İkinci Elbise: Gelin Gece Kıyafet Değiştirmeli mi?",
    metaTitle: "Düğünde İkinci Elbise: Gelin Gece Kıyafet Değiştirmeli mi?",
    description: "Gelinin düğünde ikinci bir elbise giymesi: ne zaman değiştirilir, kısa ve rahat elbise seçenekleri, kına ve nikâh için ayrı kıyafet, saç ve aksesuar uyumu ve pratik öneriler.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["düğünde ikinci elbise", "gelin gece elbisesi", "after party elbisesi", "gelin kıyafet değiştirme", "kısa gelinlik"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gecenin ikinci yarısında daha rahat bir elbiseye geçmek isteyen gelinler için zamanlama ve seçim önerileri.",
    body: `Son yıllarda birçok gelin, gecenin ilerleyen saatlerinde daha rahat bir ikinci elbiseye geçmeyi tercih ediyor. Ağır ve kabarık bir gelinlikle saatlerce dans etmek zor olabilir; ikinci elbise hem rahatlık hem de farklı bir görünüm sunar.

## Ne zaman değiştirilir?

- **Pasta kesiminden sonra:** Resmî anlar bittiğinde, eğlenceye geçmeden önce.
- **Takı töreninden sonra:** Takı töreni gelinlikle yapılır, ardından kıyafet değiştirilir.
- **Gecenin son saatlerinde:** Dans ve eğlence için.

Değişim için gelin odasında yeterli zaman ve yardım planlayın; düğmeli ya da bağcıklı gelinlikleri çıkarmak zaman alabilir.

## İkinci elbise seçenekleri

- **Kısa beyaz elbise:** Dantel, saten ya da tüyden; eğlenceli ve rahat.
- **Midi boy elbise:** Şık ve hareketli.
- **Tulum:** Modern ve dans için çok rahat.
- **Renkli elbise:** Düğün renk paletinden bir ton. Bkz. [Düğün renk paleti](/rehber/dugun-renk-paleti).
- **Pelerinin çıkarılması:** Bazı gelinlikler pelerin ya da uzun etek parçası çıkarılarak ikinci bir görünüme dönüşebilir.

## Saç, makyaj ve aksesuar

- Saç modeli ikinci elbiseye de uyum sağlamalı; duvağı çıkarmak yeterli olabilir.
- Ağır taç yerine daha hafif bir saç aksesuarı tercih edilebilir.
- Rahat bir ayakkabıya geçmek için de iyi bir an. Bkz. [Gelin ayakkabısı seçimi](/rehber/gelin-ayakkabisi-secimi).
- Rötuş makyajı için yanınızda bir set bulunsun.

## Diğer etkinlikler için kıyafetler

- **Kına:** Kınalık ya da bindallı. Bkz. [Kınalık ve bindallı seçimi](/rehber/kinalik-ve-bindalli-secimi).
- **Nikâh (ayrı günse):** Sade bir nikâh elbisesi. Bkz. [Nikâh elbisesi seçimi](/rehber/nikah-elbisesi-secimi).
- **Nişan:** Nişan elbisesi. Bkz. [Nişan elbisesi seçimi](/rehber/nisan-elbisesi-secimi).

## Bütçe ve pratiklik

- İkinci elbise zorunlu değildir; bütçenizi zorlamamalıdır.
- Daha sonra başka davetlerde de giyebileceğiniz bir model seçmek değerlendirme açısından mantıklıdır.
- Gelinliğinizin rahat olduğuna eminseniz ikinci elbiseye hiç ihtiyaç duymayabilirsiniz; gelinlikle rahat hareket etmek için [Gelinlikle pratik ipuçları](/rehber/gelinlikle-pratik-ipuclari) yazımıza bakın.`,
    faq: [
      { q: "Gelin düğünde ne zaman kıyafet değiştirir?", a: "Genellikle takı töreni ve pasta kesimi gibi resmî anlar bittikten sonra, eğlenceye geçmeden önce kıyafet değiştirilir." },
      { q: "Gelin ikinci elbise olarak ne giyebilir?", a: "Kısa beyaz bir elbise, midi boy elbise, tulum ya da düğün paletinden renkli bir elbise tercih edilebilir; bazı gelinlikler parça çıkarılarak ikinci görünüme dönüşür." },
      { q: "İkinci elbise zorunlu mu?", a: "Hayır, tamamen tercihe bağlıdır. Gelinliğinizde rahat ediyorsanız ikinci elbiseye ihtiyaç duymayabilirsiniz." },
    ],
    services: [{ label: "Gelinlik", href: "/kategori/gelinlik" }, { label: "Abiye", href: "/kategori/abiye" }],
    related: ["gelinlikle-pratik-ipuclari", "nikah-elbisesi-secimi", "gelinlik-aksesuarlari"],
  },
];
