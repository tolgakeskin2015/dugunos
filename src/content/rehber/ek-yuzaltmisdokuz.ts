import type { Guide } from "./types";

/** 169. dalga: yeni balayı rotaları — Peru, Kosta Rika, Kanada, Avustralya, Yeni Zelanda, Umman, Kamboçya, Laponya, Çıralı-Olimpos, Şile-Ağva, Gaziantep-Halfeti, Köyceğiz-Dalyan. */
const D = "2026-12-19";

const NOT_YD = "> **Önemli:** Vize, pasaport ya da kimlikle giriş koşulları, geçerlilik süreleri ve sağlık gereklilikleri ülkeye ve döneme göre değişir. Plan yapmadan önce ilgili ülkenin resmi kaynaklarından ve Dışişleri Bakanlığı'ndan güncel bilgiyi kontrol edin; seyahat sağlık sigortası yaptırmayı unutmayın.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZALTMISDOKUZ: Guide[] = [
  {
    slug: "peru-machu-picchu-balayi",
    title: "Peru Balayı Rehberi: Machu Picchu, Cusco ve Kutsal Vadi",
    metaTitle: "Peru Balayı: Machu Picchu, Cusco ve Kutsal Vadi Rotası",
    description: "Peru'da balayı için Machu Picchu, Cusco ve Kutsal Vadi rotası, yükseklik uyumu, ulaşım, mevsimler, Lima mutfağı ve macera seven çiftler için öneriler.",
    audience: "cift",
    topic: "balayi",
    keywords: ["peru balayı", "machu picchu balayı", "cusco gezisi", "güney amerika balayı", "macera balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "And Dağları'nın zirvesinde, kayıp İnka şehrinde bir macera balayı.",
    body: `Peru, And Dağları'nın etkileyici manzaraları, İnka uygarlığının izleri ve zengin mutfağıyla macera seven çiftler için unutulmaz bir balayı rotasıdır. Dünyanın en tanınmış antik alanlarından Machu Picchu'yu görmek, pek çok gezginin hayalidir. Uzun yolculuk ve yüksek rakım nedeniyle iyi planlama gerektiren bir rota olduğu için hazırlığa erken başlamak önemlidir.

## Öne çıkan duraklar

- **Cusco:** İnka İmparatorluğu'nun eski başkenti; taş sokakları, meydanları ve sömürge dönemi yapılarıyla rotanın merkezi.
- **Kutsal Vadi:** Teraslı tarlalar, küçük köyler ve pazarlarla dolu, Cusco ile Machu Picchu arasındaki yeşil vadi.
- **Machu Picchu:** Dağların arasında, bulutların üzerinde yükselen İnka kalıntıları.
- **Lima:** Pasifik kıyısındaki başkent; dünyaca ünlü mutfağı ve sahil yürüyüşleriyle rotanın başı ya da sonu için ideal.

## Yükseklik uyumu

Cusco ve çevresi yüksek rakımdadır ve bazı gezginler ilk günlerde baş ağrısı, yorgunluk ya da nefes darlığı yaşayabilir. Varışta ilk günü dinlenerek geçirmek, bol su içmek ve ağır aktiviteleri sonraya bırakmak uyumu kolaylaştırır. Kutsal Vadi, Cusco'ya göre daha alçakta olduğu için bazı çiftler rotaya buradan başlamayı tercih eder. Kronik bir sağlık sorununuz varsa yolculuk öncesi doktorunuza danışın.

## Machu Picchu'ya ulaşım

Machu Picchu'ya genellikle Kutsal Vadi'den tren ile alt kasabaya, oradan da otobüsle alana çıkılır. Daha maceracı çiftler, birkaç gün süren yürüyüş parkurlarını rehberli turlarla tercih edebilir. Alana giriş biletleri ve yürüyüş izinleri kısıtlı sayıda olabildiğinden, özellikle yoğun dönemlerde aylar önceden rezervasyon yapmak önerilir.

## Ne zaman gidilmeli?

And bölgesinde yılın kuru ve yağışlı dönemleri belirgindir. Kuru dönem yürüyüş ve manzara için daha uygundur, ancak ziyaretçi yoğunluğu da daha fazladır. Yağışlı dönemde bazı yürüyüş parkurları kapanabilir. Seyahat tarihinizi belirlemeden önce güncel iklim ve parkur bilgilerini kontrol edin.

## Mutfak

Peru mutfağı, Lima'daki yaratıcı restoranlarıyla dünya çapında tanınır. Limonla marine edilmiş balıktan yapılan ceviche, çeşit çeşit patates ve mısır yemekleri ile kinoa bazlı tabaklar mutlaka denenmelidir. Cusco'nun yerel pazarlarında taze meyve ve sokak lezzetleri keşfedebilirsiniz.

## Kaç gün ve kimlere uygun?

Uzun yolculuğu ve yükseklik uyumunu düşünerek en az on gün ayırmak rotayı rahatlatır. Peru; doğa yürüyüşünü, tarihi ve farklı kültürleri seven, plaj tatili yerine macera arayan çiftler için idealdir. Uzun uçuşlar ve aktarmalar nedeniyle balayını düğünden hemen sonra değil, biraz dinlendikten sonra planlamak da düşünülebilir.

${NOT_YD}`,
    faq: [
      { q: "Machu Picchu için kaç gün gerekir?", a: "Alanın kendisi bir günde gezilebilir, ancak Cusco ve Kutsal Vadi ile birlikte en az bir hafta ayırmak önerilir." },
      { q: "Yükseklik balayını etkiler mi?", a: "Bazı kişiler ilk günlerde yükseklikten etkilenebilir. İlk günleri dinlenerek geçirmek uyumu kolaylaştırır." },
      { q: "Peru balayı için uygun mu?", a: "Macera ve kültür seven çiftler için çok uygundur. Rahat bir plaj tatili isteyenler için farklı rotalar düşünülebilir." },
    ],
    services: SERVIS,
    related: ["meksika-balayi", "kuba-balayi", "balayi-turu-mu-bireysel-mi"],
  },
  {
    slug: "kosta-rika-balayi",
    title: "Kosta Rika Balayı Rehberi: Yağmur Ormanı ve Okyanus",
    metaTitle: "Kosta Rika Balayı: Yağmur Ormanları, Volkanlar ve Plajlar",
    description: "Kosta Rika'da balayı için yağmur ormanları, volkanlar, kaplıcalar, Pasifik ve Karayip kıyıları, doğa aktiviteleri, mevsimler ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["kosta rika balayı", "orta amerika balayı", "doğa balayı", "yağmur ormanı balayı", "egzotik balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Volkanların, yağmur ormanlarının ve iki okyanusun buluştuğu doğa balayı.",
    body: `Kosta Rika, küçük bir ülke olmasına rağmen yağmur ormanları, volkanlar, kaplıcalar ve iki farklı okyanus kıyısıyla inanılmaz bir doğa çeşitliliği sunar. Vahşi yaşamı yakından görmek, ormanın içindeki asma köprülerde yürümek ve günü okyanus kenarında gün batımıyla bitirmek isteyen çiftler için ideal bir balayı rotasıdır.

## Öne çıkan bölgeler

- **Volkan bölgesi:** Volkan manzaralı oteller, doğal kaplıcalar ve şelaleler.
- **Bulut ormanları:** Sisli yüksek ormanlarda asma köprüler ve kuş gözlemi.
- **Pasifik kıyısı:** Gün batımı manzaralı plajlar, sörf ve tekne turları.
- **Karayip kıyısı:** Daha sakin, renkli kasabalar ve yemyeşil kıyılar.

## Neler yapılır?

- Yağmur ormanında rehberli gece yürüyüşü
- Doğal kaplıcalarda dinlenme
- Asma köprüler ve zipline ile orta seviye macera
- Milli parklarda vahşi yaşam gözlemi
- Plajda sörf dersi ya da gün batımı tekne turu
- Kahve plantasyonu ziyareti

## Ulaşım ve rota

Ülkenin farklı bölgeleri arasında yollar kıvrımlı olabilir; mesafeler kısa görünse de yolculuk süreleri uzayabilir. Bu nedenle rotayı az sayıda bölgeyle sınırlamak ve her bölgede birkaç gece kalmak daha rahat bir tatil sağlar. Araç kiralamak esneklik sağlarken, transfer servisleri ve iç hat uçuşları da bölgeler arasında yaygın olarak kullanılır.

## Ne zaman gidilmeli?

Kosta Rika'da kuru ve yağışlı dönemler bölgeye göre farklılık gösterir. Kuru dönem plaj ve açık hava etkinlikleri için daha uygundur. Yağışlı dönem ise ormanın en yeşil olduğu, ziyaretçinin daha az olduğu zamandır; yağmur genellikle günün belirli saatlerinde yoğunlaşır. Gideceğiniz bölgenin güncel iklim bilgisini kontrol edin.

## Konaklama

Ormanın içinde ahşap bungalovlar, volkan manzaralı butik oteller ve okyanus kıyısında küçük tatil köyleri balayı çiftleri için romantik seçenekler sunar. Doğaya duyarlı ve sürdürülebilirlik odaklı işletmeler ülkede oldukça yaygındır.

## Kaç gün ve kimlere uygun?

Uzun yolculuk nedeniyle en az on gün ayırmak, iki üç farklı bölgeyi rahatça görmeyi sağlar. Kosta Rika; doğayı, hayvanları ve hafif macerayı seven, şehir turları yerine açık havada vakit geçirmek isteyen çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Kosta Rika'da hangi bölgeler görülmeli?", a: "Bir volkan bölgesi, bir bulut ormanı ve bir kıyı bölgesinden oluşan rota dengeli bir deneyim sunar." },
      { q: "Kosta Rika balayı için güvenli mi?", a: "Genel olarak turistik bölgeler popülerdir, ancak güncel güvenlik bilgilerini resmi kaynaklardan kontrol edin." },
      { q: "Yağışlı mevsimde gidilir mi?", a: "Gidilebilir. Doğa daha yeşil, ziyaretçi daha azdır; ancak bazı aktiviteler hava koşullarından etkilenebilir." },
    ],
    services: SERVIS,
    related: ["peru-machu-picchu-balayi", "safari-balayi-kenya-tanzanya", "balayinda-yapilacak-aktiviteler"],
  },
  {
    slug: "kanada-balayi",
    title: "Kanada Balayı Rehberi: Rocky Dağları, Göller ve Şehirler",
    metaTitle: "Kanada Balayı: Rocky Dağları, Göller, Vancouver ve Quebec",
    description: "Kanada'da balayı için Rocky Dağları'nın turkuaz gölleri, Vancouver, Toronto ve Niagara, Montreal ve Quebec rotaları, mevsimler, ulaşım ve süre önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["kanada balayı", "rocky dağları balayı", "niagara balayı", "quebec balayı", "kuzey amerika balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Turkuaz göller, karlı zirveler ve Avrupa havasındaki şehirler.",
    body: `Kanada, geniş doğası, karlı dağları, turkuaz renkli gölleri ve modern şehirleriyle hem doğa hem şehir tatilini bir arada isteyen çiftler için etkileyici bir balayı rotası sunar. Ülkenin büyüklüğü nedeniyle tüm Kanada'yı tek bir tatilde görmek mümkün değildir; batı ya da doğu kıyısından birini seçmek daha keyifli bir plan sağlar.

## Batı Kanada rotası

Batıda Vancouver, okyanus ve dağların buluştuğu yeşil bir şehirdir. Buradan Rocky Dağları'na uzanan rotada, buzul gölleri, çam ormanları ve dağ kasabaları yer alır. Turkuaz renkli dağ gölleri kıyısında yürüyüş, kano ve manzaralı tren ya da karayolu yolculukları bu rotanın en romantik anlarıdır.

## Doğu Kanada rotası

Doğuda Toronto'dan başlayan rota, Niagara Şelalesi'ni görmeyi de kolaylaştırır. Ardından Fransızca konuşulan Montreal ve Quebec şehirlerine geçilebilir. Quebec'in surlarla çevrili eski şehri, taş sokakları ve kafeleriyle Avrupa havası taşır ve özellikle sonbaharda ve kışın çok romantiktir.

## Ne zaman gidilmeli?

Yaz ayları dağ yürüyüşleri ve göller için en uygun dönemdir. Sonbaharda doğu Kanada'nın ormanları kırmızı ve sarı tonlarına bürünür. Kış ise kayak ve kar etkinlikleri sevenler için idealdir, ancak bazı dağ yolları ve aktiviteler kapanabilir. Kanada'da kışlar oldukça soğuk olabilir; buna uygun hazırlık yapın.

## Ulaşım

Şehirler arası mesafeler uzundur. Batı ve doğu arasında iç hat uçuşu kullanmak zaman kazandırır. Rocky Dağları'nda araç kiralamak, manzaralı yollarda istediğiniz yerde durmanızı sağlar. Doğuda şehirler arası trenler de rahat bir seçenektir.

## Neler yapılır?

- Dağ göllerinde kano ve kıyı yürüyüşü
- Niagara Şelalesi'ni tekneyle yakından görmek
- Quebec'in eski şehrinde akşam yürüyüşü
- Manzaralı tren yolculuğu
- Kışın kayak ya da kızak turu
- Vahşi yaşam gözlemi için rehberli turlar

## Kaç gün ve kimlere uygun?

Tek bir bölgeye odaklanan rota için on gün civarı yeterlidir. Kanada; doğa ile şehir hayatını dengelemek isteyen, aktif bir tatili seven ve uzun uçuşları göze alabilen çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Kanada'da batı mı doğu mu?", a: "Doğa ve dağ isteyenler için batı, şehir ve tarih isteyenler için doğu daha uygundur." },
      { q: "Kanada balayı için en iyi mevsim hangisi?", a: "Yaz doğa için, sonbahar renkler için, kış kar etkinlikleri için uygundur." },
      { q: "Kanada'da kaç gün kalınmalı?", a: "Tek bölgeye odaklanan bir rota için on gün civarı önerilir." },
    ],
    services: SERVIS,
    related: ["new-york-balayi", "izlanda-balayi", "isvicre-balayi"],
  },
  {
    slug: "avustralya-balayi",
    title: "Avustralya Balayı Rehberi: Sidney, Resif ve Kıyılar",
    metaTitle: "Avustralya Balayı: Sidney, Büyük Set Resifi ve Kıyı Yolları",
    description: "Avustralya'da balayı için Sidney, Melbourne, Büyük Set Resifi, kıyı yolları ve adalar, mevsimlerin tersine işlediği iklim, uzun uçuş hazırlığı ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["avustralya balayı", "sidney balayı", "büyük set resifi", "uzak balayı", "okyanus balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Dünyanın öbür ucunda: şehir, resif ve okyanus bir arada.",
    body: `Avustralya, uzaklığı nedeniyle çoğu çift için bir ömür boyu hatırlanacak bir balayı hayalidir. Modern şehirler, uçsuz bucaksız sahiller, dünyanın en büyük mercan resif sistemlerinden biri ve kendine özgü vahşi yaşamıyla geniş bir deneyim sunar. Uzun uçuşlar ve saat farkı nedeniyle rotayı sade tutmak ve yeterli zaman ayırmak önemlidir.

## Öne çıkan duraklar

- **Sidney:** Liman manzarası, opera binası, plajları ve kıyı yürüyüş yollarıyla rotanın klasik başlangıcı.
- **Melbourne:** Kafe kültürü, sanat sokakları ve yakınındaki kıyı yollarıyla şehir keyfi.
- **Büyük Set Resifi:** Şnorkel, dalış ve tekne turlarıyla mercan dünyasını keşfetmek.
- **Tropikal adalar:** Resif çevresindeki adalarda sakin, romantik konaklamalar.

## Mevsimler

Avustralya güney yarımkürede olduğu için mevsimler Türkiye'nin tersidir. Bizim kış aylarımız orada yazdır. Kuzeydeki tropikal bölgelerde yağışlı ve kuru dönemler belirgindir; resif turları ve deniz aktiviteleri için gideceğiniz bölgenin güncel mevsim bilgisini kontrol edin. Güneş ışınları güçlü olabilir; güneşten korunmaya özen gösterin.

## Uzun uçuşa hazırlık

Türkiye'den Avustralya'ya yolculuk genellikle aktarmalı ve uzundur. Aktarma noktasında bir iki gece mola vermek, yolculuğu bölerek yorgunluğu azaltır. Varışta ilk günü hafif programla geçirmek saat farkına uyumu kolaylaştırır. Uzun uçuşlarda bol su içmek ve ara ara hareket etmek faydalıdır.

## Ulaşım

Ülke çok büyük olduğundan şehirler ve bölgeler arası geçişlerde iç hat uçuşları zaman kazandırır. Kıyı yollarında araç kiralamak ise manzaralı duraklarda esneklik sağlar. Avustralya'da trafik soldan akar; araç kiralayacaksanız buna göre hazırlıklı olun.

## Neler yapılır?

- Liman turunda gün batımı
- Kıyı yolunda manzaralı sürüş
- Resifte şnorkel ya da tekne turu
- Yerel hayvanları korunan alanlarda görmek
- Bağ ve çiftlik bölgelerinde gastronomi turu
- Sahil kasabalarında sörf dersi

## Kaç gün ve kimlere uygun?

Uzun yolculuk nedeniyle en az iki hafta ayırmak önerilir. Avustralya; aktif, açık havayı ve okyanusu seven, uzun yolculuğu göze alabilen ve balayını büyük bir macera olarak yaşamak isteyen çiftler için uygundur. Yeni Zelanda ile birleştirilen rotalar da sık tercih edilir.

${NOT_YD}`,
    faq: [
      { q: "Avustralya balayı için kaç gün gerekir?", a: "Uzun uçuşlar nedeniyle en az iki hafta önerilir." },
      { q: "Avustralya'da mevsimler nasıl?", a: "Güney yarımkürede olduğu için Türkiye'nin tersidir." },
      { q: "Avustralya ile Yeni Zelanda birlikte gezilir mi?", a: "Evet, iki ülkeyi birleştiren rotalar yaygındır ancak daha uzun süre gerektirir." },
    ],
    services: SERVIS,
    related: ["yeni-zelanda-balayi", "bali-balayi", "maldivler-balayi"],
  },
  {
    slug: "yeni-zelanda-balayi",
    title: "Yeni Zelanda Balayı Rehberi: Fiyortlar, Göller ve Dağlar",
    metaTitle: "Yeni Zelanda Balayı: Kuzey ve Güney Ada Rotası",
    description: "Yeni Zelanda'da balayı için Kuzey ve Güney Ada rotaları, fiyortlar, dağ gölleri, kaplıcalar, karavan ve araçla gezi, mevsimler ve macera aktiviteleri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["yeni zelanda balayı", "güney ada rotası", "karavan balayı", "doğa balayı", "macera balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Masal gibi manzaralar arasında karavanla ya da araçla bir doğa balayı.",
    body: `Yeni Zelanda, karlı dağları, fiyortları, yemyeşil tepeleri ve kristal berraklığındaki gölleriyle dünyanın en etkileyici doğa rotalarından biridir. Kuzey ve Güney Ada olmak üzere iki ana adadan oluşur. Uzak bir yolculuk gerektirse de doğayı seven çiftler için balayının her gününü bir kartpostala dönüştürür.

## Kuzey Ada

- **Şehirler:** Liman şehri Auckland ve kültür başkenti Wellington.
- **Jeotermal bölgeler:** Kaplıcalar, sıcak su kaynakları ve volkanik manzaralar.
- **Sahiller:** Plajlar, adalar ve tekne turları.
- **Maori kültürü:** Yerli kültürü tanıtan geleneksel gösteriler ve köyler.

## Güney Ada

- **Fiyortlar:** Dik kayalıklar ve şelaleler arasında tekne turu.
- **Dağ gölleri:** Turkuaz renkli göller ve göl kenarı kasabalar.
- **Buzullar:** Rehberli buzul yürüyüşleri ve manzaralı uçuşlar.
- **Macera merkezleri:** Jet bot, paraşüt ve yürüyüş parkurlarıyla ünlü kasabalar.

## Araçla ve karavanla gezi

Yeni Zelanda, araçla gezmek için en keyifli ülkelerden biridir. Karavan kiralamak, göl kenarında uyanmak ve rotayı özgürce belirlemek isteyen çiftler için romantik bir seçenektir. Yollar manzaralı ama dar ve virajlı olabilir; mesafeleri planlarken yolculuk sürelerini cömert hesaplayın. Trafik soldan akar.

## Ne zaman gidilmeli?

Yeni Zelanda güney yarımkürede olduğu için mevsimler Türkiye'nin tersidir. Yaz ayları yürüyüş ve göller için, kış ayları ise kayak için uygundur. Dağlarda hava hızlı değişebilir; her mevsimde katmanlı kıyafet ve yağmurluk bulundurun.

## Neler yapılır?

- Fiyortta tekne turu
- Jeotermal kaplıcada dinlenme
- Göl kenarında gün doğumu
- Rehberli buzul yürüyüşü
- Bağ bölgelerinde gastronomi turu
- Kısa ya da çok günlük yürüyüş parkurları

## Kaç gün ve kimlere uygun?

İki adayı da görmek için en az iki üç hafta gerekir. Daha kısa bir sürede tek adaya odaklanmak daha dinlendirici olur. Yeni Zelanda; doğayı, yürüyüşü ve özgürce yol almayı seven, uzun uçuşu göze alabilen çiftler için idealdir.

${NOT_YD}`,
    faq: [
      { q: "Yeni Zelanda'da hangi ada seçilmeli?", a: "Dağ ve fiyort manzarası için Güney Ada, kültür ve kaplıcalar için Kuzey Ada öne çıkar." },
      { q: "Karavanla balayı nasıl olur?", a: "Özgür ve romantik bir deneyim sunar. Kamp alanlarını önceden araştırın." },
      { q: "Yeni Zelanda için kaç gün gerekir?", a: "İki ada için en az iki üç hafta önerilir." },
    ],
    services: SERVIS,
    related: ["avustralya-balayi", "norvec-fiyortlari-balayi", "isvicre-balayi"],
  },
  {
    slug: "umman-balayi",
    title: "Umman Balayı Rehberi: Maskat, Çöl ve Fiyortlar",
    metaTitle: "Umman Balayı: Maskat, Çöl Kampı, Vadiler ve Sahiller",
    description: "Umman'da balayı için Maskat, çölde kamp, vadilerde yüzme, dağ köyleri ve Müsendem fiyortları, mevsimler, kültürel kurallar ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["umman balayı", "maskat balayı", "çöl balayı", "orta doğu balayı", "sakin balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Çöl, dağ ve denizin bir arada olduğu sakin ve otantik bir balayı.",
    body: `Umman, Arap Yarımadası'nın sakin ve otantik yüzünü gösteren bir ülkedir. Yüksek binalar yerine geleneksel mimari, kalabalık yerine sessiz çöller, vadiler ve sakin sahiller sunar. Çölde yıldızların altında bir gece, vadilerin berrak sularında yüzmek ve sahilde gün batımı izlemek, Umman balayının en unutulmaz anlarıdır.

## Öne çıkan duraklar

- **Maskat:** Beyaz yapıları, büyük camisi, çarşısı ve sahil yolu ile sakin bir başkent.
- **Çöl:** Kum tepeleri arasında kamplarda konaklama ve gün batımı turları.
- **Vadiler:** Berrak su havuzları, palmiye bahçeleri ve yürüyüş parkurları.
- **Dağ köyleri:** Teraslı bahçeler ve serin havasıyla eski köyler.
- **Müsendem:** Kuzeyde, dik kayalıkların denizle buluştuğu fiyort benzeri koylar.

## Ne zaman gidilmeli?

Umman'da yaz ayları çok sıcak geçer. Sonbaharın sonundan ilkbahar başına kadar olan dönem, çöl ve vadi gezileri için daha uygundur. Güneyde ise farklı bir iklim görülür ve bazı aylarda bölge yeşillenir. Gideceğiniz bölgenin güncel iklim bilgisini kontrol edin.

## Ulaşım

Ülke içinde gezmek için araç kiralamak en yaygın yoldur. Çöl ve bazı dağ yolları için dört çeker araç gerekebilir; bu bölgelerde rehberli turlar daha güvenli bir seçenektir. Maskat'tan yapılan günübirlik turlar da vadiler ve tarihi kasabalar için pratiktir.

## Kültürel kurallar

Umman muhafazakâr bir ülkedir. Şehirde ve özellikle dini mekânlarda omuzları ve dizleri kapatan kıyafetler tercih edin. Camileri ziyaret ederken kadınların başlarını örtmesi beklenir. Yerel halkın fotoğrafını çekmeden önce izin isteyin. Ramazan ayında gündüz kamusal alanda yemek ve içmek konusunda yerel kurallara dikkat edin.

## Neler yapılır?

- Çöl kampında yıldız gözlemi
- Vadilerde yüzme ve yürüyüş
- Tarihi kalelerin ve çarşıların gezilmesi
- Müsendem'de geleneksel teknelerle tur
- Sahilde deniz kaplumbağası gözlemi için rehberli turlar
- Geleneksel Umman mutfağını tatmak

## Kaç gün ve kimlere uygun?

Bir hafta ile on gün arası bir süre; Maskat, çöl ve vadileri görmek için yeterlidir. Umman; kalabalıktan uzak, doğayla iç içe ve kültürel bir tatil isteyen, sakinliği seven çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Umman balayı için uygun mu?", a: "Sakin, doğa ve kültür odaklı bir tatil isteyen çiftler için uygundur." },
      { q: "Umman'a ne zaman gidilir?", a: "Sonbahar sonundan ilkbahar başına kadar olan dönem daha serindir." },
      { q: "Umman'da kıyafet kuralları var mı?", a: "Muhafazakâr bir ülke olduğu için kapalı kıyafetler tercih edilmelidir." },
    ],
    services: SERVIS,
    related: ["dubai-balayi", "urdun-petra-balayi", "fas-balayi"],
  },
  {
    slug: "kambocya-angkor-balayi",
    title: "Kamboçya Balayı Rehberi: Angkor Tapınakları ve Kıyılar",
    metaTitle: "Kamboçya Balayı: Angkor Wat, Siem Reap ve Adalar",
    description: "Kamboçya'da balayı için Angkor tapınakları ve Siem Reap, başkent Phnom Penh, güney adaları, Vietnam ya da Tayland ile birleşik rota, mevsimler ve kültürel kurallar.",
    audience: "cift",
    topic: "balayi",
    keywords: ["kamboçya balayı", "angkor wat balayı", "siem reap", "güneydoğu asya balayı", "tapınak balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Gün doğumunda Angkor tapınakları ve sakin adalarda bir Asya balayı.",
    body: `Kamboçya, dünyanın en büyük dini yapı topluluklarından biri olan Angkor tapınaklarıyla tanınır. Ormanın içinden yükselen taş kuleler, ağaç köklerinin sardığı tapınaklar ve gün doğumunun ilk ışıklarıyla aydınlanan siluetler, balayına mistik bir atmosfer katar. Ülke, Vietnam ya da Tayland ile birleştirilen Güneydoğu Asya rotalarında da sıkça yer alır.

## Angkor ve Siem Reap

Angkor tapınaklarına en yakın şehir Siem Reap'tir. Tapınakları görmek için genellikle birkaç günlük giriş bileti alınır. Gün doğumunu ana tapınağın önünde izlemek en popüler deneyimdir; bu yüzden erken saatlerde kalabalık olabilir. Daha sakin tapınakları öğle saatlerinde ya da ana rotanın dışındaki yapılarda keşfedebilirsiniz. Bisikletle ya da yerel araçlarla tapınaklar arasında dolaşmak keyiflidir.

## Phnom Penh

Başkent Phnom Penh, nehir kıyısındaki yürüyüş yolu, kraliyet sarayı ve pazarlarıyla ülkenin hareketli yüzünü gösterir. Ülkenin yakın tarihine dair müzeler de burada bulunur; bu ziyaretler duygusal olarak ağır olabilir, programınıza göre karar verin.

## Güney kıyıları ve adalar

Güneydeki adalar, beyaz kumlu plajları ve sakin bungalovlarıyla tapınak gezisinin ardından dinlenmek için uygundur. Bazı adalar oldukça basit tesislere sahip olabilir; konaklama seçiminizi önceden araştırın.

## Ne zaman gidilmeli?

Kamboçya'da kuru ve yağışlı dönemler belirgindir. Kuru dönem tapınak gezileri için daha konforludur, ancak bazı aylar çok sıcak olabilir. Yağışlı dönemde ormanlar yeşillenir ve ziyaretçi sayısı azalır. Gitmeden önce güncel iklim bilgilerini kontrol edin.

## Kültürel kurallar

Tapınaklar kutsal mekânlardır; omuzları ve dizleri kapatan kıyafetler giyin. Rahiplere saygı gösterin ve fotoğraf çekmeden önce izin isteyin. Tapınak yapılarına tırmanmak ya da taşlara dokunmak konusunda alandaki kurallara uyun.

## Kaç gün ve kimlere uygun?

Angkor için üç dört gün, adalarla birlikte bir hafta ile on gün arası yeterlidir. Kamboçya; tarihi, kültürü ve egzotik atmosferi seven, lüksten çok otantik deneyim arayan çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Angkor için kaç gün gerekir?", a: "Ana tapınakları görmek için üç dört gün önerilir." },
      { q: "Kamboçya Vietnam ile birlikte gezilir mi?", a: "Evet, iki ülkeyi birleştiren rotalar yaygındır." },
      { q: "Tapınaklarda kıyafet kuralı var mı?", a: "Omuzları ve dizleri kapatan kıyafetler giyilmelidir." },
    ],
    services: SERVIS,
    related: ["vietnam-balayi", "tayland-balayi", "sri-lanka-balayi"],
  },
  {
    slug: "finlandiya-laponya-balayi",
    title: "Finlandiya Laponya Balayı: Kuzey Işıkları ve Cam İglu",
    metaTitle: "Laponya Balayı: Kuzey Işıkları, Cam İglu ve Kış Masalı",
    description: "Finlandiya Laponya'da balayı için kuzey ışıkları, cam iglu ve kar evleri, köpek ve geyik kızağı, sauna kültürü, kışlık kıyafet hazırlığı ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["laponya balayı", "kuzey ışıkları balayı", "cam iglu", "finlandiya balayı", "kış balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kuzey ışıklarının altında, karlar içinde bir kış masalı balayı.",
    body: `Finlandiya'nın kuzeyindeki Laponya, karla kaplı ormanları, donmuş gölleri ve gökyüzünde dans eden kuzey ışıklarıyla kış balayının en romantik rotalarından biridir. Cam tavanlı bir iglu içinden yıldızları ve kuzey ışıklarını izlemek, birçok çiftin hayalini kurduğu bir deneyimdir. Kış masalı gibi bir balayı isteyenler için ideal bir seçimdir.

## Kuzey ışıkları

Kuzey ışıkları, karanlık ve açık havada görülme ihtimali artan doğal bir olaydır. Görülmeleri garanti değildir; hava durumu ve güneş aktivitesine bağlıdır. Şehir ışıklarından uzak konaklamalar ve birkaç gece kalmak şansınızı artırır. Bazı konaklama yerleri ışıklar göründüğünde misafirlerini uyaran sistemler sunar.

## Cam iglu ve kar evleri

Cam tavanlı igluler, sıcak yataklarınızdan gökyüzünü izlemenizi sağlar. Kardan ve buzdan yapılan otellerde bir gece geçirmek de farklı bir deneyimdir; bu odalar soğuk olduğundan genellikle özel uyku tulumları sağlanır. Konaklama seçeneklerini ve kontenjanları önceden araştırın; popüler dönemlerde hızla dolarlar.

## Kış aktiviteleri

- Köpek kızağı turu
- Geyik kızağı ve geyik çiftliği ziyareti
- Kar motoru safarisi
- Kar ayakkabısıyla orman yürüyüşü
- Donmuş gölde rehberli etkinlikler
- Geleneksel Fin saunası ve ardından karda serinleme

## Kıyafet hazırlığı

Laponya'da kış ayları çok soğuk olabilir. Katmanlı giyinmek en önemli kuraldır: ter emen bir iç katman, sıcak tutan bir orta katman ve rüzgâr ile su geçirmeyen bir dış katman. Termal çorap, bere, eldiven ve boyunluk vazgeçilmezdir. Birçok tur şirketi aktiviteler için kışlık tulum ve bot sağlar; rezervasyon yaparken sorun.

## Ne zaman gidilmeli?

Kuzey ışıklarını görmek için karanlık gecelerin uzun olduğu sonbahar sonu ile ilkbahar başı arası tercih edilir. Kar etkinlikleri için kış ayları idealdir. Yazın ise güneşin neredeyse hiç batmadığı gece yarısı güneşi dönemi yaşanır; bu da farklı bir romantik deneyimdir.

## Kaç gün ve kimlere uygun?

Kuzey ışıklarını görme şansını artırmak için en az dört beş gece kalmak önerilir. Laponya; soğuğu seven, kış aktivitelerinden keyif alan ve doğanın büyüsünü yaşamak isteyen çiftler için uygundur. Başkent Helsinki ile birleştirilen rotalar da sık tercih edilir.

${NOT_YD}`,
    faq: [
      { q: "Kuzey ışıkları kesin görülür mü?", a: "Garanti değildir; hava durumu ve güneş aktivitesine bağlıdır. Birkaç gece kalmak şansı artırır." },
      { q: "Laponya'ya ne zaman gidilir?", a: "Kuzey ışıkları için sonbahar sonu ile ilkbahar başı arası tercih edilir." },
      { q: "Cam igluda soğuk olur mu?", a: "Cam igluler genellikle ısıtmalıdır. Kar ve buz otelleri ise soğuktur ve özel uyku tulumları sağlanır." },
    ],
    services: SERVIS,
    related: ["izlanda-balayi", "norvec-fiyortlari-balayi", "kis-balayi-fikirleri"],
  },
  {
    slug: "cirali-ve-olimpos-balayi",
    title: "Çıralı ve Olimpos Balayı: Doğa, Antik Kent ve Deniz",
    metaTitle: "Çıralı ve Olimpos Balayı: Sakin Koy, Antik Kent ve Yanartaş",
    description: "Çıralı ve Olimpos'ta balayı için sakin sahil, antik kent kalıntıları, Yanartaş gece yürüyüşü, ağaç evler ve butik pansiyonlar, kaplumbağa koruma kuralları ve mevsimler.",
    audience: "cift",
    topic: "balayi",
    keywords: ["çıralı balayı", "olimpos balayı", "antalya sakin balayı", "yanartaş", "doğa balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Portakal bahçeleri, antik kalıntılar ve sakin bir koyda doğa balayı.",
    body: `Antalya'nın batısındaki Çıralı ve Olimpos, büyük otellerin yerine butik pansiyonlar, portakal bahçeleri ve ağaçların gölgesinde antik kalıntılarla dolu, sakin bir doğa rotasıdır. Kalabalıktan uzak, denizle ve ormanla iç içe bir balayı isteyen çiftler için ideal bir seçimdir. Kısa mesafede deniz, dağ ve tarihin bir arada olması bölgenin en büyük güzelliğidir.

## Çıralı

Çıralı, uzun ve sakin bir çakıllı plajı olan küçük bir köydür. Plaja paralel uzanan bahçeler içindeki pansiyonlar ve bungalovlar, sakin bir atmosfer sunar. Bölge, deniz kaplumbağalarının yumurtlama alanlarından biridir; bu nedenle plaj kullanımıyla ilgili koruma kurallarına uyulması önemlidir. Geceleri plajda ışık kullanmamak ve yuvalama alanlarına zarar vermemek gerekir.

## Olimpos antik kenti

Çıralı'dan sahil boyunca yürüyerek ulaşabileceğiniz Olimpos antik kenti, bir dere vadisinde, ağaçların arasına gizlenmiş kalıntılarıyla romantik bir keşif imkânı sunar. Antik yapılar arasında yürüyüp ardından denize girmek, bu rotaya özgü bir deneyimdir. Olimpos tarafı ağaç evleri ve genç atmosferiyle bilinir.

## Yanartaş

Çıralı'nın yakınındaki dağ yamacında, kayaların arasından doğal gazla yanan alevler bulunur. Yanartaş'a akşamüstü çıkıp karanlıkta alevleri izlemek, bölgenin en büyülü anlarındandır. Patika taşlık ve dik olabilir; rahat ayakkabı ve el feneri yanınızda olsun.

## Neler yapılır?

- Antik kent ve sahil yürüyüşü
- Yanartaş gece yürüyüşü
- Likya Yolu'nun bölgedeki bölümlerinde kısa yürüyüşler
- Tekne turuyla yakın koylara gitmek
- Portakal bahçeleri arasında bisiklet
- Yakındaki teleferikle dağ manzarası

## Ne zaman gidilmeli?

Bahar ve sonbahar ayları hem yürüyüş hem deniz için idealdir. Yaz aylarında deniz keyifli, ancak hava sıcaktır. Kış aylarında bazı pansiyonlar kapalı olabilir; konaklama seçeneklerini önceden kontrol edin.

## Kimlere uygun?

Çıralı ve Olimpos; her şey dahil otel konforu yerine doğa, sükûnet ve sade bir yaşam isteyen çiftler için uygundur. Gece hayatı sınırlıdır; akşamlar genellikle bahçede yemek, yıldız izlemek ve sohbetle geçer. Üç beş gün, bölgeyi rahatça keşfetmek için yeterlidir.

> **Not:** Koruma alanları ve antik kentlerdeki ziyaret kuralları, giriş saatleri ve ücretler dönemsel olarak değişebilir; gitmeden önce resmi kaynaklardan güncel bilgiyi kontrol edin.`,
    faq: [
      { q: "Çıralı mı Olimpos mu?", a: "Çıralı daha sakin ve aile pansiyonları ağırlıklı, Olimpos ise ağaç evleri ve daha hareketli atmosferiyle bilinir." },
      { q: "Yanartaş'a ne zaman çıkılır?", a: "Alevler en iyi karanlıkta görünür; akşamüstü çıkmak önerilir." },
      { q: "Çıralı'da kaç gün kalınmalı?", a: "Üç beş gün bölgeyi rahatça keşfetmek için yeterlidir." },
    ],
    services: SERVIS,
    related: ["antalya-balayi", "kas-ve-kalkan-balayi", "yurt-ici-balayi-rotalari"],
  },
  {
    slug: "sile-ve-agva-balayi",
    title: "Şile ve Ağva Balayı: İstanbul'a Yakın Doğa Kaçamağı",
    metaTitle: "Şile ve Ağva Balayı: Nehir Kıyısı, Orman ve Karadeniz",
    description: "Şile ve Ağva'da balayı için nehir kıyısı butik oteller, Karadeniz sahilleri, orman yürüyüşleri, kano ve tekne turları, mini balayı ve hafta sonu kaçamağı önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["ağva balayı", "şile balayı", "istanbul yakın balayı", "mini balayı", "nehir kenarı otel"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "İstanbul'un hemen yanı başında, nehir ve orman arasında sakin bir kaçış.",
    body: `Şile ve Ağva, İstanbul'a kısa bir yolculuk mesafesinde, Karadeniz kıyısında yer alan iki sakin sahil kasabasıdır. Ağva, iki derenin denizle buluştuğu yeşil doğasıyla, Şile ise feneri, kalesi ve geniş plajlarıyla bilinir. Düğünden sonra uzun bir yolculuk yapmak istemeyen, mini balayı ya da hafta sonu kaçamağı arayan çiftler için ideal bir seçenektir.

## Ağva

Ağva'nın en büyük özelliği, ormanın içinden geçerek denize dökülen dereleridir. Dere kenarındaki butik oteller ve bungalovlar, nehir manzarası eşliğinde sakin bir konaklama sunar. Sabah kahvaltısını dere kenarında yapmak, kano ile derede kürek çekmek ve ormanda yürüyüş yapmak Ağva'nın en romantik anlarıdır.

## Şile

Şile, tarihi deniz feneri, kalesi ve uzun kumsallarıyla öne çıkar. Yaz aylarında plajları canlıdır. Kasabanın el dokuması bezi ve yerel ürünleri, küçük hediyelik alışverişleri için güzel seçenekler sunar. Gün batımında fenerin çevresinde yürüyüş yapmak romantik bir akşam planıdır.

## Neler yapılır?

- Derede kano ya da tekne turu
- Orman yürüyüşleri
- Karadeniz kıyısında gün batımı
- Balık restoranlarında akşam yemeği
- Şile feneri ve kale çevresinde yürüyüş
- Yakındaki şelalelere günübirlik gezi

## Ne zaman gidilmeli?

Yaz ayları deniz için uygundur, ancak Karadeniz'in dalgaları ve akıntıları zaman zaman güçlü olabilir; yalnızca izin verilen ve cankurtaran bulunan alanlarda denize girin ve uyarı bayraklarına dikkat edin. İlkbahar ve sonbahar ise yeşil doğa ve sakinlik için idealdir. Kış aylarında şömineli bungalovlarda romantik bir kaçamak yapılabilir.

## Ulaşım

İstanbul'dan özel araçla ulaşım kolaydır. Hafta sonları ve tatillerde trafik yoğun olabileceği için yolculuğu erken saatlere planlamak zaman kazandırır. Toplu taşıma seçenekleri de bulunur ancak bölge içinde araç esneklik sağlar.

## Kimlere uygun?

Şile ve Ağva; mini balayı yapmak isteyen, iş nedeniyle uzun izin alamayan ya da uzun bir yurt dışı balayından önce kısa bir dinlenme arayan çiftler için uygundur. İki üç günlük bir kaçamak, düğün yorgunluğunu atmak için yeterlidir.`,
    faq: [
      { q: "Ağva'da kaç gün kalınır?", a: "İki üç gün sakin bir kaçamak için yeterlidir." },
      { q: "Şile'de deniz güvenli mi?", a: "Karadeniz'de akıntılar güçlü olabilir. Yalnızca cankurtaran bulunan alanlarda ve uyarılara dikkat ederek denize girin." },
      { q: "Kışın Ağva'ya gidilir mi?", a: "Evet. Şömineli bungalovlarda romantik bir kış kaçamağı yapılabilir." },
    ],
    services: SERVIS,
    related: ["mini-balayi", "istanbul-balayi", "sapanca-balayi"],
  },
  {
    slug: "gaziantep-ve-halfeti-balayi",
    title: "Gaziantep ve Halfeti Balayı: Lezzet ve Fırat Kıyısı",
    metaTitle: "Gaziantep ve Halfeti Balayı: Gastronomi ve Fırat Turu",
    description: "Gaziantep ve Halfeti'de balayı için gastronomi rotası, tarihi çarşılar ve hanlar, mozaik müzesi, Fırat üzerinde tekne turu, butik konaklama ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["gaziantep balayı", "halfeti balayı", "gastronomi balayı", "güneydoğu balayı", "fırat tekne turu"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Lezzetin başkentinden Fırat'ın sularına uzanan kültür ve gastronomi balayı.",
    body: `Gaziantep, zengin mutfağı, tarihi çarşıları ve müzeleriyle Türkiye'nin en önemli gastronomi şehirlerinden biridir. Yakınındaki Halfeti ise sular altında kalan eski köyü, Fırat'ın üzerinde süzülen tekneleri ve sakin atmosferiyle romantik bir duraktır. Plaj yerine lezzet, tarih ve kültür odaklı bir balayı isteyen çiftler için özgün bir rotadır.

## Gaziantep'te lezzet rotası

Gaziantep'te güne katmer ve yöresel bir kahvaltıyla başlamak gelenektir. Gün içinde kebapçılar, lahmacun ve beyran gibi yöresel yemekler ile fıstıklı tatlılar rotanın vazgeçilmezidir. Tarihi bakırcılar çarşısı ve hanlarda dolaşırken menengiç kahvesi içmek de şehrin keyifli ritüellerindendir. Lezzet turlarına katılmak, yerel mutfağı derinlemesine tanımanıza yardımcı olur.

## Tarih ve müzeler

Şehirdeki mozaik müzesi, antik dönemden kalma etkileyici mozaikleriyle dünya çapında tanınır. Gaziantep Kalesi, tarihi konaklar ve hanlar da gezilmesi gereken yerler arasındadır. Restore edilmiş taş konaklarda butik otellerde kalmak, şehrin ruhunu yaşamanın en güzel yoludur.

## Halfeti

Gaziantep'e yakın mesafedeki Halfeti, baraj suları altında kalan eski köyü ve Fırat üzerindeki tekne turlarıyla bilinir. Tekneyle sular altındaki yapıların yanından geçmek ve vadinin içindeki Rumkale'yi görmek unutulmaz bir deneyimdir. Halfeti'nin kendine özgü koyu renkli gülü de bölgenin simgelerinden biridir.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar ayları gezi için en uygun dönemdir. Yaz ayları bölgede çok sıcak geçer; bu dönemde günün serin saatlerinde gezmek gerekir. Kış ayları ise gastronomi rotası için hâlâ keyiflidir.

## Rota önerisi

Gaziantep'te iki üç gün geçirdikten sonra Halfeti'ye günübirlik ya da bir gecelik bir gezi planlayabilirsiniz. Rotayı Şanlıurfa ve Mardin ile birleştirmek, Güneydoğu'nun kültürel zenginliğini daha geniş bir şekilde keşfetmenizi sağlar. Mardin için ayrı rehberimize göz atabilirsiniz.

## Kimlere uygun?

Gaziantep ve Halfeti; yemek yemeyi, yeni tatlar keşfetmeyi, tarihi şehirlerde yürümeyi ve kültürel deneyimleri seven çiftler için idealdir. Dört beş günlük bir rota, şehir ve çevresini rahatça görmek için yeterlidir.`,
    faq: [
      { q: "Gaziantep'te kaç gün kalınmalı?", a: "Şehir ve Halfeti için dört beş gün yeterlidir." },
      { q: "Halfeti'ye nasıl gidilir?", a: "Gaziantep'ten karayoluyla ulaşılabilir; günübirlik turlar da düzenlenir." },
      { q: "Gaziantep balayı için uygun mu?", a: "Gastronomi ve kültür seven çiftler için çok uygundur." },
    ],
    services: SERVIS,
    related: ["mardin-balayi", "katmer-tarifi", "menengic-kahvesi-nasil-yapilir"],
  },
  {
    slug: "koycegiz-ve-dalyan-balayi",
    title: "Köyceğiz ve Dalyan Balayı: Göl, Kanal ve Plaj",
    metaTitle: "Köyceğiz ve Dalyan Balayı: Kaya Mezarları, Çamur Banyosu ve Plaj",
    description: "Köyceğiz ve Dalyan'da balayı için tekneyle kanal turu, kaya mezarları, çamur banyosu ve kaplıcalar, kaplumbağa plajı kuralları, göl kenarı konaklama ve mevsimler.",
    audience: "cift",
    topic: "balayi",
    keywords: ["dalyan balayı", "köyceğiz balayı", "muğla sakin balayı", "kaya mezarları", "doğa balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Göl, sazlıklar arası kanallar ve el değmemiş bir plajda sakin bir balayı.",
    body: `Muğla'nın Köyceğiz ve Dalyan bölgesi, gölü, sazlıklar arasından denize uzanan kanalları, kayalara oyulmuş antik mezarları ve uzun kumsalıyla benzersiz bir doğa rotasıdır. Büyük tatil merkezlerinin kalabalığı yerine tekneyle süzülen sakin günler, göl kenarında gün batımları ve doğal kaplıcalar sunar. Doğa ile tarihin iç içe geçtiği romantik bir balayı için ideal bir seçimdir.

## Dalyan

Dalyan kasabası, nehir kenarındaki restoranları ve karşı kıyıdaki kayalara oyulmuş antik kral mezarlarıyla bilinir. Akşam ışıklandırmasında bu mezarlar etkileyici bir manzara oluşturur. Kasabadan kalkan teknelerle sazlıklar arasındaki kanallarda yolculuk yaparak plaja, antik kente ve kaplıcalara ulaşabilirsiniz.

## Kaplumbağa plajı

Dalyan kanalının denize ulaştığı yerdeki uzun kumsal, deniz kaplumbağalarının önemli yumurtlama alanlarından biridir. Bu nedenle plajın kullanımı koruma kurallarına tabidir; belirli saatlerde kapalı olabilir ve kumsalda şemsiye kullanımı gibi konularda sınırlamalar bulunabilir. Bu kurallara uymak, bölgenin doğal yaşamının korunmasına katkı sağlar.

## Çamur banyosu ve kaplıcalar

Bölgedeki çamur banyoları ve termal kaplıcalar, tekne turlarının popüler duraklarıdır. Çamur banyosunun ardından kaplıcada dinlenmek eğlenceli bir deneyimdir. Sağlık durumunuz nedeniyle sıcak su ve çamur uygulamalarından kaçınmanız gerekiyorsa önceden doktorunuza danışın.

## Köyceğiz

Köyceğiz, gölün kıyısındaki sakin bir kasabadır. Göl kenarındaki yürüyüş yolu, bisiklet turları ve gün batımı manzarası huzurlu bir atmosfer sunar. Göl çevresindeki şelale ve küçük köyler de günübirlik gezilere uygundur.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar ayları gezi ve tekne turları için idealdir. Yaz aylarında deniz keyiflidir ancak hava sıcak ve nemli olabilir. Akşamları göl ve nehir kenarında sivrisineğe karşı önlem almak faydalıdır.

## Kimlere uygun?

Köyceğiz ve Dalyan; doğayı, sakinliği ve tekne gezilerini seven, büyük otellerin kalabalığından uzak durmak isteyen çiftler için uygundur. Üç beş günlük bir kalış, bölgeyi rahatça keşfetmek için yeterlidir. Rotayı Fethiye, Göcek ya da Akyaka ile birleştirebilirsiniz.

> **Not:** Koruma alanlarındaki ziyaret kuralları ve plaj saatleri dönemsel olarak değişebilir; gitmeden önce resmi kaynaklardan güncel bilgiyi kontrol edin.`,
    faq: [
      { q: "Dalyan mı Köyceğiz mi?", a: "Dalyan nehir, plaj ve antik mezarlarla daha hareketli; Köyceğiz göl kenarında daha sakindir." },
      { q: "Kaplumbağa plajı her zaman açık mı?", a: "Koruma kuralları nedeniyle belirli saatlerde kapalı olabilir. Güncel saatleri kontrol edin." },
      { q: "Dalyan'da kaç gün kalınmalı?", a: "Üç beş gün bölgeyi rahatça keşfetmek için yeterlidir." },
    ],
    services: SERVIS,
    related: ["fethiye-balayi", "gocek-balayi", "akyaka-balayi"],
  },
];
