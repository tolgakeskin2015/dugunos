import type { Guide } from "./types";

/** 6. dalga: kıyafet kararları, stres, tören anları ve düğün sonrası. */
const D = "2026-12-17";

export const EK_HAZIRLIK: Guide[] = [
  {
    slug: "gelinlik-kiralama-mi-satin-alma-mi",
    title: "Gelinlik Kiralama mı, Satın Alma mı, Diktirme mi? Karşılaştırma",
    metaTitle: "Gelinlik Kiralama mı Satın Alma mı? Artı ve Eksiler",
    description: "Gelinlik kiralamak mı, satın almak mı, diktirmek mi daha mantıklı? Üç seçeneğin artıları ve eksileri, sözleşmede dikkat edilecekler, zaman planı ve ikinci el gelinlik ipuçları.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik kiralama", "gelinlik satın alma", "gelinlik diktirme", "kiralık gelinlik", "ikinci el gelinlik"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinliğinizi kiralamak, satın almak ya da diktirmek: bütçe, zaman ve hatıra değerine göre doğru kararı vermenin yolları.",
    body: `Gelinlik kararı yalnızca model seçimi değildir; gelinliği nasıl edineceğiniz de bütçenizi, zaman planınızı ve düğün sonrası hatıranızı etkiler. Üç ana seçenek vardır: kiralamak, satın almak ve diktirmek.

## Hızlı karşılaştırma

| Ölçüt | Kiralama | Satın alma | Diktirme |
|---|---|---|---|
| Bütçe | Genellikle en düşük | Orta ile yüksek | Tasarıma göre değişir |
| Tadilat esnekliği | Sınırlı | Tam | Tam |
| Hazırlık süresi | Kısa | Sipariş varsa uzun | En uzun |
| Kişiye özel tasarım | Yok | Sınırlı | Tam |
| Düğün sonrası | İade edilir | Size kalır | Size kalır |

## Gelinlik kiralama

**Artıları**
- Bütçe dostudur.
- Daha kısa sürede hazırlanabilir.
- Düğün sonrası saklama, temizleme ve yer sorunu yoktur.

**Eksileri**
- Tadilat sınırlıdır; büyük ölçü değişiklikleri yapılamayabilir.
- Gelinlik daha önce giyilmiş olabilir; kumaşta yıpranma görülebilir.
- Hasar ve leke riskine karşı sorumluluk sizdedir.

**Sözleşmede kontrol edilecekler**
- Teslim alma ve iade tarihleri, gecikme bedeli
- Hangi tadilatların yapılabileceği
- Temizlik ücretinin dahil olup olmadığı
- Leke, yırtık veya hasar durumunda ne olacağı
- Jüpon, duvak ve aksesuarların kiraya dahil olup olmadığı

## Gelinlik satın alma

**Artıları**
- Gelinliği tamamen size göre tadil ettirebilirsiniz.
- Düğünden sonra hatıra olarak saklayabilir, kısaltıp başka bir davette giyebilir veya satabilirsiniz.
- Prova ve tadilat takviminizi daha rahat planlarsınız.

**Eksileri**
- Genellikle kiralamaya göre daha yüksek bütçe gerektirir.
- Koleksiyondan sipariş verilecekse üretim süresi uzun olabilir.
- Saklama ve bakım sorumluluğu size aittir.

## Gelinlik diktirme

**Artıları**
- Hayalinizdeki tasarımı birebir hayata geçirebilirsiniz.
- Bedeninize ve vücut tipinize tam uyum sağlar.
- Kumaş ve detaylarda tam kontrol sizdedir.

**Eksileri**
- En uzun süreyi gerektirir; birden fazla prova şarttır.
- Sonuç, terzinin veya tasarımcının ustalığına bağlıdır.
- Ara aşamalarda tasarımı görselleştirmek zor olabilir.

Diktirmeyi seçerseniz tasarımcının daha önceki gelinlik çalışmalarını yakından görün ve teslim tarihini düğünden birkaç hafta önceye koyun.

## İkinci el gelinlik

İkinci el gelinlik, satın almanın avantajlarını daha düşük bütçeyle sunabilir:

- Gelinliği mutlaka deneyerek alın; fotoğraflar kumaşın durumunu göstermez.
- Sararma, leke, söküklük ve fermuar sorunlarını gün ışığında kontrol edin.
- Tadilat payının yeterli olup olmadığını bir terziye sorun.
- Temizlik ve tadilat masrafını bütçeye ekleyin.

## Nasıl karar verilir?

Kendinize şu soruları sorun:

1. Gelinliği düğünden sonra saklamak benim için önemli mi?
2. Ne kadar zamanım var?
3. Bedenim için büyük tadilat gerekecek mi?
4. Toplam bütçemin ne kadarını gelinliğe ayırabilirim?

Model seçimi için [gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi), kesimler için [A kesim](/rehber/a-kesim-gelinlik), [prenses](/rehber/prenses-gelinlik) ve [balık gelinlik](/rehber/balik-gelinlik) yazılarımıza bakın.`,
    faq: [
      { q: "Gelinlik kiralamak mı satın almak mı mantıklı?", a: "Bütçe ve zaman kısıtlıysa ve gelinliği saklamak istemiyorsanız kiralamak; tam tadilat esnekliği ve hatıra değeri istiyorsanız satın almak daha uygundur. Kişiye özel tasarım istiyorsanız diktirmeyi düşünebilirsiniz." },
      { q: "Kiralık gelinlikte tadilat yapılır mı?", a: "Genellikle sınırlı tadilat yapılır; büyük ölçü değişiklikleri yapılamayabilir. Hangi tadilatların yapılabileceğini sözleşmeden önce sorun." },
      { q: "Gelinlik diktirmek ne kadar sürer?", a: "Tasarımcıya ve modelin karmaşıklığına göre değişir; satın alma ve kiralamaya göre en uzun süreyi gerektirir. Birden fazla prova planlayın ve teslimi düğünden birkaç hafta önceye koyun." },
    ],
    services: [{ label: "Gelinlik", href: "/kategori/gelinlik" }, { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }, { label: "İkinci el ürünler", href: "/kategori/ikinci-el-urunler" }],
    related: ["gelinlik-secimi-rehberi", "a-kesim-gelinlik", "buyuk-beden-gelinlik"],
  },
  {
    slug: "damat-takim-elbise-ve-smokin",
    title: "Damat Takım Elbise mi, Smokin mi? Kumaş, Renk ve Kesim Rehberi",
    metaTitle: "Damat Takım Elbise mi Smokin mi? Seçim Rehberi",
    description: "Damat için smokin, takım elbise veya yelekli takım: farkları, düğün saatine ve mekâna göre seçim, kumaş ve renk önerileri, kesim türleri, gömlek ve aksesuar uyumu.",
    audience: "damat",
    keywords: ["damat takım elbise", "smokin", "damatlık modelleri", "damat kıyafeti", "smokin mi takım elbise mi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Smokinle takım elbise arasındaki farklar ve düğününüze en uygun damat kıyafetini seçmenin yolları.",
    body: `Damat kıyafeti seçimi, çoğu damadın ilk kez bu kadar ayrıntılı düşündüğü bir karardır. Smokin mi, takım elbise mi, yelekli üçlü takım mı? Doğru seçim; düğünün saatine, mekânına, gelinliğin tarzına ve damadın kendini rahat hissettiği stile bağlıdır.

## Smokin ile takım elbise arasındaki fark

| Özellik | Smokin | Takım elbise |
|---|---|---|
| Yaka | Saten veya ipek kaplı | Ceketle aynı kumaş |
| Pantolon | Yan dikişte saten şerit | Düz |
| Gömlek ve aksesuar | Papyon, kol düğmesi | Kravat veya papyon |
| Kullanım | Akşam ve resmî davetler | Hem gündüz hem akşam |
| Sonradan kullanım | Sınırlı | Daha kolay |

Smokin klasik olarak akşam düğünleri için tercih edilir. Takım elbise ise daha esnek bir seçenektir ve düğünden sonra iş ve davetlerde tekrar giyilebilir.

## Düğün saatine ve mekâna göre seçim

- **Akşam, salon veya otel düğünü:** Siyah veya gece mavisi smokin ya da koyu renk takım elbise.
- **Gündüz veya kır düğünü:** Açık gri, bej, mavi tonlarında takım elbise; keten veya hafif yün karışımı kumaşlar.
- **Deniz kenarı ve yaz düğünü:** Açık renkli, hafif kumaşlı takımlar; yelek tercih edilmeyebilir.
- **Kış düğünü:** Kadife ceket, koyu yeşil veya bordo tonlar, kalın yün kumaşlar.
- **Nikâh ve küçük davetler:** Sade bir takım elbise genellikle yeterlidir.

## Kesim türleri

- **Slim fit:** Vücuda yakın, modern bir görünüm. İnce yapılı damatlara yakışır.
- **Regular (klasik) fit:** Daha rahat ve geleneksel bir kesim. Hareket özgürlüğü sağlar.
- **Tailored fit:** İkisi arasında, bedene oturan ama sıkmayan bir kesim.

Hangi kesimi seçerseniz seçin, ceket omuzlarınıza tam oturmalı; omuz ölçüsü tadilatla en zor düzeltilen kısımdır.

## Renk seçimi

- **Siyah:** Klasik ve resmî. Akşam düğünlerinde smokin için ilk tercih.
- **Gece mavisi ve lacivert:** Fotoğraflarda siyahtan daha canlı görünür; modern ve şık.
- **Antrasit ve gri:** Hem gündüz hem akşam düğünlerine uyum sağlar.
- **Bej ve açık tonlar:** Kır ve yaz düğünleri için.
- **Bordo ve zümrüt:** Kış düğünlerinde cesur bir seçim.

Rengi gelinliğin tonuyla birlikte düşünün; saf beyaz bir gelinliğin yanında çok açık krem bir takım soluk görünebilir.

## Gömlek ve aksesuarlar

- **Gömlek:** Beyaz veya kırık beyaz; yaka tipini papyon veya kravata göre seçin.
- **Papyon veya kravat:** Gelinin buketi veya düğünün renk paletiyle uyumlu bir ton seçilebilir.
- **Yelek:** Üçlü takım klasik bir hava katar; sıcak havalarda rahatsız edebilir.
- **Kol düğmesi, cep mendili ve yaka çiçeği:** Küçük ama fotoğraflarda fark yaratan detaylar.
- **Ayakkabı:** Smokinle rugan, takım elbiseyle klasik deri ayakkabı. Düğünden önce evde birkaç kez giyin.

## Kiralamak mı, satın almak mı?

Smokin genellikle kiralanır; takım elbise ise satın alınıp sonradan da giyilir. Kiralama yapacaksanız tadilat imkânlarını ve teslim tarihlerini sorun. Ayrıntılı damatlık seçimi için [damatlık seçimi rehberi](/rehber/damatlik-secimi-rehberi), bakım için [damat bakımı](/rehber/damat-bakimi) yazılarımıza bakın.`,
    faq: [
      { q: "Smokin ile takım elbise arasındaki fark nedir?", a: "Smokinin yakası saten veya ipek kaplıdır, pantolonunda yan şerit bulunur ve genellikle papyonla giyilir. Takım elbisenin yakası ceketle aynı kumaştandır ve kravatla da giyilebilir." },
      { q: "Gündüz düğününde smokin giyilir mi?", a: "Smokin klasik olarak akşam davetleri için tercih edilir. Gündüz ve kır düğünlerinde açık renkli, hafif kumaşlı takım elbiseler daha uygun görünür." },
      { q: "Damat takımı hangi renk olmalı?", a: "Akşam düğünlerinde siyah, gece mavisi ve antrasit; gündüz ve kır düğünlerinde gri, mavi ve bej tonlar sık tercih edilir. Rengi gelinliğin tonuyla birlikte düşünün." },
    ],
    services: [{ label: "Damatlık", href: "/kategori/damatlik" }, { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }],
    related: ["damatlik-secimi-rehberi", "damat-bakimi", "damadin-yapilacaklar-listesi"],
  },
  {
    slug: "dugun-stresiyle-basa-cikma",
    title: "Düğün Stresiyle Başa Çıkma: Çiftler İçin Uygulanabilir Yollar",
    metaTitle: "Düğün Stresiyle Nasıl Başa Çıkılır? Çiftler İçin Öneriler",
    description: "Düğün hazırlığında stres neden artar, nasıl yönetilir? Görev paylaşımı, ailelerle sınırlar, karar yorgunluğu, para gerginliği ve düğün sonrası boşluk hissi için öneriler.",
    audience: "cift",
    keywords: ["düğün stresi", "düğün öncesi stres", "düğün hazırlığı stres", "gelin stresi", "düğün öncesi kavga"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün hazırlığı heyecan verici ama yorucu. Stresi azaltmak ve ilişkinizi korumak için uygulanabilir yollar.",
    body: `Düğün hazırlığı aylarca süren, çok sayıda karar, para ve aile ilişkisi içeren bir süreçtir. Bu süreçte stres hissetmek son derece doğaldır. Önemli olan, stresin ilişkinize ve sağlığınıza zarar vermesine izin vermemektir.

> Bu yazı genel öneriler içerir. Uzun süren kaygı, uykusuzluk veya ruh hâlinde belirgin değişiklikler yaşıyorsanız bir sağlık profesyoneline danışın.

## Düğün stresi nereden gelir?

- **Karar yorgunluğu:** Mekândan peçete rengine kadar yüzlerce karar.
- **Para:** Bütçe aşımı korkusu ve harcamalar konusunda farklı görüşler.
- **Aileler:** Farklı beklentiler, gelenekler ve misafir listesi tartışmaları.
- **Zaman:** İş, günlük hayat ve hazırlığın aynı anda yürütülmesi.
- **Beklentiler:** "Mükemmel düğün" baskısı ve sosyal medyadaki örneklerle kıyaslama.

## Görevleri paylaşın

Stresin en büyük kaynağı, yükün tek bir kişide toplanmasıdır:

- Görevleri çift olarak listeleyin ve kimin neyi üstleneceğini netleştirin.
- Ailelere, nedimelere ve sağdıca uygun görevler verin.
- Her görev için bir son tarih belirleyin.
- Ortak bir görev listesi kullanın; DüğünOS'taki ücretsiz çift hesabı bu iş için tasarlandı.

Damadın üstlenebileceği işler için [damadın yapılacaklar listesi](/rehber/damadin-yapilacaklar-listesi) rehberimize bakın.

## Karar yorgunluğunu azaltın

- Her konuda en fazla üç seçenek arasında karar verin.
- Sizin için en önemli üç konuyu belirleyin ve enerjinizi orada harcayın; diğerlerinde "yeterince iyi" seçeneği kabul edin.
- Bazı kararları güvendiğiniz birine veya organizatöre bırakın.
- Verdiğiniz kararlara geri dönmeyin; sürekli yeniden değerlendirmek yorgunluğu artırır.

## Para gerginliğini yönetin

- Bütçeyi baştan birlikte belirleyin ve yazılı hale getirin. Ücretsiz [düğün bütçesi planlayıcı](/araclar/dugun-butcesi-planlayici) aracımız bu iş için hazırlandı.
- Ailelerin katkılarını ve beklentilerini açıkça konuşun.
- Beklenmeyen giderler için bir pay ayırın.
- Harcamaları düzenli olarak birlikte gözden geçirin.

## Ailelerle sınırlar

Aileler düğünün önemli bir parçasıdır, ama karar verici her zaman siz olmalısınız:

- Önce çift olarak ortak bir tutum belirleyin, sonra ailelerle konuşun.
- Her eş, kendi ailesiyle zor konuşmaları kendisi yapsın.
- Ailelerin önemsediği gelenekleri dinleyin; uzlaşabileceğiniz alanları bulun.
- Kesinleşen kararları sakin ama net şekilde iletin.

## Kendinize ve ilişkinize zaman ayırın

- Haftada bir "düğünsüz akşam" belirleyin; bu akşam düğün konuşmayın.
- Düzenli uyuyun, yürüyüş veya spor gibi stres azaltıcı alışkanlıkları sürdürün.
- Birbirinize neden evlendiğinizi hatırlatın; düğün bir gün, evlilik bir ömürdür.

## Düğün haftası

- Son haftaya yeni iş bırakmayın; bu hafta yalnızca teyit ve dinlenme haftası olsun.
- Tedarikçilerle iletişimi bir kişiye (sağdıç, nedime veya organizatör) devredin.
- Düğün gününde bir şeylerin plana uymayacağını kabul edin; misafirlerin çoğu bunları fark etmez.

## Düğün sonrası boşluk hissi

Aylarca süren yoğunluğun ardından bazı çiftler düğünden sonra bir boşluk veya hüzün hissedebilir. Bu yaygın bir duygudur. Fotoğraflarınızı birlikte izlemek, yeni hedefler belirlemek ve balayının tadını çıkarmak bu dönemi kolaylaştırır.

Evlilik öncesi destek almak isterseniz [evlilik öncesi danışmanlık](/rehber/evlilik-oncesi-danismanlik) rehberimize göz atın.`,
    faq: [
      { q: "Düğün öncesi stres normal mi?", a: "Evet. Çok sayıda karar, para ve aile ilişkisi içeren uzun bir süreç olduğu için stres hissetmek doğaldır. Uzun süren kaygı veya uykusuzluk yaşıyorsanız bir sağlık profesyoneline danışın." },
      { q: "Düğün hazırlığında çiftler neden tartışır?", a: "En sık nedenler bütçe, misafir listesi, ailelerin beklentileri ve görevlerin adil paylaşılmamasıdır. Kararları baştan birlikte vermek ve yazılı hale getirmek tartışmaları azaltır." },
      { q: "Düğün stresi nasıl azaltılır?", a: "Görevleri paylaşmak, karar seçeneklerini sınırlamak, bütçeyi birlikte planlamak, ailelerle net sınırlar çizmek ve düğünden bağımsız zamanlar ayırmak stresi azaltır." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["evlilik-oncesi-danismanlik", "dugun-hazirlik-listesi", "damadin-yapilacaklar-listesi"],
  },
  {
    slug: "taki-toreni-nasil-yapilir",
    title: "Takı Töreni Nasıl Yapılır? Sıralama, Kayıt ve Güvenlik",
    metaTitle: "Düğünde Takı Töreni Nasıl Yapılır? Sıra ve İpuçları",
    description: "Düğünde ve nişanda takı töreni nasıl düzenlenir? Takı sırası, sunucunun rolü, takı listesi tutma, süreyi kısaltma yolları, güvenlik ve takıların düğün sonrası saklanması.",
    audience: "cift",
    keywords: ["takı töreni", "düğünde takı takma", "takı sırası", "takı listesi", "nişanda takı töreni"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Düğünün en kalabalık anlarından biri olan takı törenini düzenli, hızlı ve güvenli geçirmenin yolları.",
    body: `Takı töreni, Türk düğünlerinin ve nişanlarının en köklü geleneklerinden biridir. Misafirlerin gelin ve damada altın, para veya takı taktığı bu bölüm, iyi planlanmazsa uzun ve düzensiz geçebilir. Biraz hazırlıkla hem hızlı hem keyifli bir törene dönüştürebilirsiniz.

## Takı töreni ne zaman yapılır?

- **Düğünde:** Genellikle yemekten sonra veya ilk danstan sonra, eğlence bölümünden önce yapılır.
- **Nişanda:** Yüzüklerin takılmasının ve kurdele kesiminin ardından.
- **Kına gecesinde:** Bazı ailelerde kına yakıldıktan sonra geline takı takılır.

Bazı aileler takı törenini yalnızca nişanda veya yalnızca düğünde yapar. Bunu iki aile arasında önceden netleştirin.

## Takı sırası

Yaygın bir sıralama şöyledir:

1. Gelin ve damadın anne babaları
2. Büyükanne ve büyükbabalar
3. Kardeşler ve yakın akrabalar
4. Diğer akrabalar
5. Arkadaşlar ve diğer misafirler

Sunucunun aileleri sırayla anons etmesi, kalabalığın bir anda piste yığılmasını önler.

## Sunucunun rolü

İyi bir sunucu takı törenini hızlandırır:

- Aileleri ve masaları sırayla çağırır.
- Misafirleri iki sıra halinde (gelin ve damat tarafı) yönlendirebilir.
- Müziği törenin temposuna göre ayarlatır.
- Uzun bekleyişlerde kısa duyurularla akışı canlı tutar.

Müzik ekibiniz veya DJ'iniz sunuculuk da yapacaksa bunu önceden konuşun. Ayrıntılar için [düğün müziği: DJ mi orkestra mı](/rehber/dugun-muzigi-dj-orkestra).

## Takı listesi tutmak

Takıların kim tarafından takıldığını kaydetmek hem teşekkür ziyaretleri hem de ileride doğabilecek sorular için önemlidir:

- Güvendiğiniz bir veya iki kişiyi kayıt tutmakla görevlendirin.
- Telefonda ortak bir not veya basit bir tablo kullanın.
- Fotoğrafçı ve video ekibinden takı töreninin tamamını kaydetmesini isteyin.

Takıların hukuki durumu için [düğün takıları kime aittir](/rehber/dugun-takilari-kime-aittir) rehberimize bakın.

## Süreyi kısaltmanın yolları

- Masaları sırayla çağırarak kuyruğu kısaltın.
- Takı takacak kişilerin takılarını önceden hazırlamalarını sunucu aracılığıyla hatırlatın.
- Gelin ve damadın yanına takıları toplayacak bir yardımcı yerleştirin; takılar gelinliğe iğnelenmek yerine keseye konabilir.
- Para takılacaksa kurdele veya özel takı kemerleri hazırlayın.

## Güvenlik

- Takıların toplandığı kese veya kutu tören boyunca tek bir güvenilir kişinin sorumluluğunda olsun.
- Tören biter bitmez takıları güvenli bir yere taşıyın.
- Düğün sonrası takıları evde uzun süre tutmak yerine güvenli saklama seçeneklerini değerlendirin.
- Sosyal medyada takıların fotoğrafını ve miktarını paylaşmaktan kaçının.

## Takı töreni yerine alternatifler

Bazı çiftler takı töreni yerine daha sade yöntemler tercih ediyor:

- Girişte bir hediye kutusu ve kart masası
- Takı töreninin yalnızca yakın aileyle, düğün öncesinde yapılması
- Misafirlere takı yerine bir derneğe bağış yapma seçeneği sunulması

Hangi yöntemi seçerseniz seçin, ailelerinizle önceden konuşun. Hediye fikirleri için [düğün hediyesi fikirleri](/rehber/dugun-hediyesi-fikirleri).`,
    faq: [
      { q: "Takı töreninde sıra nasıl olmalı?", a: "Yaygın sıralama anne babalar, büyükanne ve büyükbabalar, kardeşler ve yakın akrabalar, diğer akrabalar ve son olarak arkadaşlar şeklindedir. Sunucunun masaları sırayla çağırması kalabalığı önler." },
      { q: "Takı töreni ne kadar sürer?", a: "Misafir sayısına ve düzenine göre değişir. Masaları sırayla çağırmak, takıları toplayacak bir yardımcı belirlemek ve misafirlere önceden hatırlatma yapmak süreyi kısaltır." },
      { q: "Takı listesi tutmak gerekli mi?", a: "Zorunlu değildir, ancak teşekkür ziyaretleri ve ileride doğabilecek sorular için faydalıdır. Güvendiğiniz birini kayıt tutmakla görevlendirin ve törenin videoya alınmasını isteyin." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["dugun-takilari-kime-aittir", "dugun-gunu-akisi", "dugun-hediyesi-fikirleri"],
  },
  {
    slug: "dugun-pastasi-kesme",
    title: "Düğün Pastası Kesme: Ne Zaman, Nasıl ve Hangi Müzikle?",
    metaTitle: "Düğün Pastası Nasıl Kesilir? Zamanlama ve İpuçları",
    description: "Düğün pastası ne zaman ve nasıl kesilir? Pasta kesme anının düğün akışındaki yeri, kesim tekniği, fotoğraf ipuçları, müzik önerileri ve pastanın misafirlere servisi.",
    audience: "cift",
    keywords: ["düğün pastası kesme", "pasta kesme anı", "pasta kesme müziği", "düğün pastası ne zaman kesilir", "pasta kesme bıçağı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğünün en tatlı anlarından biri: pasta kesmenin zamanlaması, tekniği ve fotoğraflarda güzel görünmenin yolları.",
    body: `Pasta kesme, düğünün en çok fotoğraflanan ve misafirlerin en çok beklediği anlardan biridir. Birkaç dakika süren bu anı iyi planlamak hem akışı rahatlatır hem de güzel kareler sağlar.

## Pasta ne zaman kesilir?

Pasta kesme anının düğün akışındaki yeri düğünün türüne göre değişir:

- **Yemekli düğünler:** Genellikle ana yemekten sonra, tatlı servisinden önce.
- **Kokteyl düğünleri:** Eğlencenin ortasında, enerjinin yüksek olduğu bir anda.
- **Geç biten düğünler:** Bazı çiftler pastayı gecenin sonuna yakın keser; ancak erken ayrılacak yaşlı misafirlerin bu anı kaçırabileceğini unutmayın.

Pasta kesme anını sunucu, fotoğrafçı ve catering ekibiyle önceden konuşun. Akışın tamamı için [düğün günü akışı](/rehber/dugun-gunu-akisi) rehberimize bakın.

## Kesim tekniği

1. Gelin bıçağı tutar, damat elini gelinin elinin üzerine koyar.
2. Pastanın en alt katından, ön taraftan küçük bir dilim kesilir.
3. Dilim tabağa alınır; çiftler genellikle birbirine bir lokma yedirir.
4. Kalan pasta catering ekibi tarafından mutfağa alınıp dilimlenir.

Katlı pastalarda üst katlar genellikle dekoratif amaçlıdır veya ayrı servis edilir. Pastacınıza hangi katın kesileceğini ve iç yapının nasıl olduğunu sorun.

## Fotoğraf ipuçları

- Pasta masasının arkasında sade bir fon olsun; pencere arkadan ışık veriyorsa kareler karanlık çıkabilir.
- Fotoğrafçıya bıçağın pastaya değdiği anı, lokma yedirme anını ve misafirlerin tepkilerini yakalamasını söyleyin.
- Pastayı kesmeden önce birkaç saniye bekleyerek fotoğrafçıya pozisyon alma fırsatı verin.
- Bıçağı ve servis spatulasını kurdele veya çiçekle süsleyebilirsiniz.

## Pasta kesme müziği

Pasta kesme anına eşlik edecek müzik, anın havasını belirler:

- Romantik ve sakin bir parça zarif bir atmosfer yaratır.
- Neşeli ve tanınan bir şarkı misafirleri anın içine çeker.
- Çiftin ortak bir anısı olan şarkı kişisel bir dokunuş katar.

Müziği DJ veya orkestranızla önceden belirleyin ve başlama işaretini netleştirin.

## Lokma yedirme geleneği

Çiftlerin birbirine pasta yedirmesi eğlenceli bir gelenektir. Bazı çiftler bu anı şakaya dönüştürür; ancak makyajı, gelinliği veya damatlığı lekeleyecek şakalardan kaçınmak için önceden anlaşın.

## Pastanın servisi

- Pastanın kaç kişiye yeteceğini pastacınızla netleştirin.
- Dilimleme ve servisin kim tarafından yapılacağını catering ekibiyle konuşun; bazı mekânlar bunun için ayrı ücret alabilir.
- Pastanın üst katını yıldönümünüze saklamak isterseniz paketlenmesini önceden isteyin.
- Alerjen bilgisi için servis personelinin pastanın içeriğini bilmesini sağlayın.

Pasta seçimi için [düğün pastası seçimi](/rehber/dugun-pastasi-secimi) rehberimize bakın.`,
    faq: [
      { q: "Düğün pastası ne zaman kesilir?", a: "Yemekli düğünlerde genellikle ana yemekten sonra, tatlı servisinden önce kesilir. Kokteyl düğünlerinde eğlencenin ortasında bir an tercih edilebilir." },
      { q: "Düğün pastası nasıl kesilir?", a: "Gelin bıçağı tutar, damat elini onun elinin üzerine koyar ve pastanın en alt katından küçük bir dilim kesilir. Kalan pasta catering ekibi tarafından dilimlenip servis edilir." },
      { q: "Pasta kesme müziği nasıl seçilir?", a: "Romantik bir parça, neşeli ve tanınan bir şarkı veya çiftin ortak anısı olan bir şarkı seçilebilir. Müziği ve başlama işaretini DJ veya orkestrayla önceden belirleyin." },
    ],
    services: [{ label: "Düğün pastası", href: "/kategori/dugun-pastasi" }, { label: "DJ", href: "/kategori/dj" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["dugun-pastasi-secimi", "dugun-gunu-akisi", "ilk-dans-hazirligi"],
  },
  {
    slug: "dugunden-sonraki-ilk-hafta",
    title: "Düğünden Sonraki İlk Hafta: Yapılacaklar ve Gelenekler",
    metaTitle: "Düğünden Sonra Yapılacaklar: İlk Hafta Kontrol Listesi",
    description: "Düğünden sonraki ilk hafta neler yapılır? Kiralık kıyafet iadesi, takı ve hediyelerin saklanması, ödemeler, teşekkürler, aile ziyaretleri ve resmî işlemler için kontrol listesi.",
    audience: "cift",
    keywords: ["düğünden sonra yapılacaklar", "düğün sonrası", "evliliğin ilk haftası", "düğün sonrası ziyaret", "düğün sonrası kontrol listesi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün bitti, peki şimdi ne olacak? İlk haftada tamamlanması gereken işler ve evliliğin ilk günlerine dair gelenekler.",
    body: `Aylarca süren hazırlıkların ardından düğün geldi ve geçti. Ancak düğünden sonraki ilk hafta da bazı işlerin tamamlanmasını gerektirir. Bu işleri bir listeye dökmek, balayına veya yeni hayatınıza rahat bir başlangıç yapmanızı sağlar.

## Düğün gecesi ve ertesi sabah

- Takıları ve zarfları güvenli bir yere kaldırın; ertesi sabah sayım ve liste kontrolü yapın.
- Düğün mekânında unutulan eşya olup olmadığını kontrol ettirin.
- Gelin buketini kurutmak istiyorsanız hemen işleme alın.
- Gelinliği ve damatlığı katlamadan asın.

## Kiralık ürünlerin iadesi

- Kiralık gelinlik, smokin, aksesuar ve dekor ürünlerinin iade tarihlerini kontrol edin.
- İade öncesi hasar veya leke olup olmadığına bakın; varsa kiralama firmasına önceden bildirin.
- İade sorumluluğunu sağdıç veya nedime gibi güvendiğiniz birine devredebilirsiniz.

Gelinlik kararınızla ilgili bilgiler için [gelinlik kiralama mı satın alma mı](/rehber/gelinlik-kiralama-mi-satin-alma-mi).

## Tedarikçi ödemeleri ve teslimler

- Kalan ödemeleri sözleşmelerdeki tarihlere göre tamamlayın ve dekontları saklayın.
- Fotoğraf ve video teslim tarihlerini not edin.
- Memnun kaldığınız tedarikçilere teşekkür edin ve dürüst bir değerlendirme paylaşın; sonraki çiftlerin seçim yapmasına yardımcı olur.

## Takılar ve hediyeler

- Takı listesini düzenleyin ve kimden ne geldiğini not edin.
- Hediyelerin listesini tutun; teşekkür mesajlarında kullanacaksınız.
- Değerli takıları güvenli saklama seçeneklerine taşıyın. Ayrıntılar için [düğün takıları kime aittir](/rehber/dugun-takilari-kime-aittir) rehberimizdeki saklama önerilerine bakın.

## Teşekkürler

- Misafirlere toplu bir teşekkür mesajı gönderin.
- Ailelere, sağdıca, nedimelere ve emeği geçenlere kişisel olarak teşekkür edin.

Mesaj örnekleri için [düğün sonrası teşekkür mesajları](/rehber/dugun-sonrasi-tesekkur-mesajlari).

## Geleneksel ziyaretler

Anadolu'nun birçok yerinde düğün sonrasında aile ziyaretleri gelenektir:

- Bazı yörelerde gelinin ailesi düğünden sonraki günlerde yeni evli çifti ziyaret eder; bu ziyarete çeşitli yörelerde farklı adlar verilir.
- Yeni evliler de aile büyüklerini ziyaret ederek ellerini öper ve hediyeler için teşekkür eder.

Ziyaretlerin ne zaman ve nasıl yapılacağı yöreden yöreye değişir; ailelerinizle konuşun. Yöresel gelenekler için [yöresel düğün gelenekleri](/rehber/yoresel-dugun-gelenekleri).

## Resmî işlemler

- Soyadı değiştiyse kimlik yenileme randevusu alın.
- Adres değişikliği ve işyeri bildirimlerini planlayın.
- Evlilik cüzdanını güvenli bir yerde saklayın ve dijital kopyasını alın.

Ayrıntılı liste için [evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler).

## Kendinize zaman ayırın

Düğün sonrası yorgunluk ve hatta hafif bir hüzün hissetmek normaldir. İlk hafta tüm işleri bitirmeye çalışmak yerine dinlenmeye ve birbirinize zaman ayırmaya öncelik verin. Balayına çıkıyorsanız işlerin bir kısmını dönüşe bırakabilirsiniz.`,
    faq: [
      { q: "Düğünden sonra ilk yapılması gerekenler nelerdir?", a: "Takıları ve hediyeleri güvenli bir yere kaldırmak, kiralık ürünlerin iadesini planlamak, kalan tedarikçi ödemelerini yapmak ve misafirlere teşekkür etmek ilk hafta yapılacakların başında gelir." },
      { q: "Düğünden sonra aile ziyareti ne zaman yapılır?", a: "Yöreden yöreye değişir. Bazı yörelerde gelinin ailesi düğünden sonraki günlerde çifti ziyaret eder; yeni evliler de aile büyüklerini ziyaret eder. Ailelerinizle konuşarak planlayın." },
      { q: "Düğün sonrası resmî işlemler ne zaman yapılmalı?", a: "Soyadı değiştiyse kimlik yenileme randevusunu erken almak iyi olur. Diğer işlemler balayı dönüşüne bırakılabilir; ayrıntılar için evlilik sonrası resmî işlemler rehberine bakın." },
    ],
    services: [{ label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["dugun-sonrasi-tesekkur-mesajlari", "evlilik-sonrasi-resmi-islemler", "dugun-takilari-kime-aittir"],
  },
];
