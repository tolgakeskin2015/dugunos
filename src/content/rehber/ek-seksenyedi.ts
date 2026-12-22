import type { Guide } from "./types";

/** 87. dalga: vücut tipine göre damatlık, vintage gelinlik, jüpon ve kabarıklık, çeyiz yıkama, nikâh saati, ekibe yemek. */
const D = "2026-12-18";

const GELINLIK = [
  { label: "Gelinlik", href: "/kategori/gelinlik" },
  { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
];

export const EK_SEKSENYEDI: Guide[] = [
  {
    slug: "vucut-tipine-gore-damatlik",
    title: "Vücut Tipine Göre Damatlık: Kilolu, Kısa ve Uzun Boylu Damat",
    metaTitle: "Vücut Tipine Göre Damatlık Seçimi: Kesim ve Renk",
    description: "Vücut tipine göre damatlık nasıl seçilir? Kilolu, kısa boylu, uzun boylu ve zayıf damatlar için kesim, ceket boyu, yaka, renk ve desen önerileri ile prova ipuçları bu rehberde.",
    audience: "damat",
    keywords: ["vücut tipine göre damatlık", "kilolu damat takım elbise", "kısa boylu damat", "uzun boylu damat", "büyük beden damatlık"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Vücut tipinize uygun damatlık kesimi, ceket boyu ve renk seçimi.",
    body: `Gelinlerde olduğu gibi damatlarda da doğru kesim, görünümü kökten değiştirir. Vücut tipine uygun bir damatlık hem fotoğraflarda daha dengeli bir görüntü sağlar hem de gün boyu rahat hareket etmenizi kolaylaştırır. Genel seçim rehberi için: [Damatlık seçimi rehberi](/rehber/damatlik-secimi-rehberi)

## Kilolu ya da iri yapılı damatlar

- **Tek düğmeli ceket:** Göğüs ve bel hattında dikey bir çizgi oluşturarak daha ince bir görüntü verir.
- **Koyu renkler:** Lacivert, antrasit ve koyu gri ideal seçimlerdir.
- **Sivri (peak) yaka:** Bakışı yukarı ve dışa taşır, omuzları genişletir.
- **İnce dikey çizgiler:** Hafif bir çizgili kumaş boyu uzatır; büyük kareli desenlerden kaçının.
- **Bel hattı:** Ceketin bel hattının doğru yerde olması önemlidir; çok dar kesimden kaçının.

Yelek düşünüyorsanız, kumaşın ceketle aynı ve bel hattında düzgün durması gerekir: [Yelekli damatlık](/rehber/yelekli-damatlik)

## Kısa boylu damatlar

- **Kısa ceket boyu:** Ceketin kalçayı tamamen örtmemesi bacakları uzun gösterir.
- **Tek renk takım:** Ceket ve pantolonun aynı renkte olması kesintisiz bir dikey hat oluşturur.
- **Dar paça ve az kırma:** Pantolonun ayakkabı üzerinde fazla katlanmaması boyu uzatır.
- **Yüksek bel pantolon ve ince yaka:** Orantıyı dengeler.

## Uzun boylu damatlar

- **Kruvaze ya da yelekli takım:** Uzun gövdeyi dengeler.
- **Kontrast detaylar:** Farklı renkte bir yelek ya da papyon, uzun boylu damatlarda çok iyi durur.
- **Yeterli ceket ve kol boyu:** Hazır takımlarda kol ve ceket boyu kısa kalabilir; ölçüyü dikkatle kontrol edin.

## Zayıf ve ince yapılı damatlar

- Yapılandırılmış omuzlu ceketler daha dolgun bir görünüm verir.
- Açık gri, bej ya da dokulu kumaşlar hacim katar.
- Yelek ve cep mendili gibi katmanlar görünümü zenginleştirir.

## Renk ve yüz tonu

Damatlık rengi yalnızca vücut tipine değil, ten rengine ve düğünün saatine de bağlıdır: [Damatlık renkleri](/rehber/damatlik-renkleri). Yaka modeli için: [Damatlık yaka modelleri](/rehber/damatlik-yaka-modelleri)

## Ölçü ve prova

Hangi vücut tipine sahip olursanız olun, en önemli şey doğru ölçüdür. Omuz dikişinin omuz bitimine denk gelmesi, kol boyundan gömlek manşetinin bir parmak kadar görünmesi ve ceketin önde açılmadan düğmelenmesi temel kontrol noktalarıdır: [Damatlık ölçüsü nasıl alınır?](/rehber/damatlik-olcusu-nasil-alinir)`,
    faq: [
      { q: "Kilolu damat hangi takım elbiseyi seçmeli?", a: "Tek düğmeli ceket, koyu renkler, sivri yaka ve ince dikey çizgiler daha dengeli ve ince bir görüntü verir. Çok dar kesimlerden kaçınmak gerekir." },
      { q: "Kısa boylu damat nasıl giyinmeli?", a: "Kısa ceket boyu, tek renk takım ve paçası ayakkabı üzerinde fazla katlanmayan dar pantolon boyu daha uzun gösterir." },
      { q: "Uzun boylu damatlara hangi model yakışır?", a: "Kruvaze ceket, yelekli takımlar ve kontrast detaylar uzun gövdeyi dengeler; kol ve ceket boyunun yeterli olduğundan emin olun." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["damatlik-secimi-rehberi", "damatlik-renkleri", "damatlik-olcusu-nasil-alinir", "damat-takim-elbise-ve-smokin"],
  },
  {
    slug: "vintage-gelinlik",
    title: "Vintage Gelinlik: Retro Modeller ve Seçim Rehberi",
    metaTitle: "Vintage Gelinlik Modelleri ve Seçim İpuçları",
    description: "Vintage gelinlik nedir, hangi dönemler öne çıkar? Retro gelinlikte kumaş, dantel, yaka, saç ve aksesuar uyumu ile anneden kalma gelinliği yenileme ipuçları bu rehberde.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["vintage gelinlik", "retro gelinlik", "eski model gelinlik", "anneden kalma gelinlik", "dantel vintage gelinlik"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Vintage ve retro gelinlik modelleri, seçim ve kombin ipuçları.",
    body: `Vintage gelinlik, geçmiş dönemlerin modasından ilham alan ya da gerçekten o dönemden kalma gelinliklerdir. Zamansız, romantik ve kişisel bir görünüm isteyen gelinler arasında giderek daha çok tercih edilir. Diğer modeller için: [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi)

## Dönemlere göre vintage stiller

- **1920'ler:** Düz ve dökümlü kesim, düşük bel, boncuk ve payet işlemeler.
- **1930'lar:** Saten ve verev kesim, vücudu saran akışkan siluet, sırt dekolteleri.
- **1950'ler:** Dar bel, kabarık etek, çay boyu ya da uzun etek, kayık yaka.
- **1960'lar:** Sade A kesim, kısa ya da uzun, belirgin yaka detayları.
- **1970'ler:** Bohem esintiler, uzun ve geniş kollar, çiçekli dantel: [Bohem gelinlik](/rehber/bohem-gelinlik)

## Vintage görünümün öne çıkan detayları

- Yoğun dantel ve tül işlemeler: [Dantelli gelinlik](/rehber/dantelli-gelinlik)
- Uzun kollar ve düğmeli manşetler: [Uzun kollu gelinlik](/rehber/uzun-kollu-gelinlik)
- Kırık beyaz, fildişi ve şampanya gibi sıcak tonlar: [Gelinlik renkleri](/rehber/gelinlik-renkleri)
- Kapalı ya da yüksek yaka, illüzyon tül detaylar

## Gerçek vintage mi, vintage esintili mi?

**Gerçek vintage** bir gelinlik, ikinci el ya da aileden kalma olabilir. Benzersizdir ama kumaşın yıpranma durumu, lekeler ve beden uyumu dikkatle kontrol edilmelidir: [İkinci el gelinlik](/rehber/ikinci-el-gelinlik)

**Vintage esintili** gelinlikler ise eski dönemlerin çizgisini taşıyan yeni üretim gelinliklerdir. Beden ve tadilat açısından daha kolaydır.

## Anneden kalma gelinliği yenilemek

Annenizin ya da büyükannenizin gelinliğini giymek duygusal açıdan çok değerlidir. Usta bir terzi:

- Kolları kısaltabilir ya da çıkarabilir
- Yaka ve eteği güncelleyebilir
- Dantel parçalarını yeni bir gelinliğe aktarabilir

Tadilatın kapsamını önceden konuşun ve yeterli zaman bırakın: [Gelinlik tadilatı](/rehber/gelinlik-tadilati)

## Saç, makyaj ve aksesuar

Vintage gelinliği tamamlamak için dalgalı saç, düşük topuz, kuş tüyü ya da tüllü küçük bir şapka, inci takılar ve kadife ya da saten ayakkabılar tercih edilebilir. Duvak için kısa tül ya da peçe modelleri vintage havayı güçlendirir: [Duvak ve gelin tacı](/rehber/duvak-ve-gelin-taci)

## Mekân uyumu

Vintage gelinlik; tarihî konaklar, eski köşkler, bağ evleri ve klasik otel salonlarında çok iyi durur. Düğünün genel konseptini bu stile göre kurgulamak bütünlük sağlar.`,
    faq: [
      { q: "Vintage gelinlik ne demek?", a: "Geçmiş dönemlerin modasından ilham alan ya da gerçekten o dönemden kalma gelinliklerdir; dantel, uzun kollar ve sıcak beyaz tonlar sık görülen detaylardır." },
      { q: "Anneden kalma gelinlik giyilebilir mi?", a: "Evet. Usta bir terzi kolları, yakayı ve eteği güncelleyebilir; kumaşın durumunu önceden kontrol ettirmek ve tadilata yeterli zaman bırakmak önemlidir." },
      { q: "Vintage gelinliğe hangi aksesuarlar yakışır?", a: "İnci takılar, kısa tül duvak ya da peçe, dalgalı saç ve saten ya da kadife ayakkabılar vintage görünümü tamamlar." },
    ],
    services: GELINLIK,
    related: ["dantelli-gelinlik", "bohem-gelinlik", "ikinci-el-gelinlik", "gelinlik-tadilati"],
  },
  {
    slug: "gelinlik-jupon-ve-kabariklik",
    title: "Gelinlik Jüponu: Kabarıklık Nasıl Ayarlanır?",
    metaTitle: "Gelinlik Jüponu Nedir? Kabarıklık ve Halka Seçimi",
    description: "Gelinlik jüponu nedir, kaç katlı olmalı, halkalı mı tüllü mü seçilmeli? Gelinlik kabarıklığını ayarlama, oturma ve yürüme rahatlığı, prova ve taşıma ipuçları bu rehberde.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik jüponu", "halkalı jüpon", "gelinlik kabarıklığı", "jüpon kaç katlı olmalı", "prenses gelinlik jüpon"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinlik jüponu seçimi ve kabarıklığı doğru ayarlama rehberi.",
    body: `Jüpon, gelinliğin altına giyilen ve eteğe hacim veren iç etektir. Özellikle prenses ve A kesim gelinliklerde eteğin doğru duruşu büyük ölçüde jüpona bağlıdır. Yanlış jüpon, eteğin sönük durmasına ya da gün boyu rahatsızlığa yol açabilir. Gelinliğin altına giyilecekler için: [Gelinliğin altına ne giyilir?](/rehber/gelinlik-altina-ne-giyilir)

## Jüpon türleri

- **Halkalı (kerevit) jüpon:** Plastik ya da metal halkalarla eteğe belirgin ve düzenli bir hacim verir. Kabarık prenses gelinliklerde sık kullanılır. Oturup kalkarken ve dar alanlarda dikkat gerektirir.
- **Tüllü jüpon:** Kat kat tülden oluşur; daha yumuşak ve doğal bir kabarıklık sağlar. Hareket etmesi daha rahattır.
- **Halka ve tül karışımı:** Halkaların üzerine bir iki kat tül eklenerek halka izlerinin etekten görünmesi engellenir.
- **İnce astar jüpon:** A kesim ve hafif dökümlü gelinliklerde eteğin vücuda yapışmasını önler.

## Gelinliğe göre jüpon

| Gelinlik modeli | Uygun jüpon |
| --- | --- |
| Prenses | Halkalı ya da çok katlı tül |
| A kesim | Az katlı tül ya da ince jüpon |
| Balık | Genellikle jüpon gerekmez; eteğin alt kısmında hafif tül olabilir |
| Düz ya da dökümlü | Jüpon gerekmez |

Modeller için: [Prenses gelinlik](/rehber/prenses-gelinlik) ve [A kesim gelinlik](/rehber/a-kesim-gelinlik)

## Jüpon boyu ve kat sayısı

Jüponun boyu, gelinliğin eteğinden biraz kısa olmalı ve ayakkabı topuğuyla birlikte denenmelidir. Kat sayısı ve halka sayısı arttıkça hacim artar; ancak ağırlık ve sıcaklık da artar. Yaz düğünlerinde daha hafif bir jüpon tercih etmek gün boyu rahatlık sağlar.

## Provada kontrol edilecekler

- Jüponu mutlaka gelinlik ve düğün ayakkabısıyla birlikte deneyin.
- Oturun, kalkın, merdiven çıkın ve birkaç adım dans edin.
- Arabaya biniş ve iniş için bir deneme yapın.
- Halkaların etekte iz bırakıp bırakmadığına bakın.

Prova sürecinin tamamı için: [Gelinlik provası](/rehber/gelinlik-provasi)

## Düğün günü pratik ipuçları

- Oturduğunuzda halkalı jüponun ön kısmı yükselebilir; eteği hafifçe öne bastırarak oturmak bunu önler.
- Tuvalet için nedimenizden yardım isteyin; bazı gelinler jüponu ters çevirerek kolaylık sağlar.
- Gelin arabasında eteği ve jüponu düzgün yerleştirmek için yeterli alan olup olmadığını kontrol edin.

Diğer pratik bilgiler için: [Gelinlikle pratik ipuçları](/rehber/gelinlikle-pratik-ipuclari)`,
    faq: [
      { q: "Gelinlik jüponu nedir?", a: "Gelinliğin altına giyilen ve eteğe hacim veren iç etektir. Halkalı, tüllü ya da ikisinin karışımı olabilir." },
      { q: "Halkalı jüpon mu tüllü jüpon mu?", a: "Halkalı jüpon belirgin ve düzenli bir kabarıklık verir ama oturup kalkarken dikkat ister; tüllü jüpon daha doğal ve rahat bir hacim sağlar." },
      { q: "Balık gelinliğe jüpon giyilir mi?", a: "Genellikle gerekmez; eteğin alt kısmında hafif bir tül katman yeterli olabilir. Terzinizin önerisine göre karar verin." },
    ],
    services: GELINLIK,
    related: ["prenses-gelinlik", "a-kesim-gelinlik", "gelinlik-provasi", "gelinlik-altina-ne-giyilir"],
  },
  {
    slug: "ceyiz-yikama",
    title: "Çeyiz Yıkanır mı? Çeyiz Tekstillerini Kullanıma Hazırlama",
    metaTitle: "Çeyiz Yıkama: Nevresim, Havlu ve Örtüler Nasıl Yıkanır?",
    description: "Çeyiz kullanmadan önce yıkanır mı? Nevresim, havlu, pike ve dantel örtülerin ilk yıkaması, sararmayı önleme, ütüleme ve yıllarca bekleyen çeyizi tazeleme ipuçları bu rehberde.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["çeyiz yıkanır mı", "çeyiz yıkama", "sararan çeyiz nasıl beyazlatılır", "yeni havlu ilk yıkama", "dantel örtü nasıl yıkanır"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çeyiz tekstillerini ilk kullanımdan önce doğru yıkama ve tazeleme rehberi.",
    body: `Yıllarca sandıkta ya da dolapta bekleyen çeyiz tekstilleri, yeni eve taşınırken çoğu zaman bir tazelemeye ihtiyaç duyar. Yeni alınan ürünlerde de ilk yıkama, kumaştaki üretim kalıntılarını giderir ve dokuyu yumuşatır. Çeyizin saklanması için: [Çeyiz saklama](/rehber/ceyiz-saklama)

> **Önemli:** Her ürünün etiketindeki yıkama talimatı önceliklidir. Aşağıdaki öneriler genel bilgi amaçlıdır; değerli el işi ve antika parçalar için profesyonel bir temizleyiciye danışmak daha güvenlidir.

## Çeyiz kullanmadan önce yıkanır mı?

Genel olarak evet. Nevresim, çarşaf, havlu ve bornoz gibi tene temas eden tekstilleri ilk kullanımdan önce yıkamak önerilir. Bu yıkama, üretimden kalan apre ve boya fazlasını giderir, havluların emiciliğini artırır.

## Ürüne göre ilk yıkama

- **Nevresim ve çarşaf:** Etikete uygun sıcaklıkta, renklileri ayrı yıkayın. Koyu renkli takımlar ilk yıkamalarda boya verebilir. Seçim için: [Nevresim ve ev tekstili seçimi](/rehber/nevresim-ve-ev-tekstili-secimi)
- **Havlu ve bornoz:** İlk yıkamada yumuşatıcı kullanmamak emiciliği korur. Bazı kişiler ilk yıkamada yarım ölçü sirke kullanır. Detaylar için: [Havlu ve bornoz seçimi](/rehber/havlu-ve-bornoz-secimi)
- **Pike ve battaniye:** Büyük parçalar için makinenin kapasitesini kontrol edin; gerekirse çamaşırhaneye verin: [Pike ve battaniye seçimi](/rehber/pike-ve-battaniye-secimi)
- **Dantel ve el işi örtüler:** Ilık suda, hafif deterjanla elde yıkamak en güvenlisidir. Ovalamak yerine hafifçe bastırarak yıkayın ve düz bir yüzeyde kurutun.

## Sararan çeyizi tazelemek

Uzun süre bekleyen beyaz tekstillerde sararma görülebilir. Yaygın ev yöntemleri:

- Ilık suda karbonat ya da oksijenli (renk ağartıcı olmayan) beyazlatıcıyla bekletme
- Güneşte kurutma (renkli ürünlerde solmaya dikkat edin)
- Çamaşır sodası ile ön yıkama

Hassas el işi ve dantel parçalarda çamaşır suyu gibi güçlü ağartıcılar kumaşı yıpratabilir; bu tür parçalarda dikkatli olun. El işi çeyiz için: [El işi çeyiz](/rehber/el-isi-ceyiz)

## Ütüleme ve katlama

- Pamuklu nevresimler hafif nemliyken ütülenirse daha kolay düzelir.
- İşlemeli örtüler ters yüzünden ve araya bir bez konularak ütülenmelidir.
- Kullanıma hazır takımları setler halinde katlayıp aynı rafa koymak dolabı düzenli tutar.

## Ne zaman yıkamalı?

Taşınmadan birkaç hafta önce çeyiz tekstillerini partiler halinde yıkamaya başlamak, son haftanın telaşını azaltır. Çeyiz serme geleneği uygulanacaksa yıkama ve ütü işlerini serme tarihine göre planlayın: [Çeyiz serme geleneği](/rehber/ceyiz-serme-gelenegi)

## Makine seçimi

Büyük parçaları evde yıkayacaksanız kapasitesi yeterli bir çamaşır makinesi işinizi kolaylaştırır: [Çamaşır makinesi seçimi](/rehber/camasir-makinesi-secimi)`,
    faq: [
      { q: "Çeyiz kullanmadan önce yıkanmalı mı?", a: "Tene temas eden nevresim, çarşaf, havlu ve bornoz gibi ürünlerin ilk kullanımdan önce etiket talimatına uygun şekilde yıkanması önerilir." },
      { q: "Sararan çeyiz nasıl beyazlatılır?", a: "Ilık suda karbonat ya da oksijenli beyazlatıcıyla bekletme ve güneşte kurutma yaygın yöntemlerdir. Hassas el işlerinde güçlü ağartıcılardan kaçının." },
      { q: "Dantel örtüler nasıl yıkanır?", a: "Ilık suda hafif deterjanla elde, ovalamadan yıkayıp düz bir yüzeyde kurutmak en güvenli yoldur. Değerli parçalar için profesyonel destek alınabilir." },
    ],
    services: [
      { label: "Çeyiz", href: "/kategori/ceyiz" },
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
    ],
    related: ["ceyiz-saklama", "nevresim-ve-ev-tekstili-secimi", "havlu-ve-bornoz-secimi", "el-isi-ceyiz"],
  },
  {
    slug: "nikah-saati-nasil-secilir",
    title: "Nikâh Saati Nasıl Seçilir? Sabah, Öğle ya da Akşam Nikâhı",
    metaTitle: "Nikâh Saati Seçimi: Hangi Saat Daha Uygun?",
    description: "Nikâh saati nasıl seçilir? Sabah, öğle ve akşam nikâhının artıları, düğünle aynı gün planlama, fotoğraf ışığı, misafir ulaşımı ve mevsime göre saat seçimi ipuçları bu rehberde.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikah saati", "nikah saati nasıl seçilir", "akşam nikahı", "sabah nikahı", "nikah kaçta olmalı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh saatini düğün akışı, ışık ve misafirlere göre seçmek için rehber.",
    body: `Nikâh tarihi kadar nikâh saati de günün akışını belirler. Gelin hazırlığı, fotoğraf çekimi, misafirlerin ulaşımı ve varsa düğün ya da yemek programı bu saate göre şekillenir. Nikâh randevusu için: [Nikâh salonu rezervasyonu](/rehber/nikah-salonu-rezervasyonu)

> **Önemli:** Nikâh saatleri belediyeden belediyeye değişir ve uygun saatler, özellikle yoğun sezonda hızla dolar. Güncel saatleri ve randevu koşullarını kendi belediyenizin evlendirme dairesinden öğrenin.

## Sabah nikâhı

**Artıları:** Gün boyu sakin bir program, öğle yemeği ya da kahvaltılı bir kutlama imkânı, yoğun sezonda bile daha kolay bulunan saatler.

**Dikkat edilecekler:** Gelin hazırlığı çok erken başlar; saç ve makyaj ekibinin sabah saatlerine uygunluğunu kontrol edin: [Gelin hazırlığı kaç saat sürer?](/rehber/gelin-hazirligi-kac-saat-surer)

## Öğle ve öğleden sonra nikâhı

**Artıları:** Hazırlık için yeterli zaman, dış çekim için gün ışığı, ardından akşam düğününe rahat geçiş.

**Dikkat edilecekler:** Yaz aylarında öğle sıcağı açık hava fotoğraflarını zorlaştırabilir. Gölgeli bir çekim alanı ya da öğleden sonranın geç saatleri tercih edilebilir.

## Akşam nikâhı

**Artıları:** Nikâh ve yemekli kutlamayı aynı mekânda ya da art arda yapma imkânı, mesai sonrası misafirlerin katılımının kolaylaşması.

**Dikkat edilecekler:** Kış aylarında hava erken karardığı için dış çekim nikâhtan önce planlanmalıdır. Akşam saatleri yoğun sezonda en çok talep gören saatler olabilir.

## Nikâh ve düğün aynı gün mü?

Aynı gün yapılacaksa nikâh saatini, düğün mekânına ulaşım süresini ve aradaki fotoğraf çekimini hesaba katarak seçin: [Nikâh ve düğün aynı gün](/rehber/nikah-ve-dugun-ayni-gun)

| Program | Önerilen nikâh zamanı |
| --- | --- |
| Nikâh ve akşam düğünü | Öğleden sonra |
| Yalnızca nikâh ve yemek | Akşamüstü |
| Nikâh ve kahvaltı ya da öğle yemeği | Sabah |
| Nikâh ve dış çekim | Işığın yumuşak olduğu saatlere göre |

## Fotoğraf ışığı

Fotoğrafçılar genellikle gün batımından önceki yumuşak ışığı sever. Dış çekim yapacaksanız nikâh saatini bu zaman dilimine göre planlamak için fotoğrafçınıza danışın: [Düğün dış çekim fikirleri](/rehber/dugun-dis-cekim-fikirleri)

## Misafirleri düşünün

Hafta içi bir nikâhta mesai saatleri, şehir dışından gelen misafirlerde yolculuk süresi, yaşlı misafirlerde ise uzun beklemeler göz önünde bulundurulmalıdır. Gün seçimi için: [Düğün hangi gün yapılır?](/rehber/dugun-hangi-gun-yapilir)`,
    faq: [
      { q: "Nikâh için en uygun saat hangisidir?", a: "Tek bir doğru yoktur. Akşam düğünü varsa öğleden sonra, yalnızca nikâh ve yemek varsa akşamüstü, kahvaltılı kutlama için sabah saatleri sık tercih edilir." },
      { q: "Nikâh saatleri nereden öğrenilir?", a: "Nikâh saatleri ve randevu koşulları belediyeden belediyeye değişir; güncel bilgiyi kendi belediyenizin evlendirme dairesinden alın." },
      { q: "Akşam nikâhında dış çekim yapılabilir mi?", a: "Kış aylarında hava erken karardığı için dış çekimi nikâhtan önce planlamak gerekir; yazın akşamüstü ışığı çekim için çok uygundur." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["nikah-salonu-rezervasyonu", "nikah-ve-dugun-ayni-gun", "dugun-hangi-gun-yapilir", "dugun-gunu-akisi"],
  },
  {
    slug: "dugunde-ekibe-yemek",
    title: "Düğünde Fotoğrafçı ve Ekibe Yemek Verilir mi?",
    metaTitle: "Düğünde Fotoğrafçıya, Müzisyene Yemek Verilir mi?",
    description: "Düğünde fotoğrafçı, kameraman, müzisyen ve organizasyon ekibine yemek verilir mi? Sözleşmeye yazma, ekip sayısını öğrenme, yemek zamanı ve mekânla anlaşma ipuçları bu rehberde.",
    audience: "cift",
    keywords: ["düğünde fotoğrafçıya yemek", "düğün ekibine yemek verilir mi", "tedarikçi yemeği", "müzisyene yemek", "düğün personel yemeği"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Düğünde çalışan ekiplere yemek konusunu nasıl planlamalı?",
    body: `Düğün gününde fotoğrafçı, kameraman, müzisyenler, DJ, organizasyon ekibi ve bazen kuaför ekibi saatlerce sizinle birlikte çalışır. "Bu ekiplere yemek verilecek mi?" sorusu çoğu çiftin aklına son haftada gelir ve mekânla son dakika pazarlığına dönüşebilir. Bu konuyu baştan planlamak hem ekibin verimini hem de sizin rahatınızı korur. Diğer sözleşme konuları için: [Düğün sözleşmesinde nelere dikkat edilmeli?](/rehber/dugun-sozlesmesi-nelere-dikkat)

## Yemek verilmesi gerekir mi?

Zorunlu bir kural yoktur; ancak uzun süre çalışan ekiplere yemek verilmesi yaygın bir uygulamadır ve birçok tedarikçi sözleşmesinde bu konu yer alır. Özellikle sabahtan gece yarısına kadar süren çekimlerde ekibin bir öğün yemek yemesi hem nezaket hem de iş kalitesi açısından önemlidir.

## Sözleşmeye yazın

- Tedarikçinin sözleşmesinde ekibe yemek beklentisi olup olmadığını sorun.
- Ekipte kaç kişi olacağını önceden öğrenin.
- Yemek verilmeyecekse bunu açıkça belirtin; ekip kendi planını yapabilsin.
- Mekânın "personel menüsü" ya da daha sade bir ekip menüsü sunup sunmadığını sorun.

Fotoğrafçıyla görüşürken sorulacaklar için: [Fotoğrafçıya sorulacak sorular](/rehber/fotografciya-sorulacak-sorular)

## Yemek ne zaman verilmeli?

En uygun zaman, misafirlerin yemeğe oturduğu andır. Bu sırada genellikle önemli bir an yaşanmaz; ekip yemeğini yiyip konuşmalar, pasta kesimi ve ilk dans gibi anlara hazır olur. Ekibin, siz yemeğinizi yerken değil, sizden hemen önce ya da sizinle aynı anda yemesi önemli anların kaçmamasını sağlar. Günün akışı için: [Düğün günü akışı](/rehber/dugun-gunu-akisi)

## Ekip nerede yemeli?

- Fotoğrafçı ve kameraman için salona yakın, sahneyi görebilecekleri bir masa en pratiğidir.
- Müzisyenler ve DJ için sahne arkasında ya da kısa bir mola alanında servis yapılabilir.
- Organizasyon ekibi genellikle mutfak ya da hazırlık alanına yakın bir yerde yer.

## Hangi ekipler için düşünülmeli?

| Ekip | Genelde ne kadar süre çalışır? |
| --- | --- |
| Fotoğrafçı ve kameraman | Hazırlıktan gecenin sonuna kadar |
| Müzisyen ya da DJ | Kutlama boyunca |
| Organizasyon ekibi | Kurulumdan toplanmaya kadar |
| Kuaför ve makyaj | Genellikle sabah; rötuş için kalıyorsa akşam |

## Su ve ikram

Yemek dışında ekibin su ve sıcak içeceklere erişimi olması da önemlidir. Özellikle yaz düğünlerinde açık havada çalışan ekipler için su planlamak gerekir.

## Bütçeye dahil edin

Ekip yemeklerini davetli sayısına ekleyerek mekânla baştan konuşmak sürprizleri önler: [Düğün bütçesi nasıl hazırlanır?](/rehber/dugun-butcesi-nasil-hazirlanir)`,
    faq: [
      { q: "Düğünde fotoğrafçıya yemek verilir mi?", a: "Zorunlu değildir ama uzun süre çalışan fotoğrafçı ve kameramana yemek verilmesi yaygın bir uygulamadır; bu konuyu sözleşmede netleştirmek en doğrusudur." },
      { q: "Ekibe yemek ne zaman verilmeli?", a: "Misafirlerin yemeğe oturduğu sırada vermek en uygunudur; böylece ekip konuşmalar, pasta ve ilk dans gibi önemli anlara hazır olur." },
      { q: "Ekip yemeği bütçeye nasıl eklenir?", a: "Tedarikçilerden ekip sayısını öğrenip mekânla personel menüsü konusunda baştan anlaşmak ve bunu davetli sayısına eklemek sürprizleri önler." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["dugun-sozlesmesi-nelere-dikkat", "fotografciya-sorulacak-sorular", "dugun-gunu-akisi", "dugun-butcesi-nasil-hazirlanir"],
  },
];
