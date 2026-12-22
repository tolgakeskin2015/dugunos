import type { Guide } from "./types";

/** 8. dalga: evlenme yaşı, evlilik cüzdanı, firma sözleşmeleri, gelin bohçası, yıldönümü mesajları, yeni ev mobilyası. */
const D = "2026-12-17";
const NOT = "> Bu yazı genel bilgilendirme amaçlıdır, hukuki danışmanlık yerine geçmez. Mevzuat ve uygulama değişebilir; işlem yapmadan önce ilgili kurumdan ya da bir avukattan güncel bilgi alın.";
const TMK = { label: "4721 sayılı Türk Medeni Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4721.pdf" };

export const EK_SEKIZ: Guide[] = [
  {
    slug: "evlenme-yasi-ve-evlenme-izni",
    title: "Evlenme Yaşı Kaç? 17 ve 16 Yaşında Evlenme İzni",
    metaTitle: "Evlenme Yaşı Kaç? Veli İzni ve Mahkeme İzni Rehberi",
    description: "Türkiye'de evlenme yaşı, 17 yaşını dolduranlar için veli izni, 16 yaşında mahkeme izni ve diğer evlenme engelleri: Medeni Kanun'a göre sade bir anlatım.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlenme yaşı", "kaç yaşında evlenilir", "17 yaşında evlenmek", "veli izni evlilik", "mahkeme izniyle evlenme", "evlenme engelleri"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kaç yaşında evlenilebilir, veli izni ne zaman gerekir, mahkeme hangi durumda izin verir? Evlenme yaşı ve evlenme engellerini tek yazıda topladık.",
    body: `"Evlenme yaşı kaç?" sorusu, nikâh başvurusu öncesinde en çok merak edilen konulardan biridir. Türkiye'de evlenme yaşı ve izin kuralları **Türk Medeni Kanunu**'nda düzenlenir. Bu yazıda kuralları sade bir dille, adım adım anlatıyoruz.

${NOT}

## Genel kural: 18 yaş ve ergin olmak

Medeni Kanun'a göre 18 yaşını dolduran kişi ergindir ve kendi iradesiyle evlenebilir. Erginlik, evlenmek için kimseden izin almanız gerekmediği anlamına gelir. Evlendirme dairesine başvurduğunuzda yalnızca olağan belgeler (kimlik, fotoğraf, sağlık raporu ve gerekiyorsa diğer evraklar) istenir.

Ayrıntılı belge listesi için [Nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler) yazımıza bakabilirsiniz.

## 17 yaşını dolduranlar: veli izniyle evlilik

Kanunun 124. maddesine göre erkek veya kadın **on yedi yaşını doldurmadıkça evlenemez**. 17 yaşını doldurmuş ama 18 yaşına girmemiş olan kişi ise evlenebilir; ancak 126. madde gereği **yasal temsilcisinin (genellikle anne ve babanın) izni** gerekir.

Uygulamada dikkat edilecekler:

- Velayet anne ve babada birlikte ise izin genellikle ikisinden de istenir. Velayet tek ebeveyndeyse o ebeveynin izni yeterli olabilir; boşanma kararı veya velayet belgesi istenebilir.
- İzin, evlendirme memuru önünde beyanla ya da noter onaylı belgeyle verilebilir. Dairenizin hangi yolu kabul ettiğini başvuru öncesinde sorun.
- Yasal temsilci haklı bir sebep olmadan izin vermezse, kanun hâkime başvurma imkânı tanır. Bu bir mahkeme sürecidir; bir avukattan destek almanız sağlıklı olur.

## 16 yaşını dolduranlar: mahkeme izni

124. maddenin ikinci fıkrasına göre hâkim, **olağanüstü durumlarda ve pek önemli bir sebeple** on altı yaşını doldurmuş kişinin evlenmesine izin verebilir. Bu izin istisnaidir ve kolay verilmez:

- Başvuru aile mahkemesine yapılır.
- Hâkim mümkün olduğunca ana ve babayı dinler.
- "Olağanüstü durum" ve "pek önemli sebep" her dosyada ayrıca değerlendirilir; yalnızca tarafların istemesi yeterli görülmez.

16 yaşından küçükler için kanunda evlenme izni öngörülmemiştir.

## Diğer evlenme engelleri

Yaşın dışında kanun bazı evlenme engelleri de sayar. Başlıcaları:

- **Hısımlık:** Üstsoy ile altsoy arasında, kardeşler arasında, amca, dayı, hala, teyze ile yeğenler arasında evlenme yasaktır. Bazı kayın hısımlıkları da engel oluşturur.
- **Önceki evlilik:** Evli olan kişi, evliliği sona ermedikçe yeniden evlenemez.
- **Ayırt etme gücü ve akıl hastalığı:** Ayırt etme gücüne sahip olmayan kişi evlenemez; akıl hastalığında resmî sağlık kurulu raporu gerekir.
- **Kadın için bekleme süresi:** Evliliği sona eren kadın, kanunda öngörülen bekleme süresi dolmadan evlenemez. Bu süre doğumla sona erer; gebe olmadığı anlaşılırsa mahkeme süreyi kaldırabilir.

Bu engellerden biri varsa evlendirme memuru nikâhı kıyamaz. Engel olmasına rağmen yapılmış bir evlilik, mahkeme kararıyla geçersiz hâle getirilebilir.

## Başvuru öncesi kısa kontrol listesi

1. Her iki tarafın yaşını ve erginlik durumunu kontrol edin.
2. 18 yaşından küçük taraf varsa veli izninin nasıl verileceğini evlendirme dairesine sorun.
3. Mahkeme izni gerekiyorsa nikâh tarihini kararın kesinleşmesinden sonraya planlayın.
4. Sağlık raporunu zamanında alın; ayrıntılar [Evlilik sağlık raporu](/rehber/evlilik-saglik-raporu) yazımızda.
5. Belgeleri tamamladıktan sonra [nikâh salonu rezervasyonu](/rehber/nikah-salonu-rezervasyonu) yapın.`,
    faq: [
      { q: "Türkiye'de evlenme yaşı kaçtır?", a: "Genel kural 18 yaştır. 17 yaşını dolduran kişi yasal temsilcisinin izniyle, 16 yaşını dolduran kişi ise yalnızca olağanüstü durumlarda ve pek önemli bir sebeple mahkeme izniyle evlenebilir." },
      { q: "17 yaşında evlenmek için ne gerekir?", a: "Yasal temsilcinin, genellikle anne ve babanın izni gerekir. İzin evlendirme memuru önünde ya da noter onaylı belgeyle verilebilir; dairenizin uygulamasını önceden sorun." },
      { q: "Mahkeme izni için nereye başvurulur?", a: "Aile mahkemesine başvurulur. Hâkim, olağanüstü durum ve pek önemli sebep şartlarını somut olaya göre değerlendirir." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["nikah-icin-gerekli-belgeler", "evlilik-saglik-raporu", "dini-nikah-ve-resmi-nikah"],
    sources: [TMK, { label: "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", href: "https://www.nvi.gov.tr" }],
  },
  {
    slug: "evlilik-cuzdani-kaybolursa",
    title: "Evlilik Cüzdanı Kaybolursa Ne Yapılır? Yenisini Alma Rehberi",
    metaTitle: "Evlilik Cüzdanı Kaybolursa: Yeni Cüzdan ve e-Devlet Belgesi",
    description: "Evlilik (aile) cüzdanı kaybolduğunda, yıprandığında ya da çalındığında nereye başvurulur, hangi belgeler istenir ve e-Devlet'ten hangi kayıtlar alınabilir?",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlilik cüzdanı kaybolursa", "aile cüzdanı kaybı", "evlilik cüzdanı yenileme", "evlenme kayıt örneği", "çok dilli evlenme belgesi"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evlilik cüzdanınızı kaybettiyseniz panik yapmayın: evliliğiniz nüfus kaydında durur. Yeni cüzdan için başvuru ve e-Devlet'ten alınabilecek belgeleri anlattık.",
    body: `Evlilik cüzdanı (resmî adıyla **aile cüzdanı**) nikâhta çiftlere verilen ve evliliği gösteren belgedir. Kaybolması, çalınması ya da yıpranması sık yaşanır. İyi haber şu: evliliğiniz **nüfus kaydına işlenmiştir**; cüzdanın kaybolması evliliği etkilemez. Yapmanız gereken yalnızca yenisini almak ve bu arada gerekli belgeleri başka yollardan temin etmektir.

${NOT}

## Evliliğiniz kayıtta, cüzdan yalnızca bir belge

Nikâh kıyıldıktan sonra evlendirme dairesi evliliği nüfus müdürlüğüne bildirir ve kayıt güncellenir. Bu nedenle:

- Cüzdanınız kaybolsa da medeni durumunuz "evli" olarak görünmeye devam eder.
- Birçok kurum artık cüzdan yerine nüfus kaydını sistemden kontrol eder.
- Kaybolan cüzdanla başkasının işlem yapma riski düşüktür, ancak çalındıysa yine de karakola bildirmek iyi bir önlemdir.

## Yeni cüzdan için nereye başvurulur?

Kaybolan, çalınan veya yıpranan aile cüzdanının yenisi için **nüfus müdürlüğüne** başvurulur. Genel adımlar:

1. Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü'nün randevu sisteminden ya da müdürlükten randevu alın.
2. Eşlerin kimlik kartlarını yanınıza alın.
3. Müdürlüğün istediği sayıda ve ölçüde vesikalık fotoğrafı (genellikle eşlerin fotoğrafları) hazırlayın.
4. Belge bedeli alınıyorsa ödemeyi müdürlüğün yönlendirdiği şekilde yapın.
5. Yıpranmış cüzdan yenileniyorsa eski cüzdanı teslim edin.

İstenen belge ve fotoğraf sayısı ile ücret uygulaması değişebilir. Gitmeden önce müdürlüğü arayarak ya da resmî sitedeki hizmet standartları tablosuna bakarak güncel listeyi kontrol edin.

## Eşlerden biri gelemezse

Genellikle eşlerin birlikte başvurması istenir. Eşlerden biri yurt dışındaysa, hastaysa ya da başka bir nedenle gelemiyorsa müdürlüğe durumu sorun; vekâletname veya ek belge istenebilir. Yurt dışında yaşayan çiftler bu işlemi dış temsilciliklerimiz üzerinden de yürütebilir.

## Beklerken işinizi görecek belgeler

Yeni cüzdan çıkana kadar çoğu işlem için şu belgeler yeterli olabilir:

- **Nüfus kayıt örneği:** e-Devlet üzerinden alınabilir; medeni durumunuzu ve eşinizi gösterir.
- **Evlenme kayıt örneği veya çok dilli evlenme belgesi:** Yurt dışı işlemleri ve bazı resmî başvurular için kullanılır; e-Devlet veya nüfus müdürlüğünden temin edilebilir.
- **Kimlik kartı:** Medeni durum, kimlik doğrulamalı sistemlerde zaten görünür.

Bankalar, SGK, vize başvuruları gibi işlemlerde hangi belgenin kabul edildiğini ilgili kuruma önceden sormak zaman kazandırır.

## Soyadı değiştiyse kimlik kartını unutmayın

Nikâhtan sonra soyadı değişen eş, kimlik kartını yenilemeden önce cüzdanını kaybetmişse iki işlemi aynı randevuda halletmek mümkün olabilir. Nikâh sonrası yapılacak tüm resmî işler için [Evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler) yazımıza bakın.

## Cüzdanı korumak için küçük öneriler

- Cüzdanın fotoğrafını veya taramasını şifreli bir klasörde saklayın.
- Asıl cüzdanı tapu, sigorta poliçesi gibi önemli belgelerle aynı dosyada tutun.
- Taşınma sırasında evrak kutusunu ayrı ve işaretli hazırlayın; kayıpların büyük kısmı taşınmalarda yaşanır.`,
    faq: [
      { q: "Evlilik cüzdanı kaybolursa evlilik geçersiz olur mu?", a: "Hayır. Evlilik nüfus kaydında durur; cüzdan yalnızca bunu gösteren belgedir. Yenisini nüfus müdürlüğünden alabilirsiniz." },
      { q: "Yeni evlilik cüzdanı nereden alınır?", a: "Nüfus müdürlüğünden alınır. Randevu alıp eşlerin kimlik kartları ve istenen fotoğraflarla başvurmanız gerekir; güncel belge listesini müdürlükten teyit edin." },
      { q: "Cüzdan çıkana kadar hangi belgeyi kullanabilirim?", a: "e-Devlet'ten alınan nüfus kayıt örneği çoğu işlemde medeni durumu gösterir. Yurt dışı işlemler için çok dilli evlenme belgesi kullanılabilir." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["evlilik-sonrasi-resmi-islemler", "evlenince-soyadi", "nikah-icin-gerekli-belgeler"],
    sources: [{ label: "Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", href: "https://www.nvi.gov.tr" }, { label: "e-Devlet Kapısı", href: "https://www.turkiye.gov.tr" }],
  },
  {
    slug: "dugun-sozlesmesi-nelere-dikkat",
    title: "Düğün Firmasıyla Sözleşme: İmzadan Önce Kontrol Edilecek 15 Madde",
    metaTitle: "Düğün Sözleşmesi: Salon, Fotoğrafçı ve Organizasyon Kontrol Listesi",
    description: "Düğün salonu, fotoğrafçı, organizasyon ve catering sözleşmelerinde kapora, iptal, erteleme, ek ücret ve teslim maddeleri: imzadan önce kontrol listesi ve tüketici hakları.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["düğün sözleşmesi", "düğün salonu sözleşmesi", "kapora iadesi", "düğün iptali kapora", "fotoğrafçı sözleşmesi", "tüketici hakem heyeti düğün"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kapora verdiniz ama düğün ertelendi mi? Sorunların çoğu sözleşmede yazmayan maddelerden çıkar. İmzadan önce kontrol etmeniz gereken başlıkları sıraladık.",
    body: `Düğün hazırlığında en büyük anlaşmazlıklar genellikle sözlü anlaşmalardan ve eksik yazılmış sözleşmelerden çıkar. Salon, fotoğrafçı, organizasyon, catering ya da gelinlik firmasıyla çalışırken imzalayacağınız sözleşme, hem sizi hem de firmayı korur. Bu yazıda imzadan önce kontrol etmeniz gereken maddeleri bir liste hâlinde topladık.

${NOT}

## Neden mutlaka yazılı sözleşme?

- Hizmetin kapsamı netleşir; "bu da dahildi" tartışması yaşanmaz.
- Kapora ve iptal koşulları baştan bellidir.
- Bir anlaşmazlıkta başvurabileceğiniz en güçlü delil yazılı sözleşmedir.
- Tüketici olarak haklarınızı kullanırken sözleşme ve ödeme belgeleri istenir.

Sözleşmenin bir nüshasını mutlaka alın; fotoğrafını çekip bulutta da saklayın.

## İmzadan önce kontrol edilecek 15 madde

1. **Tarafların bilgileri:** Firmanın ticari unvanı, vergi numarası ve adresi açıkça yazmalı. Sadece marka adı yeterli değildir.
2. **Tarih ve saat:** Etkinlik tarihi, başlangıç ve bitiş saati, mekânda kalma süresi.
3. **Hizmetin kapsamı:** Menüdeki her kalem, süsleme, ses ve ışık, garson sayısı, fotoğraf ve video teslimleri gibi detaylar madde madde yazılmalı.
4. **Kişi sayısı:** Taahhüt edilen asgari kişi sayısı ve bu sayının hangi tarihe kadar değiştirilebileceği.
5. **Toplam bedel ve ödeme planı:** Kapora, ara ödemeler ve son ödeme tarihi; vergilerin fiyata dahil olup olmadığı.
6. **Ek ücretler:** Uzatma saati, servis ücreti, pasta kesme, dışarıdan ürün getirme, şehir dışı yol ve konaklama gibi kalemler.
7. **İptal koşulları:** Sizin iptal etmeniz hâlinde ne kadar sürede ne kadar iade yapılacağı, firmanın iptal etmesi hâlinde ne olacağı.
8. **Erteleme hakkı:** Tarih değişikliği yapılabilir mi, kaç kez ve hangi süreye kadar?
9. **Mücbir sebepler:** Doğal afet, salgın, resmî yasaklar gibi durumlarda tarafların hakları.
10. **Teslim süreleri:** Fotoğraf, albüm ve video teslim tarihi; ham dosyaların verilip verilmeyeceği.
11. **Yedek plan:** Fotoğrafçı hastalanırsa yerine kim gelecek, kır düğününde hava bozarsa kapalı alan var mı?
12. **Hasar ve sorumluluk:** Mekâna verilen zarar, kayıp eşya ve güvenlik konusunda sorumluluk dağılımı.
13. **Kişisel veriler ve paylaşım izni:** Fotoğraf ve videolarınızın firmanın sosyal medya hesaplarında kullanılıp kullanılamayacağı.
14. **Değişiklikler:** Sözleşmede yapılacak her değişikliğin yazılı olarak ve iki tarafça imzalanacağı.
15. **Uyuşmazlık çözümü:** Hangi yerdeki tüketici hakem heyeti veya tüketici mahkemesinin yetkili olduğu.

## Kapora, cayma ve iptal: dikkat edilecekler

Kapora, sözleşmenin ciddiyetini gösteren bir ödemedir; ancak iade edilip edilmeyeceği sözleşmeye ve somut duruma göre değişir. Tüketici olarak taraf olduğunuz sözleşmelerde **6502 sayılı Tüketicinin Korunması Hakkında Kanun** devreye girer. Tüketici aleyhine dengesiz ve haksız şartların bağlayıcılığı tartışılabilir.

Uygulamada sorun yaşamamak için:

- İptal tablosunu tarih aralıklarıyla yazdırın: "Düğün tarihinden şu kadar gün öncesine kadar iptalde şu kadar iade" gibi.
- Firmanın iptal etmesi hâlinde ödenen tutarın tamamının iadesini ve varsa tazminat maddesini isteyin.
- Ödemeleri banka havalesi veya kredi kartıyla yapın; elden ödeme yaptıysanız mutlaka imzalı makbuz alın.

## Mesafeli satış ve internetten rezervasyon

Rezervasyonu internet üzerinden yaptıysanız mesafeli sözleşmeler mevzuatı uygulanabilir. Ancak belirli bir tarihte yapılacak hizmetlerde (konaklama, eğlence ve benzeri) cayma hakkının istisnaları bulunabilir. Bu nedenle internetten yaptığınız rezervasyonlarda iptal şartlarını onaylamadan önce okuyun ve ekran görüntüsünü alın.

## Anlaşmazlık çıkarsa

1. Firmaya yazılı olarak (e-posta veya noter kanalıyla) talebinizi iletin.
2. Uzlaşma olmazsa, parasal sınırlara göre **tüketici hakem heyetine** veya **tüketici mahkemesine** başvurabilirsiniz. Başvurular e-Devlet üzerinden de yapılabilir.
3. Sözleşme, ödeme belgeleri, yazışmalar ve fotoğraflar başvurunuzun en önemli delilleridir.

## Firmaları karşılaştırırken

Tek bir firmayla görüşüp hemen imza atmayın. En az iki ya da üç firmanın sözleşmesini yan yana koyup kapsam ve iptal maddelerini karşılaştırın. Firma seçerken bakılacaklar için [Düğün organizasyon firması seçimi](/rehber/dugun-organizasyon-firmasi-secimi), [Düğün salonu seçimi](/rehber/dugun-salonu-secimi) ve [Düğün fotoğrafçısı nasıl seçilir](/rehber/dugun-fotografcisi-nasil-secilir) yazılarımıza göz atın.`,
    faq: [
      { q: "Düğün iptal edilirse kapora geri alınır mı?", a: "Sözleşmedeki iptal maddesine ve somut duruma bağlıdır. Tüketici sözleşmelerinde haksız şartlar tartışılabilir; uzlaşma olmazsa tüketici hakem heyeti veya tüketici mahkemesine başvurulabilir." },
      { q: "Düğün salonu sözleşmesinde en önemli madde hangisi?", a: "Hizmet kapsamı ile iptal ve erteleme maddeleri en çok anlaşmazlık çıkan başlıklardır. Bunların tarih aralıklarıyla açıkça yazılmasını isteyin." },
      { q: "Sözlü anlaşma geçerli mi?", a: "Sözlü anlaşmalar da hukuken bağlayıcı olabilir ancak ispatı zordur. Tüm detayları yazılı sözleşmeye geçirmeniz sizi korur." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }, { label: "Catering", href: "/kategori/catering" }],
    related: ["dugun-organizasyon-firmasi-secimi", "dugun-salonu-secimi", "dugun-fotografcisi-nasil-secilir"],
    sources: [{ label: "6502 sayılı Tüketicinin Korunması Hakkında Kanun (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.6502.pdf" }, { label: "Ticaret Bakanlığı Tüketici Hakem Heyeti başvurusu (e-Devlet)", href: "https://www.turkiye.gov.tr" }],
  },
  {
    slug: "gelin-bohcasi",
    title: "Gelin Bohçası Nedir, İçine Neler Konur? Hazırlama Rehberi",
    metaTitle: "Gelin Bohçası Nedir? İçine Konacaklar ve Hazırlama Önerileri",
    description: "Gelin bohçası nedir, kim hazırlar, ne zaman verilir ve içine neler konur? Geleneksel ve modern bohça listesi, sunum fikirleri ve dikkat edilecek incelikler.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["gelin bohçası", "gelin bohçasına neler konur", "gelin bohçası listesi", "bohça hazırlama", "kız tarafına bohça"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Damat tarafının gelin için hazırladığı bohça, nezaketin ve emeğin simgesidir. İçine konacakları, sunum fikirlerini ve yöresel farklılıkları derledik.",
    body: `Gelin bohçası, Anadolu'da damat tarafının gelin için hazırladığı ve genellikle nişan, kına ya da düğün öncesinde verilen hediye bohçasıdır. Kız tarafının hazırladığı [damat bohçası](/rehber/damat-bohcasi-nedir) ile karşılıklı bir nezaket geleneğidir. Bohçanın değeri içindeki eşyaların pahalılığından çok, gösterilen özen ve incelikten gelir.

## Gelin bohçasını kim hazırlar, ne zaman verilir?

Bohçayı çoğunlukla damadın annesi, kız kardeşleri ya da yakın akrabaları hazırlar. Veriliş zamanı yöreden yöreye değişir:

- Bazı ailelerde **nişanda** ya da nişan sonrasında,
- Bazılarında **kına gecesinde**,
- Bazılarında ise **düğünden birkaç gün önce** gelinin evine götürülür.

Ailelerin geleneği farklıysa önceden konuşup ortak bir zaman belirlemek, iki taraf için de rahatlatıcı olur.

## Gelin bohçasına neler konur?

Geleneksel bir gelin bohçasında genellikle şu kalemler bulunur:

- **Kıyafet:** Gelinin seçtiği ya da beğenisine uygun bir elbise veya kumaş, şal, eşarp.
- **Gecelik ve sabahlık takımı:** Bohçanın klasik parçalarından biridir.
- **İç çamaşırı seti ve çorap:** Gelinin bedenine uygun, şık bir kutu içinde.
- **Terlik ve ev ayakkabısı.**
- **Havlu takımı ve bornoz:** Özellikle işlemeli olanlar tercih edilir.
- **Kişisel bakım ürünleri:** Parfüm, kolonya, el ve vücut kremi, sabun seti.
- **Ayna, tarak ve fırça seti.**
- **Takı veya küçük bir altın:** Bütçeye ve aile geleneğine göre; zorunlu değildir.
- **Kur'an-ı Kerim ve seccade** veya ailenin inancına uygun manevi bir hediye.
- **Lokum, çikolata ya da şekerleme:** "Tatlı yensin, tatlı konuşulsun" dileğiyle.

## Modern ve kişisel dokunuşlar

Bugün birçok aile bohçayı gelinin zevkine göre kişiselleştiriyor:

- Gelinin sevdiği markalardan küçük bakım ürünleri,
- Adına işlenmiş bir bornoz ya da havlu,
- Spa veya cilt bakımı hediye çeki,
- El yazısıyla yazılmış bir "ailemize hoş geldin" mektubu,
- Düğün günü kullanabileceği bir saç aksesuarı.

Gelinin beden ölçülerini ve renk tercihlerini damat aracılığıyla nazikçe öğrenmek, kullanılmayacak hediyelerin önüne geçer.

## Bohçanın sunumu

- Geleneksel **işlemeli bohça örtüsü** ya da saten kumaş tercih edilebilir.
- Hasır sepetler, şeffaf kutular veya katmanlı hediye kutuları modern bir görünüm sağlar.
- Her ürünün üzerine küçük kartlar ve kurdeleler eklenebilir.
- Bohçanın içine konanları gösteren şık bir liste eklemek, hem sunumu hem de sergilenmesini kolaylaştırır.

Bohça sunumunda kullanılan tepsi ve süsleme fikirleri için [Nişan tepsisi süsleme](/rehber/nisan-tepsisi-susleme) yazımıza bakabilirsiniz.

## Dikkat edilecek incelikler

- **Karşılıklılık:** Damat bohçası ile gelin bohçası arasında büyük fark olması kırgınlık yaratabilir. Aileler aşağı yukarı benzer bir özen düzeyinde anlaşabilir.
- **Gösteriş yarışı yapmayın:** Bohça bir yarış değildir. Bütçenizi zorlamayın; düğün masraflarını dengelemek için [Düğün masraflarını azaltma](/rehber/dugun-masraflarini-azaltma) yazımıza göz atın.
- **Çeyiz sergisiyle birlikte:** Bazı yörelerde bohça, [çeyiz serme](/rehber/ceyiz-serme-gelenegi) sırasında sergilenir. Gelinin bu konuda rahat olup olmadığını sorun.
- **Fotoğraf:** Bohça açılışı, düğün hikâyesinin samimi anlarından biridir; fotoğrafını çekmeyi unutmayın.`,
    faq: [
      { q: "Gelin bohçasını kim hazırlar?", a: "Genellikle damadın annesi ve yakın akrabaları hazırlar. Kız tarafının damada hazırladığı bohçaya ise damat bohçası denir." },
      { q: "Gelin bohçası ne zaman verilir?", a: "Yöreye göre değişir; nişanda, kına gecesinde ya da düğünden birkaç gün önce verilebilir. Ailelerin önceden konuşup ortak zaman belirlemesi iyi olur." },
      { q: "Gelin bohçasına altın konmak zorunda mı?", a: "Hayır. Altın veya takı tamamen aile geleneğine ve bütçeye bağlıdır; bohçanın değeri gösterilen özendedir." },
    ],
    services: [{ label: "Çeyiz", href: "/kategori/ceyiz" }, { label: "Ev tekstili", href: "/kategori/ev-tekstili" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["damat-bohcasi-nedir", "ceyiz-serme-gelenegi", "nisan-tepsisi-susleme"],
  },
  {
    slug: "evlilik-yildonumu-mesajlari",
    title: "Evlilik Yıldönümü Mesajları: Eşe, Anne Babaya ve Arkadaşlara",
    metaTitle: "Evlilik Yıldönümü Mesajları: Eşe ve Sevdiklerinize Özel Sözler",
    description: "Eşinize, anne babanıza ya da arkadaşlarınıza yazabileceğiniz evlilik yıldönümü mesajları: romantik, kısa, esprili ve ilk yıl için özel sözler ile kendi mesajınızı yazma ipuçları.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["evlilik yıldönümü mesajları", "evlilik yıldönümü sözleri", "eşe yıldönümü mesajı", "anne babaya evlilik yıldönümü mesajı", "1. yıl evlilik yıldönümü mesajı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kısa, romantik ya da esprili: evlilik yıldönümünde eşinize ve sevdiklerinize gönderebileceğiniz özgün mesajlar ve kendi mesajınızı yazmanın yolları.",
    body: `Evlilik yıldönümü, birlikte geçirilen yılları kutlamanın ve sevgiyi yeniden söylemenin en güzel bahanesidir. Bu yazıda eşinize, anne babanıza ya da arkadaşlarınıza gönderebileceğiniz özgün mesajlar topladık. Hepsini olduğu gibi kullanabilir ya da kendi anılarınızla kişiselleştirebilirsiniz.

## Eşe romantik yıldönümü mesajları

- "Bir yıl daha geçti ve hâlâ her sabah seninle uyanmayı dünyanın en güzel şansı sayıyorum. İyi ki benimlesin."
- "Seninle evlendiğimiz gün bir söz vermiştik. Her yıl o sözü yeniden, daha çok severek veriyorum."
- "Birlikte güldük, birlikte yorulduk, birlikte büyüdük. Nice yıllara, can yoldaşım."
- "Hayatımın en doğru kararı, o gün sana 'evet' demekti. Yıldönümümüz kutlu olsun."
- "Takvim bir yıl ekledi; ben ise sana bir ömür daha eklemek istiyorum."

## Kısa yıldönümü mesajları

Bir kart, bir pasta yazısı ya da kısa bir mesaj için:

- "Nice mutlu yıllara, sevgilim."
- "Bir yıl daha, aynı heyecanla."
- "Seninle her yıl daha güzel."
- "İyi ki evlenmişiz."
- "Bugün de, yarın da, hep sen."

## İlk yıl için özel mesajlar

İlk yıldönümü, evliliğin ilk sınavlarını birlikte atlatmanın kutlamasıdır:

- "İlk yılımızda ev kurmayı, birbirimizi daha çok tanımayı ve aynı sofrada gülmeyi öğrendik. Bu daha başlangıç."
- "Bir yıl önce bugün 'evet' dedik. Şimdi her gün yeniden 'iyi ki' diyorum."
- "İlk yılımızın her gününe teşekkür ederim; en güzel yıllar önümüzde."

İlk yıldönümü hediyesi arıyorsanız [Evlilik yıldönümü hediyeleri](/rehber/evlilik-yildonumu-hediyeleri) yazımıza göz atın.

## Esprili yıldönümü mesajları

- "Bir yıl daha uzaktan kumandayı paylaşmayı başardık. Bu bir başarı hikâyesi."
- "Seninle evlenmek, hayatımın en uzun ve en güzel maceraya dönüşen kararıydı."
- "Bunca yıldır beni çekebildiğin için hem teşekkür ediyorum hem de tebrik ediyorum."

Espriyi eşinizin mizahına göre seçin; bazı insanlar yıldönümünde yalnızca romantik sözler duymak ister.

## Anne ve babaya yıldönümü mesajları

- "Sevginizle büyüdüğümüz bu yuva nice yıllar sürsün. Evlilik yıldönümünüz kutlu olsun anneciğim, babacığım."
- "Birbirinize gösterdiğiniz sabır ve saygı bize en güzel örnek oldu. Nice mutlu yıllara."
- "Bu kadar yılı el ele geçirmeniz bizim en büyük şansımız. İyi ki varsınız."

## Arkadaşlara ve akrabalara yıldönümü mesajları

- "Nice mutlu, sağlıklı ve huzurlu yıllara! Sevginiz hep ilk günkü gibi kalsın."
- "Düğününüzde oynadığımız günler dün gibi; nice yıllara, canım arkadaşlarım."
- "Birlikte nice yıldönümü kutlamanızı dileriz."

Yeni evlenen çiftler için mesaj arıyorsanız [Evlilik tebrik mesajları](/rehber/evlilik-tebrik-mesajlari) yazımıza bakabilirsiniz.

## Kendi mesajınızı yazmak için 4 ipucu

1. **Somut bir anı ekleyin:** "İlk evimize taşındığımız o yağmurlu gün" gibi yalnızca ikinizin bildiği bir detay mesajı özel kılar.
2. **Teşekkür edin:** Geçen yıl eşinizin size destek olduğu bir anı hatırlayın.
3. **Geleceğe bir söz verin:** "Bu yıl o tatili mutlaka yapacağız" gibi bir hedef mesajı umut dolu kılar.
4. **El yazısını tercih edin:** Kısa bile olsa el yazısıyla yazılmış bir not, en güzel mesajdan daha kalıcıdır.`,
    faq: [
      { q: "Eşime kısa bir yıldönümü mesajı ne yazabilirim?", a: "\"Nice mutlu yıllara, sevgilim\" veya \"Seninle her yıl daha güzel\" gibi kısa sözler; bir anı ekleyerek kişiselleştirebilirsiniz." },
      { q: "Anne babaya yıldönümü mesajında ne yazılır?", a: "Sevgilerinin size örnek olduğunu, birlikte geçirdikleri yılların değerini ve nice mutlu yıllar dileğinizi belirtebilirsiniz." },
      { q: "Yıldönümü mesajını nasıl özel yaparım?", a: "Yalnızca ikinizin bildiği bir anıyı, bir teşekkürü ve gelecek için küçük bir sözü ekleyin; mümkünse el yazısıyla yazın." },
    ],
    services: [{ label: "Çiçekçi", href: "/kategori/cicekci" }, { label: "Düğün pastası", href: "/kategori/dugun-pastasi" }],
    related: ["evlilik-yildonumu-hediyeleri", "evlilik-tebrik-mesajlari", "dugun-sonrasi-tesekkur-mesajlari"],
  },
  {
    slug: "yeni-ev-mobilya-secimi",
    title: "Yeni Evliler İçin Mobilya Seçimi: Oda Oda Rehber",
    metaTitle: "Yeni Ev Mobilya Seçimi: Salon, Yatak Odası ve Yemek Odası",
    description: "Yeni evliler için mobilya seçimi: ölçü alma, salon, yatak odası ve yemek odası takımları, malzeme farkları, teslimat ve montajda dikkat edilecekler ile alışveriş sırası.",
    audience: "cift",
    topic: "ceyiz",
    keywords: ["yeni ev mobilya", "evlilik mobilya listesi", "yatak odası takımı seçimi", "koltuk takımı seçimi", "yemek odası takımı", "mobilya alırken dikkat edilecekler"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Mobilya, yeni evin en büyük harcama kalemlerinden biridir. Ölçüden malzemeye, teslimattan garantiye kadar doğru seçim için oda oda rehber.",
    body: `Yeni bir ev kurarken en uzun süren ve en çok tartışılan konulardan biri mobilyadır. Yanlış ölçü, aceleyle verilmiş bir karar ya da geç gelen bir teslimat, düğün öncesi stresi kolayca artırır. Bu rehberde mobilya alışverişini planlı ve sorunsuz yapmanız için adımları oda oda anlatıyoruz.

## 1. Önce ölçü, sonra mağaza

Mağazaya gitmeden önce evin ölçülerini alın:

- Her odanın en ve boyu, tavan yüksekliği,
- Kapı ve pencere konumları, radyatör, priz ve petek yerleri,
- **Bina girişi, merdiven, asansör ve daire kapısı genişliği:** Büyük koltuk ve dolapların eve girip giremeyeceğini belirler.

Ölçüleri bir kâğıda kabaca çizip telefonunuzda saklayın. Mağazada "Bu koltuk salona sığar mı?" sorusunu tahminle değil ölçüyle cevaplarsınız.

## 2. Alışveriş sırası

Bütçeyi ve zamanı doğru kullanmak için şu sıra işe yarar:

1. **Yatak ve yatak odası:** Taşındığınız ilk gün mutlaka gerekir.
2. **Salon oturma grubu:** Misafir ağırlama ve günlük yaşam için öncelikli.
3. **Yemek masası:** Küçük evlerde salonla birleşik düşünülebilir.
4. **Çalışma köşesi, genç odası, dekoratif parçalar:** Zamanla tamamlanabilir.

Her şeyi tek seferde almak zorunda değilsiniz. Evde birkaç hafta yaşadıktan sonra neye gerçekten ihtiyaç duyduğunuzu daha iyi görürsünüz.

## 3. Yatak odası takımı

- **Baza ve yatak:** Yatak, en az özen gösterilmesi gereken parçadır. Mümkünse mağazada ikiniz birlikte deneyin.
- **Gardırop:** İki kişinin kıyafetine yetecek iç düzen (askı, raf, çekmece) önemlidir. Sürgülü kapılar dar odalarda yer kazandırır.
- **Şifonyer ve komodinler:** Takımın tamamını almak yerine yalnızca ihtiyacınız olanları seçebilirsiniz.

Yatak odası tekstili için [Nevresim ve ev tekstili seçimi](/rehber/nevresim-ve-ev-tekstili-secimi) yazımıza bakın.

## 4. Salon: koltuk takımı ve köşe koltuk

- **Kullanım:** Çok misafir ağırlıyorsanız oturma kapasitesi, film izleyip uzanıyorsanız derinlik ve konfor önemlidir.
- **Köşe koltuk mu, takım mı?** Köşe koltuk geniş oturma alanı sağlar; takım ise yerleşimde esneklik verir.
- **Kumaş:** Leke tutmayan, kolay temizlenen kumaşlar evcil hayvanı veya çocuğu olacak çiftler için pratiktir. Kumaş örneğini eve götürüp ışıkta görmek renk sürprizlerini önler.
- **Yataklı koltuk:** Misafir odası olmayan evlerde büyük kolaylık sağlar.

## 5. Yemek odası ve mutfak masası

- Masa çevresinde sandalyelerin rahat çekilebilmesi için yeterli boşluk bırakın.
- Açılır masalar, kalabalık sofralar ve bayram yemekleri için idealdir.
- Konsol ve vitrinler alan kaplar; küçük evlerde gerçekten ihtiyacınız olup olmadığını düşünün.

## 6. Malzeme farklarını bilin

- **Masif ahşap:** Dayanıklı ve uzun ömürlüdür; bakım ister ve genellikle daha pahalıdır.
- **MDF ve sunta kaplamalar:** Daha ekonomik ve hafiftir; kaplama ve kenar bantlarının kalitesi ömrü belirler.
- **Metal ve cam detaylar:** Modern görünüm sağlar; çizilmeye karşı dikkat ister.

Satıcıdan ürünün malzemesini, garanti süresini ve garanti kapsamını yazılı olarak isteyin.

## 7. Teslimat, montaj ve garanti

- **Teslim tarihini sözleşmeye yazdırın.** Siparişle üretilen mobilyalar haftalar sürebilir; düğün tarihinden geriye doğru plan yapın.
- Montajın fiyata dahil olup olmadığını ve kimin yapacağını sorun.
- Teslimatta ürünleri kontrol etmeden tutanak veya irsaliye imzalamayın; hasar varsa fotoğrafını çekip not düşün.
- Garanti belgesi ve faturayı bir klasörde saklayın.

## 8. Bütçe ve aile beklentileri

Mobilya, bazı ailelerde geleneksel olarak bir tarafın üstlendiği bir kalemdir. Kimin neyi alacağını erkenden konuşmak, son dakika tartışmalarını önler. Gelenekler ve paylaşım için [Damat tarafı ne alır](/rehber/damat-tarafi-ne-alir) yazımıza; beyaz eşya için [Beyaz eşya alırken dikkat edilecekler](/rehber/beyaz-esya-alirken-dikkat) rehberimize bakabilirsiniz.`,
    faq: [
      { q: "Yeni eve ilk hangi mobilya alınmalı?", a: "Önce yatak ve yatak odası, ardından salon oturma grubu alınmalı. Diğer parçalar evde yaşamaya başladıktan sonra ihtiyaca göre tamamlanabilir." },
      { q: "Mobilya alırken en çok yapılan hata nedir?", a: "Ölçü almadan alışveriş yapmak. Oda ölçülerinin yanında bina girişi, asansör ve kapı genişliğini de ölçmek gerekir." },
      { q: "Mobilya teslimatında nelere dikkat edilmeli?", a: "Teslim tarihini sözleşmeye yazdırın, ürünleri kontrol etmeden belge imzalamayın ve hasar varsa fotoğraflayıp tutanağa geçirin." },
    ],
    services: [{ label: "Beyaz eşya", href: "/kategori/beyaz-esya" }, { label: "Ev tekstili", href: "/kategori/ev-tekstili" }, { label: "Çeyiz", href: "/kategori/ceyiz" }],
    related: ["beyaz-esya-alirken-dikkat", "nevresim-ve-ev-tekstili-secimi", "damat-tarafi-ne-alir"],
  },
];
