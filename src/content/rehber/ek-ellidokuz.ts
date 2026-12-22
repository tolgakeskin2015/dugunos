import type { Guide } from "./types";

/** 59. dalga: fırın ve ocak, su arıtma, davlumbaz, anı defteri, özel beslenme ihtiyacı olan misafirler, gelin saçında kaynak ve postiş. */
const D = "2026-12-17";

export const EK_ELLIDOKUZ: Guide[] = [
  {
    slug: "firin-ve-ocak-secimi",
    title: "Fırın ve Ocak Seçimi: Yeni Ev İçin Doğru Pişirme Cihazları",
    metaTitle: "Fırın ve Ocak Seçimi: Yeni Ev İçin Pişirme Cihazları Rehberi",
    description: "Yeni eve fırın ve ocak alırken nelere dikkat edilmeli? Gazlı, elektrikli ve indüksiyon ocak farkları, fırın hacmi, pişirme fonksiyonları, temizlik ve montaj kontrolleri.",
    audience: "cift",
    keywords: ["fırın seçimi", "ocak seçimi", "indüksiyon ocak", "gazlı ocak mı elektrikli mi", "ankastre fırın"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ocak türleri, fırın hacmi ve fonksiyonları, temizlik ve montaj kontrolleri.",
    body: `Mutfağın kalbi olan fırın ve ocak, yeni evde en çok kullanılacak cihazlardandır. Doğru seçim, hem yemek yapmayı keyifli hale getirir hem de uzun yıllar sorun yaşamamanızı sağlar. Önce ankastre mi solo mu karar vermek için [Ankastre mi solo mu](/rehber/ankastre-mi-solo-mu).

## Ocak türleri

| Tür | Öne çıkan özellik | Dikkat edilecek nokta |
|---|---|---|
| Gazlı | Alevi görerek pişirme, hızlı tepki | Doğalgaz ya da tüp bağlantısı gerekir |
| Elektrikli (seramik cam) | Düz yüzey, kolay silinir | Isınma ve soğuma daha yavaş olabilir |
| İndüksiyon | Hızlı ısınır, yüzey daha az ısınır | Uygun (manyetik tabanlı) tencere gerekir |

İndüksiyon ocak düşünüyorsanız, tencerelerinizin uyumlu olup olmadığını kontrol edin: [Tencere seti seçimi](/rehber/tencere-seti-secimi).

## Fırın seçerken

- **Hacim:** Kalabalık sofralar kuracaksanız büyük hacimli fırın, iki kişilik günlük kullanım için orta hacim yeterli olabilir.
- **Fonksiyonlar:** Alt-üst ısıtma, fanlı pişirme ve ızgara temel fonksiyonlardır. Fazladan fonksiyonları gerçekten kullanıp kullanmayacağınızı düşünün.
- **Raf ve tepsi:** Teleskopik raylar, tepsileri çekmeyi kolaylaştırır.
- **Kapı camı:** Çok katmanlı camlar dış yüzeyin daha az ısınmasına yardımcı olur; evde çocuk olacaksa önemlidir.

## Temizlik özellikleri

Fırın temizliği en çok şikâyet edilen konulardandır. Kendi kendini temizleme ya da buharlı temizleme gibi özellikler işi kolaylaştırabilir. Hangi yöntemin nasıl çalıştığını ve ne kadar enerji harcadığını satıcıya sorun.

## Mağazada sorulacak sorular

- Garanti süresi ve garantinin neleri kapsadığı
- Kurulumun ücretsiz olup olmadığı ve kimin yaptığı
- Yedek parça ve servis ağının bölgenizde bulunup bulunmadığı
- Teslimatta eski cihazın alınıp alınmadığı

Cihazı teslim aldığınızda kutuyu açıp hasar olup olmadığını kontrol etmeden tutanak imzalamayın.

## Enerji ve güvenlik

- Fırının enerji etiketini karşılaştırın
- Çocuk kilidi ve ocakta artık ısı göstergesi gibi güvenlik özelliklerine bakın
- Gazlı ocakta alev sönme emniyeti olup olmadığını sorun

## Montaj kontrolleri

1. Ankastre cihazlarda dolap ölçüsünü cihazı almadan önce kesinleştirin.
2. Elektrikli ve indüksiyon ocaklar için elektrik tesisatının uygun olup olmadığını kontrol ettirin.
3. Gaz bağlantısını yalnızca yetkili kişilere yaptırın.
4. Ocak üstü için davlumbaz planını aynı anda yapın: [Davlumbaz ve aspiratör seçimi](/rehber/davlumbaz-ve-aspirator-secimi).

Diğer mutfak cihazları için [Mikrodalga fırın seçimi](/rehber/mikrodalga-firin-secimi) ve [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi).`,
    faq: [
      { q: "Gazlı ocak mı indüksiyon mu?", a: "Gazlı ocak alevi görerek pişirmeyi sevenlere, indüksiyon hız ve kolay temizlik isteyenlere uygundur. İndüksiyon için uyumlu tencere ve uygun elektrik tesisatı gerekir." },
      { q: "İki kişi için fırın hacmi ne olmalı?", a: "Günlük kullanım için orta hacim genellikle yeterlidir. Sık misafir ağırlayacak ya da büyük tepsilerle pişirecekseniz daha büyük hacmi düşünün." },
      { q: "Ankastre fırın almadan önce ne ölçülmeli?", a: "Dolaptaki boşluğun genişlik, yükseklik ve derinliğini ölçün; cihazın montaj ölçülerini kataloğundan kontrol edin." },
    ],
    services: [
      { label: "Beyaz eşya firmaları", href: "/kategori/beyaz-esya" },
    ],
    related: ["ankastre-mi-solo-mu", "davlumbaz-ve-aspirator-secimi", "mikrodalga-firin-secimi", "mutfak-ceyiz-listesi"],
  },
  {
    slug: "su-aritma-cihazi-secimi",
    title: "Su Arıtma Cihazı Seçimi: Yeni Eve Gerekli mi, Nasıl Seçilir?",
    metaTitle: "Su Arıtma Cihazı Seçimi: Yeni Eve Gerekli mi?",
    description: "Yeni eve su arıtma cihazı almalı mı? Su analizinin önemi, arıtma türleri, filtre değişimi ve bakım, montaj yeri ve satın almadan önce sorulacak sorularla tarafsız seçim rehberi.",
    audience: "cift",
    keywords: ["su arıtma cihazı", "su arıtma seçimi", "su arıtma gerekli mi", "su arıtma filtre değişimi", "yeni eve su arıtma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Su arıtmanın gerekip gerekmediği, türleri, bakım ve satın almadan önce sorulacaklar.",
    body: `Yeni eve taşınan çiftlerin aklına gelen sorulardan biri de su arıtma cihazının gerekli olup olmadığıdır. Bu sorunun cevabı evden eve değişir; önce suyunuzu tanımak, sonra karar vermek en doğrusudur. Taşınma listesi için [Yeni eve taşınma](/rehber/yeni-eve-tasinma).

## Önce suyu tanıyın

Şebeke suyunun kalitesi bölgeye, binanın tesisatına ve su deposunun bakımına göre farklılık gösterebilir. Karar vermeden önce:

- Belediyenizin ya da su idaresinin yayımladığı su kalitesi bilgilerine bakın
- Binanın su deposunun düzenli temizlenip temizlenmediğini yönetimden öğrenin
- Gerekirse akredite bir laboratuvarda su analizi yaptırın

> **Önemli:** Satış sırasında yapılan basit ölçümler, suyun içilebilirliği hakkında tek başına kesin bilgi vermez. Sağlıkla ilgili kararlar için resmî analiz sonuçlarına ve yetkili kurumların açıklamalarına güvenin.

## Arıtma türleri

- **Sürahi ve musluk filtreleri:** Basit, taşınabilir çözümler; tat ve koku için kullanılır.
- **Tezgâh altı filtre sistemleri:** Birkaç aşamalı filtrelerle çalışır.
- **Ters ozmoz sistemleri:** Suyu ince bir zardan geçirir; tank ve atık su hattı gerektirir.

Hangi türün size uygun olduğu, suyunuzda neyi değiştirmek istediğinize bağlıdır. Tat ve koku için basit filtreler yeterli olabilirken, daha kapsamlı ihtiyaçlar farklı sistemler gerektirebilir.

## Bakım ve filtre değişimi

Arıtma cihazının asıl maliyeti çoğu zaman bakımdadır. Filtreler zamanında değiştirilmezse cihaz faydadan çok sorun yaratabilir. Satın almadan önce:

- Filtrelerin ne sıklıkla değişmesi gerektiğini
- Yedek filtrelerin kolay bulunup bulunmadığını
- Servis hizmetinin bölgenizde olup olmadığını öğrenin.

## Montaj

Tezgâh altı sistemler için evye altında yer gerekir. Kiralık evdeyseniz montaj için ev sahibinden izin alın: [Kiralık ev tutarken dikkat](/rehber/kiralik-ev-tutarken-dikkat).

## Arıtma dışında basit önlemler

Cihaz almadan önce de suyun tadını ve kalitesini etkileyen basit adımlar vardır:

- Uzun süre kullanılmamış musluklarda suyu bir süre akıtmak
- Musluk uçlarındaki süzgeçleri düzenli temizlemek
- Su ısıtıcısında biriken kireci düzenli gidermek
- Pet şişe kullanıyorsanız şişeleri güneş görmeyen serin bir yerde saklamak

## Satın almadan önce sorulacaklar

1. Hangi filtreler var ve her biri ne işe yarıyor?
2. Belgeleri ve garanti şartları neler?
3. Atık su oluşuyor mu?
4. Bakım sözleşmesi zorunlu mu?

Kapıdan satış ya da ısrarcı tekliflerde acele karar vermeyin; ürünü ve şartları karşılaştırarak seçin.`,
    faq: [
      { q: "Her eve su arıtma gerekir mi?", a: "Hayır. Gereklilik suyun kalitesine ve beklentinize bağlıdır. Önce su idaresinin bilgilerine ve gerekirse laboratuvar analizine bakın." },
      { q: "Su arıtma filtresi ne zaman değişir?", a: "Filtre türüne ve kullanıma göre değişir. Üreticinin önerdiği değişim aralığına uyun; zamanında değişmeyen filtre verimini kaybeder." },
      { q: "Kiralık eve su arıtma takılır mı?", a: "Tezgâh altı montaj için ev sahibinin iznini alın. Taşınırken sökülüp götürülebilen modeller kiracılar için pratik olabilir." },
    ],
    services: [
      { label: "Beyaz eşya firmaları", href: "/kategori/beyaz-esya" },
    ],
    related: ["yeni-eve-tasinma", "kiralik-ev-tutarken-dikkat", "bulasik-makinesi-secimi", "yeni-ev-ilk-alisveris-listesi"],
  },
  {
    slug: "davlumbaz-ve-aspirator-secimi",
    title: "Davlumbaz ve Aspiratör Seçimi: Mutfağa Hangisi Uygun?",
    metaTitle: "Davlumbaz ve Aspiratör Seçimi: Mutfağa Hangisi Uygun?",
    description: "Davlumbaz mı aspiratör mü? Bacalı ve filtreli çalışma farkı, ocak genişliğine göre ölçü, emiş gücü, ses seviyesi, filtre temizliği ve montaj yüksekliği için yeni ev rehberi.",
    audience: "cift",
    keywords: ["davlumbaz seçimi", "aspiratör seçimi", "davlumbaz mı aspiratör mü", "bacalı davlumbaz", "davlumbaz filtresi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Davlumbaz ve aspiratör farkı, ölçü, emiş gücü, ses ve filtre bakımı.",
    body: `Yemek kokusunun salona yayılması ve dolapların yağlanması, mutfakta havalandırma eksikliğinin en bilinen sonuçlarıdır. Davlumbaz ve aspiratör bu sorunu çözer; ama mutfağınıza uygun olanı seçmek gerekir. Pişirme cihazları için [Fırın ve ocak seçimi](/rehber/firin-ve-ocak-secimi).

## Davlumbaz ve aspiratör farkı

- **Davlumbaz:** Ocağın üstüne monte edilen, havayı emip bacaya veriyor ya da filtreleyip mutfağa geri veren cihazdır. Duvar tipi, ada tipi ve dolap içi (gizli) modelleri vardır.
- **Aspiratör:** Genellikle dolap altına monte edilen, daha kompakt bir çözümdür. Küçük mutfaklar için tercih edilir.

## Bacalı mı filtreli mi?

| Çalışma şekli | Nasıl çalışır | Uygun olduğu durum |
|---|---|---|
| Bacalı | Havayı dışarı atar | Mutfakta baca ya da dış duvara çıkış varsa |
| Filtreli (karbon filtreli) | Havayı filtreleyip içeri verir | Baca bağlantısı yoksa |

Bacalı kullanım kokuyu genellikle daha etkili uzaklaştırır. Filtreli kullanımda karbon filtrelerin düzenli değişmesi gerekir.

## Ölçü ve emiş gücü

- Davlumbaz genişliği, ocak genişliğinden dar olmamalıdır; biraz daha geniş olması emişi kolaylaştırır.
- Emiş gücü, mutfağın büyüklüğüne ve yemek pişirme alışkanlığınıza göre seçilmelidir. Sık kızartma yapıyorsanız güçlü emiş önem kazanır.
- Açık mutfaklarda koku salona daha kolay yayıldığı için emiş gücüne ayrıca dikkat edin.

## Tasarım ve mutfak uyumu

Davlumbaz, mutfağın en göze çarpan parçalarından biridir. Dolaplarınızın rengi ve tezgâh malzemesiyle uyumlu bir model seçmek bütün görünümü etkiler. Paslanmaz çelik yüzeyler parmak izi gösterebilir; cam yüzeyler şık görünür ama sık silinmesi gerekir. Gizli (dolap içi) modeller ise sade bir görünüm isteyenler için uygundur.

## Ses seviyesi

Davlumbaz sesi, özellikle açık mutfaklı evlerde rahatsız edici olabilir. Etiketteki ses değerlerini karşılaştırın ve mümkünse mağazada çalışırken dinleyin.

## Montaj ve bakım

- Montaj yüksekliği, ocak türüne göre üreticinin önerdiği aralıkta olmalıdır.
- Metal yağ filtrelerini düzenli olarak yıkayın; birçoğu bulaşık makinesinde yıkanabilir.
- Karbon filtreleri üreticinin önerdiği aralıkta değiştirin.
- Pişirmeye başlamadan önce çalıştırmak ve pişirme bittikten sonra bir süre açık bırakmak kokunun dağılmasını azaltabilir.

Mutfağın diğer ihtiyaçları için [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi).`,
    faq: [
      { q: "Davlumbaz mı aspiratör mü daha iyi?", a: "Mutfağın büyüklüğüne ve bacaya bağlıdır. Geniş ve açık mutfaklarda davlumbaz, küçük mutfaklarda dolap altı aspiratör pratik olabilir." },
      { q: "Bacası olmayan mutfağa davlumbaz takılır mı?", a: "Evet, karbon filtreli modeller havayı filtreleyip mutfağa geri verir. Karbon filtrelerin düzenli değiştirilmesi gerekir." },
      { q: "Davlumbaz filtresi ne sıklıkla temizlenir?", a: "Kullanım yoğunluğuna bağlıdır. Metal filtreleri düzenli yıkayın, karbon filtreleri üreticinin önerdiği aralıkta değiştirin." },
    ],
    services: [
      { label: "Beyaz eşya firmaları", href: "/kategori/beyaz-esya" },
    ],
    related: ["firin-ve-ocak-secimi", "ankastre-mi-solo-mu", "mutfak-ceyiz-listesi", "yeni-ev-ilk-alisveris-listesi"],
  },
  {
    slug: "dugun-ani-defteri",
    title: "Düğün Anı Defteri: Misafirlerden Hatıra Toplama Fikirleri",
    metaTitle: "Düğün Anı Defteri ve Misafir Hatıra Fikirleri",
    description: "Düğün anı defteri nasıl hazırlanır? Klasik defter, fotoğraflı anı köşesi, dilek kartları ve sesli mesaj fikirleri; defterin yeri, görevli kişi ve düğün sonrası saklama önerileri.",
    audience: "cift",
    keywords: ["düğün anı defteri", "düğün hatıra defteri", "misafir anı defteri", "düğün dilek kartları", "nişan anı defteri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Anı defteri çeşitleri, kurulum, görevli kişi ve saklama önerileri.",
    body: `Yıllar sonra düğün fotoğraflarına baktığınızda kimlerin orada olduğunu hatırlarsınız; ama misafirlerin size ne dilediğini çoğu zaman unutursunuz. Anı defteri, bu güzel dilekleri kalıcı hale getirmenin en sade yoludur. Misafirlerin çektiği fotoğraflar için [Misafir fotoğraflarını toplama](/rehber/misafir-fotograflarini-toplama).

## Anı defteri çeşitleri

- **Klasik defter:** Kalın sayfalı, şık bir defter ve birkaç kalem yeterlidir.
- **Fotoğraflı anı köşesi:** Anında baskı yapan bir fotoğraf makinesiyle çekilen kareler deftere yapıştırılır ve yanına not yazılır.
- **Dilek kartları:** Masalara bırakılan küçük kartlar bir kutuda toplanır.
- **Dilek ağacı:** Kartlar küçük bir dala ya da çerçeveye asılır; düğün sonrası çerçeveli bir hatıraya dönüşebilir.
- **Sesli mesaj:** Misafirlerin kısa sesli mesaj bırakabileceği bir telefon ya da kayıt köşesi kurulabilir.

Fotoğraf köşesi fikirleri için [Düğün fotoğraf köşesi](/rehber/dugun-fotograf-kosesi).

## Nereye koymalı?

- Girişte, karşılama panosunun yanında: [Düğün karşılama panosu](/rehber/dugun-karsilama-panosu)
- Misafirlerin bekleyeceği bir alanda, örneğin ikram masasının yakınında
- Işığın yeterli olduğu ve kalabalığın sıkışmayacağı bir köşede

Yazı yazılacak masanın yüksekliğine ve bir sandalyeye dikkat edin; özellikle yaşlı misafirler için rahat olmalıdır.

## Görevli kişi belirleyin

Defter kendi başına bırakıldığında genellikle az doldurulur. Bir arkadaşınızın ya da kuzeninizin zaman zaman misafirleri davet etmesi, defterin dolmasını sağlar. Düğün anonslarında da kısa bir hatırlatma yapılabilir: [Düğün anons metinleri](/rehber/dugun-anons-metinleri).

## Misafirlere yol gösterin

Boş sayfa bazı misafirleri zorlayabilir. Defterin yanına küçük yönlendirmeler koyabilirsiniz:

- "Bize bir evlilik tavsiyesi verin"
- "Bizimle ilgili en sevdiğiniz anı"
- "Birinci yıldönümümüzde okumamız için bir dilek"

## Nişan ve kına gecesinde de olabilir

Anı defteri yalnızca düğüne özel değildir. Nişan ya da kına gecesinde başlatılan bir defter, düğünde devam ettirilerek tek bir hatıra kitabına dönüşebilir. Bu sayede daha samimi ortamlarda yazılan dilekler de saklanmış olur. Kına gecesi fikirleri için [Kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir).

## Düğün sonrası

- Defteri düğün gecesi güvenilir birine teslim edin
- Dilek kartlarını bir kutuda saklayın ya da albüm haline getirin
- Birinci yıldönümünüzde birlikte okumayı gelenek haline getirebilirsiniz: [Evlilik yıldönümü kutlama](/rehber/evlilik-yildonumu-kutlama-fikirleri)`,
    faq: [
      { q: "Düğün anı defteri nereye konur?", a: "Genellikle girişte, karşılama panosunun yanında ya da misafirlerin beklediği bir alanda, yeterli ışık ve rahat bir masayla konur." },
      { q: "Anı defteri yerine ne kullanılabilir?", a: "Dilek kartları, dilek ağacı, fotoğraflı anı köşesi ya da sesli mesaj köşesi gibi alternatifler kullanılabilir." },
    ],
    services: [
      { label: "Organizasyon firmaları", href: "/kategori/organizasyon" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["dugun-fotograf-kosesi", "misafir-fotograflarini-toplama", "dugun-karsilama-panosu", "dugun-masa-susleme"],
  },
  {
    slug: "dugunde-ozel-beslenme-ihtiyaclari",
    title: "Düğünde Alerji, Vejetaryen ve Özel Beslenme Menüsü",
    metaTitle: "Düğünde Alerji, Vejetaryen ve Özel Beslenme Menüsü",
    description: "Alerjisi olan, vejetaryen ya da özel beslenen misafirler için düğün menüsü nasıl planlanır? Bilgi toplama, firmayla konuşma, masa işaretleme ve çocuk misafirler için pratik rehber.",
    audience: "cift",
    topic: "mekan",
    keywords: ["düğünde vejetaryen menü", "düğün alerji menü", "glutensiz düğün yemeği", "düğün özel menü", "vegan düğün menüsü"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Özel beslenen misafirleri belirleme, firmayla planlama ve servis sırasında karışıklığı önleme.",
    body: `Misafirleriniz arasında besin alerjisi olan, vejetaryen ya da vegan beslenen, sağlık nedeniyle diyet yapan kişiler olabilir. Onların da düğünün tadını çıkarması, birkaç basit planlama adımıyla mümkündür. Menü planlaması için [Düğün yemeği menüsü](/rehber/dugun-yemegi-menusu).

## Bilgiyi önceden toplayın

- Davetiyede ya da katılım bildirimi sırasında özel beslenme ihtiyacını sorun: [LCV nedir](/rehber/lcv-nedir)
- Alerjilerde besinin adını net öğrenin (örneğin fıstık, süt ürünleri, gluten)
- Bilgileri bir listede toplayıp masa numarasıyla eşleştirin

## Firmayla nasıl konuşmalı?

Menü tadımı sırasında bu konuyu mutlaka gündeme getirin: [Düğün menü tadımı](/rehber/dugun-menu-tadimi).

1. Kaç kişinin hangi ihtiyacı olduğunu yazılı bildirin.
2. Alternatif tabakların tadımına da bakın.
3. Alerjenlerin mutfakta ayrı hazırlanıp hazırlanmadığını sorun.
4. Soslar, garnitürler ve tatlıların içeriğini öğrenin; alerjenler çoğu zaman bunlarda gizlidir.
5. Özel tabakların servis edilmesi için personelin nasıl bilgilendirileceğini netleştirin.

> **Önemli:** Ciddi alerjisi olan misafirler için son karar her zaman misafirin kendisine aittir. Onlara menü içeriğini önceden iletin; gerekirse kendi tedbirlerini alabilmeleri için firmayla doğrudan görüşmelerine imkân tanıyın.

## Masada karışıklığı önlemek

- Özel tabak alacak misafirlerin masa kartına küçük bir işaret koyun: [Düğün masa isimlikleri](/rehber/masa-isimlikleri)
- Servis sorumlusuna masa numaralı bir liste verin
- Açık büfede yemeklerin yanına içerik kartları koyun

## Vejetaryen ve vegan misafirler

Vejetaryen ve vegan seçeneklerin "yalnızca salata" olmaması, misafirlerinizi önemsediğinizi gösterir. Zeytinyağlılar, sebze yemekleri ve baklagiller Türk mutfağında güçlü alternatifler sunar.

## Dinî ve kültürel hassasiyetler

Misafirlerinizin bir kısmı belirli yiyecek ve içecekleri tüketmiyor olabilir. Menüde helal hassasiyetini, alkolsüz içecek seçeneklerini ve oruç tutulan dönemlerde ikram saatlerini göz önünde bulundurmak misafirlerinizi rahat ettirir. Bkz. [Alkolsüz düğün](/rehber/alkolsuz-dugun) ve [Ramazanda düğün](/rehber/ramazanda-dugun).

## Çocuklar ve yaşlı misafirler

Çocuklar için daha sade bir tabak, yaşlı misafirler için yumuşak ve az tuzlu seçenekler düşünülebilir. Bkz. [Düğünde çocuklar](/rehber/dugunde-cocuklar) ve [Yaşlı ve engelli misafirler](/rehber/dugunde-yasli-ve-engelli-misafirler).`,
    faq: [
      { q: "Düğünde vejetaryen misafirler için ne yapılmalı?", a: "Katılım bildirimi sırasında ihtiyacı sorun, firmayla sebze ve baklagil ağırlıklı doyurucu bir alternatif tabak planlayın ve servis listesine işleyin." },
      { q: "Alerjisi olan misafir için firma neyi garanti etmeli?", a: "Alerjenlerin ayrı hazırlanıp hazırlanmadığını ve personelin nasıl bilgilendirileceğini yazılı netleştirin. Ciddi alerjilerde misafiri de bilgilendirin." },
    ],
    services: [
      { label: "Catering firmaları", href: "/kategori/catering" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-yemegi-menusu", "dugun-menu-tadimi", "lcv-nedir", "dugunde-cocuklar"],
  },
  {
    slug: "gelin-sacinda-kaynak-ve-postis",
    title: "Gelin Saçında Kaynak ve Postiş: Hacim ve Uzunluk İçin Rehber",
    metaTitle: "Gelin Saçında Kaynak ve Postiş: Hacim ve Uzunluk Rehberi",
    description: "Gelin saçında kaynak, postiş ve takma topuz kullanılır mı? Türleri, renk eşleştirme, provada deneme, düğün günü konfor ve düğün sonrası saç sağlığı için dikkat edilmesi gerekenler.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["gelin saçı kaynak", "gelin postiş", "takma topuz gelin", "gelin saçı hacim", "ince telli saç gelin"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Kaynak, postiş ve takma topuz türleri, provada deneme ve saç sağlığı.",
    body: `İnce telli, kısa ya da az hacimli saçı olan gelinler, hayalindeki topuzu ya da uzun dalgaları yapabilmek için kaynak ve postişe başvurabilir. Doğru seçildiğinde fark edilmez; yanlış seçildiğinde ise hem görünüm hem konfor bozulur. Model fikirleri için [Gelin saçı modelleri](/rehber/gelin-saci-modelleri).

## Türleri

- **Klipsli kaynak:** Saçın arasına takılıp çıkarılan şeritlerdir. Düğün günü için en yaygın seçenektir.
- **Kalıcı ya da yarı kalıcı kaynak:** Saça belirli bir süre bağlı kalır. Düğünden çok önce yapılmalı ve uzman tarafından uygulanmalıdır.
- **Postiş ve takma topuz:** Hazır şekillendirilmiş parçalardır; topuz ve toplu modellerde hacim verir.
- **Dolgu (pad):** Topuzun içine yerleştirilen hafif dolgulardır; hacmi artırır.

## Renk ve doku eşleştirme

- Kaynak ya da postişi gün ışığında kendi saçınızın yanında karşılaştırın
- Saçınızda birden fazla ton varsa birkaç renk karıştırılabilir
- Doğal saç ürünleri ısıyla şekillendirilebilir; sentetik ürünlerde ısıya dayanıklılığı sorun

Saç boyası yapacaksanız renk eşleştirmesini boyadan sonra yapın: [Düğün öncesi saç bakımı](/rehber/dugun-oncesi-sac-bakimi).

## Provada mutlaka deneyin

Kaynak ve postişi ilk kez düğün sabahı denemek risklidir. Provada:

- Modelin kaynakla nasıl durduğunu fotoğraflayın
- Birkaç saat takıp ağırlık ve baş ağrısı olup olmadığını gözlemleyin
- Duvak ya da taç takılacaksa birlikte deneyin: [Duvak ve gelin tacı](/rehber/duvak-ve-gelin-taci)

Makyaj provasıyla aynı gün yapmak zaman kazandırır: [Gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi).

## Düğün günü konfor

- Ağır topuzlar uzun saatlerde baş ve boyun ağrısı yapabilir; mümkün olduğunca hafif çözümler isteyin
- Dans ve halay sırasında yerinden oynamaması için sabitlemeyi kuaförünüzle konuşun
- Gece sonunda çıkarırken saçınızı çekmemek için yardım isteyin

## Kuaföre sorulacak sorular

- Kaynak ve postişi kuaför mü temin ediyor, siz mi getireceksiniz?
- Kendi getireceğiniz ürünün renk ve kalitesini önceden görmek istiyor mu?
- Düğün sabahı kaynak takımı ne kadar ek süre alıyor?
- Gece boyunca yerinden oynarsa düzeltme için yedek toka ve sprey bırakıyor mu?

Bu soruları provadan önce sormak, düğün sabahı zaman kaybını önler.

## Düğün sonrası saç sağlığı

Klipsler ve tokalar çıkarıldıktan sonra saçı nazikçe tarayın, bol kremle yıkayın. Kalıcı kaynaklarda bakım ve çıkarma işlemini uzmanına yaptırın.

> **Önemli:** Saç dökülmesi ya da saç derisi hassasiyeti yaşıyorsanız kalıcı kaynak uygulamasından önce bir uzmana danışın.`,
    faq: [
      { q: "Gelin saçına kaynak yapılır mı?", a: "Evet. Klipsli kaynak ve postiş, ince ya da kısa saçlarda hacim ve uzunluk için yaygın olarak kullanılır. Mutlaka provada denenmelidir." },
      { q: "Kısa saçla topuz yapılır mı?", a: "Postiş, takma topuz ya da dolgu ile kısa saçta da topuz yapılabilir. Kısa saç modelleri için ayrı rehberimize de bakabilirsiniz." },
      { q: "Kaynak düğün gününde rahatsız eder mi?", a: "Ağırlığa ve sabitlemeye bağlıdır. Provada birkaç saat takarak denemek, düğün günü sürprizleri önler." },
    ],
    services: [
      { label: "Kuaförler", href: "/kategori/kuafor" },
    ],
    related: ["gelin-saci-modelleri", "kisa-sac-gelin-modelleri", "dugun-oncesi-sac-bakimi", "duvak-ve-gelin-taci"],
  },
];
