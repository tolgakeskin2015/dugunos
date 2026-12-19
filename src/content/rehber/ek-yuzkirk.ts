import type { Guide } from "./types";

/** 140. dalga: takı ve taşlar — renkli taşlı yüzük, platin alyans, inci, gelin kolyesi, pırlanta yüzük modelleri, pırlanta alternatifleri, gelin bilekliği, kişiye özel yüzük. */
const D = "2026-12-19";

const NOT_TAKI = "> **Not:** Taş kalitesi, metal ayarı ve işçilik ürüne ve üreticiye göre değişir. Satın alırken faturayı, varsa taş sertifikasını ve ayar damgasını kontrol edin; iade, değişim ve servis koşullarını kuyumcudan yazılı olarak isteyin.";

const KUYUMCU = [
  { label: "Kuyumcu", href: "/kategori/kuyumcu" },
  { label: "Alyans", href: "/kategori/alyans" },
];
const TAKI = [
  { label: "Takı", href: "/kategori/taki" },
  { label: "Kuyumcu", href: "/kategori/kuyumcu" },
];

export const EK_YUZKIRK: Guide[] = [
  {
    slug: "renkli-tasli-nisan-yuzugu",
    title: "Renkli Taşlı Nişan Yüzüğü: Zümrüt, Safir ve Yakut Rehberi",
    metaTitle: "Zümrüt, Safir ve Yakut Nişan Yüzüğü Seçim Rehberi",
    description: "Renkli taşlı nişan yüzüğü seçerken zümrüt, safir ve yakutun özellikleri, sertlik ve günlük kullanım, renk ve berraklık, işlem görmüş taşlar, montür ve bakım önerileri.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["renkli taşlı nişan yüzüğü", "zümrüt yüzük", "safir yüzük", "yakut yüzük", "renkli taş tektaş"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Pırlanta yerine ya da yanında renkli bir taş düşünen çiftler için seçim rehberi.",
    body: `Nişan yüzüğü denince akla ilk pırlanta gelse de, renkli taşlar kişisel ve dikkat çekici bir seçim arayan çiftler arasında giderek daha çok tercih ediliyor. Zümrüt, safir ve yakut, en bilinen değerli renkli taşlardır ve her birinin kendine özgü güzelliği ve bakım ihtiyacı vardır.

## Sertlik ve günlük kullanım

Nişan yüzüğü her gün takılan bir takıdır, bu yüzden taşın çizilmeye ve darbeye karşı dayanıklılığı önemlidir. Safir ve yakut aynı mineral ailesinden gelir ve oldukça sert taşlardır; günlük kullanıma uygundur. Zümrüt ise doğal yapısındaki iç kusurlar nedeniyle darbeye daha hassastır. Zümrüt seçen çiftlerin taşı koruyan bir montür tercih etmesi ve yüzüğü ağır işlerde çıkarması önerilir.

## Zümrüt

Yeşilin canlı tonlarıyla tanınır. Zümrütlerde doğal iç oluşumlar yaygındır ve bu taşın karakterinin bir parçası kabul edilir. Renk, zümrütte en belirleyici değer ölçüsüdür. Köşeleri kesilmiş dikdörtgen formdaki "zümrüt kesim", taşı korumak için de tercih edilen klasik bir kesimdir.

## Safir

Mavi safir en bilinenidir, ancak pembe, sarı, yeşil ve renksiz safirler de bulunur. Sertliği sayesinde nişan yüzükleri için çok uygun bir seçimdir. Mavi safir, beyaz altın ve platinle soğuk ve zarif, sarı altınla ise daha sıcak bir görünüm verir.

## Yakut

Kırmızı tonlarıyla tutkulu ve güçlü bir görünüm sunar. Safir kadar dayanıklıdır. Renk tonunun canlılığı ve doygunluğu yakutun en önemli kalite ölçüsüdür.

## İşlem görmüş taşlar

Renkli taşların birçoğu, rengini ya da berraklığını iyileştirmek için ısıl işlem ya da yağlama gibi işlemlerden geçebilir. Bu yaygın bir uygulamadır, ancak taşın değerini ve bakımını etkiler. Kuyumcuya taşın doğal mı, laboratuvarda mı üretildiğini ve herhangi bir işlem görüp görmediğini sorun; bunu belgeleyen bir sertifika isteyin.

## Montür ve tasarım

Renkli taşı küçük pırlantalarla çevreleyen halo tasarımlar taşı daha büyük ve parlak gösterir. Yanlarında iki küçük taş bulunan üç taşlı modeller klasik ve dengeli bir görünüm sunar. Tırnaklı yuvalar ışığı daha çok alırken, taşı çepeçevre saran yuvalar daha fazla koruma sağlar.

## Bakım

Ilık su ve yumuşak bir fırçayla düzenli temizlik çoğu taş için yeterlidir. Zümrüt gibi hassas taşlarda ultrasonik temizleyici ve sert kimyasallar zarar verebilir; temizlik yöntemini kuyumcunuza danışın.

${NOT_TAKI}`,
    faq: [
      { q: "Zümrüt nişan yüzüğü her gün takılır mı?", a: "Takılabilir, ancak zümrüt darbeye daha hassastır. Koruyucu bir montür seçmek ve ağır işlerde yüzüğü çıkarmak önerilir." },
      { q: "Safir mi yakut mu daha dayanıklı?", a: "İkisi aynı mineral ailesindendir ve benzer şekilde dayanıklıdır; ikisi de günlük kullanıma uygundur." },
      { q: "Renkli taşta sertifika gerekli mi?", a: "Taşın doğal olup olmadığını ve işlem görüp görmediğini belgelediği için sertifika istemek önerilir." },
    ],
    services: KUYUMCU,
    related: ["tek-tas-yuzuk-secimi", "soz-yuzugu-ve-nisan-yuzugu", "pirlanta-secimi", "kuyumcuya-sorulacak-sorular"],
  },
  {
    slug: "platin-alyans",
    title: "Platin Alyans: Altından Farkı, Artıları ve Dikkat Edilecekler",
    metaTitle: "Platin Alyans mı Altın Alyans mı? Farkları ve Seçim",
    description: "Platin alyans nedir, altından farkı ne? Renk, dayanıklılık, ağırlık, alerji, bakım ve çizik oluşumu açısından platin ile beyaz altın karşılaştırması ve alırken dikkat edilecekler.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["platin alyans", "platin mi altın mı", "platin yüzük", "platin beyaz altın farkı", "platin alyans bakımı"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Platin alyans düşünen çiftler için altınla karşılaştırma ve seçim rehberi.",
    body: `Alyans seçiminde metal, model kadar önemli bir karardır. Türkiye'de alyansların büyük çoğunluğu altından yapılsa da platin, özellikle beyaz tonları sevenler için düşünülen bir alternatiftir. Karar vermeden önce iki metalin farklarını bilmek gerekir.

## Platin nedir?

Platin, doğal olarak beyaz renkli, yoğun ve dayanıklı bir değerli metaldir. Takılarda genellikle yüksek saflıkta kullanılır. Doğal rengi beyaz olduğu için kaplama gerektirmez ve rengi zamanla sararmaz.

## Beyaz altınla farkı

Beyaz altın, sarı altının başka metallerle karıştırılmasıyla elde edilir ve çoğu zaman parlak beyaz görünüm için rodyum kaplanır. Bu kaplama zamanla aşınabilir ve yüzük hafif sarımsı bir ton alabilir; yeniden kaplama ile eski haline döner. Platin ise kaplamasız beyazdır, bu yüzden böyle bir bakıma ihtiyaç duymaz.

## Ağırlık ve his

Platin altından daha yoğun bir metaldir. Aynı modeldeki platin alyans, altın alyansa göre elde daha ağır ve dolgun hissedilir. Bazı kişiler bu ağırlığı sağlam ve değerli bir his olarak sever, bazıları ise hafif yüzükleri tercih eder. Mağazada iki metali de takıp denemek en iyi yoldur.

## Çizik ve yüzey

Platin de çizilir, ancak çizildiğinde metal kaybı yerine metal yer değiştirir ve zamanla yüzeyde "patina" denen mat bir doku oluşur. Bazı çiftler bu dokuyu sever, bazıları ise periyodik parlatma yaptırır.

## Alerji

Platin, hipoalerjenik özelliğiyle bilinir ve hassas cilde sahip kişiler için iyi bir seçenek olabilir. Beyaz altın alaşımlarında bazen nikel bulunabilir; metal alerjiniz varsa kuyumcuya alaşımın içeriğini sorun.

## Fiyat ve bulunabilirlik

Platin alyanslar genellikle benzer modeldeki altın alyanslardan daha pahalıdır ve her kuyumcuda çeşit bulunmayabilir. Platinle çalışan bir kuyumcuyla, ileride ölçü değişikliği ve onarım imkânını da konuşun; platin işçiliği farklı ekipman ve deneyim gerektirir.

## Diğer takılarla uyum

Tektaş ve alyansın aynı metalden olması, birlikte takıldığında renk farkını ve iki metalin birbirini aşındırmasını önler. Platin tektaşla beyaz altın alyans kombinlerinde renk tonunun zamanla farklılaşabileceğini göz önünde bulundurun.

${NOT_TAKI}`,
    faq: [
      { q: "Platin alyans sararır mı?", a: "Hayır. Platin doğal olarak beyazdır ve kaplama gerektirmez; rengi zamanla sararmaz." },
      { q: "Platin altından daha mı dayanıklı?", a: "Platin yoğun ve dayanıklı bir metaldir. Çizilir ama metal kaybı daha azdır; yüzeyde zamanla mat bir doku oluşur." },
      { q: "Platin alyans alerji yapar mı?", a: "Platin hipoalerjenik özelliğiyle bilinir. Metal alerjiniz varsa satın almadan önce alaşım içeriğini kuyumcuya sorun." },
    ],
    services: KUYUMCU,
    related: ["beyaz-altin-mi-sari-altin-mi", "alyans-secimi-rehberi", "alyans-modelleri", "altin-ayarlari"],
  },
  {
    slug: "inci-gelin-takilari",
    title: "İnci Gelin Takıları: Küpe, Kolye ve Saç Aksesuarı Rehberi",
    metaTitle: "İnci Gelin Takıları: Doğru Seçim ve Kombin Önerileri",
    description: "İnci gelin takıları nasıl seçilir? Doğal, kültür ve imitasyon inci farkı, renk ve parlaklık, gelinlik rengiyle uyum, inci küpe, kolye ve saç aksesuarı kombinleri ve inci bakımı.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["inci gelin takısı", "inci gelin küpesi", "inci kolye gelin", "inci saç aksesuarı", "gelinlik inci takı"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Zamansız bir gelin görünümü için inci takı seçimi ve kombin önerileri.",
    body: `İnci, gelin takılarında yüzyıllardır tercih edilen zamansız bir seçimdir. Yumuşak parıltısı hem klasik hem modern gelinliklerle uyum sağlar. Doğru inci takı, gelinliği gölgelemeden görünümü tamamlar.

## Doğal, kültür ve imitasyon inci

Doğal inciler, istiridye içinde kendiliğinden oluşan ve günümüzde oldukça nadir bulunan incilerdir. Takılarda en yaygın kullanılan kültür incileri, insan müdahalesiyle başlatılan ama yine istiridye içinde oluşan incilerdir. İmitasyon inciler ise cam, plastik ya da sedef tozundan üretilir. Bütçe, beklenti ve takıyı ileride ne sıklıkla kullanacağınız seçiminizi belirler; satın alırken incinin türünü açıkça sorun.

## Renk ve parlaklık

İnciler beyaz, krem, pembe, gümüş ve altın tonlarında olabilir. Bembeyaz bir gelinlikte beyaz ve gümüşi tonlar, fildişi ve krem gelinliklerde krem ve hafif pembe tonlar daha uyumludur. İncinin yüzeyindeki parlaklık ve ışığı yansıtma kalitesi, takının ne kadar canlı görüneceğini belirler.

## İnci küpe

Tek taş inci küpeler sade ve zarif bir seçimdir, özellikle topuz ve toplu saçlarda yüzü aydınlatır. Sallantılı inci küpeler daha gösterişli bir görünüm verir ve açık yaka gelinliklerle iyi uyum sağlar. Yüz şeklinize uygun küpe seçimi için ayrı rehberimize de bakabilirsiniz.

## İnci kolye

Kayık ve kalp yaka gelinliklerde tek sıra kısa inci kolye klasik bir görünüm sunar. Derin V yakalarda ince bir zincire bağlı tek inci zarif durur. Dantel yakalı ya da işlemeli gelinliklerde kolyeyi tamamen atlamak ve inci küpeyle yetinmek dengeyi korur.

## Saç aksesuarları

İnci tokalar, saç iğneleri ve incili taçlar hem gelin başında hem de duvak tutturma bölgesinde kullanılabilir. Saça serpiştirilmiş küçük inci iğneler, özellikle dalgalı ve yarım toplu saçlarda doğal bir parıltı yaratır.

## Diğer takılarla uyum

İnciyi pırlanta ya da gümüş tonlu taşlarla birleştirmek şık durur. Ancak çok sayıda farklı takıyı aynı anda kullanmak karmaşık bir görünüm yaratabilir; tek bir odak noktası seçmek en iyisidir.

## Bakım

İnci hassas bir malzemedir. Parfüm, saç spreyi ve makyaj ürünleri yüzeyine zarar verebilir; bu yüzden inci takıları hazırlığın en sonunda takın. Kullandıktan sonra yumuşak ve hafif nemli bir bezle silip diğer takılardan ayrı, yumuşak bir kese içinde saklayın.

${NOT_TAKI}`,
    faq: [
      { q: "İnci hangi gelinlik rengine uyar?", a: "Bembeyaz gelinliklerde beyaz ve gümüşi tonlar, fildişi ve krem gelinliklerde krem ve hafif pembe tonlar daha uyumludur." },
      { q: "İnci takı ne zaman takılmalı?", a: "Parfüm, saç spreyi ve makyaj inciye zarar verebileceği için hazırlığın en sonunda takılması önerilir." },
      { q: "Kültür incisi gerçek inci mi?", a: "Evet. Kültür incisi, oluşumu insan müdahalesiyle başlatılan ama istiridye içinde oluşan gerçek bir incidir." },
    ],
    services: TAKI,
    related: ["gelinlik-aksesuarlari", "yuz-sekline-gore-gelin-kupesi", "gelin-kolyesi-secimi", "duvak-ve-gelin-taci"],
  },
  {
    slug: "gelin-kolyesi-secimi",
    title: "Gelin Kolyesi Seçimi: Gelinlik Yakasına Göre Rehber",
    metaTitle: "Gelinlik Yakasına Göre Gelin Kolyesi Nasıl Seçilir?",
    description: "Gelin kolyesi nasıl seçilir? Straplez, kalp, V, kayık, halter ve dik yaka gelinliklere uygun kolye boyları ve modelleri, küpeyle denge ve kolyesiz gelin görünümü.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelin kolyesi", "gelinlik yakasına göre kolye", "straplez gelinlik kolye", "v yaka gelinlik kolye", "gelin takısı seçimi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinliğinizin yakasına en uygun kolyeyi ya da kolyesiz görünümü seçmek için rehber.",
    body: `Gelin kolyesi, gelinliğin yakasıyla birlikte düşünülmesi gereken bir parçadır. Doğru seçilen bir kolye boynu ve dekolteyi zarifçe tamamlar; yanlış seçilen bir kolye ise yakanın çizgisini bozabilir. Karar vermenin en iyi yolu, provaya kolye seçeneklerinizi götürüp gelinlikle birlikte denemektir.

## Straplez yaka

Omuzların ve köprücük kemiğinin açık olduğu straplez gelinlikler, kolye için en geniş seçenek alanını sunar. Boyna yakın oturan kısa kolyeler ya da gerdanlık tarzı modeller bu yakada çok şık durur. Yaka düz kesimliyse kolyenin kavisli formu güzel bir denge oluşturur.

## Kalp yaka

Kalp yakanın kavisli çizgisi, ortasında küçük bir sarkıt bulunan ince kolyelerle ya da yakanın kavsini takip eden kısa kolyelerle iyi uyum sağlar. Çok uzun kolyeler bu yakada çizgiyi bölebilir.

## V yaka

V yaka, dikey bir çizgi oluşturur. Bu çizgiyi takip eden, ucunda tek bir taş ya da damla sarkıt bulunan ince kolyeler zarif bir görünüm sunar. Sarkıtın V'nin derinliğinden biraz yukarıda bitmesi genellikle en dengeli sonucu verir.

## Kayık ve omuz açık yaka

Kayık yaka köprücük kemiği hizasında yatay bir çizgi oluşturur. Bu yakada kolyesiz bir görünüm ya da çok ince, kısa bir zincir tercih edilir. Odak noktasını küpeye vermek çoğu zaman daha iyi sonuç verir.

## Halter, dik yaka ve dantel yakalar

Boyun çevresini kapatan halter ve dik yakalarda kolye kullanılmaz; bunun yerine iddialı küpeler ve saç aksesuarları öne çıkar. İşlemeli ve dantel yakalarda da kolye, işlemeyle yarışarak karmaşık bir görünüm yaratabilir.

## Küpe ile denge

Genel kural, kolye ve küpeden birini öne çıkarmaktır. İddialı bir kolyeyle sade küpe, iddialı küpeyle sade ya da hiç kolye kullanmamak dengeli bir görünüm sağlar. Gelin başında taç ya da büyük bir saç aksesuarı varsa takıların genel olarak sade tutulması önerilir.

## Metal ve taş uyumu

Kolyenin metal rengini gelinliğin işlemeleri ve aksesuarlarıyla uyumlu seçin. Gümüş tonlu işlemelerde beyaz altın ya da gümüş, altın tonlu işlemelerde sarı altın daha uyumlu durur. Alyans ve tektaşla aynı tonda olması da bütünlük sağlar.

## Kolyesiz gelin

Birçok gelin, özellikle işlemeli ve dantel gelinliklerde kolye takmamayı tercih eder. Bu bir eksiklik değil, gelinliğin kendisini öne çıkaran bilinçli bir seçimdir.

${NOT_TAKI}`,
    faq: [
      { q: "Straplez gelinliğe hangi kolye takılır?", a: "Boyna yakın oturan kısa kolyeler ve gerdanlık tarzı modeller straplez gelinliklerde en uyumlu seçimlerdir." },
      { q: "V yaka gelinlikte kolye takılır mı?", a: "Takılabilir. V'nin çizgisini takip eden, ucunda tek bir taş ya da damla sarkıt olan ince kolyeler zarif bir görünüm sunar." },
      { q: "Gelinlikle kolye takmamak garip durur mu?", a: "Hayır. Özellikle işlemeli ve dantel yakalı gelinliklerde kolyesiz görünüm, gelinliği öne çıkaran bilinçli bir seçimdir." },
    ],
    services: TAKI,
    related: ["gelinlik-aksesuarlari", "yuz-sekline-gore-gelin-kupesi", "inci-gelin-takilari", "gelin-takilari-secimi"],
  },
  {
    slug: "yuzuk-buyutme-ve-kucultme",
    title: "Yüzük Büyütme ve Küçültme: Alyans ve Tektaş Ölçü Değişimi",
    metaTitle: "Yüzük Büyütme ve Küçültme: Ölçü Değişimi Rehberi",
    description: "Alyans ya da tektaş dar veya bol gelirse ne yapılır? Yüzük büyütme ve küçültme yöntemleri, hangi modellerde zor olduğu, taşlı ve tamtur yüzükler ve geçici çözümler.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["yüzük büyütme", "yüzük küçültme", "alyans ölçü değişimi", "tektaş ölçü değiştirme", "yüzük bol geliyor"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Dar ya da bol gelen alyans ve tektaşların ölçüsünü değiştirmek için bilmeniz gerekenler.",
    body: `Nişan yüzüğü sürpriz olarak alındığında ya da zamanla parmak ölçüsü değiştiğinde, yüzüğün dar ya da bol gelmesi sık karşılaşılan bir durumdur. Çoğu yüzüğün ölçüsü değiştirilebilir, ancak modele ve malzemeye göre yöntem ve zorluk farklıdır.

## Önce doğru ölçüyü belirleyin

Parmak ölçüsü gün içinde ve mevsime göre değişebilir. Sıcak havada ve akşam saatlerinde parmaklar biraz şişer, soğukta incelir. Ölçü değişikliğine karar vermeden önce yüzüğü farklı saatlerde birkaç gün takın. Kuyumcuda ölçü aldırırken de günün ortasında ve normal sıcaklıkta ölçüm yapılması daha doğru sonuç verir.

## Yüzük nasıl büyütülür?

Düz ve az taşlı yüzüklerde kuyumcu, yüzüğü germe yöntemiyle ya da yüzüğün alt kısmını kesip araya aynı ayarda metal ekleyerek büyütebilir. Küçük ölçü farklarında germe yeterli olabilir; büyük farklarda metal eklemek gerekir. Eklenen metalin ayarı ve rengi orijinal yüzükle aynı olmalıdır.

## Yüzük nasıl küçültülür?

Küçültme işleminde yüzüğün alt kısmından küçük bir parça çıkarılır ve uçlar birleştirilip lehimlenir. İşlem sonrası parlatma ile birleşim yeri genellikle belli olmaz. Çıkarılan metalin size iade edilip edilmeyeceğini kuyumcuya sorabilirsiniz.

## Hangi yüzüklerde zor?

Tamtur yüzüklerde taşlar yüzüğün tüm çevresinde bulunduğu için ölçü değişikliği çok zordur, hatta bazen mümkün değildir. Yarım tur ve beştaş modellerde taşların yuvaları gevşeyebileceği için dikkatli işçilik gerekir. Desenli, oyma ya da iç yazısı olan alyanslarda da desen ve yazının bozulmaması için işlem öncesi konuşma yapılmalıdır. Platin ve bazı alaşımlar farklı ekipman gerektirebilir.

## Geçici çözümler

Yüzük biraz bolsa, iç kısma takılan silikon ya da şeffaf ölçü daraltıcılar geçici bir çözüm sunar. Ancak bu yöntemler kalıcı değildir ve uzun süre kullanıldığında cilt tahrişine yol açabilir.

## Süre ve garanti

Ölçü değişikliği basit işlemlerde kısa sürede, taşlı modellerde daha uzun sürede tamamlanır. Nişan ya da düğün tarihine yakınsa kuyumcuya teslim tarihini önceden sorun. Yüzüğü aldığınız kuyumcunun ücretsiz ölçü değişikliği sunup sunmadığını öğrenin; başka bir atölyede yapılan işlemler garantiyi etkileyebilir.

## Kuyumcuya sorulacaklar

Hangi yöntemle değişiklik yapılacağını, taşların ve yuvaların kontrol edilip edilmeyeceğini, iç yazının korunup korunmayacağını ve işlem sonrası parlatma yapılıp yapılmayacağını sorun. İşlem öncesi ve sonrası yüzüğün fotoğrafını çekmek de iyi bir alışkanlıktır.

${NOT_TAKI}`,
    faq: [
      { q: "Her yüzüğün ölçüsü değiştirilebilir mi?", a: "Çoğu yüzüğün ölçüsü değiştirilebilir, ancak tamtur ve bazı taşlı modellerde işlem çok zor ya da mümkün olmayabilir." },
      { q: "Yüzük küçültülünce iz kalır mı?", a: "İşlem sonrası parlatma yapıldığında birleşim yeri genellikle belli olmaz." },
      { q: "Ölçü değişikliği garantiyi etkiler mi?", a: "Yüzüğü aldığınız yer dışında yapılan işlemler garantiyi etkileyebilir. Önce satıcı kuyumcuya danışın." },
    ],
    services: KUYUMCU,
    related: ["yuzuk-olcusu-nasil-ogrenilir", "nisan-yuzugu-modelleri", "alyans-ici-yazi-onerileri", "kuyumcuya-sorulacak-sorular"],
  },
  {
    slug: "pirlanta-alternatifleri",
    title: "Pırlanta Alternatifleri: Laboratuvar Elması, Moissanit, Zirkon",
    metaTitle: "Pırlanta Alternatifleri: Laboratuvar Elması ve Moissanit",
    description: "Pırlanta yerine ne alınır? Laboratuvar elması, moissanit, zirkon ve renkli taşların doğal pırlantadan farkları, dayanıklılık, görünüm, sertifika ve satın alırken sorulacak sorular.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["pırlanta alternatifleri", "laboratuvar elması", "moissanit yüzük", "zirkon yüzük", "lab grown pırlanta"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Doğal pırlanta yerine düşünülebilecek taşları ve aralarındaki farkları anlatan rehber.",
    body: `Nişan yüzüğü için doğal pırlanta tek seçenek değildir. Bütçe, etik tercihler ya da farklı bir görünüm arayışı nedeniyle birçok çift alternatif taşlara yöneliyor. Her alternatifin görünüm, dayanıklılık ve değer açısından farklı özellikleri vardır.

## Laboratuvar elması

Laboratuvar ortamında üretilen elmaslar, kimyasal ve fiziksel olarak doğal elmasla aynı yapıya sahiptir. Çıplak gözle doğal elmastan ayırt edilemez ve aynı sertliğe sahiptir. Fark, oluşum yeridir. Laboratuvar elmasları da sertifikalandırılabilir; sertifikada taşın laboratuvar üretimi olduğu belirtilir. Satın alırken bunun açıkça yazıldığından emin olun.

## Moissanit

Moissanit, elmastan farklı bir mineraldir ve bugün takılarda kullanılanların çoğu laboratuvarda üretilir. Çok sert ve dayanıklı bir taştır, günlük kullanıma uygundur. Işığı elmastan farklı yansıtır ve daha renkli, gökkuşağı benzeri bir parıltı verir. Bazı kişiler bu parıltıyı sever, bazıları ise elmasın beyaz ışıltısını tercih eder.

## Zirkon ve kübik zirkon

Doğal zirkon ile kübik zirkonya farklı taşlardır. Takılarda yaygın kullanılan kübik zirkonya, sentetik ve uygun fiyatlı bir taştır. Elmas ve moissanite göre daha yumuşaktır, zamanla çizilebilir ve parlaklığını kaybedebilir. Günlük takılan bir nişan yüzüğünden çok, geçici ya da tasarım denemesi amaçlı yüzüklerde tercih edilebilir.

## Beyaz safir

Renksiz safir, sert ve dayanıklı bir doğal taştır. Elmasa göre daha yumuşak ve daha az parıltılı bir görünümü vardır. Sade ve zarif bir görünüm arayanlar için bir seçenektir.

## Renkli taşlar

Zümrüt, safir ve yakut gibi renkli taşlar da pırlanta yerine tercih edilebilir. Bu taşlar için ayrı rehberimize göz atabilirsiniz.

## Değer ve ileride satış

Alternatif taşlar genellikle doğal pırlantaya göre daha uygun fiyatlıdır. Ancak ileride satış ya da takas değeri de farklıdır. Yüzüğü bir yatırım olarak mı, yoksa bir sevgi simgesi olarak mı düşündüğünüzü belirlemek kararınızı kolaylaştırır.

## Satın alırken sorulacak sorular

Taşın türünü, doğal mı laboratuvar üretimi mi olduğunu, varsa sertifikasını, metalin ayarını ve iade, değişim ve servis koşullarını sorun. Faturada taşın türünün açıkça yazmasını isteyin. Taşın türünü belirtmeyen satışlardan kaçının.

${NOT_TAKI}`,
    faq: [
      { q: "Laboratuvar elması gerçek elmas mı?", a: "Evet. Laboratuvar elması kimyasal ve fiziksel olarak doğal elmasla aynı yapıya sahiptir; fark yalnızca oluşum yeridir." },
      { q: "Moissanit pırlanta gibi görünür mü?", a: "Benzer görünür, ancak ışığı farklı yansıtır ve daha renkli bir parıltı verir. Uzmanlar ve özel cihazlar farkı ayırt edebilir." },
      { q: "Zirkon nişan yüzüğü için uygun mu?", a: "Kübik zirkonya daha yumuşaktır ve zamanla çizilebilir. Her gün takılacak bir nişan yüzüğü için daha dayanıklı taşlar tercih edilir." },
    ],
    services: KUYUMCU,
    related: ["tek-tas-yuzuk-secimi", "pirlanta-secimi", "renkli-tasli-nisan-yuzugu", "kuyumcuya-sorulacak-sorular"],
  },
  {
    slug: "gelin-bilekligi-secimi",
    title: "Gelin Bilekliği Seçimi: Gelinlikle Uyumlu Bileklik Rehberi",
    metaTitle: "Gelin Bilekliği Nasıl Seçilir? Gelinlikle Uyum Rehberi",
    description: "Gelin bilekliği nasıl seçilir? Kol boyuna göre bileklik, taşlı, incili ve ince zincir modeller, eldiven ve buketle uyum, kına ve nişan için bileklik önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelin bilekliği", "gelinlik bileklik", "taşlı gelin bilekliği", "incili bileklik", "nişan bilekliği"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinliğinizin kol boyuna ve tarzına uygun bileklik seçimi için öneriler.",
    body: `Bileklik, gelin takıları arasında çoğu zaman son düşünülen parçadır. Oysa buket tutarken, alyans takılırken ve dans ederken eller sürekli fotoğraf karelerindedir. Doğru seçilmiş bir bileklik, bu anlarda zarif bir ayrıntı oluşturur.

## Kol boyuna göre seçim

Kolsuz ve askılı gelinliklerde bilek tamamen açıktır ve bileklik için en geniş seçenek alanı vardır. İnce taşlı bir bileklik ya da zarif bir kelepçe bu gelinliklerde çok şık durur. Üç çeyrek kollu gelinliklerde bileğe yakın ince bir bileklik görünür kalır. Uzun dantel kollu gelinliklerde bileklik çoğu zaman kumaşa takılır ve görünmez; bu gelinliklerde bileklikten vazgeçmek daha pratiktir.

## Model seçenekleri

İnce zincirli ve tek sıra taşlı su yolu bileklikler sade ve zamansızdır. İncili bileklikler, inci küpe ve saç aksesuarlarıyla uyumlu bir bütünlük sağlar. Kelepçe tarzı bileklikler daha modern ve iddialı bir görünüm verir. Çiçek ya da yaprak motifli bileklikler romantik ve bohem gelinliklerle iyi uyum sağlar.

## Diğer takılarla denge

Kolye, küpe ve saç aksesuarıyla birlikte bileklik de takıyorsanız hepsinin aynı anda iddialı olmamasına dikkat edin. Bileklik, alyans ve tektaşla aynı metal tonunda olduğunda elde bütünlük oluşur. Gelinliğin işlemeleri gümüş tonluysa beyaz altın ya da gümüş, altın tonluysa sarı altın tercih edilebilir.

## Buket ve eldivenle uyum

Buket tutarken bileklik çiçeklerin ya da kurdelenin arasına takılabilir. Çok sallantılı modeller buketin sapına dolanabilir. Eldiven kullanılacaksa bileklik eldivenin üzerine mi altına mı takılacağı provada denenmelidir.

## Takı törenine dikkat

Düğünde altın ve takı töreni yapılacaksa, gelinin bileğine bilezik ya da takı takılabileceğini düşünerek kendi bilekliğinizi sade tutmak ya da tek bilekte kullanmak pratik olabilir.

## Kına ve nişan için

Kına gecesinde kına yakılacak elde bileklik kullanmamak gerekir; kına bilekliğe bulaşabilir. Nişanda ise bileklik, nişan elbisesinin kol boyuna göre gelinlikteki kurallarla aynı şekilde seçilebilir.

## Fotoğraflarda

Alyans takma ve el detay fotoğraflarında bilekliğin kilidinin bileğin altında kalması ve bilekliğin düzgün durması daha temiz bir görüntü verir. Fotoğrafçınız el detay çekimlerinde bilekliği de kadraja almak isteyebilir.

${NOT_TAKI}`,
    faq: [
      { q: "Uzun kollu gelinlikte bileklik takılır mı?", a: "Takılabilir, ancak kumaşa takılıp görünmeyebilir. Uzun dantel kollu gelinliklerde bileklikten vazgeçmek çoğu zaman daha pratiktir." },
      { q: "Gelin bilekliği hangi metalden olmalı?", a: "Alyans, tektaş ve gelinliğin işlemeleriyle aynı tonda olması en uyumlu sonucu verir." },
      { q: "Kına gecesinde bileklik takılır mı?", a: "Kına yakılacak elde bileklik takmamak gerekir; kına bilekliğe bulaşabilir." },
    ],
    services: TAKI,
    related: ["gelin-takilari-secimi", "gelin-kolyesi-secimi", "inci-gelin-takilari", "dugunde-ne-takilir"],
  },
  {
    slug: "kisiye-ozel-yuzuk-tasarimi",
    title: "Kişiye Özel Yüzük Tasarımı: Alyans ve Tektaş Yaptırmak",
    metaTitle: "Kişiye Özel Alyans ve Tektaş Yaptırma Rehberi",
    description: "Kişiye özel alyans ya da tektaş yaptırmak isteyenler için tasarım süreci, kuyumcu ve tasarımcı seçimi, eskiz ve model aşaması, süre ve yadigâr altın kullanımı.",
    audience: "cift",
    topic: "gelinlik",
    keywords: ["kişiye özel yüzük", "özel tasarım alyans", "tektaş yaptırmak", "alyans tasarımı", "yadigâr altından yüzük"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Hazır modeller yerine size özel bir alyans ya da tektaş yaptırma sürecini anlatan rehber.",
    body: `Mağazalardaki modeller arasında aradığınızı bulamadıysanız ya da hikâyenize özel bir yüzük istiyorsanız, kişiye özel tasarım güzel bir seçenektir. Süreç hazır yüzük almaktan daha uzun sürer, ama sonunda yalnızca size ait bir yüzük elde edersiniz.

## Fikri netleştirin

Beğendiğiniz yüzüklerin fotoğraflarını toplayın ve her birinde neyi sevdiğinizi not edin: kesim, yuva, kol inceliği, yüzey dokusu ya da metal rengi. Sevmediğiniz ayrıntıları belirlemek de tasarımcı için en az beğendikleriniz kadar yol göstericidir. Günlük hayatınızı, el yapınızı ve iş koşullarınızı da düşünün.

## Kuyumcu ve tasarımcı seçimi

Özel tasarım yapan kuyumcuların ve atölyelerin daha önceki işlerini inceleyin. Tasarım sürecini nasıl yürüttüklerini, eskiz ya da bilgisayar modeli sunup sunmadıklarını, prova imkânı olup olmadığını sorun. İletişimi kolay ve sorularınıza açık bir ekip, süreci çok daha keyifli kılar.

## Eskiz ve model aşaması

Çoğu atölye önce bir eskiz ya da bilgisayar modeli hazırlar. Bazıları yüzüğün mum ya da reçine bir modelini üretip parmağınızda denemenizi sağlar. Bu aşamada boyut, kalınlık ve taş yerleşimi üzerinde değişiklik yapmak, üretimden sonra yapmaktan çok daha kolaydır.

## Süre planlaması

Kişiye özel bir yüzük, tasarım, model, döküm, taş yerleştirme ve son işçilik aşamalarından geçer. Toplam süre atölyeye ve tasarımın karmaşıklığına göre değişir. Nişan ya da düğün tarihinize yeterli zaman bırakarak başlayın ve teslim tarihini yazılı olarak alın.

## Aile yadigârı altın ve taşlar

Anneanneden kalan bir yüzüğün taşını ya da eski altınları yeni bir yüzükte kullanmak, yüzüğe duygusal bir değer katar. Eski taşın yeni montüre uygun olup olmadığını ve eski altının nasıl değerlendirileceğini kuyumcuyla konuşun. Bu işlem için yapılan tartım ve değerlendirmenin size şeffaf bir şekilde gösterilmesini isteyin.

## Alyanslarda ortak tasarım

Çiftler, birbirini tamamlayan ama farklı genişlik ya da dokuya sahip alyanslar tasarlatabilir. İç yüzeye isim ve tarih dışında özel bir sembol, parmak izi ya da el yazısı işletmek de mümkündür.

## Sözleşme ve teslim

Tasarımın son hali, metal ayarı, taşın türü ve özellikleri, kapora ve kalan ödeme, teslim tarihi ve sonradan ölçü değişikliği koşulları yazılı olarak belirtilmelidir. Teslim sırasında yüzüğü tasarımla karşılaştırın ve sertifika ile faturayı alın.

${NOT_TAKI}`,
    faq: [
      { q: "Kişiye özel yüzük ne kadar sürede hazırlanır?", a: "Atölyeye ve tasarımın karmaşıklığına göre değişir. Nişan ya da düğün tarihinize yeterli zaman bırakarak başlayın ve teslim tarihini yazılı alın." },
      { q: "Eski altından yeni yüzük yapılabilir mi?", a: "Birçok atölye bunu yapar. Eski altının nasıl değerlendirileceğini ve tartımın şeffaf yapılmasını önceden konuşun." },
      { q: "Tasarımı üretimden önce görebilir miyim?", a: "Çoğu atölye eskiz ya da bilgisayar modeli sunar; bazıları mum veya reçine bir modelle parmakta deneme imkânı verir." },
    ],
    services: KUYUMCU,
    related: ["alyans-ici-yazi-onerileri", "alyans-modelleri", "tek-tas-yuzuk-secimi", "kuyumcuya-sorulacak-sorular"],
  },
];
