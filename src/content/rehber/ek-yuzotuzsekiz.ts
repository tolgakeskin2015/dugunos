import type { Guide } from "./types";

/** 138. dalga: davetli kıyafetleri — hamile davetli, büyük beden, ayakkabı, makyaj ve saç, çanta ve aksesuar, sahil ve tekne, erkek davetli, otel düğünü. */
const D = "2026-12-19";

const ABIYE = [
  { label: "Abiye", href: "/kategori/abiye" },
  { label: "Kuaför", href: "/kategori/kuafor" },
];

export const EK_YUZOTUZSEKIZ: Guide[] = [
  {
    slug: "hamile-davetli-dugun-kiyafeti",
    title: "Hamile Davetli Düğüne Ne Giyer? Rahat ve Şık Öneriler",
    metaTitle: "Hamile Davetli Düğüne Ne Giyer? Kıyafet Önerileri",
    description: "Hamileyken düğüne ne giyilir? Trimestere göre kesim, rahat kumaşlar, ayakkabı seçimi, mevsime göre katmanlama ve uzun düğün gecesinde rahat kalmak için pratik öneriler.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["hamile düğün kıyafeti", "hamile abiye", "hamileyken düğüne ne giyilir", "hamile davetli elbise", "hamile nikah kıyafeti"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Hamileyken düğüne davetli olarak giderken hem rahat hem şık görünmek için öneriler.",
    body: `Hamileyken bir düğüne davet edilmek hem heyecan verici hem de kıyafet konusunda kafa karıştırıcı olabilir. Beden haftadan haftaya değiştiği için birkaç hafta önce aldığınız elbise düğün günü dar gelebilir. Bu yüzden esneklik ve rahatlık, şıklık kadar önemlidir.

## Kesim seçimi

Göğüs altından açılan ve karın bölgesini sıkmayan kesimler, hamilelik boyunca en rahat seçeneklerdir. Kruvaze ve bağlamalı elbiseler bedene göre ayarlanabildiği için pratiktir. Karnı vurgulamak isteyenler için streç ve vücuda oturan modeller de şık bir tercihtir; önemli olan sıkmaması ve uzun süre oturup kalkmaya uygun olmasıdır.

## Kumaş

Esnek ve nefes alan kumaşlar tercih edin. Ağır pul ve taşlı işlemeler hem ağırlık yapar hem de oturunca rahatsız edebilir. Yazın hafif dökümlü, kışın ise kalın ama yumuşak kumaşlar daha rahat eder.

## Ne zaman alınmalı?

Düğüne çok uzun süre varsa elbiseyi son haftalara bırakmak ya da ayarlanabilir bir model seçmek akıllıcadır. Kiralama, hamilelikte bir kez giyilecek bir abiye için mantıklı bir seçenek olabilir.

## Ayakkabı

İnce ve yüksek topuklar hamilelikte denge ve ayak şişmesi açısından zorlayıcı olabilir. Alçak ve kalın topuklu, dolgu tabanlı ya da şık babetler gün boyu daha rahattır. Ayak şişmesi ihtimaline karşı biraz rahat bir numara düşünülebilir.

## Mevsim ve katmanlama

Hamilelikte vücut ısısı farklı hissedilebilir. Kolayca çıkarılabilen bir şal, bolero ya da ince ceket, salonun sıcak ya da soğuk olmasına göre ayarlama yapmanızı sağlar.

## Düğün gecesinde rahat kalmak

Oturma düzeninde size sandalyesi rahat, çıkışa ve tuvalete yakın bir masa ayrılması için ev sahiplerine nazikçe söyleyebilirsiniz. Su şişesi, küçük bir atıştırmalık ve yedek düz bir ayakkabı çantanızda işinize yarayabilir. Yorgun hissettiğinizde erken ayrılmak tamamen anlaşılır bir durumdur.

> **Önemli:** Hamilelikte uzun süre ayakta kalma, seyahat ve kalabalık ortamlar konusunda doktorunuzun önerilerine uyun. Bu yazı genel bilgi içerir, tıbbi tavsiye yerine geçmez.`,
    faq: [
      { q: "Hamileyken düğünde hangi kesim rahat eder?", a: "Göğüs altından açılan, kruvaze ya da bağlamalı ve karnı sıkmayan kesimler hamilelikte en rahat seçeneklerdir." },
      { q: "Hamile davetli topuklu giymeli mi?", a: "İnce ve yüksek topuklar zorlayıcı olabilir. Alçak, kalın topuk ya da dolgu taban daha rahattır; doktorunuzun önerilerini de dikkate alın." },
      { q: "Hamileyken abiye almak mı kiralamak mı mantıklı?", a: "Beden hızla değiştiği için tek kullanımlık bir abiye için kiralama ya da ayarlanabilir bir model daha pratik olabilir." },
    ],
    services: ABIYE,
    related: ["dugune-ne-giyilir", "hamile-gelin-rehberi", "abiye-kiralama-mi-satin-alma-mi", "dugune-hangi-ayakkabi-giyilir"],
  },
  {
    slug: "buyuk-beden-davetli-kiyafeti",
    title: "Büyük Beden Davetli Kıyafeti: Düğün ve Nişan İçin Öneriler",
    metaTitle: "Büyük Beden Abiye ve Düğün Davetli Kıyafeti Önerileri",
    description: "Büyük beden davetliler için düğün, nişan ve kınada kıyafet önerileri: vücut tipine göre kesim, kumaş, renk, iç giyim, aksesuar ve rahat hissettiren abiye seçimi.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["büyük beden abiye", "büyük beden düğün kıyafeti", "büyük beden davetli elbise", "büyük beden nişan kıyafeti", "büyük beden kına kıyafeti"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Büyük beden davetliler için rahat ve kendinizi iyi hissettiren kıyafet seçimi.",
    body: `Bir düğüne giderken en iyi kıyafet, giyen kişiyi rahat ve kendinden emin hissettirendir. Büyük beden kıyafet seçerken amaç bir şeyi saklamak değil, sevdiğiniz bölgeleri öne çıkarmak ve gece boyunca rahat etmektir.

## Kesimle başlayın

A kesim, kruvaze, empire ve sarmal elbiseler birçok vücut tipine uyum sağlar. Belini sevenler için bel vurgulu modeller, kollarını kapatmak isteyenler için şifon ya da tül kollu tasarımlar iyi seçeneklerdir. Kalıp, beden numarasından daha önemlidir; aynı beden farklı markalarda çok farklı oturabilir, bu yüzden mutlaka deneyin.

## Kumaş ve döküm

Hafif esnek ve iyi dökülen kumaşlar hareket özgürlüğü sağlar. Çok ince ve yapışan kumaşlar iç çamaşırı izlerini belli edebilir. Çok sert ve kalın kumaşlar ise oturunca rahatsız edebilir. Krep, saten görünümlü ağır kumaşlar ve kaliteli şifon iyi sonuç verir.

## Renk ve desen

Koyu renklerin tek seçenek olduğu düşüncesi doğru değildir. Canlı renkler, pastel tonlar ve büyük desenler de büyük bedende çok şık durur. Renk seçerken ten tonunuza ve düğünün mevsimine bakın. Beyaz ve gelinliğe yakın tonlar ise her davetli için kaçınılması gereken renklerdir.

## İç giyim

İyi oturan bir sütyen ve ihtiyaca göre seçilen toparlayıcı iç giyim, elbisenin duruşunu ciddi ölçüde değiştirir. Ancak gece boyunca rahat nefes almanızı engelleyecek kadar sıkı ürünlerden kaçının. Elbiseyi denerken kullanacağınız iç giyimle denemek en doğrusudur.

## Terzi desteği

Hazır bir elbiseyi omuz, bel ya da boy açısından terziye ayarlatmak, ona özel dikilmiş gibi durmasını sağlar. Düğüne birkaç hafta kala bunu planlayın.

## Aksesuar ve ayakkabı

Dikkati yüze çekmek isteyenler küpe ve kolye ile, bel bölgesini vurgulamak isteyenler ince bir kemerle oynayabilir. Ayakkabıda gece boyunca dans etmeyi ve ayakta kalmayı düşünerek alçak ya da orta topuk, platform taban veya kalın topuk tercih edilebilir.

## Nerede alışveriş yapılır?

Büyük beden koleksiyonu olan abiye mağazaları, kiralama hizmetleri ve ölçüye dikim yapan terziler seçeneklerinizi artırır. Online alışverişte ölçü tablosuna ve iade koşullarına dikkat edin.`,
    faq: [
      { q: "Büyük bedende hangi abiye kesimi yakışır?", a: "A kesim, kruvaze, empire ve sarmal modeller birçok vücut tipine uyar. En doğru sonuç için birkaç kesimi deneyerek karar verin." },
      { q: "Büyük beden davetli renkli giyebilir mi?", a: "Elbette. Canlı ve pastel renkler, desenler de büyük bedende şık durur. Yalnızca beyaz ve gelinliğe yakın tonlardan kaçının." },
      { q: "Hazır abiye bedenime tam oturmazsa ne yapmalı?", a: "Bir terziyle omuz, bel ve boy ayarı yaptırmak elbisenin duruşunu belirgin biçimde iyileştirir." },
    ],
    services: ABIYE,
    related: ["dugune-ne-giyilir", "buyuk-beden-gelinlik", "abiye-kiralama-mi-satin-alma-mi", "dugune-hangi-renk-giyilmez"],
  },
  {
    slug: "dugune-hangi-ayakkabi-giyilir",
    title: "Düğüne Hangi Ayakkabı Giyilir? Davetliler İçin Rehber",
    metaTitle: "Düğüne Hangi Ayakkabı Giyilir? Kadın ve Erkek Davetli",
    description: "Düğüne hangi ayakkabı giyilir? Kadın ve erkek davetliler için mekâna göre ayakkabı, topuk seçimi, kır ve sahil düğünü, dans için rahatlık ve yeni ayakkabıyı alıştırma önerileri.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["düğüne hangi ayakkabı giyilir", "abiye ayakkabı", "düğün için topuklu", "kır düğünü ayakkabı", "erkek düğün ayakkabısı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Mekâna ve kıyafete uygun, gece boyu rahat edeceğiniz düğün ayakkabısını seçmek.",
    body: `Düğün gecesinin keyfini en çok kaçıran şeylerden biri ayakları sıkan bir ayakkabıdır. Davetli olarak saatlerce ayakta kalacağınızı, dans edeceğinizi ve bazen çim ya da kum üzerinde yürüyeceğinizi düşünerek seçim yapmak gerekir.

## Önce mekânı öğrenin

Düğün salonu ve otel balo salonu gibi zemini düz mekânlarda ince topuklu ayakkabılar rahatça kullanılabilir. Kır düğünlerinde ince topuk çime gömülür; dolgu taban, kalın topuk ya da şık düz ayakkabılar daha uygundur. Sahil düğünlerinde sandalet ya da kumda çıkarılabilecek hafif ayakkabılar tercih edilebilir. Tarihi mekânlarda taş zemin ve merdivenler de dikkate alınmalıdır.

## Kadın davetliler için

Abiye elbisenin boyu ayakkabı seçimini etkiler. Uzun elbisede ayakkabı az görünür, bu yüzden rahatlık öne çıkabilir. Kısa ve midi elbisede ayakkabı kombinin önemli bir parçasıdır. İnce topukta zorlananlar için blok topuk, kitten heel ve platform modeller hem şık hem rahattır. Çantaya katlanabilir düz bir ayakkabı koymak, gecenin ilerleyen saatlerinde kurtarıcı olabilir.

## Erkek davetliler için

Takım elbiseyle klasik bağcıklı ya da loafer modeller uyumludur. Kemer ile ayakkabı renginin uyumu genel görünümü toparlar. Daha rahat bir kır düğününde süet ayakkabılar ya da şık spor modeller kıyafet koduna uygunsa tercih edilebilir. Ayakkabının boyanmış ve temiz olması küçük ama fark edilen bir ayrıntıdır.

## Yeni ayakkabıyı alıştırın

Düğün günü ilk kez giyilen ayakkabı çoğu zaman vurur. Ayakkabıyı birkaç gün evde kısa süreler giyerek alıştırın. Vurma ihtimaline karşı yara bandı ve topuk koruyucu bulundurun. Kaygan tabanlarda tabanı hafifçe pürüzlendirmek ya da kaydırmaz bant kullanmak düşmeyi önleyebilir.

## Renk ve uyum

Ten rengi, metalik ve nötr tonlar çoğu kıyafete uyar. Renkli ayakkabı seçilecekse çanta ya da bir aksesuarla tekrar etmek uyumlu bir görünüm verir.

## Çocuklar için

Küçük davetliler için kaydırmaz tabanlı, rahat ve ayağı saran ayakkabılar seçin. Çocuklar düğünde çok koşar; yeni ve sert ayakkabılar kısa sürede şikâyete yol açar.`,
    faq: [
      { q: "Kır düğününe topuklu giyilir mi?", a: "İnce topuk çime gömüleceği için zorlayıcıdır. Dolgu taban, kalın topuk ya da şık düz ayakkabılar kır düğününde daha rahattır." },
      { q: "Düğünde ayağım ağrırsa ne yapabilirim?", a: "Çantanızda katlanabilir düz bir ayakkabı bulundurmak ve ayakkabıyı önceden evde alıştırmak en etkili çözümlerdir." },
      { q: "Erkek davetli düğüne spor ayakkabı giyebilir mi?", a: "Kıyafet koduna bağlıdır. Resmi bir düğünde klasik ayakkabı beklenir; rahat bir kır düğününde şık spor modeller uygun olabilir." },
    ],
    services: [
      { label: "Abiye", href: "/kategori/abiye" },
      { label: "Damatlık", href: "/kategori/damatlik" },
    ],
    related: ["dugune-ne-giyilir", "kir-dugunune-ne-giyilir", "gelin-ayakkabisi-secimi", "dugun-kiyafet-kodu"],
  },
  {
    slug: "davetli-makyaji-ve-sac",
    title: "Düğün Davetlisi Makyajı ve Saçı: Gelini Gölgelemeden Şık",
    metaTitle: "Düğüne Giderken Makyaj ve Saç Nasıl Olmalı?",
    description: "Düğüne davetli olarak giderken makyaj ve saç nasıl olmalı? Kalıcılık, mekâna ve saate göre makyaj, kuaför randevusu, kendin yap saç modelleri ve çantada bulunacak rötuş ürünleri.",
    audience: "cift",
    topic: "guzellik",
    keywords: ["düğün davetli makyajı", "düğüne giderken makyaj", "düğün için saç modeli", "davetli saç modeli", "abiye makyajı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Davetli olarak düğüne giderken uzun süre kalıcı, şık ve uyumlu makyaj ve saç.",
    body: `Düğünde gelin ışıldar, davetliler ise ona eşlik eder. Davetli makyajı ve saçında amaç, kendinizi şık hissetmek, fotoğraflarda iyi görünmek ve saatlerce süren bir gecede dağılmayan bir görünüm elde etmektir.

## Saate ve mekâna göre makyaj

Gündüz nikâhları ve kır düğünlerinde daha hafif ve doğal tonlar, gece düğünlerinde ise daha belirgin göz makyajı ve koyu dudak renkleri uyumlu durur. Dış mekânda gün ışığı makyajı olduğundan daha ağır gösterebilir. Kapalı salonlarda flaşlı fotoğraf çekileceğini düşünerek çok parlak ve ışıltılı ürünleri dengeli kullanmak iyi olur.

## Kalıcılık

Nemlendirilmiş ve hazırlanmış bir cilt, makyajın uzun süre kalmasını sağlar. Makyaj bazı, suya dayanıklı maskara ve sabitleyici sprey dans ve sıcak salonlarda yardımcı olur. Duygusal anlarda gözyaşına karşı maskarayı alt kirpiklerde hafif tutmak akan izleri azaltır.

## Kuaför randevusu

Düğün sezonunda kuaförler yoğun olur. Randevuyu birkaç hafta önceden alın ve düğün saatini, kıyafetinizi ve istediğiniz modeli önceden konuşun. Elbisenizin fotoğrafını götürmek kuaföre yön verir. Gelin tarafının yakınıysanız gelinle aynı kuaföre gidip gitmeyeceğinizi önceden planlayın.

## Kendin yap saç modelleri

Düşük topuz, yan örgü, yarım toplama ve dalgalı açık saç, evde de uygulanabilecek şık modellerdir. Uzun saçta gece boyunca dağılmaması için toplama modeller daha kalıcıdır. Saç spreyi ve birkaç toka ile yapılan basit bir model, iyi bir aksesuarla birleşince çok şık durur.

## Gelini gölgelememek

Gelin başını andıran tül, taç ve beyaz çiçekli büyük saç aksesuarlarından kaçının. Çok iddialı bir makyaj yapmak serbesttir, ancak gelinin kıyafetini ve tarzını hatırlatan beyaz tonlardan uzak durmak nezakettir.

## Çantadaki rötuş seti

Ruj, kompakt pudra, kâğıt mendil, birkaç toka ve küçük bir ayna gece boyunca rötuş için yeterlidir. Yağlanan ciltler için yağ emici kâğıtlar da işe yarar.

## Erkek davetliler için

Erkek davetlilerde saç kesimini düğünden birkaç gün önce yaptırmak, doğal bir görünüm sağlar. Sakal düzeltme ve cilt bakımı da fotoğraflarda fark yaratır.`,
    faq: [
      { q: "Davetli olarak kuaföre gitmek gerekli mi?", a: "Zorunlu değildir. Basit bir toplama ya da dalga evde de yapılabilir; kuaföre gidecekseniz sezon yoğunluğu nedeniyle erken randevu alın." },
      { q: "Düğünde makyajın akmaması için ne yapılır?", a: "Cildi hazırlamak, makyaj bazı, suya dayanıklı maskara ve sabitleyici sprey kullanmak kalıcılığı artırır." },
      { q: "Davetli saçında taç takılır mı?", a: "Gelin başını andıran taç, tül ve beyaz büyük aksesuarlardan kaçınmak nezakettir." },
    ],
    services: [
      { label: "Kuaför", href: "/kategori/kuafor" },
      { label: "Makyaj", href: "/kategori/makyaj" },
    ],
    related: ["dugune-ne-giyilir", "gelin-ve-damat-annesi-makyaj-ve-sac", "kina-gecesi-makyaj-ve-sac", "dugune-hangi-renk-giyilmez"],
  },
  {
    slug: "dugune-canta-ve-aksesuar",
    title: "Düğüne Çanta ve Aksesuar Seçimi: Davetli Kombin Rehberi",
    metaTitle: "Düğüne Hangi Çanta ve Aksesuar? Davetli Rehberi",
    description: "Düğüne giderken hangi çanta ve aksesuar seçilir? Portföy ve el çantası, takı uyumu, şal ve bolero, saat, kravat ve mendil gibi erkek aksesuarları ile çantada bulunması gerekenler.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["düğün çantası", "abiye çanta", "düğün aksesuarları", "abiye takı seçimi", "erkek davetli aksesuar"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Davetli kombininizi tamamlayan çanta, takı ve aksesuarları doğru seçmek.",
    body: `Bir abiye ya da takım elbise ne kadar şık olursa olsun, kombini tamamlayan ayrıntılar çanta ve aksesuarlardır. Doğru seçilmiş birkaç parça, sade bir kıyafeti bile özel bir geceye hazır hale getirir.

## Çanta seçimi

Düğünlerde küçük portföy ya da zincir askılı mini çantalar tercih edilir. Gece boyu elinizde taşıyacağınız, dans ederken masaya bırakabileceğiniz kadar küçük ama telefon, ruj ve anahtarın sığacağı büyüklükte bir çanta idealdir. Büyük günlük çantalar abiye görünümünü bozar. Çantanın rengi ayakkabıyla aynı olmak zorunda değildir; metalik ve nötr tonlar çoğu kıyafete uyar.

## Takı uyumu

Yakası işlemeli ya da taşlı bir elbisede kolyeyi sade tutmak veya hiç takmamak dengeyi korur. Sade bir elbisede ise iddialı bir kolye ya da küpe öne çıkabilir. Genel kural, tek bir odak noktası seçmektir: ya küpe, ya kolye, ya da bileklik öne çıksın. Altın ve gümüş tonlarını karıştırmak artık sık görülse de kombinde bir tutarlılık olması iyi sonuç verir.

## Şal, bolero ve ceket

Mevsim geçişlerinde ve klimalı salonlarda omuzları örtecek bir şal ya da bolero işe yarar. Dini nikâh ya da kutsal mekânlarda yapılan törenlerde omuzların ve kolların kapalı olması beklenebilir; bu durumda şal pratik bir çözümdür.

## Saç aksesuarları

Toka, taşlı tarak ve saç bandı davetli kombinini tamamlayabilir. Ancak gelin başını andıran tül, taç ve beyaz çiçekli büyük parçalardan kaçınmak nezakettir.

## Erkek davetli aksesuarları

Kravat ya da papyon, cep mendili, kol düğmesi ve saat erkek kombinini tamamlar. Kravatın rengini gömlek ve takımla uyumlu seçin; cep mendilinin kravatla birebir aynı kumaştan olması gerekmez, uyumlu bir ton yeterlidir. Kemer ve ayakkabının aynı renk ailesinden olması toplu bir görünüm verir.

## Çantada bulunması gerekenler

Telefon, anahtar, küçük bir cüzdan ya da kartlık, ruj, kâğıt mendil, birkaç toka, yara bandı ve takı ya da para takacaksanız onu koyacağınız küçük bir zarf yeterlidir. Gece geç saatlere uzayacaksa telefonun şarjını önceden doldurmayı unutmayın.`,
    faq: [
      { q: "Düğüne hangi çanta götürülür?", a: "Telefon, ruj ve anahtarın sığacağı küçük bir portföy ya da mini zincir askılı çanta abiye kombinine en uygun seçimdir." },
      { q: "İşlemeli elbiseyle kolye takılır mı?", a: "Yakası işlemeli ya da taşlı elbiselerde kolyeyi sade tutmak ya da küpe ile yetinmek dengeyi korur." },
      { q: "Erkek davetli için hangi aksesuarlar gerekir?", a: "Kravat ya da papyon, cep mendili, saat ve uyumlu kemer ile ayakkabı erkek kombinini tamamlar." },
    ],
    services: [
      { label: "Takı", href: "/kategori/taki" },
      { label: "Abiye", href: "/kategori/abiye" },
    ],
    related: ["dugune-ne-giyilir", "dugune-hangi-ayakkabi-giyilir", "damat-aksesuarlari", "dugunde-ne-takilir"],
  },
  {
    slug: "sahil-ve-tekne-dugunune-ne-giyilir",
    title: "Sahil ve Tekne Düğününe Ne Giyilir? Davetli Kıyafeti",
    metaTitle: "Sahil ve Tekne Düğününe Ne Giyilir? Kıyafet Önerileri",
    description: "Sahil ve tekne düğününe ne giyilir? Rüzgâr ve güneşe uygun kumaş, uzunluk, ayakkabı ve sandalet, erkek davetliler için keten ve açık tonlar, akşam serinliği için katmanlama.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["sahil düğününe ne giyilir", "tekne düğünü kıyafeti", "plaj düğünü elbise", "deniz kenarı düğün kıyafeti", "keten takım düğün"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Deniz kenarında ya da teknede yapılan düğünler için rahat ve uygun davetli kıyafetleri.",
    body: `Sahil ve tekne düğünleri ferah ve keyifli olur, ama rüzgâr, güneş, kum ve dalga gibi koşullar kıyafet seçimini doğrudan etkiler. Salon düğünü için ideal olan bir abiye, deniz kenarında rahatsız edici olabilir.

## Davetiyeye ve ev sahibine bakın

Sahil düğünü resmi bir otel plajında akşam yapılıyorsa daha şık bir kıyafet, gündüz rahat bir kumsal kutlamasıysa daha hafif bir kıyafet beklenir. Kıyafet kodu yazmıyorsa çiftten ya da yakınlarından mekânın zeminini ve kutlamanın ne kadar resmi olduğunu sormak en kolay yoldur.

## Kumaş ve uzunluk

Keten, pamuk, şifon ve hafif krep gibi nefes alan kumaşlar sıcak havada rahat eder. Rüzgârda havalanan çok kısa ve çok hafif etekler yerine midi boy ya da biraz daha ağır dökümlü kumaşlar tercih edilebilir. Yerlere kadar uzun elbiseler kumda ve tekne merdivenlerinde zorluk çıkarabilir; bilek boyu bir model iki dünyanın arasında iyi bir denge kurar.

## Renk

Açık, pastel ve canlı yaz renkleri deniz kenarında çok yakışır. Yine de beyaz ve gelinliğe yakın krem tonlar davetliler için kaçınılması gereken renklerdir. Çok koyu renkler güneşte ısıyı daha çok tutabilir.

## Ayakkabı

Kumda ince topuk kullanılmaz. Şık sandaletler, dolgu tabanlar ya da çıkarıp elde taşınabilecek hafif ayakkabılar uygundur. Teknede kaygan zemin olabileceği için kaydırmaz tabanlı ayakkabı seçmek güvenliği artırır; bazı teknelerde güverteye topukla çıkılması istenmeyebilir.

## Erkek davetliler

Keten takım, açık renk pantolon ve gömlek, keten ceket ya da kravatsız şık bir kombin sahil düğünlerinde yaygındır. Akşam ve resmi bir kutlamada açık tonlu bir takım elbise uygundur. Ayakkabıda loafer ya da süet modeller kumda ve teknede klasik ayakkabıdan daha pratiktir.

## Akşam serinliği ve rüzgâr

Deniz kenarında güneş battıktan sonra hava hızla serinleyebilir. İnce bir şal, hırka ya da ceket götürmek akıllıcadır. Rüzgârda dağılmayacak toplu saç modelleri ve hafif makyaj da daha kalıcı olur.

## Güneş ve deniz tutması

Gündüz düğünlerinde güneş gözlüğü, şapka ve güneş kremi unutulmamalı. Teknede deniz tutmasına yatkınsanız önceden önlem almayı düşünün ve çok sıkı kıyafetlerden kaçının.`,
    faq: [
      { q: "Sahil düğününe uzun elbise giyilir mi?", a: "Giyilebilir, ancak yerlere kadar uzun etekler kumda zorlar. Bilek boyu ya da midi elbiseler daha pratiktir." },
      { q: "Tekne düğününe hangi ayakkabı giyilir?", a: "Kaydırmaz tabanlı, düz ya da alçak topuklu ayakkabılar güvenlidir. Bazı teknelerde güverteye ince topukla çıkılması istenmeyebilir." },
      { q: "Erkek davetli sahil düğününde kravat takmalı mı?", a: "Kutlamanın resmiyetine bağlıdır. Rahat gündüz kutlamalarında kravatsız keten kombinler yaygındır; resmi akşam düğünlerinde takım ve kravat tercih edilebilir." },
    ],
    services: ABIYE,
    related: ["sahil-dugunu-rehberi", "tekne-dugunu-rehberi", "yaz-dugunune-ne-giyilir", "dugune-hangi-ayakkabi-giyilir"],
  },
  {
    slug: "dugune-erkek-davetli-ne-giyer",
    title: "Düğüne Erkek Davetli Ne Giyer? Takım, Gömlek ve Kravat",
    metaTitle: "Erkek Davetli Düğüne Ne Giyer? Kombin Rehberi",
    description: "Erkek davetli düğüne ne giyer? Kıyafet koduna göre takım elbise, ceket ve pantolon, gömlek ve kravat uyumu, mevsime göre kumaş, nikâh ve kına kombinleri ve sık hatalar.",
    audience: "damat",
    topic: "gelinlik",
    keywords: ["erkek düğün kıyafeti", "düğüne takım elbise", "erkek davetli kombin", "düğüne kravat", "nikaha erkek ne giyer"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Erkek davetliler için düğün, nikâh ve kınada kıyafet koduna uygun kombinler.",
    body: `Erkek davetliler için düğün kıyafeti çoğu zaman bir takım elbiseye indirgenir, ama kıyafet kodu, mevsim ve mekân doğru seçimi değiştirir. Biraz özen, aynı takımı bile çok daha şık gösterebilir.

## Kıyafet koduna göre seçim

Davetiyede smokin ya da resmi kıyafet yazıyorsa koyu renk takım elbise ya da smokin beklenir. Şık veya kokteyl kıyafet yazıyorsa koyu ya da orta tonlarda bir takım elbise uygundur. Rahat ya da kır düğünü yazıyorsa ceket ve kumaş pantolon kombinleri, bazen kravatsız şık bir görünüm yeterlidir. Kıyafet kodu yazmıyorsa düğünün yapıldığı mekâna ve saate bakın; akşam salon düğünlerinde takım elbise en güvenli seçimdir.

## Renk

Lacivert, antrasit ve gri tonlar çoğu düğün için uygundur ve gelecekte başka davetlerde de kullanılabilir. Yaz ve gündüz düğünlerinde açık gri, bej ve açık mavi tonlar ferah durur. Damat ve sağdıçlarla karıştırılacak kadar benzer bir kıyafetten kaçınmak, özellikle yakın aile için nazik bir ayrıntıdır.

## Gömlek ve kravat

Beyaz ve açık mavi gömlekler her takımla uyumludur. Kravatın genişliği ceketin yakası ile orantılı olmalı ve ucu kemer tokasına yakın bitmelidir. Papyon daha resmi ve eğlenceli bir alternatiftir. Desenli kravat seçiyorsanız gömleği sade tutmak dengeyi korur.

## Kalıp ve terzi

Takımın omuzdan oturması en önemli noktadır; omuz sonradan ayarlanması zor bir bölgedir. Pantolon boyu ve ceket kolu ise terzide kolayca ayarlanabilir. Gömlek kolunun ceket kolunun altından biraz görünmesi klasik bir ayrıntıdır.

## Mevsime göre kumaş

Yazın keten karışımlı ve hafif yün kumaşlar, kışın daha kalın yün ve flanel kumaşlar rahat eder. Kış düğünlerinde şık bir palto, takım elbisenin üzerine giyilen mont veya şişme yeleğe göre çok daha uyumlu durur.

## Nikâh ve kına için

Gündüz nikâhlarında ceket ve pantolon kombini, hatta kravatsız şık bir görünüm uygundur. Kına gecelerinde erkek davetlinin kıyafeti genellikle daha rahattır; ancak aile kınasında şık bir gömlek ve kumaş pantolon iyi bir tercih olur.

## Sık yapılan hatalar

Ütüsüz gömlek, boyasız ayakkabı, kemer ile ayakkabı renginin uyumsuzluğu, çok uzun pantolon paçası ve ceketin alt düğmesinin iliklenmesi en sık görülen hatalardır. Ceketin alt düğmesi genellikle açık bırakılır.`,
    faq: [
      { q: "Erkek davetli düğüne takım elbise giymek zorunda mı?", a: "Kıyafet koduna bağlıdır. Akşam salon düğünlerinde takım elbise en güvenli seçimdir; rahat ya da kır düğünlerinde ceket ve pantolon kombinleri de uygundur." },
      { q: "Düğüne hangi renk takım giyilir?", a: "Lacivert, antrasit ve gri çoğu düğüne uygundur. Yaz ve gündüz düğünlerinde açık tonlar da tercih edilebilir." },
      { q: "Ceketin hangi düğmesi iliklenir?", a: "İki düğmeli cekette genellikle yalnızca üst düğme iliklenir, alt düğme açık bırakılır. Otururken ceketin düğmesini açmak da yaygındır." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["dugune-ne-giyilir", "dugun-kiyafet-kodu", "damat-aksesuarlari", "sagdic-kiyafeti"],
  },
  {
    slug: "otel-dugunune-ne-giyilir",
    title: "Otel Düğününe Ne Giyilir? Akşam ve Balo Salonu Şıklığı",
    metaTitle: "Otel Düğününe Ne Giyilir? Davetli Kıyafet Rehberi",
    description: "Otel düğününe ne giyilir? Balo salonu ve akşam düğünleri için uzun abiye, kokteyl elbise, takım elbise, smokin, renk seçimi ve konaklamalı düğün hazırlığı.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["otel düğününe ne giyilir", "balo salonu abiye", "akşam düğünü kıyafeti", "uzun abiye düğün", "otel düğünü davetli"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Otel balo salonunda yapılan akşam düğünlerine uygun davetli kıyafetleri.",
    body: `Otel düğünleri çoğu zaman akşam saatlerinde, balo salonunda ve daha resmi bir atmosferde yapılır. Bu yüzden davetlilerden genellikle salon düğünlerine göre biraz daha şık bir kıyafet beklenir.

## Kıyafet kodunu okuyun

Davetiyede resmi ya da gece kıyafeti yazıyorsa kadınlar için uzun abiye, erkekler için koyu renk takım elbise ya da smokin uygundur. Kokteyl ya da şık kıyafet yazıyorsa diz altı ve midi boy elbiseler ile takım elbise tercih edilebilir. Yazmıyorsa otelin türüne ve düğün saatine bakmak iyi bir ipucudur; akşam ve balo salonu, daha resmi bir seçim yapmak için yeterli bir sinyaldir.

## Kadın davetliler

Uzun abiyeler otel düğünlerinin en klasik seçimidir. Saten, krep ve kadife gibi duruşu olan kumaşlar balo salonu ışıklarında şık görünür. Kokteyl elbise tercih edenler için kaliteli kumaş ve iyi bir kalıp, boydan daha önemlidir. Payet ve taş kullanımında dengeyi gözetin; ağır işlemeli bir elbisede takı ve aksesuarı sade tutun.

## Erkek davetliler

Koyu lacivert, antrasit ve siyah takım elbiseler otel düğünlerine uygundur. Smokin, davetiyede belirtildiyse ya da yakın aile ve sağdıç gibi bir rolünüz varsa tercih edilebilir. Gömlek ve kravatın kalitesi, salon ışıklarında ve yakın fotoğraflarda fark edilir.

## Renk

Akşam düğünlerinde koyu ve zengin tonlar, bordo, zümrüt, lacivert ve siyah sık tercih edilir. Pastel ve açık tonlar da özellikle bahar ve yaz düğünlerinde şık durur. Beyaz ve krem tonlarından kaçınmak ise her düğünde geçerli bir nezaket kuralıdır.

## Konaklamalı düğünler

Şehir dışında yapılan otel düğünlerinde çoğu zaman bir ya da iki gece konaklanır. Düğün kıyafetinizi kırışmaması için askılı bir kılıfta taşıyın. Ertesi gün brunch ya da veda kahvaltısı varsa daha rahat ama şık bir kombin, havuz ya da spa için de uygun kıyafetler alın. Kıyafeti otel odasında asıp buharlı ütüyle tazelemek kırışıklıkları giderir.

## Ayakkabı ve palto

Otel balo salonları genellikle düz ve rahat zeminlidir, ince topuklu ayakkabılar kullanılabilir. Kış aylarında abiyenin üzerine giyeceğiniz şık bir palto ya da kaban, vestiyere bırakılsa da giriş fotoğraflarında görünür.

## Son kontrol

Davetiyedeki saati, salon adını ve otopark ya da vale bilgisini önceden kontrol edin. Otel düğünlerinde karşılama kokteyli tören saatinden önce başlayabilir.`,
    faq: [
      { q: "Otel düğününe kısa elbise giyilir mi?", a: "Kokteyl kıyafeti belirtilmişse diz altı ve midi boy elbiseler uygundur. Resmi ya da gece kıyafeti istenmişse uzun abiye daha doğru bir seçimdir." },
      { q: "Erkekler otel düğününe smokin giymeli mi?", a: "Davetiyede belirtilmediyse koyu renk takım elbise yeterlidir. Smokin genellikle resmi kod belirtildiğinde ya da yakın aile ve sağdıçlar için tercih edilir." },
      { q: "Konaklamalı düğünde kıyafet nasıl taşınır?", a: "Askılı bir kıyafet kılıfı kırışmayı azaltır. Otel odasında asıp buharlı ütüyle tazelemek kalan kırışıklıkları giderir." },
    ],
    services: ABIYE,
    related: ["otel-dugunu-rehberi", "dugun-kiyafet-kodu", "dugune-ne-giyilir", "dugune-erkek-davetli-ne-giyer"],
  },
];
