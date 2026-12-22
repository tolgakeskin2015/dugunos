import type { Guide } from "./types";

/** 63. dalga: gelinlik tadilatı, evlilik cüzdanı, çok dilli evlenme belgesi, gözlüklü gelin, damatlık bakımı, yeni eve bitki. */
const D = "2026-12-17";

export const EK_ALTMISUC: Guide[] = [
  {
    slug: "gelinlik-tadilati",
    title: "Gelinlik Tadilatı: Daraltma, Boy Kısaltma ve Kuyruk Toplama",
    metaTitle: "Gelinlik Tadilatı: Daraltma, Boy ve Kuyruk Toplama",
    description: "Gelinlik tadilatında neler yapılabilir? Daraltma, bol gelen bedeni toplama, boy kısaltma, kuyruk toplama düzeneği, askı ve kol ekleme ile tadilat zamanlaması ve dikkat edilecekler.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlik tadilatı", "gelinlik daraltma", "gelinlik boy kısaltma", "gelinlik kuyruk toplama", "gelinlik terzi tadilat"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Daraltma, boy, kuyruk toplama ve askı ekleme; zamanlama ve dikkat edilecekler.",
    body: `Hazır alınan, kiralanan ya da ikinci el gelinliklerin neredeyse tamamı vücuda tam oturması için bir miktar tadilat ister. Doğru yapılan tadilat, gelinliği size özel dikilmiş gibi gösterir. Prova süreci için [Gelinlik provası](/rehber/gelinlik-provasi).

## En sık yapılan tadilatlar

- **Daraltma:** Bel ve göğüs bölgesinin vücuda oturması için yan dikişlerden ya da korse bölümünden alınır.
- **Boy kısaltma:** Gelinliğin ayakkabıyla birlikte yere değecek kadar ayarlanmasıdır. Katlı tül ve dantel eteklerde her kat ayrı ayrı kısaltılır.
- **Kuyruk toplama:** Düğün sonrası dans ve eğlence için kuyruğu kaldıran düğme, kurdele ya da kanca düzeneği eklenir.
- **Askı ve kol ekleme:** Straplez modellere ince askı, şeffaf tül kol ya da dantel kol eklenebilir.
- **Yaka kapatma:** Dekolteyi azaltmak için tül ya da dantelle kapatma yapılabilir.

Uzun kol ve kapalı yaka isteyenler için [Uzun kollu gelinlik](/rehber/uzun-kollu-gelinlik).

## Yapılması zor tadilatlar

- Bol gelen gelinliği birkaç bedenden fazla daraltmak modelin oranlarını bozabilir
- Dar gelen gelinliği genişletmek için dikiş payı gerekir; her gelinlikte bu pay bulunmaz
- Taş ve boncuk işlemeli bölgelerde tadilat daha uzun sürer
- Kesim modelini (örneğin balık modeli A kesime) değiştirmek genellikle mümkün değildir

Gelinliği seçerken bu sınırları bilmek, tadilatta hayal kırıklığını önler: [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi).

## Zamanlama

1. Gelinliği aldıktan sonra ilk ölçü provası
2. Tadilat sonrası ikinci prova
3. Düğüne yakın son prova (kilo değişikliği varsa son ayarlar)

Son provaya düğünde giyeceğiniz iç çamaşırı ve ayakkabıyla gidin: [Gelinlik altına ne giyilir](/rehber/gelinlik-altina-ne-giyilir) ve [Gelin ayakkabısı seçimi](/rehber/gelin-ayakkabisi-secimi).

## Kiralık gelinlikte tadilat

Kiralık gelinliklerde tadilat sınırlı olabilir; çünkü gelinlik başka gelinler için tekrar kullanılacaktır. Kalıcı kesim gerektiren değişikliklerin yapılıp yapılamayacağını sözleşmede netleştirin. Bkz. [Gelinlik kiralama mı satın alma mı](/rehber/gelinlik-kiralama-mi-satin-alma-mi).

## Terziye sorulacaklar

- Tadilat ücreti gelinlik fiyatına dahil mi?
- Kaç prova yapılacak ve son teslim tarihi ne?
- Kuyruk toplama düzeneği nasıl olacak, nasıl kullanılır?
- Düğünden önce son bir küçük ayar gerekirse imkân var mı?

> **Önemli:** Kuyruk toplama düzeneğini düğünden önce siz ya da nedimeniz mutlaka denemeli. Düğün gecesi kimin kuyruğu toplayacağını önceden belirleyin.`,
    faq: [
      { q: "Gelinlik kaç beden daraltılabilir?", a: "Modele ve kumaşa göre değişir. Birkaç bedenden fazla daraltma modelin oranlarını bozabilir; terzinizin değerlendirmesini dinleyin." },
      { q: "Gelinlik tadilatı ne kadar sürer?", a: "İşçiliğe, taş ve dantel yoğunluğuna ve terzinin yoğunluğuna göre değişir. Düğünden önce yeterli zaman bırakın ve takvimi yazılı alın." },
      { q: "Kuyruk toplama nedir?", a: "Düğün sırasında dans ve hareket kolaylığı için gelinliğin kuyruğunu kaldıran düğme, kurdele ya da kanca düzeneğidir." },
    ],
    services: [
      { label: "Gelinlik firmaları", href: "/kategori/gelinlik" },
    ],
    related: ["gelinlik-provasi", "gelinlik-diktirmek", "gelinlik-kiralama-mi-satin-alma-mi", "gelinlik-secimi-rehberi"],
  },
  {
    slug: "evlilik-cuzdani-nedir",
    title: "Evlilik Cüzdanı Nedir? Ne Zaman Verilir, Nerede Kullanılır?",
    metaTitle: "Evlilik Cüzdanı Nedir? Ne Zaman Verilir, Nerede Kullanılır?",
    description: "Evlilik cüzdanı nedir, nikâhta kime verilir ve hangi işlemlerde kullanılır? Cüzdandaki bilgiler, nüfus kaydına işlenmesi, saklama önerileri ve kaybolursa izlenecek yol.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlilik cüzdanı nedir", "evlilik cüzdanı ne işe yarar", "aile cüzdanı", "evlilik cüzdanı kime verilir", "evlilik cüzdanı bilgileri"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evlilik cüzdanının ne olduğu, kime verildiği, kullanım alanları ve saklanması.",
    body: `Nikâh töreninin sonunda nikâh memurunun gelin ve damada uzattığı küçük defter, evlilik cüzdanıdır. Hem resmî bir belge hem de evliliğinizin en somut hatırasıdır. Nikâh töreninin akışı için [Nikâh töreni nasıl olur](/rehber/nikah-toreni-nasil-olur).

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır. Güncel uygulama ve gerekli belgeler için nikâh dairesine, nüfus müdürlüğüne ve e-Devlet'e başvurun.

## Evlilik cüzdanı nedir?

Evlilik cüzdanı, evliliğin resmî olarak kayda geçtiğini gösteren ve eşlere verilen belgedir. Genellikle eşlerin kimlik bilgilerini, evlenme tarihini ve yerini içerir. Evlilik, nikâh sonrası nüfus kayıtlarına da işlenir.

## Nikâhta kime verilir?

Uygulamada nikâh memuru töreni tamamladıktan sonra cüzdanı genellikle geline uzatır. Bu, birçok yörede sevilen bir gelenek anına dönüşmüştür. Ancak cüzdan iki eşin ortak belgesidir.

Nikâhta sorulan sorular için [Nikâhta ne sorulur](/rehber/nikahta-ne-sorulur).

## Hangi işlemlerde kullanılır?

Evliliğin ispatı için çoğu işlemde artık nüfus kayıtları ve e-Devlet üzerinden alınabilen belgeler de kullanılabilmektedir. Yine de evlilik cüzdanı şu durumlarda istenebilir:

- Bazı kurum ve banka işlemleri
- Konaklama yerlerinde çift olarak kayıt
- Yurt dışı işlemleri ve vize başvuruları (bu durumlarda genellikle ayrıca uluslararası belge istenir): [Çok dilli evlenme belgesi](/rehber/cok-dilli-evlenme-belgesi)
- Çocuk doğduğunda yapılacak bazı kayıt işlemleri

Evlendikten sonra yapılacak diğer işlemler için [Evlendikten sonra yapılacak resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler).

## Soyadı ve kimlik

Evlilikle birlikte soyadı tercihleri ve kimlik kartı yenileme işlemleri gündeme gelebilir. Bu konudaki hukuki durum için [Evlenince soyadı](/rehber/evlenince-soyadi).

## Saklama önerileri

- Cüzdanı tapu, sigorta poliçeleri gibi önemli belgelerle birlikte, nemden uzak bir dosyada saklayın
- Bilgi sayfasının fotoğrafını ya da taramasını güvenli bir yerde tutun
- Kimliğiniz gibi her gün yanınızda taşımanıza gerek yoktur

## Hatıra olarak

Birçok çift, evlilik cüzdanını özel bir kılıf ya da kutuda saklar. Düğün fotoğrafları ve nikâh şekerinden bir örnekle birlikte bir hatıra kutusu hazırlamak güzel bir fikirdir: [Düğün sonrası yapılacaklar](/rehber/dugun-sonrasi-yapilacaklar).

## Kaybolursa

Evlilik cüzdanı kaybolursa yenisi için nüfus müdürlüğüne başvurulabilir. Ayrıntılar için [Evlilik cüzdanı kaybolursa](/rehber/evlilik-cuzdani-kaybolursa).`,
    faq: [
      { q: "Evlilik cüzdanı kime verilir?", a: "Cüzdan iki eşin ortak belgesidir. Gelenek olarak nikâh memuru töreni tamamladıktan sonra genellikle geline uzatır." },
      { q: "Evlilik cüzdanı her işlemde gerekli mi?", a: "Birçok işlemde nüfus kayıtları ve e-Devlet belgeleri de kullanılabilmektedir. Hangi belgenin istendiğini ilgili kurumdan öğrenin." },
      { q: "Evlilik cüzdanı yurt dışında geçerli mi?", a: "Yurt dışı işlemlerinde genellikle uluslararası evlenme belgesi istenir. İlgili ülkenin ve kurumun şartlarını kontrol edin." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["nikah-toreni-nasil-olur", "evlilik-cuzdani-kaybolursa", "evlilik-sonrasi-resmi-islemler", "cok-dilli-evlenme-belgesi"],
  },
  {
    slug: "cok-dilli-evlenme-belgesi",
    title: "Çok Dilli Evlenme Belgesi: Yurt Dışı İşlemleri İçin Rehber",
    metaTitle: "Çok Dilli Evlenme Belgesi: Yurt Dışı İşlemleri İçin Rehber",
    description: "Çok dilli (uluslararası) evlenme belgesi nedir, nereden alınır? Hangi durumlarda istendiği, nüfus müdürlüğü ve e-Devlet seçenekleri, tercüme ve onay için genel rehber.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["çok dilli evlenme belgesi", "uluslararası evlenme belgesi", "formül b", "yurt dışı evlilik belgesi", "evlilik belgesi ingilizce"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Uluslararası evlenme belgesinin ne olduğu, nereden alındığı ve hangi durumlarda istendiği.",
    body: `Yurt dışında yaşayacak, vize başvurusu yapacak ya da evliliğini başka bir ülkede kayıt ettirecek çiftlerin sıkça ihtiyaç duyduğu belge, çok dilli evlenme belgesidir. Halk arasında "uluslararası evlilik belgesi" ya da "Formül B" olarak da bilinir.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır. Belgenin adı, nereden alındığı ve hangi ülkede kabul edildiği değişebilir. Güncel bilgi için nüfus müdürlüğüne, nikâh dairesine, e-Devlet'e ve belgeyi kullanacağınız ülkenin temsilciliğine danışın.

## Nedir?

Çok dilli evlenme belgesi, evlilik bilgilerinin birden fazla dilde yer aldığı standart bir formdur. Belirli uluslararası anlaşmalara taraf olan ülkeler arasında, çoğu zaman tercüme gerektirmeden kullanılabilmesi amaçlanmıştır.

## Hangi durumlarda istenir?

- Yurt dışında oturum ya da aile birleşimi başvuruları
- Evliliğin başka bir ülkenin kayıtlarına işlenmesi
- Bazı vize başvuruları
- Yabancı uyruklu eşle ilgili işlemler: [Yabancı ile evlilik](/rehber/yabanci-ile-evlilik)

## Nereden alınır?

Uygulamada belge şu yollarla temin edilebilmektedir:

- **Nikâh sırasında:** Bazı nikâh daireleri, talep edilirse nikâh günü bu belgeyi de düzenleyebilir. Nikâh başvurusu sırasında sorun: [Evlilik başvurusu nasıl yapılır](/rehber/evlilik-basvurusu-nasil-yapilir).
- **Nüfus müdürlüğü:** Evlilik nüfusa işlendikten sonra nüfus müdürlüğünden talep edilebilir.
- **e-Devlet:** Bazı nüfus belgeleri e-Devlet üzerinden alınabilmektedir; çok dilli belgelerin çevrim içi alınıp alınamadığını güncel olarak kontrol edin.

## Tercüme ve onay

Belgeyi kullanacağınız ülke anlaşmaya taraf değilse ya da ek şartlar arıyorsa:

- Yeminli tercüme
- Noter onayı
- Apostil şerhi

gibi ek işlemler istenebilir. Hangi işlemin gerektiğini ilgili ülkenin temsilciliğinden öğrenin.

## Yurt dışında evlenenler için

Türk vatandaşları yurt dışında evlendiğinde, evliliğin Türkiye'deki nüfus kayıtlarına işlenmesi için konsolosluğa başvurulması gerekebilir. Ayrıntılar için [Yurt dışında evlenmek](/rehber/yurt-disinda-evlenmek).

## Pratik öneriler

- Yurt dışı planınız varsa belgeyi nikâh başvurusu sırasında talep etmeyi düşünün
- Birden fazla kurum için birkaç asıl nüsha gerekebilir
- Belgedeki isimlerin pasaportunuzdaki yazımla aynı olduğunu kontrol edin
- Soyadı değişikliği yapıldıysa pasaport ve belgeler arasındaki tutarlılığa dikkat edin: [Evlenince soyadı](/rehber/evlenince-soyadi)

Balayına yurt dışında çıkacaklar için [Yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama).`,
    faq: [
      { q: "Çok dilli evlenme belgesi nereden alınır?", a: "Uygulamada nikâh sırasında nikâh dairesinden ya da sonrasında nüfus müdürlüğünden talep edilebilir. Güncel yöntemi ilgili kurumlardan öğrenin." },
      { q: "Formül B nedir?", a: "Halk arasında çok dilli evlenme belgesi için kullanılan bir addır. Evlilik bilgilerinin birden fazla dilde yer aldığı standart bir formu ifade eder." },
      { q: "Bu belge her ülkede geçerli mi?", a: "Hayır, kabulü ülkeye göre değişir. Bazı ülkeler ek tercüme, noter onayı veya apostil isteyebilir; ilgili temsilcilikten öğrenin." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["yurt-disinda-evlenmek", "yabanci-ile-evlilik", "evlilik-cuzdani-nedir", "evlilik-basvurusu-nasil-yapilir"],
  },
  {
    slug: "gozluklu-gelin",
    title: "Gözlüklü Gelin: Makyaj, Çerçeve Seçimi ve Fotoğraf İpuçları",
    metaTitle: "Gözlüklü Gelin: Makyaj, Çerçeve ve Fotoğraf İpuçları",
    description: "Düğünde gözlük takılır mı? Gözlüklü gelinler için çerçeve seçimi, gözlüğe uygun makyaj, yansımayı önleyen camlar, lens kullanımı ve fotoğrafçıyla konuşulacak ipuçları.",
    audience: "gelin",
    topic: "guzellik",
    keywords: ["gözlüklü gelin", "gelin gözlük", "gözlüklü gelin makyajı", "düğünde gözlük", "gelin lens mi gözlük mü"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Çerçeve seçimi, gözlüğe uygun makyaj, yansıma ve lens kararı.",
    body: `Gözlük, kimliğinizin bir parçasıysa düğün günü onu çıkarmak zorunda değilsiniz. Doğru çerçeve, uygun makyaj ve birkaç fotoğraf ipucuyla gözlüklü bir gelin son derece şık görünür. Makyaj provası için [Gelin makyaj denemesi](/rehber/gelin-makyaj-denemesi).

## Gözlük mü, lens mi?

- **Gözlükle kalmak:** Kendinizi en rahat ve doğal hissettiğiniz görünüm olabilir.
- **Lens:** Lens kullanmaya alışkın değilseniz, düğün günü ilk kez denemek göz kızarıklığına ve rahatsızlığa yol açabilir.
- **Karma çözüm:** Nikâh ve fotoğraf çekimi gözlükle, dans ve eğlence lensle ya da tam tersi.

> **Önemli:** Lens kullanmayı düşünüyorsanız göz doktorunuza danışın ve düğünden haftalar önce alışma süreci başlatın.

## Çerçeve seçimi

- İnce metal ya da şeffaf çerçeveler gelinliğin önüne geçmeden zarif durur
- Altın ya da gül altını tonlu çerçeveler takılarla uyum sağlar
- Yüz şeklinize uygun bir model seçin; düğün için yeni çerçeve alacaksanız birkaç hafta önce alıp alışın
- Çerçevenin burun pedlerinin makyajı silmeyecek şekilde ayarlandığından emin olun

Takılarla uyum için [Gelin takıları seçimi](/rehber/gelin-takilari-secimi).

## Yansımayı önleyen camlar

Flaş ve sahne ışıkları gözlük camında parlamaya neden olabilir. Yansıma önleyici kaplamalı camlar fotoğraflarda gözlerinizin net görünmesini sağlar. Işıkta kararan camlar ise dış çekimlerde koyulaşabileceği için düğün günü tercih edilmeyebilir.

## Gözlüğe uygun makyaj

- **Gözler:** Çerçeve gözleri çevrelediği için göz makyajı biraz daha belirgin yapılabilir; ama çok koyu tonlar gözü küçük gösterebilir.
- **Kirpikler:** Takma kirpikler cama değmeyecek uzunlukta olmalıdır.
- **Kaşlar:** Çerçevenin üst çizgisiyle uyumlu, düzgün kaşlar bütünlük sağlar: [Gelin kirpik ve kaş bakımı](/rehber/gelin-kirpik-ve-kas-bakimi).
- **Burun bölgesi:** Gözlüğün oturduğu yerde sabitleyici pudra kullanmak izlerin oluşmasını azaltır.

Makyaj uzmanınızla provaya gözlüğünüzle gidin.

## Fotoğraf ipuçları

- Fotoğrafçınıza gözlük kullandığınızı önceden söyleyin
- Başınızı çok hafif aşağı eğmek cam yansımasını azaltabilir
- Birkaç kareyi gözlüksüz çektirmek isterseniz önceden planlayın
- Gözlüğün temizlenmesi için yanınızda bir mikrofiber bez bulundurun: [Gelin düğün günü çantası](/rehber/gelin-dugun-gunu-cantasi)

Poz fikirleri için [Düğün fotoğraf pozları](/rehber/dugun-fotograf-pozlari).

## Damat da gözlüklüyse

Damadın çerçevesinin de yansıma önleyici camlarla kullanılması ve çiftin çerçevelerinin tarz olarak birbirine uyması fotoğraflarda bütünlük sağlar.`,
    faq: [
      { q: "Gelin düğünde gözlük takabilir mi?", a: "Elbette. İnce ve zarif bir çerçeve, yansıma önleyici camlar ve gözlüğe uygun makyajla gözlüklü gelinler çok şık görünür." },
      { q: "Düğünde lens mi gözlük mü?", a: "Lense alışkın değilseniz düğün günü ilk kez denemek riskli olabilir. Göz doktorunuza danışın ve haftalar önce alışmaya başlayın." },
      { q: "Gözlük camı fotoğrafta parlar mı?", a: "Flaşta parlayabilir. Yansıma önleyici kaplamalı camlar ve başı hafif eğmek bu sorunu azaltır." },
    ],
    services: [
      { label: "Makyaj uzmanları", href: "/kategori/makyaj" },
      { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" },
    ],
    related: ["gelin-makyaj-denemesi", "dogal-gelin-makyaji", "dugun-fotograf-pozlari", "gelin-takilari-secimi"],
  },
  {
    slug: "damatlik-bakimi-ve-saklama",
    title: "Damatlık Bakımı ve Saklama: Düğün Öncesi ve Sonrası Rehber",
    metaTitle: "Damatlık Bakımı ve Saklama: Düğün Öncesi ve Sonrası",
    description: "Damatlık nasıl korunur ve saklanır? Düğün öncesi ütü ve buharlama, askı seçimi, leke müdahalesi, kuru temizleme, uzun süreli saklama ve damatlığı yeniden kullanma önerileri.",
    audience: "damat",
    keywords: ["damatlık bakımı", "damatlık saklama", "takım elbise bakımı", "damatlık ütüleme", "takım elbise kuru temizleme"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Ütü ve buharlama, leke müdahalesi, temizlik ve uzun süreli saklama.",
    body: `Damatlık, düğün günü en çok fotoğraflanan kıyafetlerden biridir; ama çoğu damat onu teslim aldıktan sonra nasıl koruyacağını düşünmez. Birkaç basit önlem, damatlığın düğün günü kusursuz görünmesini ve sonrasında yıllarca kullanılmasını sağlar. Seçim için [Damatlık seçimi rehberi](/rehber/damatlik-secimi-rehberi).

## Teslim aldıktan sonra

- Damatlığı geniş omuzlu, sağlam bir askıya asın; tel askılar omuzlarda iz bırakabilir
- Nefes alan bir kumaş kılıf kullanın; plastik kılıflar nem tutabilir
- Dolapta sıkıştırmadan, diğer kıyafetlere değmeyecek şekilde asın
- Ceplere bir şey koymayın; kumaş sarkabilir

## Düğün öncesi ütü ve buharlama

- Takım elbise kumaşları yüksek ısılı ütüden zarar görebilir; buharlı ütü ya da kıyafet buharlayıcı daha güvenlidir
- Ütü yapılacaksa ütü bezi kullanın ve etiket talimatına uyun
- Düğünden bir gün önce son kontrolü yapın: düğmeler, astar, paça boyu

Gömlek için [Damat gömleği seçimi](/rehber/damat-gomlegi-secimi) ve ütü seçimi için [Ütü seçimi](/rehber/utu-secimi).

## Düğün günü

- Damatlığı mekâna askısında ve kılıfında götürün
- Hazırlanma odasında asın, yatağa ya da sandalyeye bırakmayın
- Yemek sırasında ceketi çıkarıp sandalyenin arkasına düzgün asmak lekelenme riskini azaltır
- Yanınızda küçük bir leke mendili ve tüy alıcı bulunsun

Damat aksesuarları için [Damat aksesuarları](/rehber/damat-aksesuarlari).

## Leke olursa

- Lekeyi ovmayın; temiz bir bezle hafifçe bastırarak fazlasını alın
- Su ya da leke çıkarıcıyı kumaşın görünmeyen bir yerinde deneyin
- Düğünden sonra en kısa sürede kuru temizlemeye verin ve lekenin ne olduğunu söyleyin

## Düğün sonrası temizlik ve saklama

1. Damatlığı birkaç gün içinde kuru temizlemeye verin; görünmeyen ter ve yiyecek izleri zamanla sararabilir.
2. Temizlikten gelen plastik kılıfı çıkarıp kumaş kılıfa alın.
3. Serin, karanlık ve nemsiz bir dolapta saklayın.
4. Güveye karşı doğal koku keseleri kullanın.
5. Yılda bir kez havalandırın ve kontrol edin.

## Yeniden kullanmak

Klasik kesimli ve koyu renkli bir damatlık; iş toplantılarında, özel davetlerde ve yıldönümlerinde yeniden giyilebilir. Ceket ve pantolonu farklı parçalarla kombinlemek de kullanım alanını genişletir. Damatlık renkleri için [Damatlık renkleri](/rehber/damatlik-renkleri).

Kiralık damatlık kullanıyorsanız teslim koşullarını ve temizliğin kime ait olduğunu sözleşmede netleştirin: [Damatlık kiralama](/rehber/damatlik-kiralama).`,
    faq: [
      { q: "Damatlık ütülenir mi?", a: "Etiket talimatına uyarak ve ütü bezi kullanarak ütülenebilir; ancak buharlayıcı ya da buharlı ütü kumaş için daha güvenlidir." },
      { q: "Damatlık nasıl saklanır?", a: "Kuru temizleme sonrası geniş omuzlu askıda, nefes alan kumaş kılıf içinde ve serin, karanlık, nemsiz bir dolapta saklanmalıdır." },
      { q: "Düğünden sonra damatlık tekrar giyilir mi?", a: "Klasik kesimli ve koyu renkli damatlıklar iş ve özel davetlerde rahatlıkla yeniden giyilebilir." },
    ],
    services: [
      { label: "Damatlık firmaları", href: "/kategori/damatlik" },
    ],
    related: ["damatlik-secimi-rehberi", "damatlik-kiralama", "damat-gomlegi-secimi", "damat-aksesuarlari"],
  },
  {
    slug: "yeni-eve-bitki",
    title: "Yeni Eve Bitki: Bakımı Kolay Ev Bitkileri ve Yerleşim Önerileri",
    metaTitle: "Yeni Eve Bitki: Bakımı Kolay Ev Bitkileri Rehberi",
    description: "Yeni eve hangi bitkiler alınır? Az ışıkta yaşayan ve bakımı kolay ev bitkileri, oda oda yerleşim, sulama alışkanlığı, evcil hayvan ve çocuk güvenliği ile hediye bitki önerileri.",
    audience: "cift",
    keywords: ["ev bitkileri", "bakımı kolay bitkiler", "yeni eve bitki", "az ışıkta yaşayan bitkiler", "ev hediyesi bitki"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Bakımı kolay bitkiler, yerleşim, sulama ve güvenlik notları.",
    body: `Birkaç yeşil bitki, yeni evi bir anda daha sıcak ve canlı hale getirir. Bitki bakımına yeni başlayan çiftler için bakımı kolay türlerle başlamak, hem başarı hissi verir hem de evi güzelleştirir. Dekorasyon fikirleri için [Yeni ev dekorasyon fikirleri](/rehber/yeni-ev-dekorasyon-fikirleri).

## Önce ışığı tanıyın

Bitki seçiminde en önemli etken ışıktır:

- **Bol ışık:** Güney ve batı cepheli pencereler
- **Orta ışık:** Doğu cephesi ya da pencereden biraz uzak noktalar
- **Az ışık:** Kuzey cephesi, koridor ve banyo

## Bakımı kolay bitkiler

| Bitki | Işık | Not |
|---|---|---|
| Paşa kılıcı | Az–orta | Seyrek sulama ister, dayanıklıdır |
| Zamioculcas | Az–orta | Kuraklığa dayanıklıdır |
| Salon sarmaşığı (potos) | Az–orta | Askıda ya da rafta sarkıtılabilir |
| Barış çiçeği | Orta | Susadığında yapraklarını düşürerek belli eder |
| Kauçuk | Orta–bol | Büyük yapraklarıyla salonda öne çıkar |
| Sukulentler | Bol | Çok az sulama ister |

## Oda oda yerleşim

- **Salon:** Büyük yapraklı bir bitki köşeyi doldurur
- **Yatak odası:** Bir iki küçük, bakımı kolay bitki yeterlidir
- **Mutfak:** Pencere önünde fesleğen, nane gibi aromatik bitkiler; balkon için [Küçük balkon düzenleme](/rehber/kucuk-balkon-duzenleme)
- **Banyo:** Pencere varsa nemi seven bitkiler iyi gelişir
- **Çalışma köşesi:** Masanın yanında küçük bir bitki göz dinlendirir: [Evde çalışma köşesi](/rehber/evde-calisma-kosesi)

## Sulama alışkanlığı

Ev bitkilerinin en sık ölüm nedeni fazla sulamadır. Toprağın üst kısmı kuruduğunda sulamak birçok tür için iyi bir kuraldır. Saksının altında su tahliye deliği olduğundan emin olun. Haftanın belli bir gününü "bitki günü" yapmak, birlikte takip etmenizi kolaylaştırır.

## Güvenlik notu

> **Önemli:** Bazı ev bitkileri kedi, köpek ve küçük çocuklar için zararlı olabilir. Evcil hayvanınız ya da çocuğunuz varsa bitki almadan önce türün güvenli olup olmadığını araştırın ve ulaşamayacakları yerlere koyun.

Evcil hayvanlı evler için [Düğünde evcil hayvan](/rehber/dugunde-evcil-hayvan) yazımızda da ipuçları bulabilirsiniz.

## Hediye olarak bitki

Yeni eve ziyarete gidenler için bakımı kolay bir bitki, uzun ömürlü ve anlamlı bir hediyedir. Bkz. [Yeni eve hediye](/rehber/yeni-eve-hediye). Gelin buketinden kalan çiçekleri kurutup saklamak da ayrı bir hatıra olabilir: [Gelin buketi saklama](/rehber/gelin-buketi-saklama).`,
    faq: [
      { q: "Az ışıkta hangi bitkiler yaşar?", a: "Paşa kılıcı, zamioculcas ve salon sarmaşığı az ışığa dayanıklı ve bakımı kolay bitkiler arasındadır." },
      { q: "Ev bitkileri ne sıklıkla sulanır?", a: "Türe göre değişir. Birçok bitki için toprağın üst kısmı kuruduğunda sulamak iyi bir kuraldır; fazla sulamaktan kaçının." },
    ],
    services: [
      { label: "Çiçekçiler", href: "/kategori/cicekci" },
    ],
    related: ["yeni-ev-dekorasyon-fikirleri", "kucuk-balkon-duzenleme", "yeni-eve-hediye", "evde-calisma-kosesi"],
  },
];
