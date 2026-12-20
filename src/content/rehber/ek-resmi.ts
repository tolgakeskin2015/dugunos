import type { Guide } from "./types";

/** Resmî işlemler, destekler ve haklar (6. dalga). Tutar ve oran verilmez; resmî kaynağa yönlendirilir. */
const D = "2026-12-17";
const NOT = "> Bu yazı genel bilgilendirme amaçlıdır. Destek ve izin koşulları mevzuat değişiklikleriyle güncellenebilir; başvurmadan önce ilgili kurumun resmî sayfasından güncel şartları kontrol edin.";

export const EK_RESMI: Guide[] = [
  {
    slug: "evlilik-kredisi-ve-devlet-destekleri",
    title: "Evlilik Kredisi ve Devlet Destekleri: Yeni Evlenenlerin Bilmesi Gerekenler",
    metaTitle: "Evlilik Kredisi ve Devlet Destekleri: Başvuru Rehberi",
    description: "Faizsiz evlilik kredisi, çeyiz hesabı devlet katkısı, SGK evlenme ödeneği ve banka kredileri: yeni evlenecek çiftlerin araştırması gereken destekler ve dikkat edilecekler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlilik kredisi", "faizsiz evlilik kredisi", "çeyiz hesabı devlet katkısı", "evlenme ödeneği", "evlilik desteği başvuru"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Düğün ve ev kurma masraflarını hafifletebilecek kamu destekleri ve krediler: neler var, kimler başvurabilir, nelere dikkat edilmeli?",
    body: `Düğün ve yeni bir ev kurmak ciddi bir mali yük getirir. Türkiye'de yeni evlenecek çiftlere yönelik bazı kamu destekleri ve kredi seçenekleri bulunur. Bu yazı, araştırmanız gereken başlıca destekleri ve başvuru öncesi dikkat edilecek noktaları özetler.

${NOT}

## Faizsiz evlilik kredisi

Aile ve Gençlik Fonu kapsamında, belirli şartları taşıyan genç çiftlere faizsiz evlilik kredisi verilmektedir. Programın genel özellikleri:

- Başvurular **e-Devlet** üzerinden alınır.
- Yaş, gelir, ilk evlilik olması ve ikamet gibi şartlar aranır.
- Krediler belirli dönemlerde açılan başvuru takvimine ve kontenjana bağlıdır; başvuranların tamamı krediden yararlanamayabilir.
- Geri ödeme planında ödemesiz dönem ve çocuk sahibi olunmasına bağlı kolaylıklar bulunabilir.

Kredi tutarı, şartlar ve başvuru tarihleri dönem dönem güncellenir. Güncel bilgi için Aile ve Sosyal Hizmetler Bakanlığı'nın resmî duyurularını ve e-Devlet'teki ilgili hizmeti takip edin. Sosyal medyada dolaşan "başvuru linki" mesajlarına itibar etmeyin; başvuruyu yalnızca resmî kanallardan yapın.

## Çeyiz hesabı ve devlet katkısı

Bankalarda açılan **çeyiz hesabı**, belirli şartlarla devlet katkısı alınabilen bir birikim hesabıdır. Genel çerçeve:

- Hesabın belirli bir yaştan önce açılmış olması gerekir.
- Hesapta belirli bir süre düzenli birikim yapılmış olmalıdır.
- Devlet katkısı, evlendikten sonra yapılacak başvuruyla ve yasal üst sınırlar dahilinde ödenir.
- Kişi daha önce evlenmemiş olmalıdır.

Çeyiz hesabı açtıysanız, hesabın açıldığı bankaya ve e-Devlet'teki ilgili hizmete başvuru şartlarını sorun. Henüz evlilik planı olmayan genç yakınlarınız için de bu hesap hakkında bilgi edinmek faydalı olabilir.

## SGK evlenme ödeneği

Sosyal güvenlik mevzuatında, belirli durumlarda **evlenme ödeneği** öngörülmüştür. Örneğin anne veya babasından ölüm aylığı alan kız çocukları evlendiklerinde aylıkları kesilir ve şartları taşıyorlarsa bir defaya mahsus evlenme ödeneği talep edebilirler. Bu durumda olan adaylar, evlendikten sonra SGK'ya başvurarak hak durumlarını öğrenmelidir.

## Banka kredileri

Kamu desteklerinin yanında bankaların ihtiyaç kredileri de düğün ve ev kurma masrafları için kullanılabilir. Kredi çekmeyi düşünüyorsanız:

- Toplam geri ödeme tutarını ve yıllık maliyeti karşılaştırın; aylık taksit tek başına yanıltıcı olabilir.
- Dosya masrafı, sigorta ve erken kapama koşullarını sorun.
- Taksitlerin evlilik sonrası ortak bütçeyi ne kadar zorlayacağını hesaplayın.
- Düğün için borçlanmanın ilk yılların mali dengesini etkileyebileceğini unutmayın.

## Bütçeyi destekleri hesaba katarak planlayın

Henüz kesinleşmemiş bir desteğe güvenerek harcama yapmayın. Bütçenizi önce kendi imkânlarınızla planlayın, destek gerçekleşirse bunu ek kaynak olarak değerlendirin. Planlama için ücretsiz [düğün bütçesi planlayıcı](/araclar/dugun-butcesi-planlayici) aracımızı ve [düğün bütçesi nasıl hazırlanır](/rehber/dugun-butcesi-nasil-hazirlanir) rehberimizi kullanabilirsiniz.

## Dolandırıcılığa karşı dikkat

Evlilik desteği gibi popüler konular dolandırıcıların da hedefindedir:

- Hiçbir kamu kurumu başvuru için ücret, kapora veya "dosya parası" istemez.
- e-Devlet şifrenizi ve kart bilgilerinizi kimseyle paylaşmayın.
- Başvuruları yalnızca turkiye.gov.tr ve ilgili bakanlığın resmî sitesi üzerinden yapın.`,
    faq: [
      { q: "Faizsiz evlilik kredisine nereden başvurulur?", a: "Başvurular e-Devlet üzerinden, programın açıldığı dönemlerde alınır. Şartlar, tutar ve tarihler değişebildiği için Aile ve Sosyal Hizmetler Bakanlığı'nın resmî duyurularını takip edin." },
      { q: "Çeyiz hesabı devlet katkısı nasıl alınır?", a: "Hesabın belirli yaştan önce açılmış ve belirli süre birikim yapılmış olması gibi şartlar aranır. Evlendikten sonra yapılacak başvuruyla katkı ödenir; şartları hesabın bulunduğu bankaya ve e-Devlet'e sorun." },
      { q: "Evlilik desteği için ücret istenir mi?", a: "Hayır. Kamu kurumları başvuru için ücret veya kapora istemez. Ücret talep eden kişi ve sitelere itibar etmeyin." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }, { label: "Beyaz eşya", href: "/kategori/beyaz-esya" }],
    related: ["dugun-butcesi-nasil-hazirlanir", "evlilikte-mal-rejimi", "evlilik-izni"],
    sources: [{ label: "e-Devlet Kapısı", href: "https://www.turkiye.gov.tr" }, { label: "Aile ve Sosyal Hizmetler Bakanlığı", href: "https://www.aile.gov.tr" }, { label: "SGK", href: "https://www.sgk.gov.tr" }],
  },
  {
    slug: "evlilik-izni",
    title: "Evlilik İzni Kaç Gün? İşçi ve Memurlar İçin Evlenme İzni",
    metaTitle: "Evlilik İzni Kaç Gün? İşçi ve Memur Evlenme İzni Rehberi",
    description: "Evlenen işçi ve memurlar kaç gün izin kullanabilir? Evlilik izninin yasal dayanağı, nasıl talep edilir, yıllık izinle birleştirme ve balayı için izin planlaması.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlilik izni", "evlenme izni kaç gün", "memur evlilik izni", "işçi evlilik izni", "balayı izni"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Evlenirken işyerinizden kaç gün izin alabilirsiniz? İşçi ve memurlar için evlilik izni ve balayı planlaması.",
    body: `Düğün haftası ve balayı için izin planlamak, hazırlığın sık unutulan bir parçasıdır. Türk mevzuatında evlenen çalışanlar için ücretli izin hakları bulunur. Ancak süreler çalışma statüsüne göre farklılık gösterir.

${NOT}

## İşçiler için evlilik izni

4857 sayılı İş Kanunu'na tabi çalışan işçilere, evlenmeleri halinde **üç gün ücretli izin** verilir. Bu izin yıllık izinden ayrıdır; yani yıllık izin gün sayınızdan düşülmez.

Dikkat edilecekler:

- İzin, evlenme olayına bağlı olarak kullanılır. Hangi tarihlerde kullanılacağını işvereninizle önceden netleştirin.
- Bazı işyerleri, toplu iş sözleşmesi veya iş sözleşmesi ile daha uzun evlilik izni verebilir. Sözleşmenizi ve şirket politikasını kontrol edin.
- Nikâh tarihini gösteren belge (evlilik cüzdanı veya evlenme belgesi) istenebilir.

## Memurlar için evlilik izni

657 sayılı Devlet Memurları Kanunu'na tabi memurlara, kendisinin evlenmesi halinde isteği üzerine **yedi gün** mazeret izni verilir. Memurların çocuklarının evlenmesi durumunda da izin hakkı bulunmaktadır.

Sözleşmeli personel, kamu işçileri ve diğer statülerde çalışanlar için kurallar farklı olabilir. Kurumunuzun personel birimine danışın.

## Özel sektör ve serbest çalışanlar

- Özel sektörde işçi statüsünde çalışanlar İş Kanunu'ndaki izin hakkından yararlanır.
- Serbest meslek sahipleri ve şirket sahipleri için yasal bir evlilik izni yoktur; iş planlarını önceden düzenlemeleri gerekir.
- Basın, deniz ve diğer özel kanunlara tabi çalışanlar için ayrı düzenlemeler olabilir.

## Yıllık izinle birleştirme

Evlilik izni tek başına balayı için çoğu zaman yeterli olmaz. Yaygın bir yöntem, evlilik iznini yıllık izinle birleştirmektir:

- Yıllık izin talebinizi işyerinize mümkün olduğunca erken iletin.
- Yoğun dönemlerde izin onayının gecikebileceğini hesaba katın.
- Eşlerin izin tarihlerini birlikte planlayın; biri izin alamazsa balayı planı değişebilir.

Balayı planlaması için [balayı planlama rehberi](/rehber/balayi-planlama-rehberi) ve [yurt dışı balayı planlama](/rehber/yurt-disi-balayi-planlama) yazılarımıza bakın.

## İzni ne zaman kullanmalı?

| Seçenek | Ne zaman uygun? |
|---|---|
| Düğün haftası | Kına, düğün ve resmî işlemler aynı haftadaysa |
| Düğün sonrası | Balayına hemen çıkılacaksa |
| Nikâh ve düğün ayrı tarihlerde | İzni hangi olaya bağlayacağınızı işvereninize sorun |

## İzin dönüşü için hazırlık

Evlilik sonrası işe dönmeden önce şu işlemleri planlayın: medeni hal değişikliğinin işyeri kayıtlarına bildirilmesi, soyadı değiştiyse bordro ve banka bilgilerinin güncellenmesi, varsa aile yardımı gibi hakların talep edilmesi. Ayrıntılar için [evlilik sonrası resmî işlemler](/rehber/evlilik-sonrasi-resmi-islemler).`,
    faq: [
      { q: "İşçilere evlilik izni kaç gün?", a: "4857 sayılı İş Kanunu'na tabi işçilere evlenmeleri halinde üç gün ücretli izin verilir. Bu izin yıllık izinden ayrıdır. İş veya toplu iş sözleşmesi daha uzun izin öngörebilir." },
      { q: "Memurlara evlilik izni kaç gün?", a: "657 sayılı Devlet Memurları Kanunu'na tabi memurlara kendi evlenmeleri halinde isteği üzerine yedi gün mazeret izni verilir. Güncel uygulamayı kurumunuzun personel birimine sorun." },
      { q: "Evlilik izni yıllık izinden düşülür mü?", a: "Hayır. Evlilik izni yıllık izinden ayrı bir ücretli izindir. Daha uzun bir balayı için yıllık izinle birleştirilebilir." },
    ],
    services: [{ label: "Balayı", href: "/kategori/balayi" }],
    related: ["balayi-planlama-rehberi", "evlilik-sonrasi-resmi-islemler", "dugun-tarihi-secimi"],
    sources: [{ label: "4857 sayılı İş Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4857.pdf" }, { label: "657 sayılı Devlet Memurları Kanunu (mevzuat.gov.tr)", href: "https://www.mevzuat.gov.tr/mevzuatmetin/1.5.657.pdf" }],
  },
  {
    slug: "evlilik-saglik-raporu",
    title: "Evlilik Sağlık Raporu Nasıl Alınır? Gerekli Tahliller ve Süreç",
    metaTitle: "Evlilik Sağlık Raporu Nasıl Alınır? Tahliller ve Süreç",
    description: "Nikâh başvurusu için evlilik sağlık raporu nereden ve nasıl alınır? Aile hekimi süreci, istenebilecek tahliller, hemoglobinopati taraması, raporun geçerliliği ve sık sorulanlar.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["evlilik sağlık raporu", "evlilik raporu nasıl alınır", "evlilik raporu tahliller", "talasemi taraması evlilik", "nikah sağlık raporu"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh başvurusunun ilk adımlarından biri: evlilik sağlık raporu nereden alınır, hangi tahliller istenebilir?",
    body: `Resmî nikâh başvurusu için gelin ve damat adaylarından evlenmeye engel bir hastalıkları olmadığını gösteren bir **sağlık raporu** istenir. Rapor süreci genellikle kısa sürer, ancak tahlil sonuçlarını beklemek gerekebileceği için başvurudan birkaç hafta önce başlamak iyi olur.

> Bu yazı genel bilgilendirme amaçlıdır. İstenen tahliller ve süreç il ve kuruma göre değişebilir; güncel uygulamayı aile hekiminize ve evlendirme memurluğuna sorun.

## Rapor nereden alınır?

- **Aile hekimi:** Evlilik sağlık raporu çoğunlukla kayıtlı olduğunuz aile hekimliğinden alınır.
- **Toplum sağlığı merkezleri ve devlet hastaneleri:** Bazı durumlarda bu kurumlar da rapor düzenleyebilir.
- **Yabancı uyruklu adaylar:** Türkiye'de nikâh kıyılacaksa yabancı eşin de rapor alması gerekir. Hangi kurumdan alınabileceğini evlendirme memurluğuna sorun.

Randevu almadan önce aile hekiminizi arayıp hangi gün ve saatlerde rapor işlemi yaptıklarını öğrenin.

## Hangi tahliller istenebilir?

Tahlil listesi kuruma ve ile göre değişir. Sık istenenler:

- Kan grubu
- Tam kan sayımı
- Bazı enfeksiyon hastalıklarına yönelik testler
- Hekimin gerekli gördüğü diğer tetkikler

Ayrıca Sağlık Bakanlığı'nın **hemoglobinopati (talasemi ve orak hücre anemisi) taraması** programı kapsamındaki illerde evlilik öncesi tarama yapılır. Bu tarama, çiftlerin çocuklarına kalıtsal kan hastalığı geçirme riskini önceden öğrenmelerini sağlar. Taramanın sizin ilinizde yapılıp yapılmadığını aile hekiminize sorun.

## Adım adım süreç

1. Aile hekiminizden randevu alın.
2. Kimlik belgenizle başvurun; hekim muayene eder ve gerekli tahlilleri ister.
3. Tahlilleri verin; sonuçların çıkması birkaç gün sürebilir.
4. Sonuçlarla birlikte hekime dönün; uygun görülürse rapor düzenlenir.
5. Raporu nikâh başvurusu belgeleriyle birlikte evlendirme memurluğuna teslim edin.

Başvurunun diğer belgeleri için [nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler) rehberimize bakın.

## Raporun geçerliliği

Raporun nikâh başvurusunda kabul edilmesi için belirli bir süre içinde alınmış olması gerekebilir. Raporu çok erken alırsanız nikâh tarihine kadar geçerliliği sona erebilir. Başvuracağınız memurluğa raporun kaç gün geçerli kabul edildiğini sorun ve tahlil tarihini buna göre planlayın.

## Tarama sonucunda risk çıkarsa

Hemoglobinopati taramasında iki adayın da taşıyıcı olduğu anlaşılırsa çiftler genetik danışmanlığa yönlendirilir. Taşıyıcılık evlenmeye engel değildir; ancak gebelik planlaması öncesinde uzman görüşü almak önemlidir. Bu konuda kararı yalnızca sağlık profesyonelleriyle birlikte verin.

## Sık yapılan hatalar

- Raporu nikâh başvurusundan aylar önce almak ve geçerliliğini kaçırmak
- Tahlil sonuçlarını beklemeyi hesaba katmamak
- Yabancı uyruklu eşin rapor sürecini son haftaya bırakmak
- Rapordaki kimlik bilgilerinin diğer belgelerle uyumunu kontrol etmemek`,
    faq: [
      { q: "Evlilik sağlık raporu nereden alınır?", a: "Çoğunlukla kayıtlı olduğunuz aile hekimliğinden alınır. Bazı durumlarda toplum sağlığı merkezleri veya devlet hastaneleri de rapor düzenleyebilir." },
      { q: "Evlilik raporu için hangi tahliller yapılır?", a: "Liste kuruma ve ile göre değişir. Kan grubu ve tam kan sayımı sık istenir; program kapsamındaki illerde talasemi gibi kalıtsal kan hastalıkları için tarama da yapılır." },
      { q: "Evlilik sağlık raporu ne kadar geçerli?", a: "Nikâh başvurusunda belirli bir süre içinde alınmış rapor istenebilir. Başvuracağınız evlendirme memurluğuna raporun kaç gün geçerli kabul edildiğini sorun." },
    ],
    services: [{ label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" }],
    related: ["nikah-icin-gerekli-belgeler", "nikah-toreni-nasil-olur", "yabanci-ile-evlilik"],
    sources: [{ label: "T.C. Sağlık Bakanlığı", href: "https://www.saglik.gov.tr" }],
  },
  {
    slug: "nikah-salonu-rezervasyonu",
    title: "Nikâh Salonu Rezervasyonu: Tarih Alma, Ücret ve Belediye Seçimi",
    metaTitle: "Nikâh Salonu Rezervasyonu Nasıl Yapılır? Tarih ve Ücret",
    description: "Belediye nikâh salonundan nasıl tarih alınır? Online rezervasyon, başvuru ile rezervasyon sırası, nikâh ücretinin nasıl öğrenileceği, dış mekân nikâhı ve sık yaşanan sorunlar.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikah salonu rezervasyonu", "nikah tarihi alma", "nikah ücreti", "belediye nikah salonu", "online nikah randevusu"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Hayalinizdeki nikâh tarihini kaçırmamak için belediye nikâh salonu rezervasyonu ve ücretlendirme hakkında bilmeniz gerekenler.",
    body: `Nikâh tarihini almak, düğün planlamasının en erken adımlarından biridir. Özellikle yaz aylarında, cumartesi günlerinde ve "özel" tarihlerde belediye nikâh salonları çok önceden dolabilir.

> Rezervasyon kuralları ve ücretler her belediyede farklıdır. Bu yazıdaki bilgiler genel çerçevedir; nikâhı kıyacağınız belediyenin evlendirme dairesinden güncel bilgiyi alın.

## Hangi belediyeyi seçebilirsiniz?

Çiftler genellikle adaylardan birinin ikamet ettiği yerdeki evlendirme memurluğuna başvurur. Ancak birçok belediye, başvurunun bir yerde yapılıp nikâhın başka bir belediyenin salonunda kıyılmasına imkân tanır. Bu durumda başvuru ve tarih alma sürecinin nasıl işlediğini her iki belediyeye de sorun.

Müftülükler de resmî nikâh kıyma yetkisine sahiptir. Ayrıntılar için [dinî nikâh ve resmî nikâh](/rehber/dini-nikah-ve-resmi-nikah) rehberimize bakın.

## Rezervasyon nasıl yapılır?

Belediyeler farklı yöntemler kullanır:

- **Online rezervasyon:** Birçok büyükşehir ve ilçe belediyesi, nikâh salonu ve saat seçimini internet sitesi üzerinden yapma imkânı sunar.
- **Evlendirme dairesinde yüz yüze:** Tarih, belge başvurusu sırasında veya ayrı bir randevuyla alınır.
- **Ön rezervasyon ve kesinleştirme:** Bazı belediyelerde önce tarih tutulur, belgelerin belirli bir süre içinde teslim edilmesiyle rezervasyon kesinleşir.

Rezervasyonun ne kadar önceden yapılabildiği belediyeye göre değişir. Tarih kesinleşir kesinleşmez belediyenizin rezervasyon takvimine bakın.

## Nikâh ücreti nasıl öğrenilir?

Nikâh ücretleri belediyelerin tarifeleriyle belirlenir ve şunlara göre değişebilir:

- Salonun türü ve büyüklüğü
- Hafta içi veya hafta sonu
- Mesai içi veya mesai dışı saat
- Adaylardan birinin o belediyede ikamet edip etmediği
- Nikâhın salonda mı, dış mekânda mı kıyıldığı

Güncel ücret tarifesi genellikle belediyenin internet sitesinde veya evlendirme dairesinde ilan edilir. Bazı belediyeler belirli günlerde veya saatlerde ücretsiz nikâh imkânı da sunabilir.

## Dış mekân nikâhı

Nikâhın düğün salonu, otel veya kır mekânı gibi bir yerde kıyılmasını istiyorsanız:

- Evlendirme memurunun mekâna gelip gelemeyeceğini ve hangi ilçe sınırları içinde hizmet verdiğini sorun.
- Dış mekân nikâhının ücretini ve ulaşım koşullarını öğrenin.
- Memurun mekâna geliş saatini düğün akışınıza yerleştirin; memurlar aynı gün birden fazla nikâha gidebilir.

Ayrıntılı akış için [nikâh töreni nasıl olur](/rehber/nikah-toreni-nasil-olur) rehberimize bakın.

## Sık yaşanan sorunlar

- **Belgelerin geç teslimi:** Ön rezervasyon yapıp belgeleri süresinde teslim etmemek rezervasyonun düşmesine yol açabilir.
- **Salon kapasitesi:** Belediye salonlarının oturma kapasitesi sınırlıdır. Kalabalık bir aile için kapasiteyi önceden sorun.
- **Art arda nikâhlar:** Salonlarda nikâhlar kısa aralıklarla yapılır; geç kalmak sıranızı kaçırmanıza neden olabilir.
- **Fotoğraf kuralları:** Bazı salonlarda fotoğraf ve video çekimi için süre veya alan sınırlaması bulunur.

## Tarih seçimi ipuçları

- Popüler tarihler (tekrarlayan rakamlı tarihler, sevgililer günü gibi) çok hızlı dolar.
- Hafta içi nikâhlar daha kolay bulunur ve küçük düğünler için idealdir.
- Nikâh ve düğünü aynı güne koyacaksanız saatler arasında yeterli zaman bırakın.

Tarih seçimi için [düğün tarihi nasıl seçilir](/rehber/dugun-tarihi-secimi) rehberimize bakın.`,
    faq: [
      { q: "Nikâh tarihi nasıl alınır?", a: "Belediyeye göre online rezervasyon sistemi üzerinden veya evlendirme dairesinde yüz yüze alınır. Bazı belediyelerde önce ön rezervasyon yapılır, belgelerin süresinde teslimiyle kesinleşir." },
      { q: "Nikâh ücreti ne kadar?", a: "Ücretler belediye tarifelerine göre belirlenir; salon, gün, saat, ikamet ve dış mekân olup olmamasına göre değişir. Güncel tarifeyi belediyenizin sitesinden veya evlendirme dairesinden öğrenin." },
      { q: "Başka bir belediyede nikâh kıyılabilir mi?", a: "Birçok belediye bu imkânı sunar. Başvurunun nerede yapılacağını ve tarihin nasıl alınacağını her iki belediyeye de sorun." },
    ],
    services: [{ label: "Düğün salonları", href: "/kategori/dugun-salonlari" }, { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" }],
    related: ["nikah-icin-gerekli-belgeler", "nikah-toreni-nasil-olur", "dugun-tarihi-secimi"],
  },
];
