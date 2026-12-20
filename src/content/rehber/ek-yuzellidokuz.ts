import type { Guide } from "./types";

/** 159. dalga: tatlı ve kek tarifleri 4 — muhallebi, brownie, keşkül, güllaç, havuçlu kek, elmalı kurabiye, mozaik pasta, magnolia, ıslak kek, supangle, yaş pasta, elmalı turta. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZELLIDOKUZ: Guide[] = [
  {
    slug: "muhallebi-tarifi",
    title: "Muhallebi Tarifi: Pürüzsüz Sütlü Tatlının Temeli",
    metaTitle: "Muhallebi Tarifi: Topaklanmayan Sade Muhallebi Nasıl Yapılır?",
    description: "Muhallebi nasıl yapılır? Süt, nişasta ve pirinç unu oranları, topaklanmayı önleme, kıvam kontrolü, kâselere paylaştırma ve farklı süsleme önerileri.",
    audience: "cift",
    keywords: ["muhallebi tarifi", "sade muhallebi", "topaklanmayan muhallebi", "sütlü tatlılar", "kolay tatlı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Pek çok sütlü tatlının temeli olan pürüzsüz muhallebiyi öğrenin.",
    body: `Muhallebi, Türk mutfağındaki pek çok sütlü tatlının temelidir. Kazandibi, keşkül, supangle ve tavuk göğsü gibi tatlıların hepsi iyi pişirilmiş bir muhallebi tabanına dayanır. Bu yüzden yeni evliler için öğrenilmesi en faydalı tatlı tariflerinden biridir. Az malzemeyle hazırlanır, hafif bir tatlı isteyen misafirler için idealdir.

## Malzemeler (6 kâse)

- 4 su bardağı süt
- 1 su bardağı toz şeker
- 3 yemek kaşığı buğday nişastası
- 2 yemek kaşığı pirinç unu
- 1 paket vanilin
- 1 tatlı kaşığı tereyağı (isteğe bağlı)
- Süslemek için tarçın, Hindistan cevizi ya da dövülmüş fıstık

## Topaklanmayı önlemek

Muhallebide en sık yaşanan sorun topaklanmadır. Bunu önlemenin yolu, nişasta ve pirinç ununu sıcak süte değil soğuk süte eklemektir. Ocağı açmadan önce tüm kuru malzemeleri soğuk sütle iyice çırpın.

## Pişirme

1. Süt, şeker, nişasta ve pirinç ununu tencerede, ocak kapalıyken pürüzsüz olana kadar çırpın.
2. Orta ateşte, tahta kaşık ya da çırpma teliyle sürekli aynı yönde karıştırarak pişirin.
3. Karışım koyulaşıp ilk kabarcıkları verdikten sonra birkaç dakika daha karıştırmaya devam edin. Bu, nişasta tadının gitmesini sağlar.
4. Ocaktan alıp vanilin ve tereyağını ekleyin, birkaç kez çırpın.

## Kâselere paylaştırma

Muhallebiyi sıcakken ıslatılmış kâselere ya da kalıplara paylaştırın. Üzerinin kabuk bağlamasını istemiyorsanız streç filmi doğrudan yüzeye temas edecek şekilde kapatın. Oda sıcaklığına gelince buzdolabına alın ve birkaç saat soğutun.

## Süsleme fikirleri

- Tarçın ve dövülmüş ceviz klasik bir seçimdir.
- Hindistan cevizi ve fıstık renkli bir görünüm sağlar.
- Taze meyve ya da meyve sosu ile modern bir sunum yapabilirsiniz.
- Gül suyu ya da portakal kabuğu rendesi aromasıyla farklı bir tat elde edilebilir.

## Muhallebiden türeyen tatlılar

Bu temel tarifi öğrendikten sonra tabanı yakarak kazandibi, kakaolu katlarla supangle ya da üzerine fındık ve fıstık serperek keşkül hazırlayabilirsiniz. Tariflerimiz için ilgili rehberlere göz atın.

${NOT_TARIF}`,
    faq: [
      { q: "Muhallebi neden topaklanır?", a: "Nişasta sıcak süte eklendiğinde topaklanır. Kuru malzemeleri soğuk sütle çırpıp sonra pişirmek bunu önler." },
      { q: "Muhallebi neden sulu kalır?", a: "Yeterince pişirilmediğinde kıvam almaz. Kaynadıktan sonra birkaç dakika daha karıştırarak pişirin." },
      { q: "Pirinç unu şart mı?", a: "Şart değildir ama muhallebiye daha yumuşak ve geleneksel bir doku verir." },
    ],
    services: MUTFAK,
    related: ["kazandibi-tarifi", "sutlac-tarifi", "irmik-helvasi-tarifi"],
  },
  {
    slug: "brownie-tarifi",
    title: "Brownie Tarifi: İçi Islak, Üstü Çıtır Çikolatalı Kek",
    metaTitle: "Brownie Tarifi: Islak ve Yoğun Çikolatalı Brownie",
    description: "Evde brownie nasıl yapılır? Bitter çikolata ve tereyağı eritme, karıştırma sırası, üstün çatlak ve parlak kabuk bağlaması, içinin ıslak kalması için püf noktaları.",
    audience: "cift",
    keywords: ["brownie tarifi", "ıslak brownie", "çikolatalı kek", "evde brownie", "kolay tatlı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahve yanında ya da dondurmayla: içi ıslak, yoğun çikolatalı brownie.",
    body: `Brownie, yoğun çikolata tadı ve içi hafif ıslak dokusuyla kafelerin en sevilen tatlılarından biridir. Evde hazırlaması sanıldığından kolaydır ve tek bir kapta karıştırılabilir. Arkadaş davetlerinde, kahve saatlerinde ve dondurmayla birlikte servis edildiğinde her zaman beğeni toplar.

## Malzemeler (orta boy kare kalıp)

- 1 su bardağı doğranmış bitter çikolata
- Yarım su bardağı tereyağı (bol)
- 1 su bardağı toz şeker
- 3 yumurta
- Yarım su bardağı un
- 3 yemek kaşığı kakao
- Bir tutam tuz
- 1 paket vanilin
- Yarım su bardağı iri doğranmış ceviz (isteğe bağlı)

## Çikolatayı eritme

Bitter çikolata ve tereyağını benmari usulü, yani kaynayan suyun üzerine oturtulmuş bir kapta eriterek karıştırın. Mikrodalgada kısa aralıklarla da eritebilirsiniz. Çikolatanın yanmaması için yüksek ısıdan kaçının. Erimiş karışımı ılınmaya bırakın.

## Karıştırma

1. Ilınan çikolatalı karışıma şekeri ekleyip çırpın.
2. Yumurtaları tek tek ekleyin ve her birinden sonra iyice karıştırın. Bu aşamada karışımı birkaç dakika güçlüce çırpmak, brownie'nin üstündeki parlak ve çatlak kabuğu oluşturur.
3. Un, kakao, tuz ve vanilini eleyerek ekleyin; spatula ile yalnızca un kaybolana kadar karıştırın. Fazla karıştırmak brownie'yi kek gibi kabartır.
4. Ceviz kullanacaksanız ekleyin.

## Pişirme

Karışımı yağlı kâğıt serili kalıba dökün ve düzeltin. Önceden ısıtılmış fırında, kenarları pişip ortası hafif titrek kalana kadar pişirin. Kürdan testi yaptığınızda ortadan birkaç nemli kırıntıyla çıkması gerekir; tamamen temiz çıkıyorsa brownie fazla pişmiştir.

## Dinlendirme ve kesme

Brownie fırından çıktıktan sonra kalıpta pişmeye devam eder. Tamamen soğumadan kesmeyin; aksi hâlde dağılır. Soğuduktan sonra keskin bir bıçağı sıcak suya batırıp kurulayarak temiz dilimler kesebilirsiniz.

## Servis

Brownie'yi tek başına, üzerine pudra şekeri serperek ya da yanında bir top vanilyalı dondurmayla servis edin. Ilıtılmış brownie ve dondurma uyumu çok sevilir.

${NOT_TARIF}`,
    faq: [
      { q: "Brownie neden kek gibi olur?", a: "Fazla un, fazla karıştırma ya da uzun pişirme brownie'yi kabartır. Unu az karıştırın ve ortası hafif nemliyken fırından alın." },
      { q: "Brownie üstü neden çatlamaz?", a: "Şeker ve yumurtanın yeterince çırpılmaması parlak kabuğun oluşmasını engeller." },
      { q: "Brownie kaç gün saklanır?", a: "Kapalı bir kapta oda sıcaklığında birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["islak-kek-tarifi", "misafir-keki-tarifi", "turk-kahvesi-nasil-pisirilir"],
  },
  {
    slug: "keskul-tarifi",
    title: "Keşkül Tarifi: Bademli ve Hindistan Cevizli Sütlü Tatlı",
    metaTitle: "Keşkül Tarifi: Bademli Keşkül Nasıl Yapılır?",
    description: "Keşkül nasıl yapılır? Badem ya da Hindistan cevizli süt tabanı, nişasta ile kıvam, kâselere paylaştırma, fıstık ve hindistan cevizi ile süsleme.",
    audience: "cift",
    keywords: ["keşkül tarifi", "bademli keşkül", "hindistan cevizli keşkül", "sütlü tatlılar", "osmanlı tatlıları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Saray mutfağından günümüze: bademli, hafif ve zarif keşkül.",
    body: `Keşkül, adını dervişlerin taşıdığı kâseden alan, bademli ve hafif bir sütlü tatlıdır. Osmanlı saray mutfağından günümüze gelmiştir. Muhallebiye benzer ama içindeki badem ya da Hindistan cevizi ona farklı bir aroma ve doku verir. Ağır bir yemeğin ardından zarif bir son olarak sofraya yakışır.

## Malzemeler (6 kâse)

- 4 su bardağı süt
- 1 su bardağı toz şeker
- Yarım su bardağı toz badem ya da Hindistan cevizi
- 3 yemek kaşığı buğday nişastası
- 2 yemek kaşığı pirinç unu
- 1 yumurta sarısı (isteğe bağlı)
- 1 paket vanilin
- Süslemek için dövülmüş antep fıstığı, Hindistan cevizi

## Hazırlık

Toz bademi ya da Hindistan cevizini sütün bir kısmıyla birkaç dakika bekletmek aromanın süte geçmesine yardımcı olur. Badem kullanıyorsanız taze ve kokusu yerinde olmasına dikkat edin.

## Pişirme

1. Ocak kapalıyken süt, şeker, nişasta, pirinç unu ve yumurta sarısını tencerede pürüzsüz olana kadar çırpın.
2. Badem ya da Hindistan cevizini ekleyin.
3. Orta ateşte, sürekli aynı yönde karıştırarak pişirin.
4. Koyulaşıp kaynamaya başladıktan sonra birkaç dakika daha karıştırın.
5. Ocaktan alıp vanilini ekleyin.

## Kâselere paylaştırma ve soğutma

Keşkülü sıcakken kâselere paylaştırın. Oda sıcaklığına gelince buzdolabına alıp birkaç saat soğutun. Yüzeyinin kabuk bağlamaması için streç filmi doğrudan tatlının üzerine kapatabilirsiniz.

## Süsleme

Keşkülün klasik süslemesi, üzerine bolca serpilen dövülmüş antep fıstığı ve Hindistan cevizidir. Yeşil fıstık ile beyaz tatlının oluşturduğu renk uyumu sofrada çok şık görünür. Bazı tariflerde üzerine birkaç tane bütün badem ya da nar tanesi de eklenir.

## Püf noktaları

- Yumurta sarısı keşküle hafif sarı bir renk ve daha zengin bir tat verir; istemezseniz kullanmayabilirsiniz.
- Bademi kavurarak kullanmak aromasını güçlendirir.
- Fıstık ve badem alerjisi olan misafirleriniz için içeriği önceden belirtin.

${NOT_TARIF}`,
    faq: [
      { q: "Keşkül ile muhallebi arasındaki fark nedir?", a: "Keşkül, muhallebiye badem ya da Hindistan cevizi eklenerek yapılır ve genellikle fıstıkla süslenir." },
      { q: "Keşkül yumurtasız yapılır mı?", a: "Evet. Yumurta sarısı isteğe bağlıdır; çıkarıldığında tatlı daha beyaz olur." },
      { q: "Keşkül kaç gün saklanır?", a: "Buzdolabında üzeri kapalı olarak birkaç gün içinde tüketilmelidir." },
    ],
    services: MUTFAK,
    related: ["muhallebi-tarifi", "kazandibi-tarifi", "sutlac-tarifi"],
  },
  {
    slug: "gullac-tarifi",
    title: "Güllaç Tarifi: Gül Kokulu, Narlı Ramazan Tatlısı",
    metaTitle: "Güllaç Tarifi: Evde Güllaç Nasıl Yapılır? (Ramazan Tatlısı)",
    description: "Evde güllaç nasıl yapılır? Hazır güllaç yaprağını sütle ıslatma, cevizli iç, kat kat dizme, gül suyu aroması ve nar taneleriyle süsleme için tarif.",
    audience: "cift",
    keywords: ["güllaç tarifi", "evde güllaç", "ramazan tatlısı", "sütlü tatlılar", "narlı güllaç"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "İftar sofralarının hafif ve zarif tatlısı: gül kokulu güllaç.",
    body: `Güllaç, nişastalı ince yaprakların şekerli sütle ıslatılıp kat kat dizilmesiyle yapılan, gül suyu kokulu hafif bir tatlıdır. Özellikle Ramazan ayında iftar sofralarının vazgeçilmezidir. Fırın gerektirmemesi ve hafif olması, ağır bir yemeğin ardından tercih edilmesini sağlar. Hazır güllaç yaprakları sayesinde evde yapımı oldukça kolaydır.

## Malzemeler (orta boy tepsi)

- 1 paket hazır güllaç yaprağı
- 5 su bardağı süt
- 1 su bardağı toz şeker
- 1 yemek kaşığı gül suyu (isteğe bağlı)
- 1 paket vanilin
- 1 su bardağı iri dövülmüş ceviz
- Süslemek için nar taneleri, dövülmüş antep fıstığı

## Sütü hazırlama

Sütü ve şekeri tencerede şeker eriyene kadar ısıtın. Kaynatmanıza gerek yoktur; ılık olması yeterlidir. Ocaktan alıp vanilini ve gül suyunu ekleyin. Sütün ılık olması, yaprakların eşit ve hızlı ıslanmasını sağlar.

## Kat kat dizme

1. Tepsiye bir kepçe ılık süt dökün.
2. Bir güllaç yaprağını tepsiye yerleştirin ve üzerine yaprak tamamen ıslanacak kadar süt gezdirin. Yapraklar çok kırılgandır; dikkatli çalışın.
3. Yaprakların yarısına kadar bu işlemi tekrarlayın.
4. Dövülmüş cevizi orta kata eşitçe serpin.
5. Kalan yaprakları aynı şekilde sütle ıslatarak dizin.
6. Kalan sütün tamamını en üst yaprağın üzerine dökün.

## Dinlendirme

Tepsinin üzerini kapatıp buzdolabında en az birkaç saat dinlendirin. Bu sürede yapraklar sütü çeker ve yumuşak, kremsi bir doku kazanır. İftardan önce sabah ya da öğle saatlerinde hazırlamak idealdir.

## Süsleme ve servis

Servisten önce güllacı kare dilimler hâlinde kesin. Üzerine bolca nar tanesi ve dövülmüş fıstık serpin. Narın kırmızısı ile fıstığın yeşili güllaca bayram havası verir. Soğuk servis edin.

## Püf noktaları

- Yaprakların her yerinin sütle ıslanması önemlidir; kuru kalan kısımlar sert olur.
- Gül suyu aromasını sevmeyenler yalnızca vanilinle de hazırlayabilir.
- Güllaç uzun süre bekletildiğinde fazla yumuşayabilir; birkaç gün içinde tüketin.

${NOT_TARIF}`,
    faq: [
      { q: "Güllaç yaprağı nereden bulunur?", a: "Ramazan ayında birçok markette ve fırında hazır güllaç yaprağı bulunur." },
      { q: "Güllaç neden sert kalır?", a: "Yaprakların yeterince sütle ıslanmaması ya da dinlendirme süresinin kısa olması sertliğe yol açar." },
      { q: "Güllaç sadece Ramazan'da mı yapılır?", a: "Geleneksel olarak Ramazan tatlısıdır ama yaprak bulunduğu sürece yıl boyunca yapılabilir." },
    ],
    services: MUTFAK,
    related: ["ramazanda-dugun", "sutlac-tarifi", "keskul-tarifi"],
  },
  {
    slug: "havuclu-kek-tarifi",
    title: "Havuçlu Kek Tarifi: Cevizli ve Tarçınlı Nemli Kek",
    metaTitle: "Havuçlu Kek Tarifi: Cevizli, Tarçınlı ve Nemli Kek",
    description: "Havuçlu kek nasıl yapılır? Rendelenmiş havuç, ceviz ve tarçınla nemli kek hamuru, kalıp seçimi, pişme kontrolü ve krem peynirli kaplama önerisi.",
    audience: "cift",
    keywords: ["havuçlu kek tarifi", "cevizli havuçlu kek", "tarçınlı kek", "nemli kek", "çay saati tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tarçın kokulu, cevizli ve nemli havuçlu kek.",
    body: `Havuçlu kek, rendelenmiş havucun kekin içinde nem tutması sayesinde günlerce yumuşak kalan, tarçın kokulu bir çay saati klasiğidir. Ceviz ile birleştiğinde hem lezzetli hem doyurucu bir ikram olur. Üzerine krem peynirli bir kaplama eklenince misafirlere sunulabilecek şık bir pastaya dönüşür.

## Malzemeler (baton ya da yuvarlak kalıp)

- 3 yumurta
- 1 su bardağı toz şeker
- Yarım su bardağı sıvı yağ
- 2 su bardağı ince rendelenmiş havuç
- 2 su bardağı un
- 1 paket kabartma tozu
- 1 tatlı kaşığı tarçın
- Bir tutam tuz
- Yarım su bardağı dövülmüş ceviz
- İsteğe göre kaplama: 1 su bardağı krem peynir, 3 yemek kaşığı pudra şekeri

## Hamur

1. Yumurta ve şekeri rengi açılana kadar çırpın.
2. Sıvı yağı ekleyip karıştırın.
3. Rendelenmiş havucu ilave edin. Havucun suyunu sıkmayın; bu nem kekin yumuşak kalmasını sağlar.
4. Un, kabartma tozu, tarçın ve tuzu eleyerek ekleyin ve spatula ile yalnızca karışana kadar karıştırın.
5. Cevizin bir kısmını hamura ekleyin, kalanını süsleme için ayırın.

## Pişirme

Hamuru yağlanmış ve unlanmış kalıba dökün. Önceden ısıtılmış fırında, kürdan temiz çıkana kadar pişirin. Havuçlu kek nemli bir kek olduğu için kürdan testini kekin en kalın yerinde yapın. İlk dakikalarda fırın kapağını açmamak kekin sönmesini önler.

## Soğutma

Keki kalıbında birkaç dakika bekletip ardından tel ızgaraya alın. Kaplama yapacaksanız kekin tamamen soğumasını bekleyin; aksi hâlde krema erir.

## Krem peynirli kaplama

Oda sıcaklığındaki krem peyniri pudra şekeriyle pürüzsüz olana kadar karıştırın. Soğuyan kekin üzerine yayın ve ayırdığınız cevizi serpin. Kaplamalı keki buzdolabında saklayın.

## Püf noktaları

- Havucu ince rendelemek kekin içinde eşit dağılmasını sağlar.
- Tarçın miktarını damak zevkinize göre ayarlayın; az zencefil ya da muskat da eklenebilir.
- Kuru üzüm eklemek farklı bir tat katar.

${NOT_TARIF}`,
    faq: [
      { q: "Havuçlu kek neden nemli kalır?", a: "Rendelenmiş havuç kekin içinde nem tutar. Bu sayede kek birkaç gün yumuşak kalır." },
      { q: "Havucun suyu sıkılmalı mı?", a: "Hayır. Havucun doğal suyu kekin nemli olmasına katkı sağlar." },
      { q: "Havuçlu kek nasıl saklanır?", a: "Kaplamasız kek kapalı bir kapta oda sıcaklığında, kaplamalı kek buzdolabında saklanmalıdır." },
    ],
    services: MUTFAK,
    related: ["misafir-keki-tarifi", "islak-kek-tarifi", "dugunde-kahve-ve-cay-ikrami"],
  },
  {
    slug: "elmali-kurabiye-tarifi",
    title: "Elmalı Kurabiye Tarifi: Tarçınlı Elma İçli Yumuşak Kurabiye",
    metaTitle: "Elmalı Kurabiye Tarifi: Yumuşacık Tarçınlı Kurabiye",
    description: "Elmalı kurabiye nasıl yapılır? Yumuşak kurabiye hamuru, tarçınlı ve cevizli elma içi, sarma ve şekil verme, pudra şekeriyle servis için adım adım tarif.",
    audience: "cift",
    keywords: ["elmalı kurabiye tarifi", "tarçınlı elmalı kurabiye", "yumuşak kurabiye", "çay saati kurabiyesi", "misafir kurabiyesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tarçın ve elma kokusuyla evi saran, yumuşacık elmalı kurabiye.",
    body: `Elmalı kurabiye, yumuşak hamurunun içine tarçınlı elma harcı konularak yapılan, çay saatlerinin en sevilen ikramlarından biridir. Fırından yayılan elma ve tarçın kokusu evi sıcacık bir atmosferle doldurur. Komşu ziyaretlerine ve misafir sofralarına götürmek için de güzel bir seçimdir.

## Malzemeler (yaklaşık 30 adet)

- Hamur için: 1 su bardağı oda sıcaklığında tereyağı ya da margarin, 1 yumurta, yarım su bardağı pudra şekeri, 1 paket kabartma tozu, 1 paket vanilin, aldığı kadar un
- İç için: 3 orta boy elma, 3 yemek kaşığı toz şeker, 1 tatlı kaşığı tarçın, yarım su bardağı dövülmüş ceviz
- Üzeri için pudra şekeri

## Elma içi

Elmaları soyup rendeleyin. Bir tavaya alıp şekerle birlikte, elmalar suyunu salıp çekene kadar pişirin. Ocaktan alıp tarçın ve cevizi ekleyin ve tamamen soğumaya bırakın. İç harcın soğuk olması hamurun yumuşamasını önler.

## Hamur

Tereyağı, yumurta ve pudra şekerini karıştırın. Kabartma tozu ve vanilini ekleyin. Unu azar azar ilave ederek ele yapışmayan, yumuşak bir hamur elde edin. Hamuru fazla yoğurmayın; kurabiyelerin yumuşak kalması için toparlamak yeterlidir.

## Şekil verme

1. Hamuru dört beze hâline getirin.
2. Her bezeyi yağlı kâğıt üzerinde yuvarlak bir şekilde açın.
3. Pizza dilimi gibi üçgenlere kesin.
4. Her üçgenin geniş kenarına bir tatlı kaşığı elma içi koyun ve geniş kenardan sivri uca doğru rulo yaparak sarın.
5. Uçlarını hafifçe kıvırarak hilal şekli verebilirsiniz.

## Pişirme

Kurabiyeleri yağlı kâğıt serili tepsiye aralıklı dizin. Önceden ısıtılmış fırında, altları hafifçe renk alana kadar pişirin. Üstleri çok kızarmamalı, açık renkte kalmalıdır. Fırından çıkan kurabiyeleri tepside soğumaya bırakın.

## Servis ve saklama

Soğuyan kurabiyelerin üzerine pudra şekeri serpin. Kapalı bir kutuda saklayın; birkaç gün yumuşaklığını korur.

${NOT_TARIF}`,
    faq: [
      { q: "Elmalı kurabiye neden sertleşir?", a: "Fazla un ve uzun pişirme sertliğe neden olur. Hamuru yumuşak bırakın ve kurabiyeleri açık renkteyken fırından alın." },
      { q: "Elma içi önceden hazırlanabilir mi?", a: "Evet. Pişirilmiş elma içi buzdolabında bir gün bekletilebilir." },
      { q: "Elmalı kurabiye dondurulur mu?", a: "Pişmiş kurabiyeler kapalı kapta dondurulabilir. Oda sıcaklığında çözülmeye bırakıp pudra şekeri serpebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["un-kurabiyesi-tarifi", "tuzlu-kurabiye-tarifi", "elmali-turta-tarifi"],
  },
  {
    slug: "mozaik-pasta-tarifi",
    title: "Mozaik Pasta Tarifi: Pişmeyen Bisküvili Çikolatalı Pasta",
    metaTitle: "Mozaik Pasta Tarifi: Fırın Gerektirmeyen Bisküvili Pasta",
    description: "Mozaik pasta nasıl yapılır? Bisküvi kırma, kakaolu ve tereyağlı sos, folyoyla rulo yapma, dondurucuda dinlendirme ve dilimleme için kolay tarif.",
    audience: "cift",
    keywords: ["mozaik pasta tarifi", "pişmeyen pasta", "bisküvili pasta", "kolay tatlı", "çocuk doğum günü tatlısı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Fırına gerek yok: bisküvi ve kakaoyla mozaik pasta.",
    body: `Mozaik pasta, kırılmış bisküvilerin kakaolu bir sosla birleştirilip rulo hâline getirilmesiyle yapılan, fırın gerektirmeyen pratik bir tatlıdır. Dilimlendiğinde ortaya çıkan mozaik görüntüsü adını buradan alır. Hazırlaması on beş dakika sürer; geri kalanını buzdolabı ya da dondurucu halleder. Çocukluk anılarını canlandıran, herkesin sevdiği bir tatlıdır.

## Malzemeler (2 rulo)

- 2 paket sade bisküvi
- 1 su bardağı süt
- Yarım su bardağı toz şeker
- 3 yemek kaşığı kakao
- Yarım su bardağı tereyağı
- 1 paket vanilin
- Yarım su bardağı dövülmüş fındık ya da ceviz (isteğe bağlı)

## Bisküvileri kırma

Bisküvileri elinizle irili ufaklı parçalar hâlinde kırın. Tamamen toz hâline getirmeyin; mozaik görüntüsü için parçaların belirgin kalması gerekir. Geniş bir kaba alın.

## Kakaolu sos

1. Süt, şeker ve kakaoyu tencerede çırpın.
2. Orta ateşte karıştırarak şeker eriyip karışım hafifçe kaynayana kadar ısıtın.
3. Ocaktan alıp tereyağını ve vanilini ekleyin, tereyağı eriyene kadar karıştırın.
4. Sosu birkaç dakika ılınmaya bırakın.

## Birleştirme ve rulo

1. Ilık sosu bisküvilerin üzerine dökün, fındık ya da ceviz ekleyin ve tüm parçalar sosla kaplanana kadar karıştırın.
2. Karışımı iki eşit parçaya ayırın.
3. Her parçayı alüminyum folyo ya da streç filmin üzerine alın ve sıkıca bastırarak silindir şeklinde rulo yapın.
4. Folyonun uçlarını şeker ambalajı gibi büküp kapatın.

## Dinlendirme

Ruloları dondurucuda birkaç saat ya da buzdolabında bir gece dinlendirin. Sertleşen rulo, temiz dilimler kesmeyi kolaylaştırır. Servisten kısa süre önce çıkarıp folyosunu açın ve dilimleyin.

## Varyasyonlar ve püf noktaları

- Hindistan cevizine bulayarak farklı bir görünüm elde edebilirsiniz.
- Kalıp kek kalıbına bastırarak dikdörtgen dilimler de yapabilirsiniz.
- Sosun çok sıcak olması bisküvileri hamurlaştırır; ılık kullanın.
- Sosun çok koyu olması ruloyu dağıtır; kıvamı akışkan ama sulu olmamalıdır.

${NOT_TARIF}`,
    faq: [
      { q: "Mozaik pasta neden dağılır?", a: "Yeterince dinlendirilmediğinde ya da sos az olduğunda dağılır. Ruloyu sıkı sarıp dondurucuda iyice sertleştirin." },
      { q: "Mozaik pasta kaç gün saklanır?", a: "Buzdolabında kapalı olarak birkaç gün, dondurucuda daha uzun süre saklanabilir." },
      { q: "Mozaik pastada hangi bisküvi kullanılır?", a: "Sade, yumurtalı ya da petibör tipi bisküviler en çok tercih edilenlerdir." },
    ],
    services: MUTFAK,
    related: ["brownie-tarifi", "misafir-keki-tarifi", "dugunde-cocuk-menusu"],
  },
  {
    slug: "magnolia-tarifi",
    title: "Magnolia Tarifi: Bisküvili Muzlu ve Çilekli Kupa Tatlısı",
    metaTitle: "Magnolia Tarifi: Muzlu ve Çilekli Kupa Magnolia",
    description: "Magnolia nasıl yapılır? Kremalı muhallebi tabanı, ezilmiş bisküvi, muz ya da çilek katları, kupalarda servis ve dinlendirme için kolay tarif.",
    audience: "cift",
    keywords: ["magnolia tarifi", "muzlu magnolia", "çilekli magnolia", "kupa tatlısı", "pişmeyen tatlı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kat kat bisküvi, krema ve meyveyle kupalarda magnolia.",
    body: `Magnolia, kremalı muhallebinin ezilmiş bisküvi ve taze meyveyle kat kat dizildiği, kupalarda servis edilen pratik bir tatlıdır. Pastane vitrinlerinde sıkça görülse de evde hazırlaması çok kolaydır. Hafif yapısıyla yaz aylarında ve kalabalık misafir sofralarında tercih edilir.

## Malzemeler (6 kupa)

- 3 su bardağı süt
- Yarım su bardağı toz şeker
- 2 yemek kaşığı un
- 2 yemek kaşığı nişasta
- 1 yumurta sarısı
- 1 paket vanilin
- 1 su bardağı soğuk sıvı krema
- 1 paket sade bisküvi
- 2 muz ya da 1 su bardağı doğranmış çilek

## Krema

1. Süt, şeker, un, nişasta ve yumurta sarısını tencerede ocak kapalıyken pürüzsüz olana kadar çırpın.
2. Orta ateşte sürekli karıştırarak koyulaşana kadar pişirin.
3. Ocaktan alıp vanilini ekleyin ve yüzeyine streç film kapatarak tamamen soğutun.
4. Soğuk sıvı kremayı ayrı bir kapta yumuşak tepeler oluşana kadar çırpın.
5. Soğumuş muhallebiyi mikserle birkaç saniye çırpıp pürüzsüzleştirin, ardından çırpılmış kremayı spatula ile ekleyin.

## Bisküviyi hazırlama

Bisküvileri bir poşete koyup oklava ile ezin ya da robotta çekin. Tamamen toz yerine küçük kırıntılar hâlinde olması daha güzel bir doku verir.

## Kat kat dizme

1. Kupaların tabanına bir kat bisküvi kırıntısı koyun.
2. Üzerine bir kat krema yayın.
3. Dilimlenmiş muz ya da doğranmış çilek ekleyin.
4. Bu sırayı kupa dolana kadar tekrarlayın.
5. En üste bisküvi kırıntısı serpip birkaç meyve dilimi yerleştirin.

## Dinlendirme ve servis

Kupaları buzdolabında en az bir iki saat dinlendirin. Bu sürede bisküviler kremanın nemini alır ve yumuşar. Soğuk servis edin. Muz kararabileceği için muzlu versiyonu servis gününe yakın hazırlamak iyi olur.

## Püf noktaları

- Kremanın tamamen soğuk olması, çırpılmış kremayla birleştirildiğinde sönmesini önler.
- Kupalar yerine geniş bir cam kapta da hazırlayabilirsiniz.
- Mevsime göre orman meyveleri ya da şeftali de kullanılabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Magnolia kremasında krema şart mı?", a: "Kremalı versiyon daha hafif ve kabarık olur. Krema yerine yalnızca muhallebi de kullanılabilir." },
      { q: "Magnolia neden sulanır?", a: "Krema yeterince koyu pişmediğinde ya da meyveler çok sulu olduğunda sulanabilir." },
      { q: "Magnolia kaç gün saklanır?", a: "Buzdolabında bir iki gün içinde tüketilmesi önerilir; meyveler bekledikçe yumuşar." },
    ],
    services: MUTFAK,
    related: ["muhallebi-tarifi", "tiramisu-tarifi", "yaz-dugunu-ikramlari"],
  },
  {
    slug: "islak-kek-tarifi",
    title: "Islak Kek Tarifi: Çikolata Soslu Browni Kıvamında Kek",
    metaTitle: "Islak Kek Tarifi: Kakaolu ve Bol Soslu Islak Kek",
    description: "Islak kek nasıl yapılır? Kakaolu kek hamuru, sosun bir kısmını ayırma, sıcak keke sos dökme, dinlendirme ve Hindistan cevizi ile servis.",
    audience: "cift",
    keywords: ["ıslak kek tarifi", "kakaolu ıslak kek", "soslu kek", "çikolatalı kek", "kolay kek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kakaolu sosuyla nemli ve yoğun: herkesin sevdiği ıslak kek.",
    body: `Islak kek, kakaolu kek hamurunun bir kısmının sos olarak ayrılıp pişen kekin üzerine dökülmesiyle yapılan, içi nemli ve yoğun bir kektir. Pratik olması ve az malzeme istemesi nedeniyle evlerde en sık yapılan keklerden biridir. Üzerine serpilen Hindistan ceviziyle çay saatlerinin yıldızı olur.

## Malzemeler (orta boy kare kalıp)

- 4 yumurta
- 1,5 su bardağı toz şeker
- 1 su bardağı süt
- 1 su bardağı sıvı yağ
- Yarım su bardağı kakao
- 2 su bardağı un
- 1 paket kabartma tozu
- 1 paket vanilin
- Üzeri için Hindistan cevizi ya da çikolata parçaları

## Sıvı karışım ve sos

1. Yumurta ve şekeri rengi açılana kadar çırpın.
2. Süt, sıvı yağ ve kakaoyu ekleyip pürüzsüz olana kadar karıştırın.
3. Bu karışımdan bir su bardağı kadar ayırın; bu, kekin sosu olacak.

Islak kekin sırrı bu adımdır: sos, kekle aynı karışımdan ayrıldığı için tat bütünlüğü sağlanır.

## Kek hamuru

Kalan sıvı karışıma un, kabartma tozu ve vanilini eleyerek ekleyin. Spatula ile yalnızca karışana kadar karıştırın. Hamuru yağlanmış kalıba dökün.

## Pişirme

Önceden ısıtılmış fırında, kürdan temiz çıkana kadar pişirin. Islak kekin hamuru tamamen pişmeli, ıslaklık sostan gelmelidir. İlk dakikalarda fırın kapağını açmayın.

## Sos dökme

Fırından çıkan sıcak kekin her yerini çatalla ya da kürdanla delin. Ayırdığınız sosu ılık hâle getirip kekin üzerine yavaş yavaş dökün. Sosun kekin içine işlemesi için birkaç saat dinlendirin. Üzerine Hindistan cevizi ya da çikolata parçaları serpin.

## Servis ve püf noktaları

Islak keki kare dilimler hâlinde, yanında bir fincan kahve ya da bir top dondurmayla servis edin.

- Sosu çok sıcakken dökmek keki dağıtabilir; ılık olması yeterlidir.
- Bir gece buzdolabında dinlendirilen ıslak kek daha yoğun bir kıvam kazanır.
- Sosa bir yemek kaşığı tereyağı eklemek parlaklık verir.

${NOT_TARIF}`,
    faq: [
      { q: "Islak kek neden hamur gibi olur?", a: "Kek hamuru yeterince pişmeden sos dökülürse hamur kıvamı oluşur. Keki iyice pişirip sonra sos ekleyin." },
      { q: "Islak kek ile brownie farkı nedir?", a: "Islak kek, pişmiş kekin üzerine sos dökülerek yapılır. Brownie ise hamuru yoğun ve ortası hafif nemli pişirilen bir tatlıdır." },
      { q: "Islak kek kaç gün saklanır?", a: "Kapalı bir kapta buzdolabında birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["brownie-tarifi", "misafir-keki-tarifi", "havuclu-kek-tarifi"],
  },
  {
    slug: "supangle-tarifi",
    title: "Supangle Tarifi: Kekli Tabanlı Kakaolu Puding",
    metaTitle: "Supangle Tarifi: Evde Kekli Supangle Nasıl Yapılır?",
    description: "Supangle nasıl yapılır? Kakaolu muhallebi kıvamı, tabana kek ya da bisküvi yerleştirme, kâselerde dinlendirme ve çikolata ile süsleme için tarif.",
    audience: "cift",
    keywords: ["supangle tarifi", "evde supangle", "kakaolu puding", "çikolatalı muhallebi", "sütlü tatlılar"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Tabanında kek saklı, yoğun kakaolu supangle.",
    body: `Supangle, kakaolu muhallebinin altına bir parça kek ya da bisküvi yerleştirilerek hazırlanan, çikolata sevenlerin favori sütlü tatlısıdır. Adının dondurma anlamına gelen bir kelimeden geldiği anlatılır. Pastanelerdeki klasik versiyonun tabanında kek bulunur; evde artan bir kek parçasıyla da kolayca hazırlanabilir.

## Malzemeler (6 kâse)

- 4 su bardağı süt
- 1 su bardağı toz şeker
- 3 yemek kaşığı kakao
- 3 yemek kaşığı un
- 2 yemek kaşığı nişasta
- 1 yumurta
- 1 yemek kaşığı tereyağı
- Yarım su bardağı doğranmış bitter çikolata
- 1 paket vanilin
- Taban için 6 dilim kakaolu kek ya da bisküvi
- Süslemek için rendelenmiş çikolata ya da fındık

## Muhallebi

1. Ocak kapalıyken süt, şeker, kakao, un, nişasta ve yumurtayı tencerede pürüzsüz olana kadar çırpın.
2. Orta ateşte sürekli karıştırarak pişirin.
3. Koyulaşıp kaynamaya başladıktan sonra birkaç dakika daha karıştırın.
4. Ocaktan alıp tereyağını, bitter çikolatayı ve vanilini ekleyin. Çikolata eriyip karışım parlaklaşana kadar çırpın.

Bitter çikolata, supangleye yoğun ve derin bir çikolata tadı verir.

## Taban

Kâselerin tabanına birer dilim kakaolu kek ya da birkaç bisküvi yerleştirin. Bisküvi kullanıyorsanız üzerine bir iki kaşık süt gezdirmek yumuşamasını kolaylaştırır. Ev yapımı ıslak kek ya da kakaolu kek artıkları bu iş için çok uygundur.

## Kâselere paylaştırma

Sıcak muhallebiyi kekin üzerine dökün. Muhallebi kekin içine hafifçe işler. Kâseleri oda sıcaklığına gelene kadar bekletin ve ardından buzdolabında en az birkaç saat soğutun.

## Süsleme ve servis

Servisten önce üzerine rendelenmiş çikolata, dövülmüş fındık ya da Hindistan cevizi serpin. Soğuk servis edin. Bazı pastanelerde supangle ters çevrilerek tabağa alınır ve kek üstte kalır; bunun için muhallebiyi ıslatılmış kalıplarda dondurmak gerekir.

## Püf noktaları

- Kakaoyu soğuk sütle iyice çırpmak topaklanmayı önler.
- Muhallebiyi kıvamı yeterince koyulaşana kadar pişirin; yoksa kâselerde sulu kalır.
- Yumurtasız versiyon için nişasta miktarını biraz artırabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Supangle ile puding farkı nedir?", a: "Supangle daha yoğun kakaolu bir muhallebidir ve tabanında genellikle kek bulunur." },
      { q: "Supangle kek olmadan yapılır mı?", a: "Evet. Kek kullanmadan sadece kakaolu muhallebi olarak da servis edilebilir." },
      { q: "Supangle kaç gün saklanır?", a: "Buzdolabında üzeri kapalı olarak birkaç gün içinde tüketilmelidir." },
    ],
    services: MUTFAK,
    related: ["muhallebi-tarifi", "islak-kek-tarifi", "kazandibi-tarifi"],
  },
  {
    slug: "evde-yas-pasta-tarifi",
    title: "Evde Yaş Pasta Tarifi: Doğum Günü ve Yıl Dönümü Pastası",
    metaTitle: "Evde Yaş Pasta Tarifi: Pandispanya, Krema ve Süsleme",
    description: "Evde yaş pasta nasıl yapılır? Kabarık pandispanya, ıslatma şerbeti, krema ve meyveli ara kat, pastayı kaplama, süsleme ve dinlendirme ipuçları.",
    audience: "cift",
    keywords: ["evde yaş pasta", "yaş pasta tarifi", "doğum günü pastası", "pandispanya tarifi", "yıl dönümü pastası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Eşinizin doğum günü ya da yıl dönümünüz için kendi ellerinizle yaş pasta.",
    body: `Kendi ellerinizle yaptığınız bir yaş pasta, eşinizin doğum günü, evlilik yıl dönümünüz ya da aile kutlamaları için en anlamlı hediyelerden biridir. Pastane pastası kadar kusursuz görünmesi gerekmez; içten emeği her şeyden önce gelir. Bu tarif, evde başarılı bir pandispanya, krema ve süsleme için temel adımları anlatır.

## Malzemeler (orta boy yuvarlak kalıp)

- Pandispanya için: 5 yumurta, 1 su bardağı toz şeker, 1 su bardağı un, 1 paket kabartma tozu, 1 paket vanilin
- Islatma için: 1,5 su bardağı süt, 2 yemek kaşığı toz şeker
- Krema için: 2 su bardağı soğuk sıvı krema, 3 yemek kaşığı pudra şekeri
- Ara kat için: muz, çilek ya da mevsim meyveleri
- Süsleme için: meyve, rendelenmiş çikolata ya da fındık

## Pandispanya

1. Yumurta ve şekeri mikserle rengi açılıp hacmi en az iki katına çıkana kadar uzun süre çırpın. Kabarık bir pandispanyanın sırrı bu adımdır.
2. Un, kabartma tozu ve vanilini eleyerek ekleyin ve spatula ile alttan üste doğru, köpüğü söndürmeden karıştırın.
3. Tabanına yağlı kâğıt serili kalıba dökün ve önceden ısıtılmış fırında kürdan temiz çıkana kadar pişirin.
4. Pandispanyayı tamamen soğutun. Mümkünse bir gece önceden pişirmek kesmeyi kolaylaştırır.

## Kesme ve ıslatma

Soğuyan pandispanyayı uzun ve tırtıklı bir bıçakla yatay olarak iki ya da üç kata bölün. Sütü şekerle ılıtıp ıslatma şerbeti hazırlayın. Her katı kaşıkla, fazla ıslatmadan nemlendirin; aşırı ıslatılan kek dağılır.

## Krema ve ara kat

Soğuk kremayı pudra şekeriyle sert tepeler oluşana kadar çırpın. Fazla çırpmak kremayı tereyağına dönüştürür; kıvamı takip edin. İlk katın üzerine krema yayın, meyveleri dizin ve ikinci katı yerleştirin. Aynı işlemi tekrarlayın.

## Kaplama ve süsleme

Pastanın üstünü ve yanlarını kalan kremayla düzgünce kaplayın. Bir spatula ve döner pasta tablası işinizi kolaylaştırır. Üzerini meyve, rendelenmiş çikolata ya da fındıkla süsleyin. Pastanın üzerine ne yazılacağı konusunda ilham için ayrı rehberimize bakabilirsiniz.

## Dinlendirme

Pastayı buzdolabında en az birkaç saat dinlendirin. Bu süre katların oturmasını ve tatların birleşmesini sağlar. Servisten kısa süre önce çıkarın.

${NOT_TARIF}`,
    faq: [
      { q: "Pandispanya neden kabarmaz?", a: "Yumurta ve şekerin yeterince çırpılmaması ya da unu eklerken köpüğün sönmesi kabarmayı engeller." },
      { q: "Krema neden kesilir?", a: "Fazla çırpıldığında krema yağ ve suya ayrışır. Sert tepeler oluştuğu anda çırpmayı bırakın." },
      { q: "Yaş pasta ne kadar önceden yapılır?", a: "Pandispanya bir gün önceden pişirilebilir. Pastayı servis gününde ya da bir gece önce birleştirmek idealdir." },
    ],
    services: MUTFAK,
    related: ["pasta-uzerine-ne-yazilir", "ese-dogum-gunu-mesajlari", "evlilik-yildonumu-kutlama-fikirleri"],
  },
  {
    slug: "elmali-turta-tarifi",
    title: "Elmalı Turta Tarifi: Tarçınlı Elma Dolgulu Ev Turtası",
    metaTitle: "Elmalı Turta Tarifi: Kıtır Hamurlu Tarçınlı Turta",
    description: "Elmalı turta nasıl yapılır? Kıtır tart hamuru, tarçınlı elma dolgusu, kafes ya da kapalı üst hamur, fırında pişirme ve dondurmayla servis için tarif.",
    audience: "cift",
    keywords: ["elmalı turta tarifi", "tarçınlı elmalı turta", "ev yapımı turta", "tart hamuru", "sonbahar tatlıları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sonbahar akşamlarının sıcak tatlısı: tarçınlı ev yapımı elmalı turta.",
    body: `Elmalı turta, kıtır hamuru ve tarçınlı elma dolgusuyla sonbahar ve kış akşamlarının sıcacık tatlısıdır. Fırından çıkarken evi saran koku, misafirler gelmeden önce bile sıcak bir karşılama yaratır. Ilık olarak bir top vanilyalı dondurmayla servis edildiğinde çok sevilir.

## Malzemeler (orta boy tart kalıbı)

- Hamur için: 2,5 su bardağı un, 1 su bardağı soğuk tereyağı (küp doğranmış), 1 yumurta, 3 yemek kaşığı toz şeker, bir tutam tuz, 2-3 yemek kaşığı soğuk su
- Dolgu için: 5-6 orta boy elma, yarım su bardağı toz şeker, 1 tatlı kaşığı tarçın, 1 yemek kaşığı nişasta, yarım limonun suyu
- Üzeri için 1 yumurta sarısı

## Hamur

1. Un, şeker ve tuzu bir kapta karıştırın.
2. Soğuk tereyağını ekleyip parmak uçlarınızla ya da bıçakla un ile ovuşturarak kum kıvamına getirin.
3. Yumurtayı ve soğuk suyu ekleyip hamuru hızla toparlayın. Fazla yoğurmayın; tereyağının erimesi hamurun kıtırlığını azaltır.
4. Hamuru streç filme sarıp buzdolabında en az yarım saat dinlendirin.

## Elma dolgusu

Elmaları soyup ince dilimler ya da küçük küpler hâlinde doğrayın. Kararmaması için limon suyu gezdirin. Şeker, tarçın ve nişastayı ekleyip karıştırın. Nişasta, elmaların pişerken saldığı suyu bağlayarak turtanın sulanmasını önler.

## Turtayı kurma

1. Hamurun üçte ikisini tart kalıbının taban ve kenarlarına açarak yerleştirin.
2. Tabanı çatalla birkaç yerinden delin.
3. Elma dolgusunu eşitçe yayın.
4. Kalan hamuru açıp şeritler hâlinde keserek kafes şeklinde dizin ya da tek parça olarak kapatıp üzerine birkaç buhar deliği açın.
5. Üzerine yumurta sarısı sürün.

## Pişirme

Önceden ısıtılmış fırında, hamur altın rengi alıp dolgu kabarcıklanana kadar pişirin. Kenarlar çok çabuk kızarırsa üzerini folyoyla örtebilirsiniz. Fırından çıkan turtayı kesmeden önce en az yarım saat dinlendirin; dolgu bu sürede kıvam alır.

## Servis

Elmalı turtayı ılık olarak, yanında vanilyalı dondurma ya da kaymakla servis edin. Üzerine pudra şekeri serpmek de şık bir görünüm sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Elmalı turta neden sulanır?", a: "Elmaların saldığı su bağlanmadığında sulanır. Dolguya nişasta eklemek ve turtayı dinlendirmek bunu önler." },
      { q: "Hangi elma kullanılmalı?", a: "Pişince dağılmayan, hafif ekşi elmalar turtada daha iyi sonuç verir." },
      { q: "Elmalı turta önceden yapılabilir mi?", a: "Bir gün önceden pişirilip servis öncesi fırında kısa süre ılıtılabilir." },
    ],
    services: MUTFAK,
    related: ["elmali-kurabiye-tarifi", "havuclu-kek-tarifi", "misafir-keki-tarifi"],
  },
];
