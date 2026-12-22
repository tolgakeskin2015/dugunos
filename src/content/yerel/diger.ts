import type { KategoriYerel } from "./tipler";

/** İkram, müzik, ulaşım, kuyumcu, balayı ve ev kurma kategorileri. */
export const DIGER: Record<string, KategoriYerel> = {
  "davetiye-ve-ikram": {
    baslik: "Davetiye, Nikâh Şekeri ve İkram",
    ozet: "{yer} bölgesinde davetiye, nikâh şekeri, düğün pastası ve catering hizmeti veren doğrulanmış işletmeleri listeliyoruz. Bu kalemler davetli sayısına doğrudan bağlı olduğu için önce misafir listenizi netleştirmek doğru adet ve bütçe hesabının temelidir.",
    dikkat: ["Adetleri kesinleşmiş davetli listesine göre, küçük bir yedek payıyla belirleyin.", "Baskı veya üretim öncesi son prova/örnek onayı isteyin.", "Teslim tarihini davetiyelerin dağıtımına ya da düğün gününe göre planlayın.", "Gıda ürünlerinde üretim izni ve içerik bilgisini sorun."],
    fiyat: ["Adet.", "Malzeme, baskı veya tarif.", "Kişiselleştirme.", "Teslim ve kurulum."],
    zaman: "Davetiyeler düğünden yeterince önce dağıtılmalıdır; baskı süresini de hesaba katarak siparişi erken verin. Pasta ve ikram siparişleri ise davetli sayısı kesinleşince tamamlanır.",
    sorular: ["Baskı/üretim öncesi örnek görebilir miyiz?", "Teslim süresi ne kadar?", "Minimum sipariş adedi var mı?"],
    sss: [{ s: "Davetiyeler ne zaman dağıtılmalı?", c: "Misafirlerin plan yapabilmesi için davetiyeler düğünden birkaç hafta önce elden veya postayla ulaştırılır; şehir dışından gelecek misafirlere daha erken haber vermek iyi olur. DüğünOS'taki ücretsiz online davetiye ile katılım yanıtlarını (LCV) da toplayabilirsiniz." }],
    ilgili: ["davetiye", "nikah-sekeri", "dugun-pastasi", "catering"],
  },

  davetiye: {
    baslik: "Düğün Davetiyesi",
    ozet: "{yer} bölgesinde düğün davetiyesi tasarlayan ve basan doğrulanmış firmaları listeliyoruz. Basılı davetiyenin yanında, katılım yanıtlarını toplamak için online davetiye de giderek yaygınlaşıyor.",
    dikkat: ["Adedi davetli listesine göre, aile başına bir davetiye hesabıyla belirleyin.", "Baskıdan önce isim, tarih, saat ve adres bilgilerini iki kez kontrol edin.", "Zarf, iç kart ve kurdele gibi kalemlerin dahil olup olmadığını sorun.", "Kargo veya teslim süresini dağıtım planınıza göre hesaplayın."],
    fiyat: ["Adet.", "Kâğıt ve baskı tekniği.", "Zarf ve aksesuar.", "Tasarım ve kişiselleştirme."],
    zaman: "Tasarım onayı ve baskı süresini hesaba katarak siparişi erken verin; dağıtım için de birkaç hafta pay bırakın.",
    sorular: ["Baskıdan önce son prova gönderiyor musunuz?", "Minimum sipariş adedi nedir?", "Teslim süresi ne kadar?"],
    sss: [
      { s: "Düğün davetiyesi kaç adet basılmalı?", c: "Genellikle kişi başına değil aile ya da hane başına bir davetiye hesaplanır. Kesin listenizi çıkardıktan sonra hatalar ve son dakika eklemeleri için küçük bir yedek payı ekleyin." },
      { s: "Online davetiye gönderilebilir mi?", c: "Evet. DüğünOS'ta ücretsiz düğün siteniz ve misafire özel davetiye bağlantılarıyla katılım yanıtı (LCV) toplayabilir, bağlantıları WhatsApp üzerinden paylaşabilirsiniz." },
    ],
    ilgili: ["nikah-sekeri", "dugun-pastasi", "organizasyon"],
  },

  "nikah-sekeri": {
    baslik: "Nikâh Şekeri",
    ozet: "{yer} bölgesinde nikâh şekeri, hediyelik ve kına-nişan ikramlıkları hazırlayan doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Gıda içeren ürünlerde üretim izni, son kullanma tarihi ve içerik bilgisini sorun.", "Kişiselleştirme (isim, tarih) için örnek isteyin.", "Teslim tarihini düğün gününe yakın planlayın."],
    fiyat: ["Adet.", "İçerik (çikolata, lokum, badem şekeri vb.).", "Ambalaj ve kişiselleştirme."],
    zaman: "Kişiselleştirilmiş ürünler üretim süresi gerektirir; siparişi davetli sayısı kesinleşince verin.",
    sorular: ["Minimum sipariş adedi nedir?", "Son kullanma tarihi ne kadar?", "Örnek ürün görebilir miyiz?"],
    sss: [{ s: "Nikâh şekeri kaç adet alınmalı?", c: "Genellikle davetli sayısına göre, kişi başı ya da aile başı hesaplanır. Davetli sayınızı kesinleştirip küçük bir yedek ekleyin." }],
    ilgili: ["davetiye", "dugun-pastasi", "nisan-organizasyonu", "kina-organizasyonu"],
  },

  "dugun-pastasi": {
    baslik: "Düğün Pastası",
    ozet: "{yer} bölgesinde düğün, nişan ve kına pastası yapan doğrulanmış pastaneleri ve butik pasta atölyelerini listeliyoruz.",
    dikkat: ["Tadım yapın; iç dolgu ve kreması seçin.", "Davetli sayısına göre dilim hesabını pastacıyla birlikte yapın.", "Pastanın mekâna teslimi, kurulumu ve saklama koşullarını sorun.", "Mekânın dışarıdan pasta kuralını önceden öğrenin."],
    fiyat: ["Kat ve dilim sayısı.", "Tasarım ve süsleme.", "İç malzeme.", "Teslim ve kurulum."],
    zaman: "Tasarımlı pastalar için siparişi düğünden önce verin; tadım randevusunu buna göre planlayın.",
    sorular: ["Tadım yapıyor musunuz?", "Mekâna teslim ve kurulum dahil mi?", "Kaç kişilik dilim çıkıyor?"],
    sss: [{ s: "Düğün pastası kaç kişilik olmalı?", c: "Pastanın tamamı ikram edilecekse davetli sayısına göre; yalnızca kesim için kullanılacaksa daha küçük bir gösteri pastası ile ek servis pastası tercih edilebilir. Pastacınızla dilim hesabını birlikte yapın." }],
    ilgili: ["catering", "nikah-sekeri", "dugun-salonlari", "kina-salonu"],
  },

  catering: {
    baslik: "Düğün Catering",
    ozet: "{yer} bölgesinde düğün, kına, nişan ve kır düğünü için yemek ve ikram hizmeti veren doğrulanmış catering firmalarını listeliyoruz. Mutfağı olmayan kır mekânları ve davet evlerinde doğru catering seçimi davetin başarısını belirler.",
    dikkat: ["Menü tadımı yapın.", "Servis personeli, tabak-çatal ve masa ekipmanının dahil olup olmadığını sorun.", "Mekânın mutfak, elektrik ve su altyapısını firmayla birlikte kontrol edin.", "Gıda üretim izinlerini ve alerjen bilgisini isteyin."],
    fiyat: ["Kişi başı menü.", "Servis şekli (açık büfe, servisli, kokteyl).", "Personel ve ekipman.", "Mekâna uzaklık."],
    zaman: "Davetli sayınız ve mekânınız belli olunca catering firmasını ayarlayın; kesin kişi sayısını düğünden kısa süre önce bildirmeniz istenir.",
    sorular: ["Tadım yapıyor musunuz?", "Personel ve ekipman fiyata dahil mi?", "Kesin kişi sayısını ne zamana kadar bildirmeliyiz?"],
    sss: [{ s: "Catering fiyatı nasıl hesaplanır?", c: "Çoğunlukla kişi başı menü üzerinden; servis şekli, personel ve ekipman ihtiyacı ile mekâna uzaklık eklenerek hesaplanır. Teklifleri aynı menü seviyesi ve aynı kişi sayısıyla karşılaştırın." }],
    ilgili: ["kir-dugunu", "davet-salonu", "dugun-pastasi", "organizasyon"],
  },

  "muzik-ve-eglence": {
    baslik: "Düğün Müziği, Orkestra ve DJ",
    ozet: "{yer} bölgesinde düğün orkestrası, DJ, kına ekibi ve canlı müzik hizmeti veren doğrulanmış işletmeleri listeliyoruz. Müzik, düğünün havasını belirleyen en önemli kalemlerden biridir; repertuvar ve sahne düzeni önceden konuşulmalıdır.",
    dikkat: ["Daha önceki bir düğünden video kaydı isteyin.", "Repertuvar, ilk dans şarkısı ve yöresel parçalar için liste hazırlayın.", "Ses sisteminin müzisyenden mi mekândan mı geleceğini netleştirin.", "Süreyi, molaları ve uzatma koşulunu yazılı alın."],
    fiyat: ["Ekip büyüklüğü.", "Süre.", "Ses-ışık ekipmanı.", "Gün ve sezon."],
    zaman: "Sevilen ekipler sezonda erken dolar; mekân ve tarih belli olunca müziği ayırın.",
    sorular: ["Kaç kişilik ekiple geliyorsunuz?", "Ses sistemi sizden mi?", "Özel şarkı isteklerimizi çalabiliyor musunuz?"],
    sss: [{ s: "Orkestra mı DJ mi?", c: "Canlı müzik özellikle geleneksel ve kalabalık düğünlerde coşku katar; DJ ise geniş repertuvar ve daha esnek bir akış sunar. Pek çok çift ikisini birlikte, bölümlere ayırarak tercih ediyor." }],
    ilgili: ["muzik-ve-orkestra", "dj", "ses-ve-isik-sistemleri", "kina-organizasyonu"],
  },

  "muzik-ve-orkestra": {
    baslik: "Düğün Orkestraları",
    ozet: "{yer} bölgesinde düğün, kına ve nişan için orkestra, canlı müzik ve yöresel müzik ekipleri listeleniyor. Doğru ekip; repertuvarı, sahne enerjisi ve zaman yönetimiyle gecenin akışını taşır.",
    dikkat: ["Canlı bir performans kaydı izleyin.", "Yöresel oyun havaları, ilk dans ve giriş müziği listesini önceden paylaşın.", "Ekip sayısı, süre ve molaları yazılı alın.", "Ses sistemi ve sahne ihtiyacını mekânla birlikte netleştirin."],
    fiyat: ["Müzisyen sayısı.", "Süre.", "Ses sistemi.", "Gün ve sezon."],
    zaman: "Orkestralar hafta sonları erken dolar; tarih belli olunca ayırın.",
    sorular: ["Kaç müzisyenle geliyorsunuz?", "Kaç saat çalıyorsunuz, mola var mı?", "Ses sistemi dahil mi?"],
    sss: [{ s: "Düğün orkestrası kaç saat çalar?", c: "Süre pakete göre değişir; molaların süreye dahil olup olmadığını ve uzatma koşulunu sözleşmede netleştirin." }],
    ilgili: ["dj", "ses-ve-isik-sistemleri", "kina-organizasyonu", "dugun-salonlari"],
  },

  dj: {
    baslik: "Düğün DJ'leri",
    ozet: "{yer} bölgesinde düğün, kına, nişan ve kır düğünü için DJ hizmeti veren doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Daha önceki bir etkinlikten kayıt isteyin.", "Çalınmasını istediğiniz ve istemediğiniz şarkı listesini paylaşın.", "Ses-ışık ekipmanının DJ'den mi mekândan mı geleceğini netleştirin."],
    fiyat: ["Süre.", "Ekipman.", "Gün ve sezon.", "Mekâna uzaklık."],
    zaman: "Tarih ve mekân belli olunca DJ'i ayırın; kır düğünlerinde elektrik ve ses sınırını önceden konuşun.",
    sorular: ["Ekipman dahil mi?", "Şarkı listemize uyuyor musunuz?", "Kaç saat çalıyorsunuz?"],
    sss: [{ s: "Düğün DJ'i ne yapar?", c: "Gecenin müziğini akışa göre yönetir; giriş, ilk dans, pasta kesimi gibi anların müziğini hazırlar ve çoğu zaman sunuculuk yapar. Ekipman ve süre kapsamını önceden netleştirin." }],
    ilgili: ["muzik-ve-orkestra", "ses-ve-isik-sistemleri", "kir-dugunu", "kina-salonu"],
  },

  "ulasim-ve-transfer": {
    baslik: "Gelin Arabası ve Transfer",
    ozet: "{yer} bölgesinde gelin arabası kiralama, süsleme ve misafir transferi hizmeti veren doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Aracın şoförlü olup olmadığını, süresini ve güzergâhı yazılı alın.", "Süslemenin fiyata dahil olup olmadığını sorun.", "Araç sigortası ve ruhsat bilgilerini kontrol edin.", "Misafir transferinde kişi sayısına uygun araç ve kalkış noktalarını planlayın."],
    fiyat: ["Araç modeli.", "Süre ve güzergâh.", "Süsleme.", "Şoför ve bekleme süresi."],
    zaman: "Klasik ve özel araçlar sınırlı sayıda olduğu için tarih belli olunca ayırın.",
    sorular: ["Şoför dahil mi?", "Kaç saatlik kullanım var?", "Süsleme fiyata dahil mi?"],
    sss: [{ s: "Gelin arabası kiralamada nelere dikkat edilmeli?", c: "Şoförlü kullanım, süre, güzergâh, süsleme ve bekleme koşullarını yazılı alın. Aracı düğünden önce görmek ve sigorta bilgisini kontrol etmek sürprizleri önler." }],
    ilgili: ["gelin-arabasi", "vip-transfer", "cicekci", "fotograf-ve-video"],
  },

  "gelin-arabasi": {
    baslik: "Gelin Arabası Kiralama",
    ozet: "{yer} bölgesinde gelin arabası kiralayan doğrulanmış işletmeleri listeliyoruz. Klasik araçlardan lüks modellere kadar farklı seçenekler, süre ve süsleme kapsamına göre birbirinden ayrılır.",
    dikkat: ["Aracı önceden görün ya da güncel fotoğraflarını isteyin.", "Şoförlü olup olmadığını, kullanım süresini ve güzergâhı yazılı alın.", "Süsleme (çiçek, kurdele) fiyata dahil mi, çiçekçinizle mi yapılacak, netleştirin.", "Dış çekim için ayrıca beklenecekse bekleme süresini sözleşmeye ekletin."],
    fiyat: ["Araç modeli ve yılı.", "Kullanım süresi.", "Süsleme.", "Güzergâh ve bekleme."],
    zaman: "Özel modeller sezonda erken dolar; tarih kesinleşince ayırın.",
    sorular: ["Şoför ve yakıt dahil mi?", "Kaç saat kullanım var, aşımda ne oluyor?", "Süslemeyi siz mi yapıyorsunuz?"],
    sss: [{ s: "Gelin arabası kaç saatliğine kiralanır?", c: "Genellikle gelin alma, dış çekim ve mekâna varışı kapsayan bir süre için kiralanır. Süre aşımı ve bekleme ücretini sözleşmede netleştirin." }],
    ilgili: ["vip-transfer", "cicekci", "fotograf-ve-video", "kuafor"],
  },

  "vip-transfer": {
    baslik: "Düğün Transfer Hizmeti",
    ozet: "{yer} bölgesinde düğün misafirleri için servis ve VIP transfer hizmeti veren doğrulanmış işletmeleri listeliyoruz. Özellikle şehir dışındaki kır düğünü ve otel mekânlarında misafir ulaşımını kolaylaştırır.",
    dikkat: ["Kişi sayısına uygun araç tipi ve sayısını planlayın.", "Kalkış noktaları ve dönüş saatlerini misafirlere önceden duyurun.", "Taşımacılık belgesi ve sigortayı kontrol edin."],
    fiyat: ["Araç sayısı ve tipi.", "Mesafe.", "Bekleme ve dönüş seferleri."],
    zaman: "Misafir sayısı netleşince transfer planını yapın.",
    sorular: ["Taşımacılık belgeniz var mı?", "Dönüş seferi nasıl planlanıyor?", "Bekleme ücreti var mı?"],
    sss: [{ s: "Düğün için misafir servisi gerekir mi?", c: "Mekân şehir merkezinden uzaksa ya da otopark sınırlıysa misafir servisi katılımı ve konforu artırır. Kalkış noktası ve saatini davetiyede belirtmek faydalıdır." }],
    ilgili: ["gelin-arabasi", "kir-dugunu", "otel-dugunu"],
  },

  "kuyumcu-ve-taki": {
    baslik: "Kuyumcular, Alyans ve Takı",
    ozet: "{yer} bölgesinde alyans, tektaş, nişan yüzüğü ve düğün takısı için doğrulanmış kuyumcuları listeliyoruz.",
    dikkat: ["Ayar ve gram bilgisini faturada açıkça görün; işçilik bedelini ayrıca sorun.", "Ölçü değişikliği ve yazı işlemenin ücretli olup olmadığını öğrenin.", "Değerli taşlarda sertifika isteyin.", "Değişim ve geri alım koşullarını önceden konuşun."],
    fiyat: ["Altın/platin ve ayar.", "Gram.", "İşçilik.", "Taş ve sertifika."],
    zaman: "Özel tasarım ve isim işleme için sipariş süresini hesaba katın.",
    sorular: ["Faturada ayar ve gram yazılıyor mu?", "İşçilik bedeli ne kadar?", "Ölçü değişikliği ücretli mi?"],
    sss: [{ s: "Alyans alırken nelere dikkat edilmeli?", c: "Ayar, gram ve işçilik bedelini ayrı ayrı görün, faturayı mutlaka alın. Günlük kullanımda rahatlık için yüzüğün genişliği ve iç yüzeyi de önemlidir." }],
    ilgili: ["alyans", "taki", "kuyumcu", "nisan-organizasyonu"],
  },

  kuyumcu: {
    baslik: "Kuyumcular",
    ozet: "{yer} bölgesinde düğün takısı, set ve hediyelik altın için doğrulanmış kuyumcuları listeliyoruz.",
    dikkat: ["Ayar, gram ve işçilik bedelini faturada ayrı görün.", "Geri alım koşullarını önceden sorun.", "Değerli taşlarda sertifika isteyin."],
    fiyat: ["Ayar ve gram.", "İşçilik.", "Taş ve sertifika."],
    zaman: "Set ve özel tasarım ürünler için sipariş süresini hesaba katın.",
    sorular: ["Faturada ayar ve gram yazılıyor mu?", "Geri alımda işçilik düşülüyor mu?", "Taşlar sertifikalı mı?"],
    sss: [{ s: "Düğün takısı alırken nelere dikkat edilir?", c: "Ayar ve gramın faturada yazılı olması, işçilik bedelinin ayrı belirtilmesi ve geri alım koşullarının bilinmesi en önemli noktalardır." }],
    ilgili: ["alyans", "taki"],
  },

  alyans: {
    baslik: "Alyans Modelleri",
    ozet: "{yer} bölgesinde alyans ve nişan yüzüğü için doğrulanmış kuyumcuları listeliyoruz. Alyans her gün takılacağı için estetik kadar rahatlık ve dayanıklılık da önemlidir.",
    dikkat: ["Ayar ve gramı faturada görün, işçilik bedelini ayrıca sorun.", "Yüzüğün genişliği ve iç yüzeyini (konfor kesim) deneyerek seçin.", "İsim ve tarih yazdırmanın ücreti ve süresini öğrenin.", "Ölçü değişikliğinin mümkün olup olmadığını sorun."],
    fiyat: ["Ayar ve gram.", "Model ve işçilik.", "Taş.", "Yazı ve kişiselleştirme."],
    zaman: "İsim işleme ve özel tasarım için sipariş süresini nişan veya nikâh tarihine göre planlayın.",
    sorular: ["Kaç ayar, kaç gram?", "İşçilik bedeli nedir?", "Yazı işleme ücretli mi, kaç günde hazır?"],
    sss: [{ s: "Alyans kaç ayar olmalı?", c: "Bu tercihe ve bütçeye bağlıdır. Ayar yükseldikçe altın oranı artar ama metal yumuşar; günlük kullanım için dayanıklılığı kuyumcunuzla birlikte değerlendirin." }],
    ilgili: ["kuyumcu", "taki", "nisan-salonu", "nisan-organizasyonu"],
  },

  taki: {
    baslik: "Düğün Takıları",
    ozet: "{yer} bölgesinde gelin takısı, set ve aksesuar için doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Gelinlik yakası ve saç modeliyle uyumlu takı seçin.", "Altın veya bijuteri tercihini bütçenize göre yapın.", "Faturayı ve değişim koşullarını alın."],
    fiyat: ["Malzeme.", "Model.", "İşçilik."],
    zaman: "Gelinlik ve saç modeli belli olduktan sonra takı seçimi yapmak uyumu kolaylaştırır.",
    sorular: ["Değişim yapılıyor mu?", "Faturada malzeme bilgisi yazıyor mu?"],
    sss: [{ s: "Gelin takısı nasıl seçilir?", c: "Gelinliğin yakası, duvak ve saç modeli belli olduktan sonra takı seçimi yapmak bütünlüğü sağlar. Provaya takıyı da götürmek iyi bir fikirdir." }],
    ilgili: ["alyans", "kuyumcu", "gelinlik"],
  },

  "balayi-ve-seyahat": {
    baslik: "Balayı",
    ozet: "{yer} çıkışlı balayı ve düğün sonrası seyahat için belgeli tur ve konaklama işletmelerini listeliyoruz. Balayı planında bütçe, vize ve sezon kadar iptal koşulları da önemlidir.",
    dikkat: ["Tur şirketinin TÜRSAB/Kültür ve Turizm Bakanlığı belge numarasını kontrol edin.", "Pasaport, vize ve sağlık gereksinimlerini rezervasyondan önce öğrenin.", "İptal ve değişiklik koşullarını, seyahat sigortasının kapsamını okuyun.", "Balayı çiftlerine özel oda veya ikram teklifi olup olmadığını sorun."],
    fiyat: ["Rota ve sezon.", "Konaklama türü.", "Ulaşım.", "Tur kapsamı."],
    zaman: "Vize gerektiren rotalarda başvuru süresini hesaba katarak planlamaya erken başlayın.",
    sorular: ["Belge numaranız nedir?", "İptal koşulları neler?", "Fiyata neler dahil?"],
    sss: [{ s: "Balayı ne zaman planlanmalı?", c: "Vize, izin ve sezon fiyatlarını hesaba katarak düğün tarihi belli olur olmaz planlamaya başlamak önerilir." }],
    ilgili: ["balayi", "villa-ve-otel"],
  },

  "ceyiz-ve-ev-tekstili": {
    baslik: "Çeyiz ve Ev Tekstili",
    ozet: "{yer} bölgesinde çeyiz, ev tekstili, mutfak gereçleri ve küçük ev aletleri satan doğrulanmış işletmeleri listeliyoruz. Ev kurarken önce evin ölçülerini ve ihtiyaç listesini çıkarmak gereksiz alışverişi önler.",
    dikkat: ["Evin ölçülerini alın; perde, halı ve nevresim seçimleri buna göre yapılır.", "Set ürünlerde parça listesini ve kumaş içeriğini kontrol edin.", "Teslimatı taşınma tarihinize göre planlayın.", "Garanti ve değişim koşullarını sorun."],
    fiyat: ["Ürün kalitesi ve kumaş.", "Set kapsamı.", "Teslimat ve kurulum."],
    zaman: "Ev belli olduktan sonra ölçülere göre alışverişe başlayın; teslimatları taşınma tarihine göre planlayın.",
    sorular: ["Setin parça listesi nedir?", "Teslimat ücretsiz mi?", "Değişim süresi ne kadar?"],
    sss: [{ s: "Çeyiz alışverişine nereden başlamalı?", c: "Önce evin ölçülerini ve oda oda ihtiyaç listesini çıkarın; temel ihtiyaçlarla başlayıp dekoratif ürünleri sona bırakmak bütçeyi korur." }],
    ilgili: ["mobilya", "beyaz-esya", "ev-tekstili"],
  },

  "mobilya-ve-dekorasyon": {
    baslik: "Mobilya ve Ev Dekorasyonu",
    ozet: "{yer} bölgesinde yeni evliler için mobilya, ev dekorasyonu ve iç mimarlık hizmeti veren doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Evin ve kapıların ölçülerini teslimattan önce firmayla paylaşın.", "Kurulum, montaj ve taşımanın dahil olup olmadığını sorun.", "Garanti süresini ve teslim tarihini faturada görün."],
    fiyat: ["Malzeme ve üretim.", "Takım kapsamı.", "Teslimat ve montaj."],
    zaman: "Sipariş üretimli mobilyalarda teslim süresini taşınma tarihine göre hesaplayın.",
    sorular: ["Teslim süresi ne kadar?", "Montaj dahil mi?", "Garanti kapsamı nedir?"],
    sss: [{ s: "Yeni ev için mobilya ne zaman alınmalı?", c: "Ev ve ölçüler kesinleşince; sipariş üretimli ürünlerde teslim süresini taşınma tarihinize göre hesaplayarak alışverişe başlayın." }],
    ilgili: ["mobilya", "ev-dekorasyonu", "beyaz-esya"],
  },

  "beyaz-esya-ve-elektronik": {
    baslik: "Beyaz Eşya",
    ozet: "{yer} bölgesinde yeni evliler için beyaz eşya ve elektronik satan doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Mutfak ve banyo ölçülerini alın; ankastre ürünlerde dolap ölçüsü önemlidir.", "Enerji sınıfını ve garanti kapsamını karşılaştırın.", "Teslimat ve montajın dahil olup olmadığını sorun."],
    fiyat: ["Marka ve model.", "Enerji sınıfı.", "Paket kampanyaları.", "Teslimat ve montaj."],
    zaman: "Teslimatı taşınma tarihine göre planlayın.",
    sorular: ["Montaj dahil mi?", "Garanti süresi ne kadar?", "Eski ürün değişimi var mı?"],
    sss: [{ s: "Beyaz eşya alırken nelere dikkat edilmeli?", c: "Ölçü, enerji sınıfı, garanti kapsamı ve montaj/teslimat koşulları temel karşılaştırma ölçütleridir." }],
    ilgili: ["mobilya", "ceyiz"],
  },

  "kiralama-ve-ikinci-el": {
    baslik: "Düğün Ürünü Kiralama ve İkinci El",
    ozet: "{yer} bölgesinde düğün ekipmanı kiralama ve ikinci el düğün ürünleri sunan doğrulanmış işletmeleri listeliyoruz.",
    dikkat: ["Ürünü teslim almadan önce kontrol edin ve fotoğraflayın.", "Hasar, temizlik ve geç iade koşullarını yazılı alın.", "Teslim ve iade saatlerini etkinlik planınıza göre belirleyin."],
    fiyat: ["Ürün türü.", "Kiralama süresi.", "Teslim ve kurulum."],
    zaman: "Etkinlik tarihi belli olunca kiralama rezervasyonu yapın.",
    sorular: ["Hasar durumunda ne oluyor?", "Teslim ve iade nasıl?", "Depozito var mı?"],
    sss: [{ s: "Düğün için neler kiralanabilir?", c: "Masa-sandalye, çadır, aydınlatma, süsleme ürünleri, ses sistemi ve kıyafet gibi pek çok ürün kiralanabilir. Teslim, hasar ve iade koşullarını yazılı alın." }],
    ilgili: ["kir-dugunu", "organizasyon", "ses-ve-isik-sistemleri"],
  },

  danismanlik: {
    baslik: "Evlilik Öncesi Danışmanlık",
    ozet: "{yer} bölgesinde evlilik öncesi danışmanlık hizmeti veren doğrulanmış uzmanları listeliyoruz.",
    dikkat: ["Uzmanın mesleki unvanını ve belgelerini sorun.", "Seans sayısı ve süresini önceden konuşun.", "Online ya da yüz yüze seçeneklerini değerlendirin."],
    fiyat: ["Seans süresi ve sayısı.", "Uzmanlık alanı.", "Online veya yüz yüze."],
    zaman: "Düğün hazırlıklarının yoğunlaşmadan önce başlamak daha verimli olabilir.",
    sorular: ["Mesleki unvanınız ve belgeleriniz nedir?", "Kaç seans öneriyorsunuz?", "Online görüşme yapıyor musunuz?"],
    sss: [{ s: "Evlilik öncesi danışmanlık ne işe yarar?", c: "Çiftlerin beklentilerini, iletişim biçimlerini ve ortak kararlarını uzman eşliğinde konuşmasına yardımcı olur. Uzmanın mesleki unvanını ve belgelerini mutlaka kontrol edin." }],
    ilgili: [],
  },
};
