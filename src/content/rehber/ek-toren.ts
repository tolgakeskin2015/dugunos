import type { Guide } from "./types";

/** Nikâh, tören ve evlilik sürecinin ilk adımları (4. dalga). */
const D = "2026-12-16";

export const EK_TOREN: Guide[] = [
  {
    slug: "dugun-tarihi-secimi",
    title: "Düğün Tarihi Nasıl Seçilir? Mevsim, Gün ve Saat Rehberi",
    metaTitle: "Düğün Tarihi Nasıl Seçilir? Mevsim ve Gün Seçimi Rehberi",
    description: "Düğün tarihi seçerken mevsim, hafta içi ve hafta sonu farkı, bayramlar, resmî tatiller, mekân müsaitliği ve misafirlerin durumu gibi neleri dikkate almalı? Adım adım rehber.",
    audience: "cift",
    keywords: ["düğün tarihi seçimi", "düğün tarihi nasıl seçilir", "düğün için en iyi ay", "hafta içi düğün", "düğün sezonu"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün tarihini belirlemek, diğer tüm kararların başlangıcıdır. Mevsimden güne, bayramlardan mekân müsaitliğine kadar dikkat edilecekler.",
    body: `Düğün tarihi, düğün hazırlığının ilk ve en belirleyici kararıdır. Mekân, tedarikçiler, bütçe ve misafir katılımı büyük ölçüde bu karara bağlıdır. Tarihi seçerken yalnızca romantik bir gün değil, pratik koşulları da düşünmek gerekir.

## Önce esnekliğinizi belirleyin

Tarih seçimine başlamadan önce kendinize şunu sorun: belirli bir tarih mi istiyoruz, yoksa bir tarih aralığı mı? Esnek bir aralık, istediğiniz mekânı ve tedarikçileri bulma şansınızı artırır. Belirli bir gün (örneğin tanıştığınız günün yıldönümü) sizin için önemliyse, mekân ve tedarikçi seçiminde daha esnek olmanız gerekebilir.

## Mevsimlere göre düğün

| Mevsim | Artıları | Dikkat edilecekler |
|---|---|---|
| İlkbahar | Ilıman hava, çiçeklerin bolluğu | Yağmur ihtimali, değişken hava |
| Yaz | Uzun günler, açık hava imkânı, tatil dönemi | Yoğun talep, sıcak, bazı misafirlerin tatilde olması |
| Sonbahar | Ilıman hava, sıcak renkler | Yağmur başlangıcı, günlerin kısalması |
| Kış | Mekân müsaitliği, samimi atmosfer | Soğuk, kar ve ulaşım riski, kısa günler |

Türkiye'de yaz ayları ve erken sonbahar, düğünlerin en yoğun olduğu dönemlerdir. Bu dönemde popüler mekânlar ve tedarikçiler çok önceden dolabilir.

## Hafta içi mi, hafta sonu mu?

- **Cumartesi:** En çok tercih edilen gündür. Misafirlerin katılımı kolaydır, ancak mekân ve tedarikçiler için talep yüksektir.
- **Cuma ve pazar:** Cumartesiye göre daha müsait olabilir. Cuma akşamı düğünlerinde misafirlerin işten çıkıp gelebileceği bir saat seçin. Pazar düğünlerinde ertesi gün iş günü olduğu için gecenin bitiş saatini düşünün.
- **Hafta içi:** Bazı mekânlar hafta içi için daha uygun koşullar sunabilir. Ancak misafirlerin katılımı zorlaşabilir. Küçük düğünler ve nikâh törenleri için iyi bir seçenektir.

## Bayramlar ve resmî tatiller

- **Bayram tatilleri:** Uzun tatiller, şehir dışındaki misafirlerin gelmesini kolaylaştırabilir. Ancak birçok kişi tatile çıktığı için katılım düşebilir ve ulaşım ile konaklama fiyatları yükselebilir.
- **Ramazan ayı:** Birçok aile Ramazan ayında düğün yapmamayı tercih eder. Ramazan bayramı sonrasında ise düğünler yoğunlaşır.
- **Uzun hafta sonları:** Şehir dışı düğünler için avantajlıdır.

Dinî bayramların tarihleri her yıl değişir. Tarih seçmeden önce o yılın resmî tatil takvimini kontrol edin.

## Kontrol edilecek diğer tarihler

- Ailenin önemli üyelerinin müsaitliği (yurt dışında yaşayan akrabalar, askerlik, sınav dönemleri)
- Okulların açılış ve kapanış dönemleri (çocuklu aileler için)
- Şehirde büyük bir etkinlik, festival veya maç olup olmadığı (otel ve ulaşım fiyatları için)
- Gelin ve damadın iş yoğunluğu ve izin durumu
- Balayı için düşündüğünüz yerin mevsimi

## Saat seçimi

Düğün saati menüyü, ışığı ve misafir deneyimini etkiler:

- **Öğle düğünü:** Daha hafif bir menü ve gündüz ışığı. Yaşlı misafirler ve çocuklu aileler için rahattır.
- **Gün batımı:** Açık hava düğünlerinde en güzel fotoğraf ışığını sunar.
- **Akşam düğünü:** Klasik ve en yaygın seçenektir. Tam bir akşam yemeği ve uzun bir eğlence planlanır.

## Tarih seçimi adımları

1. İki üç tarih aralığı belirleyin.
2. Ailelerin ve önemli misafirlerin müsaitliğini sorun.
3. Beğendiğiniz mekânların bu tarihlerdeki müsaitliğini sorun.
4. Fotoğrafçı ve müzik gibi kritik tedarikçilerin müsaitliğini kontrol edin.
5. Tarihi kesinleştirin ve mekânla sözleşme yapın.
6. Misafirlerinize save the date ile duyurun.

Tarihi belirledikten sonra adım adım plan için [düğün hazırlık listesi](/rehber/dugun-hazirlik-listesi), duyuru için [save the date fikirleri](/rehber/save-the-date-fikirleri) rehberlerimize bakın.`,
    faq: [
      { q: "Düğün için en uygun ay hangisi?", a: "Tek bir doğru cevap yoktur. Yaz ve erken sonbahar en yoğun dönemlerdir; ilkbahar ve sonbahar ılıman hava sunar; kış ise mekân müsaitliği açısından avantajlı olabilir. Önceliklerinize göre seçin." },
      { q: "Hafta içi düğün yapmak mantıklı mı?", a: "Küçük düğünler ve nikâh törenleri için iyi bir seçenek olabilir; bazı mekânlar hafta içi daha uygun koşullar sunar. Ancak misafirlerin katılımı hafta sonuna göre zorlaşabilir." },
      { q: "Düğün tarihi ne kadar önceden belirlenmeli?", a: "Mekân ve tedarikçi müsaitliği için mümkün olduğunca erken belirleyin. Yoğun sezonda popüler mekânlar çok önceden dolabilir." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["dugun-hazirlik-listesi", "dugun-salonu-secimi", "save-the-date-fikirleri"],
  },
  {
    slug: "nikah-toreni-nasil-olur",
    title: "Nikâh Töreni Nasıl Olur? Adım Adım Resmî Nikâh Akışı",
    metaTitle: "Nikâh Töreni Nasıl Olur? Adım Adım Nikâh Akışı ve Hazırlık",
    description: "Resmî nikâh töreni nasıl gerçekleşir? Nikâh öncesi hazırlık, törenin adım adım akışı, nikâh memurunun soruları, imza, evlilik cüzdanı teslimi ve nikâh sonrası gelenekler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikah töreni", "nikah nasıl kıyılır", "resmi nikah", "nikah akışı", "evlendirme memuru"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh masasına oturmadan önce bilmeniz gerekenler: resmî nikâh töreninin adım adım akışı ve küçük ama önemli detaylar.",
    body: `Resmî nikâh, evliliğin hukuken başladığı andır. Tören genellikle kısa sürer, ancak heyecan nedeniyle birçok çift ne olacağını tam bilmeden masaya oturur. Bu rehber, nikâh töreninin nasıl ilerlediğini ve nelere dikkat etmeniz gerektiğini anlatır.

> Bu yazı genel bilgilendirme amaçlıdır. Uygulamanın ayrıntıları evlendirme memurluğuna göre farklılık gösterebilir; nikâhı kıyacağınız memurluğa sorun.

## Nikâh nerede kıyılır?

Resmî nikâh, evlendirme memuru önünde kıyılır. Yaygın seçenekler:

- **Belediye nikâh salonları:** Belediyelerin evlendirme dairelerine bağlı salonlar.
- **Müftülükler:** Müftülükler de resmî nikâh kıyma yetkisine sahiptir.
- **Mekânda nikâh:** Düğün salonu, otel veya kır mekânı gibi yerlerde, belediyenin evlendirme memurunun gelmesiyle kıyılan nikâh. Bu hizmetin koşullarını ve ücretini ilgili belediyeye sorun.

Başvuru belgeleri için [nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler) rehberimize bakın.

## Nikâh öncesi hazırlık

- **Belgeler:** Başvuru tamamlanmış olmalı. Nikâh günü gelin, damat ve şahitlerin geçerli kimlik belgelerini yanlarında getirmesi gerekir.
- **Şahitler:** İki şahit gereklidir. Şahitlerin nikâh saatinden önce orada olmalarını rica edin. Ayrıntılar için [nikâh şahidi](/rehber/nikah-sahidi) rehberimize bakın.
- **Erken varış:** Nikâh salonlarında törenler art arda yapılır. Belirtilen saatten önce orada olun.
- **Fotoğrafçı:** Salonun fotoğraf ve video kurallarını önceden öğrenin.

## Tören adım adım

Nikâh törenlerinin akışı genel hatlarıyla şöyledir:

1. **Karşılama ve oturma:** Gelin ve damat nikâh masasına oturur, şahitler yanlarında yer alır. Misafirler salona alınır.
2. **Nikâh memurunun konuşması:** Memur kısa bir konuşma yapabilir ve tarafların kimliklerini teyit eder.
3. **Rıza sorusu:** Nikâh memuru gelin ve damada ayrı ayrı, birbirleriyle evlenmeyi kabul edip etmediklerini sorar. Her iki tarafın da açıkça "evet" demesi gerekir.
4. **Şahitlerin teyidi:** Şahitlerin hazır bulunduğu teyit edilir.
5. **İmzalar:** Gelin, damat, şahitler ve nikâh memuru evlenme kayıtlarını imzalar.
6. **Evlilik ilanı:** Nikâh memuru, kanunun verdiği yetkiye dayanarak çiftin karı koca olduğunu ilan eder.
7. **Evlilik cüzdanı:** Evlilik cüzdanı genellikle geline teslim edilir.

Bütün bu akış çoğu zaman birkaç dakika sürer.

## Sık sorulan küçük detaylar

- **Ayağa basma geleneği:** Nikâh sırasında ya da imza anında eşlerin birbirinin ayağına basması, Türkiye'de yaygın ve eğlenceli bir gelenektir. Fotoğrafçınıza bu anı yakalamasını söyleyin.
- **Alyanslar:** Alyanslar nikâhtan sonra takılabilir. Alyansları kimin taşıyacağını önceden belirleyin.
- **Yüksek sesle "evet":** Heyecanla "evet" demek bazen kısık sesli olur; memurun duyabileceği şekilde net söyleyin.
- **Kalem ve imza:** İmzanızın kimliğinizdeki veya resmî belgelerinizdeki imzayla uyumlu olması sorun çıkmasını önler.

## Nikâh sonrası

- **Tebrikler ve fotoğraf:** Salondan çıkışta aileler ve misafirlerle tebrikleşme ve fotoğraf.
- **Nikâh şekeri dağıtımı:** Misafirlere nikâh şekeri dağıtılır. Fikirler için [nikâh şekeri fikirleri](/rehber/nikah-sekeri-fikirleri).
- **Resmî işlemler:** Nikâhtan sonraki işlemler için [evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler) rehberimize bakın.

Küçük bir kutlama planlıyorsanız [küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi) yazımıza göz atın.`,
    faq: [
      { q: "Nikâh töreni ne kadar sürer?", a: "Resmî nikâh töreni genellikle kısa sürer, çoğu zaman birkaç dakika içinde tamamlanır. Belediye salonlarında törenler art arda yapıldığı için zamanında orada olmak önemlidir." },
      { q: "Nikâhta kaç şahit gerekir?", a: "Resmî nikâhta iki şahit bulunur. Şahitlerin ergin ve ayırt etme gücüne sahip olması ve nikâh günü kimlik belgelerini getirmesi gerekir." },
      { q: "Evlilik cüzdanı kime verilir?", a: "Evlilik cüzdanı genellikle nikâh töreninin sonunda geline teslim edilir." },
      { q: "Nikâh mekânda kıyılabilir mi?", a: "Evet. Belediyenin evlendirme memurunun düğün mekânına gelmesiyle nikâh kıyılabilir. Koşulları ve ücreti ilgili belediyeye sorun." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["nikah-icin-gerekli-belgeler", "nikah-sahidi", "evlilik-sonrasi-resmi-islemler"],
  },
  {
    slug: "nikah-sahidi",
    title: "Nikâh Şahidi Kimler Olabilir? Şartlar, Belgeler ve Görevler",
    metaTitle: "Nikâh Şahidi Kimler Olabilir? Şartlar ve Görevler",
    description: "Nikâh şahidi kimler olabilir, kaç şahit gerekir, şahitlerin yanında hangi belgeler olmalı? Yabancı şahit, akraba şahit ve şahit seçerken dikkat edilecekler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikah şahidi", "nikah şahidi kimler olabilir", "nikah şahidi şartları", "nikah şahidi belgeler", "kaç nikah şahidi"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh şahidi olabilmek için gereken şartlar, şahitlerin getirmesi gereken belgeler ve şahit seçerken dikkat edilecekler.",
    body: `Resmî nikâhta şahitler, evliliğin hukuken geçerli bir şekilde kıyılmasının bir parçasıdır. Şahit seçimi çoğu zaman duygusal bir karardır, ancak bazı şartların da karşılanması gerekir.

> Bu yazı genel bilgilendirme amaçlıdır. Güncel uygulama için nikâhı kıyacağınız evlendirme memurluğuna danışın.

## Kaç şahit gerekir?

Türk Medeni Kanunu'na göre evlenme töreni iki tanık huzurunda yapılır. Uygulamada genellikle gelin ve damat tarafından birer şahit seçilir, ancak bu bir zorunluluk değildir; iki şahidin de aynı taraftan olması mümkündür.

## Nikâh şahidi olabilmenin şartları

Kanuna göre tanıkların **ergin** ve **ayırt etme gücüne sahip** olması gerekir. Pratikte bu şu anlama gelir:

- Şahit, kural olarak 18 yaşını doldurmuş olmalıdır. Ergin olmanın diğer yolları (örneğin evlilikle erginlik) için memurluğa danışın.
- Şahidin söylenenleri anlayabilecek ve tanıklık edebilecek durumda olması gerekir.
- Şahit, gelin veya damadın yakını olabilir. Anne, baba, kardeş veya arkadaşların şahit olmasına kural olarak engel yoktur.

## Şahitler hangi belgeleri getirmeli?

- Geçerli bir kimlik belgesi (T.C. kimlik kartı veya nüfus cüzdanı; yabancı uyruklu şahitler için pasaport)
- Memurluğun istediği başka bir belge varsa onu

Bazı memurluklar şahitlerin bilgilerini başvuru sırasında veya nikâhtan önce ister. Şahitlerinizin kimlik bilgilerini önceden hazır bulundurun.

## Yabancı uyruklu şahit

Yabancı uyruklu bir arkadaşınızın şahit olmasını istiyorsanız:

- Geçerli pasaportunu getirmesi gerekir.
- Türkçe bilmiyorsa törende tercüman bulundurulması gerekebilir.
- Memurluğa önceden bilgi vererek ek bir şart olup olmadığını sorun.

Yabancı uyruklu eşle evlilik için [yabancı ile evlilik](/rehber/yabanci-ile-evlilik) rehberimize bakın.

## Şahidin görevleri

Nikâh şahidinin hukuki görevi, töreni bizzat izleyip kayıtları imzalamaktır. Bunun yanında şahitlerden beklenen küçük şeyler:

- Nikâh saatinden önce orada olmak
- Kimlik belgesini unutmamak
- İmza anında hazır olmak
- Bazı ailelerde geleneksel olarak çifte bir hediye vermek veya takı takmak

## Şahit nasıl seçilir?

- **Yakınlık:** Hayatınızda önemli bir yeri olan, bu anı sizinle paylaşmasını istediğiniz kişileri seçin.
- **Güvenilirlik:** Nikâh günü zamanında orada olabileceğinden emin olduğunuz kişiler olsun.
- **Yedek şahit:** Son dakika aksiliklerine karşı bir yedek şahit belirleyin; nikâh günü belgelerini yanında taşısın.

Sağdıç ve nedime genellikle şahit olarak da seçilir. Görevleri için [sağdıç nedir, görevleri neler](/rehber/sagdic-nedir-gorevleri) ve [nedime görevleri](/rehber/nedime-gorevleri) rehberlerimize bakın.`,
    faq: [
      { q: "Nikâh şahidi kimler olabilir?", a: "Ergin ve ayırt etme gücüne sahip kişiler nikâh şahidi olabilir. Pratikte 18 yaşını doldurmuş, söylenenleri anlayabilecek durumdaki yakınlar veya arkadaşlar şahit olabilir." },
      { q: "Anne veya baba nikâh şahidi olabilir mi?", a: "Kural olarak evet. Anne, baba veya kardeşin şahit olmasına engel yoktur; yeter ki ergin ve ayırt etme gücüne sahip olsunlar." },
      { q: "Nikâh şahidi hangi belgeleri getirmeli?", a: "Geçerli bir kimlik belgesi getirmelidir. Yabancı uyruklu şahitler için pasaport gerekir. Memurluğun ek bir belge isteyip istemediğini önceden sorun." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }],
    related: ["nikah-toreni-nasil-olur", "nikah-icin-gerekli-belgeler", "sagdic-nedir-gorevleri"],
    sources: [{ label: "Türk Medeni Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf" }],
  },
  {
    slug: "soz-yuzugu-ve-nisan-yuzugu",
    title: "Söz Yüzüğü ve Nişan Yüzüğü: Farkları, Seçimi ve Hangi Ele Takılır?",
    metaTitle: "Söz Yüzüğü ve Nişan Yüzüğü Farkı: Hangi Ele Takılır?",
    description: "Söz yüzüğü ile nişan yüzüğü arasındaki fark nedir, hangi ele takılır, kim alır? Model ve malzeme seçimi, kurdele geleneği ve yüzüklerin alyansla birlikte kullanımı.",
    audience: "cift",
    keywords: ["söz yüzüğü", "nişan yüzüğü", "söz yüzüğü hangi ele takılır", "nişan yüzüğü hangi ele takılır", "söz ve nişan yüzüğü farkı"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Söz yüzüğü, nişan yüzüğü, tek taş ve alyans: hangisi ne zaman takılır, hangi ele takılır ve nasıl seçilir?",
    body: `Evlilik sürecinde birden fazla yüzükle karşılaşırsınız: tek taş, söz yüzüğü, nişan yüzüğü ve alyans. Bu yüzüklerin ne zaman ve hangi ele takıldığı aileden aileye değişebildiği için kafa karıştırıcı olabilir. Bu rehber yaygın uygulamaları özetler.

## Yüzüklerin sırası

| Yüzük | Ne zaman? | Kısaca |
|---|---|---|
| Tek taş | Evlilik teklifinde | Teklif sırasında verilen, genellikle pırlantalı yüzük |
| Söz yüzüğü | Söz töreninde | Ailelerin onayıyla yapılan söz kesiminde takılır |
| Nişan yüzüğü | Nişan töreninde | Kurdeleyle bağlanıp takılan, çoğu zaman sonradan alyans olarak kullanılan yüzük |
| Alyans | Nikâhta veya nikâhtan sonra | Evliliğin simgesi |

Birçok ailede söz ve nişan yüzüğü aynı yüzüktür; bazı ailelerde söz için ayrı, daha sade bir yüzük kullanılır.

## Söz yüzüğü ile nişan yüzüğü arasındaki fark

- **Söz yüzüğü:** Kız isteme ve söz kesme töreninde takılır. Genellikle daha sade ve ince bir yüzüktür. Bazı yörelerde söz yüzüğü yerine yalnızca kurdele kesilir.
- **Nişan yüzüğü:** Nişan töreninde, iki yüzüğün kırmızı kurdeleyle bağlanıp takıldığı yüzüktür. Çoğu çift nişan yüzüklerini nikâhtan sonra alyans olarak kullanır.

Söz ve nişan arasındaki genel farklar için [nişan ve söz organizasyonu](/rehber/nisan-ve-soz-organizasyonu) rehberimize bakın.

## Hangi ele takılır?

Türkiye'de yaygın uygulama şöyledir:

- **Söz ve nişan yüzüğü:** Sağ elin yüzük parmağına takılır.
- **Alyans:** Nikâhtan sonra sol elin yüzük parmağına geçirilir.

Bu uygulama yöreye ve aileye göre değişebilir. Bazı çiftler alyansı sağ elde kullanmaya devam eder. Kesin bir kural yoktur; ailenizin geleneğine ve kendi tercihinize göre karar verin. Ayrıntılar için [alyans seçimi rehberi](/rehber/alyans-secimi-rehberi) yazımıza bakın.

## Yüzükleri kim alır?

Geleneksel olarak söz ve nişan yüzüklerini damat tarafı alır. Ancak giderek daha fazla çift yüzükleri birlikte seçiyor ve masrafı paylaşıyor. Masrafların paylaşımı için [damat tarafı ne alır](/rehber/damat-tarafi-ne-alir) rehberimize bakabilirsiniz.

## Model ve malzeme seçimi

- **Altın ayarı:** Nişan yüzüğü alyans olarak kullanılacaksa dayanıklılık önemlidir. 14 ayar altın, sertliği ve renk dengesi nedeniyle sık tercih edilir.
- **Renk:** Sarı, beyaz veya rose altın. Tek taş yüzüğünüzle uyumlu bir renk seçmek, ikisini birlikte takmayı kolaylaştırır.
- **Model:** Düz, kum desenli, taşlı veya iki renkli modeller. Günlük kullanımda rahat olması için yüzüğün iç kısmının yuvarlatılmış (konfor iç yüzey) olmasına dikkat edin.
- **Gravür:** Yüzüklerin içine isim, tarih veya kısa bir söz yazdırabilirsiniz.

## Kurdele geleneği

Nişanda iki yüzük kırmızı bir kurdeleyle birbirine bağlanır. Yüzükler takıldıktan sonra kurdele, genellikle ailenin bir büyüğü tarafından kesilir ve kısa bir konuşma yapılır. Kesilen kurdele parçaları bazı yörelerde bekâr gençlere dağıtılır.

## Yüzüklerin birlikte kullanımı

Tek taş, nişan yüzüğü ve alyansı aynı parmakta veya farklı parmaklarda birlikte kullanabilirsiniz. Yüzükleri birlikte takmayı düşünüyorsanız kuyumcuda yan yana deneyin; bazı tek taş montürleri yanına başka bir yüzük takılmasına uygun olmayabilir. Tek taş için [tek taş yüzük seçimi](/rehber/tek-tas-yuzuk-secimi) rehberimize bakın.`,
    faq: [
      { q: "Söz yüzüğü hangi ele takılır?", a: "Türkiye'de yaygın uygulamada söz ve nişan yüzüğü sağ elin yüzük parmağına takılır. Uygulama yöreye ve aileye göre değişebilir." },
      { q: "Nişan yüzüğü ile alyans aynı mı?", a: "Birçok çift nişan yüzüğünü nikâhtan sonra alyans olarak kullanır ve sol ele geçirir. Bazı çiftler ise nikâh için ayrı alyans alır." },
      { q: "Söz yüzüğünü kim alır?", a: "Geleneksel olarak damat tarafı alır. Günümüzde birçok çift yüzükleri birlikte seçip masrafı paylaşıyor." },
    ],
    services: [{ label: "Alyans", href: "/kategori/alyans" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["alyans-secimi-rehberi", "tek-tas-yuzuk-secimi", "nisan-ve-soz-organizasyonu"],
  },
  {
    slug: "kiz-isteme-cikolatasi-ve-cicegi",
    title: "Kız İsteme Çikolatası ve Çiçeği: Seçim, Sunum ve Gelenekler",
    metaTitle: "Kız İsteme Çikolatası ve Çiçeği Nasıl Seçilir?",
    description: "Kız istemeye giderken çikolata ve çiçek nasıl seçilir? Çikolata tepsisi süsleme, çiçek türleri ve renkleri, kim taşır, ne zaman verilir ve kız evinin ikramları.",
    audience: "cift",
    keywords: ["kız isteme çikolatası", "kız isteme çiçeği", "söz çikolatası", "kız isteme tepsisi", "kız istemeye ne götürülür"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kız istemeye giderken götürülen çikolata ve çiçeğin seçimi, sunumu ve bu güzel geleneğin detayları.",
    body: `Kız isteme, iki ailenin evlilik kararı için resmî olarak bir araya geldiği ilk ziyarettir. Damat tarafının bu ziyarete götürdüğü çikolata ve çiçek, geleneğin en görünür sembolleridir. Seçim ve sunum, ilk izlenim açısından önem taşır.

## Kız istemeye ne götürülür?

Yaygın olarak damat tarafı şunları götürür:

- **Çikolata:** Süslü bir tepside veya kutuda sunulan çikolata.
- **Çiçek:** Gelin adayına veya anne adayına verilen bir buket ya da aranjman.
- **İsteğe bağlı küçük hediyeler:** Bazı ailelerde kız evinin annesine ayrı bir çiçek veya küçük bir hediye götürülür.

Kız istemenin genel akışı için [kız isteme rehberi](/rehber/kiz-isteme-rehberi) yazımıza bakın.

## Çikolata seçimi

- **Çeşit:** Sütlü, bitter ve dolgulu çikolataların karışık sunumu farklı zevklere hitap eder.
- **Ambalaj:** Tek tek sarılmış çikolatalar, tepside düzenli durur ve misafirlere ikram etmeyi kolaylaştırır.
- **Miktar:** Çikolata, ziyarette ikram edilecek ve kalan kısmı kız evinde kalacaktır. Ailenin kalabalığına göre makul bir miktar seçin.
- **Kalite:** Taze ve kaliteli bir çikolata, gösterişli ama lezzetsiz bir çikolatadan daha iyi bir izlenim bırakır.
- **Mevsim:** Yaz aylarında çikolatanın erimemesi için arabada serin tutun ve ziyarete yakın bir saatte teslim alın.

## Çikolata tepsisi süsleme

Çikolata genellikle süslü bir tepside sunulur. Süsleme fikirleri:

- Gümüş veya altın rengi tepside, saten kurdele ve tül ile klasik bir düzen
- Tepsinin ortasına konulan küçük bir çiçek aranjmanı
- Çiftin isimlerinin baş harflerinin yer aldığı bir süs veya etiket
- Ahşap veya akrilik tepsilerle modern bir sunum

Birçok çikolatacı ve organizasyon firması hazır kız isteme tepsileri hazırlar. Kendiniz süslemek istiyorsanız ziyaretten bir gün önce hazırlayın.

## Çiçek seçimi

- **Renk:** Beyaz, pembe ve kırmızı tonları en çok tercih edilir. Beyaz saflık, kırmızı aşk, pembe zarafet anlamında sık kullanılır.
- **Tür:** Gül, orkide, lilyum ve şakayık yaygın seçeneklerdir. Orkide saksısı uzun ömürlü olduğu için sevilen bir hediyedir.
- **Form:** El buketi, kutu aranjman veya saksı çiçeği. Kutu aranjmanlar taşıması ve evde sergilemesi kolay olduğu için pratiktir.
- **Koku:** Çok yoğun kokulu çiçekler kapalı bir ortamda rahatsız edici olabilir. Ailede alerjisi olan biri varsa bunu öğrenmeye çalışın.

## Kim taşır, ne zaman verilir?

- Yaygın uygulamada çikolatayı damat adayının annesi veya ailenin bir kadın üyesi, çiçeği damat adayı taşır.
- Çikolata ve çiçek, kapıda karşılama sırasında veya içeri girildikten sonra kız evinin annesine teslim edilir.
- Sonrasında çikolata misafirlere ikram edilir.

Bu ayrıntılar yöreye göre değişir. İki ailenin geleneklerini önceden öğrenmek, küçük yanlış anlaşılmaları önler.

## Kız evinin ikramları

Kız evi de misafirlerini ağırlamak için hazırlık yapar. Geleneğin en bilinen ikramı, gelin adayının yaptığı Türk kahvesidir. Bazı gelin adayları damadın kahvesine şaka olarak tuz koyar; bu eğlenceli gelenek, damadın kahveyi yüzünü buruşturmadan içmesiyle sonuçlanır. Kahvenin yanında şerbet, tatlı veya kuru pasta da ikram edilir.

Söz kesildikten sonraki adımlar için [nişan ve söz organizasyonu](/rehber/nisan-ve-soz-organizasyonu) rehberimize bakın.`,
    faq: [
      { q: "Kız istemeye ne götürülür?", a: "Yaygın olarak damat tarafı süslü bir tepside çikolata ve bir buket veya aranjman çiçek götürür. Bazı ailelerde anne adayına ayrı bir çiçek veya küçük bir hediye de verilir." },
      { q: "Kız isteme çiçeği hangi renk olmalı?", a: "Beyaz, pembe ve kırmızı tonları en çok tercih edilir. Renk seçiminde kesin bir kural yoktur; ailenin zevkine ve sevdiğiniz tonlara göre seçebilirsiniz." },
      { q: "Kız isteme çikolatasını kim taşır?", a: "Yaygın uygulamada damat adayının annesi veya ailenin bir kadın üyesi çikolatayı, damat adayı ise çiçeği taşır. Uygulama yöreye göre değişebilir." },
    ],
    services: [{ label: "Çiçekçi", href: "/kategori/cicekci" }, { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" }],
    related: ["kiz-isteme-rehberi", "nisan-ve-soz-organizasyonu", "soz-yuzugu-ve-nisan-yuzugu"],
  },
];
