import type { Guide } from "./types";

/** 119. dalga: evde ilk yardım çantası, deprem çantası, balkonda sebze yetiştirme, evlilikte ilk tatil, evlilikte sosyal medya ve mahremiyet, evlilikte ortak takvim. */
const D = "2026-12-18";

export const EK_YUZONDOKUZ: Guide[] = [
  {
    slug: "evde-ilk-yardim-cantasi",
    title: "Yeni Evde İlk Yardım Çantası: Neler Bulunmalı?",
    metaTitle: "Evde İlk Yardım Çantasında Neler Olmalı? Liste",
    description: "Yeni evliler için evde ilk yardım çantası nasıl hazırlanır? Temel malzemeler, ilaç saklama, son kullanma tarihi kontrolü, çantanın yeri ve acil durumda bilinmesi gerekenler.",
    audience: "cift",
    keywords: ["evde ilk yardım çantası", "ilk yardım çantasında neler olmalı", "ev ecza dolabı", "yeni ev ilk yardım", "ilk yardım malzemeleri listesi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Küçük kazalara hazırlıklı olmak için her evde bulunması gereken ilk yardım çantasının listesi.",
    body: `Yeni eve yerleşirken mutfak ve banyo için uzun listeler yapılır, ama ilk yardım çantası çoğu zaman unutulur. Oysa küçük bir kesik, yanık ya da baş ağrısında aradığınızı hemen bulmak büyük rahatlık sağlar. Bir kez hazırlayıp düzenli kontrol etmek yeterlidir.

## Temel malzemeler

- Farklı boylarda yara bandı
- Steril gazlı bez ve sargı bezi
- Flaster
- Yara temizliği için uygun antiseptik solüsyon
- Makas ve cımbız
- Tek kullanımlık eldiven
- Dijital ateş ölçer
- Soğuk ve sıcak kompres
- Üçgen sargı
- Küçük bir el feneri

## İlaçlar

Ağrı kesici, ateş düşürücü ya da alerji ilacı gibi ürünleri doktorunuzun ya da eczacınızın önerisine göre bulundurun. Düzenli kullandığınız ilaçlarınızı ayrı ve etiketli bir kutuda saklayın.

> **Önemli:** Bu liste genel bilgilendirme amaçlıdır. Hangi ilacı bulunduracağınıza ve nasıl kullanacağınıza doktorunuz veya eczacınızla birlikte karar verin. Acil bir durumda vakit kaybetmeden acil yardım hattını arayın.

## Çantanın yeri

İlk yardım çantasını herkesin bildiği, kolay ulaşılan ama çocukların erişemeyeceği bir yerde tutun. Banyo nemli olduğu için ilaç saklamaya uygun değildir; serin ve kuru bir dolap daha iyidir. Arabanızda da küçük bir çanta bulundurmak faydalıdır.

## Son kullanma tarihi kontrolü

Yılda en az iki kez çantayı açıp son kullanma tarihlerini kontrol edin. Kullanılan malzemeleri yenileyin. Bu kontrolü ev bakım takviminize ekleyebilirsiniz: [Yeni ev bakım takvimi](/rehber/yeni-ev-bakim-takvimi)

## Bilinmesi gerekenler

- Acil durum numaralarını buzdolabına ya da çantanın kapağına yazın.
- Eşlerin birbirinin alerjilerini ve kullandığı ilaçları bilmesi önemlidir.
- Temel ilk yardım eğitimi almak, ikiniz için de değerli bir yatırımdır.

## Deprem ve acil durum çantası

İlk yardım çantası, deprem ve acil durum çantasının da bir parçasıdır. Ayrıntılar için: [Deprem çantası hazırlama](/rehber/deprem-cantasi-hazirlama) Evin genel güvenliği için: [Yeni evde güvenlik](/rehber/yeni-evde-guvenlik)

## Balayı ve seyahat

Balayına ve seyahatlere küçük bir seyahat ilk yardım seti götürmek de iyi bir fikirdir: [Balayında sağlık ve sigorta](/rehber/balayinda-saglik-ve-sigorta)`,
    faq: [
      { q: "Evde ilk yardım çantasında neler olmalı?", a: "Yara bandı, steril gazlı bez, sargı bezi, flaster, antiseptik solüsyon, makas, cımbız, eldiven, ateş ölçer ve kompres temel malzemelerdir." },
      { q: "İlk yardım çantası nerede saklanmalı?", a: "Herkesin bildiği, kolay ulaşılan ama çocukların erişemeyeceği serin ve kuru bir yerde. Nemli olduğu için banyo ilaç saklamaya uygun değildir." },
      { q: "İlk yardım çantası ne sıklıkla kontrol edilmeli?", a: "Yılda en az iki kez son kullanma tarihlerini kontrol edip kullanılan malzemeleri yenilemek önerilir." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["yeni-evde-guvenlik", "yeni-ev-bakim-takvimi", "balayinda-saglik-ve-sigorta"],
  },
  {
    slug: "deprem-cantasi-hazirlama",
    title: "Deprem Çantası Hazırlama: Yeni Evliler İçin Kontrol Listesi",
    metaTitle: "Deprem Çantasında Neler Olmalı? Yeni Ev İçin Liste",
    description: "Yeni evde deprem çantası nasıl hazırlanır? Su, yiyecek, ilk yardım, belgeler, kıyafet, el feneri ve düdük; çantanın yeri, aile buluşma planı ve düzenli kontrol önerileri.",
    audience: "cift",
    keywords: ["deprem çantası", "deprem çantasında neler olmalı", "acil durum çantası", "yeni ev deprem hazırlığı", "deprem çantası listesi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizde acil bir duruma hazırlıklı olmak için deprem çantası ve aile planı.",
    body: `Türkiye bir deprem ülkesidir ve her evde bir acil durum çantası bulunması önerilir. Yeni bir eve taşınmak, bu hazırlığı yapmak için en doğru zamandır. Çantayı birlikte hazırlamak, aynı zamanda acil bir durumda ne yapacağınızı konuşmak için de iyi bir fırsattır.

## Çantada neler olmalı?

- **Su:** Kişi başına birkaç günlük içme suyu
- **Yiyecek:** Konserve, kuru meyve, bisküvi gibi bozulmayan ve pişirme gerektirmeyen yiyecekler
- **İlk yardım:** Temel ilk yardım malzemeleri ve düzenli kullanılan ilaçlar: [Evde ilk yardım çantası](/rehber/evde-ilk-yardim-cantasi)
- **Işık ve iletişim:** El feneri, yedek pil, düdük ve taşınabilir şarj cihazı
- **Kıyafet:** Mevsime uygun yedek kıyafet, battaniye ya da termal örtü, sağlam ayakkabı
- **Hijyen:** Islak mendil, el dezenfektanı, tuvalet kâğıdı, çöp poşeti
- **Belgeler:** Kimlik, tapu ya da kira sözleşmesi, sigorta poliçesi gibi önemli belgelerin fotokopileri, su geçirmez bir poşette
- **Diğer:** Bir miktar nakit, yedek anahtar, kalem ve not defteri, önemli telefon numaralarının yazılı listesi

## Çantanın yeri

Çantayı çıkış kapısına yakın, kolayca alınabilecek bir yerde tutun. Ağır olmamasına dikkat edin; gerekirse iki kişilik iki ayrı çanta hazırlayın. Arabanızda da küçük bir acil durum seti bulundurabilirsiniz.

## Aile buluşma planı

- Deprem anında evde güvenli noktaları birlikte belirleyin.
- Evden ayrı düşmeniz durumunda buluşacağınız bir yer seçin.
- Şehir dışındaki bir yakını ortak iletişim kişisi olarak belirleyin.
- Bulunduğunuz bölgedeki toplanma alanını öğrenin.

## Evde önlemler

Dolapları ve ağır mobilyaları duvara sabitleyin, yatağın üzerine ağır eşya asmayın ve gaz vanasının yerini öğrenin. Genel güvenlik için: [Yeni evde güvenlik](/rehber/yeni-evde-guvenlik) Zorunlu deprem sigortası hakkında: [DASK ve konut sigortası](/rehber/dask-ve-konut-sigortasi)

## Özel ihtiyaçlar

Gözlük, işitme cihazı, bebek maması ya da evcil hayvan maması gibi evinize özel ihtiyaçları da çantaya ekleyin. Düzenli ilaç kullanan biri varsa, birkaç günlük ilacı ayrıca ayırın.

## Düzenli kontrol

Su ve yiyeceklerin son kullanma tarihlerini, pilleri ve ilaçları yılda en az iki kez kontrol edip yenileyin. Bu kontrolü ev bakım takviminize ekleyin: [Yeni ev bakım takvimi](/rehber/yeni-ev-bakim-takvimi)

> **Önemli:** Bu liste genel bir başlangıç önerisidir. Güncel ve ayrıntılı afet hazırlık rehberleri için resmî afet yönetimi kurumlarının açıkladığı bilgileri takip edin.`,
    faq: [
      { q: "Deprem çantasında neler bulunmalı?", a: "Su, bozulmayan yiyecekler, ilk yardım malzemeleri, el feneri, yedek pil, düdük, yedek kıyafet, battaniye, hijyen ürünleri, önemli belgelerin kopyaları ve bir miktar nakit bulunmalıdır." },
      { q: "Deprem çantası nerede durmalı?", a: "Çıkış kapısına yakın, kolayca alınabilecek bir yerde ve taşınabilecek ağırlıkta olmalıdır." },
      { q: "Deprem çantası ne sıklıkla kontrol edilmeli?", a: "Su, yiyecek, pil ve ilaçların son kullanma tarihleri yılda en az iki kez kontrol edilip yenilenmelidir." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["yeni-evde-guvenlik", "dask-ve-konut-sigortasi", "evde-ilk-yardim-cantasi"],
  },
  {
    slug: "balkonda-sebze-yetistirme",
    title: "Balkonda Sebze ve Yeşillik Yetiştirme: Yeni Evliler İçin Başlangıç",
    metaTitle: "Balkonda Sebze Nasıl Yetiştirilir? Başlangıç Rehberi",
    description: "Balkonda sebze ve yeşillik nasıl yetiştirilir? Güneş ve yön, saksı ve toprak seçimi, kolay başlangıç bitkileri, sulama, mevsim takvimi ve küçük balkonda yer kazanma fikirleri.",
    audience: "cift",
    keywords: ["balkonda sebze yetiştirme", "balkonda domates", "saksıda maydanoz", "balkon bahçesi", "evde yeşillik yetiştirme"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Küçük bir balkonda bile taze yeşillik ve sebze yetiştirmeye birlikte başlamak için öneriler.",
    body: `Kendi yetiştirdiğiniz maydanozu salataya koymak ya da balkondaki domatesin ilk meyvesini görmek, yeni evinize ayrı bir keyif katar. Balkonda sebze ve yeşillik yetiştirmek düşündüğünüzden kolaydır ve çiftler için güzel bir ortak hobidir.

## Neden balkon bahçesi?

Balkon bahçesi hem taze ve doğal ürün sağlar hem de günün yorgunluğunu atmak için sakin bir uğraş sunar. Bitkilerle ilgilenmek, ev içinde ortak bir sorumluluk ve küçük başarı anları yaratır.

## Güneş ve yön

Sebzelerin çoğu günde birkaç saat doğrudan güneş ister. Balkonunuzun hangi yöne baktığını ve gün içinde ne kadar güneş aldığını gözlemleyin. Az güneş alan balkonlarda yeşillikler, bol güneş alanlarda ise domates ve biber gibi sebzeler daha iyi sonuç verir.

## Saksı ve toprak

- Saksıların altında mutlaka drenaj deliği olmalıdır.
- Domates gibi büyük bitkiler için derin ve geniş saksılar seçin.
- Bahçe toprağı yerine saksı bitkileri için hazırlanmış besinli toprak kullanın.
- Saksı altlığı, balkon zeminini ve alt komşuyu sudan korur.

## Kolay başlangıç bitkileri

- **Yeşillikler:** Maydanoz, dereotu, roka, nane, fesleğen
- **Sebzeler:** Cherry domates, biber, marul
- **Diğer:** Taze soğan, çilek

İlk yıl birkaç çeşitle başlamak, bitkilerin ihtiyaçlarını öğrenmenizi kolaylaştırır.

## Sulama

Saksı toprağı bahçe toprağından daha çabuk kurur. Toprağın üst kısmı kuruduğunda sulayın; sıcak yaz günlerinde sabah ya da akşam sulamak en iyisidir. Fazla su da kökleri çürütebilir. Tatile çıkarken bir komşudan yardım isteyin ya da basit bir damla sulama sistemi kullanın.

## Mevsim takvimi

Yeşilliklerin çoğu ilkbahar ve sonbaharda, domates ve biber gibi sıcak seven sebzeler ise ilkbaharın sonunda ekilir. Bulunduğunuz şehrin iklimi takvimi değiştirebilir; yerel fidecilerden bilgi almak en doğrusudur.

## Küçük balkonda yer kazanmak

Dikey raflar, korkuluğa asılan saksılar ve askılı sepetler küçük balkonlarda çok işe yarar: [Küçük balkon düzenleme](/rehber/kucuk-balkon-duzenleme)

## Güvenlik

Korkuluğa asılan saksıların sağlam bağlandığından emin olun; rüzgârda düşebilecek saksılar ciddi tehlike yaratabilir. Kiralık evdeyseniz balkona ağır yük koymadan önce bina yönetimine danışın.

## Birlikte keyif

Ekim, sulama ve hasat işlerini paylaşmak, haftalık küçük bir ortak rutin oluşturur. Ev bitkileri için: [Yeni eve bitki](/rehber/yeni-eve-bitki)`,
    faq: [
      { q: "Balkonda hangi sebzeler yetiştirilir?", a: "Cherry domates, biber, marul ve taze soğan ile maydanoz, dereotu, roka, nane ve fesleğen gibi yeşillikler balkonda kolayca yetiştirilebilir." },
      { q: "Az güneş alan balkonda sebze yetişir mi?", a: "Az güneş alan balkonlarda maydanoz, nane ve roka gibi yeşillikler daha iyi sonuç verir; domates ve biber ise bol güneş ister." },
      { q: "Balkondaki saksılar ne sıklıkla sulanmalı?", a: "Toprağın üst kısmı kuruduğunda sulanmalıdır. Sıcak günlerde sabah ya da akşam sulamak en iyisidir; fazla su kökleri çürütebilir." },
    ],
    services: [
      { label: "Çiçekçi", href: "/kategori/cicekci" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["kucuk-balkon-duzenleme", "yeni-eve-bitki", "ciftler-icin-hafta-sonu-aktiviteleri"],
  },
  {
    slug: "evlilikte-ilk-tatil",
    title: "Evlilikte İlk Tatil: Balayından Sonraki Tatili Planlamak",
    metaTitle: "Evlendikten Sonra İlk Tatil Nasıl Planlanır?",
    description: "Balayından sonraki ilk tatil nasıl planlanır? Ortak tatil bütçesi, izin takvimi, aile ziyaretleriyle denge, farklı tatil zevklerini uzlaştırmak ve kısa kaçamak fikirleri.",
    audience: "cift",
    keywords: ["evlilikte ilk tatil", "evlendikten sonra tatil", "çift tatili planlama", "tatil bütçesi", "kısa tatil fikirleri çiftler"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Balayının ardından ilk ortak tatili bütçe, izin ve aile dengesini gözeterek planlamak.",
    body: `Balayı çoğu zaman düğün telaşının hemen ardından yapılır. Evliliğin ilk yılında birlikte çıkılan ilk "normal" tatil ise ortak bütçe, izin ve aile beklentilerini birlikte planladığınız ilk tecrübelerden biridir. Biraz planlama, bu tatili gerçekten dinlendirici kılar.

## Ortak tatil bütçesi

Tatili düğün borçları ya da ev giderleriyle çakışmayacak şekilde planlayın. Her ay küçük bir tutarı tatil için ayırmak, tatili bir yük olmaktan çıkarır. Ortak bütçe için: [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce)

## İzin takvimi

İkinizin de izin günlerini yılın başında konuşun. Bayramlar, uzun hafta sonları ve iş yoğunluğu, tatil tarihini belirlemenizde yol gösterir. Erken planlama, hem uygun fiyatlar hem de istediğiniz yerleri bulmanız için avantaj sağlar.

## Aile ziyaretleriyle denge

Evliliğin ilk yılında bayram ve tatillerin bir kısmı aile ziyaretlerine ayrılır. İki aileyi de memnun ederken kendinize de zaman ayırmak önemlidir. Örneğin bayramın ilk günlerini ailelere, son günlerini kendinize ayırabilirsiniz: [Evlilikte aile ziyaretleri dengesi](/rehber/evlilikte-aile-ziyaretleri-dengesi)

## Farklı zevkleri uzlaştırmak

Biriniz deniz ve dinlenme, diğeriniz şehir gezisi ve hareket isteyebilir. Bu durumda:

- Tatili ikiye bölün: birkaç gün deniz, birkaç gün şehir
- Her yıl sırayla birinizin tercihini öne alın
- Her ikinizin de keyif alacağı ortak bir aktivite seçin

## Kısa kaçamaklar

Uzun bir tatil mümkün değilse, hafta sonu kaçamakları da çok iyi gelir. Yakın bir şehir, bir dağ evi ya da bir termal otel, birkaç günlük dinlenme için yeterlidir. Hafta sonu fikirleri için: [Çiftler için hafta sonu aktiviteleri](/rehber/ciftler-icin-hafta-sonu-aktiviteleri)

## Balayından dersler

Balayında neleri sevdiğinizi, neleri yorucu bulduğunuzu konuşun. Bu tecrübe, sonraki tatillerinizi daha iyi planlamanıza yardımcı olur: [Balayı planlama rehberi](/rehber/balayi-planlama-rehberi)

## Evi güvenle bırakmak

Tatile çıkmadan önce kapı ve pencereleri kontrol edin, bitkiler ve varsa evcil hayvanınız için birinden yardım isteyin. Uzun süreli tatillerde postaların birikmemesi için bir komşuya haber vermek de iyi bir fikirdir.

## Anıları biriktirin

Her tatilden küçük bir hatıra ya da fotoğraf baskısı biriktirmek, yıllar içinde ortak bir anı arşivine dönüşür.`,
    faq: [
      { q: "Evlendikten sonra ilk tatil ne zaman yapılmalı?", a: "İkinizin izin takvimine, bütçeye ve aile ziyaretlerine göre belirlenir. Yılın başında planlamak hem tarih hem bütçe açısından avantaj sağlar." },
      { q: "Eşlerin tatil zevkleri farklıysa ne yapılmalı?", a: "Tatili ikiye bölmek, her yıl sırayla birinin tercihini öne almak ya da ikinizin de keyif alacağı ortak bir aktivite seçmek işe yarar." },
      { q: "Bayram tatilleri aile ziyaretleriyle nasıl dengelenir?", a: "Bayramın bir bölümünü ailelere, bir bölümünü kendinize ayırmak ve iki aileye adil davranmak dengeyi korur." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
    ],
    related: ["balayi-planlama-rehberi", "evlilikte-ortak-butce", "evlilikte-aile-ziyaretleri-dengesi"],
  },
  {
    slug: "evlilikte-sosyal-medya-ve-mahremiyet",
    title: "Evlilikte Sosyal Medya ve Mahremiyet: Çiftler İçin Sınırlar",
    metaTitle: "Evlilikte Sosyal Medya Kullanımı ve Mahremiyet",
    description: "Evlilikte sosyal medya nasıl kullanılmalı? Ortak paylaşım kuralları, mahremiyet, tartışmaları paylaşmamak, telefon kullanımı ve ekran dışı zaman için öneriler.",
    audience: "cift",
    keywords: ["evlilikte sosyal medya", "eşimin telefonu", "sosyal medya ve evlilik", "çift paylaşımları", "evlilikte mahremiyet"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Sosyal medyanın evliliği yormaması için birlikte belirleyebileceğiniz basit kurallar.",
    body: `Sosyal medya, evliliğin hem güzel anlarının paylaşıldığı hem de bazen kıskançlık ve tartışmaların başladığı bir alandır. Birlikte konuşup ortak sınırlar belirlemek, olası sorunların çoğunu daha başlamadan önler.

## Ortak paylaşım kuralları

Her çiftin rahat olduğu paylaşım seviyesi farklıdır. Şunları konuşun:

- Birlikte çekilen fotoğrafları paylaşmadan önce birbirinize sormak
- Evinizin içini, adresinizi ve konumunuzu paylaşmamak
- Ailelerinizin ve çocukların fotoğraflarını izin almadan paylaşmamak

Düğün dönemi paylaşımları için: [Düğün sosyal medya paylaşımı](/rehber/dugun-sosyal-medya-paylasimi)

## Tartışmaları sosyal medyaya taşımayın

İma eden paylaşımlar, imalı alıntılar ya da tartışma sonrası atılan mesajlar, sorunları büyütür ve çevrenizin de işin içine girmesine neden olur. Sorunlarınızı yüz yüze konuşun: [Evlilikte iletişim](/rehber/evlilikte-iletisim)

## Mahremiyet ve güven

Evlilikte güven, birbirinin telefonunu kontrol etmekle değil, açık iletişimle kurulur. Şifre paylaşımı ya da telefon erişimi konusunda ikinizin de rahat olduğu bir denge bulun. Bu konudaki kaygılar sürekli tartışma yaratıyorsa, kökündeki güven sorununu konuşmak gerekir: [Evlilikte kıskançlık](/rehber/evlilikte-kiskanclik)

## Eski ilişkiler

Eski ilişkilere ait fotoğraflar ve takipler konusunda birbirinizin hassasiyetlerine saygı gösterin. Bu konuyu suçlamadan, açık bir şekilde konuşmak çoğu zaman yeterlidir.

## Ekran dışı zaman

Yemek sırasında, yatmadan önce ya da hafta sonu belirli saatlerde telefonları bir kenara bırakmak, birlikte geçirilen zamanın kalitesini artırır. Kişisel alanınıza da saygı gösterin: [Evlilikte kişisel alan](/rehber/evlilikte-kisisel-alan)

## Ailelerle ilgili paylaşımlar

Aile içinde yaşanan konuları, kayınvalide ve kayınpeder ile ilgili gerginlikleri ya da ev içi meseleleri sosyal medyada paylaşmamak, ilişkileri korur. Bir aile büyüğünün fotoğrafını paylaşmadan önce izin almak da hem nezaket hem de saygının göstergesidir.

## Karşılaştırma tuzağı

Sosyal medyada gördüğünüz çiftler, hayatlarının yalnızca en güzel anlarını paylaşır. Kendi ilişkinizi başkalarının paylaşımlarıyla karşılaştırmak gereksiz bir baskı yaratır.

## Güvenlik

Tatile çıktığınızı ya da evde olmadığınızı anlık olarak paylaşmak, ev güvenliği açısından risk oluşturabilir. Tatil fotoğraflarını dönüşte paylaşmayı tercih edin. Hesap güvenliği için güçlü şifreler ve iki aşamalı doğrulama kullanın.

## Birlikte karar verin

Bu kuralları bir kez konuşup yazmanız gerekmez; ama ara ara gözden geçirmek, değişen ihtiyaçlarınıza uyum sağlamanızı kolaylaştırır.`,
    faq: [
      { q: "Evlilikte sosyal medya kuralları nasıl belirlenir?", a: "Ortak fotoğrafları paylaşmadan önce sormak, ev ve konum bilgisi paylaşmamak ve tartışmaları sosyal medyaya taşımamak gibi kurallar birlikte konuşularak belirlenir." },
      { q: "Eşler birbirinin telefonunu kontrol etmeli mi?", a: "Güven, kontrolle değil açık iletişimle kurulur. Sürekli kontrol ihtiyacı varsa kökündeki güven sorununu konuşmak gerekir." },
      { q: "Tatil fotoğrafları ne zaman paylaşılmalı?", a: "Ev güvenliği açısından, tatildeyken anlık paylaşım yerine dönüşte paylaşmak daha güvenlidir." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["evlilikte-iletisim", "evlilikte-kiskanclik", "evlilikte-kisisel-alan"],
  },
  {
    slug: "evlilikte-ortak-takvim",
    title: "Evlilikte Ortak Takvim: Randevular, Faturalar ve Aile Günleri",
    metaTitle: "Çiftler İçin Ortak Takvim ve Planlama Önerileri",
    description: "Evlilikte ortak takvim nasıl tutulur? Randevular, fatura ve ödeme günleri, aile ziyaretleri, doğum günleri, ev bakımı ve baş başa zaman için çiftlere planlama önerileri.",
    audience: "cift",
    keywords: ["çiftler için ortak takvim", "evlilikte planlama", "ortak ajanda", "aile takvimi", "evde düzen planlama"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Unutulan randevuları ve çakışan planları azaltmak için birlikte kullanılan bir takvim.",
    body: `Evlilikle birlikte iki kişinin iş programı, aile ziyaretleri, faturalar ve ev işleri tek bir hayatta birleşir. "Bunu bana söylememiştin" ya da "O gün başka planım vardı" tartışmalarının çoğu, ortak bir takvimle kolayca önlenebilir.

## Neden ortak takvim?

- Çakışan planları önceden görürsünüz.
- Doğum günleri ve önemli günler unutulmaz.
- Ödeme günleri kaçmaz.
- Birbirinizin yoğun günlerini bilir, ona göre destek olursunuz.

## Hangi yöntem?

Telefonlarınızda paylaşılan bir dijital takvim en pratik yöntemdir; ikiniz de eklediğiniz her şeyi anında görürsünüz. Kâğıt takvimi sevenler için mutfakta asılı bir aylık takvim de iyi bir seçenektir. Önemli olan, ikinizin de düzenli kullanmasıdır.

## Takvime neler eklenmeli?

- İş seyahatleri ve yoğun dönemler
- Doktor ve diş randevuları
- Fatura, kira ve aidat ödeme günleri: [Ev evrakları düzeni](/rehber/ev-evraklari-duzeni)
- Aile ziyaretleri, bayramlar ve özel günler
- Doğum günleri ve evlilik yıldönümü: [Evlilik yıldönümü kutlama fikirleri](/rehber/evlilik-yildonumu-kutlama-fikirleri)
- Kombi bakımı, sigorta yenileme gibi ev bakımı işleri: [Yeni ev bakım takvimi](/rehber/yeni-ev-bakim-takvimi)

## Renk ve kategori

Her birinize bir renk, ortak planlara ayrı bir renk vermek takvimi bir bakışta okunur kılar. Ödemeler ve randevular için ayrı kategoriler de işe yarar.

## Haftalık kısa toplantı

Hafta başında beş on dakika oturup haftanın programına birlikte bakın. Kim hangi akşam geç gelecek, hangi gün misafir var, alışveriş ne zaman yapılacak? Bu kısa sohbet, hafta içindeki pek çok küçük gerginliği önler. Ev işlerini de bu sırada paylaşabilirsiniz: [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi)

## Baş başa zamanı da yazın

Takvim yalnızca görevlerden oluşmamalı. Haftada bir akşamı ya da ayda bir hafta sonunu baş başa geçireceğiniz zaman olarak işaretleyin: [Evlilikte romantizmi canlı tutmak](/rehber/evlilikte-romantizmi-canli-tutmak)

## Ödemeler için hatırlatıcılar

Kira, aidat, kredi kartı ve fatura günleri için takvime bir iki gün önceden hatırlatıcı eklemek, gecikme faizlerini ve unutulan ödemeleri önler. Hangi ödemeyi kimin takip edeceğini de takvime not edin.

## Esnek olun

Takvim bir araçtır, kural defteri değildir. Planlar değişebilir; önemli olan değişiklikleri birbirinize zamanında haber vermektir.`,
    faq: [
      { q: "Çiftler ortak takvimi nasıl kullanmalı?", a: "Paylaşılan dijital bir takvime iş programları, randevular, ödeme günleri, aile ziyaretleri ve özel günler eklenmeli; haftada bir birlikte gözden geçirilmelidir." },
      { q: "Ortak takvime neler yazılmalı?", a: "İş seyahatleri, doktor randevuları, fatura ve kira günleri, aile ziyaretleri, doğum günleri, yıldönümü ve ev bakımı işleri yazılabilir." },
      { q: "Ortak takvim tartışmaları azaltır mı?", a: "Evet. Planlar önceden görüldüğü için çakışmalar ve unutulan randevular azalır, bu da küçük gerginliklerin önüne geçer." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["evlilikte-ev-isleri-paylasimi", "yeni-ev-bakim-takvimi", "evlilikte-romantizmi-canli-tutmak"],
  },
];
