import type { Guide } from "./types";

/** Hediye, organizasyon ve eğlence yazıları (3. dalga). */
const D = "2026-12-16";

export const EK_ORGANIZASYON: Guide[] = [
  {
    slug: "dugun-hediyesi-fikirleri",
    title: "Düğün Hediyesi Ne Alınır? Yakınlığa ve Bütçeye Göre Hediye Fikirleri",
    metaTitle: "Düğün Hediyesi Ne Alınır? En Kullanışlı Hediye Fikirleri",
    description: "Düğün hediyesi olarak ne alınır? Takı, ev eşyası, deneyim hediyeleri ve kişisel hediyeler; yakın arkadaş, akraba ve iş arkadaşı için öneriler ve hediye görgü kuralları.",
    audience: "cift",
    keywords: ["düğün hediyesi", "düğün hediyesi ne alınır", "evlenen arkadaşa hediye", "evlilik hediyesi", "yeni evli çifte hediye"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Evlenen sevdiklerinize ne alacağınızı bilemiyor musunuz? Yakınlığa göre kullanışlı ve anlamlı düğün hediyesi fikirleri.",
    body: `Düğün hediyesi seçmek, çifti ne kadar iyi tanıdığınıza, yakınlığınıza ve bütçenize göre değişir. Türkiye'de takı takmak yaygın bir gelenek olsa da, birçok misafir kalıcı ve kullanışlı bir hediye de vermek ister.

## Geleneksel seçenek: takı

Düğünde takı takmak, Türk düğünlerinin en köklü geleneklerinden biridir:

- **Altın:** Çeyrek, yarım veya tam altın, bilezik ve kolye en yaygın takılardır.
- **Para:** Bazı yörelerde ve ailelerde para takmak da yaygındır.
- **Zamanlama:** Takılar genellikle takı töreninde, gelin ve damada takılır.

Takının miktarı, yakınlık derecesine ve bütçenize göre değişir. Burada bir kural yoktur; samimiyetiniz miktardan daha önemlidir. Takıların kime ait olduğuyla ilgili bilgi için [düğün takıları kime aittir](/rehber/dugun-takilari-kime-aittir) rehberimize bakabilirsiniz.

## Ev için kullanışlı hediyeler

Yeni ev kuran çiftler için en sevilen hediyeler, günlük hayatta kullanılan kaliteli ürünlerdir:

- Kahve makinesi, blender veya mutfak robotu gibi küçük ev aletleri
- Kaliteli bir tencere veya tava seti
- Nevresim takımı veya battaniye
- Şık bir servis takımı veya kadeh seti
- Dekoratif bir obje veya sanat eseri

Ev eşyası almadan önce çiftin neye ihtiyacı olduğunu sormak, aynı ürünün iki kez gelmesini önler. Bazı çiftler bir ihtiyaç listesi paylaşır; varsa bu listeden seçim yapın.

## Deneyim hediyeleri

Eşya yerine anı biriktirmek isteyen çiftler için:

- Balayı için bir aktivite (tekne turu, balon turu, spa)
- Romantik bir akşam yemeği
- Konser, tiyatro veya festival biletleri
- Yemek veya seramik atölyesi
- Bir hafta sonu kaçamağı

## Kişisel ve anlamlı hediyeler

- Çiftin fotoğraflarından hazırlanmış bir albüm veya çerçeve
- İsimlerinin ve düğün tarihinin işlendiği bir obje
- El yapımı bir hediye (örgü, resim, seramik)
- Düğün gününün gazete manşetleri veya o güne ait bir yıldız haritası
- Yıllar sonra açılmak üzere hazırlanmış bir hatıra kutusu

## Yakınlığa göre öneriler

| Yakınlık | Öneri |
|---|---|
| Yakın aile | Takı, büyük bir ev eşyası veya balayı katkısı |
| Yakın arkadaş | Kişisel bir hediye, deneyim veya ihtiyaç listesinden bir ürün |
| Akraba | Takı veya ev eşyası |
| İş arkadaşı | Ekip olarak ortak bir hediye veya küçük bir ev objesi |
| Tanıdık | Çiçek, küçük bir ev objesi veya kart |

## Hediye görgü kuralları

- Hediyenizle birlikte kısa bir not veya kart ekleyin. Kart için öneriler [evlilik tebrik mesajları](/rehber/evlilik-tebrik-mesajlari) rehberimizde.
- Büyük ve hacimli hediyeleri düğün mekânına getirmek yerine çiftin evine göndermeyi tercih edin.
- Faturalı ürünlerde, çiftin değişim yapabilmesi için hediye faturası ekleyin.
- Düğüne katılamıyorsanız hediyenizi düğünden önce veya sonra gönderebilirsiniz.

Nişan için hediye arıyorsanız [nişan hediyesi fikirleri](/rehber/nisan-hediyesi-fikirleri) yazımıza bakın.`,
    faq: [
      { q: "Düğün hediyesi olarak ne alınır?", a: "Geleneksel olarak takı takılır. Bunun yanında küçük ev aletleri, kaliteli ev tekstili, deneyim hediyeleri ve kişiselleştirilmiş hediyeler sık tercih edilir. Çiftin ihtiyaç listesi varsa oradan seçim yapmak en kullanışlısıdır." },
      { q: "Düğüne gidemiyorsam hediye göndermeli miyim?", a: "Göndermek zorunlu değildir, ancak nazik bir jesttir. Hediyenizi düğünden önce veya sonra bir kartla birlikte çiftin evine gönderebilirsiniz." },
      { q: "İş arkadaşına düğün hediyesi ne alınır?", a: "Ekip olarak birleşip ortak bir hediye almak yaygındır. Küçük ev aletleri, şık bir ev objesi veya bir deneyim hediyesi uygun seçeneklerdir." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" }, { label: "Ev tekstili", href: "/kategori/ev-tekstili" }],
    related: ["nisan-hediyesi-fikirleri", "evlilik-tebrik-mesajlari", "dugun-takilari-kime-aittir"],
  },
  {
    slug: "nisan-hediyesi-fikirleri",
    title: "Nişan Hediyesi Fikirleri: Nişanlıya, Çifte ve Aileye Ne Alınır?",
    metaTitle: "Nişan Hediyesi Fikirleri: Nişanlıya ve Çifte Ne Alınır?",
    description: "Nişan hediyesi ne alınır? Nişanlıya özel hediyeler, nişanlanan arkadaşa ve çifte hediye fikirleri, nişan tepsisi ve aile hediyeleri ile seçim yaparken dikkat edilecekler.",
    audience: "cift",
    keywords: ["nişan hediyesi", "nişanlıya hediye", "nişan hediyesi ne alınır", "nişanlanan arkadaşa hediye", "söz nişan hediyeleri"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Nişanlınıza, nişanlanan arkadaşınıza veya ailelere yakışacak nişan hediyesi fikirleri.",
    body: `Nişan, evliliğe giden yolun ilk resmî adımıdır ve hediyeleşme bu dönemin güzel geleneklerinden biridir. Nişanlıların birbirine verdiği hediyeler, ailelerin karşılıklı hediyeleri ve misafirlerin getirdiği hediyeler farklı anlamlar taşır.

## Nişanlıya hediye fikirleri

Nişanlınıza vereceğiniz hediye, ilişkinizin bu yeni dönemini simgeler:

- **Takı:** Kolye, küpe, bileklik veya saat. Nişan yüzüğüyle uyumlu bir takı güzel bir seçimdir.
- **Kişiselleştirilmiş hediyeler:** Nişan tarihinizin işlendiği bir bileklik, ortak fotoğraflarınızdan bir albüm veya tanıştığınız günün tarihini taşıyan bir obje.
- **Deneyim:** Birlikte yapacağınız bir hafta sonu kaçamağı, konser veya özel bir akşam yemeği.
- **Mektup:** El yazısıyla yazılmış bir mektup, yıllar sonra bile en değerli hediyelerden biri olarak kalır.

## Damat adayına hediye fikirleri

Gelin tarafı veya gelin adayının damada vereceği hediyeler için:

- Kol saati veya kol düğmesi
- Kaliteli bir cüzdan veya kemer
- Damadın hobisine yönelik bir hediye (spor ekipmanı, kitap, müzik)
- Parfüm ve bakım seti

Bazı yörelerde nişanda damada gelin tarafından gömlek, kravat veya kol düğmesi hediye edilir. Ailelerinizin geleneklerini öğrenin.

## Nişanlanan arkadaşa veya çifte hediye

Nişan törenine misafir olarak katılıyorsanız:

- Takı takmak yaygın bir gelenektir.
- Çiçek veya şık bir çikolata kutusu klasik bir seçenektir.
- Çiftin evlilik hazırlığında işine yarayacak bir hediye (düğün planlama defteri, fotoğraf çerçevesi, ev için dekoratif bir obje) düşünülebilir.
- Yakın arkadaşlar için kişiselleştirilmiş bir hediye veya ortak bir deneyim anlamlı olur.

## Nişan tepsisi ve aile hediyeleri

Nişan geleneklerinde iki ailenin karşılıklı hediyeleşmesi de önemli bir yer tutar:

- **Nişan tepsisi:** Damat tarafının getirdiği, içinde çikolata, yüzükler ve hediyelerin bulunduğu süslü tepsi.
- **Bohça:** Bazı yörelerde gelin tarafına kıyafet, kumaş veya ev tekstili içeren bohçalar götürülür. Ayrıntılar için [damat bohçası nedir](/rehber/damat-bohcasi-nedir) rehberimize bakın.
- **Ailelere hediye:** Kayınvalide ve kayınpedere küçük hediyeler vermek nazik bir jesttir.

Hediyeleşmenin kapsamı ve beklentiler yöreden yöreye çok farklıdır. İki ailenin önceden konuşması yanlış anlamaları önler.

## Hediye seçerken dikkat edilecekler

- **Bütçe:** Nişan, düğün masraflarının başlangıcıdır. Hediyeler için makul bir bütçe belirleyin.
- **Kişisel zevk:** Takı ve kıyafet gibi kişisel hediyelerde karşı tarafın zevkini iyi bilmek önemlidir. Emin değilseniz değişim imkânı olan bir yerden alın.
- **Gelenekler:** Ailelerin önem verdiği gelenekleri öğrenin ve buna göre plan yapın.

Nişan organizasyonu için [nişan ve söz organizasyonu](/rehber/nisan-ve-soz-organizasyonu), düğün hediyeleri için [düğün hediyesi fikirleri](/rehber/dugun-hediyesi-fikirleri) yazılarımıza bakın.`,
    faq: [
      { q: "Nişanlıya ne hediye alınır?", a: "Takı, saat, kişiselleştirilmiş hediyeler, ortak bir deneyim veya el yazısıyla bir mektup sık tercih edilen nişanlı hediyeleridir." },
      { q: "Nişana giderken ne götürülür?", a: "Takı takmak yaygın bir gelenektir. Bunun yanında çiçek, çikolata veya çiftin evlilik hazırlığında işine yarayacak küçük bir hediye götürülebilir." },
      { q: "Nişanda aileler birbirine hediye verir mi?", a: "Birçok yörede ailelerin karşılıklı hediyeleştiği gelenekler vardır, ancak kapsamı yöreden yöreye değişir. İki ailenin önceden konuşması önerilir." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Takı", href: "/kategori/taki" }, { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" }],
    related: ["nisan-ve-soz-organizasyonu", "dugun-hediyesi-fikirleri", "damat-bohcasi-nedir"],
  },
  {
    slug: "dugun-organizasyon-firmasi-secimi",
    title: "Düğün Organizasyon Firması Nasıl Seçilir? Sorular ve Sözleşme",
    metaTitle: "Düğün Organizasyon Firması Seçimi: Sorulacak Sorular",
    description: "Düğün organizasyon firması veya düğün planlayıcısı ne yapar, kimler için gereklidir? Firma seçerken sorulacak sorular, hizmet türleri ve sözleşmede olması gerekenler.",
    audience: "cift",
    keywords: ["düğün organizasyon firması", "düğün planlayıcısı", "wedding planner", "organizasyon şirketi seçimi", "düğün organizatörü"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün organizatörü ne yapar, gerçekten ihtiyacınız var mı? Firma seçerken sorulacak sorular ve sözleşme kontrol listesi.",
    body: `Düğün organizasyon firması veya düğün planlayıcısı, düğün hazırlığının bir kısmını ya da tamamını sizin adınıza yöneten profesyoneldir. Yoğun çalışan, şehir dışında düğün yapan veya büyük bir organizasyon planlayan çiftler için büyük bir kolaylık sağlayabilir.

## Organizasyon firmaları ne yapar?

Hizmet kapsamı firmaya göre değişir. Yaygın hizmet türleri:

- **Tam planlama:** Mekân seçiminden tedarikçi bulmaya, bütçe yönetiminden düğün günü koordinasyonuna kadar tüm süreç.
- **Kısmi planlama:** Belirli alanlarda (örneğin tedarikçi seçimi ve düğün günü) destek.
- **Düğün günü koordinasyonu:** Hazırlığı siz yaparsınız; firma düğün günü akışı yönetir ve tedarikçileri koordine eder.
- **Süsleme ve dekor:** Bazı firmalar yalnızca konsept, süsleme ve dekorasyon hizmeti verir.
- **Kına, nişan ve söz organizasyonu:** Daha küçük etkinlikler için paketler.

## Organizasyon firmasına ihtiyacınız var mı?

Şu sorulara "evet" cevabınız çoksa profesyonel destek almayı düşünebilirsiniz:

- Düğün hazırlığına ayıracak zamanınız kısıtlı mı?
- Düğünü yaşadığınız şehir dışında mı yapacaksınız?
- Kır, tekne veya otel gibi çok sayıda tedarikçinin bir araya gelmesi gereken bir mekân mı seçtiniz?
- Misafir sayınız yüksek mi?
- Aile içinde koordinasyonu üstlenecek kimse yok mu?

Küçük bir düğün veya her şeyi dahil eden bir düğün salonu seçtiyseniz tam planlama hizmetine ihtiyacınız olmayabilir. Yalnızca düğün günü koordinasyonu bile büyük bir rahatlama sağlayabilir.

## Firma seçerken sorulacak sorular

- Daha önce yaptığınız düğünlerden örnekler görebilir miyim?
- Hizmet kapsamınıza tam olarak neler dahil?
- Düğün günü kaç kişilik bir ekiple çalışacaksınız? Sorumlu kişi kim olacak?
- Anlaşmalı tedarikçileriniz var mı? Kendi seçtiğim tedarikçilerle çalışabilir misiniz?
- Ücretlendirmeniz nasıl? Sabit ücret mi, bütçenin bir oranı mı, tedarikçilerden komisyon mu?
- Aynı gün başka bir düğününüz var mı?
- Yağmur veya beklenmedik bir durumda B planınız nedir?
- Daha önce çalıştığınız çiftlerle görüşebilir miyim?

Ücretlendirme modelini açıkça sorun. Firmanın tedarikçilerden komisyon alıp almadığını bilmek, önerilerini değerlendirirken önemlidir.

## Sözleşmede olması gerekenler

- Hizmetlerin ayrıntılı listesi
- Toplam ücret, ödeme planı ve kapora
- Düğün günü çalışacak ekip ve çalışma saatleri
- Tedarikçi sözleşmelerinin kimin adına yapılacağı
- İptal, erteleme ve iade koşulları
- Mücbir sebep durumları
- Ek hizmetlerin ücretlendirmesi

## Organizatörle verimli çalışmak

- İlk görüşmede bütçenizi, misafir sayınızı ve hayalinizdeki düğünü açıkça anlatın.
- Beğendiğiniz düğünlerin görsellerini paylaşın.
- Karar vericilerin kim olduğunu netleştirin (çift mi, aileler mi).
- Haftalık veya iki haftalık düzenli görüşmeler planlayın.

Organizatörle çalışsanız bile görevlerinizi ve bütçenizi DüğünOS'ta takip ederek her şeyi tek yerde görebilirsiniz.

Düğün hazırlığının tamamı için [düğün hazırlık listesi](/rehber/dugun-hazirlik-listesi), bütçe için [düğün bütçesi nasıl hazırlanır](/rehber/dugun-butcesi-nasil-hazirlanir) rehberlerimize bakın.`,
    faq: [
      { q: "Düğün organizasyon firması ne iş yapar?", a: "Hizmet kapsamına göre mekân ve tedarikçi seçimi, bütçe yönetimi, konsept ve dekor, düğün günü akışının yönetimi ve tedarikçi koordinasyonu gibi işleri üstlenir." },
      { q: "Düğün organizatörü ne zaman tutulmalı?", a: "Tam planlama için düğünden olabildiğince erken, mekân seçiminden önce görüşmek idealdir. Yalnızca düğün günü koordinasyonu için daha sonra da anlaşma yapılabilir." },
      { q: "Organizasyon firmaları nasıl ücretlendirir?", a: "Sabit ücret, bütçenin bir oranı veya tedarikçilerden komisyon gibi farklı modeller vardır. Firmaya ücretlendirme modelini açıkça sorun ve sözleşmede yazılı görün." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" }],
    related: ["dugun-hazirlik-listesi", "dugun-butcesi-nasil-hazirlanir", "dugun-gunu-akisi"],
  },
  {
    slug: "gelin-arabasi-susleme",
    title: "Gelin Arabası Süsleme: Çiçek, Kurdele ve Araç Seçimi Rehberi",
    metaTitle: "Gelin Arabası Süsleme Fikirleri ve Araç Seçimi",
    description: "Gelin arabası nasıl süslenir? Çiçek ve kurdele süsleme fikirleri, araç seçimi ve kiralama, gelin alma konvoyu, güvenlik ve gelinlikle araca binme ipuçları.",
    audience: "cift",
    keywords: ["gelin arabası süsleme", "gelin arabası", "gelin arabası kiralama", "gelin alma", "düğün konvoyu"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Gelin arabasını süslemekten araç seçimine, gelin alma konvoyundan güvenliğe kadar bilmeniz gerekenler.",
    body: `Gelin arabası, gelin almanın ve düğün gününün en sembolik unsurlarından biridir. Araç seçimi, süsleme ve konvoy planı iyi yapıldığında hem güzel fotoğraflar çıkar hem de gün sorunsuz akar.

## Araç seçimi

Gelin arabası seçerken görünümün yanında pratik konuları da düşünün:

- **Gelinlik uyumu:** Kabarık bir gelinlikle binilecekse geniş arka koltuklu, kapısı geniş açılan bir araç seçin. Alçak spor araçlara gelinlikle binmek zor olabilir.
- **İklimlendirme:** Yaz düğünlerinde klima, kış düğünlerinde ısıtma önemlidir.
- **Klasik araçlar:** Klasik ve vintage araçlar fotoğraflarda çok etkileyici görünür, ancak klimasız olabilir ve arıza riski daha yüksek olabilir. Kiralama firmasına yedek araç olup olmadığını sorun.
- **Kendi aracınız veya bir yakınınızın aracı:** Bütçe dostu bir seçenektir. Aracın temiz ve bakımlı olduğundan emin olun.

## Kiralama yaparken sorulacak sorular

- Kiralama süresi ne kadar ve ek saat ücreti var mı?
- Şoför dahil mi?
- Süsleme kiralama paketine dahil mi?
- Araç arızalanırsa yedek araç var mı?
- Kapora ve iptal koşulları nedir?
- Aracın sigortası neleri kapsıyor?

## Süsleme fikirleri

**Klasik süsleme**
- Kaput üzerine çapraz veya V şeklinde çiçek aranjmanı
- Kapı kollarına kurdele ve küçük çiçek buketleri
- Ön kaputa kalp veya oval çiçek düzenlemesi

**Sade ve modern süsleme**
- Yalnızca ön ızgaraya veya kaput ucuna küçük bir çiçek demeti
- Beyaz veya pudra rengi kurdelelerle zarif bir düzen
- Arka cama "Just Married" veya "Yeni Evliler" yazılı bir pano

**Doğal ve kır temalı süsleme**
- Okaliptüs, kuru çiçek ve yeşilliklerle hazırlanmış bir aranjman
- Jüt ve dantel kurdeleler

## Süslemede dikkat edilecekler

- **Görüş açısı:** Süslemeler sürücünün görüşünü kesmemelidir. Ön cam ve aynalar açık kalmalıdır.
- **Araç boyası:** Süslemeyi sabitlemek için kullanılan vantuz ve bantların boyaya zarar vermemesine dikkat edin. Kiralık araçlarda süslemeyi firmanın yapmasını tercih edin.
- **Rüzgâr ve hız:** Süslemeler yolda uçmayacak şekilde sağlam bağlanmalıdır.
- **Taze çiçekler:** Sıcak havalarda taze çiçekler çabuk solabilir. Süslemeyi gelin alma saatine yakın yaptırın.

## Gelin alma konvoyu ve güvenlik

Gelin alma konvoyu düğünün eğlenceli bir parçasıdır, ancak trafik güvenliği her şeyden önce gelir:

- Konvoyda tehlikeli manevralar yapılmamalı, trafik kurallarına uyulmalıdır.
- Araçlardan sarkmak, yolu kapatmak ve aşırı hız hem yasaktır hem de ciddi kazalara yol açabilir.
- Konvoyda korna kullanımını makul tutun; özellikle hastane ve okul çevrelerinde dikkatli olun.
- Konvoy güzergâhını önceden belirleyin ve sürücülerle paylaşın.
- Havai fişek ve maytap gibi patlayıcıları araçlarda ve konvoyda kullanmayın.

## Gelinlikle araca binme ve inme

- Araca önce oturun, ardından bacaklarınızı içeri alın. Eteği bir yardımcının toplaması işi kolaylaştırır.
- İnerken önce bacaklarınızı dışarı çıkarın, sonra destek alarak kalkın.
- Duvak ve kuyruğun kapıya sıkışmamasına dikkat edin.

Gelin alma geleneği ve düğün günü sırası için [düğün günü akışı](/rehber/dugun-gunu-akisi) rehberimize bakın.`,
    faq: [
      { q: "Gelin arabası nasıl süslenir?", a: "En yaygın süsleme kaput üzerine çiçek aranjmanı ve kapı kollarına kurdeledir. Süslemeler sürücünün görüşünü kesmemeli, boyaya zarar vermemeli ve yolda uçmayacak şekilde sağlam bağlanmalıdır." },
      { q: "Gelin arabası kiralarken nelere dikkat edilmeli?", a: "Kiralama süresi, şoför ve süslemenin dahil olup olmadığı, arıza halinde yedek araç, kapora, iptal koşulları ve sigorta kapsamını sorun. Kabarık gelinlik için geniş arka koltuklu araç seçin." },
      { q: "Gelin alma konvoyunda nelere dikkat edilmeli?", a: "Trafik kurallarına uyulmalı, tehlikeli manevralar, araçtan sarkma, yol kapatma ve aşırı hızdan kaçınılmalıdır. Havai fişek ve patlayıcılar araçlarda kullanılmamalıdır." },
    ],
    services: [{ label: "Gelin arabası", href: "/kategori/gelin-arabasi" }, { label: "Çiçekçi", href: "/kategori/cicekci" }, { label: "VIP transfer", href: "/kategori/vip-transfer" }],
    related: ["dugun-gunu-akisi", "gelin-buketi-secimi", "gelin-dugun-gunu-cantasi"],
  },
  {
    slug: "nedime-gorevleri",
    title: "Nedime Nedir, Görevleri Nelerdir? Nedime Seçimi ve Kıyafeti",
    metaTitle: "Nedime Nedir? Nedime Görevleri, Seçimi ve Kıyafeti",
    description: "Nedime kimdir ve görevleri nelerdir? Düğün öncesi ve düğün günü nedime görevleri, nedime seçimi, nedime kıyafeti fikirleri ve gelinin nedimelere teşekkür hediyeleri.",
    audience: "gelin",
    keywords: ["nedime", "nedime görevleri", "nedime nedir", "nedime kıyafeti", "baş nedime"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinin en yakın yardımcıları: nedime seçimi, düğün öncesi ve düğün günü görevleri, kıyafet ve teşekkür hediyeleri.",
    body: `Nedime, düğün sürecinde gelinin yanında olan, hazırlıklarda ve düğün günü ona destek veren yakın arkadaşı veya akrabasıdır. Damadın sağdıcına karşılık gelir. Türkiye'de nedimelik geleneği giderek yaygınlaşıyor ve düğünün en samimi rollerinden biri haline geliyor.

## Nedime nasıl seçilir?

- **Yakınlık:** Nedimeler genellikle gelinin en yakın arkadaşları, kız kardeşleri veya kuzenleridir.
- **Sayı:** Kesin bir kural yoktur. Bir baş nedime ve birkaç nedime yaygın bir düzendir. Sayıyı düğünün büyüklüğüne ve kendi çevrenize göre belirleyin.
- **Zaman ve imkân:** Nedimelik zaman ve bazen masraf gerektirir. Seçeceğiniz kişilerin bu süreçte yanınızda olabilecek durumda olup olmadığını düşünün.
- **Baş nedime:** Nedimeler arasında koordinasyonu sağlayacak, gelinin en yakınındaki kişidir.

Nedime olmayı teklif ederken bunun ne anlama geldiğini, hangi etkinliklere katılım beklendiğini ve olası masrafları açıkça konuşun.

## Düğün öncesi görevler

- **Gelinlik alışverişi:** Gelinin gelinlik provalarına eşlik etmek ve dürüst fikir vermek.
- **Bekârlığa veda partisi:** Baş nedime genellikle partinin organizasyonunu üstlenir. Fikirler için [bekârlığa veda partisi fikirleri](/rehber/bekarliga-veda-partisi-fikirleri) rehberimize bakın.
- **Kına gecesi:** Kına gecesinin hazırlığına, süslemesine ve oyunlarına destek olmak.
- **Hazırlık işleri:** Nikâh şekeri paketleme, masa kartları hazırlama gibi el işlerine yardım etmek.
- **Duygusal destek:** Düğün öncesi stresli dönemde gelini dinlemek ve moral vermek.

## Düğün günü görevleri

- Gelinle birlikte sabah hazırlığında bulunmak
- Gelin çantasını taşımak ve gerektiğinde içinden ihtiyaç duyulan şeyi bulmak
- Gelinliğin kuyruğunu ve duvağını düzeltmek, fotoğraflardan önce son kontrolü yapmak
- Gelinin su içmesini ve bir şeyler yemesini sağlamak
- Gelinin tuvalete gitmesine yardım etmek
- Misafirleri yönlendirmek ve gelini gereksiz sorulardan korumak
- Gerekirse bir konuşma yapmak; örnekler için [düğün konuşması örnekleri](/rehber/dugun-konusmasi-ornekleri) rehberimize bakın

Gelin çantasının içeriği için [gelin düğün günü çantası](/rehber/gelin-dugun-gunu-cantasi) rehberimiz nedimeler için de faydalıdır.

## Nedime kıyafeti

Nedime kıyafetlerinde birkaç farklı yaklaşım vardır:

- **Aynı model, aynı renk:** Klasik ve bütünlüklü bir görünüm.
- **Aynı renk, farklı model:** Her nedime kendi bedenine ve zevkine uygun modeli seçer.
- **Aynı renk paleti, farklı tonlar:** Örneğin pudra, gül kurusu ve şampanya tonlarının bir arada kullanımı.
- **Serbest seçim, belirli bir renk sınırı:** Nedimelere bir renk aralığı verilir.

Nedime kıyafetinin kim tarafından karşılanacağını baştan konuşun. Bazı gelinler kıyafetleri hediye eder, bazılarında nedimeler kendi kıyafetlerini alır.

## Nedimelere teşekkür hediyeleri

Düğün sonrası veya düğün sabahı nedimelere verilen küçük bir hediye, emekleri için güzel bir teşekkürdür:

- İsimlerinin işlendiği bornoz veya pijama (düğün sabahı hazırlıkta giyilebilir)
- Takı (küpe, bileklik veya kolye)
- Kişiselleştirilmiş bir kutu ve el yazısı bir mektup
- Birlikte yapılacak bir etkinlik (spa günü, akşam yemeği)

Damadın yardımcısı için [sağdıç nedir, görevleri neler](/rehber/sagdic-nedir-gorevleri) rehberimize bakın.`,
    faq: [
      { q: "Nedime ne demek?", a: "Nedime, düğün sürecinde gelinin yanında olan, hazırlıklarda ve düğün günü ona destek veren yakın arkadaşı veya akrabasıdır. Damadın sağdıcına karşılık gelir." },
      { q: "Kaç nedime olmalı?", a: "Kesin bir kural yoktur. Bir baş nedime ve birkaç nedime yaygın bir düzendir. Sayıyı düğünün büyüklüğüne ve kendi çevrenize göre belirleyin." },
      { q: "Nedime kıyafetini kim öder?", a: "Bu konuda tek bir kural yoktur. Bazı gelinler kıyafetleri hediye eder, bazılarında nedimeler kendi kıyafetlerini alır. Baştan açıkça konuşmak en sağlıklısıdır." },
    ],
    services: [{ label: "Abiye", href: "/kategori/abiye" }, { label: "Kuaför", href: "/kategori/kuafor" }, { label: "Makyaj", href: "/kategori/makyaj" }],
    related: ["sagdic-nedir-gorevleri", "bekarliga-veda-partisi-fikirleri", "gelin-dugun-gunu-cantasi"],
  },
  {
    slug: "dugun-eglence-fikirleri",
    title: "Düğün Eğlence Fikirleri: Misafirleri Eğlendirecek Aktiviteler",
    metaTitle: "Düğün Eğlence Fikirleri: Misafirler İçin Aktiviteler",
    description: "Düğünde misafirleri eğlendirecek fikirler: fotoğraf köşesi, canlı performanslar, oyunlar, çocuk köşesi, sürpriz şovlar ve gece boyunca enerjiyi yüksek tutmanın yolları.",
    audience: "cift",
    keywords: ["düğün eğlence fikirleri", "düğünde yapılacak eğlenceler", "düğün aktiviteleri", "düğün fotoğraf köşesi", "düğün sürprizleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Misafirlerinizin yıllarca konuşacağı bir düğün için fotoğraf köşesinden canlı performanslara eğlence fikirleri.",
    body: `Düğünün başarısı çoğu zaman misafirlerin ne kadar eğlendiğiyle ölçülür. Müzik ve dans düğünün kalbidir, ancak küçük eklemeler geceyi unutulmaz kılabilir. Aşağıdaki fikirlerden düğününüzün tarzına ve bütçenize uygun olanları seçin.

## Fotoğraf köşesi

Fotoğraf köşesi, her yaştan misafirin sevdiği ve gecenin en eğlenceli anılarını üreten bir alandır:

- **Fon:** Çiçek duvarı, balon kemer, neon yazı veya düğün temasına uygun bir pano.
- **Aksesuarlar:** Şapkalar, gözlükler, konuşma balonları ve esprili tabelalar.
- **Anında baskı:** Fotoğrafların anında basıldığı bir düzen, misafirlere hatıra bırakır.
- **Hatıra defteri:** Misafirlerin basılan fotoğraflarını yapıştırıp not yazdığı bir defter, çift için çok değerli bir hatıra olur.

## Canlı performanslar

- **Canlı müzik:** Karşılama sırasında akustik bir gitar, keman veya piyano performansı.
- **Dans gösterisi:** Profesyonel dansçıların yaptığı kısa bir gösteri veya misafirleri dansa davet eden bir performans.
- **Yöresel ekipler:** Davul zurna, zeybek veya horon ekibi, özellikle büyük aile düğünlerinde coşkuyu artırır.
- **Sürpriz performans:** Gelin ve damadın arkadaşlarının hazırladığı bir dans veya şarkı.

## Misafirler için oyunlar ve etkinlikler

- **Ayakkabı oyunu:** Gelin ve damadın sırt sırta oturup sorulara ayakkabı kaldırarak cevap verdiği eğlenceli bir oyun.
- **Masa yarışmaları:** Masalara çift hakkında sorular içeren kartlar koyun; en çok doğru cevabı veren masa ödül kazansın.
- **Dilek ağacı:** Misafirlerin çifte dileklerini yazıp astığı bir ağaç veya pano.
- **Dans yarışması:** En uzun süre dans eden çift veya en iyi dans eden masa için küçük ödüller.

## Çocuk köşesi

Düğünde çok sayıda çocuk varsa ayrı bir çocuk köşesi hem çocukların hem ebeveynlerin rahat etmesini sağlar:

- Boyama kitapları, oyuncaklar ve basit oyunlar
- Bir animatör veya bakıcı
- Çocuklar için ayrı bir menü ve atıştırmalıklar
- Güvenli ve gözetim altındaki bir alan

## İkram sürprizleri

- **Gece atıştırmalıkları:** Gece yarısına doğru servis edilen dürüm, tost veya çorba, eğlenceye devam eden misafirlere enerji verir.
- **Tatlı istasyonu:** Pamuk şeker, dondurma veya waffle köşesi.
- **Kahve köşesi:** Türk kahvesi veya espresso servisi, gecenin ilerleyen saatlerinde çok sevilir.

## Gecenin enerjisini yüksek tutmak

- **Programı akıcı tutun:** Konuşmalar ve törenler arasında uzun boşluklar bırakmayın.
- **Dans pistini erken açın:** Yemekten sonra dans pistini hemen açmak, misafirlerin enerjisi düşmeden eğlenceye geçmeyi sağlar.
- **Aydınlatma:** Eğlence bölümünde ışıkları kısmak ve renkli ışıklar kullanmak dans atmosferi yaratır.
- **Müzik çeşitliliği:** Her yaş grubunun sevdiği şarkılara yer verin.

## Güvenlik notu

Havai fişek, meşale, soğuk ateş ve benzeri piroteknik gösteriler yalnızca mekânın izin verdiği durumlarda ve yetkili ekiplerce yapılmalıdır. Kapalı alanlarda ve kalabalığın yakınında bu tür gösterilerden kaçının.

Müzik planı için [düğün müziği: DJ mi orkestra mı](/rehber/dugun-muzigi-dj-orkestra), gece akışı için [düğün günü akışı](/rehber/dugun-gunu-akisi) rehberlerimize bakın.`,
    faq: [
      { q: "Düğünde misafirler nasıl eğlendirilir?", a: "Fotoğraf köşesi, canlı performanslar, masa yarışmaları, dilek ağacı, çocuk köşesi ve gece atıştırmalıkları misafirleri eğlendirmenin popüler yollarıdır. Programı akıcı tutmak ve dans pistini erken açmak da enerjiyi yüksek tutar." },
      { q: "Düğünde ayakkabı oyunu nasıl oynanır?", a: "Gelin ve damat sırt sırta oturur, her biri bir elinde kendi, diğer elinde eşinin ayakkabısını tutar. Sunucunun sorularına, cevabın kim olduğunu gösteren ayakkabıyı kaldırarak cevap verirler." },
      { q: "Düğünde havai fişek kullanılabilir mi?", a: "Yalnızca mekânın izin verdiği durumlarda ve yetkili ekiplerce, güvenlik kurallarına uygun şekilde yapılmalıdır. Kapalı alanlarda ve kalabalığın yakınında kaçınılmalıdır." },
    ],
    services: [{ label: "DJ", href: "/kategori/dj" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["dugun-muzigi-dj-orkestra", "dugun-gunu-akisi", "ilk-dans-hazirligi"],
  },
];
