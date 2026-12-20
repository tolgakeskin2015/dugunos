import type { Guide } from "./types";

/** 85. dalga: kravat ve papyon bağlama, nişanlıya yılbaşı hediyesi, ilk yılbaşı, çift aktiviteleri, nişan yıldönümü, nişanlının ailesine ilk ziyaret. */
const D = "2026-12-18";

const CIFT = [
  { label: "Organizasyon", href: "/kategori/organizasyon" },
  { label: "Çiçekçi", href: "/kategori/cicekci" },
];

export const EK_SEKSENBES: Guide[] = [
  {
    slug: "kravat-ve-papyon-nasil-baglanir",
    title: "Kravat ve Papyon Nasıl Bağlanır? Adım Adım Damat Rehberi",
    metaTitle: "Kravat Nasıl Bağlanır? Papyon Bağlama Adım Adım",
    description: "Kravat nasıl bağlanır, hangi düğüm seçilir, papyon nasıl bağlanır? Basit, yarım Windsor ve Windsor düğüm adımları, doğru boy ve damat için pratik ipuçları bu rehberde.",
    audience: "damat",
    keywords: ["kravat nasıl bağlanır", "papyon nasıl bağlanır", "kravat bağlama", "windsor düğüm", "damat kravat düğümü"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Kravat ve papyon bağlamanın adımları, düğüm seçimi ve doğru boy.",
    body: `Düğün sabahı en çok telaş yaratan küçük işlerden biri kravat ya da papyon bağlamaktır. Birkaç gün önce prova yapan damat, tören sabahı rahat eder. Hangisini seçeceğinize henüz karar vermediyseniz: [Papyon mu kravat mı?](/rehber/papyon-mu-kravat-mi)

## Hangi kravat düğümü?

- **Basit düğüm (four-in-hand):** İnce ve hafif asimetrik; dar yakalı gömleklerle iyi durur. Öğrenmesi en kolay düğümdür.
- **Yarım Windsor:** Orta kalınlıkta, simetrik; çoğu gömlek yakası için güvenli bir seçimdir.
- **Windsor (tam Windsor):** Geniş ve dolgun; açık (İtalyan) yakalı gömleklerle resmî bir görünüm verir.

Gömlek yakası düğüm seçimini belirler: [Damat gömleği seçimi](/rehber/damat-gomlegi-secimi)

## Basit düğüm adımları

1. Kravatı boynunuza, geniş ucu sağda ve ince ucun yaklaşık iki katı uzunlukta olacak şekilde asın.
2. Geniş ucu ince ucun önünden sola geçirin.
3. Geniş ucu ince ucun arkasından tekrar sağa getirin.
4. Bir kez daha önden sola geçirin.
5. Geniş ucu boyun halkasının altından yukarı çıkarın.
6. Önde oluşan ilmeğin içinden aşağı indirin.
7. Düğümü tutup ince ucu çekerek yakaya doğru sıkılaştırın.

## Yarım Windsor adımları

1. Geniş uç sağda, ince ucun epey altında olsun.
2. Geniş ucu önden sola, sonra arkadan yukarı boyun halkasına geçirin.
3. Aşağı indirip ince ucun arkasından sağa getirin.
4. Önden sola geçirin, sonra boyun halkasının altından yukarı çıkarın.
5. Önde oluşan ilmeğin içinden aşağı indirip sıkılaştırın.

## Doğru boy ve görünüm

- Kravatın ucu kemer tokasının üst kenarına gelmelidir.
- Düğümün altında küçük bir çukur (gamze) oluşturmak şık bir detaydır.
- Yelek giyiyorsanız kravat ucu yeleğin altında kalmalıdır: [Yelekli damatlık](/rehber/yelekli-damatlik)

## Papyon nasıl bağlanır?

1. Papyonu boynunuza, bir ucu diğerinden biraz uzun olacak şekilde asın.
2. Uzun ucu kısa ucun üzerinden geçirip boyun halkasının altından yukarı çıkarın.
3. Kısa ucu katlayarak yatay bir fiyonk kanadı oluşturun.
4. Uzun ucu bu kanadın önünden aşağı bırakın.
5. Uzun ucu katlayıp kısa kanadın arkasındaki boşluktan geçirin.
6. İki kanadı ayrı ayrı çekerek dengeleyin ve sıkılaştırın.

Hazır bağlı (klipsli ya da ayarlı) papyonlar daha pratiktir; elle bağlanan papyonlar ise daha doğal görünür.

## Düğün sabahı için ipuçları

- Bağlamayı en az birkaç gün önce prova edin.
- Sağdıç ya da babanızın yardım etmesi işi kolaylaştırır.
- Yedek bir kravat ya da papyonu acil durum çantasına koyun: [Damat acil durum çantası](/rehber/damat-acil-durum-cantasi)
- Diğer aksesuarlar için: [Damat aksesuarları](/rehber/damat-aksesuarlari)`,
    faq: [
      { q: "Damat için hangi kravat düğümü uygundur?", a: "Çoğu gömlek yakası için yarım Windsor güvenli bir seçimdir. Dar yakada basit düğüm, açık yakada tam Windsor daha iyi durur." },
      { q: "Kravatın boyu nereye kadar olmalı?", a: "Kravatın ucu kemer tokasının üst kenarına gelmelidir." },
      { q: "Hazır papyon mu, bağlamalı papyon mu?", a: "Hazır papyon pratiktir; bağlamalı papyon daha doğal görünür. Bağlamalı seçerseniz birkaç gün önce prova yapın." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["papyon-mu-kravat-mi", "damat-gomlegi-secimi", "damat-aksesuarlari", "damat-acil-durum-cantasi"],
  },
  {
    slug: "nisanliya-yilbasi-hediyesi",
    title: "Nişanlıya Yılbaşı Hediyesi: Anlamlı ve Pratik Fikirler",
    metaTitle: "Nişanlıya Yılbaşı Hediyesi Fikirleri: Kadın ve Erkek",
    description: "Nişanlıya yılbaşı hediyesi ne alınır? Kadın ve erkek için anlamlı, pratik ve kişiye özel fikirler, düğün hazırlığına yönelik hediyeler ve deneyim hediyeleri bu rehberde.",
    audience: "cift",
    keywords: ["nişanlıya yılbaşı hediyesi", "nişanlıya ne alınır", "sevgiliye yılbaşı hediyesi", "erkek nişanlıya hediye", "kadın nişanlıya hediye"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Nişanlınıza yılbaşında hediye için anlamlı ve pratik öneriler.",
    body: `Nişanlılık döneminde gelen ilk yılbaşı, çiftler için ayrı bir anlam taşır. Düğün hazırlıklarının ortasında verilen bir hediye, hem bu dönemin hatırasını saklar hem de birbirinizi düşündüğünüzü gösterir. Nişanlılık dönemi için: [Nişanlılık dönemi](/rehber/nisanlilik-donemi)

## Hediye seçerken neye bakılmalı?

- **Ortak bütçe:** Düğün için birikim yapıyorsanız yüksek tutarlı hediyeler yerine anlamlı ve küçük hediyeler tercih edilebilir: [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce)
- **İhtiyaç:** Yakında kullanılacak bir ürün hem pratik hem kalıcıdır.
- **Kişisellik:** İsim, tarih ya da ortak bir anı taşıyan hediyeler daha uzun süre hatırlanır.

## Kişiye özel hediyeler

- Nişan tarihi ya da baş harfler işlenmiş bir kolye, bileklik ya da kol düğmesi
- İkinizin fotoğraflarından hazırlanmış bir albüm ya da takvim
- El yazısıyla yazılmış bir mektup ve küçük bir hatıra kutusu: [Düğün hatıra kutusu](/rehber/dugun-hatira-kutusu)
- Tanıştığınız ya da evlenme teklifinin yapıldığı yerin haritasını gösteren bir çerçeve

## Düğün hazırlığına yönelik hediyeler

- Gelin adayı için şık bir düğün planlama defteri
- Damat adayı için kaliteli bir saat kayışı ya da kol düğmesi: [Damat kol düğmesi](/rehber/damat-kol-dugmesi)
- Yeni ev için birlikte seçilecek bir dekorasyon objesi: [Yeni ev dekorasyon fikirleri](/rehber/yeni-ev-dekorasyon-fikirleri)
- Ortak kullanılacak bir kahve makinesi ya da çay takımı

## Deneyim hediyeleri

Eşyadan çok anı biriktirmek isteyen çiftler için:

- Birlikte bir yemek ya da kahve atölyesine katılmak
- Kısa bir hafta sonu kaçamağı
- Bir konser, tiyatro ya da sergi bileti
- İlk dans için dans dersi: [İlk dans hazırlığı](/rehber/ilk-dans-hazirligi)

## Uzaktaysanız

Farklı şehirlerdeyseniz hediyeyi kargoyla göndermek, yanına bir mektup eklemek ve görüntülü aramada birlikte açmak güzel bir ritüel olabilir: [Uzak mesafe nişanlılık](/rehber/uzak-mesafe-nisanlilik)

## Hediyeyi nasıl sunmalı?

Hediyenin kendisi kadar sunuluşu da hatırlanır. Kendi elinizle sardığınız bir paket, yanına eklenmiş kısa bir not ya da hediyeyi yeni yıla girerken birlikte açmak küçük bir ritüele dönüşebilir. Ailelerin de bulunduğu bir yılbaşı akşamındaysanız, kişisel hediyeyi baş başa kaldığınız bir anda vermek daha rahat olabilir. Hediyeyi seçerken nişanlınızın son zamanlarda söylediği küçük istekleri hatırlamak, en isabetli seçimi yapmanın kolay bir yoludur.

## Ailelere küçük jestler

Yılbaşında nişanlınızın ailesine küçük bir kutu çikolata ya da çiçek götürmek ilişkileri güçlendiren ince bir jesttir. Daha fazla fikir için: [Nişanlıya doğum günü hediyesi](/rehber/nisanliya-dogum-gunu-hediyesi)`,
    faq: [
      { q: "Nişanlıya yılbaşında ne hediye edilir?", a: "Kişiye özel takı ya da aksesuar, fotoğraf albümü, mektup, yeni ev için bir obje ya da birlikte yaşanacak bir deneyim sık tercih edilen fikirlerdir." },
      { q: "Düğün için birikim yaparken hediye alınmalı mı?", a: "Evet, ama küçük ve anlamlı hediyeler yeterlidir. Mektup, fotoğraf albümü ya da deneyim hediyesi bütçeyi zorlamadan değer taşır." },
      { q: "Nişanlının ailesine yılbaşında bir şey götürülür mü?", a: "Zorunlu değildir; küçük bir kutu çikolata ya da çiçek ilişkileri güçlendiren ince bir jesttir." },
    ],
    services: CIFT,
    related: ["nisanliya-dogum-gunu-hediyesi", "nisan-hediyesi-fikirleri", "nisanlilik-donemi", "gelin-ve-damat-birbirine-hediye"],
  },
  {
    slug: "evliligin-ilk-yilbasi",
    title: "Evliliğin İlk Yılbaşı: Yeni Evliler İçin Kutlama Fikirleri",
    metaTitle: "Yeni Evlilerin İlk Yılbaşı: Evde Kutlama Fikirleri",
    description: "Yeni evlilerin ilk yılbaşı nasıl geçer? Evde kutlama, ailelerle ya da arkadaşlarla buluşma, menü önerileri, yeni yıl gelenekleri ve birlikte hedef belirleme fikirleri bu rehberde.",
    audience: "cift",
    keywords: ["evliliğin ilk yılbaşı", "yeni evliler yılbaşı", "evde yılbaşı kutlaması", "yılbaşı menüsü", "çiftler için yılbaşı fikirleri"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evli çiftler için ilk yılbaşını anlamlı kılacak fikirler.",
    body: `Evliliğin ilk yılbaşı, yeni evinizde birlikte karşıladığınız ilk yeni yıl olabilir. Bu geceyi sade ama anlamlı kılmak için büyük bir organizasyona gerek yoktur. İlk yılın diğer konuları için: [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili)

## Nasıl geçirmek istediğinize birlikte karar verin

- **İkiniz:** Evde sakin bir akşam yemeği, film ve sohbet.
- **Ailelerle:** İki aileyi yeni evinize davet etmek ya da bir ailenin evinde toplanmak.
- **Arkadaşlarla:** Küçük bir ev partisi ya da dışarıda bir kutlama.

Ailelerden birinin yılbaşını geleneksel olarak kalabalık geçirdiği durumlarda, kimin evine gidileceği tıpkı bayramlarda olduğu gibi konuşulmalıdır: [Bayramda hangi aileye gidilir?](/rehber/bayramda-hangi-aileye-gidilir)

## Evde kutlama fikirleri

- Yeni yılı simgeleyen sade bir masa süslemesi: mumlar, kozalaklar ve küçük ışıklar
- Birlikte hazırlanan bir akşam yemeği
- Yılın fotoğraflarından bir slayt gösterisi: nişan, düğün ve balayı anılarıyla
- Birbirinize küçük hediyeler: [Nişanlıya yılbaşı hediyesi](/rehber/nisanliya-yilbasi-hediyesi)

## Örnek yılbaşı menüsü

- **Başlangıç:** Peynir tabağı, humus ve mevsim salatası
- **Ana yemek:** Fırında hindi ya da tavuk, yanında iç pilav
- **Ara sıcak:** Fırın börek
- **Tatlı:** Ev yapımı bir pasta ya da sütlü tatlı

Misafir ağırlayacaksanız: [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama) ve [Sofra nasıl kurulur?](/rehber/sofra-nasil-kurulur)

## Birlikte hedef belirleme

Yeni yıl, çift olarak ortak hedefler belirlemek için güzel bir fırsattır:

- Birikim ve harcama hedefleri: [Yeni evliler için tasarruf](/rehber/yeni-evliler-icin-tasarruf)
- Gidilecek yerler ve seyahat planları
- Birlikte öğrenilecek bir hobi
- Ailelerle ve arkadaşlarla geçirilecek zaman

Bu hedefleri bir kâğıda yazıp yıl sonunda birlikte açmak keyifli bir gelenek olabilir.

## İki aileyi aynı sofrada buluşturmak

İlk yılbaşını iki aileyle birlikte geçirmek istiyorsanız, menüyü aileler arasında paylaştırmak hem yükü azaltır hem de herkesin katkı sunmasını sağlar. Bir aile tatlıyı, diğeri ara sıcakları getirebilir. Büyüklerin oturacağı yerleri önceden düşünmek, gece yarısına kadar uzayan bir akşamda herkesin rahat etmesini sağlar. Aileler farklı alışkanlıklara sahipse ortak bir orta yol bulmak için önceden konuşmak iyi olur.

## Yeni bir gelenek başlatın

Her yılbaşında aynı yemeği yapmak, bir ağaç süsü almak ya da yılın en güzel anısını yazmak gibi küçük ritüeller zamanla ailenizin geleneğine dönüşür. Yıldönümü için de benzer fikirler: [Evlilik yıldönümü kutlama fikirleri](/rehber/evlilik-yildonumu-kutlama-fikirleri)`,
    faq: [
      { q: "Yeni evliler ilk yılbaşını nerede geçirmeli?", a: "Kesin bir kural yoktur. Evde ikiniz, ailelerle ya da arkadaşlarla kutlama seçenekleri arasında birlikte karar vermek en doğrusudur." },
      { q: "Evde yılbaşı için ne yapılır?", a: "Sade bir masa süslemesi, birlikte hazırlanan bir yemek, yılın fotoğraflarından bir slayt gösterisi ve küçük hediyeler keyifli bir akşam sağlar." },
      { q: "Çiftler yeni yılda ne gibi hedefler koyabilir?", a: "Birikim, seyahat, ortak bir hobi ve sevdiklerinizle geçirilecek zaman gibi hedefleri birlikte yazmak güzel bir başlangıçtır." },
    ],
    services: CIFT,
    related: ["evliligin-ilk-yili", "nisanliya-yilbasi-hediyesi", "yeni-evde-ilk-misafir-agirlama", "evlilik-yildonumu-kutlama-fikirleri"],
  },
  {
    slug: "ciftler-icin-hafta-sonu-aktiviteleri",
    title: "Çiftler İçin Hafta Sonu Aktiviteleri: Evde ve Dışarıda",
    metaTitle: "Çiftler İçin Hafta Sonu Aktivite Fikirleri",
    description: "Nişanlı ve yeni evli çiftler hafta sonu ne yapabilir? Evde, dışarıda ve doğada aktivite fikirleri, bütçe dostu öneriler ve düğün stresinden uzaklaşmanın yolları bu rehberde.",
    audience: "cift",
    keywords: ["çiftler için aktivite", "hafta sonu ne yapılır", "sevgililer için etkinlik", "evde çift aktiviteleri", "yeni evliler hafta sonu"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Düğün hazırlığı ve yeni evlilikte birlikte zaman geçirmek için fikirler.",
    body: `Düğün hazırlığı sırasında hafta sonları çoğu zaman tedarikçi görüşmeleri, alışveriş ve aile ziyaretleriyle dolar. Evlendikten sonra ise ev işleri ve yoğun iş temposu ortak zamanı azaltabilir. Birlikte keyifli vakit geçirmek, ilişkinin en önemli besinidir. Stresle başa çıkmak için: [Düğün stresiyle başa çıkma](/rehber/dugun-stresiyle-basa-cikma)

## Evde yapılabilecekler

- **Birlikte yemek:** Yeni bir tarif denemek ya da bir mutfağın yemeklerini keşfetmek
- **Film ya da dizi gecesi:** Sırayla film seçmek eğlenceli bir kural olabilir
- **Kutu oyunları ve yapbozlar:** Ekransız, sohbetli bir akşam
- **Ev projesi:** Bir köşeyi düzenlemek, bitki dikmek ya da duvara fotoğraf asmak: [Yeni eve bitki](/rehber/yeni-eve-bitki)
- **Fotoğraf arşivi:** Nişan ve düğün fotoğraflarını düzenlemek: [Düğün fotoğraflarını saklama](/rehber/dugun-fotograflarini-saklama)

## Dışarıda yapılabilecekler

- Şehrinizde hiç gitmediğiniz bir müzeyi ya da semti keşfetmek
- Bir pazar kahvaltısı ve uzun bir yürüyüş
- Birlikte bir atölyeye katılmak: seramik, yemek, kahve ya da dans
- Bir konser ya da tiyatro oyunu

## Doğada yapılabilecekler

- Yakındaki bir yürüyüş parkurunda doğa yürüyüşü
- Bisiklet turu
- Sahil ya da göl kenarında piknik
- Gün doğumu ya da gün batımı izlemek

## Bütçe dostu öneriler

Düğün ya da ev için birikim yaparken ücretsiz ve düşük maliyetli aktiviteler öne çıkar: parklar, ücretsiz müze günleri, evde temalı akşamlar ve yürüyüşler. Ortak bütçe için: [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce)

## Düğün konuşmayan bir gün

Hazırlık döneminde haftada en az bir yarım gün "düğün konuşmak yasak" kuralı koymak, ilişkinin yalnızca bir proje gibi yaşanmasını engeller. Bu küçük mola, kararları da daha sakin vermenizi sağlar.

## Rutin oluşturmak

Ayda bir hafta sonunu "ikimize ait" ilan etmek, yoğun dönemlerde bile birlikte zaman ayırmayı kolaylaştırır. Sırayla plan yapmak, yani bir ay sizin bir ay eşinizin aktivite seçmesi, birbirinizin ilgi alanlarını tanımanızı sağlar. Takvime önceden yazılan bu günler, aile ziyaretleri ve iş yoğunluğu arasında kaybolmaz.

## Birbirinize alan tanıyın

Birlikte vakit geçirmek kadar ayrı ilgi alanlarına zaman ayırmak da önemlidir. Arkadaşlarla buluşmak ya da tek başına bir hobiyle ilgilenmek ilişkiyi besler: [Evlilikte kişisel alan](/rehber/evlilikte-kisisel-alan)`,
    faq: [
      { q: "Çiftler hafta sonu evde ne yapabilir?", a: "Birlikte yemek yapmak, film gecesi, kutu oyunları, küçük bir ev projesi ya da fotoğraf arşivini düzenlemek keyifli seçeneklerdir." },
      { q: "Düğün hazırlığında birlikte nasıl zaman geçirilir?", a: "Haftada en az yarım gün düğünden hiç bahsetmeden yürüyüş, kahvaltı ya da bir atölye gibi aktivitelere ayırmak ilişkiyi rahatlatır." },
      { q: "Bütçe dostu çift aktiviteleri nelerdir?", a: "Park ve doğa yürüyüşleri, piknik, ücretsiz müze günleri ve evde temalı akşamlar bütçeyi zorlamayan seçeneklerdir." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
    ],
    related: ["dugun-stresiyle-basa-cikma", "evlilikte-kisisel-alan", "evliligin-ilk-yili", "evlilikte-ortak-butce"],
  },
  {
    slug: "nisan-yildonumu",
    title: "Nişan Yıldönümü Nasıl Kutlanır? Fikirler ve Mesajlar",
    metaTitle: "Nişan Yıldönümü: Kutlama Fikirleri ve Mesaj Örnekleri",
    description: "Nişan yıldönümü nasıl kutlanır? Romantik ve sade kutlama fikirleri, nişan yıldönümü hediyeleri, kısa mesaj örnekleri ve nişanlılık uzadığında anlamlı jestler bu rehberde.",
    audience: "cift",
    keywords: ["nişan yıldönümü", "nişan yıldönümü mesajları", "nişan yıldönümü hediyesi", "nişan yıldönümü kutlama", "nişanlıya yıldönümü mesajı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Nişan yıldönümü için kutlama fikirleri, hediyeler ve mesaj örnekleri.",
    body: `Nişanlılık dönemi uzadığında, düğünden önce bir nişan yıldönümü kutlamak mümkün olur. Bu gün, düğün hazırlıklarının telaşından kısa bir mola verip birlikte geçirdiğiniz zamanı kutlamak için güzel bir fırsattır. Nişanlılık süresi hakkında: [Nişan ile düğün arası ne kadar olmalı?](/rehber/nisan-ile-dugun-arasi)

## Kutlama fikirleri

- **Nişan yerine dönmek:** Nişanın yapıldığı ev, salon ya da restoranı ziyaret etmek
- **Nişan fotoğraflarına bakmak:** Albümü birlikte açmak ya da en sevdiğiniz kareyi çerçeveletmek
- **Akşam yemeği:** İlk buluşmanızın ya da teklifin yapıldığı yerde bir akşam yemeği
- **Kısa bir gezi:** Yakın bir şehre günübirlik kaçamak
- **Mektup alışverişi:** Bir yıl önce neler hissettiğinizi ve gelecekten beklentilerinizi yazmak

## Hediye fikirleri

- Nişan tarihi işlenmiş bir takı, saat ya da kol düğmesi
- Nişan fotoğraflarından hazırlanmış bir albüm
- Nişan yüzüğü için şık bir kutu ya da bakım seti: [Yüzük bakımı](/rehber/yuzuk-temizligi-ve-bakimi)
- Yeni ev için birlikte seçilecek bir obje

Daha fazla fikir için: [Nişanlıya yılbaşı hediyesi](/rehber/nisanliya-yilbasi-hediyesi) ve [Nişanlıya doğum günü hediyesi](/rehber/nisanliya-dogum-gunu-hediyesi)

## Kısa mesaj örnekleri

Aşağıdaki mesajları kendi anılarınızla kişiselleştirebilirsiniz:

- "Bir yıl önce bugün hayatımın en güzel sözünü verdik. İyi ki seninleyim."
- "Nişan yüzüğünü taktığımız günden beri her gün biraz daha emin oluyorum. Yıldönümümüz kutlu olsun."
- "Düğüne kadar daha nice güzel günümüz olsun. Bir yılın hatırına, sonsuza kadar."
- "Bir yıl önce iki aile tanıştı, bugün bir aile olmaya çok yaklaştık."

Tebrik mesajları için: [Nişan tebrik mesajları](/rehber/nisan-tebrik-mesajlari)

## Ailelerle paylaşmak

Bazı çiftler nişan yıldönümünde iki aileyi küçük bir yemekte buluşturur. Bu, düğün öncesinde ailelerin yakınlaşmasına da yardımcı olur: [Düğün öncesi aile yemeği](/rehber/dugun-oncesi-aile-yemegi)

## Uzaktaysanız

Farklı şehirlerde yaşıyorsanız yıldönümünü görüntülü bir akşam yemeğiyle kutlayabilir, aynı saatte aynı yemeği sipariş edebilir ya da birbirinize önceden kargoyla küçük bir sürpriz gönderebilirsiniz: [Uzak mesafe nişanlılık](/rehber/uzak-mesafe-nisanlilik). Önemli olan günü hatırlamak ve birbirinize zaman ayırmaktır; kutlamanın büyüklüğü ikinci plandadır.

## Düğün tarihi yaklaşıyorsa

Yıldönümünü düğün planlamasını gözden geçirmek için de kullanabilirsiniz: Tamamlananlar, kalanlar ve birlikte vereceğiniz kararlar. Ancak günün tamamını planlamaya ayırmamak, kutlamanın tadını korur.`,
    faq: [
      { q: "Nişan yıldönümü kutlanır mı?", a: "Nişanlılık bir yılı aştığında birçok çift nişan yıldönümünü kutlar. Sade bir akşam yemeği ya da nişan yerine dönmek sık tercih edilen fikirlerdir." },
      { q: "Nişan yıldönümünde ne hediye edilir?", a: "Nişan tarihi işlenmiş bir takı ya da aksesuar, nişan fotoğraflarından bir albüm veya yüzük için şık bir kutu anlamlı hediyelerdir." },
      { q: "Nişan yıldönümü mesajı nasıl yazılır?", a: "Nişan gününden bir anıyı, geçen yılda hissettiklerinizi ve düğüne dair umutlarınızı kısa ve samimi bir dille yazmak yeterlidir." },
    ],
    services: CIFT,
    related: ["nisan-tebrik-mesajlari", "nisanliya-yilbasi-hediyesi", "nisanlilik-donemi", "evlilik-yildonumu-kutlama-fikirleri"],
  },
  {
    slug: "nisanlinin-ailesine-ilk-ziyaret",
    title: "Nişanlının Ailesine İlk Ziyaret: Ne Götürülür, Nasıl Davranılır?",
    metaTitle: "Nişanlının Ailesine İlk Ziyaret: Ne Götürülür?",
    description: "Nişanlının ailesine ilk ziyarette ne götürülür, ne giyilir, nasıl davranılır? Hediye önerileri, sohbet konuları, görgü kuralları ve sık yapılan hatalar bu rehberde.",
    audience: "cift",
    keywords: ["nişanlının ailesine ilk ziyaret", "sevgilinin ailesiyle tanışma", "kayınvalide evine ilk gidişte ne götürülür", "aile ziyaretinde ne giyilir", "müstakbel kayınvalide"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Eşinizin ailesine ilk ziyaretinizde rahat ve hazırlıklı olmanız için ipuçları.",
    body: `Nişanlınızın ya da evlenmeyi düşündüğünüz kişinin ailesiyle ilk kez evlerinde buluşmak heyecan verici ve biraz da gerginlik yaratan bir deneyimdir. Biraz hazırlık bu ilk izlenimi çok daha rahat hale getirir. İki ailenin tanışması için ayrı bir rehberimiz var: [Ailelerin ilk tanışması](/rehber/ailelerin-ilk-tanismasi)

## Önce partnerinizden bilgi alın

- Ailenin geleneksel mi, modern mi bir yapıda olduğunu sorun.
- Evde kimler olacak, büyükler var mı öğrenin.
- Hassas konuları (siyaset, eski ilişkiler, aile içi meseleler) önceden konuşun.
- Ailenin sevdiği ya da kaçındığı yiyecekleri öğrenin.

## Ne götürülür?

Eli boş gitmemek Türk kültüründe önemli bir inceliktir. Yaygın seçenekler:

- Bir kutu kaliteli çikolata ya da lokum
- Bir buket çiçek ya da saksı bitkisi
- Ev yapımı ya da güvendiğiniz bir pastaneden tatlı
- Ailenin damak tadına uygun kuru yemiş ya da yöresel bir ikram

Çok pahalı hediyeler ilk ziyarette mahcubiyet yaratabilir; sade ve özenli olması yeterlidir. Kız isteme için farklı gelenekler vardır: [Kız isteme çikolatası ve çiçeği](/rehber/kiz-isteme-cikolatasi-ve-cicegi)

## Ne giyilir?

Temiz, sade ve özenli bir kıyafet en doğru seçimdir. Çok gösterişli ya da çok gündelik kıyafetlerden kaçının. Ailenin hassasiyetlerine uygun, kapalı ve şık bir kombin genellikle güvenlidir. Kız isteme kıyafeti için: [Kız isteme kıyafeti](/rehber/kiz-isteme-kiyafeti)

## Görgü kuralları

- Büyüklerin elini öpmek ya da saygıyla selamlaşmak ailenin alışkanlığına göre değişir; partnerinizi izleyin.
- Ayakkabıları kapıda çıkarmanız beklenebilir.
- İkram edileni nazikçe kabul edin; yemeği beğendiğinizi söylemek ev sahibini memnun eder.
- Telefonla ilgilenmemeye çalışın.
- Kalkarken teşekkür edin ve ev sahibini kendi evinize davet etmeyi unutmayın.

## Sohbet konuları

İş, hobiler, memleket, seyahatler ve ailenin kendi hikâyeleri güvenli ve sıcak sohbet konularıdır. Ailenin büyüklerine onların gençliğini, tanışma hikâyelerini sormak çoğu zaman sohbeti canlandırır. Hitap konusunda emin değilseniz: [Kayınvalideye nasıl hitap edilir?](/rehber/kayinvalideye-nasil-hitap-edilir)

## Sık yapılan hatalar

- Çok uzun ya da çok kısa kalmak
- Partnerinizle ailenin önünde tartışmak
- Düğün masraflarını ya da para konularını ilk ziyarette açmak
- Ailenin geleneklerini eleştirmek

Ziyaretten sonra kısa bir teşekkür mesajı göndermek güzel bir kapanış olur. Yeni ailenizle ilişkiler için: [Kayınvalide ile ilişki](/rehber/kayinvalide-ile-iliski)`,
    faq: [
      { q: "Nişanlının ailesine ilk ziyarette ne götürülür?", a: "Bir kutu çikolata ya da lokum, çiçek veya güzel bir tatlı yaygın ve uygun seçeneklerdir. Çok pahalı hediyeler ilk ziyarette gerekli değildir." },
      { q: "Sevgilinin ailesiyle tanışırken ne giyilir?", a: "Temiz, sade ve özenli bir kıyafet en doğru seçimdir; ailenin hassasiyetlerine uygun, ne çok gösterişli ne çok gündelik bir kombin tercih edin." },
      { q: "İlk ziyarette hangi konular konuşulmamalı?", a: "Siyaset, eski ilişkiler, düğün masrafları ve para gibi konuları ilk ziyarette açmamak daha doğrudur." },
    ],
    services: CIFT,
    related: ["ailelerin-ilk-tanismasi", "kayinvalide-ile-iliski", "kayinvalideye-nasil-hitap-edilir", "kiz-isteme-rehberi"],
  },
];
