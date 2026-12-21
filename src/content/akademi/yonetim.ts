import type { AcademyArticle } from "./index";

const MEVZUAT = (no: number) => `https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=${no}&MevzuatTur=1&MevzuatTertip=5`;

export const YONETIM: AcademyArticle[] = [
  {
    slug: "dugun-hizmet-sozlesmesi-maddeleri",
    title: "Düğün Hizmet Sözleşmesine Neler Yazılmalı? İşletmeler İçin Madde Madde Kontrol Listesi",
    metaTitle: "Düğün Sözleşmesine Neler Yazılmalı? Madde Madde Kontrol Listesi",
    description: "Düğün salonu, organizasyon, fotoğrafçı ve gelinlik firmaları için sözleşme kontrol listesi: hizmet kapsamı, tarih, ödeme, iptal ve erteleme, mücbir sebep, fotoğraf kullanım izni.",
    category: "yonetim",
    keywords: ["düğün sözleşmesi örneği", "düğün salonu sözleşmesi maddeleri", "organizasyon sözleşmesi", "fotoğrafçı sözleşmesi", "düğün iptal sözleşme maddesi"],
    image: "/images/paket/luks.webp",
    published: "2026-12-21",
    updated: "2026-12-21",
    excerpt: "Düğünlerdeki anlaşmazlıkların çoğu, sözleşmede yazmayan bir konudan çıkar. İyi bir sözleşme hem çifti hem işletmeyi korur ve düğün günü sürprizlerini önler.",
    body: `Düğün sözleşmesi, teklifte konuştuğunuz her şeyin yazılı hâlidir. Çoğu anlaşmazlık kötü niyetten değil, iki tarafın aynı cümleyi farklı anlamasından çıkar: "Süsleme dahil" ne demekti? "Ek saat" ücretli miydi? Erteleme isteyince kapora ne olacaktı?

Bu yazı, sözleşmenizde bulunması gereken başlıkları bir kontrol listesi olarak sunar. Bir sözleşme şablonu değildir ve hukuki danışmanlığın yerine geçmez. Sözleşmenizi hazırlarken ya da güncellerken bir avukattan destek almanızı öneririz.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır. Mevzuat ve parasal sınırlar değişebilir; sözleşmenizi kullanmadan önce bir avukata kontrol ettirin.

## 1. Taraflar

- İşletmenin yasal unvanı, adresi, vergi dairesi ve numarası
- Çiftin (veya sözleşmeyi imzalayan kişinin) adı, iletişim bilgisi
- Sözleşmeyi kimin imzaladığı ve ödemeden kimin sorumlu olduğu

Düğünlerde ödemeyi çoğu zaman aileler yapar. Sözleşmeyi imzalayan ve ödemeden sorumlu olan kişiyi açıkça belirtin.

## 2. Tarih, saat ve yer

- Etkinlik tarihi, başlangıç ve bitiş saati
- Kurulum ve söküm saatleri
- Etkinliğin yapılacağı alan (salon, bahçe, teras; hava muhalefetinde alternatif alan)

## 3. Hizmetin kapsamı

Bu, sözleşmenin en önemli bölümüdür. Teklifteki "fiyata dahil" ve "fiyata dahil değil" listelerini sözleşmeye aynen taşıyın. Örneğin:

- Salon için: menü içeriği, servis şekli, masa düzeni, ses-ışık, süsleme, hazırlık odası
- Fotoğrafçı için: çekim süresi, fotoğrafçı sayısı, teslim edilecek fotoğraf ve video formatı, albüm
- Gelinlik için: model, ölçü ve prova sayısı, teslim tarihi, kiralık ise iade koşulları

Ölçülebilir ifadeler kullanın: "Bol süsleme" yerine "Her masaya bir çiçek aranjmanı, gelin-damat masasına özel düzenleme."

## 4. Kişi sayısı ve değişiklik kuralı

- Tahmini kişi sayısı ve kesin sayının bildirilmesi gereken son tarih
- Minimum garanti kişi sayısı (varsa)
- Kesin sayının üzerindeki veya altındaki her kişi için uygulanacak kural

## 5. Ücret ve ödeme planı

- Toplam ücret ve KDV durumu
- Kapora tutarı ve niteliği (bağlanma parası mı, cayma parası mı)
- Kalan ödemelerin tarihleri ve yöntemi
- Fiyatın sabit olup olmadığı; değişebilecek kalemler ve güncelleme kuralı

Kaporanın hukuki niteliği iptal durumunda çok önemlidir. Bu konuyu [kapora ve ödeme planı rehberinde](/akademi/dugun-kaporasi-ve-odeme-plani) ayrıntılı anlattık.

## 6. İptal ve erteleme

- Çiftin iptal etmesi durumunda, iptal tarihine göre (örneğin düğüne kaç ay kala) hangi ödemenin iade edileceği
- Erteleme talebinde yeni tarih seçme hakkı ve olası fiyat farkı
- İşletmenin iptal etmesi durumunda çifte yapılacak iade ve olası tazminat

İptal kuralları iki taraf için de dengeli olmalıdır. Yalnızca işletmeyi koruyan, çifti orantısız şekilde cezalandıran şartlar, tüketici mevzuatı kapsamında haksız şart sayılabilir.

## 7. Mücbir sebep

Doğal afet, salgın, resmî yasaklar gibi tarafların kontrolü dışındaki durumlarda ne olacağını yazın: Erteleme mi yapılacak, ödemeler nasıl işlem görecek? Son yıllarda yaşanan salgın döneminde bu maddenin önemi açıkça ortaya çıktı.

## 8. Dışarıdan tedarikçiler

Çiftin dışarıdan fotoğrafçı, pasta, çiçek, müzik getirip getiremeyeceği; getirebiliyorsa koşulları (giriş saati, elektrik kullanımı, ek ücret). Bu madde düğün günü kapıda yaşanabilecek tartışmaları önler.

## 9. Sorumluluk ve hasar

- Mekâna veya ekipmana verilecek hasarın sorumluluğu
- Misafirlerin kişisel eşyaları
- Gelinlik ve kiralık ürünlerde hasar, leke ve geç iade

## 10. Fotoğraf ve video kullanım izni

Etkinlikte çekilen fotoğrafların işletmenin tanıtımında (web sitesi, sosyal medya, platform profili) kullanılıp kullanılamayacağını ayrı ve açık bir madde olarak yazın. Bu izin isteğe bağlı olmalı ve çift izni vermese de hizmet sunulmalıdır. Kişisel verilerle ilgili ayrıntılar için [KVKK rehberimize](/akademi/dugun-isletmeleri-icin-kvkk) bakın.

## 11. Kişisel veriler

Çiftin ve misafirlerin bilgilerini hangi amaçla işlediğinizi anlatan aydınlatma metnine sözleşmede atıf yapın.

## 12. Uyuşmazlık

Tüketici işlemlerinde, belirli parasal sınırın altındaki uyuşmazlıklar için tüketici hakem heyetine başvurmak zorunludur; bu sınırın üzerindeki uyuşmazlıklar tüketici mahkemelerinde görülür. Parasal sınırlar her yıl güncellenir. Sözleşmede tüketicinin bu haklarını kısıtlayan bir hüküm yer almamalıdır.

## DüğünOS'ta sözleşme

DüğünOS'ta bir teklif kabul edildiğinde rezervasyon oluşur ve takviminize işlenir. Yazılı sözleşmenizi şimdilik kendi şablonunuzla hazırlayıp çiftle ayrıca imzalamanız gerekir.

> DüğünOS'ta hazırladığınız sözleşmeyi İşletme Paneli → Belgeler → Müşteri sözleşmeleri bölümünden PDF olarak yükleyip çiftin hesabından onaylatabilirsiniz; onay tarih ve saatiyle kayda geçer. Otomatik sözleşme oluşturma ve e-imza yoktur; e-imza için anlaşmalı bir e-imza sağlayıcısı gerekir.`,
    faq: [
      { q: "Düğün sözleşmesi yazılı mı olmalı?", a: "Hukuken sözlü anlaşmalar da geçerli olabilir, ama ispat ve anlaşmazlıkların önlenmesi için yazılı sözleşme şarttır. Tüketici işlemlerinde bilgilendirme yükümlülükleri de yazılı belgeyi gerektirir." },
      { q: "Çift düğünü iptal ederse kaporayı iade etmem gerekir mi?", a: "Bu, sözleşmedeki iptal maddesine ve kaporanın hukuki niteliğine bağlıdır. Sözleşmede açıkça yazmak ve dengeli bir iptal kuralı belirlemek gerekir. Somut durumlar için bir avukata danışın." },
      { q: "Sözleşmede fotoğraf kullanım izni gerekli mi?", a: "Evet. Çiftin ve misafirlerin fotoğraflarını tanıtımda kullanmak istiyorsanız bunun için ayrı ve isteğe bağlı bir izin almanız gerekir." },
      { q: "DüğünOS sözleşme oluşturuyor mu?", a: "Sözleşmeyi siz kendi şablonunuzla hazırlarsınız. DüğünOS'ta bu sözleşmeyi yükleyip çiftin hesabından onaylatabilir, onay kaydını saklayabilirsiniz; otomatik sözleşme ve e-imza yoktur." },
    ],
    panel: [
      { label: "Sözleşmeler ve belgeler", href: "/isletme/belgeler" },
      { label: "Rezervasyon ve takvim", href: "/isletme/takvim" },
    ],
    related: ["dugun-kaporasi-ve-odeme-plani", "dugun-isletmeleri-icin-kvkk", "dugun-teklifi-nasil-hazirlanir"],
    sources: [
      { label: "Tüketicinin Korunması Hakkında Kanun (6502)", href: MEVZUAT(6502) },
      { label: "Türk Borçlar Kanunu (6098)", href: MEVZUAT(6098) },
    ],
  },
  {
    slug: "dugun-kaporasi-ve-odeme-plani",
    title: "Düğün Kaporası ve Ödeme Planı: Kaparo, Cayma Parası ve İade Kuralları",
    metaTitle: "Düğün Kaporası Nasıl Alınır? Kaparo, Cayma Parası, İade",
    description: "Düğün işletmeleri için kapora rehberi: Türk Borçlar Kanunu'na göre bağlanma parası (kaparo) ve cayma parası farkı, ödeme planı kurgusu, iptal ve iade kurallarının yazımı.",
    category: "yonetim",
    keywords: ["düğün kaporası", "kaparo iade edilir mi", "cayma parası nedir", "düğün salonu kapora iadesi", "ödeme planı nasıl yapılır"],
    image: "/images/kategori/kuyumcu.webp",
    published: "2026-12-20",
    updated: "2026-12-21",
    excerpt: "Kapora, rezervasyonun ciddiyetini gösterir ve tarihinizi güvenceye alır. Ama adının ne olduğu ve sözleşmede nasıl yazıldığı, iptal durumunda kimin ne kaybedeceğini belirler.",
    body: `Düğün işletmelerinin büyük çoğunluğu rezervasyonu kapora ile kesinleştirir. Kapora işletme için tarihin boş kalma riskine karşı bir güvencedir; çift için ise tarihin başkasına verilmeyeceğinin işaretidir. Sorun, iptal ya da erteleme olduğunda başlar: Kapora iade edilecek mi, edilmeyecek mi?

Bu sorunun cevabı büyük ölçüde sözleşmede kaporanın **ne olarak** tanımlandığına bağlıdır. Bu yazı genel bilgilendirme amaçlıdır.

> **Önemli:** Somut bir iptal veya iade uyuşmazlığında bir avukata danışın; mahkeme kararları sözleşmenin tamamına ve olayın koşullarına göre değişir.

## Kaparo (bağlanma parası) nedir?

Türk Borçlar Kanunu'nun 177. maddesine göre, sözleşme yapılırken verilen para, aksi kararlaştırılmadıkça **bağlanma parası** (günlük dilde kaparo) sayılır. Bağlanma parası, sözleşmenin kurulduğunun bir göstergesidir. Sözleşme veya yerel âdet aksini öngörmedikçe bu para, toplam bedelden düşülür.

Bağlanma parası, kural olarak taraflara sözleşmeden "parayı yakarak" dönme hakkı vermez. Yani kaparo vermiş olmak, çifte "kaporamı bırakır, sözleşmeden çıkarım" hakkını kendiliğinden tanımaz; bu durumda sözleşmeye aykırılığın genel sonuçları ve sözleşmedeki iptal maddeleri devreye girer.

## Cayma parası nedir?

Aynı kanunun 178. maddesine göre taraflar verilen paranın **cayma parası** olduğunu kararlaştırabilir. Bu durumda:

- Parayı veren taraf (çift) sözleşmeden cayarsa, verdiği parayı kaybeder.
- Parayı alan taraf (işletme) sözleşmeden cayarsa, aldığı paranın **iki katını** öder.

Yani cayma parası her iki taraf için de bir "çıkış bedeli" belirler. Sözleşmede bunu açıkça yazmadıysanız, verilen para kural olarak cayma parası değil bağlanma parası sayılır.

| | Bağlanma parası (kaparo) | Cayma parası |
| --- | --- | --- |
| Nasıl oluşur? | Aksi yazılmadıkça verilen para | Sözleşmede açıkça kararlaştırılırsa |
| Ne işe yarar? | Sözleşmenin kurulduğunu gösterir | Taraflara bedel karşılığı caymayı sağlar |
| Çift caymak isterse | Sözleşmedeki iptal kuralları ve genel hükümler uygulanır | Verdiği parayı kaybeder |
| İşletme caymak isterse | Sözleşmeye aykırılığın sonuçları uygulanır | Aldığının iki katını öder |

## Tüketici mevzuatı ve dengeli şartlar

Çiftlerle yapılan sözleşmeler genellikle tüketici işlemi sayılır. Tüketicinin Korunması Hakkında Kanun, tüketici aleyhine dengesizlik yaratan ve önceden hazırlanıp müzakere edilmeden sunulan şartları **haksız şart** olarak tanımlar ve bu şartlar tüketici için bağlayıcı olmaz. Örneğin, düğüne bir yıldan fazla süre varken yapılan iptalde bile toplam bedelin tamamını talep eden bir madde, haksız şart tartışmasına açık olabilir.

Bu nedenle iptal kurallarınızı **kademeli ve gerekçeli** kurmanız önerilir: Düğüne kalan süre azaldıkça, tarihin başka bir çifte verilme ihtimali düştüğü için iade edilmeyen tutarın artması makul bir yaklaşımdır.

## Örnek kademeli iptal kuralı

Aşağıdaki tablo yalnızca bir yapı örneğidir; oranları ve süreleri kendi işletmenize, maliyetinize ve hukuki danışmanınızın görüşüne göre belirleyin.

| Düğüne kalan süre | İptal durumunda |
| --- | --- |
| Uzun süre (örneğin 6 aydan fazla) | Kaporadan belirli bir kısım kesilir, kalan ödemeler iade edilir |
| Orta süre | Kaporanın tamamı iade edilmez |
| Kısa süre (örneğin son 1 ay) | Yapılmış hazırlık maliyetleri dahil daha yüksek bir tutar iade edilmez |

## Ödeme planı nasıl kurulur?

Yaygın ve anlaşılır bir yapı şudur:

1. **Rezervasyonda kapora:** Tarihi kesinleştirir.
2. **Ara ödeme (isteğe bağlı):** Düğüne birkaç ay kala; özellikle uzun süreli rezervasyonlarda nakit akışını dengeler.
3. **Son ödeme:** Düğünden belirli bir süre önce. Düğün günü veya sonrasına kalan ödemeler tahsilat riskini artırır.

Her ödemenin tarihini, tutarını, yöntemini (havale, kart, nakit) sözleşmede yazın ve her tahsilat için belge düzenleyin.

## Erteleme talepleri

Çiftler bazen iptal yerine erteleme ister. Sözleşmede erteleme için ayrı bir kural belirleyin: Kaç kez, ne kadar önceden bildirilerek, hangi süre içindeki bir tarihe ertelenebilir? Yeni tarih farklı bir sezondaysa fiyat farkı nasıl hesaplanır? Erteleme kuralı, çiftle ilişkiyi koparmadan sorunu çözmenin en iyi yoludur.

## DüğünOS'ta tahsilat kaydı

DüğünOS'un [Ödeme & Finans](/isletme/finans) bölümünde aldığınız ödemeleri kayıt altına alabilirsiniz. Bu kayıtlar sizin iç kayıtlarınızdır.

> DüğünOS müşteri parası tutmaz ve şu an platform üzerinden online ödeme alınamaz. Kaporayı kendi banka hesabınıza alır, Ödeme & Finans bölümüne kaydedersiniz.`,
    faq: [
      { q: "Kaparo iade edilir mi?", a: "Kaparo (bağlanma parası) kural olarak toplam bedelden düşülür ve kendiliğinden bir cayma hakkı vermez. İptal durumunda ne olacağı sözleşmedeki iptal maddesine ve genel hükümlere bağlıdır. Somut durum için avukata danışın." },
      { q: "Cayma parası ile kaparo arasındaki fark nedir?", a: "Cayma parası sözleşmede açıkça kararlaştırılır; parayı veren cayarsa parayı kaybeder, alan cayarsa iki katını öder. Böyle bir kararlaştırma yoksa verilen para bağlanma parası sayılır." },
      { q: "Kapora ne kadar olmalı?", a: "Kanunda düğün hizmetleri için belirlenmiş sabit bir oran yoktur. Tarihi boş bırakmanın size maliyetini ve iptal riskini düşünerek makul bir tutar belirleyin ve sözleşmede açıkça yazın." },
      { q: "DüğünOS üzerinden kapora alabilir miyim?", a: "Şu an hayır. DüğünOS müşteri parası tutmaz; Ödeme & Finans bölümü yalnızca tahsilatlarınızı kaydetmenizi sağlar." },
    ],
    panel: [
      { label: "Ödeme ve finans", href: "/isletme/finans" },
      { label: "Rezervasyon ve takvim", href: "/isletme/takvim" },
    ],
    related: ["dugun-hizmet-sozlesmesi-maddeleri", "dugun-hizmeti-fiyatlandirma", "dugun-sezonu-takvim-yonetimi"],
    sources: [
      { label: "Türk Borçlar Kanunu (6098), md. 177–178", href: MEVZUAT(6098) },
      { label: "Tüketicinin Korunması Hakkında Kanun (6502)", href: MEVZUAT(6502) },
    ],
  },
  {
    slug: "dugun-sezonu-takvim-yonetimi",
    title: "Düğün Sezonunda Takvim Yönetimi: Çift Rezervasyonu ve Kayıp Tarihleri Önleme",
    metaTitle: "Düğün Sezonu Takvim Yönetimi: Çift Rezervasyonu Önleme",
    description: "Düğün salonu, fotoğrafçı, gelin arabası ve organizasyon firmaları için takvim rehberi: opsiyon ve kesin rezervasyon, kaynak tanımlama, çift rezervasyonu önleme ve sezon planlaması.",
    category: "yonetim",
    keywords: ["rezervasyon takvimi", "düğün salonu rezervasyon sistemi", "çift rezervasyon önleme", "opsiyon nedir rezervasyon", "düğün sezonu planlama"],
    image: "/images/kategori/gelin-arabasi.webp",
    published: "2026-12-19",
    updated: "2026-12-21",
    excerpt: "Aynı tarihi iki çifte vermek, bir düğün işletmesinin yaşayabileceği en zor durumlardan biridir. Bunu önlemenin yolu, tek bir takvim ve net kurallardır.",
    body: `Düğün işletmelerinde takvim, kasadan sonra en değerli şeydir. Her tarih bir kez satılabilir ve geri gelmez. Buna rağmen birçok işletme takvimini defter, duvar takvimi, telefon notları ve mesajlaşma grupları arasında dağınık tutar. Sonuç: aynı tarihi iki çifte vermek, opsiyonu unutulan bir tarihi boşa harcamak ya da ekibi aynı saatte iki yere göndermek.

## Tek bir takvim kuralı

Ekibinizde kaç kişi rezervasyon alıyor olursa olsun, **tek bir doğru takvim** olmalıdır. Telefon, ofis ya da platform; rezervasyon nereden gelirse gelsin, aynı takvime işlenmeden "kesin" sayılmamalıdır.

DüğünOS'ta [Rezervasyon & Takvim](/isletme/takvim) sayfası bu iş için tasarlanmıştır. Platform üzerinden gelen ve teklifi kabul edilen rezervasyonlar takviminize otomatik düşer. Platform dışında (telefon, ofis) anlaştığınız rezervasyonları da aynı takvime elle ekleyebilirsiniz.

## Opsiyon ve kesin rezervasyon

İki durum arasındaki farkı netleştirin:

- **Opsiyon:** Çift tarihle ilgileniyor, henüz kapora vermedi. Tarih belirli bir süre için tutuluyor.
- **Kesin rezervasyon:** Kapora alındı veya sözleşme imzalandı.

Opsiyonların mutlaka bir **bitiş tarihi** olmalıdır. Süresiz opsiyon, sezonun en değerli tarihlerinin karar vermeyen bir çift adına boş kalması demektir. Opsiyon süresi dolmadan çifte kısa bir hatırlatma yapın; cevap gelmezse tarihi serbest bırakın ve bunu çifte bildirin.

DüğünOS takviminde rezervasyonlar **opsiyon (onay bekliyor)** ve **kesinleşti** olarak ayrı görünür.

## Kaynak tanımlayın

Bir salonun birden fazla alanı, bir organizasyon firmasının birden fazla ekibi, bir gelin arabası firmasının birden fazla aracı olabilir. Takvimi "işletme" düzeyinde değil, **kaynak** düzeyinde tutmak gerekir:

- Salon A, Salon B, Bahçe
- Ekip 1, Ekip 2
- Araç 1, Araç 2
- Gelinlik modelleri (kiralık ürünlerde)

DüğünOS'ta takvim sayfasındaki **Kaynaklar** bölümünden salon, gelinlik, araç veya ekip gibi rezerve edilebilir kaynaklarınızı tanımlayabilirsiniz. Doluluk oranı ve **çift rezervasyon koruması** bu kaynaklar üzerinden çalışır: Aynı kaynağa aynı zaman diliminde ikinci bir rezervasyon girilmek istendiğinde sistem sizi uyarır.

## Hazırlık ve toparlanma sürelerini hesaba katın

Bir düğün yalnızca misafirlerin salonda olduğu saatlerden ibaret değildir. Kurulum, süsleme, ses kontrolü, söküm ve temizlik süreleri de takvimde yer almalıdır. Özellikle aynı gün iki etkinlik (örneğin gündüz nişan, akşam düğün) yapıyorsanız, aradaki geçiş süresini gerçekçi hesaplayın.

## Randevuları da takvime işleyin

Tanışma görüşmeleri, menü tadımları, gelinlik provaları ve mekân gezileri de takvimde yer almalıdır. DüğünOS takviminde rezervasyonlardan ayrı olarak **randevu** ekleyebilirsiniz. Böylece bir çifte mekân gezisi sözü verdiğiniz saatte salonda başka bir etkinliğin kurulumu olmadığından emin olursunuz.

## Sezon planlaması

- **Sezon öncesi:** Geçen sezonun dolu ve boş tarihlerine bakın. Hangi aylar ve günler boş kaldı? Bu tarihler için [kampanya](/akademi/dugun-kampanyasi-nasil-hazirlanir) planlayın.
- **Sezon içi:** Haftalık bir takvim toplantısı yapın. Önümüzdeki iki haftanın etkinliklerini, ekip dağılımını ve açık opsiyonları gözden geçirin.
- **Sezon sonrası:** Hangi kaynakların ne kadar dolu olduğunu inceleyin. Sürekli dolu olan bir kaynak, kapasite artırımının ya da fiyat güncellemesinin işareti olabilir. DüğünOS [Raporlar](/isletme/raporlar) bölümü doluluk bilgisini görmenize yardımcı olur.

## Aramada görünürlük

Çiftler DüğünOS aramasında **tarih seçerek** arama yapabilir ve o tarihte uygun olan işletmeleri görür. Takviminiz güncel değilse, boş olduğunuz bir tarih için aramada görünmeyebilir ya da dolu olduğunuz bir tarih için teklif talebi alabilirsiniz. Takvimi güncel tutmak, doğrudan daha isabetli talepler demektir.`,
    faq: [
      { q: "Opsiyon süresi ne kadar olmalı?", a: "Sabit bir kural yok. Yoğun sezonda kısa (birkaç gün), sezon dışında daha uzun süre verilebilir. Önemli olan sürenin belirli ve çifte bildirilmiş olmasıdır." },
      { q: "Çift rezervasyon nasıl önlenir?", a: "Tüm rezervasyonları tek bir takvimde, kaynak düzeyinde (salon, ekip, araç) tutarak. DüğünOS'ta kaynak tanımladığınızda aynı kaynağa çakışan rezervasyon girilmek istendiğinde uyarı alırsınız." },
      { q: "Platform dışı rezervasyonları da eklemeli miyim?", a: "Evet. Takviminiz ancak tüm rezervasyonları içerirse doğru olur. Ayrıca çift rezervasyonu kendi hesabından onaylarsa, hizmet sonrası değerlendirme yazabilir." },
      { q: "Takvimim aramayı etkiler mi?", a: "Evet. Çiftler tarih seçerek arama yapabildiği için güncel bir takvim, uygun olduğunuz tarihlerde aramada görünmenizi sağlar." },
    ],
    panel: [
      { label: "Rezervasyon ve takvim", href: "/isletme/takvim" },
      { label: "Raporlar", href: "/isletme/raporlar" },
    ],
    related: ["dugun-gunu-operasyon-plani", "dugun-kampanyasi-nasil-hazirlanir", "dugun-kaporasi-ve-odeme-plani"],
  },
  {
    slug: "dugun-isletmeleri-icin-kvkk",
    title: "Düğün İşletmeleri İçin KVKK: Müşteri Verisi, Fotoğraf ve Toplu Mesajda Temel Kurallar",
    metaTitle: "Düğün İşletmeleri İçin KVKK ve İYS: Temel Kurallar",
    description: "Düğün salonu, fotoğrafçı ve organizasyon firmaları için KVKK rehberi: aydınlatma metni, açık rıza, fotoğraf kullanımı, misafir listeleri, ticari ileti onayı ve İYS.",
    category: "yonetim",
    keywords: ["kvkk düğün salonu", "işletmeler için kvkk", "aydınlatma metni örneği", "iys kaydı nedir", "ticari elektronik ileti onayı"],
    image: "/images/panel-cift.webp",
    published: "2026-12-18",
    updated: "2026-12-21",
    excerpt: "Bir düğün işletmesi her rezervasyonda isim, telefon, adres, misafir listesi ve fotoğraf gibi birçok kişisel veri toplar. Bu verilerle çalışmanın kuralları, işletmenin büyüklüğünden bağımsız olarak geçerlidir.",
    body: `6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK), kişisel veri işleyen herkesi kapsar; küçük bir fotoğraf stüdyosu da büyük bir otel de bu kurallara uymak zorundadır. Düğün işletmeleri, işlerinin doğası gereği yoğun kişisel veriyle çalışır: çiftlerin kimlik ve iletişim bilgileri, ödeme bilgileri, misafir listeleri, menü tercihleri ve en önemlisi fotoğraflar.

Bu yazı temel kuralları sade bir dille özetler.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır. İşletmenize özel uyum çalışması için bir KVKK danışmanı veya avukattan destek alın; Kurul kararları ve eşikler zaman içinde değişebilir.

## Veri sorumlusu kimdir?

Kişisel verileri hangi amaçla ve nasıl işleyeceğine karar veren kişi veya kurum **veri sorumlusudur.** Kendi müşterilerinizin bilgilerini tutuyorsanız, bu veriler için veri sorumlusu sizsiniz.

DüğünOS'un [Müşteri Yönetimi (CRM)](/isletme/musteriler) bölümüne eklediğiniz müşteri bilgileri yalnızca sizin işletmenizde görünür ve bu veriler için veri sorumlusu sıfatıyla sorumluluk sizdedir.

## Hangi veriyi, neden topluyorsunuz?

KVKK'nın temel ilkelerinden biri, verilerin **belirli, açık ve meşru amaçlar için** ve **amaçla bağlantılı, sınırlı ve ölçülü** şekilde işlenmesidir. Kendinize şunu sorun: Bu bilgiye gerçekten ihtiyacım var mı?

- Rezervasyon için çiftin adı, telefonu ve e-postası gereklidir.
- Fatura için kimlik veya vergi bilgileri gerekebilir.
- Misafirlerin tek tek isim ve telefon bilgisi ise çoğu hizmet için gerekmez. Masa planı için yalnızca isim yeterlidir.

Gerekmeyen veriyi toplamamak, en etkili veri güvenliği önlemidir.

## Aydınlatma yükümlülüğü

Kişisel veri toplarken kişiyi bilgilendirmeniz gerekir (KVKK md. 10). Aydınlatma metninde en az şunlar yer almalıdır:

- Veri sorumlusunun kimliği
- Verilerin hangi amaçla işleneceği
- Verilerin kimlere ve hangi amaçla aktarılabileceği
- Veri toplamanın yöntemi ve hukuki sebebi
- Kişinin KVKK'dan doğan hakları

Aydınlatma metnini sözleşmenize ek olarak verebilir, web sitenizde yayınlayabilir ve rezervasyon formunuzda bağlantısını paylaşabilirsiniz.

## Açık rıza ne zaman gerekir?

Sözleşmenin kurulması ve ifası için gerekli olan veriler (örneğin rezervasyon için iletişim bilgisi) için ayrıca açık rıza almanız gerekmez; bu veriler sözleşmenin ifası hukuki sebebine dayanır. Ancak sözleşmenin ifası için gerekmeyen işlemler için, örneğin **düğün fotoğraflarını tanıtımda kullanmak** için açık rıza gerekir.

Açık rıza:

- **Belirli bir konuya ilişkin** olmalıdır ("her türlü amaçla kullanılabilir" gibi genel ifadeler geçersizdir).
- **Bilgilendirmeye dayalı** olmalıdır.
- **Özgür iradeyle** verilmelidir. Hizmeti açık rıza şartına bağlamak, örneğin "fotoğraf kullanım izni vermezseniz çekim yapmayız" demek, rızanın özgürlüğünü zedeler.

## Fotoğraf ve video

Fotoğraf ve videolarda tanınabilir kişilerin görüntüsü kişisel veridir. Tanıtımda kullanacağınız her fotoğraf için:

1. Çiftten yazılı ve ayrı bir açık rıza alın.
2. Fotoğrafta tanınabilir misafirler varsa, özellikle çocuklar söz konusuysa daha dikkatli olun; mümkünse bu kareleri tanıtımda kullanmayın.
3. Çift rızasını geri çekerse fotoğrafları tanıtım kanallarınızdan kaldırın.

Profil fotoğraflarınızla ilgili diğer kurallar için [fotoğraf rehberimize](/akademi/isletme-profili-fotograf-rehberi) bakabilirsiniz.

## Veri güvenliği

KVKK, veri sorumlularından verilerin hukuka aykırı erişime karşı korunması için uygun teknik ve idari tedbirleri almasını ister (md. 12). Küçük bir işletme için bile uygulanabilir önlemler şunlardır:

- Müşteri listelerini herkese açık paylaşılan tablolarda veya mesajlaşma gruplarında tutmayın.
- Çalışanlara yalnızca işleri için gereken verilere erişim verin; ayrılan çalışanın erişimini hemen kapatın.
- Hesaplarınızda güçlü şifre ve iki adımlı doğrulama kullanın.
- Kâğıt sözleşme ve kimlik fotokopilerini kilitli bir dolapta saklayın.
- Gereken süre dolduğunda verileri silin veya imha edin.

## Toplu mesaj ve ticari elektronik ileti

Kampanya, indirim veya tanıtım içeren SMS, e-posta ve otomatik aramalar **ticari elektronik ileti** sayılır ve 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun kapsamındadır. Temel kurallar:

- Ticari elektronik ileti göndermek için kural olarak alıcının **önceden onayı** gerekir.
- Onaylar ve retler **İleti Yönetim Sistemi (İYS)** üzerinden yönetilir. Ticari ileti gönderen hizmet sağlayıcıların İYS'ye kayıt olması ve onaylarını bu sisteme aktarması gerekir.
- Alıcı her zaman, gerekçe göstermeden ileti almayı reddedebilmelidir.

Rezervasyonla ilgili bilgilendirme mesajları (örneğin "Prova randevunuz yarın saat 14.00'tedir") ticari ileti değildir. Ancak aynı mesaja bir kampanya eklerseniz ticari ileti hâline gelir.

## DüğünOS'ta kişisel veriler

- Çiftlerin iletişim bilgileri, teklifiniz kabul edilene kadar size gösterilmez.
- CRM'e eklediğiniz müşteri bilgileri yalnızca sizin işletmenizde görünür.
- Çiftler kendi hesaplarından verilerinin bir kopyasını indirebilir.

DüğünOS'un kendi kişisel veri uygulamaları için platformun gizlilik ve KVKK metinlerine bakabilirsiniz.`,
    faq: [
      { q: "Küçük bir işletme olarak KVKK'ya uymak zorunda mıyım?", a: "Evet. KVKK, büyüklüğünden bağımsız olarak kişisel veri işleyen herkesi kapsar. VERBİS'e kayıt yükümlülüğü ise Kurul'un belirlediği eşiklere göre değişir; güncel eşikleri kvkk.gov.tr üzerinden kontrol edin." },
      { q: "Düğün fotoğraflarını Instagram'da paylaşabilir miyim?", a: "Tanınabilir kişilerin göründüğü fotoğrafları tanıtım amacıyla paylaşmak için çiftten ayrı ve açık bir rıza almanız gerekir. Rızayı hizmet şartına bağlamamalısınız." },
      { q: "Müşterilerime kampanya SMS'i gönderebilir miyim?", a: "Ancak önceden ticari ileti onayı aldıysanız ve bu onay İYS'de kayıtlıysa. Rezervasyonla ilgili bilgilendirme mesajları ise ticari ileti sayılmaz." },
      { q: "Misafir listesindeki bilgileri saklamalı mıyım?", a: "Yalnızca hizmet için gerekli olduğu süre boyunca. Düğün tamamlandıktan sonra gerekmeyen misafir bilgilerini silmeniz önerilir." },
    ],
    panel: [
      { label: "Müşteri yönetimi (CRM)", href: "/isletme/musteriler" },
      { label: "Sözleşmeler ve belgeler", href: "/isletme/belgeler" },
    ],
    related: ["dugun-hizmet-sozlesmesi-maddeleri", "isletme-profili-fotograf-rehberi", "olumsuz-yoruma-nasil-cevap-verilir"],
    sources: [
      { label: "Kişisel Verilerin Korunması Kanunu (6698)", href: MEVZUAT(6698) },
      { label: "Elektronik Ticaretin Düzenlenmesi Hakkında Kanun (6563)", href: MEVZUAT(6563) },
      { label: "Kişisel Verileri Koruma Kurumu", href: "https://www.kvkk.gov.tr" },
      { label: "İleti Yönetim Sistemi (İYS)", href: "https://iys.org.tr" },
    ],
  },
  {
    slug: "dugun-gunu-operasyon-plani",
    title: "Düğün Günü Operasyon Planı: Ekip, Zaman Çizelgesi ve Tedarikçi Koordinasyonu",
    metaTitle: "Düğün Günü Operasyon Planı: Ekip ve Tedarikçi Koordinasyonu",
    description: "Düğün salonu ve organizasyon firmaları için düğün günü operasyon rehberi: dakika dakika akış, ekip görev dağılımı, tedarikçi koordinasyonu, B planı ve düğün sonrası değerlendirme.",
    category: "yonetim",
    keywords: ["düğün günü akışı", "düğün organizasyonu nasıl yapılır", "düğün operasyon planı", "düğün programı örneği", "organizasyon ekibi görev dağılımı"],
    image: "/images/kategori/transfer.webp",
    published: "2026-12-17",
    updated: "2026-12-21",
    excerpt: "Düğün günü yaşanan sorunların çoğu, o gün değil, haftalar önce yapılmayan bir planlamadan kaynaklanır. İyi bir operasyon planı, ekibin herkesi aynı akışla yönetmesini sağlar.",
    body: `Düğün günü, bir işletmenin aylarca verdiği sözlerin tek bir akşamda sınandığı gündür. Hata payı düşüktür ve tekrarı yoktur. Yemek servisi, ilk dans, pasta kesimi, fotoğraf çekimi, gelin arabası; hepsi birbirine bağlıdır ve birindeki gecikme diğerlerini etkiler.

Bu yazıda, düğün salonları, organizasyon firmaları ve düğün günü sahada olan tüm işletmeler için bir operasyon planı yapısı öneriyoruz.

## Bir hafta önce: Son toplantı

Düğünden yaklaşık bir hafta önce çiftle (veya çiftin belirlediği sorumluyla) son bir toplantı yapın:

- Kesin misafir sayısı ve masa planı
- Dakika dakika akış (giriş, nikâh, yemek, ilk dans, pasta, takı, kapanış)
- Tedarikçi listesi ve iletişim kişileri: fotoğrafçı, müzik, pasta, çiçek, gelin arabası
- Özel istekler ve hassas konular (alerjiler, engelli misafirler, aile içi hassasiyetler)
- Düğün günü çiftin yerine karar verecek kişi (genellikle bir kardeş veya yakın arkadaş)

## Dakika dakika akış

Akış, herkesin aynı belgeye baktığı tek kaynak olmalıdır. Örnek bir yapı:

| Saat | Ne oluyor | Sorumlu |
| --- | --- | --- |
| 14.00 | Süsleme ve kurulum başlar | Organizasyon ekibi |
| 16.30 | Ses ve ışık kontrolü | Müzik / teknik |
| 18.00 | Misafir karşılama | Salon ekibi |
| 19.00 | Nikâh töreni | Nikâh memuru, salon |
| 19.45 | Yemek servisi | Mutfak, servis şefi |
| 21.00 | İlk dans | Müzik, fotoğrafçı |
| 21.30 | Pasta kesimi | Pasta, servis |
| 23.30 | Kapanış | Salon ekibi |

Her satırın bir sorumlusu olmalı. "Herkes" sorumlu olduğunda, kimse sorumlu değildir.

## Ekip görev dağılımı

- **Operasyon sorumlusu:** Akışın tamamından sorumlu tek kişi. Kararları o verir, tedarikçilerle o konuşur.
- **Çift sorumlusu:** Gün boyunca çiftin yanında olan, ihtiyaçlarını karşılayan kişi.
- **Servis şefi:** Yemek ve içecek servisinin zamanlamasını yöneten kişi.
- **Teknik sorumlu:** Ses, ışık, elektrik ve ekipman.

Küçük ekiplerde bir kişi birden fazla rol üstlenebilir; ama operasyon sorumlusunun her zaman belli olması gerekir.

## Tedarikçi koordinasyonu

Düğünlerin en kırılgan noktası, farklı işletmelerin birbirinden habersiz çalışmasıdır. Fotoğrafçı ilk dansın saatini bilmezse o anı kaçırır; pasta firması salonun giriş saatini bilmezse kapıda bekler.

- Tüm tedarikçilere aynı akışı, düğünden birkaç gün önce gönderin.
- Her tedarikçinin geliş ve kurulum saatini akışa ekleyin.
- Düğün günü ulaşılabilecek bir telefon numarası alın.

### DüğünOS'ta düğün günü akışı

DüğünOS'ta çiftler kendi panellerinde **düğün günü akışı** hazırlayabilir ve akıştaki adımları rezervasyonu onaylı tedarikçilerine atayabilir. Size atanan adımları işletme panelinizdeki [Operasyon & Görevler](/isletme/operasyon) sayfasında görürsünüz. Çift bir saati değiştirirse güncel hâlini burada görürsünüz. Akış ayrıca bir paylaşım bağlantısıyla, hesabı olmayan tedarikçilere de gönderilebilir ve yazdırılabilir.

## B planı

Her düğünde bir şeyin planlandığı gibi gitmeyeceğini varsayın ve hazırlıklı olun:

- **Hava durumu:** Açık hava düğünlerinde kapalı alan alternatifi hazır mı? Karar kimin, saat kaçta verilecek?
- **Elektrik:** Jeneratör veya yedek güç var mı?
- **Gecikmeler:** Gelin arabası veya nikâh memuru gecikirse akış nasıl kaydırılacak?
- **Sağlık:** İlk yardım çantası ve en yakın sağlık kuruluşunun bilgisi.
- **Kayıp eşya:** Takı, hediye zarfları ve değerli eşyaların kimde ve nerede durduğu.

## Düğün sonrası

- **Aynı gece:** Takılar, hediyeler ve çiftin eşyalarının teslimini bir tutanakla yapın.
- **Birkaç gün içinde:** Çifte kısa bir teşekkür mesajı gönderin ve deneyimlerini paylaşmalarını rica edin. Yorum istemenin doğru yolu için [yorum rehberimize](/akademi/musteriden-yorum-nasil-istenir) bakabilirsiniz.
- **Ekiple değerlendirme:** Neyin iyi gittiğini ve neyin geliştirilmesi gerektiğini konuşun. Kısa notlar bir sonraki düğünün planına doğrudan girer.`,
    faq: [
      { q: "Düğün günü akışı ne kadar önce hazırlanmalı?", a: "Taslak akış rezervasyondan sonra hazırlanabilir; son hâli düğünden yaklaşık bir hafta önceki toplantıda çiftle birlikte netleştirilmelidir." },
      { q: "Tedarikçilerle nasıl koordinasyon sağlanır?", a: "Tüm tedarikçilere aynı akış gönderilir, her birinin geliş ve kurulum saati akışa eklenir ve düğün günü tek bir operasyon sorumlusu belirlenir." },
      { q: "DüğünOS'ta çiftin hazırladığı akışı görebilir miyim?", a: "Evet. Çift akıştaki bir adımı size atadığında, işletme panelinizdeki Operasyon & Görevler sayfasında görürsünüz; saat değişirse güncel hâli burada görünür." },
      { q: "Açık hava düğününde yağmur yağarsa ne yapılmalı?", a: "Kapalı alan alternatifi önceden hazırlanmalı ve kararın kim tarafından, saat kaçta verileceği akışta yazılı olmalıdır." },
    ],
    panel: [
      { label: "Operasyon ve görevler", href: "/isletme/operasyon" },
      { label: "Rezervasyon ve takvim", href: "/isletme/takvim" },
    ],
    related: ["dugun-sezonu-takvim-yonetimi", "musteriden-yorum-nasil-istenir", "dugun-hizmet-sozlesmesi-maddeleri"],
  },
];
