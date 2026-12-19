import type { Guide } from "./types";

/** 82. dalga (misafir kıyafetleri): tesettür misafir, çocuk kıyafeti, kış, yaz ve kır düğününe ne giyilir, nikâha ne giyilir. */
const D = "2026-12-18";

const SERVICES = [
  { label: "Abiye", href: "/kategori/abiye" },
  { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
];

export const EK_SEKSENIKI: Guide[] = [
  {
    slug: "tesettur-dugun-misafiri-kiyafeti",
    title: "Tesettürlü Misafir Düğüne Ne Giyer? Abiye ve Şal Önerileri",
    metaTitle: "Tesettürlü Misafir Düğüne Ne Giyer? Kombin Önerileri",
    description: "Tesettürlü misafirler düğüne ne giymeli? Abiye, tunik ve takım seçenekleri, renk seçimi, şal ve bone uyumu, gündüz ve akşam düğünleri için kombin önerileri bu rehberde.",
    audience: "cift",
    keywords: ["tesettür düğün kıyafeti", "tesettürlü düğüne ne giyilir", "tesettür abiye", "düğün için tesettür kombin", "tesettür misafir kıyafeti"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Tesettürlü misafirler için düğün kıyafeti ve şal uyumu önerileri.",
    body: `Tesettürlü misafirler için düğün kıyafeti seçerken şıklık ile rahatlığı dengelemek önemlidir. Düğünün saati, mekânı ve davetiyedeki kıyafet notu seçimi yönlendirir. Genel öneriler için [Düğüne ne giyilir?](/rehber/dugune-ne-giyilir).

## Kıyafet seçenekleri

- **Tesettür abiye:** Uzun kollu, uzun etekli; akşam ve salon düğünleri için en klasik seçim
- **Tunik ve etek ya da pantolon:** Gündüz düğünleri ve nikâhlar için şık ve rahat
- **Takım (ceket ve etek ya da pantolon):** Resmî ama sade bir görünüm
- **Kaftan tarzı elbise:** Akışkan ve rahat; yaz düğünleri için uygun

## Renk seçimi

Beyaz, kırık beyaz ve krem tonlar gelin için bırakılmalıdır. Bunun dışında pastel tonlar gündüz, koyu ve canlı tonlar akşam düğünlerinde sık tercih edilir. Kaçınılması gereken renkler için: [Düğüne hangi renk giyilmez?](/rehber/dugune-hangi-renk-giyilmez)

## Şal ve bone uyumu

- Desenli ya da işlemeli bir kıyafetle düz bir şal
- Sade bir kıyafetle taşlı, dantel kenarlı ya da desenli bir şal
- Şalın kumaşı kıyafetle uyumlu olmalı; saten kıyafete şifon şal, krep kıyafete pamuklu ya da krep şal iyi durur
- Bone, şalın gün boyu yerinde kalmasını sağlar

## Gündüz ve akşam farkı

- **Gündüz ve açık hava:** Açık renkler, hafif kumaşlar, sade aksesuarlar
- **Akşam ve salon:** Koyu renkler, parlak kumaşlar, işlemeli detaylar

## Aksesuar ve ayakkabı

Şal iğnesi, broş, bileklik ve küçük bir çanta kombinasyonu tamamlar. Düğünde uzun süre ayakta kalınacağı ve halaya katılınacağı düşünülürse rahat bir topuk yüksekliği tercih edilmelidir.

## Mevsime göre

Kışın kalın kumaşlar ve uzun bir kaban ya da pelerin, yazın ise nefes alan kumaşlar tercih edilebilir: [Kış düğününe ne giyilir?](/rehber/kis-dugunune-ne-giyilir) ve [Yaz düğününe ne giyilir?](/rehber/yaz-dugunune-ne-giyilir)

## Gelinin yakınıysanız

Gelin ya da damadın annesi, kız kardeşi veya nedimesiyseniz kıyafetinizin düğünün renk paletiyle uyumlu olması istenebilir. Önceden gelinle konuşmak iyi olur. Anneler için: [Gelin annesi kıyafeti](/rehber/gelin-annesi-kiyafeti) ve [Damat annesi kıyafeti](/rehber/damat-annesi-kiyafeti)

## Kısa kontrol listesi

- Renk gelinin tonlarından ayrışıyor mu?
- Şal ve kıyafet kumaşı uyumlu mu?
- Ayakkabı gün boyu rahat mı?`,
    faq: [
      { q: "Tesettürlü misafir düğünde beyaz giyebilir mi?", a: "Beyaz, kırık beyaz ve krem tonlar genellikle geline bırakılır. Bu renklerden kaçınmak görgü kuralı olarak önerilir." },
      { q: "Düğün için tesettür abiye mi, tunik mi?", a: "Akşam ve salon düğünlerinde abiye, gündüz düğünleri ve nikâhlarda şık bir tunik kombini sık tercih edilir." },
    ],
    services: SERVICES,
    related: ["dugune-ne-giyilir", "dugune-hangi-renk-giyilmez", "dugun-kiyafet-kodu", "gelin-annesi-kiyafeti"],
  },
  {
    slug: "dugun-icin-cocuk-kiyafeti",
    title: "Düğün İçin Çocuk Kıyafeti: Kız ve Erkek Çocuklar İçin Öneriler",
    metaTitle: "Düğün İçin Çocuk Kıyafeti: Rahat ve Şık Öneriler",
    description: "Düğüne giden çocuklar için kıyafet nasıl seçilir? Kız ve erkek çocuklar için şık ama rahat seçenekler, mevsime göre kumaş, ayakkabı ve yedek kıyafet önerileri bu rehberde.",
    audience: "cift",
    keywords: ["düğün için çocuk kıyafeti", "düğüne çocuk ne giyer", "kız çocuk düğün elbisesi", "erkek çocuk düğün kıyafeti", "çocuk abiye"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğüne giden kız ve erkek çocuklar için kıyafet önerileri.",
    body: `Düğüne giden çocuklar için kıyafet seçerken en önemli ölçüt rahatlıktır. Saatlerce sürecek bir gecede oturup kalkacak, koşup oynayacak ve belki uyuyakalacaklar. Düğünde çocuklarla ilgili genel öneriler için: [Düğünde çocuklar](/rehber/dugunde-cocuklar).

## Kız çocuklar için

- Tül ya da pamuklu astarlı, kaşındırmayan elbiseler
- Diz altı ya da bilek boyu etekler; çok uzun etekler düşmeye yol açabilir
- Kışın elbisenin üzerine hırka, bolero ya da ince bir ceket
- Saç için tacı ya da tokayı rahatsız etmeyecek şekilde seçin

## Erkek çocuklar için

- Gömlek ve kumaş pantolon; üzerine yelek ya da ceket
- Papyon ya da çocuklara özel lastikli kravat
- Kışın ince bir kazak ya da ceket, yazın kısa kollu gömlek alternatif olabilir

## Kumaş seçimi

Pamuklu ve nefes alan kumaşlar terlemeyi ve kaşınmayı azaltır. Simli, pullu ve sert dantelli kumaşlarda iç astarın yumuşak olduğundan emin olun.

## Renk seçimi

Beyaz ve kırık beyaz genellikle geline bırakılır; ancak çiçek çocukları için gelinin isteğiyle beyaz giyilebilir. Çiçek çocuğu görevi hakkında: [Çiçek çocuğu](/rehber/cicek-cocugu)

## Ayakkabı

- Kaymayan tabanlı, ayağı sıkmayan ayakkabılar
- Yeni ayakkabıları düğünden önce evde birkaç kez giydirmek vurmayı önler
- Gece için yanınızda rahat bir yedek ayakkabı taşıyabilirsiniz

## Yedek kıyafet

Yemek, içecek ve oyun sırasında kıyafet kirlenebilir. Yanınızda bir yedek üst, ıslak mendil ve küçük bir leke çıkarıcı bulundurun. Gece uzarsa uyku için rahat bir kıyafet de işe yarayabilir.

## Mevsime göre

- **Yaz:** İnce kumaşlar, şapka (açık hava düğünlerinde), güneş kremi
- **Kış:** Kat kat giydirme; salon içinde sıcak olabileceği için çıkarılabilir katlar

## Davetli misiniz?

Davetiyede çocukların davetli olup olmadığına dikkat edin: [Davetiyeye eş ve çocuk dahil mi?](/rehber/davetiyeye-es-ve-cocuk-dahil-mi)

## Kısa kontrol listesi

- Kıyafet rahat ve kaşındırmıyor mu?
- Ayakkabı önceden denendi mi?
- Yedek kıyafet ve ıslak mendil hazır mı?`,
    faq: [
      { q: "Kız çocuğu düğüne beyaz elbise giyebilir mi?", a: "Genellikle beyaz geline bırakılır; ancak çiçek çocukları gelinin isteğiyle beyaz giyebilir. Emin değilseniz başka bir renk tercih edin." },
      { q: "Erkek çocuk düğüne ne giyer?", a: "Gömlek, kumaş pantolon ve üzerine yelek ya da ceket yaygın bir seçimdir; lastikli papyon ya da kravat ile tamamlanabilir." },
    ],
    services: SERVICES,
    related: ["dugunde-cocuklar", "cicek-cocugu", "dugune-ne-giyilir", "davetiyeye-es-ve-cocuk-dahil-mi"],
  },
  {
    slug: "kis-dugunune-ne-giyilir",
    title: "Kış Düğününe Ne Giyilir? Misafirler İçin Sıcak ve Şık Öneriler",
    metaTitle: "Kış Düğününe Ne Giyilir? Kadın ve Erkek Misafirler",
    description: "Kış düğününe misafir olarak ne giyilir? Kadife ve kalın kumaşlar, uzun kollu abiyeler, kaban ve şal seçimi, ayakkabı ve erkek misafirler için kış düğünü kıyafet önerileri.",
    audience: "cift",
    keywords: ["kış düğününe ne giyilir", "kış düğünü kıyafet", "kışın düğüne ne giyilir", "kış düğünü abiye", "kış düğünü erkek kıyafeti"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kış düğünlerinde misafirler için sıcak ve şık kıyafet önerileri.",
    body: `Kış düğünlerinde kıyafet seçimi iki ortamı birden düşünmeyi gerektirir: dışarıdaki soğuk ve içerideki sıcak salon. Kat kat ve çıkarılabilir parçalar, iki ortamda da rahat etmenizi sağlar. Kış düğünü planlaması için: [Kış düğünü rehberi](/rehber/kis-dugunu-rehberi).

## Kadın misafirler için

- **Kadife abiye:** Kışın en şık ve sıcak seçeneklerinden biri
- **Uzun kollu elbiseler:** Krep, saten ya da dantel kollu modeller
- **Takım (ceket ve pantolon):** Şık ve sıcak bir alternatif
- **Kalın çorap:** Elbise altında ince ama sıcak tutan çoraplar

## Renkler

Kış düğünlerinde bordo, zümrüt yeşili, lacivert, mürdüm ve koyu tonlar sık tercih edilir. Metalik ve kadife dokular bu renkleri zenginleştirir. Beyaz tonları geline bırakın: [Düğüne hangi renk giyilmez?](/rehber/dugune-hangi-renk-giyilmez)

## Dış giyim

- Şık bir kaban, palto ya da pelerin
- Kalın bir şal ya da etol; salonda da omuzlara alınabilir
- Gardırop hizmeti olup olmadığını önceden öğrenin

## Erkek misafirler için

- Yün ya da yün karışımı takım elbise
- Koyu renkli gömlek ya da ince bir balıkçı yaka ile takım (daha rahat düğünlerde)
- Klasik bir palto ve atkı

Genel öneriler için: [Düğüne ne giyilir?](/rehber/dugune-ne-giyilir)

## Ayakkabı

Kar, yağmur ya da ıslak zemin düşünülerek kaymayan tabanlı ayakkabılar tercih edin. Kadınlar için yolda bot giyip salonda ayakkabı değiştirmek pratik bir çözümdür.

## Saç ve makyaj

Rüzgâr ve nem saçı dağıtabilir; şapka ya da başlık kullanıyorsanız saç modelini buna göre seçin. Kuru kış havası için nemlendirici makyaj ürünleri tercih edilebilir.

## Tesettürlü misafirler

Kış düğünleri, tesettürlü misafirler için kalın kumaşlı abiye ve uyumlu şal kombinleri için uygun bir mevsimdir: [Tesettürlü misafir düğüne ne giyer?](/rehber/tesettur-dugun-misafiri-kiyafeti)

## Kısa kontrol listesi

- Kıyafet içeride rahat, dışarıda sıcak tutacak şekilde katmanlı mı?
- Ayakkabı ıslak zemine uygun mu?
- Dış giyim ve şal hazır mı?`,
    faq: [
      { q: "Kış düğününe hangi renk giyilir?", a: "Bordo, zümrüt yeşili, lacivert ve mürdüm gibi koyu tonlar kış düğünlerinde sık tercih edilir." },
      { q: "Kış düğününde kadife giyilir mi?", a: "Evet, kadife kış düğünleri için hem şık hem de sıcak tutan bir kumaştır." },
    ],
    services: SERVICES,
    related: ["dugune-ne-giyilir", "kis-dugunu-rehberi", "dugune-hangi-renk-giyilmez", "dugun-kiyafet-kodu"],
  },
  {
    slug: "yaz-dugunune-ne-giyilir",
    title: "Yaz Düğününe Ne Giyilir? Sıcakta Şık Kalmak İçin Öneriler",
    metaTitle: "Yaz Düğününe Ne Giyilir? Kadın ve Erkek Misafirler",
    description: "Yaz düğününe misafir olarak ne giyilir? Nefes alan kumaşlar, açık renkler, gündüz ve akşam farkı, ayakkabı seçimi ve erkek misafirler için yaz düğünü kıyafet önerileri bu rehberde.",
    audience: "cift",
    keywords: ["yaz düğününe ne giyilir", "yaz düğünü kıyafet", "yazın düğüne ne giyilir", "yaz düğünü abiye", "yaz düğünü erkek kıyafeti"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Yaz düğünlerinde misafirler için serin ve şık kıyafet önerileri.",
    body: `Yaz düğünleri; uzun akşamlar, açık hava mekânları ve canlı renklerle doludur. Ama sıcak, misafirlerin kıyafet seçimini doğrudan etkiler. Hafif kumaşlar ve doğru renklerle hem şık hem rahat olmak mümkündür. Yaz düğünü planlaması için: [Yaz düğünü rehberi](/rehber/yaz-dugunu-rehberi).

## Kumaş seçimi

- **Şifon ve krep:** Hafif, akışkan, nefes alan
- **Keten ve keten karışımı:** Gündüz düğünlerinde ferah bir görünüm
- **Pamuklu ve ipek karışımları:** Teni rahatlatan dokular
- Kalın saten ve kadifeden yaz aylarında kaçınmak rahatlığı artırır

## Renkler

Pastel tonlar, mercan, açık mavi, lila, mint ve çiçek desenleri yaz düğünlerinde sık tercih edilir. Akşam düğünlerinde daha canlı tonlar da uygundur. Beyaz tonları geline bırakın: [Düğüne hangi renk giyilmez?](/rehber/dugune-hangi-renk-giyilmez)

## Gündüz ve akşam

- **Gündüz ve açık hava:** Midi boy elbiseler, desenli kumaşlar, hasır çanta
- **Akşam ve salon:** Uzun elbiseler, daha parlak kumaşlar

## Erkek misafirler için

- Keten ya da ince yün karışımı açık renkli takım elbise
- Kısa kollu gömlek yerine uzun kollu ince bir gömlek (kollar katlanabilir)
- Kravatsız şık kombinler, davetiye izin veriyorsa: [Düğün kıyafet kodu](/rehber/dugun-kiyafet-kodu)

## Ayakkabı

Bahçe ve çim üzerindeki düğünlerde ince topuklar toprağa batabilir; dolgu topuk ya da düz şık ayakkabılar daha pratiktir: [Kır düğününe ne giyilir?](/rehber/kir-dugunune-ne-giyilir)

## Güneş ve sıcaktan korunma

- Gündüz açık hava törenlerinde şapka ya da şemsiye
- Güneş kremi ve yanınızda su
- Akşam serinliği için ince bir şal

## Makyaj ve saç

Sıcakta akmayan hafif bir makyaj ve toplu saç modelleri daha rahat eder. Uzun saçlar için yarım toplu ya da topuz tercih edilebilir.

## Sahil düğünleri

Sahil düğünlerinde kumda yürümek için düz sandaletler ve rüzgârda uçuşmayan kumaşlar daha uygundur: [Sahil düğünü rehberi](/rehber/sahil-dugunu-rehberi)

## Kısa kontrol listesi

- Kumaş nefes alıyor mu?
- Ayakkabı zemine uygun mu?
- Akşam serinliği için şal ya da ceket var mı?`,
    faq: [
      { q: "Yaz düğününe hangi kumaş giyilir?", a: "Şifon, krep, keten ve pamuklu karışımlar gibi nefes alan hafif kumaşlar yaz düğünlerinde daha rahat eder." },
      { q: "Yaz düğününde erkekler ceket giymeli mi?", a: "Davetiyedeki kıyafet notuna bağlıdır. Hafif kumaşlı açık renk bir takım genellikle uygundur; daha rahat düğünlerde kravatsız kombinler de tercih edilebilir." },
    ],
    services: SERVICES,
    related: ["dugune-ne-giyilir", "yaz-dugunu-rehberi", "dugune-hangi-renk-giyilmez", "kir-dugunune-ne-giyilir"],
  },
  {
    slug: "kir-dugunune-ne-giyilir",
    title: "Kır Düğününe Ne Giyilir? Bahçe ve Açık Hava İçin Kıyafetler",
    metaTitle: "Kır Düğününe Ne Giyilir? Misafir Kıyafet Önerileri",
    description: "Kır ve bahçe düğününe misafir olarak ne giyilir? Çime uygun ayakkabılar, hafif kumaşlar, çiçekli desenler, erkekler için rahat şık kombinler ve hava değişimine karşı öneriler.",
    audience: "cift",
    keywords: ["kır düğününe ne giyilir", "bahçe düğününe ne giyilir", "açık hava düğünü kıyafet", "kır düğünü kombin", "kır düğünü ayakkabı"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kır ve bahçe düğünlerinde misafirler için kıyafet ve ayakkabı önerileri.",
    body: `Kır ve bahçe düğünleri, salon düğünlerine göre daha rahat bir havaya sahiptir. Ama açık hava; çim, toprak, güneş ve akşam serinliği gibi kendine özgü koşullar getirir. Kır düğünü hakkında: [Kır düğünü rehberi](/rehber/kir-dugunu-rehberi).

## Kadın misafirler için

- Midi ya da uzun, akışkan elbiseler
- Çiçekli ve doğal desenler
- Şifon, keten ve pamuk gibi hafif kumaşlar
- Akşam serinliği için hırka, şal ya da ince bir ceket

## Erkek misafirler için

- Açık renkli keten ya da pamuklu takım
- Ceketsiz, gömlek ve kumaş pantolon kombini (davetiye izin veriyorsa)
- Süet ya da deri loafer gibi rahat şık ayakkabılar

Genel öneriler için: [Düğüne ne giyilir?](/rehber/dugune-ne-giyilir)

## Ayakkabı: en önemli karar

Çim ve toprak üzerinde ince topuklar batar ve yürümeyi zorlaştırır.

- Dolgu topuk ya da kalın topuk
- Şık sandaletler ve babetler
- Topuk koruyucu aparatlar (ince topuk giyecekseniz)

## Renkler

Doğayla uyumlu pastel ve toprak tonları, çiçek desenleri ve canlı yaz renkleri kır düğünlerinde güzel durur. Beyaz tonları geline bırakın: [Düğüne hangi renk giyilmez?](/rehber/dugune-hangi-renk-giyilmez)

## Hava durumuna hazırlık

- Gündüz için güneş gözlüğü, şapka ve güneş kremi
- Akşam için ince bir şal ya da ceket
- Hafif yağmur ihtimaline karşı küçük bir şemsiye

## Böceklere karşı

Açık havada, özellikle akşamları sinek ve böcekler olabilir. Yanınızda küçük bir kovucu bulundurmak işe yarar.

## Saç ve aksesuar

Rüzgârda dağılmayan toplu ya da yarım toplu saç modelleri ve çiçekli tokalar kır düğünlerinin havasına uyar. İri ve ağır takılar yerine doğal ve hafif aksesuarlar daha uyumludur.

## Mevsime göre

Kır düğünleri çoğunlukla ilkbahar, yaz ve sonbahar aylarında yapılır. Mevsime göre öneriler için: [Yaz düğününe ne giyilir?](/rehber/yaz-dugunune-ne-giyilir) ve [İlkbahar ve sonbahar düğünü](/rehber/ilkbahar-ve-sonbahar-dugunu)

## Kısa kontrol listesi

- Ayakkabı çim ve toprağa uygun mu?
- Akşam serinliği için katman var mı?
- Güneş ve böceklere karşı önlem alındı mı?`,
    faq: [
      { q: "Kır düğününe topuklu giyilir mi?", a: "İnce topuklar çime batabilir; dolgu ya da kalın topuk, sandalet veya babet daha rahat bir seçimdir." },
      { q: "Kır düğününde erkekler takım giymeli mi?", a: "Davetiyedeki kıyafet notuna bağlıdır. Açık renkli keten bir takım ya da şık bir gömlek ve kumaş pantolon kombini çoğu kır düğününe uygundur." },
    ],
    services: SERVICES,
    related: ["dugune-ne-giyilir", "kir-dugunu-rehberi", "yaz-dugunune-ne-giyilir", "dugune-hangi-renk-giyilmez"],
  },
  {
    slug: "nikaha-ne-giyilir",
    title: "Nikâha Ne Giyilir? Misafirler İçin Nikâh Kıyafeti Önerileri",
    metaTitle: "Nikâha Ne Giyilir? Misafir Kıyafet Rehberi",
    description: "Nikâh törenine misafir olarak ne giyilir? Belediye nikâhı, bahçe nikâhı ve nikâh yemeği için kadın ve erkek misafirlere kıyafet önerileri, renk ve aksesuar ipuçları.",
    audience: "cift",
    keywords: ["nikaha ne giyilir", "nikah misafir kıyafeti", "nikaha giderken ne giyilir", "nikah için kombin", "nikaha erkek ne giyer"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh törenine katılan misafirler için kıyafet önerileri.",
    body: `Nikâh törenleri, düğünlere göre genellikle daha kısa ve daha sade törenlerdir. Bu nedenle misafir kıyafetleri de bir düğüne göre biraz daha sade olabilir; ancak nikâhın ardından bir yemek ya da kutlama varsa buna göre plan yapmak gerekir. Tören hakkında: [Nikâh töreni nasıl olur?](/rehber/nikah-toreni-nasil-olur).

## Belediye nikâh salonu

- **Kadınlar:** Şık bir elbise, etek ve bluz ya da takım; midi boy elbiseler sık tercih edilir
- **Erkekler:** Takım elbise ya da ceket ve kumaş pantolon; kravat isteğe bağlı

Tören kısa sürse de fotoğraflarda yer alacağınızı unutmayın.

## Bahçe ve açık hava nikâhı

Açık havada yapılan nikâhlarda hafif kumaşlar ve zemine uygun ayakkabılar önemlidir: [Kır düğününe ne giyilir?](/rehber/kir-dugunune-ne-giyilir). Mekân seçenekleri için: [Salon dışında nikâh](/rehber/salon-disinda-nikah)

## Nikâh ve ardından yemek

Nikâhın ardından akşam yemeği ya da küçük bir kutlama varsa, kıyafetinizi buna göre biraz daha şık seçebilirsiniz. Gündüz nikâhından akşam yemeğine geçişte bir ceket ya da takı değişikliği görünümü akşama uyarlar: [Küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi)

## Nikâh ve düğün aynı gün

Nikâh, düğünle aynı gün ve aynı mekânda yapılıyorsa düğün kıyafetinizle katılırsınız: [Düğüne ne giyilir?](/rehber/dugune-ne-giyilir)

## Renkler

Beyaz, kırık beyaz ve krem tonları geline bırakmak nikâhta da geçerli bir görgü kuralıdır: [Düğüne hangi renk giyilmez?](/rehber/dugune-hangi-renk-giyilmez). Gündüz nikâhlarında açık ve pastel tonlar, akşam nikâhlarında daha koyu tonlar tercih edilebilir.

## Nikâh şahidi iseniz

Şahitler çiftin yanında oturur ve fotoğraflarda belirgin yer alır. Bu nedenle biraz daha özenli bir kıyafet tercih edilebilir; gelinle ya da damatla renk uyumu konuşulabilir: [Nikâh şahidi](/rehber/nikah-sahidi)

## Tesettürlü misafirler

Uzun kollu bir elbise ya da tunik kombini ile uyumlu bir şal, nikâh için şık bir seçimdir: [Tesettürlü misafir düğüne ne giyer?](/rehber/tesettur-dugun-misafiri-kiyafeti)

## Hediye ve zarf

Nikâha davetli olan misafirler küçük bir hediye ya da zarfla katılabilir: [Düğün hediyesi fikirleri](/rehber/dugun-hediyesi-fikirleri)

## Kısa kontrol listesi

- Nikâhın ardından yemek ya da kutlama var mı?
- Renk geline bırakılan tonlardan ayrışıyor mu?
- Açık hava ise ayakkabı zemine uygun mu?`,
    faq: [
      { q: "Nikâha giderken ne giyilir?", a: "Kadınlar için şık bir elbise ya da takım, erkekler için takım elbise ya da ceket ve kumaş pantolon yaygın seçimlerdir." },
      { q: "Nikâh şahidi ne giymeli?", a: "Şahitler fotoğraflarda belirgin yer aldığı için biraz daha özenli bir kıyafet tercih edebilir ve gelin ya da damatla renk uyumunu konuşabilir." },
    ],
    services: SERVICES,
    related: ["dugune-ne-giyilir", "nikah-toreni-nasil-olur", "nikah-sahidi", "dugune-hangi-renk-giyilmez"],
  },
];
