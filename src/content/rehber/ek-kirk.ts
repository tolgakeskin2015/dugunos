import type { Guide } from "./types";

/** 40. dalga: gelin kirpik ve kaş bakımı, düğün öncesi diş bakımı, düğünde evcil hayvan, evlilik süreci adım adım, düğüne bir ay kala, düğün öncesi epilasyon. */
const D = "2026-12-17";

export const EK_KIRK: Guide[] = [
  {
    slug: "gelin-kirpik-ve-kas-bakimi",
    title: "Gelin Kirpik ve Kaş Bakımı: Düğüne Kadar Zaman Planı",
    metaTitle: "Gelin Kirpik ve Kaş Bakımı: İpek Kirpik, Kaş Laminasyonu",
    description: "Düğün için kirpik ve kaş nasıl hazırlanır? İpek kirpik, kirpik lifting, takma kirpik, kaş şekillendirme ve laminasyonun zamanlaması; deneme, alerji testi ve düğün günü ipuçları.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["gelin kirpik", "ipek kirpik düğün", "kirpik lifting ne zaman", "gelin kaş", "kaş laminasyonu düğün"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kirpik ve kaş uygulamalarının düğüne göre zamanlaması, deneme ve alerji testi önerileri.",
    body: `Gözler, gelin fotoğraflarının en çok dikkat çeken bölümüdür. Kirpik ve kaşın düzgün görünmesi, makyajın etkisini artırır ve doğal bir bakış sağlar. Ancak bu uygulamaların her birinin oturma süresi ve olası yan etkileri farklı olduğu için **zamanlama** belirleyicidir.

## Kirpik seçenekleri

### İpek kirpik (kirpik uzatma)

Doğal kirpiklerin tek tek üzerine eklenen sentetik kirpiklerdir. Haftalarca kalabilir ve makyajsız da dolgun görünüm sağlar.

- **Zamanlama:** Düğünden birkaç gün önce uygulatmak, kirpiklerin oturmasına ve olası tahrişin geçmesine zaman tanır.
- **Deneme:** İlk kez yaptıracaksanız düğünden birkaç hafta önce bir deneme uygulaması yaptırın.
- **Dikkat:** Göz hassasiyeti olanlarda yapıştırıcıya karşı tepki görülebilir; uzmanınızdan alerji testi isteyin.

### Kirpik lifting

Kendi kirpiklerinize kalıcı bir kıvrım verir. Doğal görünümü sevenler için idealdir.

- **Zamanlama:** Düğünden yaklaşık bir-iki hafta önce yaptırmak, ilk günlerdeki sert görünümün yumuşamasını sağlar.

### Takma kirpik (şerit veya tutam)

Makyajcının düğün günü uyguladığı kirpiklerdir. Günün sonunda çıkarılır.

- Ağır şerit kirpikler gün boyunca yorabilir; tutam kirpikler daha doğal ve hafiftir.
- Makyaj denemesinde mutlaka deneyin. Bkz. [Gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi).

## Kaş seçenekleri

### Kaş şekillendirme (alma)

- Kaşlarınızı uzun süredir almıyorsanız, ilk şekillendirmeyi düğünden birkaç ay önce yaptırın; kaşların forma girmesi zaman alır.
- Son alımı düğünden birkaç gün önce yaptırın; kızarıklık geçmiş olur.
- Düğün sabahı kaş aldırmayın.

### Kaş laminasyonu

Kaş kıllarını yukarı doğru sabitleyerek dolgun ve düzenli bir görünüm sağlar.

- **Zamanlama:** Düğünden yaklaşık bir-iki hafta önce; ilk günlerdeki yoğun görünüm yumuşar.
- Hassas ciltlerde önceden test yaptırmak önemlidir.

### Kaş boyama ve kalıcı uygulamalar

- Kaş boyası düğünden birkaç gün önce yapılabilir.
- Kalıcı veya yarı kalıcı uygulamalar (pudralama, kıl tekniği gibi) iyileşme süresi gerektirir; düğünden aylar önce planlanmalı ve son haftalarda ilk kez yapılmamalıdır.

## Örnek zaman planı

1. **Üç-dört ay önce:** Kaş şekillendirmeye başlayın, kalıcı uygulama düşünüyorsanız bu dönemde yaptırın.
2. **Bir-iki ay önce:** İpek kirpik ve laminasyon denemesi.
3. **Bir-iki hafta önce:** Kirpik lifting ve kaş laminasyonu.
4. **Birkaç gün önce:** İpek kirpik, son kaş alımı ve boyama.
5. **Düğün günü:** Sadece makyaj ve takma kirpik.

Genel bakım takvimi için bkz. [Düğün öncesi gelin hazırlık takvimi](/rehber/dugun-oncesi-gelin-hazirlik-takvimi).

## Bakım ipuçları

- İpek kirpik sonrası ilk gün kirpikleri ıslatmayın; yağlı ürünlerden kaçının.
- Kirpiklerinizi ovmayın, düzenli olarak özel fırçayla tarayın.
- Kaş laminasyonu sonrası ilk gün kaşları ıslatmamak ve makyaj yapmamak önerilir; uzmanınızın talimatına uyun.

Cilt bakımı için bkz. [Gelin cilt bakımı](/rehber/gelin-cilt-bakimi).`,
    faq: [
      { q: "İpek kirpik düğünden kaç gün önce yapılmalı?", a: "Düğünden birkaç gün önce uygulatmak, kirpiklerin oturmasına ve olası tahrişin geçmesine zaman tanır. İlk kez yaptıracaksanız birkaç hafta önce deneme yapın." },
      { q: "Kirpik lifting mi ipek kirpik mi?", a: "Doğal görünümü sevenler için kirpik lifting, daha dolgun ve belirgin bir bakış isteyenler için ipek kirpik uygundur. Her ikisini de önceden denemek en doğrusudur." },
      { q: "Düğün öncesi kaş ne zaman alınmalı?", a: "Son kaş alımını düğünden birkaç gün önce yaptırın; böylece kızarıklık geçmiş olur. Düğün sabahı kaş aldırmayın." },
    ],
    services: [
      { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" },
      { label: "Makyaj", href: "/kategori/makyaj" },
    ],
    related: ["gelin-makyaj-denemesi", "gelin-cilt-bakimi", "dogal-gelin-makyaji", "dugun-oncesi-gelin-hazirlik-takvimi"],
  },
  {
    slug: "dugun-oncesi-dis-bakimi",
    title: "Düğün Öncesi Diş Bakımı: Fotoğraflarda Güzel Bir Gülüş",
    metaTitle: "Düğün Öncesi Diş Bakımı ve Diş Beyazlatma Zamanlaması",
    description: "Düğün fotoğraflarında güzel bir gülüş için diş bakımı nasıl planlanır? Diş taşı temizliği, beyazlatma zamanlaması, hassasiyet, tel tedavisi ve düğün haftası ipuçları.",
    audience: "cift",
    topic: "guzellik",
    keywords: ["düğün öncesi diş beyazlatma", "gelin diş bakımı", "düğün için diş", "diş beyazlatma ne zaman yapılmalı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Diş temizliği, beyazlatma ve olası tedavilerin düğüne göre zamanlaması ve düğün haftası ipuçları.",
    body: `Düğün günü yüzlerce kez gülümseyeceksiniz ve bu anların çoğu fotoğraflanacak. Sağlıklı ve bakımlı dişler hem kendinizi rahat hissetmenizi sağlar hem de fotoğraflara doğrudan yansır. Diş tedavileri zaman alabildiği için planlamaya erken başlamak gerekir.

> Bu yazı genel bilgilendirme amaçlıdır. Size uygun tedavi ve zamanlama için mutlaka bir diş hekimine danışın.

## Önce kontrol

Düğünden **birkaç ay önce** bir diş hekimi kontrolüne gidin:

- Tedavi gerektiren çürük, dolgu veya kanal tedavisi var mı?
- Diş eti sağlığınız nasıl?
- Beyazlatma için uygun musunuz?

Erken kontrol, olası tedavilerin düğüne yakın zamana kalmasını önler.

## Diş taşı temizliği

- Diş taşı temizliği, dişlerin daha temiz ve parlak görünmesini sağlar.
- Düğünden birkaç hafta önce yaptırmak, diş etlerinde olabilecek hassasiyetin geçmesine zaman tanır.
- Beyazlatma yaptıracaksanız temizlik genellikle beyazlatmadan önce yapılır.

## Diş beyazlatma

### Zamanlama

- Beyazlatma sonrası bazı kişilerde geçici hassasiyet görülebilir; bu nedenle düğünden **birkaç hafta önce** yaptırmak güvenlidir.
- İlk kez yaptıracaksanız sonucu ve hassasiyeti görmek için zamanınız olsun.

### Seçenekler

- **Muayenehane tipi beyazlatma:** Diş hekimi tarafından yapılır.
- **Ev tipi beyazlatma:** Hekimin hazırladığı plaklarla, onun önerdiği şekilde evde uygulanır.
- Hekim kontrolü olmadan yapılan uygulamalar dişlere ve diş etine zarar verebilir.

### Önemli not

Dolgu, kaplama ve lamina gibi restorasyonlar beyazlatmadan etkilenmez. Ön dişlerde restorasyon varsa renk uyumu için hekiminizle konuşun.

## Tel tedavisi ve şeffaf plaklar

- Tel tedavisi görüyorsanız, düğün tarihini ortodontistinize bildirin. Bazı durumlarda düğün için geçici düzenleme yapılabilir.
- Şeffaf plak kullananlar, düğün günü plakları ne kadar süre çıkarabileceklerini hekime sormalıdır.

## Düğün haftası ipuçları

1. Düğüne yakın günlerde yeni bir tedavi veya beyazlatma yaptırmayın.
2. Kahve, çay ve koyu renkli içecekleri azaltın; içtikten sonra su ile ağzınızı çalkalayın.
3. Düğün günü çantanızda diş fırçası, macun veya diş ipi bulundurun. Bkz. [Gelin düğün günü çantası](/rehber/gelin-dugun-gunu-cantasi).
4. Ruj seçerken dişlerinizin tonunu göz önüne alın; mavi alt tonlu kırmızı ve pembe rujlar dişleri daha beyaz gösterebilir.

## Damat için

Damadın gülüşü de fotoğraflarda en az gelininki kadar görünür. Aynı kontrol ve temizlik takvimi damat için de geçerlidir. Bkz. [Damat bakımı](/rehber/damat-bakimi).

Genel hazırlık için bkz. [Düğün öncesi gelin hazırlık takvimi](/rehber/dugun-oncesi-gelin-hazirlik-takvimi).`,
    faq: [
      { q: "Düğünden ne kadar önce diş beyazlatma yapılmalı?", a: "Beyazlatma sonrası geçici hassasiyet görülebildiği için düğünden birkaç hafta önce yaptırmak güvenlidir. Size uygun zamanlama için diş hekiminize danışın." },
      { q: "Diş taşı temizliği beyazlatmadan önce mi yapılır?", a: "Genellikle evet. Temizlik dişlerin yüzeyini hazırlar ve beyazlatmanın daha eşit sonuç vermesine yardımcı olur." },
      { q: "Tel tedavisi görürken düğün fotoğrafları nasıl olur?", a: "Düğün tarihinizi ortodontistinize bildirin. Bazı durumlarda düğün için geçici bir düzenleme yapılabilir; şeffaf plak kullananlar plakları ne kadar süre çıkarabileceklerini sormalıdır." },
    ],
    services: [
      { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" },
      { label: "Makyaj", href: "/kategori/makyaj" },
    ],
    related: ["gelin-cilt-bakimi", "damat-bakimi", "dugun-oncesi-gelin-hazirlik-takvimi", "gelin-dugun-gunu-cantasi"],
  },
  {
    slug: "dugunde-evcil-hayvan",
    title: "Düğünde Evcil Hayvan: Köpeğiniz veya Kediniz Düğüne Katılabilir mi?",
    metaTitle: "Düğünde Evcil Hayvan: Köpeğinizi Düğüne Getirmek",
    description: "Evcil hayvanınızı düğüne nasıl dahil edersiniz? Mekân izni, sorumlu kişi, fotoğraf çekimi, hayvanın konforu ve güvenliği, misafir alerjileri ve alternatif yollar.",
    audience: "cift",
    keywords: ["düğünde köpek", "düğünde evcil hayvan", "köpekle düğün fotoğrafı", "evcil hayvan nikah", "kedi düğün"],
    image: "/images/kategori/fotograf.webp",
    published: D,
    updated: D,
    excerpt: "Evcil hayvanı düğüne dahil etmek için mekân izni, güvenlik, konfor ve fotoğraf planlaması.",
    body: `Evcil hayvanlar birçok çift için ailenin bir üyesidir ve en önemli günde yanlarında olmalarını istemek çok doğaldır. Köpeğinizin yüzük taşıdığı ya da kedinizle çekilen bir fotoğraf unutulmaz anılar yaratabilir. Ancak kalabalık, gürültü ve uzun bir gün, hayvan için stresli olabilir; iyi bir planlama hem onun hem de misafirlerin rahatı için şarttır.

## Önce sorulacak soru: hayvanınız hazır mı?

- Kalabalık ve yabancı insanlar arasında sakin kalabiliyor mu?
- Yüksek müzik, alkış ve flaş ışıklarına nasıl tepki veriyor?
- Tasmayla uzun süre durabiliyor mu, temel komutlara uyuyor mu?

Hayvanınız ürkek veya kaygılıysa, düğünün tamamı yerine kısa bir bölümüne katılması daha doğru olacaktır. Kediler genellikle yeni ve kalabalık ortamlarda daha fazla strese girer; onları fotoğraf çekiminde ev ortamında dahil etmek daha uygundur.

## Mekân izni

- Her mekân evcil hayvan kabul etmez; anlaşmadan önce mutlaka sorun ve izni yazılı alın.
- Açık hava, bahçe ve kır düğünleri genellikle daha uygundur.
- Hayvanın dinlenebileceği sakin ve gölge bir alan olup olmadığını öğrenin.

Mekâna sorulacak diğer sorular için bkz. [Düğün salonuna sorulacak sorular](/rehber/dugun-salonuna-sorulacak-sorular).

## Sorumlu kişi şart

Siz gün boyu misafirlerle ilgileneceğiniz için hayvanınızdan sorumlu bir kişi belirleyin:

- Hayvanı tanıyan, güvendiğiniz bir aile üyesi veya arkadaş olabilir.
- Görevleri: mama ve su, tuvalet molaları, sakin kalmasına yardım ve gerektiğinde eve götürmek.
- Bazı şehirlerde evcil hayvan bakıcılığı hizmeti veren kişilerle de anlaşabilirsiniz.

## Hayvanınızı dahil etmenin yolları

1. **Tören bölümü:** Yüzük taşıyıcı veya çiçek çocuğu eşliğinde koridordan yürümek. Bkz. [Çiçek çocuğu](/rehber/cicek-cocugu).
2. **Fotoğraf çekimi:** Tören öncesi veya sonrası kısa bir çekim; sonra hayvan eve döner.
3. **Dış çekim:** Düğün öncesi veya sonrası ayrı bir gün, hayvanınızla rahatça fotoğraf çektirebilirsiniz. Bkz. [Düğün dış çekim fikirleri](/rehber/dugun-dis-cekim-fikirleri).
4. **Sembolik dahil etme:** Davetiyede, nikâh şekerinde veya pasta süslemesinde hayvanınızın çizimi.

## Konfor ve güvenlik

- Hayvanın su kabı, maması, tasması ve tuvalet poşetleri hazır olsun.
- Düğün kıyafeti (papyon, çiçekli tasma) hafif olmalı ve hareketini kısıtlamamalıdır; önceden giydirerek alıştırın.
- Misafirlerin hayvana yiyecek vermemesini rica edin; düğün yemekleri hayvanlar için zararlı olabilir.
- Havai fişek ve konfeti gibi efektler hayvanları ürkütebilir; o anlarda hayvanı uzaklaştırın. Bkz. [Düğün efektleri](/rehber/dugun-efektleri).

## Misafirleri düşünün

- Alerjisi veya hayvan korkusu olan misafirler olabilir; davetiyede veya mesajla önceden bilgi vermek nazik bir yaklaşımdır.
- Hayvanı yemek alanından ve çocuk oyun alanından uzak tutun. Bkz. [Düğünde çocuklar](/rehber/dugunde-cocuklar).

## Fotoğrafçıya bilgi verin

Fotoğrafçınıza hayvanınızın ne zaman ve ne kadar süreyle orada olacağını söyleyin. Hayvanlar uzun süre poz vermez; hızlı ve doğal kareler için kısa ve planlı bir çekim en iyi sonucu verir.`,
    faq: [
      { q: "Düğün salonuna köpek getirilebilir mi?", a: "Mekâna göre değişir. Her mekân evcil hayvan kabul etmez; anlaşmadan önce sorup izni yazılı almak gerekir. Açık hava ve bahçe mekânları genellikle daha uygundur." },
      { q: "Düğünde evcil hayvandan kim sorumlu olmalı?", a: "Hayvanı tanıyan, güvendiğiniz bir aile üyesi veya arkadaş sorumlu olmalıdır. Su, mama, tuvalet molaları ve gerektiğinde eve götürmek onun görevidir." },
      { q: "Kedi düğüne getirilir mi?", a: "Kediler kalabalık ve yeni ortamlarda genellikle daha fazla strese girer. Onları ev ortamında yapılan bir fotoğraf çekimiyle dahil etmek daha uygundur." },
    ],
    services: [
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
      { label: "Kır düğünü", href: "/kategori/kir-dugunu" },
    ],
    related: ["cicek-cocugu", "dugun-dis-cekim-fikirleri", "dugun-salonuna-sorulacak-sorular", "dugunde-cocuklar"],
  },
  {
    slug: "evlilik-sureci-adim-adim",
    title: "Evlilik Süreci Adım Adım: Kız İstemeden Düğüne Sıralama",
    metaTitle: "Evlilik Süreci Adım Adım: Kız İstemeden Düğüne Sıralama",
    description: "Evlilik süreci hangi sırayla ilerler? Tanışma, kız isteme, söz, nişan, hazırlık, resmî başvuru, kına, nikâh ve düğün aşamaları; her adımda yapılacaklar ve ilgili rehberler.",
    audience: "cift",
    keywords: ["evlilik süreci", "evlilik aşamaları", "kız isteme söz nişan sırası", "evlenmek için yapılacaklar", "evlilik adımları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kız istemeden düğüne kadar evlilik sürecinin aşamaları, sırası ve her adımda yapılacaklar.",
    body: `Türkiye'de evlilik süreci, geleneklerle resmî işlemlerin iç içe geçtiği birkaç aşamadan oluşur. Sıralama yöreye ve aileye göre değişebilir; bazı aileler bazı adımları birleştirir ya da atlar. Aşağıdaki rehber, en yaygın sıralamayı ve her adımda yapılacakları özetler.

## 1. Tanışma ve aileleri bilgilendirme

Çift evlenme kararı aldıktan sonra önce kendi ailelerine haber verir. Ailelerin birbirini tanıması için resmî olmayan bir tanışma da yapılabilir. Bu aşamada çiftin evlilik beklentilerini konuşması önemlidir. Bkz. [Evlilik öncesi sorulacak sorular](/rehber/evlilik-oncesi-sorulacak-sorular).

## 2. Kız isteme

Damat tarafı, aile büyükleriyle birlikte kız tarafını ziyaret eder ve resmî olarak kızı ister. Çiçek, çikolata ve kahve bu buluşmanın klasik unsurlarıdır. Bkz. [Kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## 3. Söz

Ailelerin evliliğe onay verdiği, genellikle yüzük takılan ve şerbet içilen samimi bir törendir. Bazı ailelerde kız isteme ile aynı gün yapılır. Bkz. [Nişan ve söz organizasyonu](/rehber/nisan-ve-soz-organizasyonu) ve [Söz kıyafeti](/rehber/soz-kiyafeti).

## 4. Nişan

Daha geniş katılımlı, yüzüklerin takılıp kurdelenin kesildiği tören. Nişanlılık dönemi de bu törenle başlar. Bkz. [Nişanlılık dönemi](/rehber/nisanlilik-donemi) ve [Nişan ile düğün arası](/rehber/nisan-ile-dugun-arasi).

## 5. Hazırlık dönemi

Bu dönem en uzun ve en yoğun aşamadır:

- Düğün tarihi ve mekân seçimi. Bkz. [Düğün tarihi seçimi](/rehber/dugun-tarihi-secimi).
- Bütçe planı. Bkz. [Düğün bütçesi nasıl hazırlanır](/rehber/dugun-butcesi-nasil-hazirlanir).
- Gelinlik, damatlık, fotoğrafçı, organizasyon ve diğer hizmetler.
- Çeyiz ve ev hazırlığı. Bkz. [Çeyiz listesi](/rehber/ceyiz-listesi).
- Davetli listesi ve davetiyeler.

Ayrıntılı liste için bkz. [Düğün hazırlık listesi](/rehber/dugun-hazirlik-listesi).

## 6. Resmî işlemler

- Evlilik sağlık raporu alınır. Bkz. [Evlilik sağlık raporu](/rehber/evlilik-saglik-raporu).
- Belediyenin evlendirme birimine başvuru yapılır ve nikâh tarihi belirlenir. Bkz. [Evlilik başvurusu nasıl yapılır](/rehber/evlilik-basvurusu-nasil-yapilir).
- Nikâh şahitleri belirlenir. Bkz. [Nikâh şahidi](/rehber/nikah-sahidi).

## 7. Kına gecesi

Genellikle düğünden önceki akşam, gelinin baba evinden ayrılmadan önceki son gece olarak yapılır. Bkz. [Kına gecesi nasıl yapılır](/rehber/kina-gecesi-nasil-yapilir) ve [Kına gecesi ne zaman yapılır](/rehber/kina-gecesi-ne-zaman-yapilir).

## 8. Nikâh

Resmî nikâh, evliliği hukuken geçerli kılan adımdır. Düğünle aynı gün veya ayrı bir günde kıyılabilir. Bkz. [Nikâh töreni nasıl olur](/rehber/nikah-toreni-nasil-olur) ve [Nikâh ve düğün aynı gün](/rehber/nikah-ve-dugun-ayni-gun).

## 9. Düğün

Gelin alma, düğün töreni, eğlence ve takı merasimi. Bkz. [Düğün günü akışı](/rehber/dugun-gunu-akisi).

## 10. Düğün sonrası

- Balayı. Bkz. [Balayı planlama rehberi](/rehber/balayi-planlama-rehberi).
- Resmî kayıt güncellemeleri. Bkz. [Evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler).
- Gelin görme ziyaretleri ve teşekkür mesajları.

## Süreç ne kadar sürer?

Kız istemeden düğüne kadar geçen süre ailelere, mekân müsaitliğine ve hazırlık temposuna göre birkaç aydan bir yılı aşan sürelere kadar değişebilir. Hazırlık takvimini düğün tarihinden geriye doğru planlamak en sağlıklı yaklaşımdır.`,
    faq: [
      { q: "Evlilik süreci hangi sırayla ilerler?", a: "En yaygın sıralama tanışma, kız isteme, söz, nişan, hazırlık dönemi, resmî işlemler, kına gecesi, nikâh ve düğündür. Sıralama yöreye ve aileye göre değişebilir." },
      { q: "Söz ve nişan aynı gün yapılabilir mi?", a: "Bazı aileler söz ile kız istemeyi aynı gün yapar, bazıları ise sözü atlayarak doğrudan nişan yapar. Bu tamamen ailelerin tercihine bağlıdır." },
      { q: "Kız istemeden düğüne ne kadar süre geçer?", a: "Ailelere, mekân müsaitliğine ve hazırlık temposuna göre birkaç aydan bir yılı aşan sürelere kadar değişebilir." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" },
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["kiz-isteme-rehberi", "nisan-ve-soz-organizasyonu", "dugun-hazirlik-listesi", "evlilik-basvurusu-nasil-yapilir", "nikah-toreni-nasil-olur"],
  },
  {
    slug: "dugune-bir-ay-kala",
    title: "Düğüne Bir Ay Kala Yapılacaklar: Hafta Hafta Kontrol Listesi",
    metaTitle: "Düğüne Bir Ay Kala Yapılacaklar: Hafta Hafta Liste",
    description: "Düğüne bir ay kala neler yapılmalı? Tedarikçi teyitleri, davetli sayısı, oturma planı, son provalar, ödeme takvimi ve düğün günü akışı için hafta hafta kontrol listesi.",
    audience: "cift",
    keywords: ["düğüne bir ay kala", "düğün öncesi son ay", "düğün kontrol listesi", "düğüne 30 gün kala yapılacaklar"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğünden önceki son ay için hafta hafta yapılacaklar ve teyit edilmesi gerekenler.",
    body: `Düğüne bir ay kala büyük kararların çoğu verilmiş olmalıdır. Bu dönem, yeni işler başlatmak yerine **teyit etmek, netleştirmek ve sadeleştirmek** dönemidir. Aşağıdaki liste, son ayı dört haftaya bölerek ilerler.

## Dördüncü hafta (düğüne dört hafta kala)

- **Davetiyeler:** Dağıtım tamamlanmış olmalı; eksik kalanları bu hafta bitirin. Bkz. [Davetiye ne zaman gönderilir](/rehber/davetiye-ne-zaman-gonderilir).
- **Gelinlik ve damatlık:** Son prova tarihlerini belirleyin. Bkz. [Gelinlik provası](/rehber/gelinlik-provasi).
- **Saç ve makyaj:** Deneme yapılmadıysa bu hafta yapın. Bkz. [Gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi).
- **Resmî işlemler:** Nikâh başvurusu ve belgeler tamam mı kontrol edin. Bkz. [Evlilik başvurusu nasıl yapılır](/rehber/evlilik-basvurusu-nasil-yapilir).

## Üçüncü hafta

- **Tedarikçi teyitleri:** Mekân, fotoğrafçı, müzik, çiçekçi, pasta ve ulaşım firmalarını arayıp tarih, saat ve adresleri teyit edin.
- **Düğün günü akışı:** Saat saat bir program hazırlayın ve tedarikçilerle paylaşın. Bkz. [Düğün günü akışı](/rehber/dugun-gunu-akisi).
- **Müzik listesi:** Giriş, ilk dans ve özel anlar için şarkıları DJ veya orkestraya iletin. Bkz. [DJ şarkı listesi hazırlama](/rehber/dj-sarki-listesi-hazirlama).
- **Fotoğraf listesi:** Fotoğrafçıya olmazsa olmaz karelerin listesini verin. Bkz. [Düğün aile fotoğrafı listesi](/rehber/dugun-aile-fotografi-listesi).

## İkinci hafta

- **Katılım teyidi:** Cevap vermeyen misafirleri arayın, kesin sayıyı çıkarın. Bkz. [LCV nedir](/rehber/lcv-nedir).
- **Oturma planı:** Kesin sayıya göre masa düzenini hazırlayın. Bkz. [Oturma planı nasıl yapılır](/rehber/oturma-plani-nasil-yapilir).
- **Mekâna kesin sayı:** Mekân ve catering firmasına kesin misafir sayısını bildirin.
- **Ödemeler:** Kalan ödemelerin tarihlerini ve tutarlarını tek bir listede toplayın; düğün günü kime ne ödeneceğini netleştirin.
- **Şehir dışı misafirler:** Konaklama ve ulaşım bilgilerini paylaşın. Bkz. [Şehir dışı misafir konaklama](/rehber/sehir-disi-misafir-konaklama).

## Son hafta

Son haftanın ayrıntılı listesi için bkz. [Düğün öncesi son hafta](/rehber/dugun-oncesi-son-hafta). Kısaca:

- Gelinlik ve damatlığı teslim alın.
- Düğün günü çantasını hazırlayın. Bkz. [Gelin düğün günü çantası](/rehber/gelin-dugun-gunu-cantasi).
- Görevli yakınlara (sağdıç, nedime, koordinatör) görevlerini hatırlatın.
- Uyku ve beslenmenize dikkat edin. Bkz. [Düğün öncesi beslenme](/rehber/dugun-oncesi-beslenme).

## Bu dönemde yapılmaması gerekenler

- Yeni bir cilt uygulaması, saç rengi değişikliği veya diyet denemeyin.
- Son dakikada yeni tedarikçi eklemekten kaçının; mevcut planı sadeleştirin.
- Her işi kendiniz yapmaya çalışmayın; görev dağıtın.

## Stres yönetimi

Son ay heyecan ve yorgunluğun en yoğun olduğu dönemdir. Haftada en az bir akşamı düğün konuşmadan geçirmek, ilişkinizi ve enerjinizi korur. Bkz. [Düğün stresiyle başa çıkma](/rehber/dugun-stresiyle-basa-cikma).`,
    faq: [
      { q: "Düğüne bir ay kala neler yapılmalı?", a: "Davetiyelerin dağıtımı tamamlanmalı, tedarikçiler teyit edilmeli, düğün günü akışı hazırlanmalı, kesin misafir sayısı ve oturma planı çıkarılmalı, son provalar yapılmalıdır." },
      { q: "Mekâna kesin misafir sayısı ne zaman bildirilir?", a: "Mekâna göre değişmekle birlikte genellikle düğünden bir-iki hafta önce istenir. Sözleşmenizdeki tarihi kontrol edin." },
      { q: "Son ayda nelerden kaçınmak gerekir?", a: "Yeni cilt uygulamaları, saç rengi değişikliği, ani diyetler ve son dakikada yeni tedarikçi eklemek gibi riskli değişikliklerden kaçınmak gerekir." },
    ],
    services: [
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
    ],
    related: ["dugun-oncesi-son-hafta", "dugun-hazirlik-listesi", "dugun-gunu-akisi", "oturma-plani-nasil-yapilir"],
  },
  {
    slug: "dugun-oncesi-epilasyon",
    title: "Düğün Öncesi Epilasyon: Ağda, Lazer ve Zamanlama",
    metaTitle: "Düğün Öncesi Epilasyon: Ağda, Lazer ve Zamanlama Rehberi",
    description: "Düğün öncesi epilasyon ne zaman yapılmalı? Ağda, lazer, iğneli epilasyon ve tıraşın farkları; seans planı, cilt tahrişini önleme, kına ve balayı öncesi zamanlama önerileri.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["düğün öncesi epilasyon", "gelin ağda ne zaman", "düğün öncesi lazer", "gelin lazer epilasyon", "balayı öncesi ağda"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Ağda, lazer ve diğer epilasyon yöntemlerinin düğüne ve balayına göre zamanlaması.",
    body: `Gelinlik, kına kıyafeti ve balayı için pürüzsüz bir cilt, birçok gelinin hazırlık listesinde yer alır. Ancak epilasyon yöntemlerinin her birinin cilt üzerindeki etkisi ve iyileşme süresi farklıdır. Yanlış zamanlama, düğün günü kızarıklık veya tahrişle karşılaşmanıza neden olabilir.

> Bu yazı genel bilgilendirme amaçlıdır. Cilt tipinize ve sağlık durumunuza uygun yöntem ve seans planı için bir dermatoloğa veya uzmana danışın.

## Yöntemler

### Lazer epilasyon

Kıl köklerini hedefleyerek uzun süreli azalma sağlar. Birden fazla seans gerektirir ve seanslar arasında belirli aralıklar bırakılır.

- **Zamanlama:** Düğünden **aylar önce** başlamak gerekir; seans sayısı ve aralıkları kişiye göre değişir.
- **Son seans:** Düğüne çok yakın yapılmamalıdır; ciltte kızarıklık ve hassasiyet görülebilir. Uzmanınızla birlikte son seans tarihini planlayın.
- Güneşlenmiş ciltte lazer uygulaması önerilmeyebilir; yaz düğünlerinde bunu dikkate alın.

### Ağda

Kılları kökünden alır, sonuç birkaç hafta sürer.

- **Zamanlama:** Düğünden birkaç gün önce yaptırmak, olası kızarıklığın geçmesine zaman tanır.
- İlk kez ağda yaptıracaksanız düğünden haftalar önce bir deneme yapın; cildinizin tepkisini görün.
- Yüz bölgesi için ağda yapılacaksa makyaj öncesi cildin dinlenmesi önemlidir.

### İğneli epilasyon

Kıl kıl uygulanan ve kalıcılık hedefleyen bir yöntemdir; küçük bölgelerde tercih edilir. Uzun süreli bir tedavi süreci gerektirir ve düğüne yakın başlanmamalıdır.

### Tıraş ve krem

Hızlı ve pratik ama kısa sürelidir. Düğün günü veya bir gün önce son rötuş için kullanılabilir. Hassas ciltlerde yeni bir ürünü düğüne yakın denemeyin.

## Örnek zaman planı

1. **Altı ay ve daha önce:** Lazer epilasyon düşünüyorsanız uzman görüşmesi ve seanslara başlama.
2. **Bir-iki ay önce:** Ağda yaptırmıyorsanız bir deneme yapın.
3. **Son lazer seansı:** Uzmanın önerdiği aralıkla, düğüne yeterince önce.
4. **Birkaç gün önce:** Ağda.
5. **Düğün günü:** Gerekirse sadece küçük rötuşlar.

Genel hazırlık takvimi için bkz. [Düğün öncesi gelin hazırlık takvimi](/rehber/dugun-oncesi-gelin-hazirlik-takvimi).

## Kına ve balayı zamanlaması

- **Kına gecesi:** Kına düğünden önce yapılıyorsa epilasyonu kına öncesine planlayın. Kına yakılan ellerde yeni epilasyon tahriş yapabilir. Bkz. [Kına gecesi ne zaman yapılır](/rehber/kina-gecesi-ne-zaman-yapilir).
- **Balayı:** Deniz ve güneşli bir balayı için ağdayı düğünden birkaç gün önce yaptırmak çoğu zaman balayına da yeter. Epilasyon sonrası güneşe ve deniz suyuna maruz kalmadan önce cildin dinlenmesine dikkat edin. Bkz. [Balayı valizi listesi](/rehber/balayi-valizi-listesi).

## Cilt tahrişini önleme

- Epilasyondan sonraki gün yoğun parfüm, alkollü ürün ve sıcak duştan kaçının.
- Nemlendirici kullanın; ancak ağır ve yağlı ürünler gözenekleri tıkayabilir.
- Batık kılları önlemek için uzmanın önerdiği şekilde nazik peeling yapın.
- Bronzlaştırıcı veya kendinden bronzlaştırıcı uygulayacaksanız epilasyondan sonra yapın.

Cilt bakımı için bkz. [Gelin cilt bakımı](/rehber/gelin-cilt-bakimi).`,
    faq: [
      { q: "Düğünden kaç gün önce ağda yapılmalı?", a: "Düğünden birkaç gün önce yaptırmak, olası kızarıklığın geçmesine zaman tanır. İlk kez yaptıracaksanız haftalar önce bir deneme yapın." },
      { q: "Lazer epilasyona düğünden ne kadar önce başlanmalı?", a: "Lazer birden fazla seans gerektirdiği için düğünden aylar önce başlamak gerekir. Son seansın tarihini uzmanınızla birlikte, düğüne yeterince önce olacak şekilde planlayın." },
      { q: "Balayı için ayrıca ağda yaptırmak gerekir mi?", a: "Düğünden birkaç gün önce yapılan ağda çoğu zaman balayına da yeter. Güneşe ve deniz suyuna maruz kalmadan önce cildin dinlenmesine dikkat edin." },
    ],
    services: [
      { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" },
      { label: "Kuaför", href: "/kategori/kuafor" },
    ],
    related: ["gelin-cilt-bakimi", "dugun-oncesi-gelin-hazirlik-takvimi", "gelin-kirpik-ve-kas-bakimi", "balayi-valizi-listesi"],
  },
];
