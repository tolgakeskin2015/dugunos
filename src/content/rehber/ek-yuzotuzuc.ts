import type { Guide } from "./types";

/** 133. dalga: saç tipine göre gelin saçı ve özel gelin makyajları — kıvırcık saç, ince telli saç, kalın ve gür saç, ten rengine göre makyaj, olgun gelin makyajı, hassas ciltte makyaj, belirgin göz makyajı, anne makyajı ve saçı. */
const D = "2026-12-19";

const SAC_SERVIS = [
  { label: "Kuaför", href: "/kategori/kuafor" },
  { label: "Makyaj", href: "/kategori/makyaj" },
];

export const EK_YUZOTUZUC: Guide[] = [
  {
    slug: "kivircik-sacli-gelin",
    title: "Kıvırcık Saçlı Gelin: Doğal Bukleleri Koruyan Saç Modelleri",
    metaTitle: "Kıvırcık Saçlı Gelinler İçin Saç Modelleri ve İpuçları",
    description: "Kıvırcık ve dalgalı saçlı gelinler için doğal bukleleri koruyan topuz ve açık saç modelleri, nem ve kabarmaya karşı önlemler, deneme saçı ve düğün öncesi bakım önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["kıvırcık saçlı gelin", "kıvırcık saç gelin modelleri", "bukleli gelin saçı", "doğal kıvırcık gelin", "kabaran saç gelin"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Doğal kıvırcıklarını düğün gününde de korumak isteyen gelinler için model ve bakım önerileri.",
    body: `Kıvırcık saç, doğru şekilde yönetildiğinde gelin saçında çok etkileyici ve doğal bir görünüm yaratır. Birçok gelin düğün gününde saçını düzleştirmesi gerektiğini düşünür; oysa bukleleri koruyan modeller hem kişiliği yansıtır hem de gün boyu daha dayanıklı olabilir.

## Bukleleri korumak mı, düzleştirmek mi?

Bu tamamen sizin tercihinizdir. Ancak kıvırcık saç nemle birlikte doğal formuna dönmeye eğilimlidir. Düzleştirilmiş saç sıcak ya da nemli bir günde kabarabilir. Doğal bukleleri koruyan bir model, düğünün ilerleyen saatlerinde de formunu kaybetmez.

## Model önerileri

- **Bukleli düşük topuz:** Ensede toplanan, buklelerin dokusunu gösteren rahat bir topuz.
- **Yarım toplu bukleler:** Ön kısmı arkaya alınmış, kalan bukleleri serbest bırakılmış model.
- **Yan toplama:** Bukleleri bir omuza toplayıp çiçek ya da tokayla tutturmak.
- **Açık ve tanımlanmış bukleler:** Kıvrımların tek tek belirginleştirildiği doğal görünüm.

## Kuaför seçimi

Kıvırcık saç konusunda deneyimli bir kuaförle çalışmak önemlidir. Kuaförünüzün daha önce yaptığı kıvırcık saç örneklerini isteyin. Seçim ipuçları için [gelin kuaförü seçimi](/rehber/gelin-kuaforu-secimi) yazısına bakabilirsiniz.

## Nem ve kabarmaya karşı

- Düğünden önceki haftalarda düzenli nem bakımı yapın.
- Düğün sabahı saçı fazla tarayarak bukleleri açmayın.
- Kuaförünüzle bukle tanımlayıcı ve nem önleyici ürünleri konuşun.
- Dış çekim ya da yaz düğünü varsa toplu modeller daha dayanıklı olabilir.

## Deneme saçı

Deneme saçını düğün günündeki koşullara benzer bir günde yapmak, modelin nasıl dayandığını görmenizi sağlar. Deneme sonrası saçınızı birkaç saat taşıyıp fotoğraf çekin.

## Duvak ve aksesuarlar

Kıvırcık saç hacimli olduğu için duvak ve taç tutturma noktaları önceden belirlenmelidir. Hafif tokalar ve çiçekler bukleli modellere çok yakışır.

## Bakım takvimi

Düğünden birkaç hafta önce uç kesimi yaptırmak, buklelerin daha sağlıklı görünmesini sağlar. Genel bakım için [düğün öncesi saç bakımı](/rehber/dugun-oncesi-sac-bakimi) yazısına göz atabilirsiniz.`,
    faq: [
      { q: "Kıvırcık saçlı gelin saçını düzleştirmeli mi?", a: "Tercih size kalmıştır, ancak nemli havada düzleştirilmiş saç kabarabilir. Bukleleri koruyan modeller genellikle daha dayanıklıdır." },
      { q: "Kıvırcık saça hangi gelin modeli yakışır?", a: "Bukleli düşük topuz, yarım toplu bukleler ve yan toplama kıvırcık saçta çok güzel durur." },
      { q: "Kıvırcık saçta kabarmayı nasıl önlerim?", a: "Düzenli nem bakımı, sabah fazla taramamak ve uygun ürünlerle şekillendirme kabarmayı azaltır." },
    ],
    services: SAC_SERVIS,
    related: ["gelin-saci-modelleri", "dugun-oncesi-sac-bakimi", "gelin-kuaforu-secimi"],
  },
  {
    slug: "ince-telli-sacli-gelin",
    title: "İnce Telli Saçlı Gelin: Hacimli ve Kalıcı Saç İçin Öneriler",
    metaTitle: "İnce Telli Saçlı Gelinler İçin Saç Modelleri",
    description: "İnce telli ve az saçlı gelinler için hacim veren gelin saçı modelleri, kaynak ve dolgu seçenekleri, saçın gün boyu formunu koruması ve düğün öncesi bakım önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["ince telli saç gelin", "az saçlı gelin modelleri", "hacimli gelin saçı", "ince saça gelin topuzu", "seyrek saç gelin"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "İnce ve az saçlı gelinlerin düğün gününde hacimli ve dayanıklı bir saç modeli için bilmesi gerekenler.",
    body: `İnce telli saç çoğu zaman yumuşak ve parlaktır ama şekil tutmakta zorlanabilir ve hacmi çabuk kaybedebilir. Doğru model ve teknikle ince saçlı gelinler de dolgun ve gün boyu dayanan bir gelin saçına sahip olabilir.

## Hacim veren modeller

- **Dağınık topuz:** Hafif kabartılıp gevşek toplanan topuzlar saçı daha dolgun gösterir.
- **Örgülü modeller:** Örgüler gevşetilerek genişletildiğinde saç daha gür görünür.
- **Yarım toplu dalgalar:** Tepe kısmında hafif hacim, uçlarda yumuşak dalgalar.
- **Yan topuz:** Saçın bir tarafa toplanması yoğunluk etkisi yaratır.

Çok sıkı ve düz arkaya taranmış modeller ince saçta seyrek bir görünüm oluşturabilir.

## Kaynak ve dolgu

Saçınızın hacmini artırmak için geçici kaynaklar ya da topuz içine yerleştirilen dolgular kullanılabilir. Kaynak renginin saç renginize uyması ve doğru sabitlenmesi önemlidir. Ayrıntılar için [gelin saçında kaynak ve postiş](/rehber/gelin-sacinda-kaynak-ve-postis) yazısına bakabilirsiniz.

## Kalıcılık için

- Düğün sabahı saçınızı yıkama zamanını kuaförünüzle konuşun; bazı ince saçlar bir gün önce yıkandığında daha iyi şekil tutar.
- Hacim veren ürünler ve doğru fön tekniği temeli oluşturur.
- Saç tokalarının ve duvağın ağırlığı ince saçta modeli bozabilir; hafif aksesuarlar seçin.

## Duvak tutturma

Ağır ve uzun duvaklar ince saçlarda kaymaya eğilimlidir. Duvağı topuzun altına ya da sağlam bir örgü bölümüne tutturmak, gün boyu yerinde kalmasını sağlar. Duvak seçenekleri için [duvak ve gelin tacı](/rehber/duvak-ve-gelin-taci) yazısına göz atabilirsiniz.

## Deneme saçı şart

İnce telli saçta modelin kaç saat dayandığını görmek için deneme saçı çok önemlidir. Denemeden sonra saçınızı birkaç saat taşıyın ve farklı açılardan fotoğraf çekin.

## Düğün öncesi bakım

Ağır yağlar ve yoğun kremler ince saçı ağırlaştırabilir. Düğünden önceki haftalarda hafif bakım ürünlerini tercih edin ve uçlarınızı aldırın. Genel bakım önerileri için [düğün öncesi saç bakımı](/rehber/dugun-oncesi-sac-bakimi) yazısına bakabilirsiniz.

> **Not:** Belirgin saç dökülmesi ya da ani seyrelme yaşıyorsanız düğün hazırlıklarından bağımsız olarak bir dermatoloğa danışın.`,
    faq: [
      { q: "İnce saça hangi gelin modeli yakışır?", a: "Dağınık topuzlar, gevşek örgüler ve yarım toplu dalgalar ince saçı daha dolgun gösterir." },
      { q: "İnce saçta kaynak kullanılmalı mı?", a: "Hacim isteniyorsa geçici kaynaklar ya da dolgular kullanılabilir; renk uyumu ve doğru sabitleme önemlidir." },
      { q: "İnce saçta duvak nasıl tutturulur?", a: "Topuzun altına ya da sağlam bir örgü bölümüne tutturmak duvağın kaymasını önler." },
    ],
    services: SAC_SERVIS,
    related: ["gelin-sacinda-kaynak-ve-postis", "gelin-saci-modelleri", "duvak-ve-gelin-taci"],
  },
  {
    slug: "kalin-ve-gur-sacli-gelin",
    title: "Kalın ve Gür Saçlı Gelin: Ağırlığı Yöneten Saç Modelleri",
    metaTitle: "Kalın ve Gür Saçlı Gelinler İçin Saç Modelleri",
    description: "Kalın ve gür saçlı gelinler için ağırlık yapmayan topuzlar, şekil tutan açık modeller, baş ağrısını önleme, hazırlık süresi ve düğün öncesi kesim önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["gür saçlı gelin", "kalın saç gelin modeli", "kalın saça topuz", "çok saçlı gelin", "ağır saç gelin topuzu"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gür ve kalın saçın avantajlarını kullanıp ağırlık sorununu yönetmek isteyen gelinler için öneriler.",
    body: `Gür ve kalın saç, gelin saçında hacim konusunda büyük bir avantajdır. Ancak saçın ağırlığı topuzların sarkmasına, uzun saatlerde baş ağrısına ve şekillendirme süresinin uzamasına neden olabilir. Doğru model seçimi, bu avantajı rahatlıkla birleştirmenizi sağlar.

## Ağırlık yapmayan modeller

- **Düşük ense topuzu:** Ağırlığı başın alt kısmına dağıtır ve daha rahat taşınır.
- **Örgülü topuz:** Saçı parçalara bölerek örmek, tek bir ağır kitle oluşmasını önler.
- **Yarım toplu modeller:** Saçın bir kısmının serbest kalması başa binen yükü azaltır.
- **Açık dalgalar:** Kalın saç dalgaları uzun süre korur; hacim zaten doğal olarak vardır.

Tepede yapılan yüksek ve sıkı topuzlar kalın saçta uzun saatler boyunca baş ağrısı yapabilir.

## Hazırlık süresi

Kalın saçın fönü ve şekillendirilmesi daha uzun sürer. Kuaförünüze saçınızın yoğunluğunu önceden anlatın ve programı buna göre planlayın. Hazırlık takvimi için [gelin hazırlığı kaç saat sürer](/rehber/gelin-hazirligi-kac-saat-surer) yazısına bakabilirsiniz.

## Toka ve sabitleme

Kalın saçta modeli sabitlemek için daha fazla ve daha sağlam toka gerekir. Tokaların başa batmaması ve ağırlığı dengeli dağıtması önemlidir. Deneme saçında rahatlığı mutlaka test edin.

## Düğün öncesi kesim

Düğünden birkaç hafta önce katlı ya da inceltilmiş bir kesim, saçın ağırlığını azaltıp şekillendirmeyi kolaylaştırabilir. Ancak düğüne çok yakın radikal değişikliklerden kaçının.

## Duvak ve aksesuar

Gür saçta duvak ve taç sağlam şekilde tutturulabilir; bu sayede daha uzun ve katlı duvaklar da tercih edilebilir. Ağır aksesuarlar ise toplam yükü artırabilir.

## Gün boyu rahatlık

Fotoğraf çekimlerinden sonra, gece ilerlerken saçınızı biraz gevşetmek ya da ikinci bir modele geçmek isteyebilirsiniz. Bunu kuaförünüzle önceden planlayın. Kıyafet değişimi düşünüyorsanız [düğünde ikinci elbise](/rehber/dugunde-ikinci-elbise) yazısındaki ipuçları saç değişimi için de geçerlidir.

## Deneme saçı

Denemede modeli birkaç saat taşıyıp hem görünüşü hem de rahatlığı değerlendirin. Farklı model örnekleri için [uzun saç gelin modelleri](/rehber/uzun-sac-gelin-modelleri) yazısına göz atabilirsiniz.`,
    faq: [
      { q: "Kalın saça hangi gelin topuzu yakışır?", a: "Düşük ense topuzu ve örgülü topuzlar ağırlığı dengeli dağıttığı için daha rahat taşınır." },
      { q: "Gür saçta gelin saçı neden baş ağrısı yapar?", a: "Saçın ağırlığı ve çok sayıda sıkı toka baş ağrısına yol açabilir. Düşük ve dengeli modeller bu riski azaltır." },
      { q: "Düğün öncesi saçımı inceltmeli miyim?", a: "Birkaç hafta önce yapılan katlı ya da inceltilmiş bir kesim şekillendirmeyi kolaylaştırabilir; çok yakın tarihte radikal değişiklikten kaçının." },
    ],
    services: SAC_SERVIS,
    related: ["uzun-sac-gelin-modelleri", "gelin-topuzu-modelleri", "gelin-hazirligi-kac-saat-surer"],
  },
  {
    slug: "ten-rengine-gore-gelin-makyaji",
    title: "Ten Rengine Göre Gelin Makyajı: Açık, Buğday ve Esmer Tenler",
    metaTitle: "Ten Rengine Göre Gelin Makyajı Nasıl Olmalı?",
    description: "Açık, buğday ve esmer tenli gelinler için fondöten tonu, alt ton belirleme, allık ve ruj seçimi, fotoğrafta ten görünümü ve gelinlik rengiyle uyum önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["esmer gelin makyajı", "buğday ten gelin makyajı", "açık ten gelin makyajı", "ten rengine göre makyaj", "gelin fondöten seçimi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Ten renginize ve alt tonunuza uygun gelin makyajı için fondötenden ruja kadar öneriler.",
    body: `Gelin makyajında en önemli şeylerden biri, ten renginizle uyumlu ve size benzeyen bir görünüm yakalamaktır. Yanlış fondöten tonu ya da alt tona uymayan renkler, özellikle fotoğraflarda yüzün boyundan farklı görünmesine yol açabilir.

## Alt tonunuzu belirleyin

Ten rengi kadar alt ton da önemlidir:

- **Sıcak alt ton:** Altın takılar size daha çok yakışıyorsa ve bilek damarlarınız yeşilimsi görünüyorsa.
- **Soğuk alt ton:** Gümüş takılar daha çok yakışıyorsa ve damarlarınız mavimsi görünüyorsa.
- **Nötr alt ton:** İki takı rengi de uyumluysa.

Makyaj sanatçınız alt tonunuzu belirleyip ürünleri buna göre seçecektir.

## Açık tenli gelinler

Yumuşak pembe ve şeftali tonlarında allık, pudra pembe ya da gül kurusu ruj doğal bir görünüm sağlar. Çok koyu bronzlaştırıcılardan kaçınmak ve aydınlatıcıyı hafif kullanmak önerilir.

## Buğday tenli gelinler

Mercan, şeftali ve sıcak pembe tonlar buğday tende canlı bir ifade yaratır. Bronz ve altın tonlarında göz farları bu ten için çok uyumludur.

## Esmer tenli gelinler

Esmer tende fondötenin gri ya da kül rengi bir görünüm vermemesi için doğru alt tonda seçilmesi çok önemlidir. Bakır, bronz ve sıcak kahve tonlarında göz makyajı, gül kurusu, kiremit ya da koyu nude ruj tonları esmer tene çok yakışır.

## Fotoğrafta ten görünümü

- Fondöten tonunu gün ışığında boyun ve göğüs bölgesiyle karşılaştırın.
- Bazı ürünler flaşta beyaz bir iz bırakabilir; deneme makyajında flaşlı fotoğraf çekin.
- Boyun ve dekolte bölgesinin yüzle uyumlu olması gerekir.

Daha fazla bilgi için [gelin makyajında yapılan hatalar](/rehber/gelin-makyajinda-yapilan-hatalar) yazısına bakabilirsiniz.

## Gelinlik rengiyle uyum

Gelinliğin beyaz, kırık beyaz ya da fildişi tonu, makyajın genel görünümünü etkiler. Gelinlik tonunuzu makyaj sanatçınıza söyleyin. Ayrıntılar için [ten rengine göre gelinlik rengi](/rehber/ten-rengine-gore-gelinlik-rengi) yazısına göz atabilirsiniz.

## Deneme makyajı

Deneme makyajı, ten tonu uyumunu görmenin en güvenilir yoludur: [gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi)`,
    faq: [
      { q: "Esmer gelin makyajında nelere dikkat edilmeli?", a: "Fondötenin doğru alt tonda seçilmesi, gri görünüm oluşmaması ve sıcak tonlarda göz makyajı esmer tende önemlidir." },
      { q: "Alt tonumu nasıl anlarım?", a: "Altın takılar size daha çok yakışıyorsa sıcak, gümüş takılar yakışıyorsa soğuk alt tonunuz olabilir. Makyaj sanatçınız da belirleyebilir." },
      { q: "Fondöten fotoğrafta neden farklı görünür?", a: "Yanlış ton seçimi ya da flaşta iz bırakan ürünler buna yol açabilir. Deneme makyajında flaşlı fotoğraf çekin." },
    ],
    services: SAC_SERVIS,
    related: ["goz-rengine-gore-gelin-makyaji", "ten-rengine-gore-gelinlik-rengi", "gelin-makyaj-denemesi"],
  },
  {
    slug: "olgun-gelin-makyaji",
    title: "Olgun Yaşta Gelin Makyajı: Taze ve Doğal Görünüm İçin",
    metaTitle: "Olgun Yaşta Gelin Makyajı Önerileri",
    description: "Otuzlu, kırklı yaşlarda ve sonrasında evlenen gelinler için cilt hazırlığı, hafif ten makyajı, göz çevresi, kaş ve dudak önerileri ile kalıcılık ve fotoğraf ipuçları.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["olgun gelin makyajı", "40 yaş gelin makyajı", "ileri yaş gelin makyajı", "olgun cilt makyaj", "genç gösteren gelin makyajı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Olgun ciltlerde taze, ışıltılı ve doğal bir gelin makyajı için uygulanabilir öneriler.",
    body: `Olgun yaşta evlenen gelinler için makyajın amacı, yaşı gizlemek değil cildin en sağlıklı ve canlı halini öne çıkarmaktır. Ağır ürünler yerine katmanları hafif tutan bir yaklaşım, hem gün boyu rahatlık hem de fotoğraflarda doğal bir görünüm sağlar.

## Cilt hazırlığı

Olgun ciltlerde nem, makyajın kalitesini doğrudan etkiler. Düğünden önceki haftalarda düzenli nemlendirme ve cildinize uygun bakım rutini önemlidir. Düğün sabahı nemlendirici ve uygun bir makyaj bazı, ürünlerin ince çizgilere yerleşmesini azaltır. Bakım önerileri için [gelin cilt bakımı](/rehber/gelin-cilt-bakimi) yazısına göz atabilirsiniz.

## Ten makyajı

- Ağır ve mat fondötenler yerine hafif ve ışıltılı formüller daha doğal görünür.
- Kapatıcıyı yalnızca ihtiyaç olan bölgelerde ince katmanlarla kullanmak gerekir.
- Pudrayı yalnızca T bölgesinde ve az miktarda uygulamak, cildin kuru görünmesini önler.

## Göz çevresi

Göz altına kalın kapatıcı sürmek çizgileri belirginleştirebilir. Mat ve yumuşak tonlarda göz farları, ince bir göz kalemi ve kirpik kıvırma gözleri açık gösterir. Çok parlak simli farlar göz kapağındaki dokuyu öne çıkarabilir.

## Kaşlar

Kaşlar zamanla incelebilir. Kaşları doğal tonda doldurmak yüze hemen bir canlılık katar. Çok koyu ve keskin kaş çizimlerinden kaçınmak daha yumuşak bir ifade sağlar.

## Dudaklar

Dudak çevresinde ince çizgiler varsa ruj kanamasını önlemek için dudak kalemi kullanmak önemlidir. Gül kurusu, şeftali ya da yumuşak nude tonlar doğal ve taze bir görünüm verir. Ruj seçimi için [gelin ruj rengi seçimi](/rehber/gelin-ruj-rengi-secimi) yazısına bakabilirsiniz.

## Kalıcılık ve rötuş

Gün içinde yağlanma ya da kuruma olabileceği için küçük bir rötuş çantası hazırlayın: kağıt mendil, dudak rengi ve hafif bir pudra genellikle yeterlidir.

## Deneme makyajı

Deneme makyajında gün ışığında ve flaşlı fotoğraf çekip görünümü değerlendirin. Daha fazla bilgi için [gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi) yazısına göz atabilirsiniz. İleri yaşta evlilikle ilgili diğer konular için [ileri yaşta evlilik](/rehber/ileri-yasta-evlilik) yazısına da bakabilirsiniz.`,
    faq: [
      { q: "Olgun ciltte gelin makyajı nasıl olmalı?", a: "Hafif ve ışıltılı ten ürünleri, ince katmanlar ve iyi nemlendirilmiş bir cilt en doğal sonucu verir." },
      { q: "Göz altı çizgilerinde ne yapılmalı?", a: "Kalın kapatıcı yerine ince katmanlar kullanmak ve iyi nemlendirmek çizgilerin belirginleşmesini azaltır." },
      { q: "Olgun gelin için hangi ruj tonları uygun?", a: "Gül kurusu, şeftali ve yumuşak nude tonlar doğal ve taze bir görünüm sağlar; dudak kalemi kanamayı önler." },
    ],
    services: SAC_SERVIS,
    related: ["gelin-cilt-bakimi", "gelin-makyaj-denemesi", "ileri-yasta-evlilik"],
  },
  {
    slug: "hassas-ciltte-gelin-makyaji",
    title: "Hassas ve Akneye Eğilimli Ciltte Gelin Makyajı",
    metaTitle: "Hassas ve Akneli Ciltte Gelin Makyajı Rehberi",
    description: "Hassas, kızarıklığa ya da akneye eğilimli cildi olan gelinler için ürün testi, ciltle uyumlu makyaj, kızarıklık kapatma, düğün öncesi riskli işlemler ve uzmana danışma önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["hassas cilt gelin makyajı", "akneli cilt gelin makyajı", "sivilceli cilde gelin makyajı", "kızarıklık kapatma", "alerjik cilt makyaj"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Hassas ya da akneye eğilimli ciltte düğün günü sürprizlerini önleyen makyaj ve hazırlık önerileri.",
    body: `Hassas ya da akneye eğilimli bir cilde sahip gelinler için en büyük endişe, düğün günü beklenmedik bir kızarıklık, kaşıntı ya da sivilceyle karşılaşmaktır. Önceden planlama ve doğru ürün seçimi bu riski büyük ölçüde azaltır.

## Erken başlayın

Cilt sorunlarınız varsa düğünden birkaç ay önce bir dermatoloğa başvurmak, cildinizin düğüne kadar dengelenmesi için zaman tanır. Son haftalarda yeni bir tedaviye başlamak ya da agresif işlemler yaptırmak risklidir.

## Ürün testi

Makyaj sanatçınızın kullanacağı ürünleri deneme makyajında test edin. Daha önce reaksiyon gösterdiğiniz içerikleri ya da ürünleri sanatçınıza önceden söyleyin. Kendi kullandığınız ve cildinizin tanıdığı ürünler varsa bunları getirmeyi teklif edebilirsiniz.

## Makyaj yaklaşımı

- Cildi tahriş etmeyen, hafif ve gözenek tıkamayan ürünler tercih edilebilir.
- Kızarıklıklar için ince katmanlarda renk düzeltici ve kapatıcı kullanılabilir.
- Sivilceleri tamamen kapatmak için kalın katman yerine bölgesel kapatma daha doğal görünür.
- Fırça ve süngerlerin temiz olması hassas cilt için çok önemlidir.

## Son haftalarda kaçınılacaklar

- Yeni bir cilt bakım ürünü denemek
- Yoğun peeling ya da cilt soyma işlemleri
- Daha önce denemediğiniz yüz maskeleri ve uygulamalar

Bu konuda [gelin makyajında yapılan hatalar](/rehber/gelin-makyajinda-yapilan-hatalar) yazısına da göz atabilirsiniz.

## Düğün günü sivilce çıkarsa

Sivilceyi sıkmak kızarıklığı ve şişliği artırır. Soğuk kompres ve uzmanınızın önerdiği uygun bir ürünle bölgeyi sakinleştirip makyaj sanatçınıza bırakmak en doğrusudur.

## Gün boyu

Gün boyu yüzünüze sık dokunmamaya çalışın. Rötuş çantanızda kağıt mendil ve cildinizin tanıdığı ürünler bulunsun. Cilt bakımı önerileri için [gelin cilt bakımı](/rehber/gelin-cilt-bakimi) yazısına bakabilirsiniz.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır. Cilt hastalıkları, alerjiler ve tedaviler için bir dermatoloğa danışın; düğün öncesi yeni ilaç ya da tedavi kararlarını hekiminizle birlikte verin.`,
    faq: [
      { q: "Hassas ciltte gelin makyajı için ne zaman hazırlanmalı?", a: "Cilt sorunlarınız varsa düğünden birkaç ay önce bir dermatoloğa başvurmak cildin dengelenmesi için zaman tanır." },
      { q: "Düğün öncesi son hafta hangi işlemlerden kaçınılmalı?", a: "Yeni ürünler, yoğun peeling ve daha önce denenmemiş uygulamalardan kaçınmak önerilir." },
      { q: "Düğün günü sivilce çıkarsa ne yapmalı?", a: "Sıkmayın; soğuk kompresle sakinleştirip makyaj sanatçınıza bölgesel kapatma yaptırın." },
    ],
    services: [
      { label: "Makyaj", href: "/kategori/makyaj" },
      { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" },
    ],
    related: ["gelin-cilt-bakimi", "gelin-makyajinda-yapilan-hatalar", "dugun-oncesi-guzellik-islemleri"],
  },
  {
    slug: "belirgin-goz-gelin-makyaji",
    title: "Belirgin Göz Gelin Makyajı: Dumanlı ve Işıltılı Gözler",
    metaTitle: "Belirgin ve Dumanlı Göz Gelin Makyajı",
    description: "Belirgin ve dumanlı göz makyajı isteyen gelinler için renk seçimi, göz şekline göre uygulama, ten ve dudak dengesi, kirpik, kalıcılık ve fotoğraf ipuçları.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["smokey gelin makyajı", "dumanlı göz gelin", "belirgin göz makyajı gelin", "gece düğünü gelin makyajı", "gelin göz makyajı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Dumanlı ve belirgin göz makyajını gelin görünümünde dengeli ve zarif şekilde uygulamak için öneriler.",
    body: `Belirgin göz makyajı, özellikle akşam düğünlerinde ve salon ışıklarında çok etkileyici bir gelin görünümü yaratır. Dumanlı ya da ışıltılı gözler, doğru dengeyle uygulandığında hem fotoğraflarda hem de gerçek hayatta zarif durur.

## Renk seçimi

- **Kahve ve bronz tonlar:** Klasik ve zamansız; çoğu göz rengine yakışır.
- **Gri ve antrasit tonlar:** Daha dramatik ve modern bir görünüm.
- **Bordo ve mürdüm tonlar:** Kahverengi ve ela gözleri öne çıkarır.
- **Şampanya ve altın ışıltı:** İç köşede ve göz kapağının ortasında ışık etkisi.

Göz renginize göre renk seçimi için [göz rengine göre gelin makyajı](/rehber/goz-rengine-gore-gelin-makyaji) yazısına göz atabilirsiniz.

## Göz şekline göre uygulama

Düşük göz kapaklı gözlerde koyu renkler kapağın üst kısmına doğru yumuşakça dağıtılarak göz daha açık gösterilir. Küçük gözlerde iç köşeye açık ve ışıltılı ton kullanmak gözü büyütür. Makyaj sanatçınız göz yapınıza göre en uygun tekniği önerecektir.

## Denge kuralı

Gözler belirginse dudaklarda daha yumuşak bir ton, yanaklarda ise hafif bir allık tercih etmek yüzü dengeler. Hem koyu gözler hem koyu dudaklar fotoğraflarda ağır bir görünüm yaratabilir.

## Kirpikler

Takma kirpikler belirgin göz makyajını tamamlar. Gün boyu rahat taşımak için çok ağır ve uzun kirpikler yerine doğal yoğunlukta modeller seçilebilir. Kirpik seçenekleri için [gelin kirpik ve kaş bakımı](/rehber/gelin-kirpik-ve-kas-bakimi) yazısına bakabilirsiniz.

## Kalıcılık

- Göz kapağı bazı, farın gün boyu yerinde kalmasını sağlar.
- Gözyaşına karşı suya dayanıklı rimel ve göz kalemi tercih edilebilir.
- Alt kirpik diplerindeki koyu tonlar zamanla akabilir; bunu deneme makyajında test edin.

## Fotoğrafta görünüm

Belirgin göz makyajı fotoğraflarda biraz daha yumuşak görünür. Deneme makyajında flaşlı ve flaşsız fotoğraflar çekerek yoğunluğu ayarlayın.

## Gündüz düğünü için

Gündüz ve dış mekan düğünlerinde aynı yoğunluk ağır kaçabilir. Bu durumda dumanlı etki daha açık tonlarla yumuşatılabilir. Doğal alternatifler için [doğal gelin makyajı](/rehber/dogal-gelin-makyaji) yazısına göz atabilirsiniz.`,
    faq: [
      { q: "Smokey makyaj gelin için uygun mu?", a: "Evet, özellikle akşam düğünlerinde çok etkileyicidir. Dudak ve yanakları yumuşak tutarak denge kurmak önemlidir." },
      { q: "Belirgin göz makyajı gün boyu dayanır mı?", a: "Göz kapağı bazı ve suya dayanıklı ürünlerle kalıcılık artar; deneme makyajında test edin." },
      { q: "Gündüz düğününde dumanlı göz yapılır mı?", a: "Yapılabilir ancak daha açık tonlarla yumuşatılmış bir uygulama gündüz ışığında daha dengeli görünür." },
    ],
    services: SAC_SERVIS,
    related: ["goz-rengine-gore-gelin-makyaji", "dogal-gelin-makyaji", "gelin-kirpik-ve-kas-bakimi"],
  },
  {
    slug: "gelin-ve-damat-annesi-makyaj-ve-sac",
    title: "Gelin ve Damat Annesi İçin Makyaj ve Saç Önerileri",
    metaTitle: "Gelin ve Damat Annesi Makyajı ve Saç Modelleri",
    description: "Düğünde gelin ve damat annesi için kıyafetle uyumlu saç modelleri, olgun cilde uygun makyaj, hazırlık zamanlaması, başörtülü anneler için öneriler ve fotoğraf ipuçları.",
    audience: "cift",
    topic: "guzellik",
    keywords: ["gelin annesi makyajı", "damat annesi saç modeli", "düğün annesi makyaj", "anne saç modelleri düğün", "kayınvalide düğün makyajı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Düğün gününde gelin ve damat annelerinin şık ve rahat görünmesi için makyaj ve saç önerileri.",
    body: `Gelin ve damat anneleri, düğünün en çok fotoğraflanan kişileri arasındadır. Gün boyu misafir karşılayan, dans eden ve duygusal anlar yaşayan annelerin hem şık hem de rahat görünmesi için makyaj ve saç hazırlığını önceden planlamak önemlidir.

## Kıyafetle uyumlu saç

- **Düşük topuz:** Abiye ve tesettür olmayan kıyafetlerle zarif ve klasik bir görünüm.
- **Fönlü ve hacimli açık saç:** Kısa ve orta boy saçlarda rahat ve şık.
- **Yarım toplu model:** Uzun saçlarda yumuşak bir görünüm.

Yaka modeli ve takılar saç seçimini etkiler; dik yakalı kıyafetlerde toplu saç, açık yakalarda açık saç daha dengeli durabilir. Kıyafet önerileri için [gelin annesi kıyafeti](/rehber/gelin-annesi-kiyafeti) ve [damat annesi kıyafeti](/rehber/damat-annesi-kiyafeti) yazılarına bakabilirsiniz.

## Makyaj önerileri

- Hafif ve ışıltılı ten ürünleri olgun ciltte daha doğal görünür.
- Suya dayanıklı rimel, duygusal anlarda akma riskini azaltır.
- Gül kurusu, şeftali ya da yumuşak bordo ruj tonları şık bir görünüm sağlar.
- Kaşları doğal tonda doldurmak yüze canlılık katar.

Olgun ciltler için ayrıntılı öneriler [olgun gelin makyajı](/rehber/olgun-gelin-makyaji) yazısında da bulunabilir.

## Başörtülü anneler için

Başörtülü anneler için şal ya da eşarbın rengi ve bağlama şekli, makyajın tonunu belirler. Şalın yüze yansıyan rengini düşünerek ruj ve allık seçmek uyumlu bir görünüm sağlar. Şalın sabitlenmesini önceden denemek, gün boyu rahat etmeyi kolaylaştırır.

## Hazırlık zamanlaması

Annelerin gelinle aynı kuaförde ya da evde hazırlanması yaygındır. Hazırlık sırasını belirlerken annelerin gelinden önce hazırlanması, gelinin hazırlık fotoğraflarında annelerin hazır görünmesini sağlar. Program için [gelin hazırlığı kaç saat sürer](/rehber/gelin-hazirligi-kac-saat-surer) yazısına bakabilirsiniz.

## Deneme yapılmalı mı?

Anneler için tam bir deneme şart olmasa da, makyajcıya daha önceki fotoğraflarınızı göstermek ve beklentinizi anlatmak sonucu iyileştirir.

## Gün boyu rötuş

Küçük bir çantada ruj, kağıt mendil ve pudra bulundurmak yeterlidir. Annelerin düğündeki görevleri için [düğünde anne baba görevleri](/rehber/dugunde-anne-baba-gorevleri) yazısına da göz atabilirsiniz.`,
    faq: [
      { q: "Gelin annesi hangi saç modelini seçmeli?", a: "Kıyafetin yaka modeline göre düşük topuz, hacimli fön ya da yarım toplu modeller tercih edilebilir." },
      { q: "Anneler gelinle aynı anda mı hazırlanmalı?", a: "Annelerin gelinden önce hazırlanması, hazırlık fotoğraflarında hazır görünmelerini sağlar." },
      { q: "Başörtülü anne makyajında nelere dikkat edilmeli?", a: "Şalın rengine uyumlu ruj ve allık seçmek ve şal bağlamayı önceden denemek önemlidir." },
    ],
    services: SAC_SERVIS,
    related: ["gelin-annesi-kiyafeti", "damat-annesi-kiyafeti", "olgun-gelin-makyaji"],
  },
];
