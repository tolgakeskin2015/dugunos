import type { Guide } from "./types";

/**
 * Evlilikle ilgili hukuki konular. Genel bilgilendirmedir; her yazıda kaynak ve "uzmana/kuruma danışın" uyarısı bulunur.
 * Mevzuatı değişebilecek konularda kesin hüküm yerine güncel durumu teyit etme yolu gösterilir.
 */
const D = "2026-12-16";
const NOT = "> Bu yazı genel bilgilendirme amaçlıdır, hukuki danışmanlık yerine geçmez. Mevzuat ve yargı kararları değişebilir; kişisel durumunuz için bir avukata veya ilgili kuruma danışın.";

export const EK_HUKUK: Guide[] = [
  {
    slug: "evlilikte-mal-rejimi",
    title: "Evlilikte Mal Rejimi: Edinilmiş Mallara Katılma ve Mal Ayrılığı Sözleşmesi",
    metaTitle: "Evlilikte Mal Rejimi Nedir? Mal Ayrılığı Sözleşmesi Rehberi",
    description: "Evlilikte mal rejimi nedir? Yasal rejim olan edinilmiş mallara katılma, kişisel mallar, mal ayrılığı sözleşmesi nasıl ve nerede yapılır; evlenmeden önce bilinmesi gerekenler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["mal rejimi", "edinilmiş mallara katılma", "mal ayrılığı sözleşmesi", "evlilik sözleşmesi", "kişisel mal"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Evlendiğiniz anda bir mal rejimine tabi olursunuz. Yasal rejim nedir, hangi mallar kişisel sayılır, mal ayrılığı sözleşmesi nasıl yapılır?",
    body: `Düğün hazırlığında en az konuşulan ama en önemli konulardan biri mal rejimidir. Mal rejimi, evlilik süresince eşlerin edindiği malların kime ait olacağını ve evlilik sona erdiğinde nasıl paylaşılacağını belirleyen kurallar bütünüdür.

${NOT}

## Yasal mal rejimi: edinilmiş mallara katılma

Türk Medeni Kanunu'na göre eşler aksini kararlaştırmadıkça **edinilmiş mallara katılma** rejimine tabi olur. Bu rejim, 1 Ocak 2002'de yürürlüğe giren Medeni Kanun ile yasal rejim haline gelmiştir.

Bu rejimde her eşin malları iki gruba ayrılır:

- **Edinilmiş mallar:** Evlilik süresince karşılığı verilerek elde edilen mallar. Örneğin çalışma karşılığı kazanılan gelir ve bu gelirle alınan ev, araç, birikim.
- **Kişisel mallar:** Yalnızca bir eşin kişisel kullanımına yarayan eşyalar, evlilikten önce sahip olunan mallar, evlilik sırasında miras veya bağış (hediye) yoluyla gelen mallar ve manevi tazminat alacakları.

Evlilik boşanma veya ölüm gibi nedenlerle sona erdiğinde, kural olarak edinilmiş mallar üzerinden bir **katılma alacağı** hesaplanır; kişisel mallar ise sahibinde kalır. Hesaplamanın ayrıntıları (denkleştirme, değer artışı gibi) teknik konulardır ve somut duruma göre değişir.

## Diğer mal rejimleri

Medeni Kanun, eşlere yasal rejim yerine şu rejimlerden birini seçme imkânı tanır:

| Rejim | Kısaca |
|---|---|
| Mal ayrılığı | Her eş kendi mallarının sahibidir; evlilik bitince kural olarak paylaşım yapılmaz. |
| Paylaşmalı mal ayrılığı | Mal ayrılığına benzer; ancak eşlerin birlikte kullanmak için edindiği mallar paylaşılır. |
| Mal ortaklığı | Eşlerin malları (kişisel mallar hariç) ortak mal sayılır. |

## Mal rejimi sözleşmesi nasıl yapılır?

Yasal rejim dışında bir rejim seçmek isteyen çiftler **mal rejimi sözleşmesi** yapar. Sözleşme:

- Evlenmeden önce veya evlilik sırasında yapılabilir.
- **Noterde** düzenlenir veya onaylanır.
- Evlenmeden önce, evlenme başvurusu sırasında seçilen rejimin yazılı olarak bildirilmesi de mümkündür. Bu seçeneğin nasıl uygulandığını başvuracağınız evlendirme memurluğuna sorun.
- Sözleşmenin geçerli olması için tarafların ayırt etme gücüne sahip olması gerekir.

## Kimler mal rejimi sözleşmesini düşünmeli?

Bu bir karar meselesidir ve her çift için farklıdır. Çiftlerin sık olarak değerlendirdiği durumlar:

- Eşlerden birinin şirket ortaklığı veya kendi işi varsa
- Evlilik öncesinde önemli bir mal varlığı veya aile işletmesi payı varsa
- Daha önce evlenmiş ve çocukları olan eşler
- Eşlerin mali konularda açık ve önceden belirlenmiş kurallar istemesi

Mal rejimi sözleşmesi bir güvensizlik işareti olarak görülmek zorunda değildir; birçok çift için açık konuşmanın ve ileride doğabilecek anlaşmazlıkları önlemenin bir yoludur.

## Evlenmeden önce konuşulacak sorular

- Evlilik öncesi birikimlerimiz ve borçlarımız neler?
- Ev veya araç kimin adına alınacak, kim ödeyecek?
- Aileden gelecek yardımlar (ev, arsa, para) bağış mı, borç mu?
- Ortak hesap mı, ayrı hesaplar mı?

Bu soruları konuşmak, hangi rejimi seçerseniz seçin evliliğin mali tarafını rahatlatır. Avukat veya noterle görüşmeden önce bu soruların cevaplarını not almanız görüşmeyi verimli kılar.`,
    faq: [
      { q: "Türkiye'de yasal mal rejimi nedir?", a: "Eşler aksini kararlaştırmadıkça edinilmiş mallara katılma rejimi uygulanır. Bu rejimde evlilik süresince karşılığı verilerek edinilen mallar paylaşıma konu olurken, kişisel mallar sahibinde kalır." },
      { q: "Mal ayrılığı sözleşmesi nerede yapılır?", a: "Mal rejimi sözleşmesi noterde düzenlenir veya onaylanır. Evlenmeden önce, evlenme başvurusu sırasında seçilen rejimin yazılı bildirilmesi de mümkündür; uygulamayı evlendirme memurluğuna sorun." },
      { q: "Mal rejimi sözleşmesi evlendikten sonra yapılabilir mi?", a: "Evet. Mal rejimi sözleşmesi evlenmeden önce veya evlilik sırasında yapılabilir." },
      { q: "Evlilikte miras kalan mal paylaşılır mı?", a: "Edinilmiş mallara katılma rejiminde miras yoluyla gelen mallar kişisel mal sayılır ve kural olarak paylaşıma girmez. Somut durum için bir avukata danışın." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["nikah-icin-gerekli-belgeler", "dugun-takilari-kime-aittir", "evlilik-sonrasi-resmi-islemler"],
    sources: [
      { label: "Türk Medeni Kanunu (4721 sayılı) — mevzuat.gov.tr", href: "https://www.mevzuat.gov.tr" },
    ],
  },
  {
    slug: "evlenince-soyadi",
    title: "Evlenince Soyadı Ne Olur? Kadının Soyadı ve Güncel Hukuki Durum",
    metaTitle: "Evlenince Soyadı Değişir mi? Kadının Soyadı Güncel Durum",
    description: "Evlenen kadın kocasının soyadını almak zorunda mı? Anayasa Mahkemesi'nin TMK 187 iptal kararı, yürürlük tarihi, nüfus uygulaması ve evlilik sonrası kimlik-pasaport işlemleri.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlenince soyadı", "kadının soyadı", "kızlık soyadı kullanma", "tmk 187", "çift soyadı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Anayasa Mahkemesi kararından sonra kadının soyadı konusunda ne değişti, nüfusta uygulama nasıl? Evlenmeden önce bilmeniz gerekenler.",
    body: `Evlenen kadının soyadı, Türkiye'de uzun süre tartışılan ve son yıllarda önemli değişiklikler yaşanan bir konudur. Bu yazıda konuyu bilinen tarihleri ve kararlarıyla, ama kesin olmayan noktaları da açıkça belirterek özetliyoruz.

${NOT}

## Eski kural neydi?

Türk Medeni Kanunu'nun 187. maddesi, kadının evlenmekle kocasının soyadını alacağını düzenliyordu. Kadın, evlendirme memuruna veya sonradan nüfus müdürlüğüne yazılı başvuruyla önceki soyadını kocasının soyadının önünde kullanabiliyordu. Kadının yalnızca kendi soyadını kullanması ise kanunda öngörülmüyordu.

## Anayasa Mahkemesi kararı

Anayasa Mahkemesi, 22 Şubat 2023 tarihli kararıyla (E.2022/155, K.2023/38) bu hükmü **eşitlik ilkesine aykırı bularak iptal etti**. Karar, yayımından dokuz ay sonra, **28 Ocak 2024'te** yürürlüğe girdi.

## Şu an uygulama nasıl?

İptal kararından sonra yerine kesinleşmiş yeni bir kanun hükmü getirilmesi için çeşitli teklifler gündeme geldi. Bu yazının güncellendiği tarih itibarıyla, uygulamada şu tablo öne çıkıyor:

- Nüfus kayıtlarında evlenen kadına kocasının soyadı işlenmeye devam edebiliyor ve kadının önceki soyadını önüne ekleme imkânı kullanılıyor.
- Yalnızca kendi soyadını kullanmak isteyen kadınların bu talebi idari olarak her zaman kabul edilmeyebiliyor; bu durumda **mahkeme yoluyla** soyadı talebinde bulunulduğu ve mahkemelerin Anayasa Mahkemesi kararını dayanak aldığı görülüyor.

Bu konu aktif olarak değişebilir. **Evlenmeden önce nikâhı kıyacağınız evlendirme memurluğuna ve nüfus müdürlüğüne güncel uygulamayı sorun**; gerekirse bir avukattan görüş alın.

## Evlenmeden önce karar verin

Soyadı konusunu nikâh başvurusundan önce konuşmak işleri kolaylaştırır:

- Kendi soyadınızı önde kullanmak istiyorsanız bunu **nikâh başvurusu sırasında** yazılı olarak belirtin.
- Mesleki olarak tanınan bir isminiz varsa (avukat, doktor, akademisyen, sanatçı) soyadı değişikliğinin diplomalar, oda kayıtları ve yayınlar üzerindeki etkisini düşünün.

## Soyadı değişirse hangi belgeler yenilenir?

Soyadınız değişirse şu işlemleri planlayın:

- Kimlik kartı yenileme (nüfus müdürlüğünden randevuyla)
- Pasaport ve sürücü belgesi
- Banka hesapları, kredi kartları
- İşyeri, SGK ve vergi kayıtları
- Diploma ve mesleki belgeler (gerekiyorsa şerh)
- Tapu, araç ruhsatı ve sözleşmeler

> **Balayı uyarısı:** Biletler pasaporttaki isimle birebir aynı olmalıdır. Yeni pasaportunuz hazır değilse balayı rezervasyonunu mevcut pasaportunuzdaki adla yapın.

Evlilik sonrası diğer işlemler için [evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler) rehberimize bakın.`,
    faq: [
      { q: "Evlenen kadın kocasının soyadını almak zorunda mı?", a: "Anayasa Mahkemesi bu zorunluluğu öngören TMK 187'yi iptal etti ve karar 28 Ocak 2024'te yürürlüğe girdi. Ancak nüfus uygulaması tam olarak netleşmediği için evlenmeden önce evlendirme memurluğu ve nüfus müdürlüğünden güncel uygulamayı teyit edin." },
      { q: "Kızlık soyadımı kocamın soyadının önünde kullanabilir miyim?", a: "Uygulamada bu imkân kullanılmaya devam ediyor. Bunu nikâh başvurusu sırasında yazılı olarak belirtmeniz en kolay yoldur." },
      { q: "Evlendikten sonra kimliğimi yenilemem gerekir mi?", a: "Soyadınız değişirse kimlik kartınızı, pasaportunuzu ve sürücü belgenizi yenilemeniz gerekir. Kimlik yenileme için nüfus müdürlüğünden randevu alınır." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }],
    related: ["nikah-icin-gerekli-belgeler", "evlilik-sonrasi-resmi-islemler", "balayi-planlama-rehberi"],
    sources: [
      { label: "Anayasa Mahkemesi Norm Kararlar Bilgi Bankası (E.2022/155, K.2023/38)", href: "https://normkararlarbilgibankasi.anayasa.gov.tr" },
      { label: "T.C. Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", href: "https://www.nvi.gov.tr" },
    ],
  },
  {
    slug: "yabanci-ile-evlilik",
    title: "Yabancı Uyruklu Biriyle Evlilik: Türkiye'de Nikâh İçin Belgeler ve Süreç",
    metaTitle: "Yabancı ile Evlilik: Türkiye'de Nikâh Belgeleri ve Süreç",
    description: "Yabancı uyruklu biriyle Türkiye'de evlenmek için gerekli belgeler: evlenme ehliyet belgesi, apostil, noter onaylı tercüme, sağlık raporu ve yurt dışındaki evliliğin bildirimi.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["yabancı ile evlilik", "yabancı ile evlenmek için gerekli belgeler", "apostil", "bekarlık belgesi", "yurt dışında evlilik tescil"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Eşiniz yabancı uyrukluysa nikâh için ek belgeler gerekir. Apostil, tercüme ve evlenme ehliyet belgesi süreci adım adım.",
    body: `Türk vatandaşı ile yabancı uyruklu birinin Türkiye'de evlenmesi mümkündür; ancak yabancı eşin kendi ülkesinden getirmesi gereken belgeler süreci uzatabilir. Bu yüzden hazırlığa erken başlamak önemlidir.

${NOT}

## Yabancı eşten genellikle istenen belgeler

Belgeler ülkeye ve memurluğa göre değişebilir. Yaygın olarak istenenler:

- **Evlenme ehliyet belgesi (bekârlık / evlenmeye engel olmadığına dair belge):** Yabancı eşin kendi ülkesinin yetkili makamlarından veya Türkiye'deki konsolosluğundan alınır.
- **Doğum belgesi:** Bazı memurluklar ister.
- **Pasaport** ve noter onaylı Türkçe tercümesi
- **Vesikalık fotoğraflar**
- **Sağlık raporu:** Türkiye'de alınır; Türk eşle aynı süreç.
- Daha önce evlenip boşanmışsa **boşanma kararı** ve gerekiyorsa Türkiye'de tanıma/tenfiz durumu.

## Apostil ve tercüme

Yabancı ülkede düzenlenen belgelerin Türkiye'de geçerli olması için:

1. Belge, Lahey Apostil Sözleşmesi'ne taraf ülkelerde **apostil şerhi** ile onaylanır. Taraf olmayan ülkelerde konsolosluk onayı gerekir.
2. Apostilli belge Türkiye'de yeminli tercümana tercüme ettirilir ve **noter onayı** yapılır.

Belgelerin geçerlilik süreleri ülkeye göre değişir. Tercüme ve noter işlemlerini nikâh başvurusuna yakın, ama son dakikaya bırakmadan yapın.

## Nikâh günü tercüman

Yabancı eş Türkçe bilmiyorsa nikâh sırasında **tercüman** bulunması istenir. Bazı belediyeler yeminli tercüman şartı arar; bunu başvuruda sorun.

## Yurt dışında evlenirseniz

Türk vatandaşları yurt dışında yerel makamlar önünde veya Türk konsolosluklarında evlenebilir. Yerel makamlar önünde yapılan evliliğin Türkiye'deki nüfus kayıtlarına işlenmesi için **dış temsilciliğe veya Türkiye'de nüfus müdürlüğüne bildirilmesi** gerekir. Bildirim için evlilik belgesinin apostilli ve tercümeli olması istenir.

## Evlilik sonrası: ikamet ve vatandaşlık

- Yabancı eş Türkiye'de yaşayacaksa **aile ikamet izni** başvurusu gündeme gelir. Güncel koşullar için Göç İdaresi Başkanlığı'nın resmî sitesini kontrol edin.
- Evlilik yoluyla vatandaşlık başvurusu belirli bir süre evli kalma ve aile birliği içinde yaşama gibi şartlara bağlıdır; şartlar mevzuatla değişebilir.

## Zaman planı önerisi

| Ne zaman? | Ne yapılır? |
|---|---|
| 4–6 ay önce | Yabancı eşin ülkesinden hangi belgelerin isteneceğini memurluk ve konsoloslukla netleştirin |
| 3–4 ay önce | Belgeleri temin edin, apostil yaptırın |
| 1–2 ay önce | Yeminli tercüme ve noter onayı, sağlık raporu |
| Başvuru | Evlendirme memurluğuna çift olarak başvurun, tercüman ihtiyacını belirtin |

Genel nikâh süreci için [nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler) rehberimize bakın.`,
    faq: [
      { q: "Yabancı biriyle Türkiye'de evlenmek için hangi belgeler gerekir?", a: "Genellikle yabancı eşten evlenme ehliyet belgesi, pasaport, doğum belgesi ve bunların apostilli, noter onaylı Türkçe tercümeleri istenir. Sağlık raporu Türkiye'de alınır. Liste ülkeye ve memurluğa göre değişebilir." },
      { q: "Apostil nedir?", a: "Lahey Apostil Sözleşmesi'ne taraf bir ülkede düzenlenen resmî belgenin, diğer taraf ülkelerde geçerli olması için yetkili makamın koyduğu onay şerhidir." },
      { q: "Yurt dışında yaptığım evliliği Türkiye'ye bildirmem gerekir mi?", a: "Evet. Yerel makamlar önünde yapılan evliliğin nüfus kayıtlarına işlenmesi için dış temsilciliğe veya Türkiye'de nüfus müdürlüğüne bildirilmesi gerekir." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Otel düğünü", href: "/kategori/otel-dugunu" }],
    related: ["nikah-icin-gerekli-belgeler", "evlenince-soyadi", "evlilik-sonrasi-resmi-islemler"],
    sources: [
      { label: "T.C. Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", href: "https://www.nvi.gov.tr" },
      { label: "T.C. Dışişleri Bakanlığı Konsolosluk Bilgileri", href: "https://www.mfa.gov.tr" },
      { label: "Göç İdaresi Başkanlığı", href: "https://www.goc.gov.tr" },
    ],
  },
  {
    slug: "evlilik-sonrasi-resmi-islemler",
    title: "Evlendikten Sonra Yapılacak Resmî İşlemler: Kontrol Listesi",
    metaTitle: "Evlendikten Sonra Yapılacak Resmî İşlemler Listesi",
    description: "Nikâhtan sonra yapılacak resmî işlemler: kimlik ve pasaport yenileme, adres beyanı, SGK eş kaydı, banka ve işyeri bildirimleri, sigorta ve evlilik cüzdanı için kontrol listesi.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlendikten sonra yapılacaklar", "evlilik sonrası kimlik değişikliği", "adres değişikliği", "sgk eş kaydı", "evlilik cüzdanı"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Düğün bitti, peki şimdi? Kimlikten adrese, SGK'dan bankaya kadar nikâhtan sonraki ilk haftalarda halletmeniz gereken resmî işler.",
    body: `Nikâh kıyıldıktan sonra evliliğiniz memurluk tarafından nüfus kayıtlarına bildirilir. Ancak bazı işlemleri sizin yapmanız gerekir. Bu liste, düğün yorgunluğunda unutulabilecek resmî işleri bir araya getiriyor.

${NOT}

## İlk hafta

- **Evlilik cüzdanınızı** güvenli bir yerde saklayın; fotokopisini ve dijital kopyasını alın.
- e-Devlet üzerinden **nüfus kayıt örneğinizi** kontrol edin; medeni hâlinizin güncellendiğinden emin olun.

## Kimlik, pasaport ve ehliyet

Soyadınız değiştiyse ([soyadı rehberi](/rehber/evlenince-soyadi)):

- **Kimlik kartı:** Nüfus müdürlüğünden randevu alarak yenileyin.
- **Pasaport:** Yeni kimlikten sonra pasaport başvurusu yapın. Seyahat planınız varsa sıralamayı dikkatli kurun.
- **Sürücü belgesi:** Yeni kimlik bilgilerinizle güncelleyin.

Soyadınız değişmediyse kimlik yenileme zorunlu olmayabilir; medeni hâl bilgisi nüfus kayıtlarında güncellenir.

## Adres

- Yeni eve taşındıysanız **adres beyanını** yasal süresi içinde yapın. Beyan e-Devlet üzerinden veya nüfus müdürlüğünde yapılabilir; yasal süre ve belgeleri resmî kaynaktan kontrol edin.
- Elektrik, su, doğalgaz ve internet aboneliklerini yeni adrese veya yeni isme taşıyın.

## Sağlık sigortası ve SGK

- Eşlerden biri çalışmıyorsa, çalışan eşin üzerinden **genel sağlık sigortası kapsamında bakmakla yükümlü olunan kişi** olarak kaydedilip kaydedilemeyeceğini SGK'dan öğrenin.
- Özel sağlık sigortası varsa eşinizi poliçeye eklemek için şirketinize başvurun.

## İşyeri ve vergi

- İşyerinize medeni hâl değişikliğinizi bildirin; bazı işyerleri evlilik izni veya yardım uygulayabilir.
- Bordro ve vergi bilgilerinizin güncellenmesi gerekebilir.

## Banka ve finans

- İsim değiştiyse banka hesapları, kartlar ve kredi sözleşmelerindeki bilgileri güncelleyin.
- Ortak hesap açmayı düşünüyorsanız bankanızın koşullarını inceleyin.
- Düğün takılarını ve nakit hediyeleri nasıl değerlendireceğinizi birlikte konuşun ([düğün takıları kime aittir?](/rehber/dugun-takilari-kime-aittir)).

## Ev ve eşya

- Kiracıysanız kira sözleşmesine eşinizin adını eklemeyi düşünün.
- Konut ve eşya sigortası yaptırın; yeni eşyaların faturalarını ve garanti belgelerini bir klasörde toplayın.

## Kontrol listesi

| İşlem | Nereden? | Durum |
|---|---|---|
| Evlilik cüzdanı kopyası | — | ☐ |
| Nüfus kaydı kontrolü | e-Devlet | ☐ |
| Kimlik / pasaport / ehliyet (soyadı değiştiyse) | Nüfus müdürlüğü | ☐ |
| Adres beyanı | e-Devlet / nüfus müdürlüğü | ☐ |
| Abonelikler | İlgili kurumlar | ☐ |
| SGK / özel sigorta | SGK / sigorta şirketi | ☐ |
| İşyeri bildirimi | İnsan kaynakları | ☐ |
| Banka bilgileri | Banka | ☐ |`,
    faq: [
      { q: "Evlendikten sonra kimlik değiştirmek zorunlu mu?", a: "Soyadınız değiştiyse kimlik kartınızı yenilemeniz gerekir. Soyadınız değişmediyse yenileme zorunlu olmayabilir; nüfus müdürlüğünden teyit edin." },
      { q: "Evlendikten sonra adres değişikliği nasıl yapılır?", a: "Adres beyanı e-Devlet üzerinden veya nüfus müdürlüğünde yapılabilir. Taşındıktan sonra yasal süresi içinde beyanda bulunmanız gerekir." },
      { q: "Çalışmayan eş sağlık sigortasından yararlanabilir mi?", a: "Çalışan eşin üzerinden bakmakla yükümlü olunan kişi olarak genel sağlık sigortasından yararlanma koşulları için SGK'ya başvurun." },
    ],
    services: [{ label: "Mobilya", href: "/kategori/mobilya" }, { label: "Beyaz eşya", href: "/kategori/beyaz-esya" }],
    related: ["evlenince-soyadi", "evlilikte-mal-rejimi", "nikah-icin-gerekli-belgeler"],
    sources: [
      { label: "e-Devlet Kapısı", href: "https://www.turkiye.gov.tr" },
      { label: "T.C. Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", href: "https://www.nvi.gov.tr" },
      { label: "Sosyal Güvenlik Kurumu", href: "https://www.sgk.gov.tr" },
    ],
  },
  {
    slug: "dini-nikah-ve-resmi-nikah",
    title: "Dinî Nikâh ve Resmî Nikâh: Farkları, Sıralama ve Müftülük Nikâhı",
    metaTitle: "Dinî Nikâh ve Resmî Nikâh Farkı: Sıralama ve Müftülük",
    description: "Dinî nikâh ile resmî nikâh arasındaki fark nedir? Resmî nikâhtan önce dinî nikâh kıyılabilir mi, müftülükte resmî nikâh nasıl yapılır, dinî nikâhta nelere dikkat edilir?",
    audience: "cift",
    topic: "hukuk",
    keywords: ["dini nikah", "resmi nikah", "müftülük nikahı", "imam nikahı", "dini nikah nasıl kıyılır"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Hukuken geçerli olan hangisi, sıralama nasıl olmalı, müftülük nikâhı nedir? Dinî ve resmî nikâhın farkları sade bir dille.",
    body: `Türkiye'de birçok çift hem resmî nikâh hem de dinî nikâh kıydırır. İkisinin hukuki sonuçları ve sıralaması farklıdır; bu farkı bilmek hem çiftleri hem de aileleri korur.

${NOT}

## Hukuken geçerli olan hangisi?

Türkiye'de evliliği hukuken kuran, **yetkili evlendirme memuru önünde kıyılan resmî nikâhtır**. Evlilik cüzdanı resmî nikâh sonrasında verilir; mirasçılık, soyadı, sağlık sigortası ve mal rejimi gibi tüm hukuki sonuçlar resmî nikâhla doğar.

Dinî nikâh, inanç ve gelenek açısından önemli bir törendir; ancak tek başına **hukuki bir evlilik oluşturmaz**.

## Sıralama: önce resmî nikâh

Türk Medeni Kanunu'na göre **resmî evlenme töreni yapılmadan dinî tören yapılamaz**. Ayrıca Türk Ceza Kanunu, resmî nikâh yapılmadan dinî nikâh kıyılmasını yaptırıma bağlamaktadır. Bu nedenle doğru sıralama:

1. Resmî nikâh (belediye veya müftülük)
2. Dinî nikâh (isteğe bağlı)

Dinî nikâhı kıyacak kişiye evlilik cüzdanınızı göstermeniz istenebilir.

## Müftülük nikâhı nedir?

2017'de yapılan yasal düzenlemeyle **il ve ilçe müftülükleri** de evlendirme memuru olarak yetkilendirildi. Müftülükte kıyılan nikâh, belediyede kıyılan nikâh gibi **resmî nikâhtır** ve evlilik cüzdanı verilir. Başvuru belgeleri belediyedekine benzerdir.

Müftülükte resmî nikâh kıydıran çiftler, isterlerse aynı gün dinî nikâhı da kıydırabilir; bu uygulamanın ayrıntılarını başvurduğunuz müftülüğe sorun.

## Dinî nikâh nasıl kıyılır?

Gelenekte dinî nikâh genellikle şu unsurları içerir:

- Nikâhı kıyacak bir din görevlisi veya bilgili bir kişi
- İki şahit
- Tarafların rızalarının sorulması
- **Mehir:** Damadın geline verdiği veya vermeyi taahhüt ettiği değer (para, altın veya başka bir mal). Mehrin ne olacağını önceden konuşun.
- Dua

Uygulamalar mezhebe, yöreye ve aileye göre değişir. Ayrıntılar için nikâhı kıyacak din görevlisiyle önceden görüşün.

## Dinî nikâhı nerede kıydırabilirsiniz?

- Müftülük (resmî nikâhla birlikte veya ayrı)
- Ev, cami veya düğün mekânı (resmî nikâhtan sonra)

Düğün salonunda dinî nikâh kıydırmak istiyorsanız mekânla saat ve uygun bir alan konusunda önceden konuşun.

Resmî nikâhın belgeleri için [nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler) rehberimize bakın.`,
    faq: [
      { q: "Resmî nikâhtan önce dinî nikâh kıyılabilir mi?", a: "Hayır. Türk Medeni Kanunu'na göre resmî evlenme töreni yapılmadan dinî tören yapılamaz ve resmî nikâhtan önce dinî nikâh kıyılması Türk Ceza Kanunu'nda yaptırıma bağlanmıştır." },
      { q: "Müftülükte kıyılan nikâh resmî midir?", a: "Evet. 2017'deki düzenlemeyle müftülükler evlendirme memuru olarak yetkilendirildi; müftülükte kıyılan nikâh resmî nikâhtır ve evlilik cüzdanı verilir." },
      { q: "Dinî nikâhta mehir nedir?", a: "Mehir, dinî nikâhta damadın geline verdiği veya vermeyi taahhüt ettiği değerdir; para, altın veya başka bir mal olabilir. Ne olacağı nikâhtan önce konuşulur." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" }],
    related: ["nikah-icin-gerekli-belgeler", "dugun-gunu-akisi", "evlilik-sonrasi-resmi-islemler"],
    sources: [
      { label: "Türk Medeni Kanunu ve Türk Ceza Kanunu — mevzuat.gov.tr", href: "https://www.mevzuat.gov.tr" },
      { label: "Diyanet İşleri Başkanlığı", href: "https://www.diyanet.gov.tr" },
    ],
  },
  {
    slug: "nisan-bozulursa-takilar",
    title: "Nişan Bozulursa Takılar ve Hediyeler Ne Olur?",
    metaTitle: "Nişan Bozulursa Takılar Kime Kalır? Hediyelerin İadesi",
    description: "Nişan bozulunca takılar ve hediyeler geri verilir mi? Medeni Kanun'a göre nişanın bozulması, hediyelerin geri istenmesi, olağan hediyeler, tazminat ve zamanaşımı süresi.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nişan bozulursa takılar", "nişan bozulunca hediyeler", "nişan bozma tazminatı", "nişan yüzüğü iade", "nişanlanma hukuk"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Nişan atıldığında takılar, yüzük ve hediyeler kime kalır? Medeni Kanun'un nişanlanma hükümlerine göre hediyelerin iadesi ve tazminat.",
    body: `Nişanlanma, Türk Medeni Kanunu'nda düzenlenmiş hukuki bir ilişkidir. Nişanın bozulması üzücü bir durumdur; ama takılar, yüzükler ve hediyelerle ilgili kuralları bilmek, tarafların tartışmasını azaltır.

${NOT}

## Nişanlanma hukuken nedir?

Medeni Kanun'a göre nişanlanma, **evlenme vaadiyle** kurulur. Nişanlanma evlenmeye zorlamaz; yani nişanlı taraflardan biri evlenmekten vazgeçebilir. Ancak nişanın bozulmasının bazı mali sonuçları olabilir.

## Hediyeler geri istenebilir mi?

Kanuna göre nişanın evlenme dışındaki bir sebeple sona ermesi halinde nişanlılar birbirlerine verdikleri hediyeleri, ana ve baba veya onlar gibi davranan kişiler de nişanlılardan birine verdikleri hediyeleri **geri isteyebilir**. Bu, nişan yüzükleri ve takıları da kapsar.

- **Olağan hediyeler** (günlük hayatta verilen küçük hediyeler) kural olarak geri istenemez.
- Hediye **aynen mevcutsa aynen**, mevcut değilse sebepsiz zenginleşme hükümlerine göre geri verilir.

## Tazminat

Haklı bir sebep olmaksızın nişanı bozan veya bozulmasına kendi kusuruyla sebep olan taraf, belirli koşullarda diğer tarafa ve ailesine **maddi tazminat** ödemekle yükümlü olabilir (ör. evlilik için iyi niyetle yapılan masraflar). Nişanın bozulması yüzünden kişilik hakkı zedelenen taraf **manevi tazminat** isteyebilir. Tazminatın şartları ve miktarı somut olaya göre mahkemece değerlendirilir.

## Süre: zamanaşımı

Nişanın sona ermesinden doğan dava hakları, **nişanın sona ermesinden başlayarak bir yıl** geçmekle zamanaşımına uğrar. Hak arayacaksanız bu süreyi kaçırmayın.

## Pratik öneriler

- Nişanda takılan takıların **listesini ve fotoğraflarını** saklayın; kim tarafından takıldığını not edin. Bu, hem düğün hem de olası bir anlaşmazlık için faydalıdır.
- Büyük hediyelerin (ev eşyası, araç, para) faturalarını ve dekontlarını saklayın.
- Taraflar mümkünse karşılıklı bir tutanakla iade işlemini yapsın; anlaşma sağlanamazsa bir avukata danışın.

Düğünde takılan takıların evlilik sırasındaki durumu için [düğün takıları kime aittir?](/rehber/dugun-takilari-kime-aittir) rehberimize bakın.`,
    faq: [
      { q: "Nişan bozulursa takılar kime kalır?", a: "Medeni Kanun'a göre nişan evlenme dışında bir sebeple sona ererse, nişanlılar ve aileleri verdikleri hediyeleri geri isteyebilir. Olağan hediyeler bunun dışındadır. Takılar aynen mevcutsa aynen iade edilir." },
      { q: "Nişanı bozan taraf tazminat öder mi?", a: "Haklı bir sebep olmadan nişanı bozan veya bozulmasına kusuruyla sebep olan taraf, şartları varsa maddi ve manevi tazminat ödemekle yükümlü olabilir. Değerlendirmeyi mahkeme yapar." },
      { q: "Nişan bozulduktan sonra ne kadar süre içinde dava açılır?", a: "Nişanın sona ermesinden doğan dava hakları, nişanın sona ermesinden itibaren bir yıl içinde zamanaşımına uğrar." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" }],
    related: ["dugun-takilari-kime-aittir", "nisan-ve-soz-organizasyonu", "evlilikte-mal-rejimi"],
    sources: [{ label: "Türk Medeni Kanunu, Nişanlanma (m.118–123) — mevzuat.gov.tr", href: "https://www.mevzuat.gov.tr" }],
  },
  {
    slug: "dugun-takilari-kime-aittir",
    title: "Düğün Takıları Kime Aittir? Yargıtay Kararları ve Pratik Öneriler",
    metaTitle: "Düğün Takıları Kime Aittir? Güncel Yargıtay Yaklaşımı",
    description: "Düğünde takılan altın ve takılar gelinin mi damadın mı? Yargıtay'ın güncel yaklaşımı, anlaşma ve örf-adet, kime takıldığı ölçütü ve takıları kayıt altına almanın yolları.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["düğün takıları kime aittir", "ziynet eşyası", "düğünde takılan altınlar", "takılar kadının mı", "yargıtay takı kararı"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Eskiden 'takılar kadınındır' denirdi; Yargıtay'ın daha yeni kararları farklı ölçütler getiriyor. Anlaşma, örf-adet ve kime takıldığı ölçütü.",
    body: `Düğünde takılan altınlar ve takılar, çiftlerin evliliğe başlarken sahip olduğu önemli bir birikim olabilir. Bu takıların kime ait olduğu sorusu, özellikle evlilik sona erdiğinde sıkça mahkemeye taşınır.

${NOT}

## Eski yaklaşım: takılar kadınındır

Yargıtay'ın uzun yıllar boyunca yerleşik yaklaşımı, aksine bir anlaşma veya örf-adet kuralı yoksa, düğünde takılan ziynet eşyalarının **kime takıldığına bakılmaksızın kadına bağışlanmış sayılması** yönündeydi.

## Daha yeni kararlar: ölçütler

Yargıtay 2. Hukuk Dairesi'nin 2024 yılında basına yansıyan bir kararında (2023/5704 E., 2024/2402 K.) farklı bir yaklaşım benimsendiği aktarıldı. Bu yaklaşıma göre sıralama şöyle:

1. **Önce taraflar arasındaki anlaşmaya** bakılır. Eşler takıların paylaşımı konusunda anlaşmışsa ona göre karar verilir.
2. Anlaşma yoksa **örf ve adete** bakılır.
3. Örf-adet de belirleyici değilse takılar **kime takıldıysa** ona ait kabul edilir. Kadına özgü takılar kadına, erkeğe özgü takılar erkeğe; her iki cinsiyete uygun takılar ise kime takıldıysa ona ait sayılır.
4. Takıların ortak bir kesede toplandığı ve kime takıldığının belirlenemediği durumlarda ortak kabul edilebilir.

Yargı kararları somut olayın özelliklerine göre farklılık gösterebilir ve içtihat zamanla değişebilir. Bu nedenle kendi durumunuz için bir avukattan görüş alın.

## Takıları kayıt altına almanın yolları

Tartışmaları baştan önlemenin en etkili yolu şeffaflıktır:

- **Takı töreninde kayıt:** Fotoğraf ve video çekimi, takının kime takıldığını gösterir. Fotoğrafçınızdan takı törenini atlamamasını isteyin.
- **Takı listesi:** Bir yakınınız takanın adı, takı türü ve kime takıldığını not etsin.
- **Ayrı keseler:** Gelin ve damada takılanları ayrı keselerde toplamak sonradan ayrıştırmayı kolaylaştırır.
- **Yazılı anlaşma:** Çiftler isterse takıların nasıl değerlendirileceğini aralarında yazılı olarak kararlaştırabilir.

## Takıları nasıl değerlendirmeli?

Takıların ortak eve, borç kapatmaya veya yatırıma dönüştürülmesi çiftin ortak kararıdır. Bozdurma veya satış yapılacaksa kimin takısının kullanıldığını ve karşılığının neye dönüştüğünü kayıt altına almak, ileride yaşanabilecek anlaşmazlıklarda işinizi kolaylaştırır.

Nişan bozulması durumundaki kurallar için [nişan bozulursa takılar](/rehber/nisan-bozulursa-takilar), genel mal paylaşımı için [evlilikte mal rejimi](/rehber/evlilikte-mal-rejimi) rehberlerimize bakın.`,
    faq: [
      { q: "Düğünde takılan takılar kimindir?", a: "Yargıtay'ın daha yeni kararlarında önce taraflar arasındaki anlaşmaya, sonra örf ve adete bakıldığı; bunlar yoksa takıların kime takıldıysa ona ait sayıldığı aktarılmaktadır. Somut durum için bir avukata danışın." },
      { q: "Düğün takıları boşanmada paylaşılır mı?", a: "Ziynet eşyaları genellikle kişisel mal niteliğinde değerlendirilir ve mal rejimi tasfiyesinden ayrı ele alınır. Kimin olduğu anlaşma, örf-adet ve kime takıldığı gibi ölçütlerle belirlenir." },
      { q: "Takıların kime takıldığını nasıl ispatlarım?", a: "Takı törenine ait fotoğraf ve video kayıtları, takı listesi ve tanık beyanları ispat için kullanılabilir." },
    ],
    services: [{ label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["nisan-bozulursa-takilar", "evlilikte-mal-rejimi", "dugun-gunu-akisi"],
    sources: [{ label: "Yargıtay Karar Arama", href: "https://karararama.yargitay.gov.tr" }],
  },
];
