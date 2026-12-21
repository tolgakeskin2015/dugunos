import type { KategoriModelleri } from "./tipler";

/** Alyans, nişan yüzüğü, takı, gelin saçı ve makyaj model rehberleri. */
export const TAKI_GUZELLIK: KategoriModelleri[] = [
  {
    kategori: "alyans",
    baslik: "Alyans Modelleri",
    kisa: "alyans modelleri",
    ozet:
      "Alyans her gün takılacağı için modelin hem göze hem ele uyması gerekir. Bu rehber alyans modellerini yüzey, renk ve taş tercihine göre anlatır; ölçü, ayar ve bakım konusunda neye dikkat edeceğinizi gösterir.",
    gruplar: [
      {
        baslik: "Yüzey ve form",
        modeller: [
          { slug: "duz-alyans", ad: "Düz ve Klasik Alyans", ozet: "Parlak yüzeyli, yuvarlak ya da hafif bombeli klasik alyanslardır. Zamansızdır, her ele uyar ve bakımı kolaydır.", uygun: ["Sade ve zamansız bir model isteyen çiftler", "Her gün takılacak rahat bir yüzük arayanlar"], ipucu: ["İç yüzeyi bombeli konfor modeller parmağa daha rahat oturur.", "İçine isim ve tarih yazdırılıp yazdırılamayacağını sorun."], rehber: "alyans-modelleri" },
          { slug: "mat-alyans", ad: "Mat ve Fırçalı Alyans", ozet: "Kumlama ya da fırça işlemli yüzeyler modern ve sade bir görünüm verir; küçük çizikleri parlak yüzeye göre daha az belli eder.", uygun: ["Modern tarz", "Elleriyle çok çalışan kişiler"], ipucu: ["Mat yüzeyin zamanla yenilenmesi gerekebilir; kuyumcuya bu hizmeti sorun."], rehber: "alyans-modelleri" },
          { slug: "desenli-alyans", ad: "Desenli ve İşlemeli Alyans", ozet: "Kesme, burgu, çizgi ya da örgü desenleriyle kişiselleştirilmiş alyanslardır. Çiftin ortak bir motif seçmesine imkân verir.", uygun: ["Farklı ve kişisel bir model isteyen çiftler"], ipucu: ["Derin desenlerin temizliği daha çok özen ister.", "Ölçü değişikliğinin deseni bozup bozmayacağını önceden sorun."], rehber: "kisiye-ozel-yuzuk-tasarimi" },
          { slug: "tasli-alyans", ad: "Taşlı Alyans", ozet: "Yüzeye gömülü küçük taşlar ya da tek sıra taş dizisiyle hazırlanır. Nişan yüzüğüyle birlikte takılacak modellerde sık tercih edilir.", uygun: ["Tek taş ile birlikte takmak isteyenler", "Işıltılı bir model arayanlar"], ipucu: ["Taşların gömme mi tırnaklı mı olduğuna bakın; gömme taşlar günlük kullanımda daha güvenlidir.", "Taşların sertifika bilgisini isteyin."], rehber: "alyans-secimi-rehberi" },
        ],
      },
      {
        baslik: "Renk ve maden",
        modeller: [
          { slug: "sari-altin", ad: "Sarı Altın Alyans", ozet: "Geleneksel ve sıcak tonlu alyanslardır. Ayar yükseldikçe renk koyulaşır, madenin yumuşaklığı artar. Aile yadigârı takılar ve geleneksel bileziklerle uyumlu bir bütünlük kurar.", uygun: ["Klasik tercih yapan çiftler", "Sıcak ten tonları"], ipucu: ["Ayar ve gram bilgisini faturada görün; işçilik bedelini ayrıca sorun."], rehber: "beyaz-altin-mi-sari-altin-mi" },
          { slug: "beyaz-altin", ad: "Beyaz Altın Alyans", ozet: "Rodyum kaplamayla parlak beyaz bir görünüm kazanan altın alyanslardır. Taşlı modellerle güzel bir uyum yakalar.", uygun: ["Modern ve soğuk tonlu bir görünüm isteyenler", "Pırlanta tek taşla birlikte takacaklar"], ipucu: ["Rodyum kaplama zamanla yenilenebilir; bu hizmetin koşullarını sorun."], rehber: "beyaz-altin-mi-sari-altin-mi" },
          { slug: "rose-altin", ad: "Rose (Pembe) Altın Alyans", ozet: "Bakır karışımıyla pembe bir ton kazanan, romantik ve modern alyanslardır. Sarı ve beyaz altınla birlikte kombinlenebildiği için çiftlerin farklı renkler seçmesine de imkân tanır.", uygun: ["Romantik tarz", "Farklı bir renk arayan çiftler"], ipucu: ["Gelin ve damadın aynı tonu sevdiğinden emin olun; iki farklı renk de birlikte uyumlu durabilir."], rehber: "alyans-modelleri" },
          { slug: "platin", ad: "Platin Alyans", ozet: "Doğal beyaz rengi, yoğunluğu ve dayanıklılığıyla bilinen bir madendir. Kaplama gerektirmez. Hassas ciltlerde tercih edilebilir; ağırlığı ve sağlamlığıyla uzun yıllar formunu korur.", uygun: ["Uzun ömürlü ve kaplamasız beyaz bir yüzük isteyenler"], ipucu: ["Ölçü değişikliği ve onarım için platin işleyen bir atölye gerekir; bunu sorun."], rehber: "platin-alyans" },
        ],
      },
    ],
    sss: [
      { s: "Alyans hangi ele takılır?", c: "Türkiye'de alyans genellikle sağ ele takılır ve nikâhta sol ele geçirilir; bu bir gelenektir, kural değildir." },
      { s: "Alyans ölçüsü nasıl öğrenilir?", c: "En doğru ölçüyü kuyumcuda ölçü halkalarıyla, günün ilerleyen saatlerinde aldırabilirsiniz; parmaklar sabah ve akşam farklı olabilir." },
    ],
  },
  {
    kategori: "kuyumcu",
    baslik: "Nişan Yüzüğü Modelleri",
    kisa: "nişan yüzüğü modelleri",
    ozet:
      "Nişan yüzüğü ve tek taş seçerken taşın kesimi, yuvası ve maden rengi birlikte düşünülür. Bu rehber en bilinen yüzük modellerini ve hangi ele, hangi tarza yakıştıklarını anlatır.",
    gruplar: [
      {
        baslik: "Yüzük modelleri",
        modeller: [
          { slug: "tek-tas", ad: "Tek Taş Yüzük", ozet: "Ortada tek bir taşın öne çıktığı klasik nişan yüzüğüdür. Taşın kesimi ve yuvası modelin karakterini belirler. Sade alyanslarla birlikte takıldığında zamansız ve dengeli bir ikili oluşturur.", uygun: ["Klasik ve zamansız bir yüzük isteyenler", "Alyansla birlikte takmak isteyenler"], ipucu: ["Taşın sertifikasını ve özelliklerini yazılı alın.", "Tırnak sayısının taşın güvenliğini etkilediğini unutmayın."], rehber: "tek-tas-yuzuk-secimi" },
          { slug: "bes-tas", ad: "Beş Taş ve Sıra Taş Yüzük", ozet: "Aynı hizada dizilmiş taşlardan oluşan yüzüklerdir; ışıltısı geniş bir yüzeye yayılır. Hem tek başına hem de alyansla birlikte takılabilir; taşların dizilişi parmağı ince ve uzun gösterir.", uygun: ["Daha ışıltılı bir model isteyenler", "Alyans yerine tek yüzük takmayı düşünenler"], ipucu: ["Taşların aynı renk ve berraklıkta olup olmadığını sorun."], rehber: "tek-tas-yuzuk-secimi" },
          { slug: "halo", ad: "Halo (Çevresi Taşlı) Yüzük", ozet: "Ortadaki taşın etrafını küçük taşlardan bir çerçevenin sardığı modeldir. Merkez taşı daha büyük ve parlak gösterir.", uygun: ["Gösterişli bir model isteyenler", "Vintage ve romantik tarz"], ipucu: ["Küçük taşların sağlamlığını kuyumcuyla birlikte inceleyin."], rehber: "kisiye-ozel-yuzuk-tasarimi" },
          { slug: "renkli-tasli", ad: "Renkli Taşlı Yüzük", ozet: "Safir, zümrüt, yakut gibi renkli taşlarla hazırlanan yüzükler kişisel ve farklı bir seçenek sunar. Taşın rengi çiftin hikâyesine, doğum taşına ya da düğünün renk paletine göre seçilebilir.", uygun: ["Farklı bir renk ve anlam arayan çiftler"], ipucu: ["Renkli taşların sertliği farklıdır; günlük kullanıma uygunluğunu sorun."], rehber: "renkli-tasli-nisan-yuzugu" },
        ],
      },
    ],
    sss: [
      { s: "Tek taş yüzük alırken nelere bakılır?", c: "Taşın kesimi, rengi, berraklığı ve ağırlığı; yuvanın sağlamlığı ve sertifika bilgisi birlikte değerlendirilir. Değişim ve geri alım koşullarını da önceden sorun." },
    ],
  },
  {
    kategori: "kuafor",
    baslik: "Gelin Saçı Modelleri",
    kisa: "gelin saçı modelleri",
    ozet:
      "Gelin saçı; gelinliğin yakası, duvak, saç uzunluğu ve düğünün süresiyle birlikte seçilir. Bu rehber topuzdan açık dalgalara kadar gelin saçı modellerini, hangi gelinliğe yakıştıklarını ve deneme saçında nelere bakmanız gerektiğini anlatır.",
    gruplar: [
      {
        baslik: "Saç modelleri",
        modeller: [
          { slug: "topuz", ad: "Gelin Topuzu", ozet: "Ense ya da tepe hizasında toplanan, sade ya da dağınık yorumlanabilen klasik modeldir. Duvakla en kolay uyum sağlayan saçtır.", uygun: ["Straplez, kayık ve dik yakalı gelinlikler", "Uzun ve yoğun geçecek düğünler", "Sıcak havalar"], ipucu: ["Duvağın nereye takılacağını kuaföre deneme saçında söyleyin.", "Uzun gece için sabitleme tokalarının rahatsız etmediğini kontrol edin."], rehber: "gelin-topuzu-modelleri" },
          { slug: "yarim-toplama", ad: "Yarım Toplama", ozet: "Ön kısmın toplanıp arkasının dalgalı bırakıldığı modeldir. Hem romantik hem pratik bir seçenektir. Yüzü açık tutarken saçın uzunluğunu ve dalgalarını da gösterir; duvakla da uyumludur.", uygun: ["Romantik ve bohem gelinlikler", "Yüzünü açık, saçını görünür bırakmak isteyenler"], ipucu: ["Dalgaların gece sonuna kadar kalması için saçınızın yapısını kuaförle konuşun."], rehber: "gelin-saci-modelleri" },
          { slug: "acik-dalgali", ad: "Açık Dalgalı Saç", ozet: "Tamamen açık bırakılan, yumuşak dalgalarla şekillendirilen saçtır. Doğal ve rahat bir görünüm verir. Saçın hacmini ve parlaklığını öne çıkarır; çiçek taç ya da zarif tokalarla tamamlanabilir.", uygun: ["Bohem ve kır düğünleri", "Uzun ve gür saçlı gelinler"], ipucu: ["Rüzgârlı açık hava düğünlerinde yedek toka ve sprey bulundurun."], rehber: "gelin-saci-modelleri" },
          { slug: "orgulu", ad: "Örgülü Gelin Saçı", ozet: "Balıksırtı, taç örgü ya da yan örgülerle hazırlanan modeller hem zarif hem dayanıklıdır. Rüzgârlı açık hava düğünlerinde ve uzun dans gecelerinde dağılmaya karşı en dirençli modellerden biridir.", uygun: ["Kır, sahil ve bohem düğünler", "Hareketli ve uzun geceler"], ipucu: ["Çiçek taç ya da küçük çiçeklerle tamamlanabilir."], rehber: "gelin-saci-modelleri" },
          { slug: "kisa-sac", ad: "Kısa Saç Gelin Modelleri", ozet: "Kısa saçta su dalgası, yana taranmış şık modeller ve taç ya da tarak aksesuarlarıyla etkileyici sonuçlar alınır.", uygun: ["Kısa ve küt saçlı gelinler", "Modern ve vintage tarz"], ipucu: ["Kaynak ya da postiş düşünüyorsanız deneme saçında birlikte deneyin."], rehber: "kisa-sac-gelin-modelleri" },
          { slug: "tesettur-gelin-basi", ad: "Tesettür Gelin Başı", ozet: "Bone, başörtüsü, duvak ve taç uyumuyla hazırlanan gelin başıdır. Gelinliğin yakası ve kol detayıyla birlikte tasarlanır.", uygun: ["Tesettürlü gelinler"], ipucu: ["Başörtüsünün kumaşını gelinlik provasında birlikte deneyin.", "Taç ve iğnelerin gece boyu rahatsız etmemesine dikkat edin."], rehber: "tesettur-gelin-basi" },
        ],
      },
    ],
    sss: [
      { s: "Deneme saçı gerekli mi?", c: "Evet; deneme saçı hem modelin size yakışıp yakışmadığını görmenizi hem de kuaförün duvak ve aksesuarları nasıl yerleştireceğini planlamasını sağlar." },
      { s: "Gelin saçı modeli gelinliğe göre mi seçilir?", c: "Çoğunlukla evet. Yaka, sırt dekoltesi ve duvak; saçın toplu mu açık mı olacağını büyük ölçüde belirler." },
    ],
  },
  {
    kategori: "makyaj",
    baslik: "Gelin Makyajı Modelleri",
    kisa: "gelin makyajı modelleri",
    ozet:
      "Gelin makyajı ten rengi, düğünün saati, ışık ve fotoğraf çekimiyle birlikte planlanır. Bu rehber doğal makyajdan belirgin göz makyajına kadar gelin makyajı stillerini ve deneme makyajında nelere bakmanız gerektiğini anlatır.",
    gruplar: [
      {
        baslik: "Makyaj stilleri",
        modeller: [
          { slug: "dogal", ad: "Doğal (Nude) Gelin Makyajı", ozet: "Tenin kendi tonunu ortaya çıkaran, hafif ve aydınlık bir makyajdır. Gündüz düğünlerinde ve sade gelinliklerde öne çıkar.", uygun: ["Gündüz ve kır düğünleri", "Ağır makyajı sevmeyen gelinler"], ipucu: ["Doğal görünse de fotoğraf için kalıcılık ve hafif belirginlik gerekir; deneme makyajında fotoğraf çekin."], rehber: "dogal-gelin-makyaji" },
          { slug: "belirgin-goz", ad: "Belirgin Göz Makyajı", ozet: "Dumanlı ya da renkli göz makyajıyla bakışları öne çıkaran, akşam düğünlerine uygun bir stildir. Fotoğraflarda bakışları derinleştirir ve akşam ışığında yüzün kaybolmasını önler.", uygun: ["Akşam düğünleri", "Gözlerini öne çıkarmak isteyen gelinler"], ipucu: ["Belirgin gözde dudak tonu daha yumuşak tutulursa denge kurulur."], rehber: "belirgin-goz-gelin-makyaji" },
          { slug: "parlak-ten", ad: "Işıltılı ve Parlak Ten", ozet: "Aydınlatıcılarla ışıl ışıl bir ten görünümü hedefleyen makyajdır. Gündüz ışığında ve dış çekimlerde tene canlılık katar; doğru ürünlerle uzun süre taze bir görünüm verir.", uygun: ["Yaz düğünleri", "Genç ve taze bir görünüm isteyenler"], ipucu: ["Flaşlı çekimlerde fazla parlaklık yağlı görünebilir; matlaştırıcıyla dengeleyin."], rehber: "yaz-dugununde-gelin-makyaji" },
          { slug: "kina-makyaji", ad: "Kına ve Nişan Makyajı", ozet: "Kına ve nişan gecesine özel, genellikle gelin makyajından daha renkli ve iddialı yorumlanan makyajdır. Kına kıyafetinin canlı renkleriyle dengeli bir görünüm yakalar ve gece boyu dayanması için hazırlanır.", uygun: ["Kına gecesi ve nişan"], ipucu: ["Kına gecesinde ağlama ve dans için suya dayanıklı ürünler isteyin."], rehber: "kina-gecesi-makyaj-ve-sac" },
          { slug: "olgun-gelin", ad: "Olgun Gelin Makyajı", ozet: "Teni yormayan, hafif dokulu ürünlerle yapılan ve yüz hatlarını yumuşakça öne çıkaran makyajdır. Cildin doğal ışıltısını korur, yorgun görünümü azaltır ve fotoğraflarda taze bir ifade bırakır.", uygun: ["Olgun gelinler", "Gelin ve damat anneleri"], ipucu: ["Pudrayı az kullanmak, ince çizgilerin belirginleşmesini önler."], rehber: "olgun-gelin-makyaji" },
        ],
      },
    ],
    sss: [
      { s: "Deneme makyajı ne zaman yapılmalı?", c: "Gelinlik ve saç modeli belli olduktan sonra yapılması en verimlisidir; böylece makyaj bütün görünüme göre ayarlanır." },
      { s: "Gelin makyajı ne kadar dayanır?", c: "Kalıcılık; cildin hazırlanmasına, kullanılan ürünlere ve havaya bağlıdır. Makyajcıdan gün içinde rötuş için küçük bir set hazırlamasını isteyebilirsiniz." },
    ],
  },
];
