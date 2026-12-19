import type { Guide } from "./types";

/** Kına gecesi ve bekârlığa veda kümesi. Kural: uydurma rakam/fiyat yok; yöresel farklılıklar belirtilir. */
const D = "2026-12-16";

export const EK_KINA: Guide[] = [
  {
    slug: "bekarliga-veda-partisi-fikirleri",
    title: "Bekârlığa Veda Partisi Fikirleri: Gelin İçin Planlama Rehberi",
    metaTitle: "Bekârlığa Veda Partisi Fikirleri ve Planlama Rehberi",
    description: "Gelin için bekârlığa veda partisi nasıl planlanır? Tema ve konsept fikirleri, mekân seçenekleri, oyunlar, süsleme, hediye ve partiyi kimin organize ettiği hakkında rehber.",
    audience: "gelin",
    topic: "kina",
    keywords: ["bekarlığa veda", "bekarlığa veda partisi", "bekarlığa veda fikirleri", "bekarlığa veda konsepti", "bekarlığa veda oyunları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Evde pijama partisinden tekne turuna, temalı bir akşam yemeğinden spa gününe kadar bekârlığa veda için fikirler ve planlama adımları.",
    body: `Bekârlığa veda partisi, gelinin en yakın arkadaşlarıyla düğün öncesi stresini unutup eğlendiği bir kutlamadır. Kına gecesinden farklı olarak daha çok arkadaş çevresine yöneliktir ve geleneksel kurallara bağlı değildir.

## Partiyi kim organize eder?

Genellikle gelinin en yakın arkadaşı veya nedimesi organize eder. Gelinin sürpriz mi yoksa birlikte planlama mı istediği önceden bilinmeli; bazı gelinler sürprizden hoşlanmaz.

## Ne zaman yapılır?

Düğünden **birkaç hafta önce** yapmak en rahatıdır. Düğünden hemen önceki günlere bırakmak gelini yorabilir ve davetlilerin programını zorlaştırabilir.

## Konsept ve tema fikirleri

- **Pijama partisi:** Evde film, yüz maskeleri, atıştırmalıklar ve fotoğraf köşesi.
- **Akşam yemeği:** Sevilen bir restoranda özel bir masa, kişiye özel menü kartları.
- **Spa günü:** Masaj, cilt bakımı ve öğle yemeği; düğün öncesi dinlenmek için ideal.
- **Tekne turu:** Kıyı şehirlerinde gün batımı turu.
- **Atölye:** Seramik, mum yapımı, çiçek aranjmanı veya yemek atölyesi.
- **Hafta sonu kaçamağı:** Yakın bir şehre veya doğaya kısa bir gezi.
- **Renk teması:** Herkesin pudra, beyaz veya belirli bir renkte giyindiği bir parti; gelin farklı renkte.

## Planlama adımları

1. Gelinin tercihlerini (kalabalık mı samimi mi, ev mi dışarısı mı) öğrenin.
2. Davetli listesini gelinle birlikte belirleyin.
3. Bütçeyi ve masrafın nasıl paylaşılacağını davetlilere baştan açıkça söyleyin.
4. Tarih için davetlilerin müsaitliğini toplayın.
5. Mekân veya ev, süsleme, yemek ve aktiviteleri planlayın.
6. Fotoğrafçı mı tutulacak, yoksa arkadaşlar mı çekecek? Karar verin.

## Bekârlığa veda oyunları

- **Gelini ne kadar tanıyorsun?** Gelinle ilgili sorular; en çok bilen kazanır.
- **Damat ne dedi?** Damada önceden sorulan soruların cevaplarını gelinin tahmin etmesi.
- **Anı kavanozu:** Herkes geline bir anı veya tavsiye yazar; kavanoz düğünden sonra açılır.
- **Fotoğraf görevi listesi:** Gece boyunca tamamlanacak eğlenceli fotoğraf görevleri.

Oyunlarda gelini rahatsız edecek veya utandıracak içeriklerden kaçının.

## Süsleme ve aksesuar

- Gelin için taç, kuşak veya farklı renkte bir kıyafet
- Balonlar, fotoğraf köşesi ve isim yazılı pankart
- Davetlilere küçük hediyeler (mum, kişiye özel bileklik, mini parfüm)

## Kına gecesiyle birleştirmek

Bazı gelinler kına gecesinin ikinci yarısını arkadaşlarıyla modern bir eğlenceye dönüştürüyor. Ayrıntılar için [kına gecesi rehberi](/rehber/kina-gecesi-nasil-yapilir) ve [kına gecesi oyunları](/rehber/kina-gecesi-oyunlari).`,
    faq: [
      { q: "Bekârlığa veda partisi ne zaman yapılır?", a: "Genellikle düğünden birkaç hafta önce yapılır. Düğünden hemen önceki günlere bırakmak gelini yorabilir." },
      { q: "Bekârlığa veda partisini kim düzenler?", a: "Genellikle gelinin en yakın arkadaşı veya nedimesi düzenler. Gelinin sürprizden hoşlanıp hoşlanmadığını önceden öğrenmek önemlidir." },
      { q: "Bekârlığa veda ile kına gecesi aynı şey mi?", a: "Hayır. Kına gecesi aile ağırlıklı geleneksel bir törendir; bekârlığa veda ise arkadaş çevresiyle yapılan, geleneksel kurallara bağlı olmayan bir kutlamadır." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Tekne düğünü ve tekne turu", href: "/kategori/tekne-dugunu" }, { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" }],
    related: ["kina-gecesi-nasil-yapilir", "kina-gecesi-oyunlari", "erkek-bekarliga-veda"],
  },
  {
    slug: "erkek-bekarliga-veda",
    title: "Damat İçin Bekârlığa Veda: Fikirler ve Planlama",
    metaTitle: "Damat İçin Bekârlığa Veda Fikirleri ve Planlama",
    description: "Damat için bekârlığa veda nasıl planlanır? Maç ve spor etkinlikleri, doğa ve kamp, yemek, kısa şehir gezisi fikirleri; organizasyon, bütçe paylaşımı ve dikkat edilmesi gerekenler.",
    audience: "damat",
    topic: "kina",
    keywords: ["erkek bekarlığa veda", "damat bekarlığa veda", "bekarlığa veda erkek fikirleri", "bekarlığa veda partisi erkek"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Halı saha maçından kamp ateşine, mangal partisinden kısa bir şehir kaçamağına kadar damat ve arkadaşları için bekârlığa veda fikirleri.",
    body: `Damat için bekârlığa veda, düğün telaşı başlamadan önce arkadaşlarla birlikte geçirilen bir gündür. Kimi damat için sakin bir akşam yemeği, kimi için hareketli bir hafta sonudur. Önemli olan damadın gerçekten keyif alacağı bir program yapmaktır.

## Kim organize eder?

Genellikle sağdıç veya damadın en yakın arkadaşı organize eder ([sağdıcın görevleri](/rehber/sagdic-nedir-gorevleri)). Damadın tercihlerini öğrenmek ve gelinle de koordineli olmak, programın sorunsuz geçmesini sağlar.

## Zamanlama

Düğünden **birkaç hafta önce** yapmak idealdir. Düğünden bir gün önce yapılan programlar, düğün günü damadın yorgun olmasına yol açabilir.

## Fikirler

### Spor ve aktivite
- Halı saha maçı (damat takımına karşı arkadaşlar)
- Karting, paintball veya kaçış odası
- Bisiklet turu, doğa yürüyüşü
- Rafting veya su sporları (mevsime ve bölgeye göre)

### Doğa ve kamp
- Bir gecelik kamp, kamp ateşi ve mangal
- Göl veya orman kenarında bungalov kiralama

### Yemek ve sohbet
- Sevilen bir restoranda özel bir akşam yemeği
- Evde mangal ve maç izleme gecesi
- Yemek atölyesi veya barbekü yarışması

### Kısa gezi
- Yakın bir şehre hafta sonu kaçamağı
- Tekne turu

## Planlama adımları

1. Damadın hangi tarzı istediğini öğrenin.
2. Davetli listesini damatla birlikte belirleyin.
3. Bütçeyi ve paylaşımı en başta konuşun; herkesin bütçesine uygun bir program seçin.
4. Rezervasyonları erken yapın; kalabalık gruplar için yer bulmak zorlaşabilir.
5. Ulaşım planı yapın; alkol alınacaksa araç kullanılmayacak şekilde planlayın.

## Dikkat edilecekler

- Damadın sınırlarına ve ailelerin hassasiyetlerine saygı gösterin.
- Fotoğraf ve videoları sosyal medyada paylaşmadan önce damada sorun.
- Riskli etkinliklerde (su sporları, ekstrem sporlar) lisanslı işletmelerle çalışın ve güvenlik kurallarına uyun.

Gelin için fikirler: [bekârlığa veda partisi fikirleri](/rehber/bekarliga-veda-partisi-fikirleri).`,
    faq: [
      { q: "Damat için bekârlığa veda ne zaman yapılır?", a: "Genellikle düğünden birkaç hafta önce yapılır; böylece damat düğün gününe dinlenmiş girer." },
      { q: "Erkek bekârlığa veda partisini kim düzenler?", a: "Genellikle sağdıç veya damadın en yakın arkadaşı düzenler." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Villa ve otel", href: "/kategori/villa-ve-otel" }],
    related: ["sagdic-nedir-gorevleri", "damat-tirasi", "bekarliga-veda-partisi-fikirleri"],
  },
  {
    slug: "kina-gecesi-oyunlari",
    title: "Kına Gecesi Oyunları ve Eğlence Fikirleri",
    metaTitle: "Kına Gecesi Oyunları ve Eğlence Fikirleri",
    description: "Kına gecesinde oynanacak oyunlar ve eğlence fikirleri: geleneksel kına oyunları, gelin ve damadı tanıma yarışmaları, dans ve müzik, misafirleri katan etkinlikler.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına gecesi oyunları", "kına gecesi eğlenceleri", "kına gecesi etkinlikleri", "kına oyunları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Geleneksel kına oyunlarından modern yarışmalara kadar kına gecesini hareketlendirecek eğlence fikirleri ve akış önerisi.",
    body: `Kına gecesinin duygusal bir bölümü olduğu kadar eğlenceli bir bölümü de vardır. İyi planlanmış birkaç oyun ve etkinlik, misafirleri kaynaştırır ve gecenin enerjisini yüksek tutar.

## Gecenin akışında oyunların yeri

Kına gecesi genellikle iki bölümden oluşur: geleneksel kına töreni ve eğlence. Oyunları **kına yakıldıktan sonraki** eğlence bölümüne koymak, duygusal anla neşeli anı birbirinden ayırır. Ayrıntılı akış için [kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir) rehberimize bakın.

## Geleneksel oyunlar ve âdetler

> Geleneksel kına âdetleri yöreden yöreye değişir. Aşağıdakiler yaygın uygulamalardan örneklerdir.

- **Gelinin etrafında mumlarla dönme:** Kına türküleri eşliğinde genç kızlar ellerinde mumlarla gelinin etrafında döner.
- **Avuç açtırma:** Gelin, kına yakılmadan önce avucunu açmak için kayınvalidesinden veya damat tarafından hediye bekler.
- **Halay ve yöresel oyunlar:** Bölgenize özgü oyunlar, misafirlerin hepsini piste çeker.
- **Kına dağıtımı:** Gece sonunda kına, misafirlere bereket dileğiyle dağıtılır.

## Modern kına oyunları

- **Gelini ne kadar tanıyorsun?** Gelinle ilgili 10–15 soru; en çok bilen misafire küçük bir ödül.
- **Damat mı gelin mi?** "Kim daha geç kalır?", "Kim önce özür diler?" gibi sorulara çiftin aynı anda kart kaldırarak cevap vermesi (damat da katılıyorsa).
- **Dans yarışması:** Gruplar halinde kısa danslar; gelin jüri olur.
- **Şarkı tahmin:** DJ'in çaldığı şarkının ilk saniyelerinden tahmin.
- **Anı kartları:** Misafirler çifte tavsiye veya dilek yazar; kartlar bir kutuda toplanır.
- **Fotoğraf köşesi:** Aksesuarlar ve isim panosuyla anlık fotoğraflar.

## Çocuklar için

Kına gecelerine çocuklar da sık katılır. Ayrı bir boyama köşesi veya küçük bir oyun alanı, hem çocukları hem de ebeveynleri rahatlatır.

## Müzik ve eğlence

- Kına türkülerini ve yöresel şarkıları DJ'e veya müzisyenlere önceden listeleyin.
- Geleneksel bölümden sonra daha modern bir çalma listesine geçin.
- Canlı müzik düşünüyorsanız saz ekibi veya darbuka gibi seçenekleri araştırın.

## Planlama ipuçları

- Oyunları önceden hazırlayın: kartlar, sorular, ödüller.
- Bir sunucu belirleyin (bir arkadaş veya nedime); oyunları o yönetsin.
- Oyun sayısını 2–3 ile sınırlayın; gecenin akışını bölmesin.`,
    faq: [
      { q: "Kına gecesinde hangi oyunlar oynanır?", a: "Geleneksel olarak gelinin etrafında mumlarla dönme, halay ve yöresel oyunlar; modern olarak 'gelini ne kadar tanıyorsun' yarışması, dans yarışması ve şarkı tahmin oyunları sık tercih edilir." },
      { q: "Kına gecesinde oyunlar ne zaman oynanır?", a: "Genellikle kına yakıldıktan sonraki eğlence bölümünde oynanır; böylece duygusal tören ile eğlence birbirinden ayrılır." },
    ],
    services: [{ label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "DJ", href: "/kategori/dj" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }],
    related: ["kina-gecesi-nasil-yapilir", "kina-tepsisi-ve-kina-keseleri", "bekarliga-veda-partisi-fikirleri"],
  },
  {
    slug: "kinalik-ve-bindalli-secimi",
    title: "Kınalık ve Bindallı Seçimi: Kına Gecesi Kıyafet Rehberi",
    metaTitle: "Kınalık ve Bindallı Seçimi: Kına Gecesi Kıyafet Rehberi",
    description: "Kına gecesinde gelin ne giyer? Bindallı ve kınalık modelleri, renk seçimi, kına örtüsü (duvak), kiralama mı satın alma mı, misafirler için kıyafet önerileri ve aksesuarlar.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kınalık", "bindallı", "kına gecesi kıyafeti", "kınalık modelleri", "kına örtüsü"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Bindallı mı, modern kınalık mı? Kına gecesi kıyafetini seçerken renk, kumaş, kiralama ve aksesuar ipuçları.",
    body: `Kına gecesinin en dikkat çeken detaylarından biri gelinin kıyafetidir. Geleneksel bindallıdan modern kınalıklara kadar seçenekler çoğaldı; doğru seçim gecenin tarzına ve gelinin zevkine bağlı.

## Bindallı nedir?

Bindallı, genellikle kadife üzerine sırma veya varak işlemeli, Osmanlı döneminden günümüze ulaşan geleneksel bir kıyafettir. Adını, işlemelerdeki dal motiflerinden alır. Bordo, kırmızı ve mor tonlarında yaygındır.

## Kınalık modelleri

- **Geleneksel bindallı:** Uzun, işlemeli, kadife. Geleneksel kına gecelerinin klasik tercihi.
- **Modern kınalık:** Bindallı motiflerini daha hafif kumaşlar ve modern kesimlerle birleştiren modeller.
- **Kaftan:** Rahat, akışkan ve şık; uzun süren eğlencelerde konforlu.
- **İki parça:** Tören için bindallı, eğlence bölümü için daha rahat ikinci bir kıyafet.

## Renk seçimi

Kırmızı, bordo ve mor tonları geleneğin sembolü olarak en çok tercih edilen renklerdir. Modern kına gecelerinde **yeşil, lacivert, altın** ve pastel tonlar da kullanılıyor. Kına gecesi konseptinizi ve süslemeyi kıyafetle uyumlu düşünün.

## Kına örtüsü (duvak)

Gelinin başına, kına töreni sırasında genellikle kırmızı bir örtü örtülür. Örtü, kıyafetle uyumlu işlemeli olabilir. Ağır bir taç veya başlık takılacaksa saç modelini kuaförünüzle buna göre planlayın.

## Kiralama mı satın alma mı?

| | Kiralama | Satın alma |
|---|---|---|
| Uygun olduğu durum | Tek gecelik kullanım | Saklamak, aileye bırakmak |
| Dikkat | Teslim/iade, temizlik, hasar koşulları | Tadilat ve teslim süresi |

Aileden kalan bir bindallıyı kullanmak da güzel bir gelenektir; tadilat ve temizlik için zaman bırakın.

## Aksesuarlar

- Altın veya altın rengi takılar (gerdanlık, küpe, bilezik)
- Kemer veya kuşak
- Rahat ayakkabı: Kına gecesi uzun süren bir ayakta duruş ve dans gecesidir.

## Misafirler ne giymeli?

Davetiyede bir renk teması belirtilmişse ona uyulur. Belirtilmemişse şık ama rahat kıyafetler uygundur. Bazı kına gecelerinde gelinin yakın arkadaşları ve kızkardeşleri de uyumlu renklerde giyinir; bunu önceden konuşun.

## Ne zaman almalı?

Kınalık için düğünden **2–3 ay önce** karar vermek tadilat için yeterli zaman bırakır. [Gelin hazırlık takvimi](/rehber/dugun-oncesi-gelin-hazirlik-takvimi) yazımızda tüm kıyafet provalarının zamanlamasını bulabilirsiniz.`,
    faq: [
      { q: "Kına gecesinde gelin ne giyer?", a: "Geleneksel olarak işlemeli bir bindallı veya kınalık giyilir ve başa kırmızı bir kına örtüsü örtülür. Modern kına gecelerinde kaftan ve modern kesimli kınalıklar da tercih edilir." },
      { q: "Bindallı nedir?", a: "Genellikle kadife üzerine sırma veya varak işlemeli, adını dal motiflerinden alan geleneksel bir kıyafettir." },
      { q: "Kınalık kiralanır mı?", a: "Evet, birçok firma kınalık ve bindallı kiralama hizmeti verir. Teslim/iade günleri, temizlik ve hasar koşullarını yazılı alın." },
    ],
    services: [{ label: "Abiye ve nişanlık", href: "/kategori/abiye" }, { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "Kuaför", href: "/kategori/kuafor" }],
    related: ["kina-gecesi-nasil-yapilir", "kina-tepsisi-ve-kina-keseleri", "gelinlik-secimi-rehberi"],
  },
  {
    slug: "kina-tepsisi-ve-kina-keseleri",
    title: "Kına Tepsisi ve Kına Keseleri Nasıl Hazırlanır?",
    metaTitle: "Kına Tepsisi ve Kına Keseleri Nasıl Hazırlanır?",
    description: "Kına tepsisinde neler olur, kına nasıl hazırlanır ve yakılır? Kına kesesi ve misafir hediyesi fikirleri, kına tepsisi süsleme ve kına gecesi malzeme listesi.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına tepsisi", "kına kesesi", "kına nasıl hazırlanır", "kına hediyelik", "kına malzemeleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına tepsisinin içinde neler olmalı, kına nasıl karılır, misafirlere ne dağıtılır? Kına gecesi malzemeleri için tam liste.",
    body: `Kına tepsisi, kına gecesinin merkezindeki objedir: içinde kına, mumlar ve süslemeler bulunur ve tören sırasında misafirlerin elinden eline dolaşır. Kına keseleri ise misafirlere gecenin hatırası olarak dağıtılır.

## Kına tepsisinde neler olur?

- Hazırlanmış kına (bir kase veya kapta)
- Mumlar (genellikle tepsinin kenarlarına dizilir)
- Gelinin avucuna konacak **altın** veya bozuk para (yöreye göre)
- Kınayı sarmak için tül veya bez ve eldiven
- Süsleme: çiçek, kurdele, tül
- Bazı yörelerde şeker veya lokum

## Kına nasıl hazırlanır?

1. Kına tozunu bir kaseye koyun.
2. Ilık su (bazı ailelerde demlenmiş çay veya limon suyu) ile yavaş yavaş karıştırarak yoğurt kıvamına getirin.
3. Karışımı bir süre dinlendirin; kına, dinlendikçe daha iyi renk verir. Kullandığınız ürünün talimatlarına uyun.

> **Sağlık uyarısı:** Hassas cilt veya alerji geçmişi olanlar kınayı önceden küçük bir alanda denemelidir. "Siyah kına" olarak satılan bazı ürünler, cilt reaksiyonlarına yol açabilen boyalar içerebilir; doğal kına tercih edin ve ürün içeriğini okuyun.

## Kına nasıl yakılır?

- Gelenekte kına genellikle **mutlu evliliği olan** bir kadın tarafından gelinin avucuna yakılır.
- Gelin avucunu açmak için hediye bekler; hediye verildikten sonra kına avuca konur.
- Kına konulan avuç tül veya bezle sarılır, eldiven giydirilir.
- Bazı ailelerde damadın serçe parmağına da kına yakılır.

## Kına kesesi ve misafir hediyeleri

Misafirlere dağıtılan küçük keseler, gecenin hatırası olur.

- **Klasik kına kesesi:** Tül veya kumaş kese içinde bir miktar kına ve küçük bir not.
- **Kişiselleştirilmiş:** Gelinin adı ve kına gecesinin tarihi yazılı etiket.
- **Alternatifler:** Mini mum, lokum, kolonya, çiçek tohumu, el yapımı sabun.

Kese sayısını misafir sayısına göre ve biraz yedekli hesaplayın.

## Kına tepsisi süsleme fikirleri

- Kırmızı-altın klasik; pudra-beyaz modern
- Tepsinin ortasına çiçek aranjmanı
- LED mumlar (kapalı mekânlarda ve çocukların olduğu ortamlarda daha güvenli)
- Gelin ve damadın baş harfleri

## Kına gecesi malzeme listesi

| Malzeme | Not |
|---|---|
| Kına tozu | Doğal, içeriği belli ürün |
| Kına tepsisi | Satın alma veya organizasyon firmasından |
| Mumlar | Gerçek veya LED |
| Kına örtüsü | Gelin için |
| Tül, eldiven | Kınayı sarmak için |
| Kına keseleri | Misafir sayısı + yedek |
| Altın / hediye | Avuç açtırma için (damat tarafı, yöreye göre) |

Organizasyon firmasıyla çalışıyorsanız bu malzemelerin pakete dahil olup olmadığını yazılı alın. Gecenin tüm akışı için [kına gecesi rehberi](/rehber/kina-gecesi-nasil-yapilir).`,
    faq: [
      { q: "Kına tepsisinde neler olur?", a: "Hazırlanmış kına, mumlar, gelinin avucuna konacak altın veya para, kınayı sarmak için tül ve eldiven ile çiçek ve kurdele gibi süslemeler bulunur." },
      { q: "Kına nasıl karılır?", a: "Kına tozu ılık su ile yavaş yavaş karıştırılarak yoğurt kıvamına getirilir ve bir süre dinlendirilir. Kullandığınız ürünün talimatlarına uyun." },
      { q: "Kına gecesinde misafirlere ne dağıtılır?", a: "Geleneksel olarak küçük keselerde kına dağıtılır. Mini mum, lokum, kolonya veya el yapımı sabun da tercih edilen alternatiflerdir." },
    ],
    services: [{ label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }, { label: "Nikâh şekeri ve hediyelik", href: "/kategori/nikah-sekeri" }],
    related: ["kina-gecesi-nasil-yapilir", "kinalik-ve-bindalli-secimi", "kina-gecesi-menusu"],
  },
  {
    slug: "kina-gecesi-menusu",
    title: "Kına Gecesi Menüsü ve İkram Fikirleri",
    metaTitle: "Kına Gecesi Menüsü: İkram ve Yemek Fikirleri",
    description: "Kına gecesinde ne ikram edilir? Evde ve mekânda kına gecesi menüsü, tatlı-tuzlu ikram fikirleri, kına şerbeti, miktar planlama ve catering ile çalışırken dikkat edilecekler.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına gecesi menüsü", "kına gecesi ikramları", "kına gecesi yemekleri", "kına şerbeti", "kına gecesi ikram listesi"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kuru pastadan şerbete, sofradan büfeye: kına gecesi için ikram fikirleri ve misafir sayısına göre planlama ipuçları.",
    body: `Kına gecesinde ikramlar, misafirlere duyulan saygının ve ev sahipliğinin bir göstergesi olarak kabul edilir. Gecenin tarzına ve saatine göre hafif ikramlardan tam bir akşam yemeğine kadar farklı seçenekler var.

## Önce gecenin formatını belirleyin

- **Akşam yemeğinden sonra başlayan bir gece:** Hafif ikramlar (tatlı, kuru pasta, meyve, içecek) yeterlidir.
- **Akşam yemeği saatinde başlayan bir gece:** Misafirler yemek bekleyecektir; büfe veya servisli bir menü planlayın.
- **Kına salonu veya restoran:** Menü genellikle mekânın paketlerinden seçilir; neyin dahil olduğunu yazılı alın.

## Klasik kına gecesi ikramları

### Tatlılar
- Baklava, şöbiyet gibi şerbetli tatlılar
- Lokum ve akide şekeri
- Kuru pasta ve kurabiye çeşitleri
- Sütlü tatlılar (kazandibi, keşkül) — soğuk zincire dikkat

### Tuzlular
- Börek çeşitleri, poğaça, açma
- Sarma ve dolma
- Kanepe ve mini sandviçler
- Peynir ve zeytin tabakları

### İçecekler
- **Kına şerbeti:** Gül, vişne veya limon şerbeti, geleneksel kına gecesi içeceğidir.
- Türk kahvesi ve çay
- Ayran, meyve suyu ve su

## Modern ikram fikirleri

- **Tatlı masası:** Gelin ve damadın isimleriyle süslenmiş kurabiyeler, cupcake'ler ve makaronlar.
- **Meze büfesi:** Soğuk mezeler, peynir tabakları ve kuru meyveler.
- **Kahve köşesi:** Türk kahvesi ve lokum servisi; fotoğraf için de güzel bir köşe.

## Miktar nasıl planlanır?

- Kesin misafir sayısını önceden toplayın.
- Gecenin süresi uzadıkça ikram ihtiyacı artar; tatlı ve tuzlu dengesini koruyun.
- Catering veya pastaneyle çalışıyorsanız kişi başı porsiyon önerisi isteyin ve **yazılı teklif** alın.
- Çocuklar, diyet ihtiyacı olanlar ve vejetaryen misafirler için alternatif düşünün.

## Evde ikram hazırlarken

- Yemekleri aile ve yakınlar arasında paylaştırın; bir kişiye yük bindirmeyin.
- Servis ve toplama için birkaç gönüllü belirleyin.
- Tek kullanımlık ürünler yerine kiralık tabak-bardak seçeneklerini de değerlendirin.
- Sıcak havalarda soğuk zincir gerektiren yiyeceklere dikkat edin.

Gecenin tamamı için [kına gecesi rehberimize](/rehber/kina-gecesi-nasil-yapilir) göz atın.`,
    faq: [
      { q: "Kına gecesinde ne ikram edilir?", a: "Geleneksel olarak baklava, lokum, kuru pasta, börek ve kına şerbeti ikram edilir. Gece akşam yemeği saatinde başlıyorsa büfe veya servisli bir yemek planlanır." },
      { q: "Kına şerbeti nedir?", a: "Kına gecelerinde geleneksel olarak ikram edilen, gül, vişne veya limon gibi tatlarda hazırlanan şerbettir." },
    ],
    services: [{ label: "Catering", href: "/kategori/catering" }, { label: "Düğün pastası ve tatlı", href: "/kategori/dugun-pastasi" }, { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" }],
    related: ["kina-gecesi-nasil-yapilir", "kina-tepsisi-ve-kina-keseleri", "dugun-pastasi-secimi"],
  },
];
