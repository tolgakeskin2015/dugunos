import type { Guide } from "./types";

/** 49. dalga: çay makinesi seçimi, kahve makinesi seçimi, yağsız fritöz seçimi, blender ve mutfak robotu seçimi, mikrodalga fırın seçimi, düğün konsepti fikirleri. */
const D = "2026-12-17";

export const EK_KIRKDOKUZ: Guide[] = [
  {
    slug: "cay-makinesi-secimi",
    title: "Çay Makinesi mi, Çaydanlık mı? Çeyiz İçin Seçim Rehberi",
    metaTitle: "Çay Makinesi mi, Çaydanlık mı? Çeyiz İçin Seçim Rehberi",
    description: "Çeyiz için çay makinesi mi, ocak üstü çaydanlık mı? Malzeme, kapasite, demleme özellikleri, kireç, temizlik ve misafir ağırlamaya uygun seçim önerileri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["çay makinesi seçimi", "çaydanlık seçimi", "çeyiz çaydanlık", "çelik çaydanlık", "çay makinesi mi çaydanlık mı"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çay makinesi ile ocak üstü çaydanlığı karşılaştırıyor; malzeme, kapasite ve bakım önerileri sunuyoruz.",
    body: `Türk evlerinde günün her saatinde demlenen çay, yeni evin de vazgeçilmez ritüelidir. Bu yüzden çaydanlık veya çay makinesi, çeyiz listelerinin en başında yer alır. Doğru seçim; kaç kişiye çay demlediğinize, mutfağınızın düzenine ve alışkanlıklarınıza bağlıdır. Çay takımları için [Çay ve kahve takımı seçimi](/rehber/cay-ve-kahve-takimi-secimi) yazımıza bakabilirsiniz.

## Ocak üstü çaydanlık

Klasik iki katlı çaydanlık, alttaki su ısıtma bölümü ve üstteki demlikten oluşur.

**Avantajları:**
- Geleneksel demleme lezzetini sevenlerin tercihidir.
- Elektrik bağlantısı gerektirmez, her ocakta kullanılabilir.
- Uzun ömürlüdür; arıza yapacak elektronik parçası yoktur.

**Dikkat edilecekler:**
- Ocağınızın türüne uygunluğu kontrol edin. İndüksiyon ocaklarda yalnızca tabanı uygun çaydanlıklar çalışır.
- Takip gerektirir; su kaynadığında ocağı kısmanız gerekir.

## Çay makinesi

Elektrikli çay makineleri suyu ısıtır, belirli bir süre demler ve çayı sıcak tutar.

**Avantajları:**
- Ocakla uğraşmadan çay demlenir; sabah aceleleri için pratiktir.
- Pek çok modelde demleme süresi ve sıcak tutma ayarı vardır.
- Bazı modellerde ayrı su ısıtıcı olarak da kullanılabilir.

**Dikkat edilecekler:**
- Tezgâhta yer kaplar.
- Elektronik parçalar zamanla arıza yapabilir; garanti ve servis koşullarını sorun.

## Malzeme seçimi

- **Paslanmaz çelik:** En yaygın ve dayanıklı seçenektir. Temizliği kolaydır.
- **Cam demlik:** Çayın rengini görmenizi sağlar, şık durur. Darbelere karşı dikkat ister.
- **Porselen demlik:** Isıyı iyi tutar, geleneksel bir görünüm sunar.
- **Emaye:** Renkli seçenekleriyle dekoratiftir; çizilmeye karşı dikkatli kullanılmalıdır.

## Kapasite

Günlük olarak iki kişiye çay demleyecekseniz orta boy bir çaydanlık yeterlidir. Kalabalık aile ziyaretleri ve misafirlik için ikinci, büyük bir çaydanlık veya semaver bulundurmak işinizi kolaylaştırır. Bkz. [Yeni evde ilk misafir ağırlama](/rehber/yeni-evde-ilk-misafir-agirlama).

## Kireç ve temizlik

- Sert suyu olan bölgelerde çaydanlıkta kireç birikir. Düzenli aralıklarla doğal yöntemlerle veya üreticinin önerdiği ürünlerle kireç temizliği yapın.
- Demliği her kullanımdan sonra durulayın; çay lekesinin birikmesini önler.
- Çay makinelerinde kireç uyarı ve temizleme programı varsa düzenli kullanın.

## Hangisini seçmeli?

| Durum | Öneri |
| --- | --- |
| Geleneksel demleme lezzeti | Ocak üstü çaydanlık |
| Yoğun sabahlar, pratiklik | Çay makinesi |
| İndüksiyon ocak | Tabanı uygun çaydanlık veya çay makinesi |
| Kalabalık misafir | Büyük çaydanlık veya semaver |

Birçok çift günlük kullanım için bir çay makinesi, misafirlik için de klasik bir çaydanlık bulundurmayı tercih eder. Diğer mutfak gereçleri için [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi) yazımıza göz atabilirsiniz.`,
    faq: [
      { q: "Çay makinesi mi çaydanlık mı daha iyi?", a: "Geleneksel lezzeti sevenler ocak üstü çaydanlığı, pratiklik isteyenler çay makinesini tercih eder. Birçok ev her ikisini de bulundurur." },
      { q: "İndüksiyon ocakta her çaydanlık kullanılır mı?", a: "Hayır. İndüksiyon ocakta yalnızca tabanı indüksiyona uygun çaydanlıklar çalışır. Satın almadan önce ürün bilgisini kontrol edin." },
      { q: "Çeyiz için hangi malzeme çaydanlık alınmalı?", a: "Paslanmaz çelik dayanıklılığı ve kolay temizliğiyle en yaygın tercihtir. Cam ve porselen demlikler ise şıklık ve ısı tutma açısından tercih edilir." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["cay-ve-kahve-takimi-secimi", "kahve-makinesi-secimi", "mutfak-ceyiz-listesi", "kucuk-ev-aletleri-listesi"],
  },
  {
    slug: "kahve-makinesi-secimi",
    title: "Kahve Makinesi Seçimi: Türk Kahvesi, Filtre ve Espresso",
    metaTitle: "Kahve Makinesi Seçimi: Türk Kahvesi, Filtre ve Espresso",
    description: "Yeni ev için kahve makinesi nasıl seçilir? Türk kahvesi makinesi, filtre kahve, espresso ve kapsül makinelerin farkları, kullanım kolaylığı, bakım ve çeyiz önerileri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["kahve makinesi seçimi", "türk kahvesi makinesi", "espresso makinesi", "filtre kahve makinesi", "çeyiz kahve makinesi"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Türk kahvesi, filtre kahve, espresso ve kapsül makinelerinin farkları; yeni ev için doğru kahve makinesi.",
    body: `Kahve, yeni evde hem sabah ritüelinin hem de misafir ağırlamanın önemli bir parçasıdır. Kız isteme töreninde ikram edilen Türk kahvesinden hafta sonu kahvaltısındaki filtre kahveye kadar her alışkanlığa uygun bir makine vardır. Önemli olan, hangi kahveyi ne sıklıkla içtiğinizi doğru belirlemektir.

## Türk kahvesi makinesi

Türk kahvesini ocakta cezvede pişirmek gelenektir; ancak elektrikli makineler kahveyi taşırmadan, köpüğünü koruyarak pişirir.

- Tek veya çoklu fincan kapasitesine bakın. Misafir ağırlamayı seviyorsanız aynı anda birden fazla fincan pişirebilen modeller pratiktir.
- Köpük ayarı ve sesli uyarı gibi özellikler kullanım kolaylığı sağlar.
- Cezve kısmının kolay temizlenebilmesi önemlidir.

Geleneksel cezveyi de çeyizinize eklemeyi unutmayın; kız isteme ve özel günlerde çoğu aile cezveyi tercih eder. Bkz. [Kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## Filtre kahve makinesi

Demlenmiş filtre kahveyi sevenler ve aynı anda birkaç fincan kahve hazırlamak isteyenler için uygundur.

- Hazne kapasitesine ve sıcak tutma plakasına bakın.
- Zamanlayıcılı modeller sabah kalktığınızda kahvenin hazır olmasını sağlar.
- Kalıcı filtreli modeller kâğıt filtre ihtiyacını azaltır.

## Espresso makinesi

Espresso ve sütlü kahveleri sevenler için tercih edilir.

- **Manuel espresso makineleri:** Öğütme, sıkıştırma ve demlemeyi kendiniz yaparsınız; öğrenmesi zaman alır ama keyiflidir.
- **Tam otomatik makineler:** Kahve çekirdeğini öğütüp tek tuşla kahve hazırlar; pratik ama daha fazla yer kaplar.
- **Süt köpürtme:** Sütlü kahveler içiyorsanız köpürtme çubuğu veya otomatik köpürtme önemlidir.

## Kapsül makinesi

Hızlı ve temiz kullanım sunar. Ancak kapsüllerin sürekli alınması gerektiğini ve çeşit seçiminin makineye uyumlu kapsüllerle sınırlı olduğunu göz önünde bulundurun.

## Karar vermek için sorular

- Günde kaç fincan, hangi kahveyi içiyorsunuz?
- Sabahları ne kadar zamanınız var?
- Tezgâhta ne kadar yeriniz var?
- Misafirlere sık kahve ikram ediyor musunuz?

| Alışkanlık | Uygun makine |
| --- | --- |
| Türk kahvesi, misafir ikramı | Türk kahvesi makinesi ve cezve |
| Sabah birkaç fincan sade kahve | Filtre kahve makinesi |
| Sütlü kahveler | Süt köpürtmeli espresso makinesi |
| Hız ve az temizlik | Kapsül makinesi |

## Bakım ve temizlik

- Kireç çözme işlemini üreticinin önerdiği aralıklarla yapın.
- Süt köpürtme parçalarını her kullanımdan sonra temizleyin.
- Haznedeki suyu uzun süre bekletmeyin.

Kahve fincanları için [Çay ve kahve takımı seçimi](/rehber/cay-ve-kahve-takimi-secimi), diğer küçük cihazlar için [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi) yazılarımıza bakabilirsiniz.`,
    faq: [
      { q: "Türk kahvesi makinesi cezvenin yerini tutar mı?", a: "Günlük kullanımda pratiklik sağlar ve kahveyi taşırmadan pişirir. Ancak özel günlerde ve kız istemede birçok aile geleneksel cezveyi tercih eder." },
      { q: "Espresso makinesi mi kapsül makinesi mi?", a: "Kahve hazırlama sürecinden keyif alıyorsanız espresso makinesi, hız ve az temizlik istiyorsanız kapsül makinesi daha uygundur." },
      { q: "Kahve makinesinde kireç nasıl temizlenir?", a: "Üreticinin önerdiği kireç çözücü ve aralıklarla temizlik yapılmalıdır. Kullanım kılavuzundaki talimatlara uymak cihazın ömrünü uzatır." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["cay-makinesi-secimi", "cay-ve-kahve-takimi-secimi", "kucuk-ev-aletleri-listesi", "tuzlu-kahve-gelenegi"],
  },
  {
    slug: "yagsiz-fritoz-secimi",
    title: "Yağsız Fritöz (Airfryer) Seçimi: Kapasite ve Kullanım Rehberi",
    metaTitle: "Yağsız Fritöz (Airfryer) Seçimi: Kapasite ve Kullanım",
    description: "Yeni ev için yağsız fritöz nasıl seçilir? Sepet ve hazneli modeller, iki kişilik kapasite, pişirme programları, temizlik kolaylığı, güvenlik ve yerleşim önerileri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["airfryer seçimi", "yağsız fritöz seçimi", "airfryer kaç litre olmalı", "çeyiz airfryer", "yağsız fritöz nasıl seçilir"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yağsız fritözde sepet tipi, kapasite, programlar ve temizlik; yeni evliler için seçim önerileri.",
    body: `Yağsız fritöz, son yıllarda çeyiz listelerine en hızlı giren küçük ev aletlerinden biri oldu. Sıcak hava sirkülasyonuyla yiyecekleri az yağla ya da hiç yağ kullanmadan pişirir; patatesten sebzeye, tavuktan kek gibi tariflere kadar geniş bir kullanım alanı sunar. Özellikle yoğun çalışan yeni evli çiftler için hızlı bir mutfak yardımcısıdır.

## Nasıl çalışır?

Cihazın içindeki ısıtıcı ve fan, sıcak havayı yiyeceğin etrafında hızla dolaştırır. Böylece yiyeceğin dışı kızarırken içi pişer. Klasik fritözdeki gibi yağ dolu bir hazneye ihtiyaç duyulmaz.

## Kapasite nasıl seçilir?

- **İki kişilik ev:** Orta boy bir hazne günlük yemekler için genellikle yeterlidir.
- **Misafir ağırlamayı sevenler:** Daha geniş hazneli modeller veya çift hazneli modeller, birden fazla yemeği aynı anda pişirmeyi kolaylaştırır.
- **Bütün tavuk veya büyük porsiyon:** Haznenin iç ölçülerine ve yüksekliğine dikkat edin.

Yiyeceği sepete üst üste yığmak pişirmeyi eşitsizleştirir. Bu yüzden ihtiyacınızdan biraz büyük bir hazne seçmek çoğu zaman daha iyi sonuç verir.

## Model türleri

- **Çekmeceli (sepetli) modeller:** En yaygın tiptir; kompakt ve kullanımı kolaydır.
- **Fırın tipi modeller:** Raflı yapısıyla küçük bir fırın gibi çalışır; birden fazla katta pişirme yapılabilir.
- **Çift hazneli modeller:** İki farklı yemeği farklı ayarlarla aynı anda pişirmenizi sağlar.

## Kullanışlı özellikler

- Hazır pişirme programları
- Ayarlanabilir sıcaklık ve zamanlayıcı
- İçini görme penceresi
- Sallama hatırlatıcısı
- Sıcak tutma fonksiyonu

Birçok programı olan bir cihaz cazip görünse de günlük hayatta en çok sıcaklık ve süre ayarını kullanacağınızı unutmayın.

## Temizlik

Temizlik, cihazı ne sıklıkla kullanacağınızı doğrudan etkiler.

- Sepet ve haznenin yapışmaz kaplamalı ve kolay çıkarılabilir olmasına dikkat edin.
- Parçaların bulaşık makinesinde yıkanıp yıkanamayacağını kontrol edin. Bkz. [Bulaşık makinesi seçimi](/rehber/bulasik-makinesi-secimi).
- Kaplamayı çizmemek için metal olmayan aksesuarlar kullanın.

## Yerleşim ve güvenlik

- Cihazın arkasından sıcak hava çıkar; duvar ve dolaplardan biraz uzakta, düz bir tezgâhta kullanın.
- Üst dolapların hemen altında çalıştırmamaya dikkat edin.
- Çocuklu veya evcil hayvanlı evlerde kablonun sarkmamasına özen gösterin.

## Fırın mı, yağsız fritöz mü?

Yağsız fritöz, küçük porsiyonları fırına göre daha hızlı pişirir ve önceden ısıtma süresi kısadır. Ancak büyük tepsi yemekleri ve kalabalık sofralar için fırın hâlâ vazgeçilmezdir. Ankastre fırın kararı için [Ankastre mi solo mu](/rehber/ankastre-mi-solo-mu) yazımıza bakabilirsiniz.

## Satın alırken

- Garanti ve yedek parça (sepet, ızgara) bulunabilirliğini sorun.
- Tezgâhınızdaki yeri ölçün; bazı modeller beklenenden büyük olabilir.
- Ses seviyesini mağazada çalışırken dinleyebiliyorsanız dinleyin.

Diğer küçük ev aletleri için [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi) yazımıza göz atabilirsiniz.`,
    faq: [
      { q: "İki kişi için airfryer kaç litre olmalı?", a: "Orta boy bir hazne çoğu iki kişilik ev için yeterlidir. Misafir ağırlamayı seviyorsanız daha geniş veya çift hazneli bir model tercih edilebilir." },
      { q: "Yağsız fritöz fırının yerini tutar mı?", a: "Küçük porsiyonları daha hızlı pişirir ama büyük tepsi yemekleri ve kalabalık sofralar için fırın hâlâ gereklidir." },
      { q: "Airfryer nasıl temizlenir?", a: "Sepet ve hazne çıkarılarak ılık sabunlu suyla veya üreticinin izin verdiği durumlarda bulaşık makinesinde yıkanabilir. Kaplamayı çizmemek için metal aksesuar kullanılmamalıdır." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["kucuk-ev-aletleri-listesi", "ankastre-mi-solo-mu", "mikrodalga-firin-secimi", "blender-ve-mutfak-robotu-secimi"],
  },
  {
    slug: "blender-ve-mutfak-robotu-secimi",
    title: "Blender ve Mutfak Robotu Seçimi: Hangisi Ne İşe Yarar?",
    metaTitle: "Blender ve Mutfak Robotu Seçimi: Hangisi Ne İşe Yarar?",
    description: "Çeyiz için blender, el blenderı, doğrayıcı ve mutfak robotu arasındaki farklar nelerdir? Motor gücü, hazne, aparatlar, temizlik ve mutfağınıza uygun seçim önerileri.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["blender seçimi", "mutfak robotu seçimi", "el blenderı", "çeyiz blender seti", "doğrayıcı mı mutfak robotu mu"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "El blenderı, sürahili blender, doğrayıcı ve mutfak robotu arasındaki farklar ve çeyiz için doğru seçim.",
    body: `Mutfakta zaman kazandıran cihazlar arasında blender ve mutfak robotları en çok tercih edilenlerdir. Ancak isimleri birbirine karıştığı için çiftler çoğu zaman ihtiyaçlarından farklı bir cihaz alabilir. Önce hangi cihazın ne işe yaradığını netleştirelim.

## Cihaz türleri

### El blenderı

Çorba, püre ve sos hazırlamak için tencerenin içinde kullanılır. Pek çok model doğrayıcı hazne ve çırpıcı ucuyla set olarak gelir. Küçük mutfaklar için en pratik başlangıçtır.

### Sürahili (masa üstü) blender

Smoothie, milkshake, soğuk çorba ve buz kırma için idealdir. Güçlü motorlu modeller kuruyemiş ezme gibi zorlu işleri de yapabilir.

### Doğrayıcı (rondo)

Soğan, sarımsak, maydanoz ve ceviz gibi malzemeleri hızla doğrar. Günlük yemek hazırlığını ciddi ölçüde kısaltır.

### Mutfak robotu

Doğrama, dilimleme, rendeleme, hamur yoğurma ve karıştırma gibi pek çok işi tek gövdede birleştirir. Sık ve kalabalık yemek yapanlar için güçlü bir yardımcıdır ama tezgâhta ve dolapta yer kaplar.

### Mikser ve hamur makinesi

Kek ve kurabiye için el mikseri, sık hamur işi yapanlar için kaseli hamur makinesi tercih edilebilir.

## Hangisi size uygun?

| Mutfak alışkanlığı | Önerilen |
| --- | --- |
| Çorba, püre, sos | El blenderı seti |
| Smoothie, buzlu içecek | Sürahili blender |
| Günlük doğrama | Doğrayıcı |
| Sık ve kalabalık yemek, hamur işi | Mutfak robotu veya hamur makinesi |

Birçok çift için el blenderı seti iyi bir başlangıçtır; ihtiyaç doğdukça diğer cihazlar eklenebilir.

## Dikkat edilecek özellikler

- **Motor gücü:** Daha güçlü motorlar zorlu malzemelerde daha başarılıdır, ancak tek başına kaliteyi belirlemez.
- **Hız kademeleri ve turbo:** Farklı kıvamlar için esneklik sağlar.
- **Hazne malzemesi:** Cam sürahiler kokuyu tutmaz ve çizilmez; plastik hazneler hafiftir ve kırılmaz.
- **Bıçak kalitesi:** Paslanmaz çelik bıçaklar uzun ömürlüdür.
- **Güvenlik kilidi:** Kapak yerine oturmadan çalışmayan modeller daha güvenlidir.

## Temizlik ve saklama

- Parçaların kolay sökülüp takılması ve bulaşık makinesine uygun olması büyük kolaylıktır.
- Çok aparatlı setlerde tüm parçaları bir arada saklayabileceğiniz bir kutu veya dolap alanı planlayın. Bkz. [Küçük evde depolama fikirleri](/rehber/kucuk-evde-depolama-fikirleri).
- Bıçakları temizlerken dikkatli olun; fırça kullanmak elleri korur.

## Çeyiz listesinde gereksiz tekrarlardan kaçının

Aynı işi yapan birden fazla cihaz almak hem bütçeyi hem dolap alanını boşa harcar. Çeyiz listesini çift olarak birlikte gözden geçirin ve hediye gelecek ürünlerle çakışmaları önleyin. Bkz. [Düğün hediye listesi](/rehber/dugun-hediye-listesi) ve [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi).`,
    faq: [
      { q: "El blenderı mı mutfak robotu mu almalıyım?", a: "Çorba, püre ve küçük doğrama işleri için el blenderı seti yeterlidir. Sık ve kalabalık yemek yapıyor, hamur işi seviyorsanız mutfak robotu daha uygundur." },
      { q: "Blender ile doğrayıcı arasındaki fark nedir?", a: "Blender sıvı ve yumuşak karışımlar için, doğrayıcı ise soğan, sarımsak ve yeşillik gibi katı malzemeleri küçük parçalara ayırmak için kullanılır." },
      { q: "Motor gücü yüksek olan blender daha mı iyidir?", a: "Güçlü motor zorlu malzemelerde avantaj sağlar, ancak bıçak kalitesi, hazne tasarımı ve dayanıklılık da en az motor gücü kadar önemlidir." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["kucuk-ev-aletleri-listesi", "mutfak-ceyiz-listesi", "yagsiz-fritoz-secimi", "tencere-seti-secimi"],
  },
  {
    slug: "mikrodalga-firin-secimi",
    title: "Mikrodalga Fırın Seçimi: Solo, Izgaralı ve Ankastre Modeller",
    metaTitle: "Mikrodalga Fırın Seçimi: Solo, Izgaralı ve Ankastre",
    description: "Yeni ev için mikrodalga fırın gerekli mi, nasıl seçilir? Solo, ızgaralı ve fırın fonksiyonlu modeller, hacim, ankastre seçenekler, güvenli kullanım ve yerleşim.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["mikrodalga fırın seçimi", "mikrodalga gerekli mi", "ankastre mikrodalga", "ızgaralı mikrodalga", "çeyiz mikrodalga"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mikrodalga fırın türleri, hacim ve yerleşim; yeni ev için mikrodalga gerekli mi sorusunun yanıtı.",
    body: `Mikrodalga fırın, özellikle ikisi de çalışan çiftler için yemek ısıtma ve buz çözmeyi dakikalara indiren pratik bir cihazdır. Ancak her mutfakta zorunlu değildir. Alışkanlıklarınıza ve mutfak alanınıza göre karar vermek için aşağıdaki başlıklara göz atabilirsiniz.

## Mikrodalga gerekli mi?

Şu sorular kararınızı netleştirir:

- Önceden yemek pişirip günlerce ısıtarak mı tüketiyorsunuz?
- Dondurucuya yiyecek atıp sık sık buz çözüyor musunuz?
- İşe yanınızda yemek götürüp akşam hızlıca hazırlık yapıyor musunuz?

Bu soruların çoğuna "evet" diyorsanız mikrodalga zaman kazandırır. Daha çok taze ve ocakta yemek yapıyorsanız ilk aşamada ertelenebilir. Ev işleri düzeni için bkz. [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi).

## Mikrodalga türleri

- **Solo mikrodalga:** Isıtma ve buz çözme için yeterlidir. Kullanımı en basit modeldir.
- **Izgaralı mikrodalga:** Isıtmanın yanında yüzeyi kızartma özelliği sunar; tost ve gratenler için kullanışlıdır.
- **Fırın fonksiyonlu (konveksiyonlu) mikrodalga:** Sıcak hava fonksiyonuyla küçük bir fırın gibi çalışır. Küçük mutfaklarda ikinci fırın olarak değerlendirilebilir.

## Solo mu, ankastre mi?

- **Solo (tezgâh üstü):** Taşınırken kolayca götürülür, montaj gerektirmez. Ancak tezgâhta yer kaplar.
- **Ankastre:** Mutfak dolabına yerleştirilir, tezgâhı boşaltır ve bütünlüklü bir görünüm sunar. Mutfak yapılırken dolap ölçüleriyle birlikte planlanmalıdır.

Mutfağınızın genel kararı için [Ankastre mi solo mu](/rehber/ankastre-mi-solo-mu) yazımıza bakın.

## Hacim ve ölçü

- Kullandığınız en büyük tabak veya kabın sığıp sığmayacağını düşünün.
- Döner tablanın çapı, büyük tabaklar için belirleyicidir.
- Solo modellerde cihazın arka ve yanlarında havalandırma boşluğu bırakılması gerekir; üreticinin önerdiği payı kontrol edin.

## Kullanışlı özellikler

- Ağırlığa göre otomatik buz çözme
- Hazır ısıtma programları
- Çocuk kilidi
- Kolay temizlenen iç yüzey
- Sessiz çalışma ve kapatılabilir sesli uyarı

## Güvenli kullanım

- Metal kaplar ve yaldızlı porselenler mikrodalgada kullanılmamalıdır. Yaldızlı yemek takımlarınız için dikkatli olun. Bkz. [Yemek takımı seçimi](/rehber/yemek-takimi-secimi).
- Kapalı kaplarda ve kabuklu yumurtada ısıtma yapmayın.
- "Mikrodalgaya uygundur" ibaresi olan kaplar tercih edin.
- Cihazın içini düzenli silin; yemek kalıntıları koku yapar ve verimi düşürür.

## Satın alırken

- Garanti ve servis koşullarını sorun.
- Ankastre modellerde montajın kim tarafından yapılacağını netleştirin.
- Kapağın açılış yönünün mutfak düzeninize uyduğunu kontrol edin.

Diğer küçük cihazlar için [Yağsız fritöz seçimi](/rehber/yagsiz-fritoz-secimi) ve [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi) yazılarımıza göz atabilirsiniz.`,
    faq: [
      { q: "Yeni evde mikrodalga şart mı?", a: "Zorunlu değildir. Önceden pişirip ısıtarak yiyor ve sık buz çözüyorsanız zaman kazandırır; taze ve ocakta yemek yapanlar ilk aşamada erteleyebilir." },
      { q: "Izgaralı mikrodalga ne işe yarar?", a: "Isıtmanın yanında yiyeceklerin yüzeyini kızartabilir; tost ve graten gibi tariflerde kullanışlıdır." },
      { q: "Mikrodalgada hangi kaplar kullanılmaz?", a: "Metal kaplar, yaldızlı porselenler ve kapalı kaplar kullanılmamalıdır. Üzerinde mikrodalgaya uygun ibaresi bulunan kaplar tercih edilmelidir." },
    ],
    services: [
      { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["ankastre-mi-solo-mu", "yagsiz-fritoz-secimi", "beyaz-esya-alirken-dikkat", "kucuk-ev-aletleri-listesi"],
  },
  {
    slug: "dugun-konsepti-fikirleri",
    title: "Düğün Konsepti Nasıl Belirlenir? Klasik, Rustik, Bohem ve Minimal",
    metaTitle: "Düğün Konsepti Nasıl Belirlenir? Klasik, Rustik, Bohem",
    description: "Düğün konsepti nasıl seçilir? Klasik, rustik, bohem, minimal, vintage ve geleneksel konseptlerin özellikleri, mekân ve mevsim uyumu, konsepti tüm detaylara yansıtma.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğün konsepti", "düğün teması", "rustik düğün", "bohem düğün", "minimal düğün konsepti"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Klasik, rustik, bohem, minimal ve vintage düğün konseptleri; mekâna ve mevsime göre seçim ve uygulama.",
    body: `Düğün konsepti, düğünün genel havasını belirleyen ortak çizgidir. Mekândan davetiyeye, çiçeklerden müziğe kadar her detayın aynı hikâyeyi anlatmasını sağlar. Net bir konsept, karar vermeyi kolaylaştırır ve firmalarla iletişimi hızlandırır.

## Konsept nasıl belirlenir?

1. **İkinizi anlatan kelimeleri yazın:** "Sıcak", "zarif", "eğlenceli", "doğal" gibi üç beş kelime seçin.
2. **Mekânı düşünün:** Bir bağ evi rustik bir konsepte, bir otel balo salonu klasik bir konsepte doğal olarak uyar.
3. **Mevsimi hesaba katın:** Yaz düğünleri açık ve ferah, kış düğünleri sıcak ve koyu tonlara yatkındır.
4. **Bir ilham panosu oluşturun:** Beğendiğiniz görselleri bir araya getirip ortak noktaları bulun.

Renk seçimi için [Düğün renk paleti](/rehber/dugun-renk-paleti) yazımıza bakın.

## Popüler konseptler

### Klasik ve zarif

Beyaz, krem ve altın tonları; kristal avizeler, uzun masa örtüleri ve beyaz güller. Otel ve salon düğünlerine yakışır. Davetiye ve kıyafetlerde sade, zamansız çizgiler öne çıkar.

### Rustik

Ahşap masalar, keten örtüler, kır çiçekleri, cam kavanozlar ve sıcak ışıklar. Bağ evleri, çiftlikler ve kır mekânları için idealdir. Bkz. [Kır düğünü süsleme](/rehber/kir-dugunu-susleme).

### Bohem

Kuru otlar, pampas, makrome detaylar, toprak tonları ve rahat oturma alanları. Sahil ve bahçe düğünlerinde özgür bir hava yaratır.

### Minimal

Az ama özenli detay: sade masa düzeni, tek tip çiçek, temiz çizgiler ve nötr renkler. Küçük davetler ve modern mekânlar için uygundur. Bkz. [Sade gelinlik modelleri](/rehber/sade-gelinlik-modelleri).

### Vintage

Dantel, eski fotoğraf çerçeveleri, pastel tonlar ve nostaljik objeler. Ailenizden kalan eşyaları dekora katmak için güzel bir fırsattır.

### Geleneksel

Yöresel motifler, el işi örtüler, davul zurna ve yöresel yemeklerle köklere selam veren bir düğün. Kına gecesiyle bütünlük sağlar.

## Konsepti tüm detaylara yansıtmak

- **Davetiye:** Konseptin ilk tanıtımıdır. Bkz. [Davetiye rehberi](/rehber/davetiye-rehberi).
- **Masa süslemesi:** Örtüler, çiçekler ve isimlikler aynı dili konuşmalı. Bkz. [Düğün masa süsleme](/rehber/dugun-masa-susleme).
- **Kıyafetler:** Gelinlik ve damatlığın konseptle uyumu fotoğraflarda bütünlük sağlar.
- **Müzik:** Rustik bir düğünde akustik müzik, klasik bir düğünde orkestra daha uyumlu olabilir.
- **Logo ve monogram:** Konsepti küçük detaylarda tekrar etmenin şık bir yoludur. Bkz. [Düğün logosu ve monogram](/rehber/dugun-logosu-ve-monogram).

## Sık yapılan hatalar

- Birden fazla konsepti aynı anda uygulamaya çalışmak.
- Mekânın kendi dekoruyla çatışan bir konsept seçmek.
- Konsepti firmalara net anlatmamak. Görsellerle anlatmak yanlış anlaşılmayı önler.
- Detaylarda aşırıya kaçıp bütçeyi zorlamak. Bkz. [Düğün bütçesi nasıl hazırlanır](/rehber/dugun-butcesi-nasil-hazirlanir).

## Firmalarla çalışırken

Organizasyon firmasına, çiçekçiye ve fotoğrafçıya aynı ilham panosunu gösterin. Herkesin aynı resmi görmesi, gün sonunda tutarlı bir düğün demektir. Genel süsleme fikirleri için [Düğün süsleme fikirleri](/rehber/dugun-susleme-fikirleri) yazımıza göz atabilirsiniz.`,
    faq: [
      { q: "Düğün konsepti nasıl seçilir?", a: "Sizi anlatan birkaç kelimeyle başlayın, mekân ve mevsimle uyumlu bir konsept seçin ve bir ilham panosuyla ortak çizgiyi netleştirin." },
      { q: "Rustik ile bohem düğün arasındaki fark nedir?", a: "Rustik konsept ahşap, keten ve kır çiçekleriyle çiftlik havası taşır. Bohem konsept ise kuru otlar, makrome ve toprak tonlarıyla daha serbest ve özgür bir hava yaratır." },
      { q: "Küçük bir düğün için hangi konsept uygun?", a: "Minimal ve vintage konseptler küçük davetlerde çok iyi sonuç verir; az ama özenli detaylarla samimi bir atmosfer oluşturur." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Çiçekçi", href: "/kategori/cicekci" },
      { label: "Düğün mekânları", href: "/kategori/dugun-mekanlari" },
    ],
    related: ["dugun-renk-paleti", "dugun-susleme-fikirleri", "kir-dugunu-susleme", "dugun-masa-susleme"],
  },
];
