import type { Guide } from "./types";

/** 131. dalga: yurt dışı balayı rotaları 2 — Kızıldeniz (Mısır), Mauritius, Seyşeller, Zanzibar, Sri Lanka, Japonya, İspanya, Portekiz. */
const D = "2026-12-19";

const NOT_YD = "> **Önemli:** Vize, pasaport geçerlilik süresi, giriş koşulları ve sağlık gereklilikleri ülkeye ve döneme göre değişir. Plan yapmadan önce ilgili ülkenin resmi kaynaklarından ve Dışişleri Bakanlığı'ndan güncel bilgiyi kontrol edin; seyahat sağlık sigortası yaptırmayı unutmayın.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZOTUZBIR: Guide[] = [
  {
    slug: "kizildeniz-misir-balayi",
    title: "Kızıldeniz ve Mısır Balayı Rehberi: Mercanlar ve Piramitler",
    metaTitle: "Mısır ve Kızıldeniz Balayı Rehberi",
    description: "Şarm el-Şeyh ve Hurghada gibi Kızıldeniz tatil bölgeleriyle Kahire ve Nil rotasını birleştiren balayı için mevsim, otel, dalış, kültürel kurallar ve planlama önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["mısır balayı", "şarm el şeyh balayı", "hurghada balayı", "kızıldeniz dalış", "kahire piramitler gezisi"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kızıldeniz'in mercan resifleri ve Mısır'ın antik eserleriyle deniz ve tarihi birleştiren balayı planı.",
    body: `Mısır, Kızıldeniz kıyısındaki mercan resifleri ve sıcak denizi ile piramitler ve Nil vadisinin binlerce yıllık tarihini aynı rotada sunar. Kış aylarında bile deniz tatili yapmak isteyen çiftler için de dikkat çekici bir seçenektir.

## Kızıldeniz bölgeleri

- **Şarm el-Şeyh:** Sina yarımadasında, dalış ve şnorkel noktalarıyla bilinen tatil bölgesi.
- **Hurghada:** Uzun sahil şeridi ve çok sayıda resort otel.
- **Marsa Alam:** Daha sakin, doğal resifleriyle dalış meraklılarına uygun.

Bu bölgelerde her şey dahil resort oteller yaygındır. Otelin önündeki resifin şnorkel için uygun olup olmadığını sormak, deniz keyfini büyük ölçüde etkiler.

## Tarih rotası

Kahire'de Gize piramitleri ve müzeler, Luksor'da tapınaklar ve Krallar Vadisi, Nil üzerinde tekne yolculuğu rotanın tarih ayağını oluşturur. Kızıldeniz tatilini iki üç günlük bir Kahire ya da Luksor gezisiyle birleştirmek yaygın bir plandır.

## Neler yapılır?

- Mercan resiflerinde şnorkel ve dalış
- Tekneyle ada ve resif turları
- Çöl safarisi ve gün batımı
- Piramitleri ve antik tapınakları gezmek
- Nil üzerinde akşam tekne turu

## Ne zaman gidilmeli?

Ekim ile nisan arası, sıcaklıkların gezmek için daha uygun olduğu dönemdir. Yaz aylarında Kızıldeniz kıyısı çok sıcak olabilir; tarihi alanları gezerken sabah erken saatleri tercih edin.

## Kültürel kurallar ve güvenlik

Dini alanlarda ve şehir merkezlerinde ölçülü giyinmek önerilir. Rehberli turlar ve lisanslı tur firmaları ile gezmek, tarihi alanlarda hem bilgi hem güvenlik sağlar. Güncel seyahat uyarılarını kontrol etmeyi unutmayın.

## Kaç gün?

Yalnızca deniz tatili için beş altı gece, tarih rotasıyla birlikte bir hafta ile on gün idealdir.

## Kimlere uygun?

Sıcak deniz, dalış ve tarihi bir arada isteyen çiftler için uygundur. Daha sakin bir ada atmosferi arayanlar [Maldivler balayı](/rehber/maldivler-balayi) yazısına da göz atabilir. Genel hazırlık için [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazısına bakabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Mısır balayı için en iyi dönem hangisi?", a: "Ekim ile nisan arası, sıcaklıkların gezmeye daha uygun olduğu dönemdir." },
      { q: "Kızıldeniz'de hangi bölge seçilmeli?", a: "Dalış için Şarm el-Şeyh ve Marsa Alam, geniş otel seçenekleri için Hurghada tercih edilebilir." },
      { q: "Deniz tatilini piramit gezisiyle birleştirebilir miyiz?", a: "Evet, Kızıldeniz tatiline iki üç günlük bir Kahire ya da Luksor gezisi eklemek yaygın bir plandır." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "maldivler-balayi", "dubai-balayi"],
  },
  {
    slug: "mauritius-balayi",
    title: "Mauritius Balayı Rehberi: Lagünler, Dağlar ve Ada Kültürü",
    metaTitle: "Mauritius Balayı Rehberi",
    description: "Hint Okyanusu'ndaki Mauritius'ta balayı için kıyı bölgeleri, otel seçimi, lagün aktiviteleri, iç bölgelerdeki doğa rotaları, mevsimler ve planlama ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["mauritius balayı", "mauritius otelleri", "mauritius ne zaman gidilir", "hint okyanusu balayı", "mauritius'ta ne yapılır"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Turkuaz lagünleri, volkanik dağları ve çok kültürlü yapısıyla Mauritius'ta balayı planlama rehberi.",
    body: `Mauritius, Hint Okyanusu'nda mercan resifleriyle çevrili lagünleri, volkanik dağları ve çok kültürlü yapısıyla balayı çiftlerine hem plaj keyfi hem de keşif imkanı sunan bir adadır. Maldivler'e göre daha büyük bir ada olduğu için otelden çıkıp gezmek de mümkündür.

## Kıyı bölgeleri

- **Kuzey:** Sakin denizler, plajlar ve canlı bir atmosfer.
- **Doğu:** Uzun kumsallar ve lüks resort oteller.
- **Batı:** Gün batımı manzaraları ve sakin lagünler.
- **Güney:** Daha vahşi doğa, dalgalı kıyılar ve dağ manzaraları.

Rüzgar ve deniz koşulları mevsime göre kıyıdan kıyıya değişebilir; otel seçerken bu bilgiyi sorun.

## Neler yapılır?

- Lagünde şnorkel, kano ve cam tabanlı tekne turu
- Katamaranla çevre adacıklara tur
- Doğa parklarında şelale ve manzara yürüyüşleri
- Renkli toprak alanları gibi doğal oluşumları görmek
- Yerel pazarlarda adanın mutfağını tatmak

## Ne zaman gidilmeli?

Mauritius güney yarımkürede olduğu için mevsimler bizimkinin tersidir. Kış aylarımız orada yaz dönemidir ve daha sıcak, zaman zaman yağışlı geçer. Genel olarak ilkbahar ve sonbahar ayları ılıman ve kuru bir hava sunar.

## Otel seçimi

Balayı paketlerinde özel akşam yemekleri, spa ve oda yükseltmesi gibi seçenekler bulunabilir. Yarım pansiyon ya da her şey dahil gibi planları, otel dışında yemek yeme isteğinize göre seçin. Ayrıntılar için [balayı oteli seçimi](/rehber/balayi-oteli-secimi) yazısına bakabilirsiniz.

## Ulaşım

Mauritius'a genellikle aktarmalı uçuşlarla ulaşılır. Ada içinde gezmek için taksi, kiralık araç ya da otelin düzenlediği turlar kullanılabilir. Trafiğin soldan aktığını unutmayın.

## Kaç gün?

Uzun yolculuk nedeniyle en az bir hafta önerilir.

## Kimlere uygun?

Plaj keyfi ile doğa gezilerini birleştirmek isteyen, tek bir otelde kapalı kalmak istemeyen çiftlere uygundur. Benzer rotalar için [Seyşeller balayı](/rehber/seyseller-balayi) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Mauritius'a balayı için ne zaman gidilmeli?", a: "İlkbahar ve sonbahar ayları genellikle ılıman ve kurudur. Mevsimler güney yarımkürede ters olduğu için kışımız orada yazdır." },
      { q: "Mauritius'ta hangi kıyıda kalınmalı?", a: "Gün batımı için batı, uzun kumsallar için doğu, sakin denizler için kuzey tercih edilebilir; mevsimsel rüzgarları da sorun." },
      { q: "Mauritius balayı kaç gün olmalı?", a: "Uzun yolculuk nedeniyle en az bir hafta önerilir." },
    ],
    services: SERVIS,
    related: ["seyseller-balayi", "maldivler-balayi", "balayi-oteli-secimi"],
  },
  {
    slug: "seyseller-balayi",
    title: "Seyşeller Balayı Rehberi: Granit Kayalar ve Saklı Plajlar",
    metaTitle: "Seyşeller Balayı Rehberi: Adalar ve Planlama",
    description: "Seyşeller'de balayı için Mahé, Praslin ve La Digue adalarının farkları, adalar arası ulaşım, plajlar, doğa parkları, mevsimler ve konaklama önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["seyşeller balayı", "la digue", "praslin", "seyşeller otelleri", "seyşeller ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Granit kayaları, saklı plajları ve tropik ormanlarıyla Seyşeller'de ada hoplama balayı.",
    body: `Seyşeller, dev granit kayaların süslediği plajları, tropik ormanları ve berrak sularıyla dünyanın en fotojenik balayı rotalarından biridir. Birkaç adayı birleştiren bir rota, her adanın farklı karakterini yaşamanızı sağlar.

## Başlıca adalar

- **Mahé:** En büyük ada; uluslararası havalimanı, başkent ve çok sayıda plaj.
- **Praslin:** Palmiye ormanları ve sakin plajlarıyla bilinir.
- **La Digue:** Küçük, bisikletle gezilen, granit kayalı ünlü plajların adası.

Çoğu çift Mahé'ye iner, ardından Praslin ve La Digue'ye geçer.

## Adalar arası ulaşım

Mahé ile Praslin arasında feribot ve kısa iç hat uçuşları, Praslin ile La Digue arasında kısa feribot seferleri bulunur. Deniz dalgalı olduğunda feribot yolculuğu sarsıntılı olabilir; deniz tutması yaşayanlar önlem almalıdır.

## Neler yapılır?

- Granit kayalarla çevrili plajlarda yüzmek ve fotoğraf çekmek
- La Digue'de bisikletle ada turu
- Doğa parklarında palmiye ormanı yürüyüşü
- Tekneyle çevre adacıklara gitmek ve şnorkel
- Adanın Kreol mutfağını tatmak

## Ne zaman gidilmeli?

Seyşeller'de hava yıl boyu sıcaktır. Rüzgar yönünün değiştiği geçiş dönemleri genellikle denizin en sakin olduğu zamanlardır; plajların koşulları mevsime göre değişebilir.

## Konaklama

Mahé ve Praslin'de büyük resort oteller ile küçük butik konaklamalar bir aradadır. La Digue'de ise daha çok küçük pansiyonlar ve butik oteller bulunur. Her adada iki üç gece kalmak dengeli bir plan olur.

## Kaç gün?

Uzun yolculuk ve ada geçişleri nedeniyle en az bir hafta, ideal olarak on gün önerilir.

## Bütçe

Seyşeller, konaklama ve yeme içme açısından yüksek bütçeli bir rota olabilir. Önceden plan yapmak için [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama) yazısına bakabilirsiniz.

## Kimlere uygun?

Doğayı, sakin plajları ve keşfetmeyi seven çiftler için çok uygundur. Benzer bir rota için [Mauritius balayı](/rehber/mauritius-balayi) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Seyşeller'de hangi adalar gezilmeli?", a: "Mahé, Praslin ve La Digue en çok tercih edilen üçlüdür; her birinde iki üç gece kalmak dengeli olur." },
      { q: "Seyşeller'de adalar arası nasıl geçilir?", a: "Feribot ve kısa iç hat uçuşlarıyla. Deniz dalgalı olduğunda feribot sarsıntılı olabilir." },
      { q: "Seyşeller balayı kaç gün olmalı?", a: "En az bir hafta, ideal olarak on gün önerilir." },
    ],
    services: SERVIS,
    related: ["mauritius-balayi", "maldivler-balayi", "balayi-butcesi-planlama"],
  },
  {
    slug: "zanzibar-balayi",
    title: "Zanzibar Balayı Rehberi: Baharat Adası ve Hint Okyanusu",
    metaTitle: "Zanzibar Balayı Rehberi",
    description: "Zanzibar'da balayı için Taş Şehir, kuzey ve doğu kıyı plajları, gelgit etkisi, baharat turu, safari ile birleştirme, mevsimler ve sağlık hazırlıkları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["zanzibar balayı", "zanzibar otelleri", "zanzibar safari", "taş şehir zanzibar", "zanzibar ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Beyaz kumsallar, tarihi Taş Şehir ve baharat bahçeleriyle Zanzibar'da egzotik bir balayı.",
    body: `Zanzibar, Hint Okyanusu'nun beyaz kumsallı plajları, tarihi Taş Şehir'i ve baharat bahçeleriyle egzotik bir balayı arayan çiftler için dikkat çekici bir adadır. Afrika kıtasındaki bir safari ile birleştirilebilmesi de rotayı çok özel kılar.

## Taş Şehir

Adanın tarihi merkezi olan Taş Şehir, dar sokakları, oymalı ahşap kapıları ve farklı kültürlerin izlerini taşıyan yapılarıyla rotanın kültürel durağıdır. Bir iki geceyi burada geçirmek, sahildeki günlerle güzel bir denge kurar.

## Plajlar ve gelgit

- **Kuzey kıyısı:** Gelgit etkisi daha az, gün batımı manzaraları güzel.
- **Doğu kıyısı:** Uzun plajlar ve sakin oteller; gelgit nedeniyle deniz gün içinde uzaklaşabilir.

Gelgit saatleri yüzme planlarınızı etkileyebileceği için otelden bilgi alın.

## Neler yapılır?

- Baharat bahçelerinde rehberli tur
- Tekneyle kum adacıklarına ve resiflere gitmek
- Şnorkel ve dalış
- Taş Şehir'de gün batımı ve gece pazarları
- Yerel köylerde kültürel deneyimler

## Safari ile birleştirme

Bazı çiftler balayının ilk bölümünü Tanzanya'daki milli parklarda safari ile geçirip ardından Zanzibar'da dinlenmeyi tercih eder. Bu rota için lisanslı ve güvenilir tur firmalarıyla çalışmak önemlidir.

## Ne zaman gidilmeli?

Kurak dönemler genellikle yaz ortası ile sonbahar başı ve kış ortasıdır. Uzun yağış mevsiminde bazı oteller kapanabilir.

## Sağlık hazırlığı

Gidiş öncesi aşı ve sıtma önlemleri için bir sağlık kuruluşuna danışmak önemlidir. Sivrisinek kovucu, güneş kremi ve şişe su kullanımı önerilir. Ayrıntılar için [balayında sağlık ve sigorta](/rehber/balayinda-saglik-ve-sigorta) yazısına bakabilirsiniz.

## Kaç gün?

Yalnızca ada için bir hafta, safari ile birlikte on ila on dört gün önerilir.

## Kimlere uygun?

Egzotik plajlar, farklı kültürler ve macera arayan çiftler için uygundur. Genel plan için [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazısına göz atın.

${NOT_YD}`,
    faq: [
      { q: "Zanzibar'da hangi kıyıda kalınmalı?", a: "Gelgit etkisinin daha az olduğu kuzey kıyısı yüzmek için, sakin oteller için doğu kıyısı tercih edilebilir." },
      { q: "Zanzibar safari ile birleştirilebilir mi?", a: "Evet, Tanzanya'daki milli parklarda safari ve ardından Zanzibar'da dinlenmek yaygın bir rotadır." },
      { q: "Zanzibar'a gitmeden önce aşı gerekir mi?", a: "Aşı ve sağlık önlemleri için gitmeden önce bir sağlık kuruluşuna danışın." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "balayinda-saglik-ve-sigorta", "seyseller-balayi"],
  },
  {
    slug: "sri-lanka-balayi",
    title: "Sri Lanka Balayı Rehberi: Çay Bahçeleri, Tren ve Plajlar",
    metaTitle: "Sri Lanka Balayı Rehberi",
    description: "Sri Lanka'da balayı için kültür üçgeni, çay bahçeleri ve manzaralı tren yolculuğu, güney plajları, safari parkları, mevsimler ve rota önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["sri lanka balayı", "sri lanka turu", "sri lanka tren yolculuğu", "sri lanka plajları", "sri lanka ne zaman gidilir"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Antik kentler, yeşil çay bahçeleri ve tropik plajlarla Sri Lanka'da çok duraklı bir balayı.",
    body: `Sri Lanka, küçük bir adada antik kentler, yemyeşil çay bahçeleri, vahşi yaşam parkları ve tropik plajları bir araya getirir. Tek bir yerde kalmak yerine yolculuğun kendisini deneyime dönüştürmek isteyen çiftler için çok zengin bir balayı rotasıdır.

## Rota önerisi

- **Kültür üçgeni:** Antik kentler, kaya kaleleri ve tapınaklar.
- **Dağlık bölge:** Çay bahçeleri, serin hava ve şelaleler.
- **Safari parkları:** Fil ve diğer vahşi hayvanları doğal ortamında görmek.
- **Güney ve batı kıyıları:** Plajlar, sörf ve dinlenme.

On ila on dört günlük bir planda bu dört bölgeyi sırayla gezmek mümkündür.

## Manzaralı tren yolculuğu

Dağlık bölgedeki tren hattı, çay bahçeleri ve vadilerin arasından geçen manzarasıyla rotanın en sevilen deneyimlerindendir. Yoğun dönemlerde rezervasyonlu koltuklar çabuk dolabilir.

## Neler yapılır?

- Kaya kalelerine tırmanmak ve antik kentleri gezmek
- Çay fabrikalarını ve bahçelerini ziyaret etmek
- Cip safarisi
- Güney kıyısında plaj ve sörf
- Ayurveda masajı ve spa

## Ne zaman gidilmeli?

Ada iki farklı muson düzenine sahiptir; yağışlı dönem kıyıya göre değişir. Gideceğiniz bölgelere göre hava durumunu araştırarak rotanızı planlayın.

## Kültürel kurallar

Tapınaklarda omuz ve dizleri örten kıyafetler giyilir, ayakkabı ve şapka çıkarılır. Dini sembollerle fotoğraf çekerken saygılı olmak önemlidir.

## Ulaşım

Uzun mesafeler için şoförlü araç kiralamak ya da tren kullanmak yaygındır. Yollar virajlı olabileceği için mesafeleri süre olarak planlayın.

## Sağlık

Şişe su, sivrisinek kovucu ve güneş koruyucu bulundurun; gitmeden önce bir sağlık kuruluşundan önerileri alın: [balayında sağlık ve sigorta](/rehber/balayinda-saglik-ve-sigorta)

## Kimlere uygun?

Macera, doğa ve kültürü birleştiren aktif bir balayı isteyen çiftler için uygundur. Uzak doğu rotalarını karşılaştırmak için [Tayland balayı](/rehber/tayland-balayi) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Sri Lanka balayı kaç gün olmalı?", a: "Kültür, dağlar, safari ve plajı birleştirmek için on ila on dört gün önerilir." },
      { q: "Sri Lanka'ya ne zaman gidilmeli?", a: "Ada iki farklı muson düzenine sahip olduğu için gideceğiniz bölgeye göre hava durumunu araştırın." },
      { q: "Sri Lanka'da nasıl gezilir?", a: "Şoförlü araç ve tren en yaygın seçeneklerdir. Dağ bölgesindeki tren yolculuğu çok manzaralıdır." },
    ],
    services: SERVIS,
    related: ["tayland-balayi", "bali-balayi", "balayinda-saglik-ve-sigorta"],
  },
  {
    slug: "japonya-balayi",
    title: "Japonya Balayı Rehberi: Tokyo, Kyoto ve Geleneksel Hanlar",
    metaTitle: "Japonya Balayı Rehberi: Rota ve İpuçları",
    description: "Japonya'da balayı için Tokyo, Kyoto, Osaka ve Fuji çevresi rotası, hızlı tren yolculuğu, geleneksel han deneyimi, mevsimler, görgü kuralları ve planlama ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["japonya balayı", "tokyo kyoto turu", "japonya ne zaman gidilir", "ryokan", "japonya balayı rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Modern şehirler, tapınaklar ve geleneksel hanlarla Japonya'da farklı bir balayı deneyimi.",
    body: `Japonya, ışıl ışıl modern şehirleri ile sakin tapınak bahçelerini, geleneksel hanlarını ve eşsiz mutfağını bir arada sunar. Plaj tatili yerine kültür, yemek ve keşif odaklı bir balayı isteyen çiftler için çok özel bir rotadır.

## Klasik rota

- **Tokyo:** Farklı semtleri, alışveriş, müzeler ve gece manzaraları.
- **Fuji çevresi ya da Hakone:** Dağ manzarası ve kaplıcalı hanlar.
- **Kyoto:** Tapınaklar, bahçeler ve geleneksel sokaklar.
- **Osaka ve Nara:** Sokak lezzetleri ve tarihi parklar.

İki haftalık bir balayında bu rotayı acele etmeden gezmek mümkündür.

## Hızlı tren yolculuğu

Şehirler arasında hızlı trenler dakik ve rahattır. Çok duraklı rotalar için demiryolu geçiş kartlarının sizin planınız için avantajlı olup olmadığını önceden hesaplayın.

## Geleneksel han deneyimi

Kaplıcalı geleneksel bir handa bir iki gece geçirmek, yöresel akşam yemeği ve sıcak su havuzlarıyla balayının unutulmaz anlarından biri olabilir. Ortak kaplıca kurallarını ve özel kaplıcalı oda seçeneklerini önceden öğrenin.

## Neler yapılır?

- Kyoto'da tapınak ve bahçe gezileri
- Geleneksel çay seremonisine katılmak
- Tokyo'da farklı semtleri keşfetmek
- Yemek turuna katılmak
- Fuji manzaralı göller çevresinde yürüyüş

## Ne zaman gidilmeli?

İlkbaharda kiraz çiçekleri ve sonbaharda kızıl yapraklar en çok tercih edilen dönemlerdir; bu zamanlarda konaklama çabuk dolar. Yaz sıcak ve nemli, kış ise kuzeyde karlı olabilir.

## Görgü kuralları

Toplu taşımada sessiz olmak, bazı mekanlarda ayakkabı çıkarmak ve sırayla beklemek önemlidir. Bahşiş verilmez ve verildiğinde yanlış anlaşılabilir.

## İpuçları

- Büyük valizler için bagaj gönderme hizmetleri tren yolculuklarını kolaylaştırır.
- Nakit kullanımının yaygın olduğu yerler olabilir.

## Kimlere uygun?

Kültür, yemek ve şehir keşfini seven çiftler için idealdir. Genel hazırlık için [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazısına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "Japonya balayı için en güzel dönem hangisi?", a: "İlkbaharda kiraz çiçekleri ve sonbaharda kızıl yapraklar en çok tercih edilir; bu dönemlerde erken rezervasyon gerekir." },
      { q: "Japonya'da şehirler arası nasıl gezilir?", a: "Hızlı trenler en pratik seçenektir. Demiryolu geçiş kartlarının planınıza uygun olup olmadığını hesaplayın." },
      { q: "Japonya'da bahşiş verilir mi?", a: "Genellikle verilmez ve yanlış anlaşılabilir." },
    ],
    services: SERVIS,
    related: ["yurt-disi-balayi-planlama", "tayland-balayi", "sri-lanka-balayi"],
  },
  {
    slug: "ispanya-balayi",
    title: "İspanya Balayı Rehberi: Barselona, Endülüs ve Adalar",
    metaTitle: "İspanya Balayı Rehberi: Rota Önerileri",
    description: "İspanya'da balayı için Barselona, Madrid, Endülüs şehirleri ve Balear adaları rotası, şehirler arası ulaşım, yemek saatleri, mevsimler ve planlama ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["ispanya balayı", "barselona balayı", "endülüs turu", "mallorca balayı", "ispanya balayı rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Mimarisi, plajları ve canlı akşamlarıyla İspanya'da şehir ve deniz balayını birleştiren rota.",
    body: `İspanya, renkli mimarisi, Akdeniz plajları, flamenko gösterileri ve geç saatlere kadar süren akşam yemekleriyle enerjik bir balayı isteyen çiftler için güzel bir rotadır. Şehir gezisi ile deniz keyfini aynı planda birleştirmek kolaydır.

## Rota fikirleri

- **Barselona:** Modernist mimari, plajlar ve canlı mahalleler.
- **Madrid:** Müzeler, parklar ve meydanlar.
- **Endülüs (Sevilla, Granada, Kurtuba):** Endülüs mimarisi, avlulu evler ve flamenko.
- **Balear adaları:** Mallorca ve Menorca gibi adalarda koylar ve deniz.

Bir haftalık bir planda Barselona ve bir ada, on günlük bir planda Endülüs şehirleri de eklenebilir.

## Şehirler arası ulaşım

Büyük şehirler arasında hızlı trenler ve iç hat uçuşları bulunur. Adalara uçak ya da feribotla gidilir.

## Neler yapılır?

- Barselona'da mimari yapıları gezmek
- Granada'da tarihi sarayı ziyaret etmek (biletleri önceden almak önerilir)
- Sevilla'da flamenko gösterisi izlemek
- Tapas turuna çıkmak
- Adalarda koylarda yüzmek ve tekne turu

## Yemek saatleri

İspanya'da öğle ve akşam yemekleri ülkemize göre daha geç saatlerde yenir. Akşam yemeği için restoranların açılış saatlerini kontrol edin.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, şehir gezileri için en keyifli dönemlerdir. Yaz aylarında Endülüs çok sıcak olabilir; bu dönemde kıyı ve adalar daha uygundur.

## Güvenlik

Kalabalık turistik alanlarda yankesicilere karşı dikkatli olun; değerli eşyalarınızı önde taşıyın.

## Kaç gün?

Bir hafta ile on gün, iki üç durağı görmek için yeterlidir.

## Kimlere uygun?

Mimari, yemek, müzik ve deniz keyfini birlikte isteyen çiftlere uygundur. Akdeniz'in diğer kıyıları için [Portekiz balayı](/rehber/portekiz-balayi) ve [İtalya balayı](/rehber/italya-balayi) yazılarına göz atabilirsiniz.

${NOT_YD}`,
    faq: [
      { q: "İspanya balayı için hangi şehirler seçilmeli?", a: "Barselona ve bir ada klasik bir ikilidir; daha uzun planlarda Endülüs şehirleri eklenebilir." },
      { q: "İspanya'da yemek saatleri farklı mı?", a: "Evet, öğle ve akşam yemekleri genellikle daha geç saatlerde yenir." },
      { q: "Endülüs'e ne zaman gidilmeli?", a: "İlkbahar ve sonbahar en uygun dönemlerdir; yaz aylarında bölge çok sıcak olabilir." },
    ],
    services: SERVIS,
    related: ["portekiz-balayi", "italya-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "portekiz-balayi",
    title: "Portekiz Balayı Rehberi: Lizbon, Porto ve Algarve Kıyısı",
    metaTitle: "Portekiz Balayı Rehberi",
    description: "Portekiz'de balayı için Lizbon, Sintra, Porto ve Douro vadisi ile Algarve kıyısı rotası, ulaşım, yemek kültürü, mevsimler ve planlama ipuçları.",
    audience: "cift",
    topic: "balayi",
    keywords: ["portekiz balayı", "lizbon balayı", "porto gezisi", "algarve balayı", "portekiz balayı rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tepeli sokakları, çinili cepheleri ve Atlantik kıyılarıyla Portekiz'de sakin ve romantik bir balayı.",
    body: `Portekiz, tepelere kurulu çinili şehirleri, tramvayları, Atlantik'e bakan kayalık kıyıları ve samimi atmosferiyle Avrupa'da daha sakin ve romantik bir balayı isteyen çiftler için güzel bir seçenektir.

## Rota fikirleri

- **Lizbon:** Tepeli mahalleler, tramvaylar ve manzara terasları.
- **Sintra:** Masalsı saraylar ve ormanlarla çevrili tepeler; Lizbon'dan günübirlik gidilebilir.
- **Porto ve Douro vadisi:** Nehir kenarı, köprüler ve bağlarla kaplı vadiler.
- **Algarve:** Altın renkli kayalıklar, koylar ve plajlar.

Bir haftalık bir planda Lizbon ve Algarve, on günlük bir planda Porto da eklenebilir.

## Ulaşım

Lizbon ile Porto arasında trenle rahatça seyahat edilebilir. Algarve'ye tren, otobüs ya da araçla ulaşılır; kıyıdaki koyları gezmek için araç kiralamak işinizi kolaylaştırır.

## Neler yapılır?

- Lizbon'da tarihi tramvayla şehir turu
- Manzara terasında gün batımı
- Sintra'daki sarayları gezmek
- Porto'da nehir kenarında yürüyüş ve tekne turu
- Algarve'de mağara ve koylara tekne turu
- Portekiz mutfağının deniz ürünleri ve tatlılarını tatmak

## Ne zaman gidilmeli?

İlkbahar ve sonbahar şehir gezileri için idealdir. Yaz, Algarve kıyısında deniz için uygundur; Atlantik suyunun Akdeniz'e göre daha serin olabileceğini unutmayın.

## İpuçları

- Lizbon ve Porto'nun yokuşlu sokakları için rahat ayakkabı şarttır.
- Popüler saraylar ve müzeler için biletleri önceden almak sırada beklemeyi azaltır.

## Kaç gün?

Bir hafta ile on gün, iki üç durağı acele etmeden görmek için yeterlidir.

## Kimlere uygun?

Kalabalıktan uzak, samimi şehirler, iyi yemek ve okyanus manzarası arayan çiftlere uygundur. Yakın rotalar için [İspanya balayı](/rehber/ispanya-balayi) yazısına bakabilirsiniz.

## Bütçe

Şehir ve kıyı rotasını birleştirirken konaklama ve ulaşım kalemlerini önceden planlamak bütçeyi rahatlatır: [balayı bütçesi planlama](/rehber/balayi-butcesi-planlama)

${NOT_YD}`,
    faq: [
      { q: "Portekiz balayı için hangi şehirler seçilmeli?", a: "Lizbon ve Algarve klasik bir ikilidir; daha uzun planlarda Porto ve Douro vadisi eklenebilir." },
      { q: "Algarve'de deniz soğuk mu?", a: "Atlantik suyu Akdeniz'e göre daha serin olabilir; yaz ayları deniz için en uygun dönemdir." },
      { q: "Portekiz balayı kaç gün olmalı?", a: "Bir hafta ile on gün iki üç durak için yeterlidir." },
    ],
    services: SERVIS,
    related: ["ispanya-balayi", "balayi-butcesi-planlama", "yurt-disi-balayi-planlama"],
  },
];
