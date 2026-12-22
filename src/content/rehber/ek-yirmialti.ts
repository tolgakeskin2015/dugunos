import type { Guide } from "./types";

/** 26. dalga: gelin buketi atma, evlilikte ortak bütçe, gelin arabası önü kesme, aile fotoğrafı listesi, ikinci el gelinlik, evlilik öncesi ev seçimi. */
const D = "2026-12-17";

export const EK_YIRMIALTI: Guide[] = [
  {
    slug: "gelin-buketi-atma",
    title: "Gelin Buketi Atma Geleneği: Ne Zaman ve Nasıl Atılır?",
    metaTitle: "Gelin Buketi Atma Geleneği: Ne Zaman ve Nasıl Atılır?",
    description: "Gelin buketi atma geleneğinin anlamı, düğün akışında zamanı, atma buketi hazırlamak, bekâr misafirleri toplamak ve buketi atmak yerine yapılabilecek alternatifler.",
    audience: "gelin",
    keywords: ["gelin buketi atma", "gelin çiçeği atma", "buket atma ne zaman", "gelin buketini kim tutar", "buket atma alternatifleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Buket atma geleneğinin anlamı, zamanlaması ve buketinizi saklamak istiyorsanız alternatifler.",
    body: `Gelin buketi atma, düğünlerin en eğlenceli anlarından biridir. Halk arasında, gelinin attığı buketi yakalayan bekâr kişinin sıradaki gelin olacağına inanılır. Tamamen eğlencelik bir gelenektir ve her düğünde yapılması gerekmez.

## Buket ne zaman atılır?

- **Pasta kesiminden sonra:** En yaygın zaman; misafirlerin çoğu hâlâ salondayken.
- **Gecenin sonuna doğru:** Eğlencenin en yüksek olduğu anlarda da yapılabilir.
- **Kına gecesinde:** Bazı gelinler buketi kınada atmayı tercih eder.

DJ ya da sunucu, buket atmadan birkaç dakika önce bekâr misafirleri piste çağırır. Akış için [Düğün günü akışı](/rehber/dugun-gunu-akisi) yazımıza bakabilirsiniz.

## Atma buketi hazırlamak

Birçok gelin asıl buketini saklamak ister. Bu durumda:

- Çiçekçinizden asıl buketin daha küçük ve hafif bir kopyasını isteyin.
- Atma buketi sağlam bağlanmış olmalı; havada dağılmamalı.
- Dikenli ya da kolay ezilen çiçeklerden kaçının.

Asıl buketi saklamak için [Gelin buketi saklama](/rehber/gelin-buketi-saklama) yazımıza göz atın.

## Buket nasıl atılır?

1. Gelin, bekâr misafirlere sırtını döner.
2. DJ geri sayım yapar, müzik yükselir.
3. Gelin buketi başının üzerinden geriye doğru atar.
4. Fotoğrafçı bu anı hem gelinin hem de yakalayan kişinin tarafından çekebilmek için önceden konumlanır.

İpucu: Buketi çok yükseğe değil, kalabalığın ortasına doğru atmak daha dengeli bir sonuç verir. Tavan avizeleri ve süslemelere dikkat edin.

## Buketi kim tutar?

Geleneksel olarak bekâr kadın misafirler toplanır. Bazı düğünlerde herkes katılabilir. Bazı gelinler ise buketi önceden belirlediği yakın bir arkadaşına, nişanlı bir arkadaşına ya da en uzun süredir evli olan çifte doğrudan verir.

## Buket atma alternatifleri

- **Buket dansı:** Evli çiftler piste çağrılır, evlilik süresi kısa olanlar sırayla pisti terk eder; en uzun süredir evli olan çifte buket verilir.
- **Kurdele çekme:** Buketten sarkan kurdelelerden birine küçük bir yüzük ya da sembol bağlanır; o kurdeleyi çeken kazanır.
- **Çiçek dağıtımı:** Buketteki çiçekler tek tek yakın arkadaşlara dağıtılır.

Eğlence fikirleri için [Düğün eğlence fikirleri](/rehber/dugun-eglence-fikirleri) yazımıza bakabilirsiniz.`,
    faq: [
      { q: "Gelin buketi ne zaman atılır?", a: "En yaygın olarak pasta kesiminden sonra, misafirlerin çoğu salondayken atılır; bazı gelinler gecenin sonuna ya da kına gecesine bırakır." },
      { q: "Asıl buket mi atılır?", a: "Birçok gelin asıl buketini saklamak için çiçekçiden daha küçük ve hafif bir atma buketi ister." },
      { q: "Buket atmak zorunlu mu?", a: "Hayır, eğlencelik bir gelenektir. Buket dansı, kurdele çekme ya da çiçek dağıtımı gibi alternatifler de tercih edilebilir." },
    ],
    services: [{ label: "Çiçekçi", href: "/kategori/cicekci" }, { label: "DJ", href: "/kategori/dj" }],
    related: ["gelin-buketi-secimi", "gelin-buketi-saklama", "dugun-eglence-fikirleri"],
  },
  {
    slug: "evlilikte-ortak-butce",
    title: "Evlilikte Ortak Bütçe: Yeni Evli Çiftler İçin Para Konuşması",
    metaTitle: "Evlilikte Ortak Bütçe: Yeni Evliler İçin Para Konuşması",
    description: "Yeni evli çiftler parayı nasıl konuşmalı? Ortak, ayrı ya da karma hesap modelleri, aylık gider planı, düğün borçları ve para konusundaki tartışmaları azaltmak için öneriler.",
    audience: "cift",
    keywords: ["evlilikte ortak bütçe", "evlilikte para yönetimi", "yeni evli bütçe", "evlilikte ortak hesap", "aile bütçesi nasıl yapılır"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Para konusunu evliliğin başında açıkça konuşmak için modeller, aylık plan ve iletişim önerileri.",
    body: `Para, çiftlerin en sık anlaşmazlık yaşadığı konulardan biridir. İyi haber şu ki, evliliğin başında açık bir konuşma ve basit bir plan, sonraki yıllarda birçok tartışmanın önüne geçer. Bu yazı genel bilgi verir; yatırım ya da kredi gibi konularda kararları bir uzmana danışarak verin.

## Önce konuşun: değerler ve alışkanlıklar

Bütçeden önce birbirinizin para alışkanlıklarını anlamak önemlidir:

- Siz harcamayı mı, birikimi mi seversiniz?
- Ailelerinizde para nasıl konuşulurdu?
- Borçlarınız ya da düzenli ödemeleriniz var mı?
- Önümüzdeki yıllarda ortak hedefleriniz neler: ev, araba, eğitim, çocuk, seyahat?

Evlilik öncesi konuşmalar için [Evlilik öncesi sorulacak sorular](/rehber/evlilik-oncesi-sorulacak-sorular) yazımıza bakabilirsiniz.

## Hesap modelleri

### Tamamen ortak

Tüm gelirler tek bir hesapta toplanır, tüm giderler oradan karşılanır. Şeffaflık yüksektir; ancak kişisel harcamalar için alan dar kalabilir.

### Tamamen ayrı

Herkes kendi hesabını yönetir; ortak giderler belirli bir düzende paylaşılır. Bağımsızlık hissi yüksektir; ancak ortak hedeflere birlikte odaklanmak zorlaşabilir.

### Karma model

Ortak giderler için ortak bir hesap, kişisel harcamalar için ayrı hesaplar. Birçok çiftin tercih ettiği dengeli bir yaklaşımdır. Ortak hesaba katkının nasıl belirleneceğini (eşit ya da gelire oranlı) birlikte kararlaştırın.

Doğru model, sizin rahat ettiğiniz modeldir; zamanla değiştirmek de mümkündür.

## Aylık plan

1. **Sabit giderleri listeleyin:** Kira veya konut gideri, faturalar, ulaşım, düzenli ödemeler.
2. **Değişken giderleri tahmin edin:** Market, dışarıda yemek, giyim, eğlence.
3. **Birikim hedefi belirleyin:** Küçük de olsa düzenli bir birikim alışkanlığı oluşturun.
4. **Acil durum fonu:** Beklenmedik giderler için ayrı bir pay ayırmak stresi azaltır.
5. **Ayda bir bütçe sohbeti:** Kısa bir değerlendirme, sorunları büyümeden fark etmenizi sağlar.

## Düğün sonrası borçlar

Düğün için kredi kullanıldıysa ya da taksitler varsa, bunları aylık planın en başına yazın ve kapanış tarihlerini birlikte takip edin. Bilgi için [Evlilik kredisi ve devlet destekleri](/rehber/evlilik-kredisi-ve-devlet-destekleri) yazımıza bakabilirsiniz.

## Tartışmayı azaltan küçük kurallar

- Belirli bir tutarın üzerindeki harcamaları önceden konuşmak,
- Birbirinizin kişisel harcamalarını sorgulamamak,
- Aile desteği ya da aileye yardım gibi konuları önceden netleştirmek,
- Para konusunu sakin bir zamanda konuşmak, tartışma anında değil.

Evliliğin ilk dönemi için [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili) yazımıza göz atın.`,
    faq: [
      { q: "Evlilikte ortak hesap mı ayrı hesap mı daha iyi?", a: "Tek bir doğru yoktur. Birçok çift ortak giderler için ortak, kişisel harcamalar için ayrı hesap kullanan karma modeli tercih eder; önemli olan ikinizin de rahat etmesidir." },
      { q: "Yeni evli çiftler bütçeyi nasıl planlamalı?", a: "Sabit ve değişken giderleri listeleyip küçük de olsa düzenli bir birikim ve acil durum payı ayırmak, ayda bir kısa bir bütçe değerlendirmesi yapmak iyi bir başlangıçtır." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["evliligin-ilk-yili", "evlilik-oncesi-sorulacak-sorular", "evlilikte-mal-rejimi"],
  },
  {
    slug: "gelin-arabasi-onu-kesme",
    title: "Gelin Arabası Önü Kesme ve Kapı Tutma Gelenekleri",
    metaTitle: "Gelin Arabası Önü Kesme ve Kapı Tutma Gelenekleri",
    description: "Gelin alırken araba önü kesme, kapı tutma ve sandık başı gibi bahşiş gelenekleri nedir? Yörelere göre farklar, hazırlık önerileri ve güvenlik için dikkat edilecekler.",
    audience: "damat",
    keywords: ["gelin arabası önü kesme", "kapı tutma geleneği", "sandık başı bahşiş", "gelin alma bahşiş", "yol kesme düğün"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Gelin alma sırasında yaşanan araba önü kesme, kapı tutma ve sandık başı geleneklerinde hazırlıklı olmak için bilmeniz gerekenler.",
    body: `Gelin alma günü, birçok yörede eğlenceli "bahşiş" gelenekleriyle geçer. Gelinin evinin kapısında, sandığın başında ya da yol üzerinde damat tarafından bahşiş istenir. Bu gelenekler yöreden yöreye değişir; amaç eğlence ve bereket dileğidir.

## Kapı tutma

Gelinin evinin kapısını gelinin erkek kardeşi, kuzenleri ya da yakın akrabaları tutar ve damat tarafından bahşiş istenir. Bahşiş verilmeden kapı açılmaz; pazarlık da işin eğlencesindendir.

## Sandık başı

Bazı yörelerde gelinin çeyiz sandığının üzerine küçük bir çocuk ya da akraba oturur ve sandık bahşiş verilmeden taşınmaz. Çeyiz gelenekleri için [Çeyiz serme geleneği](/rehber/ceyiz-serme-gelenegi) yazımıza bakabilirsiniz.

## Kuşak bağlama ve odaya giriş

Gelinin beline kırmızı kuşak bağlanırken ya da gelinin hazırlandığı odaya girerken de bahşiş istenebilir. Ayrıntılar için [Gelin kuşağı (kırmızı kuşak)](/rehber/gelin-kusagi-kirmizi-kusak) yazımıza bakın.

## Gelin arabası önü kesme

Gelin arabası köyden ya da mahalleden geçerken gençler ya da çocuklar yolu ip, kurdele ya da araçla keser ve bahşiş ister. Bazı yörelerde bu, gelinin köyünden ayrılışının sembolüdür.

## Hazırlık önerileri

1. **Bahşişleri önceden hazırlayın:** Zarflara ya da küçük keselere bölün; sağdıç taşısın.
2. **Kimin ne kadar isteyeceğini aile içinde konuşun:** Gelin tarafıyla önceden anlaşmak tatsızlığı önler.
3. **Sağdıcı görevlendirin:** Pazarlığı ve bahşişleri sağdıç yönetsin; damat gelini almaya odaklansın. Bkz. [Sağdıç nedir, görevleri](/rehber/sagdic-nedir-gorevleri).
4. **Zamanı hesaplayın:** Bu gelenekler programı uzatabilir; nikâh ve salon saatini buna göre planlayın.
5. **Ufak ikramlar:** Çocuklar için şeker ya da çikolata da hazırlanabilir.

## Güvenlik için dikkat

- Araba önü kesme sırasında araç kalabalığında yavaş ilerleyin.
- Hareket hâlindeki araçların önüne geçmek tehlikelidir; yolu kesenler araba durduktan sonra yaklaşmalıdır.
- Konvoyda korna, ani fren ve tehlikeli manevralardan kaçının; trafik kurallarına uyun.

Gelin alma gününün genel akışı için [Gelin alma gelenekleri](/rehber/gelin-alma-gelenekleri), araba seçimi için [Gelin arabası kiralama](/rehber/gelin-arabasi-kiralama) yazılarımıza göz atın.`,
    faq: [
      { q: "Gelin arabası önü kesme nedir?", a: "Gelin arabası geçerken gençlerin ya da çocukların yolu ip, kurdele veya araçla kesip damat tarafından bahşiş istemesi geleneğidir; yöreye göre değişir." },
      { q: "Kapı tutma bahşişini kim verir?", a: "Bahşişi genellikle damat ya da onun adına sağdıç verir; pazarlık ve bahşiş yönetimini sağdıca bırakmak pratiktir." },
      { q: "Bu gelenekler programı uzatır mı?", a: "Evet, kapı tutma, sandık başı ve yol kesme programı uzatabilir; nikâh ve salon saatini buna göre planlamak gerekir." },
    ],
    services: [{ label: "Gelin arabası", href: "/kategori/gelin-arabasi" }],
    related: ["gelin-alma-gelenekleri", "gelin-kusagi-kirmizi-kusak", "sagdic-nedir-gorevleri"],
  },
  {
    slug: "dugun-aile-fotografi-listesi",
    title: "Düğün Aile Fotoğrafı Listesi: Kimlerle, Hangi Sırayla?",
    metaTitle: "Düğün Aile Fotoğrafı Listesi: Kimlerle, Hangi Sırayla?",
    description: "Düğünde aile fotoğrafları için hazır liste: gelin ve damat tarafı grupları, çekim sırası, kalabalık ailelerde zaman yönetimi ve fotoğrafçıya listeyi iletme önerileri.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün aile fotoğrafı listesi", "düğün fotoğraf listesi", "aile fotoğrafı sırası", "toplu fotoğraf düğün", "düğün fotoğraf çekim listesi"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Aile fotoğraflarını hızlı ve eksiksiz çekmek için hazır grup listesi ve çekim sırası.",
    body: `Aile fotoğrafları, düğün albümünün en çok bakılan sayfalarıdır; ama planlanmadığında en çok zaman kaybettiren bölüm de olur. Önceden hazırlanmış bir liste, kimsenin unutulmamasını ve çekimin hızlı geçmesini sağlar.

## Ne zaman çekilir?

- **Nikâh töreninden hemen sonra:** Aile bir aradayken en pratik zamandır.
- **Salona girişten önce:** Düğün salonunda ayrı bir fotoğraf alanı varsa.
- **Takı töreni sırasında:** Bazı aileler takı sırasında çekilen fotoğrafları yeterli bulur; ancak toplu pozlar için ayrı bir zaman ayırmak daha iyidir.

## Önerilen grup listesi

### Gelin tarafı

1. Gelin ve damat ile gelinin annesi ve babası,
2. Gelin ve damat ile gelinin kardeşleri,
3. Gelin ve damat ile gelinin anneanne, babaanne ve dedeleri,
4. Gelinin çekirdek ailesi tamamı (anne, baba, kardeşler, eşleri ve çocukları),
5. Gelinin teyze, hala, amca ve dayılarıyla geniş aile.

### Damat tarafı

Aynı sırayı damat tarafı için tekrarlayın.

### Ortak gruplar

- İki ailenin anne ve babaları gelin-damatla birlikte,
- İki ailenin çekirdek aileleri birlikte,
- Nedimeler ve sağdıç,
- Yakın arkadaş grupları (iş, okul, mahalle),
- Tüm misafirlerle toplu fotoğraf (salonun yüksek bir noktasından).

## Çekimi hızlandırmak için

1. **Büyükten küçüğe değil, büyük gruptan küçüğe:** Önce en kalabalık grubu çekin, sonra kişiler sırayla ayrılsın; böylece kimse beklemez.
2. **Yaşlıları önce çekin:** Uzun süre ayakta kalmak zor olabilir.
3. **Bir koordinatör belirleyin:** Aileleri tanıyan bir akraba isimleri seslenip grupları toplasın.
4. **Listeyi fotoğrafçıya önceden verin:** Basılı bir kopya da yanında olsun.
5. **Süre ayırın:** Akışta aile fotoğrafları için ayrı bir zaman bloğu planlayın.

## Hassas durumlar

- Boşanmış ebeveynler varsa grupları önceden ayrı ayrı planlayın.
- Aramızda olmayan aile büyüklerini anmak için çerçeveli bir fotoğrafla poz verilebilir.
- Çocuklar için kısa ve eğlenceli pozlar seçin.

Poz fikirleri için [Düğün fotoğraf pozları](/rehber/dugun-fotograf-pozlari), fotoğrafçı seçimi için [Düğün fotoğrafçısı nasıl seçilir](/rehber/dugun-fotografcisi-nasil-secilir) yazılarımıza göz atın.`,
    faq: [
      { q: "Düğünde aile fotoğrafları ne zaman çekilir?", a: "En pratik zaman nikâh töreninin hemen sonrasıdır; aile bir aradayken çekim hızlı geçer. Salonda ayrı bir fotoğraf alanı varsa girişten önce de çekilebilir." },
      { q: "Aile fotoğraflarını hızlandırmak için ne yapılmalı?", a: "Önceden bir grup listesi hazırlayıp fotoğrafçıya vermek, aileleri tanıyan bir koordinatör belirlemek ve kalabalık gruptan küçük gruba doğru çekmek süreyi kısaltır." },
    ],
    services: [{ label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["dugun-fotograf-pozlari", "dugun-fotografcisi-nasil-secilir", "dugun-gunu-akisi"],
  },
  {
    slug: "ikinci-el-gelinlik",
    title: "İkinci El Gelinlik: Alırken ve Satarken Dikkat Edilecekler",
    metaTitle: "İkinci El Gelinlik: Alırken ve Satarken Dikkat Edilecekler",
    description: "İkinci el gelinlik almak ve düğün sonrası gelinlik satmak için rehber: kontrol listesi, tadilat payı, temizlik, fotoğraf ve ilan hazırlama, güvenli alışveriş önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["ikinci el gelinlik", "gelinlik satmak", "ikinci el gelinlik alırken", "kullanılmış gelinlik", "gelinlik nasıl satılır"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "İkinci el gelinlik alırken kontrol edilecekler ve düğün sonrası gelinliğinizi satmak için pratik öneriler.",
    body: `İkinci el gelinlik, hem bütçe dostu hem de çevreci bir seçenek olabilir. Düğünden sonra gelinliğini saklamak yerine başka bir geline ulaştırmak isteyenler için de satış iyi bir yol olabilir.

## İkinci el gelinlik alırken kontrol listesi

- **Beden ve tadilat payı:** Dikiş paylarının daraltma ya da genişletmeye izin verip vermediğini sorun. Genişletme her zaman mümkün olmayabilir.
- **Lekeler ve sararma:** Etek ucu, koltuk altı ve yaka bölgelerini gün ışığında inceleyin.
- **Taş ve işlemeler:** Eksik ya da gevşek taş, kopuk dantel olup olmadığına bakın.
- **Fermuar ve bağcıklar:** Sorunsuz çalıştığını kontrol edin.
- **Etek ve tül:** Yırtık, sökük ya da yanık izi olmamalı.
- **Kabarıklık (jüpon):** Dahil olup olmadığını sorun.
- **Temizlik durumu:** Kuru temizleme yapılıp yapılmadığını öğrenin.

## Mutlaka deneyin

Fotoğraflar yanıltıcı olabilir. Mümkünse gelinliği bizzat deneyin; deneyemiyorsanız satıcıdan ölçüler ve detaylı fotoğraf/video isteyin. Tadilatın kapsamını ve süresini bir terziyle önceden konuşun.

Seçimde genel ilkeler için [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi), kiralama ile karşılaştırma için [Gelinlik kiralama mı satın alma mı](/rehber/gelinlik-kiralama-mi-satin-alma-mi) yazılarımıza bakın.

## Gelinliğinizi satmak istiyorsanız

1. **Temizletin:** Profesyonel bir gelinlik temizliği satış şansını artırır. Bkz. [Gelinlik temizliği ve saklama](/rehber/gelinlik-temizligi-ve-saklama).
2. **Onarın:** Küçük sökük ve eksik taşları tamamlatın.
3. **Fotoğraflayın:** Gün ışığında, askıda ve üzerinizde; ön, arka, yan ve detay fotoğrafları çekin.
4. **İlanı eksiksiz yazın:** Beden, ölçüler, boy, tadilat geçmişi, kumaş ve aksesuarlar.
5. **Zamanlama:** Düğün sezonundan önce ilana çıkmak ilgiyi artırabilir.

## Güvenli alışveriş için

- Mümkünse yüz yüze görüşün ve gelinliği deneyerek teslim alın.
- Ön ödeme istenen ilanlarda dikkatli olun; tanımadığınız kişilere kapora göndermeden önce satıcıyı doğrulayın.
- Kargo ile gönderimde güvenilir bir taşıma ve paketleme yöntemi seçin.
- Yazışmaları ve anlaşma koşullarını saklayın.

## Duygusal karar

Bazı gelinler gelinliklerini çocukları için saklamak, bazıları ise başka bir dikişle hatıra eşyasına dönüştürmek ister. Karar tamamen sizindir.`,
    faq: [
      { q: "İkinci el gelinlik alırken nelere dikkat edilmeli?", a: "Beden ve tadilat payı, leke ve sararma, eksik taş ve işlemeler, fermuar ve bağcıkların durumu ile temizlik yapılıp yapılmadığı kontrol edilmelidir; mümkünse gelinlik denenmelidir." },
      { q: "Düğün sonrası gelinlik nasıl satılır?", a: "Gelinliği temizletip küçük onarımları yaptırdıktan sonra gün ışığında detaylı fotoğraflar çekip beden, ölçü ve tadilat bilgilerini içeren eksiksiz bir ilan hazırlamak satışı kolaylaştırır." },
      { q: "İkinci el gelinlik genişletilebilir mi?", a: "Dikiş payına bağlıdır; daraltma çoğu zaman mümkündür ama genişletme her gelinlikte yapılamayabilir. Bir terziyle önceden konuşun." },
    ],
    services: [{ label: "İkinci el ürünler", href: "/kategori/ikinci-el-urunler" }, { label: "Gelinlik", href: "/kategori/gelinlik" }],
    related: ["gelinlik-kiralama-mi-satin-alma-mi", "gelinlik-temizligi-ve-saklama", "gelinlik-secimi-rehberi"],
  },
  {
    slug: "evlilik-oncesi-ev-secimi",
    title: "Evlilik Öncesi Ev Seçimi: Yeni Evli Çiftler İçin Rehber",
    metaTitle: "Evlilik Öncesi Ev Seçimi: Yeni Evli Çiftler İçin Kontrol Listesi",
    description: "Evlenmeden önce ev seçerken nelere dikkat edilmeli? Konum, işe ve ailelere yakınlık, kiralık evde kontrol listesi, sözleşme, depozito ve eşya yerleşimini planlama önerileri.",
    audience: "cift",
    keywords: ["evlilik öncesi ev seçimi", "yeni evli ev seçimi", "kiralık ev kontrol listesi", "evlenmeden önce ev tutmak", "ev bakarken nelere dikkat edilir"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizi seçerken konum, bina ve sözleşme açısından kontrol etmeniz gerekenler.",
    body: `Evlilik öncesi en büyük kararlardan biri, birlikte yaşayacağınız evi seçmektir. Ev; çeyiz, mobilya ve beyaz eşya kararlarını da doğrudan etkiler. Bu yüzden ev seçimini düğün hazırlıklarının erken aşamasına almak işleri kolaylaştırır.

## Önce önceliklerinizi belirleyin

- **Konum:** İş yerlerine ulaşım süresi, toplu taşıma ve trafik.
- **Ailelere yakınlık:** İki aileye eşit mesafe mi, birine yakınlık mı? Bunu açıkça konuşun.
- **Büyüklük:** Şimdiki ve birkaç yıl sonraki ihtiyaçlarınız.
- **Bütçe:** Aylık konut giderinin ortak bütçeniz içinde makul bir yerde kalması. Bkz. [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce).
- **Çevre:** Market, sağlık kuruluşu, park ve okul gibi imkânlar.

## Ev bakarken kontrol listesi

### Bina ve güvenlik

- Binanın yapım yılı ve depreme dayanıklılık bilgisi; mümkünse bina hakkında belgeleri isteyin,
- Asansör, otopark ve güvenlik,
- Bina aidatı ve kapsamı.

### Evin içi

- Nem, küf ve rutubet izleri (özellikle köşeler, banyo ve dolap arkaları),
- Pencerelerin yalıtımı ve güneş alma durumu,
- Isınma sistemi ve kombinin durumu,
- Su basıncı ve sıcak su,
- Elektrik prizlerinin sayısı ve yeri,
- Mutfakta beyaz eşya için ölçüler ve bağlantılar.

### Mahalle

- Gündüz ve akşam farklı saatlerde gidip gürültü ve trafiği gözlemleyin.
- Komşulardan bina ve çevre hakkında bilgi alın.

## Kiralık evde sözleşme

- Kira sözleşmesini okumadan imzalamayın; kira artış koşullarını, süreyi ve depozitoyu yazılı hâle getirin.
- Evin teslim anındaki durumunu fotoğraflayıp tarihleyin.
- Demirbaş listesi hazırlayın.
- Ödemeleri kayıt altına alınabilir şekilde yapın.

Sözleşme konusunda tereddüdünüz varsa bir hukukçuya danışın.

## Eşya yerleşimini planlayın

Evi seçtikten sonra odaların ölçülerini alın ve mobilya, beyaz eşya ve çeyiz alımlarını bu ölçülere göre yapın. Bkz. [Yeni ev mobilya seçimi](/rehber/yeni-ev-mobilya-secimi), [Beyaz eşya alırken dikkat](/rehber/beyaz-esya-alirken-dikkat) ve [Yeni eve taşınma](/rehber/yeni-eve-tasinma).`,
    faq: [
      { q: "Evlenmeden önce ev ne zaman tutulmalı?", a: "Ev seçimi çeyiz, mobilya ve beyaz eşya kararlarını etkilediği için düğün hazırlıklarının erken aşamasında yapılması işleri kolaylaştırır." },
      { q: "Kiralık ev bakarken nelere dikkat edilmeli?", a: "Bina yaşı ve dayanıklılık bilgisi, nem ve küf izleri, ısınma sistemi, güneş alma, aidat ve sözleşmedeki kira artış koşulları ile depozito başlıca kontrol noktalarıdır." },
      { q: "Ev seçerken ailelere yakınlık önemli mi?", a: "Çiftten çifte değişir; iki aileye mesafe konusunu baştan açıkça konuşmak ileride yaşanabilecek kırgınlıkları önler." },
    ],
    services: [{ label: "Beyaz eşya", href: "/kategori/beyaz-esya" }, { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }],
    related: ["yeni-eve-tasinma", "yeni-ev-mobilya-secimi", "beyaz-esya-alirken-dikkat"],
  },
];
