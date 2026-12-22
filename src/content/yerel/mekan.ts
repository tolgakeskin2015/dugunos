import type { KategoriYerel } from "./tipler";

const MEKAN_ILGILI = ["dugun-salonlari", "kir-dugunu", "davet-salonu", "kina-salonu", "nisan-salonu", "otel-dugunu", "catering", "organizasyon"];

const ortakMekanSorular = [
  "Seçtiğimiz tarih ve saat aralığı boş mu, ön rezervasyon ne kadar süre tutulabiliyor?",
  "Fiyata hangi kalemler dahil: yemek veya ikram, masa-sandalye, süsleme, ses-ışık, süre?",
  "Kapora oranı, kalan ödemenin tarihi ve iptal ya da tarih değişikliği koşulları neler?",
  "Dışarıdan pasta, fotoğrafçı, orkestra veya organizasyon firması getirebiliyor muyuz, ek ücreti var mı?",
  "Otopark, engelli erişimi ve gelin odası var mı?",
  "Etkinlik bitiş saati ve uzatma durumunda uygulanan koşul nedir?",
];

export const MEKAN: Record<string, KategoriYerel> = {
  "dugun-mekanlari": {
    baslik: "Düğün Mekânları",
    ozet:
      "{yer} için düğün mekânı ararken önce davetli sayınızı, mevsimi ve bütçenizi netleştirmek seçimi kolaylaştırır. Kapalı düğün salonları, kır bahçeleri, otel balo salonları ve tekne gibi seçenekler; kapasite, dahil olan hizmetler ve ulaşım açısından birbirinden çok farklıdır. Aşağıda bölgede hizmet veren doğrulanmış mekânları ve karar verirken işinize yarayacak kontrol listesini bulabilirsiniz.",
    dikkat: [
      "Davetli listenizin kesinleşmiş hâline göre kapasite sorun; oturma düzeninde (masa, kokteyl, tiyatro) kapasite değişir.",
      "Fiyata dahil olanları kalem kalem yazılı isteyin: yemek menüsü, ikram, süsleme, ses-ışık, süre ve personel.",
      "Mekânı düğününüzle aynı saatte ziyaret edin; ışık, gürültü ve trafik o saatte nasıl görünür, yerinde görün.",
      "Açık alanlarda yağmur ve rüzgâr planını (çadır, kapalı alternatif) sözleşmeye ekletin.",
      "Misafirlerin ulaşımını düşünün: toplu taşıma, otopark kapasitesi ve servis imkânı.",
      "Aynı gün birden fazla düğün yapılıyorsa giriş-çıkış saatlerini ve ortak alanları sorun.",
    ],
    fiyat: [
      "Tarih: hafta sonu, yaz sezonu ve bayram öncesi günler daha talep görür.",
      "Saat dilimi ve süre (öğle, akşam, gece uzatması).",
      "Kişi başı menü veya ikram seçimi ile davetli sayısı.",
      "Dahil edilen hizmetler: süsleme, ses-ışık, DJ, pasta, karşılama ikramı.",
      "Mekânın konumu, manzarası ve kapasitesi.",
    ],
    zaman:
      "Talep gören tarihler erken dolar. Mekânı genellikle tarih kesinleşir kesinleşmez, diğer tedarikçilerden (fotoğrafçı, organizasyon, kuaför) önce ayırmak gerekir; çünkü onların planı mekâna ve saate göre yapılır.",
    sorular: ortakMekanSorular,
    sss: [
      { s: "Düğün mekânı seçerken ilk neye bakılmalı?", c: "Önce kesinleşmiş davetli sayısına uygun kapasiteye, sonra tarih ve saat müsaitliğine bakılır. Bu ikisi uyan mekânlar arasında fiyata dahil hizmetleri, ulaşımı ve sözleşme koşullarını karşılaştırmak en sağlıklı yoldur." },
      { s: "Düğün salonunda nikâh kıyılabilir mi?", c: "Evet. Evlendirme Yönetmeliği, taraflar isterse nikâhın düğün salonu gibi özel yerlerde ve mesai saatleri dışında kıyılabilmesine izin verir. Bunun için belediyenin evlendirme memurluğundan önceden randevu alınır; salon dışı nikâh ücreti ve koşulları belediyeye göre değişir." },
      { s: "Mekân fiyatlarını nasıl karşılaştırmalıyım?", c: "Aynı tarih, aynı saat dilimi ve aynı davetli sayısı için teklif isteyin. Kişi başı ve paket fiyatları doğrudan karşılaştırılamaz; fiyata dahil olan kalemleri yan yana yazarak toplam maliyeti hesaplayın." },
    ],
    ilgili: MEKAN_ILGILI,
  },

  "dugun-salonlari": {
    baslik: "Düğün Salonları",
    ozet:
      "{yer} bölgesinde düğün salonu arayan çiftler için doğrulanmış salonları, salon seçerken sorulacak soruları ve fiyatı belirleyen etkenleri bir araya getirdik. Kapalı salonlar hava koşullarından bağımsız oldukları için yılın her döneminde tercih edilir; ancak kapasite, menü, süsleme ve süre gibi kalemler salondan salona çok farklıdır.",
    dikkat: [
      "Salonun gerçek oturma kapasitesini masa düzeniyle birlikte sorun; ayakta kapasite ile karıştırmayın.",
      "Yemekli mi, kokteyl/ikramlı mı düğün yapacağınızı belirleyin; menüyü önceden tadım yaparak görün.",
      "Tavan yüksekliği, sahne ve pist alanı, ses sistemi ve ışık düzeni fotoğraf ve eğlenceyi doğrudan etkiler.",
      "Gelin odası, vestiyer, misafir tuvaletlerinin sayısı ve klima/ısıtma gibi konfor detaylarını kontrol edin.",
      "Salonda aynı gün başka düğün var mı, varsa sizin saat diliminiz ve ortak alan kullanımı nasıl olacak?",
      "Süsleme ve masa düzeni için hazır paketlerle kendi organizasyon firmanızı getirme seçeneğini karşılaştırın.",
    ],
    fiyat: [
      "Hafta içi / hafta sonu ve sezon farkı.",
      "Yemekli, kokteyl veya yalnızca ikramlı paket seçimi.",
      "Davetli sayısı ve kişi başı menü içeriği.",
      "Salonun kapasitesi, konumu ve dekorasyonu.",
      "Pasta, karşılama, ses-ışık, DJ gibi pakete eklenen hizmetler.",
    ],
    zaman:
      "Salonlar, özellikle yaz ayları ve hafta sonları için çok önceden dolabilir. Tarihinizi belirledikten sonra birkaç salondan aynı koşullarda teklif alıp ön rezervasyon yaptırmak, kalan planlamayı salonun saatine göre kurmanızı sağlar.",
    sorular: ortakMekanSorular,
    sss: [
      { s: "Düğün salonu fiyatları neye göre değişir?", c: "Tarih (hafta sonu ve yaz sezonu), saat dilimi, davetli sayısı, yemekli ya da ikramlı paket seçimi ve pakete dahil hizmetler fiyatı belirleyen başlıca etkenlerdir. Aynı salon için bile farklı günlerde farklı fiyat verilebilir; bu yüzden teklif isterken tarih ve davetli sayısını net yazın." },
      { s: "Düğün salonunu kim tutar?", c: "Bu konu yöreden yöreye ve aileden aileye değişen bir gelenektir; kesin bir kural yoktur. Bugün pek çok çift masrafları aileleriyle birlikte konuşup ortak karar veriyor. Önemli olan, sözleşmeyi imzalayan kişinin ödeme ve iptal koşullarını bilmesidir." },
      { s: "Düğün salonuna nikâh memuru çağrılabilir mi?", c: "Evet. Belediyelerin evlendirme memurlukları, başvurusu tamamlanmış çiftler için salon dışında nikâh kıyabilir. Randevu ve ücret belediyeye göre değişir; salonu ayırdıktan sonra belediyeyle tarih ve saati birlikte teyit etmek gerekir." },
      { s: "Salon kaporası iade edilir mi?", c: "İade koşulları tamamen sözleşmeye bağlıdır. Kapora, iptal, tarih değişikliği ve mücbir sebep hâllerinde ne olacağını imzadan önce yazılı olarak görün." },
    ],
    ilgili: ["kina-salonu", "nisan-salonu", "davet-salonu", "kir-dugunu", "otel-dugunu", "muzik-ve-orkestra", "dugun-pastasi", "fotograf-ve-video"],
  },

  "kir-dugunu": {
    baslik: "Kır Düğünü Mekânları",
    ozet:
      "Kır düğünü; bahçe, çayır, bağ, orman ya da sahil gibi açık havada yapılan, daha rahat ve doğal bir atmosfer sunan düğün türüdür. {yer} bölgesinde kır düğünü planlıyorsanız mevsim, gün batımı saati ve kötü hava planı en kritik konulardır. Aşağıda bölgede hizmet veren doğrulanmış kır düğünü mekânlarını ve seçim rehberini bulabilirsiniz.",
    dikkat: [
      "Yağmur, rüzgâr ve sıcak için B planını yazılı isteyin: çadır, kapalı alan ya da tente seçeneği var mı?",
      "Zemini görün: çim, çakıl veya toprak zemin; gelinlik eteği, ayakkabılar ve dans pisti için önemlidir.",
      "Akşam saatlerinde aydınlatma, haşere önlemi ve ses düzeni için mekânın sunduklarını sorun.",
      "Şehir dışındaysa misafir ulaşımı, servis ve otopark planını önceden yapın.",
      "Çevre yerleşimler için ses kısıtlaması ve müziğin bitiş saati olup olmadığını öğrenin.",
      "Tuvalet sayısı, jeneratör ve ikram/mutfak altyapısı açık alanda ayrıca önemlidir.",
    ],
    fiyat: [
      "Mevsim ve gün: ilkbahar-yaz hafta sonları en çok talep gören dönemdir.",
      "Kurulum ihtiyacı: çadır, zemin, aydınlatma ve mobilya kiralaması.",
      "Yemekli veya kokteyl formatı ile davetli sayısı.",
      "Konum ve manzara (deniz, göl, orman), ulaşım kolaylığı.",
      "Organizasyon ve süslemenin mekân paketine dahil olup olmadığı.",
    ],
    zaman:
      "Kır düğünleri hava koşullarına bağlı olduğu için talep, ılık aylarda yoğunlaşır. Gün batımı saatini dikkate alarak tarihinizi seçin ve mekânı erkenden ayırın; kurulum gerektiren mekânlarda organizasyon firmasıyla mekânın birlikte çalışma düzenini de önceden netleştirin.",
    sorular: [
      "Yağmur veya fırtına durumunda alternatif plan nedir ve ek ücreti var mı?",
      "Kurulum ve söküm saatleri nedir, organizasyon firmamız ne zaman girebilir?",
      "Müzik için bitiş saati veya ses sınırı var mı?",
      "Elektrik altyapısı ve yedek jeneratör var mı?",
      ...ortakMekanSorular.slice(1, 4),
    ],
    sss: [
      { s: "Kır düğünü ne demek?", c: "Kır düğünü, kapalı salon yerine bahçe, çayır, bağ, orman ya da sahil gibi açık havada yapılan düğündür. Genellikle daha samimi ve doğal bir atmosferi vardır; yemekli, kokteyl ya da gün boyu süren formatlarda düzenlenebilir." },
      { s: "Kır düğünü fiyatlarını ne belirler?", c: "Mevsim ve gün, davetli sayısı, yemek formatı, çadır-aydınlatma gibi kurulum ihtiyaçları ve mekânın konumu fiyatı belirler. Mekân paketine nelerin dahil olduğunu ve organizasyonun ayrıca ücretlendirilip ücretlendirilmediğini mutlaka sorun." },
      { s: "Kır düğünü için en uygun saat hangisi?", c: "Fotoğraflar ve misafir konforu açısından gün batımına yakın saatler tercih edilir. Yaz aylarında öğle sıcağından kaçınmak, akşam için de aydınlatmayı önceden planlamak gerekir." },
      { s: "Kır düğününe ne giyilir?", c: "Zemin çoğu zaman çim veya çakıl olduğu için ince topuklu ayakkabı yerine kalın topuk ya da düz ayakkabı tercih edilir. Akşam serinliği için yanınızda hafif bir şal veya ceket bulundurmak iyi olur." },
    ],
    ilgili: ["dugun-salonlari", "organizasyon", "cicekci", "ses-ve-isik-sistemleri", "catering", "fotograf-ve-video", "kiralama-hizmetleri"],
  },

  "otel-dugunu": {
    baslik: "Otel Düğünü Mekânları",
    ozet:
      "Otel düğünleri; balo salonu, teras ya da bahçe seçenekleri, profesyonel mutfak ve misafir konaklaması gibi avantajları tek çatı altında sunar. {yer} bölgesinde otel düğünü düşünüyorsanız menü, konaklama indirimleri ve salonun ses-ışık altyapısı öne çıkan karşılaştırma başlıklarıdır.",
    dikkat: [
      "Balo salonu, teras veya bahçe seçeneklerinden hangisinin tarihinizde müsait olduğunu sorun.",
      "Menü tadımı, servis personeli sayısı ve içecek politikasını (sınırsız, ölçülü, dışarıdan getirme) netleştirin.",
      "Şehir dışından gelen misafirler için oda bloğu ve konaklama koşullarını öğrenin.",
      "Gelin-damat için hazırlık odası veya düğün gecesi konaklaması pakete dahil mi?",
      "Otelin kendi tedarikçi zorunluluğu (çiçek, fotoğraf, müzik) olup olmadığını sorun.",
    ],
    fiyat: [
      "Kişi başı menü ve içecek paketi.",
      "Salonun büyüklüğü, manzarası ve tarih/saat.",
      "Konaklama, hazırlık odası ve ek hizmetler.",
      "Ses-ışık, sahne ve dekorasyon kalemleri.",
    ],
    zaman:
      "Oteller düğünleri kongre ve diğer etkinliklerle aynı takvimde planlar; bu yüzden tarihinizi erkenden kesinleştirip oda bloğu dahil teklif almak avantaj sağlar.",
    sorular: [
      "Menüde kişi başı fiyata neler dahil, içecek nasıl ücretlendiriliyor?",
      "Misafirlerimiz için oda bloğu ayırabiliyor musunuz?",
      "Dışarıdan tedarikçi getirmemize izin var mı?",
      ...ortakMekanSorular.slice(2, 4),
    ],
    sss: [
      { s: "Otel düğününün avantajı nedir?", c: "Mutfak, servis, konaklama ve otopark gibi ihtiyaçlar tek yerden karşılanır; şehir dışından gelen misafirler için ulaşım ve konaklama kolaylaşır. Buna karşılık otelin tedarikçi ve süre kurallarına uymak gerekebilir." },
      { s: "Otel düğününde fiyat nasıl hesaplanır?", c: "Çoğu otel kişi başı menü üzerinden fiyat verir; içecek, dekorasyon, ses-ışık ve konaklama ayrıca eklenebilir. Teklifleri aynı davetli sayısı ve aynı menü seviyesiyle karşılaştırın." },
    ],
    ilgili: ["dugun-salonlari", "davet-salonu", "organizasyon", "muzik-ve-orkestra", "fotograf-ve-video", "vip-transfer"],
  },

  "tekne-dugunu": {
    baslik: "Tekne Düğünü",
    ozet:
      "Tekne düğünü, deniz manzarası eşliğinde daha küçük ve özel bir kutlama isteyen çiftlerin tercihidir. {yer} bölgesinde tekne düğünü planlarken teknenin ruhsatlı yolcu kapasitesi, rota, hava durumu ve iskele erişimi en önemli konulardır.",
    dikkat: [
      "Teknenin ruhsatlı yolcu kapasitesini ve sigortasını sorun; davetli sayınız bu kapasiteyi aşmamalı.",
      "Rota, kalkış-varış iskelesi ve misafirlerin iskeleye ulaşımını planlayın.",
      "Kötü hava ve deniz koşullarında erteleme veya alternatif plan koşullarını yazılı alın.",
      "Yemek ve ikramın teknede mi hazırlandığını yoksa dışarıdan mı geldiğini öğrenin.",
      "Deniz tutmasına karşı misafirleri önceden bilgilendirin, kısa rota seçeneğini değerlendirin.",
    ],
    fiyat: ["Tekne büyüklüğü ve kapasite.", "Süre ve rota.", "Yemek-ikram paketi.", "Gün ve sezon.", "Süsleme, müzik ve fotoğraf gibi ek hizmetler."],
    zaman: "Tekne kapasiteleri sınırlı ve sezon kısa olduğu için uygun tarihleri erken ayırmak gerekir. Hava koşulları nedeniyle esnek bir yedek tarih konuşmak da faydalıdır.",
    sorular: [
      "Teknenin ruhsatlı yolcu kapasitesi ve sigortası nedir?",
      "Hava muhalefetinde erteleme koşulları neler?",
      "Kalkış iskelesi neresi, misafirler için otopark var mı?",
      ...ortakMekanSorular.slice(1, 3),
    ],
    sss: [
      { s: "Tekne düğünü kaç kişilik olur?", c: "Davetli sayısını teknenin ruhsatlı yolcu kapasitesi belirler; bu kapasite tekneden tekneye çok değişir. Firmadan kapasiteyi ve buna personelin dahil olup olmadığını yazılı olarak isteyin." },
      { s: "Hava kötü olursa tekne düğünü ne olur?", c: "Bu durum sözleşmedeki erteleme ve iptal koşullarına bağlıdır. Rezervasyon öncesinde hava muhalefeti hâlinde ne yapılacağını mutlaka yazılı olarak netleştirin." },
    ],
    ilgili: ["kir-dugunu", "otel-dugunu", "organizasyon", "fotograf-ve-video", "muzik-ve-orkestra"],
  },

  "davet-salonu": {
    baslik: "Davet Salonları",
    ozet:
      "Davet salonları ve davet evleri; kına, nişan, söz, kız isteme, nikâh sonrası yemek ya da daha küçük düğünler gibi aile davetleri için tercih edilen, büyük düğün salonlarına göre daha samimi mekânlardır. {yer} bölgesinde davet salonu ararken kapasite, ikram seçenekleri ve kendi süslemenizi getirme imkânı öne çıkar.",
    dikkat: [
      "Davetinizin türünü (kına, nişan, söz, yemekli davet) belirtin; salonlar bu davetler için farklı paketler sunabilir.",
      "Masa düzeni, sahne veya kına tahtı alanı ve dans pisti için yer olup olmadığını görün.",
      "İkramın salondan mı geleceğini, dışarıdan yemek veya pasta getirilip getirilemeyeceğini sorun.",
      "Süsleme, kına malzemeleri ve müziğin pakete dahil olup olmadığını netleştirin.",
      "Konut bölgesindeyse ses sınırı ve bitiş saati kuralını öğrenin.",
    ],
    fiyat: ["Davet türü ve süresi.", "Davetli sayısı ve ikram/yemek seçimi.", "Hafta içi veya hafta sonu.", "Süsleme, müzik ve organizasyonun dahil olup olmadığı."],
    zaman: "Kına ve nişan gibi davetler genellikle düğün tarihine göre planlanır. Düğün tarihiniz belli olduktan sonra davet salonunu da erkenden ayırmak, özellikle hafta sonları için önemlidir.",
    sorular: [
      "Kına, nişan veya söz için hazır paketiniz var mı, içinde neler bulunuyor?",
      "Dışarıdan ikram, pasta veya kendi süslememizi getirebilir miyiz?",
      "Kaç kişiye kadar oturma düzeni kurulabiliyor?",
      "Müzik ve bitiş saati için bir kısıtlama var mı?",
      ...ortakMekanSorular.slice(2, 3),
    ],
    sss: [
      { s: "Davet salonu ile düğün salonu arasındaki fark nedir?", c: "Davet salonları genellikle daha küçük kapasiteli ve aile davetlerine (kına, nişan, söz, kız isteme, yemekli davet) uygun mekânlardır. Düğün salonları ise daha kalabalık davetler, geniş pist ve sahne düzeni için tasarlanır. Davetli sayınız ve etkinliğin türü seçimi belirler." },
      { s: "Davet evi ne demek?", c: "Davet evi, aile davetleri için kiralanan, ev sıcaklığında ve daha küçük ölçekli mekânlara verilen addır. Çoğu, ikram ve süsleme seçenekleriyle birlikte paket olarak kiralanır." },
      { s: "Davet salonu fiyatları neye göre değişir?", c: "Davetin türü ve süresi, davetli sayısı, ikram veya yemek seçimi, gün ve pakete dahil olan süsleme ile müzik fiyatı belirler. Aynı koşullarla birden fazla salondan teklif alarak karşılaştırın." },
    ],
    ilgili: ["kina-salonu", "nisan-salonu", "kina-organizasyonu", "nisan-organizasyonu", "soz-organizasyonu", "dugun-salonlari", "catering"],
  },

  "kina-salonu": {
    baslik: "Kına Salonları",
    ozet:
      "Kına gecesi, gelinin baba evinden ayrılışından önce kadınların bir araya geldiği, türküler ve kına yakma ritüeliyle geçen geleneksel bir gecedir. {yer} bölgesinde kına salonu ararken kapasitenin yanında kına tahtı, sahne düzeni, müzik ve ikram seçeneklerini birlikte değerlendirmek gerekir.",
    dikkat: [
      "Kına tahtı, gelin koltuğu ve sahne alanının salonda hazır olup olmadığını sorun.",
      "Kına malzemeleri, bindallı veya kına kıyafeti, kına tepsisi gibi aksesuarların pakete dahil olup olmadığını öğrenin.",
      "Müzik (DJ, saz ekibi, darbuka) salonun mu yoksa sizin mi ayarlayacağınızı netleştirin.",
      "İkram menüsünü (pasta, kuru pasta, çay-kahve, yemek) ve dışarıdan ikram getirme kuralını sorun.",
      "Kınanın düğünden bir gün önce yapılması yaygın olduğu için iki etkinlik arasındaki ulaşım ve dinlenme süresini düşünün.",
    ],
    fiyat: ["Gün (hafta sonu daha çok talep görür).", "Davetli sayısı ve ikram menüsü.", "Kına organizasyonu, süsleme ve müziğin dahil olup olmadığı.", "Süre ve bitiş saati."],
    zaman: "Kına gecesi çoğunlukla düğünden bir veya birkaç gün önce yapılır. Düğün tarihinizi ve salonunuzu belirledikten hemen sonra kına salonunu da ayırmak, iki etkinliği aynı tedarikçilerle (müzik, fotoğraf) planlamayı kolaylaştırır.",
    sorular: [
      "Kına tahtı ve süsleme pakete dahil mi?",
      "Kına malzemesi ve bindallı/kına kıyafeti temin ediyor musunuz?",
      "Müzik için kendi ekibimizi getirebilir miyiz?",
      "İkram menünüzde neler var, dışarıdan pasta getirebilir miyiz?",
      ...ortakMekanSorular.slice(2, 3),
    ],
    sss: [
      { s: "Kına salonunu kim tutar?", c: "Geleneksel olarak kına gecesi gelinin ailesi tarafından düzenlenir ve pek çok yörede salonu da kız tarafı ayarlar. Ancak bu yöreden yöreye ve aileden aileye değişir; bugün birçok aile masrafları önceden konuşarak paylaşıyor." },
      { s: "Kına gecesi düğünden kaç gün önce yapılır?", c: "En yaygın uygulama düğünden bir gün önce yapılmasıdır; ancak gelin ve misafirlerin dinlenebilmesi için birkaç gün önceye alan aileler de vardır. Tarihi seçerken salonun ve müzik ekibinin müsaitliğine bakın." },
      { s: "Kına salonu fiyatlarını ne belirler?", c: "Gün, davetli sayısı, ikram menüsü ve kına organizasyonu, süsleme ile müziğin pakete dahil olup olmadığı fiyatı belirler. Aynı paket içeriğiyle birden fazla salondan teklif alın." },
      { s: "Kına gecesinde neler yapılır?", c: "Gelin genellikle bindallı veya kına kıyafeti giyer, kına türküleri eşliğinde avucuna kına yakılır ve geleneğe göre kına parası/altını avuca konur. Yöreye göre ritüeller değişir; organizasyon firmanızla hangi bölümlerin yer alacağını önceden planlayın." },
    ],
    ilgili: ["kina-organizasyonu", "davet-salonu", "nisan-salonu", "dugun-salonlari", "muzik-ve-orkestra", "dj", "abiye"],
  },

  "nisan-salonu": {
    baslik: "Nişan Salonları",
    ozet:
      "Nişan, ailelerin ve yakın çevrenin katıldığı, yüzüklerin takıldığı ve evliliğe giden yolun resmî olmayan ilk kutlamasıdır. {yer} bölgesinde nişan salonu ararken davetli sayısı, ikram türü, süsleme ve nişan tepsisi gibi detayların pakete dahil olup olmadığı karşılaştırmanın temelidir.",
    dikkat: [
      "Nişan yemekli mi, pasta-ikramlı mı olacak; menüyü buna göre seçin.",
      "Yüzük takma anı için sahne, masa ve süsleme düzenini görün.",
      "Nişan tepsisi, kurdele, makas ve süsleme gibi aksesuarların pakete dahil olup olmadığını sorun.",
      "Fotoğraf çekimi için ışığı iyi bir köşe olup olmadığına bakın.",
      "Kız isteme ve nişanı aynı gün yapmayı düşünüyorsanız salonun bu düzene uygun olup olmadığını öğrenin.",
    ],
    fiyat: ["Davetli sayısı ve ikram/yemek seçimi.", "Gün ve saat.", "Süsleme ve organizasyonun dahil olup olmadığı.", "Müzik ve süre."],
    zaman: "Nişan tarihi çoğunlukla düğünden aylar önce belirlenir. Hafta sonları hızlı dolduğu için tarih kesinleşince salonu ayırın; nişanlık, yüzük ve fotoğrafçı planını da bu tarihe göre yapın.",
    sorular: [
      "Nişan paketinizde neler var (süsleme, tepsi, pasta, ikram)?",
      "Kız isteme ve nişanı aynı gün yapabilir miyiz?",
      "Kendi süsleme veya organizasyon firmamızı getirebilir miyiz?",
      ...ortakMekanSorular.slice(2, 3),
    ],
    sss: [
      { s: "Nişan salonunu kim tutar?", c: "Pek çok yörede nişanı kız tarafı düzenler ve salonu da onlar ayarlar; bazı yörelerde masraflar erkek tarafıyla paylaşılır. Kesin bir kural yoktur; aileler arasında önceden konuşmak en sağlıklısıdır." },
      { s: "Nişan salonunda kız isteme yapılabilir mi?", c: "Evet, bazı aileler kız istemeyi ve nişanı aynı gün, salonda yapmayı tercih ediyor. Salonun bu düzene uygun oturma ve ikram seçeneği olup olmadığını önceden sorun." },
      { s: "Nişan için kaç kişilik salon gerekir?", c: "Bu tamamen davetli listenize bağlıdır. Listeyi kesinleştirdikten sonra masa düzeninde rahat oturma kapasitesine bakın; ayakta kapasiteyi esas almayın." },
    ],
    ilgili: ["nisan-organizasyonu", "davet-salonu", "kina-salonu", "nisanlik", "alyans", "soz-organizasyonu"],
  },
};
