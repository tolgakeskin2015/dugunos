import type { Guide } from "./types";

/** 15. dalga: gelin arabası kiralama, halay ve oyun havaları, hediye listesi, fotoğraf köşesi, para saçma, yıldönümü kutlama. */
const D = "2026-12-17";

export const EK_ONBES: Guide[] = [
  {
    slug: "gelin-arabasi-kiralama",
    title: "Gelin Arabası Kiralama: Araç Seçimi, Sözleşme ve Konvoy",
    metaTitle: "Gelin Arabası Kiralama: Araç Seçimi ve Dikkat Edilecekler",
    description: "Gelin arabası nasıl kiralanır? Klasik, lüks ve üstü açık araç seçenekleri, şoförlü kiralama, sözleşmede kontrol edilecekler, rota planı ve güvenli düğün konvoyu önerileri.",
    audience: "cift",
    keywords: ["gelin arabası kiralama", "gelin arabası", "klasik gelin arabası", "şoförlü gelin arabası", "düğün konvoyu", "gelin arabası modelleri"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Gelin arabası, gelin almanın ve düğün fotoğraflarının yıldızı. Araç seçiminden sözleşmeye, rotadan güvenli konvoya kadar kiralama rehberi.",
    body: `Gelin arabası, gelin alma töreninden düğün mekânına uzanan yolculuğun ve birçok düğün fotoğrafının merkezindedir. Doğru aracı seçmek ve kiralama sürecini planlı yürütmek, düğün günü sürprizlerin önüne geçer.

## Araç türleri

- **Klasik araçlar:** Nostaljik görünümleriyle fotoğraflarda çok etkileyicidir. Yaşlı araçlarda klima olmayabileceğini ve arıza riskinin daha yüksek olabileceğini unutmayın.
- **Lüks sedan araçlar:** Konforlu, klimalı ve güvenilirdir; gelinliğin rahat sığması için arka koltuk genişliğine bakın.
- **Üstü açık araçlar:** Yaz düğünlerinde ve kısa mesafelerde çok şıktır; rüzgârın duvak ve saçı etkileyeceğini hesaba katın.
- **Geniş araçlar (minivan, VIP araç):** Kabarık gelinlikler ve yanında nedime veya aile büyüğü olacaksa pratiktir.

## Şoförlü mü, şoförsüz mü?

Birçok firma gelin arabasını **şoförlü** kiralar. Bu, damadın düğün günü direksiyonda stres yaşamamasını sağlar ve fotoğraf çekimlerinde rahat hareket etmenize imkân tanır. Kendiniz kullanacaksanız sigorta kapsamını, kilometre sınırını ve hasar koşullarını mutlaka sorun.

## Kiralama öncesi sorulacaklar

- Aracın yaşı, bakım durumu ve klima olup olmadığı,
- Kiralama süresi ve süre aşımında uygulanacak koşullar,
- Süslemenin fiyata dahil olup olmadığı ve süsleme seçenekleri,
- Arıza durumunda **yedek araç** sağlanıp sağlanmadığı,
- Aracın teslim alınacağı ve bırakılacağı yer ve saat,
- Fotoğraf çekimi için duraklamaların süreye dahil olup olmadığı.

Bu maddeleri sözleşmeye yazdırın. Genel sözleşme kontrol listesi için [Düğün firmasıyla sözleşme](/rehber/dugun-sozlesmesi-nelere-dikkat) yazımıza bakabilirsiniz.

## Süsleme

Araç süslemesi genellikle kiralama firması tarafından yapılır. Çiçekli kaput süslemesi, kurdeleler ve plaka süslemesi en yaygın seçeneklerdir. Süslemenin sürüş görüşünü engellemediğinden emin olun. Fikirler için [Gelin arabası süsleme](/rehber/gelin-arabasi-susleme) yazımıza göz atın.

## Rota ve zaman planı

- Gelin evi, fotoğraf çekim noktası, nikâh ve düğün mekânı arasındaki rotayı önceden belirleyin.
- Trafik yoğunluğunu hesaba katarak her durak için tampon süre bırakın.
- Rotayı şoföre, fotoğrafçıya ve konvoydaki sorumlu kişiye yazılı olarak iletin.

Gün akışını planlamak için [Düğün günü akışı](/rehber/dugun-gunu-akisi) yazımızdan yararlanabilirsiniz.

## Güvenli düğün konvoyu

Düğün konvoyu geleneğin keyifli bir parçasıdır, ancak güvenlik her şeyin önündedir:

- Trafik kurallarına uyun; yolu kapatmak, makas atmak ve aşırı hız hem tehlikelidir hem de cezai yaptırımlara yol açabilir.
- Pencereden sarkmak, araç üzerine çıkmak ve havai fişek kullanmak ciddi kazalara neden olabilir.
- Konvoyu kısa tutun ve araçlar arasında güvenli mesafe bırakın.
- Ambulans ve diğer acil araçlara her zaman yol verin.

## Alternatif ulaşım fikirleri

- **Fayton veya at arabası:** Bazı şehirlerde ve kır düğünlerinde romantik bir seçenek.
- **Tekne:** Sahil şehirlerinde gelin alma veya düğün mekânına tekneyle varış. Ayrıntılar için [Tekne düğünü rehberi](/rehber/tekne-dugunu-rehberi) yazımıza bakın.
- **Misafir servisi:** Şehir dışından gelen ya da uzak mekâna gidecek misafirler için transfer. Bilgi için [Şehir dışı misafir konaklaması](/rehber/sehir-disi-misafir-konaklama) yazımıza göz atın.`,
    faq: [
      { q: "Gelin arabası ne zaman kiralanmalı?", a: "Yoğun sezonda popüler araçlar erken dolabilir. Düğün tarihi kesinleştikten sonra mümkün olduğunca erken rezervasyon yapmak en iyisidir." },
      { q: "Gelin arabası şoförlü mü kiralanmalı?", a: "Şoförlü kiralama damadın düğün günü stresini azaltır ve fotoğraf çekimlerinde esneklik sağlar. Birçok firma bu şekilde hizmet verir." },
      { q: "Klasik gelin arabası kiralarken nelere dikkat edilmeli?", a: "Aracın bakım durumu, klima olup olmadığı ve arıza durumunda yedek araç sağlanıp sağlanmadığı sorulmalı, bunlar sözleşmeye yazılmalıdır." },
    ],
    services: [{ label: "Gelin arabası", href: "/kategori/gelin-arabasi" }, { label: "VIP transfer", href: "/kategori/vip-transfer" }],
    related: ["gelin-arabasi-susleme", "dugun-gunu-akisi", "gelin-alma-gelenekleri"],
  },
  {
    slug: "dugunde-halay-ve-oyun-havalari",
    title: "Düğünde Halay ve Oyun Havaları: Yöresel Danslar Rehberi",
    metaTitle: "Düğünde Halay ve Oyun Havaları: Yöresel Danslar ve Planlama",
    description: "Düğünlerde halay, horon, zeybek, karşılama ve roman havası gibi yöresel danslar; iki ailenin memleket havalarını düğüne katmak, canlı müzik ve dans pisti planlaması.",
    audience: "cift",
    keywords: ["düğünde halay", "düğün oyun havaları", "yöresel düğün dansları", "halay başı mendil", "düğünde horon", "düğünde zeybek"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Türk düğünlerinin coşkusu oyun havalarında. Halaydan horona, zeybekten karşılamaya yöresel dansları düğününüze katmanın yolları.",
    body: `Türk düğünlerini benzersiz kılan en önemli şeylerden biri, misafirleri piste toplayan oyun havalarıdır. Anadolu'nun her bölgesinin kendine özgü dansları vardır ve bu danslar düğünlerde iki ailenin memleketini, kültürünü ve neşesini bir araya getirir.

## Başlıca yöresel danslar

- **Halay:** Doğu ve Güneydoğu Anadolu başta olmak üzere pek çok bölgede oynanır. Omuz omuza ya da el ele tutuşulan halka biçimindeki bu dansın başında mendil sallayan bir "halay başı" bulunur.
- **Horon:** Karadeniz'in hızlı tempolu dansıdır; kemençe ve tulum eşliğinde oynanır.
- **Zeybek:** Ege'nin ağır ve vakur dansıdır; genellikle tek başına ya da küçük gruplar hâlinde oynanır.
- **Karşılama:** Trakya ve Marmara'da yaygın, karşılıklı oynanan neşeli bir danstır.
- **Roman havası:** Trakya ve Ege'de sevilen, ritmik ve coşkulu bir oyun havasıdır.
- **Bar ve diğer yöresel oyunlar:** Doğu Anadolu ve diğer bölgelerde topluca oynanan geleneksel danslar.

Bu liste yalnızca en bilinenleri kapsar; her şehrin, hatta her köyün kendine ait oyun havaları vardır. Yöresel düğün gelenekleri için [Yöresel düğün gelenekleri](/rehber/yoresel-dugun-gelenekleri) yazımıza göz atın.

## İki ailenin memleketini birleştirmek

Gelin ve damadın aileleri farklı yörelerden geliyorsa, her iki memleketin oyun havalarına yer vermek düğünün en güzel anlarından birini yaratır:

- DJ veya orkestraya her iki yörenin sevilen havalarını önceden bildirin.
- Oyun havalarını gece boyunca dengeli bir şekilde dağıtın.
- Yaşlı misafirlerin sevdiği klasik havaları unutmayın.

## Canlı müzik mi, DJ mi?

- **Davul zurna:** Özellikle gelin alma ve açık hava düğünlerinde coşkuyu zirveye taşır.
- **Yöresel müzisyenler:** Kemençe, bağlama, klarnet gibi enstrümanlarla canlı icra, kayıttan çok daha etkileyicidir.
- **DJ:** Yöresel havalarla modern müziği dengeli şekilde harmanlayabilir.

Müzik ekibi seçimi için [Düğün müziği: DJ mi orkestra mı](/rehber/dugun-muzigi-dj-orkestra), şarkı listesi için [Düğün DJ'i ile görüşme ve şarkı listesi](/rehber/dj-sarki-listesi-hazirlama) yazılarımıza bakabilirsiniz.

## Dans pisti planlaması

- Halay ve horon geniş alan ister; dans pistinin büyüklüğünü misafir sayısına göre planlayın.
- Pistin zemini kaygan olmamalıdır.
- Masalar pistin çevresine yerleştirilirken halka biçimindeki danslar için yeterli boşluk bırakın.
- Açık hava düğünlerinde zemin düzgünlüğünü kontrol edin.

Mekân seçiminde dans pistini de değerlendirmek için [Düğün salonu seçimi](/rehber/dugun-salonu-secimi) yazımıza göz atabilirsiniz.

## Halay başı ve mendil

Halayı yöneten kişi genellikle elinde mendil sallar. Gelin ve damadın halay başına geçmesi, düğünlerde sık görülen eğlenceli bir gelenektir. Halay başı için renkli ve kişiye özel mendiller hazırlamak, hem güzel bir detay hem de hatıra olur.

## Gelin ve damat için ipuçları

- Gelinlik eteğinin halay sırasında ayağa dolanmaması için eteği toplayacak bir yöntem düşünün.
- Rahat ayakkabılar dans sırasında büyük fark yaratır; yedek ayakkabı bulundurun.
- Bilmediğiniz yöresel bir dansı düğünden önce birkaç kez prova etmek, eşinizin ailesi için güzel bir jest olur.

Eğlence fikirleri için [Düğün eğlence fikirleri](/rehber/dugun-eglence-fikirleri) yazımıza da göz atabilirsiniz.`,
    faq: [
      { q: "Düğünde hangi oyun havaları çalınır?", a: "Yöreye göre değişir: halay, horon, zeybek, karşılama ve roman havası en bilinenlerdir. İki ailenin memleket havalarına yer vermek en güzel çözümdür." },
      { q: "Halay için dans pisti ne kadar büyük olmalı?", a: "Halka biçimindeki danslar geniş alan ister. Pist büyüklüğünü misafir sayısına göre planlayın ve masaların çevresinde boşluk bırakın." },
      { q: "Düğünde davul zurna mı DJ mi?", a: "Davul zurna gelin alma ve açık hava düğünlerinde coşku yaratır. DJ ise yöresel havalarla modern müziği harmanlayabilir; birçok düğünde ikisi birlikte kullanılır." },
    ],
    services: [{ label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "DJ", href: "/kategori/dj" }],
    related: ["yoresel-dugun-gelenekleri", "dugun-muzigi-dj-orkestra", "dugun-eglence-fikirleri"],
  },
  {
    slug: "dugun-hediye-listesi",
    title: "Düğün Hediye Listesi Nasıl Hazırlanır? Çiftler İçin Rehber",
    metaTitle: "Düğün Hediye Listesi Nasıl Hazırlanır? İhtiyaç Listesi Önerileri",
    description: "Düğün hediye listesi nedir, nasıl hazırlanır ve misafirlerle nasıl paylaşılır? Ev ihtiyaçları, deneyim hediyeleri, ortak hediye ve görgü kuralları için pratik rehber.",
    audience: "cift",
    keywords: ["düğün hediye listesi", "evlilik hediye listesi", "düğün ihtiyaç listesi", "düğün hediyesi ne alınır", "ortak düğün hediyesi", "hediye listesi paylaşma"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Aynı hediyeden üç tane gelmesin diye: düğün hediye listesi hazırlamanın ve misafirlerle kibarca paylaşmanın yolları.",
    body: `Düğün hediye listesi, çiftlerin yeni evleri ve hayatları için ihtiyaç duydukları ürünleri ya da deneyimleri bir listede topladığı bir uygulamadır. Batı'da uzun süredir yaygın olan bu uygulama Türkiye'de de giderek daha çok tercih ediliyor. Doğru hazırlandığında hem çiftin hem de misafirlerin işini kolaylaştırır.

## Hediye listesinin faydaları

- Aynı hediyenin birden fazla gelmesini önler.
- Misafirlere ne alacakları konusunda yol gösterir.
- Çiftin gerçekten ihtiyaç duyduğu ve kullanacağı ürünler alınır.
- Uzaktaki misafirler için hediye vermeyi kolaylaştırır.

## Listede neler olabilir?

### Ev ihtiyaçları

- Mutfak eşyaları: tencere seti, yemek takımı, çatal bıçak seti, bardaklar.
- Küçük ev aletleri: kahve makinesi, blender, ütü, süpürge.
- Ev tekstili: nevresim, havlu, battaniye, masa örtüsü.
- Dekorasyon: vazo, çerçeve, aydınlatma.

Ev ihtiyaçlarını belirlemek için [Mutfak çeyiz listesi](/rehber/mutfak-ceyiz-listesi) ve [Küçük ev aletleri listesi](/rehber/kucuk-ev-aletleri-listesi) yazılarımızdan yararlanabilirsiniz.

### Deneyim hediyeleri

- Balayı katkısı: bir akşam yemeği, bir tur, bir gece konaklama.
- Kurs veya atölye: yemek kursu, dans dersi, seramik atölyesi.
- Konser, tiyatro veya müze kartları.

### Ortak hediyeler

Daha büyük bir ürün (beyaz eşya, mobilya parçası gibi) birkaç misafirin birlikte alması için listeye eklenebilir. Arkadaş grupları için ideal bir seçenektir.

## Hediye listesi hazırlarken

- **Farklı bütçelere uygun ürünler ekleyin:** Her misafirin bütçesi farklıdır; küçükten büyüğe çeşitli seçenekler sunun.
- **Listeyi gerçekçi tutun:** Gerçekten ihtiyacınız olan ve kullanacağınız ürünleri ekleyin.
- **Ürün detaylarını yazın:** Renk, model ve ölçü gibi bilgiler yanlış alımları önler.
- **Listeyi güncel tutun:** Alınan ürünleri işaretleyin ki aynı hediye ikinci kez alınmasın.
- **Çeyizle karşılaştırın:** Aileden gelecek çeyiz eşyalarıyla çakışmaması için listeyi ailelerinizle paylaşın.

## Listeyi misafirlerle nasıl paylaşmalı?

Hediye listesini paylaşırken nazik olmak önemlidir:

- Davetiyeye doğrudan hediye listesi koymak bazı misafirlere zorlayıcı gelebilir. Bunun yerine dijital davetiye sayfasında veya yakın aile ve arkadaşlar aracılığıyla paylaşabilirsiniz.
- "Varlığınız bizim için en güzel hediye; yine de soranlar için küçük bir liste hazırladık" gibi bir ifade kullanabilirsiniz.
- Takı veya para hediye etmeyi tercih eden misafirlere de saygı gösterin.

Dijital davetiye için [Dijital davetiye](/rehber/dijital-davetiye) yazımıza göz atabilirsiniz.

## Görgü kuralları

- Hediye listesi bir zorunluluk değil, bir kolaylıktır.
- Listeden alınmayan hediyeler için de aynı içtenlikle teşekkür edin.
- Hediyeleri kimden aldığınızı not edin ve düğünden sonra teşekkür mesajı gönderin. Örnekler için [Düğün sonrası teşekkür mesajları](/rehber/dugun-sonrasi-tesekkur-mesajlari) yazımıza bakın.

Hediye fikirleri için [Düğün hediyesi fikirleri](/rehber/dugun-hediyesi-fikirleri) yazımıza da göz atabilirsiniz.`,
    faq: [
      { q: "Düğün hediye listesi nedir?", a: "Çiftlerin yeni evleri ve hayatları için ihtiyaç duydukları ürünleri veya deneyimleri topladığı, misafirlerle paylaşılan bir listedir." },
      { q: "Hediye listesi davetiyeye yazılır mı?", a: "Doğrudan davetiyeye yazmak bazı misafirlere zorlayıcı gelebilir. Dijital davetiye sayfasında veya yakın çevre aracılığıyla nazikçe paylaşmak daha uygundur." },
      { q: "Hediye listesinde neler olmalı?", a: "Farklı bütçelere uygun ev ihtiyaçları, deneyim hediyeleri ve birkaç misafirin birlikte alabileceği ortak hediyeler." },
    ],
    services: [{ label: "Beyaz eşya", href: "/kategori/beyaz-esya" }, { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" }, { label: "Ev tekstili", href: "/kategori/ev-tekstili" }],
    related: ["dugun-hediyesi-fikirleri", "mutfak-ceyiz-listesi", "dugun-sonrasi-tesekkur-mesajlari"],
  },
  {
    slug: "dugun-fotograf-kosesi",
    title: "Düğün Fotoğraf Köşesi: Photobooth ve Anı Köşesi Fikirleri",
    metaTitle: "Düğün Fotoğraf Köşesi Fikirleri: Photobooth ve Anı Defteri",
    description: "Düğünde fotoğraf köşesi nasıl hazırlanır? Fon seçimi, ışık, aksesuarlar, anlık baskı, anı defteri ve misafirlerin çektiği fotoğrafları toplamak için pratik fikirler.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün fotoğraf köşesi", "photobooth düğün", "düğün anı köşesi", "anı defteri düğün", "düğün fotoğraf fonu", "anlık baskı düğün"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Misafirlerin en çok vakit geçirdiği yer: fotoğraf köşesi. Fon, ışık, aksesuar ve anı defteriyle eğlenceli bir köşe kurmanın yolları.",
    body: `Düğün fotoğraf köşesi, misafirlerin eğlenceli fotoğraflar çektirebildiği ve anılarını paylaşabildiği özel bir alandır. İyi hazırlanmış bir köşe, düğünün en çok konuşulan detaylarından biri olur ve size misafirlerinizin gözünden yüzlerce anı bırakır.

## Fotoğraf köşesi türleri

- **Photobooth (fotoğraf kabini):** Profesyonel ekipmanla çalışan, anlık baskı veren kabin veya açık sistemler. Genellikle bir firma tarafından kurulur ve yönetilir.
- **Kendin yap köşesi:** Bir fon, iyi bir ışık ve bir tripodla kurulan basit bir köşe. Misafirler kendi telefonlarıyla çeker.
- **360 derece video platformu:** Misafirlerin üzerinde durduğu, çevresinde dönen kamerayla kısa video çeken sistemler.
- **Anlık fotoğraf makinesi masası:** Masalara veya köşeye bırakılan anlık fotoğraf makineleriyle misafirlerin kendi fotoğraflarını basması.

## Fon seçimi

- **Çiçek duvarı:** Romantik ve her temaya uyumlu.
- **Yeşillik paneli:** Kır ve bahçe düğünlerine çok yakışır.
- **Işık zinciri ve tül:** Akşam düğünlerinde sıcak bir atmosfer yaratır.
- **İsim ve tarih yazılı neon tabela:** Modern ve fotoğraflarda dikkat çekici.
- **Düğün renklerinde balon kemer:** Eğlenceli ve canlı bir seçenek.

Süsleme fikirleri için [Düğün süsleme fikirleri](/rehber/dugun-susleme-fikirleri) yazımıza göz atabilirsiniz.

## Işık önemli

- Fotoğraf köşesini loş bir yere kuruyorsanız sürekli ışık veren bir aydınlatma (halka ışık veya softbox) kullanın.
- Arkadan gelen güçlü ışıklar yüzlerin karanlık çıkmasına neden olur.
- Işığı düğünden önce telefonla deneme çekimleri yaparak test edin.

## Aksesuarlar

- Konuşma balonları ve eğlenceli yazılar ("Evet dedik!", "Gelin tarafı", "Damat tarafı" gibi),
- Şapkalar, gözlükler, bıyıklar,
- Çiçek tacı ve mendiller,
- Çiftin isimleri ve düğün tarihi yazılı çerçeveler.

Aksesuarları bir sepette düzenli tutun ve gece boyunca kontrol edecek birini görevlendirin.

## Anı defteri

Fotoğraf köşesinin yanına bir anı defteri koymak harika bir fikirdir:

- Anlık baskı fotoğrafların deftere yapıştırılıp yanına bir not yazılması,
- Kalem, yapıştırıcı bant ve süsleme malzemeleri,
- Masaya küçük bir yönlendirme kartı: "Fotoğrafını yapıştır, bize bir dilek yaz!"

Bu defter, yıllar sonra okuyacağınız en değerli hatıralardan biri olur.

## Misafir fotoğraflarını toplamak

- Misafirlerin fotoğraflarını yükleyebileceği ortak bir dijital albüm bağlantısı veya karekod hazırlayın.
- Karekodu masalara ve fotoğraf köşesine yerleştirin.
- Düğün için kısa ve akılda kalıcı bir etiket belirleyebilirsiniz.

## Kişisel veriler ve paylaşım

Photobooth firmasıyla çalışıyorsanız fotoğrafların nerede saklandığını, ne kadar süre tutulduğunu ve firmanın kendi tanıtımında kullanıp kullanamayacağını sözleşmede netleştirin. Misafirlerin fotoğraflarının herkese açık paylaşılmaması için ortak albümü yalnızca davetlilerle paylaşın.

Düğün fotoğrafçısıyla planlama için [Düğün fotoğraf pozları](/rehber/dugun-fotograf-pozlari), albüm hazırlığı için [Düğün albümü seçimi](/rehber/dugun-albumu-secimi) yazılarımıza bakabilirsiniz.`,
    faq: [
      { q: "Düğün fotoğraf köşesi nasıl hazırlanır?", a: "Bir fon, iyi bir aydınlatma, eğlenceli aksesuarlar ve isteğe bağlı olarak anlık baskı ya da anı defteriyle hazırlanabilir. Profesyonel photobooth firmaları da bu hizmeti sunar." },
      { q: "Fotoğraf köşesi için en iyi fon hangisi?", a: "Düğün temasına göre değişir: çiçek duvarı, yeşillik paneli, ışık zinciri ve tül ya da isim yazılı neon tabela yaygın seçeneklerdir." },
      { q: "Misafirlerin çektiği fotoğraflar nasıl toplanır?", a: "Ortak bir dijital albüm bağlantısı veya karekod hazırlayıp masalara yerleştirebilir, yalnızca davetlilerle paylaşabilirsiniz." },
    ],
    services: [{ label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }, { label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }],
    related: ["dugun-fotograf-pozlari", "dugun-eglence-fikirleri", "dugun-albumu-secimi"],
  },
  {
    slug: "dugunde-para-sacma",
    title: "Düğünde Para Saçma ve Para Takma Gelenekleri",
    metaTitle: "Düğünde Para Saçma Geleneği: Anlamı ve Dikkat Edilecekler",
    description: "Düğünde para saçmak ve para takmak ne anlama gelir, hangi yörelerde yapılır? Geleneğin anlamı, güvenlik ve görgü kuralları, paraların toplanması ve modern alternatifler.",
    audience: "cift",
    keywords: ["düğünde para saçma", "düğünde para takmak", "gelin başından para saçmak", "para saçma geleneği", "düğünde para atmak", "bahşiş geleneği düğün"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Gelinin başından saçılan paralar, bereket ve bolluk dileğinin simgesi. Geleneğin anlamı, görgü kuralları ve güvenli uygulama önerileri.",
    body: `Anadolu'nun birçok yöresinde düğünlerde para saçmak ve para takmak, yeni evli çifte bolluk, bereket ve mutluluk dileğinin simgesidir. Gelin baba evinden çıkarken başından saçılan paralar ya da dans sırasında gelin ve damada takılan paralar, düğünlerin en renkli anları arasında yer alır.

## Para saçma geleneği

- **Gelin çıkarken:** Bazı yörelerde gelin baba evinden çıkarken ya da yeni evine girerken başından bozuk para, şeker ve buğday saçılır. Bu, gelinin yeni evine bolluk ve bereket getirmesi dileğini taşır.
- **Çocukların toplaması:** Saçılan paralar ve şekerler genellikle çocuklar tarafından toplanır ve onlar için eğlenceli bir an olur.
- **Düğün sırasında:** Bazı yörelerde oyun havası sırasında gelin ve damadın üzerine para saçılır.

Gelin alma gelenekleri hakkında daha fazlası için [Gelin alma gelenekleri](/rehber/gelin-alma-gelenekleri) yazımıza bakabilirsiniz.

## Para takma geleneği

- Takı töreni sırasında bazı misafirler altın yerine gelinin kuşağına veya damadın kurdelesine para takar.
- Bazı yörelerde dans sırasında gelin ve damadın alnına veya yakasına para iliştirilir.
- Para takmak, altın takmakla eşdeğer bir jest olarak kabul edilir.

Ne takılacağı konusundaki teamüller için [Düğünde ne takılır](/rehber/dugunde-ne-takilir) yazımıza göz atın.

## Bahşiş ve kapı tutma

Gelin alma sırasında kapıyı tutan gençlere, gelin arabasının önünü kesenlere ya da sandığa oturan kardeşe bahşiş verilmesi de para geleneklerinin bir parçasıdır. Bu bahşişler için önceden bir zarf ayırmak, damat tarafının işini kolaylaştırır.

## Güvenlik ve görgü kuralları

- **Bozuk para saçarken dikkat:** Para kalabalığın üzerine sert atılmamalı; özellikle yüz ve göz hizasına gelmemesine dikkat edilmelidir.
- **Çocukların güvenliği:** Paraları toplamaya koşan çocuklar için alanın trafikten ve kalabalıktan uzak olmasına dikkat edin.
- **Gösteriş yarışından kaçının:** Para saçmak bir bolluk dileğidir, bir gösteriş yarışı değildir.
- **Mekân kuralları:** Bazı düğün salonları zemin temizliği ve güvenlik nedeniyle para veya konfeti saçılmasına izin vermez; önceden sorun.
- **Kâğıt parayla ilgili hassasiyet:** Kâğıt paraların yırtılmaması ve zarar görmemesi için dikkatli olun.

## Paraların toplanması

- Takılan ve saçılan paraları toplamak için güvenilir bir kişi görevlendirin; genellikle yenge veya yakın bir aile büyüğü bu görevi üstlenir. Ayrıntılar için [Yenge görevleri](/rehber/yenge-gorevleri) yazımıza bakın.
- Kimden ne geldiğini not etmek, teşekkür ederken işinizi kolaylaştırır.
- Paraları düğün sonunda güvenli bir şekilde muhafaza edin.

## Modern alternatifler

- **Zarf veya kumbara:** Misafirlerin para hediyelerini bırakabileceği şık bir kutu.
- **Banka havalesi:** Uzaktaki misafirler için pratik bir yöntem.
- **Sembolik saçı:** Para yerine şeker, pirinç, çiçek yaprakları veya konfeti.

Takıların kime ait olduğu sorusu için [Düğün takıları kime aittir](/rehber/dugun-takilari-kime-aittir) yazımıza göz atabilirsiniz.`,
    faq: [
      { q: "Düğünde para saçmak ne anlama gelir?", a: "Yeni evli çifte bolluk, bereket ve mutluluk dileğinin simgesidir. Saçılan paralar genellikle çocuklar tarafından toplanır." },
      { q: "Düğünde para takmak ayıp mı?", a: "Hayır. Birçok yörede para takmak, altın takmakla eşdeğer bir jest olarak kabul edilir." },
      { q: "Düğün salonunda para saçılabilir mi?", a: "Bazı salonlar temizlik ve güvenlik nedeniyle izin vermez. Mekânın kurallarını önceden öğrenin." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["dugunde-ne-takilir", "gelin-alma-gelenekleri", "taki-toreni-nasil-yapilir"],
  },
  {
    slug: "evlilik-yildonumu-kutlama-fikirleri",
    title: "Evlilik Yıldönümü Kutlama Fikirleri: Evde, Dışarıda ve Seyahatte",
    metaTitle: "Evlilik Yıldönümü Kutlama Fikirleri: Romantik ve Sade Öneriler",
    description: "Evlilik yıldönümü nasıl kutlanır? Evde romantik akşam, düğün mekânına dönüş, kısa kaçamak, yeniden fotoğraf çekimi, yemin yenileme ve bütçe dostu kutlama fikirleri.",
    audience: "cift",
    keywords: ["evlilik yıldönümü kutlama", "yıldönümü nasıl kutlanır", "evlilik yıldönümü fikirleri", "yıldönümü sürprizi", "evde yıldönümü kutlama", "yemin yenileme töreni"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Yıldönümü, birlikte geçirilen yılın en güzel kutlaması. Evde, dışarıda ya da yolda: her bütçeye uygun yıldönümü kutlama fikirleri.",
    body: `Evlilik yıldönümü, birlikte geçirilen yılları kutlamanın ve birbirinize yeniden zaman ayırmanın en güzel vesilesidir. Kutlamanın büyük ya da pahalı olması gerekmez; önemli olan size özel ve anlamlı olmasıdır.

## Evde romantik kutlamalar

- **Düğün menüsünü yeniden yaşamak:** Düğününüzdeki yemeklerden birini evde birlikte pişirin.
- **Düğün videosu gecesi:** Düğün videonuzu ve fotoğraflarınızı birlikte izleyin; ilk yıllarda bu çok duygusal bir an olur.
- **Mektup alışverişi:** Birbirinize geçen yılı anlatan mektuplar yazın ve yıldönümünde okuyun.
- **Zaman kapsülü:** Her yıl o yıla ait küçük bir hatırayı bir kutuya koyun ve belirli bir yıldönümünde birlikte açın.

## Dışarıda kutlamalar

- **İlk buluştuğunuz yere dönüş:** İlk randevunuzun ya da tanıştığınız yerin ziyareti.
- **Düğün mekânını ziyaret:** Birçok mekân, düğün yapan çiftleri yıldönümünde ağırlamaktan mutluluk duyar.
- **Yeni bir deneyim:** Daha önce yapmadığınız bir şeyi birlikte deneyin: bir atölye, bir konser, bir doğa yürüyüşü.
- **Akşam yemeği:** Sevdiğiniz bir restoranda baş başa bir akşam.

## Kısa kaçamaklar

- Balayında gittiğiniz yere dönüş,
- Yakındaki bir şehirde hafta sonu tatili,
- Doğa içinde bir gece kamp veya bungalov konaklaması.

Seyahat fikirleri için [Yurt içi balayı rotaları](/rehber/yurt-ici-balayi-rotalari) yazımıza göz atabilirsiniz; aynı rotalar yıldönümü kaçamakları için de idealdir.

## Yeniden fotoğraf çekimi

Yıldönümünde profesyonel bir fotoğraf çekimi yaptırmak giderek daha çok tercih ediliyor:

- Düğün kıyafetlerinizle ya da gündelik kıyafetlerle çekim,
- Düğün fotoğraflarınızdaki pozları yeniden çektirmek,
- Çocuklarınız varsa aile çekimi.

Çekim fikirleri için [Düğün dış çekim fikirleri](/rehber/dugun-dis-cekim-fikirleri) yazımıza bakabilirsiniz.

## Yemin yenileme

Özellikle önemli yıldönümlerinde (onuncu, yirmi beşinci gibi) bazı çiftler sembolik bir yemin yenileme töreni düzenler. Sevdiklerinizle küçük bir kutlama ve birbirinize yazdığınız yeni sözler, bu anı unutulmaz kılar. Örnekler için [Evlilik yemini örnekleri](/rehber/evlilik-yemini-ornekleri) yazımıza göz atın.

## Bütçe dostu fikirler

- Gün batımında piknik,
- Evde mum ışığında film gecesi,
- Birlikte fidan dikmek veya bir bitki yetiştirmeye başlamak,
- Fotoğraflardan kendi yaptığınız bir albüm.

## Hediye ve mesajlar

Yıldönümü kutlamasını küçük bir hediye ve içten bir mesajla tamamlayabilirsiniz. Fikirler için [Evlilik yıldönümü hediyeleri](/rehber/evlilik-yildonumu-hediyeleri) ve [Evlilik yıldönümü mesajları](/rehber/evlilik-yildonumu-mesajlari) yazılarımıza bakın.

## Kutlamayı bir gelenek hâline getirin

Her yıl tekrarlanan küçük bir ritüel, yıldönümünü daha anlamlı kılar: aynı restorana gitmek, her yıl bir fotoğraf çekmek ya da birbirinize mektup yazmak gibi. Yıllar içinde bu gelenekler, evliliğinizin en güzel hikâyelerinden biri olur.`,
    faq: [
      { q: "Evlilik yıldönümü evde nasıl kutlanır?", a: "Düğün menüsünü yeniden pişirmek, düğün videosunu birlikte izlemek, mektup yazmak ya da bir zaman kapsülü hazırlamak güzel fikirlerdir." },
      { q: "Yemin yenileme töreni nedir?", a: "Çiftlerin özellikle önemli yıldönümlerinde birbirlerine yeniden söz verdikleri sembolik bir törendir; resmî bir işlem değildir." },
      { q: "Bütçe dostu yıldönümü kutlaması nasıl yapılır?", a: "Gün batımında piknik, evde film gecesi, birlikte fidan dikmek veya kendi yaptığınız bir fotoğraf albümü anlamlı ve ekonomik seçeneklerdir." },
    ],
    services: [{ label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }, { label: "Villa ve otel", href: "/kategori/villa-ve-otel" }],
    related: ["evlilik-yildonumu-hediyeleri", "evlilik-yildonumu-mesajlari", "evlilik-yemini-ornekleri"],
  },
];
