import type { Guide } from "./types";

/** 70. dalga: ailelerin ilk tanışması, kız istemede ikram, düğün planlamasında hatalar, gelinlik ve damatlık seçerken hatalar, davetiyede hatalar. */
const D = "2026-12-17";

export const EK_YETMIS: Guide[] = [
  {
    slug: "ailelerin-ilk-tanismasi",
    title: "Ailelerin İlk Tanışması: Nasıl Hazırlanılır, Neler Konuşulur?",
    metaTitle: "Ailelerin İlk Tanışması: Hazırlık ve Konuşma Rehberi",
    description: "Kız istemeden önce ailelerin ilk kez tanışması için pratik rehber: nerede buluşulur, ne götürülür, hangi konular açılır, hangileri sonraya bırakılır ve çift nasıl köprü olur.",
    audience: "cift",
    keywords: ["ailelerin tanışması", "aileler ilk kez tanışıyor", "ailelerle tanışma", "kız istemeden önce tanışma", "aile tanışması ne konuşulur"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kız istemeden önceki ilk aile buluşmasını rahat geçirmek için hazırlık ve konuşma önerileri.",
    body: `Birçok ailede kız isteme töreninden önce, daha resmî olmayan bir tanışma buluşması yapılır. Bu buluşma; iki ailenin birbirini görmesi, çiftin ilişkisini ailelere açması ve ilerideki adımlar için ortamı yumuşatması açısından değerlidir. Resmî tören için [Kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## Tanışmadan önce çiftin yapması gerekenler

İlk buluşmanın en önemli iki kişisi, aslında aileleri birbirine bağlayan çifttir. Önceden:

- Kendi ailenize karşı tarafı kısaca anlatın: meslekler, kardeşler, memleket, hassas konular
- Ailelerin beklentilerini öğrenin: tanışma mı olacak, yoksa doğrudan kız isteme mi bekleniyor?
- Yemek tercihleri, sağlık durumları ve alışkanlıklar (sigara, çay, kahve) hakkında bilgi verin
- Kimin katılacağını netleştirin; ilk buluşmada kalabalık genellikle daha az rahat olur

## Nerede buluşulur?

Üç yaygın seçenek vardır:

- **Kız evinde:** En geleneksel olanı; ev sahipliği kız tarafındadır
- **Erkek evinde:** Bazı ailelerde önce erkek tarafı davet eder
- **Tarafsız bir mekânda:** Sakin bir restoran ya da kafe; iki taraf da kendini misafir hissetmez

Hangisinin seçileceğini ailelerin alışkanlığı belirler. Tarafsız mekân, iki aile farklı şehirlerde yaşıyorsa ya da evde ağırlamak zor olacaksa pratiktir.

## Ne götürülür?

Eve gidiliyorsa boş el gidilmemesi beklenir. Bir kutu tatlı, çikolata ya da çiçek yeterlidir; kız isteme çikolatası kadar süslü olması gerekmez. Ayrıntılar için [Kız isteme çikolatası ve çiçeği](/rehber/kiz-isteme-cikolatasi-ve-cicegi).

## Hangi konular açılır?

İlk buluşmanın amacı tanışmaktır; pazarlık değil. Rahat konular:

- Ailelerin memleketi, ortak tanıdıklar
- Çiftin nasıl tanıştığı
- Meslekler, hobiler, kardeşler
- Genel olarak düğün hayalleri (ayrıntıya girmeden)

**Sonraya bırakılması önerilen konular:** takı, masraf paylaşımı, düğün yeri, ev ve çeyiz. Bunlar kız isteme ve sonrasındaki dünür görüşmelerinin konusudur: [Dünür ziyareti](/rehber/dunur-ziyareti) ve [Düğün masraflarını kim öder?](/rehber/dugun-masraflarini-kim-oder).

## Çiftin rolü: köprü olmak

Sohbet tıkandığında yeni bir konu açmak, ailelerin birbirine yanlış anlaşılabilecek bir şey söylediği anlarda yumuşatmak çiftin görevidir. Önceden "ortak konu" listesi düşünmek işe yarar.

## Tanışmadan sonra

Buluşmanın ertesi günü kısa bir teşekkür mesajı ya da telefonu, iki aile arasındaki sıcaklığı korur. Ardından kız isteme için uygun bir tarih konuşulabilir; o gün için [Kız isteme konuşması](/rehber/kiz-isteme-konusmasi) yazısı yardımcı olur.`,
    faq: [
      { q: "Ailelerin tanışması kız istemeden önce şart mı?", a: "Şart değildir; bazı aileler doğrudan kız isteme ile tanışır. Ancak önceden tanışmak, kız isteme gününü daha rahat geçirmeye yardımcı olabilir." },
      { q: "İlk tanışmada düğün konuşulur mu?", a: "Genel hayaller konuşulabilir, ama takı, masraf ve düğün yeri gibi ayrıntıların sonraki görüşmelere bırakılması genellikle önerilir." },
      { q: "İlk tanışmaya kimler katılmalı?", a: "Çoğunlukla çift, anne ve babalar katılır. Kalabalık olmayan bir buluşma, iki ailenin daha rahat konuşmasını sağlar." },
    ],
    services: [
      { label: "Çiçekçiler", href: "/kategori/cicekci" },
      { label: "Söz ve nişan organizasyonu", href: "/kategori/soz-organizasyonu" },
    ],
    related: ["kiz-isteme-rehberi", "dunur-ziyareti", "kiz-isteme-konusmasi", "evlilik-oncesi-sorulacak-sorular"],
  },
  {
    slug: "kiz-istemede-ikram",
    title: "Kız İstemede Ne İkram Edilir? Kız Tarafı İçin Hazırlık Rehberi",
    metaTitle: "Kız İstemede Ne İkram Edilir? Kız Tarafı Hazırlığı",
    description: "Kız isteme gününde kız tarafı ne ikram eder? Tuzlu kahve, tatlılar, tuzlu atıştırmalıklar, sunum düzeni, zamanlama ve misafir sayısına göre pratik bir hazırlık listesi.",
    audience: "gelin",
    keywords: ["kız istemede ne ikram edilir", "kız isteme ikramlıkları", "kız isteme menüsü", "kız isteme hazırlığı", "kız tarafı ikram"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kız isteme gününde kız tarafının ikram düzeni: kahve, tatlı, tuzlu ve sunum.",
    body: `Kız isteme gününde ev sahibi kız tarafıdır ve ikram, misafirperverliğin en görünür parçasıdır. Amaç gösteriş değil; misafirlerin rahat ettiği, servisin akıcı olduğu bir masa kurmaktır. Törenin genel akışı için [Kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## İkramın sırası

Pek çok evde ikram şu sırayla ilerler:

1. **Karşılama:** Misafirler oturunca su, kolonya ya da şerbet sunulabilir
2. **Kahve:** Geleneksel olarak gelin adayı tarafından getirilir; damada tuzlu kahve gelenekseldir: [Tuzlu kahve geleneği](/rehber/tuzlu-kahve-gelenegi)
3. **Söz kesildikten sonra:** Tatlı, tuzlu ikramlar ve çay
4. **Uğurlama:** Kolonya ya da lokum ile

## Kahve servisi

- Kahve fincanlarının ve tepsinin önceden hazırlanması işi kolaylaştırır
- Kaç kişiye kahve yapılacağını önceden sayın; fazladan iki üç fincan hazır tutun
- Kahve yanında lokum ya da çikolata ile birer bardak su klasik bir sunumdur
- Gelin adayının kahveyi önceden birkaç kez deneme yapması heyecanı azaltır

## Tatlı ikramlar

Söz kesildikten sonra tatlı ikramı "ağız tatlılığı" dileğini taşır. Yaygın seçenekler:

- Ev yapımı ya da pastane kurabiyeleri
- Şerbetli bir tatlı ya da sütlü tatlı
- Küçük porsiyon pasta veya kek
- Erkek tarafının getirdiği çikolata da açılıp ikram edilebilir

## Tuzlu ikramlar

Ziyaret uzayacaksa tuzlu bir şeyler iyi gelir: kurabiye, poğaça, minik börekler, kanepeler. Yemek saatine denk gelen ziyaretlerde bazı aileler yemek de verir; bu durumda önceden haber vermek misafirlerin aç ya da tok gelmesini ayarlamalarını sağlar.

## Sunum ve servis düzeni

- Servis tabaklarını, çatalları ve peçeteleri önceden sehpaya ya da büfeye yerleştirin
- İkramı bir yakın akraba ya da kardeşin servis etmesi gelin adayını rahatlatır
- Çok çeşit yerine az ama özenli seçenek, hem hazırlığı hem servisi kolaylaştırır
- Özel beslenme ihtiyacı olan misafirler varsa en az bir uygun seçenek ekleyin

## Hazırlık takvimi

- **Bir hafta önce:** Menüyü belirleyin, fincan ve tabakları kontrol edin
- **Bir gün önce:** Tatlı ve tuzluları hazırlayın ya da teslim alın; evi düzenleyin
- **O gün:** Kahve malzemesini hazır edin, ikramları servis tabaklarına yerleştirin

Gün için kıyafet önerileri: [Kız isteme kıyafeti](/rehber/kiz-isteme-kiyafeti).`,
    faq: [
      { q: "Kız istemede yemek verilir mi?", a: "Zorunlu değildir; çoğu ailede kahve, tatlı ve tuzlu ikramlar yeterli görülür. Yemek saatine denk gelen ziyaretlerde bazı aileler yemek de verir." },
      { q: "Kız istemede kahveyi kim yapar?", a: "Geleneksel olarak gelin adayı kahveyi yapar ve getirir. Pratikte bir yakının yardım etmesinde sakınca yoktur." },
      { q: "Erkek tarafının getirdiği çikolata ikram edilir mi?", a: "Pek çok ailede söz kesildikten sonra açılıp misafirlere ikram edilir; bu, aileden aileye değişen bir uygulamadır." },
    ],
    services: [
      { label: "Catering firmaları", href: "/kategori/catering" },
      { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" },
    ],
    related: ["kiz-isteme-rehberi", "tuzlu-kahve-gelenegi", "kiz-isteme-kiyafeti", "kiz-isteme-cikolatasi-ve-cicegi"],
  },
  {
    slug: "dugun-planlamasinda-yapilan-hatalar",
    title: "Düğün Planlamasında En Sık Yapılan Hatalar ve Nasıl Önlenir?",
    metaTitle: "Düğün Planlamasında En Sık Yapılan Hatalar",
    description: "Bütçeyi sonradan yapmak, sözleşmesiz kapora, davetli listesini geç belirlemek... Düğün planlamasında sık yapılan hatalar ve her birini önlemek için pratik adımlar.",
    audience: "cift",
    keywords: ["düğün planlama hataları", "düğünde yapılan hatalar", "düğün hazırlığı hataları", "düğün planlarken dikkat edilmesi gerekenler", "düğün hazırlığı ipuçları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün hazırlığında sık görülen planlama hataları ve her biri için önleme yolları.",
    body: `Düğün hazırlığı, çoğu çiftin ilk kez yönettiği büyük bir projedir. Hataların çoğu bilgisizlikten değil, aceleden ve sıralamanın yanlış kurulmasından kaynaklanır. Aşağıdaki liste, en sık karşılaşılan hataları ve önleme yollarını özetler.

## 1. Bütçeyi en son yapmak

Önce mekân beğenilip sonra bütçeye bakılırsa, geri kalan her kalem sıkışır. **Önleme:** Her şeyden önce toplam bütçeyi ve kalemlere dağılımını belirleyin: [Düğün bütçesi nasıl hazırlanır?](/rehber/dugun-butcesi-nasil-hazirlanir)

## 2. Davetli listesini geç belirlemek

Davetli sayısı; mekânı, yemeği, davetiye adedini ve bütçeyi doğrudan etkiler. Liste belirsizken mekân tutmak, ya sığmayan ya da boş kalan bir salon demektir. **Önleme:** Mekân aramadan önce yaklaşık bir sayı belirleyin: [Davetli sayısı nasıl belirlenir?](/rehber/davetli-sayisi-nasil-belirlenir)

## 3. Sözleşmesiz kapora vermek

Sözlü anlaşma, tarih değişikliği ya da iptal gibi durumlarda çifti korumaz. **Önleme:** Her hizmet için yazılı sözleşme isteyin; iptal, erteleme ve teslim koşullarını okuyun: [Düğün sözleşmesinde nelere dikkat edilmeli?](/rehber/dugun-sozlesmesi-nelere-dikkat)

## 4. Her şeye aynı anda başlamak

Gelinlik, mekân, fotoğrafçı ve davetiyeyi aynı hafta seçmeye çalışmak yorgunluk ve pişmanlık getirir. **Önleme:** Önce tarihi ve mekânı, ardından uzun hazırlık gerektiren kalemleri (gelinlik, fotoğrafçı), en son detayları belirleyin.

## 5. Yedek plan yapmamak

Açık hava düğününde hava, yol trafiği ya da tedarikçi gecikmesi gibi riskler göz ardı edilir. **Önleme:** Kritik kalemler için B planı belirleyin: [Düğünde yağmur için B planı](/rehber/dugunde-yagmur-b-plani)

## 6. Görevleri paylaştırmamak

Her şeyi gelinin ya da tek bir kişinin üstlenmesi, düğüne yorgun gelmek demektir. **Önleme:** Görevleri çift, aileler ve yakın arkadaşlar arasında yazılı olarak paylaştırın: [Kız tarafı ve erkek tarafı görevleri](/rehber/kiz-tarafi-erkek-tarafi-gorevleri)

## 7. Düğün gününün akışını yazmamak

Kim nerede, saat kaçta olacak bilinmezse gün dağınık geçer. **Önleme:** Saat saat bir akış çıkarın ve sorumlu kişilerle paylaşın: [Düğün günü akışı](/rehber/dugun-gunu-akisi)

## 8. Kendinize zaman ayırmamak

Son haftaları tamamen işlere gömmek, düğün gününe stresli girmeye yol açar. **Önleme:** Son haftaya dinlenme ve uyku için boşluk bırakın: [Düğün öncesi son hafta](/rehber/dugun-oncesi-son-hafta)

## Kısa kontrol listesi

- Bütçe yazılı mı?
- Davetli sayısı yaklaşık belli mi?
- Her hizmetin sözleşmesi var mı?
- Görevler paylaştırıldı mı?
- Düğün günü akışı yazıldı mı?

Bu beş soruya "evet" diyebiliyorsanız, planlamanın en riskli kısmını geçmişsiniz demektir.`,
    faq: [
      { q: "Düğün planlamasına ilk olarak nereden başlanmalı?", a: "Genellikle önce bütçe ve yaklaşık davetli sayısı, ardından tarih ve mekân belirlenir. Diğer kalemler bunlara göre şekillenir." },
      { q: "Düğün hazırlığında en büyük risk nedir?", a: "Yazılı sözleşme olmadan ödeme yapmak ve bütçeyi sonradan belirlemek, en sık pişmanlık yaratan hatalar arasında sayılır." },
    ],
    services: [
      { label: "Düğün organizasyonu", href: "/kategori/organizasyon" },
      { label: "Düğün mekânları", href: "/kategori/dugun-mekanlari" },
    ],
    related: ["dugun-butcesi-nasil-hazirlanir", "dugun-sozlesmesi-nelere-dikkat", "davetli-sayisi-nasil-belirlenir", "dugun-gunu-akisi"],
  },
  {
    slug: "gelinlik-secerken-yapilan-hatalar",
    title: "Gelinlik Seçerken Yapılan Hatalar: Pişman Olmamak İçin İpuçları",
    metaTitle: "Gelinlik Seçerken Yapılan Hatalar ve Öneriler",
    description: "Gelinlik seçerken sık yapılan hatalar: geç başlamak, kalabalık gitmek, mekânı ve mevsimi düşünmemek, rahatlığı ihmal etmek. Her hata için pratik ve uygulanabilir öneriler.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik seçerken yapılan hatalar", "gelinlik seçimi hataları", "gelinlik alırken dikkat", "gelinlik seçme ipuçları", "gelinlik pişmanlık"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinlik seçiminde sık yapılan hatalar ve her biri için öneriler.",
    body: `Gelinlik, düğünün en çok fotoğraflanan ve en uzun süre giyilen parçasıdır. Yine de seçim sürecinde bazı hatalar sık tekrarlanır. Genel seçim süreci için [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi).

## 1. Geç başlamak

Diktirme, sipariş ve tadilat süreleri düşünülmeden son aylara kalınca seçenekler daralır. **Öneri:** Gelinlik aramaya düğünden aylar önce başlayın; diktirme düşünüyorsanız daha da erken: [Gelinlik diktirmek](/rehber/gelinlik-diktirmek)

## 2. Kalabalık bir ekiple gitmek

Her biri farklı bir şey beğenen geniş bir grup, kararı zorlaştırır. **Öneri:** Fikrine güvendiğiniz bir iki kişiyle gidin.

## 3. Mekânı ve mevsimi düşünmemek

Kır düğününde uzun kuyruk, yaz sıcağında ağır kumaş ya da kışın ince askılı model sorun çıkarabilir. **Öneri:** Mekânı ve tarihi seçimden önce netleştirin: [Gelinlik kumaşları](/rehber/gelinlik-kumaslari)

## 4. Sadece ilk denediğinize odaklanmak

İlk modelin heyecanı, diğer seçenekleri görmeyi engelleyebilir. Tersine, sonsuz deneme de kararsızlık yaratır. **Öneri:** Farklı silüetleri en az birer kez deneyin, sonra iki üç favoriye odaklanın.

## 5. Vücut tipini ve rahatlığı ihmal etmek

Askıda güzel görünen bir model üzerinizde farklı durabilir. Saatlerce giyilecek bir elbisede oturmak, yürümek, dans etmek ve kollarınızı kaldırmak mümkün olmalı. **Öneri:** Provada oturun, yürüyün ve dans edin: [Vücut tipine göre gelinlik](/rehber/vucut-tipine-gore-gelinlik)

## 6. Kilo değişimine göre ölçü planlamamak

Düğün öncesi kilo vermeyi planlıyorsanız, ölçü buna göre ayarlanmalı. **Öneri:** Son tadilatı düğüne yakın bir tarihe planlayın: [Gelinlik tadilatı](/rehber/gelinlik-tadilati)

## 7. Aksesuar ve iç giyimi sona bırakmak

Ayakkabı, gelinlik altı ve duvak, elbisenin boyunu ve duruşunu etkiler. **Öneri:** Provaya düğünde giyeceğiniz ayakkabı ve iç giyimle gidin: [Gelinlik altı ne giyilir?](/rehber/gelinlik-altina-ne-giyilir)

## 8. Sözleşmeyi okumamak

Teslim tarihi, prova sayısı, tadilat ve iade koşulları yazılı değilse sorun çıktığında elinizde dayanak olmaz. **Öneri:** Tüm koşulları sözleşmeye yazdırın.

## Kısa özet

Erken başlayın, az kişiyle gidin, mekânı ve mevsimi düşünün, rahatlığı test edin ve her şeyi yazılı hale getirin. Bu beş adım, pişmanlık riskini önemli ölçüde azaltır.`,
    faq: [
      { q: "Gelinlik ne kadar önceden seçilmeli?", a: "Hazır model, sipariş ya da diktirme olmasına göre değişir; ancak tadilat ve prova süreleri için düğünden aylar önce başlamak genellikle önerilir." },
      { q: "Gelinlik provasına kimlerle gidilmeli?", a: "Fikrine güvendiğiniz bir iki kişi yeterlidir. Kalabalık grup kararı zorlaştırabilir." },
    ],
    services: [
      { label: "Gelinlik firmaları", href: "/kategori/gelinlik" },
      { label: "İkinci el ürünler", href: "/kategori/ikinci-el-urunler" },
    ],
    related: ["gelinlik-secimi-rehberi", "vucut-tipine-gore-gelinlik", "gelinlik-provasi", "gelinlik-tadilati"],
  },
  {
    slug: "damatlik-secerken-yapilan-hatalar",
    title: "Damatlık Seçerken Yapılan Hatalar: Damatlar İçin Uyarılar",
    metaTitle: "Damatlık Seçerken Yapılan Hatalar ve Öneriler",
    description: "Damatlık alırken sık yapılan hatalar: yanlış beden, yanlış paça ve kol boyu, gelinlikle uyumu düşünmemek, ayakkabıyı sona bırakmak. Damatlar için pratik ve kısa uyarılar.",
    audience: "damat",
    keywords: ["damatlık seçerken yapılan hatalar", "damatlık alırken dikkat", "damatlık seçimi hataları", "damatlık nasıl seçilir", "damat takım elbise hataları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Damatlık seçiminde sık yapılan hatalar ve damatlar için pratik öneriler.",
    body: `Damatlık seçimi çoğu zaman gelinlikten sonraya bırakılır ve aceleyle yapılır. Oysa fotoğraflarda gelinin hemen yanında duran kıyafet odur. Genel seçim süreci için [Damatlık seçimi rehberi](/rehber/damatlik-secimi-rehberi).

## 1. Son haftaya bırakmak

Hazır damatlıklar bile çoğu zaman paça, kol ve bel tadilatı ister. **Öneri:** Damatlığı düğünden en az birkaç hafta önce alın; diktirme ya da sipariş için daha erken başlayın.

## 2. Yanlış beden seçmek

Fazla bol ceket dağınık, fazla dar ceket gergin görünür. **Kontrol noktaları:**
- Omuz dikişi, omuz kemiğinizin bittiği yerde bitmeli
- Ceket önü düğmelendiğinde kumaşta "X" şeklinde gerilme olmamalı
- Kollarınızı kaldırdığınızda ceket fazla yukarı kaçmamalı

## 3. Kol ve paça boyunu ihmal etmek

Gömlek kolunun ceket kolundan bir miktar görünmesi ve paçanın ayakkabıya düzgün oturması, takımın tamamlanmış görünmesini sağlar. **Öneri:** Tadilatı düğünde giyeceğiniz ayakkabı ve gömlekle yaptırın.

## 4. Gelinlikle uyumu düşünmemek

Çok parlak ya da çok farklı tonlar fotoğraflarda kopukluk yaratabilir. **Öneri:** Gelinliğin rengini (kırık beyaz, ekru, beyaz) ve düğünün renk paletini bilerek seçin: [Damatlık renkleri](/rehber/damatlik-renkleri) ve [Gelin ve damat kıyafet uyumu](/rehber/gelin-damat-kiyafet-uyumu)

## 5. Mekâna ve mevsime uymayan model

Kır düğününde ağır bir smokin ya da kış düğününde ince keten takım rahatsız edebilir. **Öneri:** Mekân, saat ve mevsime göre model ve kumaş seçin: [Damat takım elbise ve smokin](/rehber/damat-takim-elbise-ve-smokin)

## 6. Ayakkabı ve aksesuarı sona bırakmak

Yeni ayakkabıyla ilk kez düğünde dans etmek ayak ağrısı demektir. **Öneri:** Ayakkabıyı erken alın ve evde birkaç kez giyin: [Damat ayakkabısı seçimi](/rehber/damat-ayakkabisi-secimi). Papyon mu kravat mı kararı için: [Papyon mu kravat mı?](/rehber/papyon-mu-kravat-mi)

## 7. Gömleği önemsememek

Yaka ve kol boyu uymayan gömlek, en iyi ceketin bile görüntüsünü bozar. **Öneri:** Gömleği takımla birlikte prova edin: [Damat gömleği seçimi](/rehber/damat-gomlegi-secimi)

## Kısa kontrol listesi

- Omuz, bel ve kol boyu prova edildi mi?
- Paça, düğün ayakkabısıyla ayarlandı mı?
- Renk gelinlik ve paletle uyumlu mu?
- Ayakkabı önceden alıştırıldı mı?`,
    faq: [
      { q: "Damatlık ne kadar önceden alınmalı?", a: "Tadilat süresi için düğünden en az birkaç hafta önce almak önerilir; diktirme ya da sipariş durumunda daha erken başlamak gerekir." },
      { q: "Damatlık provasına ne götürülmeli?", a: "Düğünde giyeceğiniz ayakkabı ve gömleği götürmek, paça ve kol boyunun doğru ayarlanmasını sağlar." },
    ],
    services: [
      { label: "Damatlık firmaları", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["damatlik-secimi-rehberi", "damatlik-renkleri", "damat-ayakkabisi-secimi", "damatlik-kiralama"],
  },
  {
    slug: "davetiyede-yapilan-hatalar",
    title: "Davetiyede Yapılan Hatalar: Basmadan Önce Kontrol Listesi",
    metaTitle: "Davetiyede Yapılan Hatalar: Basmadan Önce Kontrol",
    description: "Yanlış tarih, eksik adres, yazım hatası, geç gönderim... Düğün davetiyesinde sık yapılan hatalar ve baskıya göndermeden önce kullanabileceğiniz pratik bir kontrol listesi.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["davetiye hataları", "davetiyede yapılan hatalar", "davetiye kontrol listesi", "davetiye bastırmadan önce", "davetiye yazım hatası"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Davetiyede sık yapılan hatalar ve baskıdan önce kullanılacak kontrol listesi.",
    body: `Davetiye, misafirlerin düğününüzle ilgili elinde tuttuğu ilk ve çoğu zaman tek belgedir. Basıldıktan sonra fark edilen bir hata, yeniden baskı ya da tek tek telefonla düzeltme anlamına gelir. Genel bilgiler için [Davetiye rehberi](/rehber/davetiye-rehberi).

## 1. Tarih ve gün uyuşmazlığı

"14 Haziran Cumartesi" yazarken o tarihin gerçekten cumartesiye denk geldiğini kontrol etmek unutulabilir. **Öneri:** Tarihi takvimden ikinci bir kişiye de kontrol ettirin.

## 2. Saat belirsizliği

Nikâh, yemek ve eğlence saatleri ayrıysa hepsinin net yazılması gerekir. Yalnızca "akşam" yazmak misafirleri farklı saatlerde getirir.

## 3. Eksik ya da hatalı adres

Mekân adı tek başına yetmeyebilir; aynı isimde birden fazla salon olabilir. **Öneri:** Açık adres ekleyin; dijital davetiyede konum bağlantısı verin: [Dijital davetiye](/rehber/dijital-davetiye)

## 4. İsimlerde yazım hatası

Gelin, damat ve aile isimlerinde harf hatası en sık ve en can sıkıcı hatadır. Türkçe karakterler (ğ, ş, ı, İ) baskıda bozulabilir. **Öneri:** Son provayı basılı örnek üzerinden ve yüksek sesle okuyarak kontrol edin.

## 5. Aile isimlerinin sıralaması

Hangi ailenin adının önce yazılacağı ve "merhum" ifadesinin kullanımı hassas konulardır. **Öneri:** Metni iki aileye de onaylatın: [Davetiye sözleri](/rehber/davetiye-sozleri)

## 6. Geç gönderim

Misafirlerin plan yapabilmesi için davetiyenin zamanında ulaşması gerekir; özellikle şehir dışından gelecekler için. **Öneri:** [Davetiye ne zaman gönderilir?](/rehber/davetiye-ne-zaman-gonderilir) yazısındaki takvimi izleyin.

## 7. Adedi yanlış hesaplamak

Davetiye kişi başına değil, genellikle aile ya da hane başına gönderilir; ama yedek basmamak eksik kalmaya yol açar. **Öneri:** [Davetiye kaç adet bastırılmalı?](/rehber/davetiye-kac-adet-bastirilmali)

## 8. Kimlerin davetli olduğunu belirsiz bırakmak

Zarfta yalnızca "Sayın Ahmet Bey" yazıp eşini ve çocuklarını kastetmek karışıklık yaratabilir. **Öneri:** Zarfı açık yazın: [Davetiye zarfı nasıl yazılır?](/rehber/davetiye-zarfi-nasil-yazilir) ve [Davetiyeye eş ve çocuk dahil mi?](/rehber/davetiyeye-es-ve-cocuk-dahil-mi)

## Baskıdan önce kontrol listesi

- [ ] Tarih ve gün uyumlu mu?
- [ ] Tüm saatler net mi?
- [ ] Açık adres ve konum bilgisi var mı?
- [ ] İsimler ve Türkçe karakterler doğru mu?
- [ ] Aile isimleri iki aileye onaylatıldı mı?
- [ ] LCV için iletişim bilgisi eklendi mi?
- [ ] Yedek adet hesaplandı mı?`,
    faq: [
      { q: "Davetiye basmadan önce neler kontrol edilmeli?", a: "Tarih-gün uyumu, saatler, açık adres, isimlerin yazımı, Türkçe karakterler, aile isimlerinin sıralaması ve LCV bilgisi kontrol edilmelidir." },
      { q: "Basılmış davetiyede hata çıkarsa ne yapılır?", a: "Hatanın önemine göre küçük bir düzeltme notu eklenebilir, misafirlere mesajla bilgi verilebilir ya da yeniden baskı yaptırılabilir." },
    ],
    services: [
      { label: "Davetiye firmaları", href: "/kategori/davetiye" },
    ],
    related: ["davetiye-rehberi", "davetiye-sozleri", "davetiye-ne-zaman-gonderilir", "dijital-davetiye"],
  },
];
