import type { KategoriModelleri } from "./tipler";

/** Davetiye, nikâh şekeri, pasta, catering, çiçek, fotoğraf, video, müzik, organizasyon, gelin arabası ve mekân türleri. */
export const HIZMET_MODELLERI: KategoriModelleri[] = [
  {
    kategori: "davetiye",
    baslik: "Davetiye Modelleri",
    kisa: "davetiye modelleri",
    ozet: "Davetiye, misafirlerin düğününüzle ilk tanıştığı yerdir. Bu rehber klasik, modern, kutulu ve dijital davetiye modellerini; hangi düğün tarzına yakıştıklarını ve baskı öncesi nelere dikkat edileceğini anlatır.",
    gruplar: [
      {
        baslik: "Davetiye türleri",
        modeller: [
          { slug: "klasik", ad: "Klasik Davetiye", ozet: "Kabartma, varak ya da yaldızlı detaylarla hazırlanan, zarflı ve resmî davetiyelerdir. Zamansız görünümü sayesinde farklı kuşaklardan misafirlerin beğenisini kolayca kazanır.", uygun: ["Salon ve otel düğünleri", "Aile büyüklerinin ağırlıkta olduğu davetler"], ipucu: ["Baskıdan önce isim, tarih ve adresi iki kişi ayrı ayrı kontrol etsin."], rehber: "davetiye-modelleri", stil: "klasik" },
          { slug: "modern-minimal", ad: "Modern ve Minimal Davetiye", ozet: "Sade tipografi, bol boşluk ve tek renkle tasarlanan davetiyelerdir. Zamansız görünümü sayesinde dijital davetiye ve menü kartlarıyla da kolayca bütünlük kurar.", uygun: ["Şehir, teras ve nikâh davetleri", "Minimalist tarz"], ipucu: ["Kâğıt kalitesi sade tasarımın en önemli parçasıdır; numune isteyin."], rehber: "davetiye-modelleri", stil: "minimalist" },
          { slug: "kutulu", ad: "Kutulu ve Özel Davetiye", ozet: "Kutu, mühür, kurdele ya da küçük bir hediye ile hazırlanan davetiyelerdir; çoğunlukla yakın çevreye gönderilir.", uygun: ["Yakın aile ve arkadaşlar", "Lüks ve görkemli düğünler"], ipucu: ["Kargo ve elden dağıtım için kutunun dayanıklılığını sorun."], rehber: "davetiye-rehberi", stil: "luks" },
          { slug: "rustik", ad: "Kraft ve Rustik Davetiye", ozet: "Kraft kâğıt, kurutulmuş çiçek ve sicim detaylarıyla hazırlanan doğal görünümlü davetiyelerdir. Kır, bağ ve bohem düğünlerin doğal havasını misafirlere davetiyeden itibaren hissettirir.", uygun: ["Kır, bağ ve bohem düğünler"], ipucu: ["Doğal malzemeler zarf içinde ezilebilir; paketlemeyi sorun."], rehber: "rustik-dugun-temasi", stil: "rustik" },
          { slug: "dijital", ad: "Dijital Davetiye", ozet: "WhatsApp ya da e-posta ile paylaşılan, katılım yanıtı toplayabilen davetiyelerdir. Basılı davetiyeyi tamamlar ya da yerine geçer.", uygun: ["Uzaktaki misafirler", "Kâğıt kullanımını azaltmak isteyen çiftler"], ipucu: ["DüğünOS'ta ücretsiz davetiye tasarlayıp misafirlerinize kişisel bağlantı gönderebilirsiniz."], rehber: "dijital-davetiye" },
        ],
      },
    ],
    sss: [
      { s: "Davetiye ne zaman gönderilir?", c: "Misafirlerin plan yapabilmesi için düğünden birkaç hafta önce, şehir dışından gelecekler için daha erken gönderilmesi önerilir." },
      { s: "Kaç davetiye bastırmalıyım?", c: "Davetiye kişi başına değil hane başına hesaplanır; yedek olarak birkaç fazla bastırmak dağıtımda yaşanacak eksikleri kapatır." },
    ],
  },
  {
    kategori: "nikah-sekeri",
    baslik: "Nikâh Şekeri Modelleri",
    kisa: "nikâh şekeri modelleri",
    ozet: "Nikâh şekeri, misafirlere teşekkür etmenin küçük ama akılda kalan bir yoludur. Bu rehber klasik şekerlerden tohum kartlarına kadar nikâh şekeri türlerini ve seçerken nelere dikkat edileceğini anlatır.",
    gruplar: [
      {
        baslik: "Nikâh şekeri türleri",
        modeller: [
          { slug: "klasik-seker", ad: "Klasik Şeker ve Badem Şekeri", ozet: "Tül, kutu ya da kese içinde sunulan geleneksel nikâh şekerleridir. Kalabalık davetlerde kolay dağıtılır ve kutu ya da etiket üzerindeki küçük kişisel detaylarla özelleşir.", uygun: ["Geleneksel düğünler", "Kalabalık davetler"], ipucu: ["Kutu ya da etiket üzerine isim ve tarih baskısının süresini sorun."], rehber: "nikah-sekeri-fikirleri" },
          { slug: "lokum-cikolata", ad: "Lokum ve Çikolata", ozet: "Özel kutularda lokum, madlen ya da çikolata ikramıdır. Geleneksel tatlı ikramını özel kutu, etiket ve kurdeleyle birleştirir; misafirler tarafından çoğunlukla hemen tüketilir ve israf az olur.", uygun: ["Kış düğünleri", "Tatlı ikramı sevenler"], ipucu: ["Yaz düğünlerinde çikolatanın erimemesi için saklama koşullarını sorun."], rehber: "nikah-sekeri-fikirleri" },
          { slug: "kolonya-sabun", ad: "Kolonya ve Doğal Sabun", ozet: "Küçük şişe kolonya ya da el yapımı sabun, kullanılabilir bir hatıra olarak sık tercih edilir. Misafirlerin evinde uzun süre kullanılabildiği için düğününüzü hatırlatan pratik bir hediyedir.", uygun: ["Kullanışlı bir hediye isteyen çiftler"], ipucu: ["Kokuyu numune üzerinden seçin."], rehber: "nikah-sekeri-fikirleri" },
          { slug: "tohum-bitki", ad: "Tohum, Sukulent ve Bitki", ozet: "Ekilebilir tohum kartları ya da küçük saksı bitkiler, sürdürülebilir bir hatıra sunar. Misafirin evinde büyüyen bir hatıra bırakır; doğa temalı ve kır düğünleriyle güzel bir uyum yakalar.", uygun: ["Doğa temalı ve kır düğünleri"], ipucu: ["Canlı bitkilerde teslim tarihini düğüne yakın planlayın."], rehber: "nikah-sekeri-fikirleri" },
          { slug: "bagis", ad: "Şeker Yerine Bağış", ozet: "Nikâh şekeri bütçesi bir derneğe bağışlanır, misafirlere küçük bir kartla bildirilir. Misafirlere düğününüzün anlamlı bir iyilikle anıldığını gösterir ve şeker israfını önler.", uygun: ["Anlamlı bir hatıra isteyen çiftler"], ipucu: ["Bağış yapılacak kuruluşun resmî makbuz verdiğinden emin olun."], rehber: "nikah-sekeri-yerine-bagis" },
        ],
      },
    ],
    sss: [{ s: "Kaç adet nikâh şekeri gerekir?", c: "Genellikle aile ya da hane başına bir adet hesaplanır; yedek olarak birkaç fazla sipariş vermek dağıtım sırasında rahatlık sağlar." }],
  },
  {
    kategori: "dugun-pastasi",
    baslik: "Düğün Pastası Modelleri",
    kisa: "düğün pastası modelleri",
    ozet: "Düğün pastası; düğünün tarzı, misafir sayısı ve mevsimle birlikte seçilir. Bu rehber katlı pastalardan naked cake ve tatlı masasına kadar düğün pastası türlerini anlatır.",
    gruplar: [
      {
        baslik: "Pasta türleri",
        modeller: [
          { slug: "katli", ad: "Katlı Düğün Pastası", ozet: "Üst üste yerleştirilmiş katlardan oluşan klasik düğün pastasıdır. Kesim anında görkemli bir görüntü verir. Kat sayısı misafir sayısına ve düğünün görkemine göre ayarlanır; süsleme ile temaya uyarlanır.", uygun: ["Salon ve otel düğünleri", "Klasik ve görkemli tarz"], ipucu: ["Gösteri katlarıyla ikram edilecek pastanın ayrı hazırlanıp hazırlanmadığını sorun."], rehber: "dugun-pastasi-secimi" },
          { slug: "naked-cake", ad: "Naked Cake (Açık Kek Pasta)", ozet: "Kenarları kaplanmamış, kek katmanları görünen sade pastalardır; çiçek ve meyveyle süslenir. Doğal ve hafif görünümü kır, bohem ve rustik düğünlerin atmosferini tamamlar.", uygun: ["Kır, bohem ve rustik düğünler"], ipucu: ["Açık havada kurumaması için servis saatine yakın kurulmasını isteyin."], rehber: "dugun-pastasi-alternatifleri", stil: "rustik" },
          { slug: "seker-hamuru", ad: "Şeker Hamurlu Pasta", ozet: "Pürüzsüz yüzeyi ve şekilli süslemeleriyle özel tasarımlara imkân veren pastalardır. Düğünün renk paletine, temasına ya da davetiye motiflerine göre kişiselleştirilebilir.", uygun: ["Temalı düğünler", "Özel figür ve detay isteyenler"], ipucu: ["Sıcakta dayanıklılığını ve tadını tadımda deneyin."], rehber: "dugun-pastasi-secimi" },
          { slug: "krema", ad: "Kremalı ve Butter Cream Pasta", ozet: "Yumuşak dokulu krema kaplamalı pastalardır; tadı ön planda tutanların tercihidir. Sade ya da çiçekli süslemelerle zarif bir görünüm verir; tadı ve dokusu misafirlerin hatırında kalır.", uygun: ["Kapalı salon düğünleri", "Tada önem veren çiftler"], ipucu: ["Sıcak havada kremanın kıvamını korumak için soğutma koşullarını sorun."], rehber: "dugun-pastasi-secimi" },
          { slug: "tatli-masasi", ad: "Mini Pasta ve Tatlı Masası", ozet: "Tek büyük pasta yerine kişilik mini tatlılar, kurabiyeler ve küçük bir kesim pastasından oluşan masadır. Misafirlere çeşit sunar ve fotoğraflarda renkli bir köşe yaratır.", uygun: ["Kokteyl ve kır düğünleri", "Çeşit sunmak isteyenler"], ipucu: ["Servis edilecek misafir sayısını firmayla netleştirin."], rehber: "dugun-pastasi-alternatifleri" },
        ],
      },
    ],
    sss: [{ s: "Pasta tadımı yapılmalı mı?", c: "Evet; tadım hem lezzeti hem de katlar arasındaki aroma seçimini netleştirir. Tadım için ücret alınıp alınmadığını önceden sorun." }],
  },
  {
    kategori: "catering",
    baslik: "Düğün Yemeği ve Servis Türleri",
    kisa: "servis türleri",
    ozet: "Düğün yemeği yalnızca menüden ibaret değildir; servisin biçimi de davetin akışını belirler. Bu rehber oturmalı yemek, açık büfe, kokteyl ve istasyon servislerini anlatır.",
    gruplar: [
      {
        baslik: "Servis türleri",
        modeller: [
          { slug: "oturmali-yemek", ad: "Oturmalı (Servisli) Yemek", ozet: "Misafirlere masalarında tabak tabak servis yapılan, en resmî yemek düzenidir. Akış belirli olduğu için konuşma, dans ve pasta kesimi gibi programın zamanlaması kolaylaşır.", uygun: ["Salon ve otel düğünleri", "Programı belli, resmî davetler"], ipucu: ["Servis personeli sayısını ve masa başına düşen garsonu sorun."], rehber: "dugun-yemegi-menusu" },
          { slug: "acik-bufe", ad: "Açık Büfe", ozet: "Misafirlerin seçerek yemek aldığı, çeşidin bol olduğu servis türüdür. Misafirler kendi damak tadına göre seçim yapabildiği için farklı beslenme ihtiyaçlarına kolayca hitap eder.", uygun: ["Kır ve bahçe düğünleri", "Farklı damak tadına hitap etmek isteyenler"], ipucu: ["Büfe önünde sıra oluşmaması için istasyon sayısını konuşun."], rehber: "catering-secimi" },
          { slug: "kokteyl", ad: "Kokteyl Menüsü", ozet: "Ayakta yenebilen küçük lokmalar ve içeceklerle yapılan hafif ikramdır. Misafirlerin ayakta dolaşıp sohbet etmesini kolaylaştırır; nikâh sonrası kısa kutlamalarda sık tercih edilir.", uygun: ["Nikâh sonrası davetler", "Kısa ve samimi kutlamalar"], ipucu: ["Kişi başı lokma çeşidini ve servis süresini netleştirin."], rehber: "kokteyl-dugun" },
          { slug: "istasyon", ad: "Yemek İstasyonları", ozet: "Izgara, makarna, meze ya da tatlı gibi temalı istasyonlarda canlı hazırlanan yemeklerdir. Misafirlere hem yemek hem de keyifli bir deneyim sunar; farklı mutfakları aynı davette buluşturur.", uygun: ["Modern ve eğlenceli davetler"], ipucu: ["Her istasyonun kaç kişiye hizmet verdiğini sorun."], rehber: "catering-secimi" },
        ],
      },
    ],
    sss: [{ s: "Menü tadımı neden önemli?", c: "Tadım, menüdeki yemeklerin lezzetini, porsiyonu ve sunumu görmeyi sağlar; özel beslenme ihtiyaçlarını da bu aşamada konuşabilirsiniz." }],
  },
  {
    kategori: "cicekci",
    baslik: "Gelin Buketi Modelleri",
    kisa: "gelin buketi modelleri",
    ozet: "Gelin buketi gelinliğin siluetini ve düğünün tarzını tamamlar. Bu rehber buket biçimlerini ve en bilinen çiçek seçeneklerini anlatır.",
    gruplar: [
      {
        baslik: "Buket biçimleri",
        modeller: [
          { slug: "yuvarlak", ad: "Yuvarlak Buket", ozet: "Çiçeklerin sıkıca bir araya getirildiği, toparlak ve klasik buket biçimidir. Taşıması kolaydır ve fotoğraflarda düzgün, dengeli bir görünüm verir.", uygun: ["Prenses ve A kesim gelinlikler", "Klasik düğünler"], ipucu: ["Gül, şakayık ve ortanca bu biçimde sık kullanılır."], rehber: "gelin-buketi-secimi", stil: "klasik" },
          { slug: "selale", ad: "Şelale Buket", ozet: "Çiçeklerin aşağı doğru döküldüğü uzun buket biçimidir; görkemli bir etki yaratır. Uzun siluetli gelinliklerle güçlü bir dikey çizgi oluşturur ve törene görkem katar.", uygun: ["Uzun boylu gelinler", "Balık ve kuyruklu gelinlikler"], ipucu: ["Ağırlığı nedeniyle uzun süre taşımayı provada deneyin."], rehber: "gelin-buketi-secimi", stil: "luks" },
          { slug: "kir-buketi", ad: "Kır Buketi", ozet: "Farklı boylarda kır çiçekleri, yeşillik ve kuru otlarla hazırlanan doğal görünümlü buketlerdir. Rahat ve doğal görünümüyle bohem gelinlikleri ve açık hava törenlerini tamamlar.", uygun: ["Kır, bohem ve sahil düğünleri"], ipucu: ["Mevsiminde olan çiçekleri seçmek tazelik sağlar."], rehber: "kir-cicekleri-gelin-buketi", stil: "bohem" },
          { slug: "tek-dal", ad: "Tek Dal ve Minimal Buket", ozet: "Tek bir çiçek ya da birkaç daldan oluşan sade bir buket. Sadeliğiyle gelinliğin detaylarını öne çıkarır; nikâh törenlerinde ve minimalist gelinliklerde şık bir tamamlayıcıdır. Taşıması kolaydır ve fotoğrafta net bir çizgi bırakır.", uygun: ["Nikâh törenleri", "Minimalist tarz"], ipucu: ["Kala ya da orkide gibi güçlü formlu çiçekler tek başına iyi durur."], rehber: "orkide-gelin-buketi", stil: "minimalist" },
          { slug: "kuru-cicek", ad: "Kuru ve Solmayan Buket", ozet: "Kurutulmuş çiçeklerden hazırlanan, düğünden sonra saklanabilen buketlerdir. Mevsimden bağımsız hazırlanabilir ve düğünden sonra evde bir hatıra olarak saklanabilir.", uygun: ["Bohem ve vintage düğünler", "Buketini saklamak isteyenler"], ipucu: ["Kuru çiçeklerin kırılgan olduğunu unutmayın; taşırken dikkatli olun."], rehber: "kuru-cicek-gelin-buketi", stil: "vintage" },
        ],
      },
    ],
    sss: [{ s: "Gelin buketini kim alır?", c: "Geleneğe göre buketi çoğunlukla damat alır; ancak bugün pek çok çift bu kararı birlikte verir ve süslemeyle aynı çiçekçiden sipariş eder." }],
  },
  {
    kategori: "fotografci",
    baslik: "Düğün Fotoğrafı Çekim Türleri",
    kisa: "çekim türleri",
    ozet: "Düğün fotoğrafçılığı tek bir günden ibaret değildir; nişan çekiminden düğün sonrası çekime kadar farklı türler vardır. Bu rehber çekim türlerini ve her biri için fotoğrafçıya ne sormanız gerektiğini anlatır.",
    gruplar: [
      {
        baslik: "Çekim türleri",
        modeller: [
          { slug: "hikaye", ad: "Hikâye Düğün Fotoğrafçılığı", ozet: "Hazırlıktan gecenin sonuna kadar günün doğal anlarını belgesel bir dille anlatan çekimdir. Fotoğrafçı araya az girdiği için misafirler doğal davranır ve albüm günün gerçek hikâyesini anlatır.", uygun: ["Doğal ve samimi kareler isteyen çiftler", "Poz vermekten hoşlanmayanlar"], ipucu: ["Tam bir düğünün teslim edilmiş albümünü görmek isteyin."], rehber: "studyo-mu-dis-cekim-mi" },
          { slug: "dis-cekim", ad: "Dış Çekim", ozet: "Düğün günü ya da ayrı bir günde, doğa, şehir veya tarihi mekânlarda yapılan pozlu çekimdir. Kalabalıktan uzak, rahat bir ortamda çiftin birbirine odaklandığı kareler ortaya çıkar.", uygun: ["Özel bir mekânda fotoğraf isteyen çiftler"], ipucu: ["Mekân izinleri ve ulaşım masraflarını fotoğrafçıyla netleştirin."], rehber: "dugun-dis-cekim-fikirleri" },
          { slug: "gelin-sabahi", ad: "Gelin Sabahı ve Hazırlık Çekimi", ozet: "Kuaför, gelinliğin giyilmesi ve ailelerle ilk anların çekildiği bölümdür. Günün en duygusal anlarının bir kısmı bu saatlerde yaşanır; aileyle birlikte çekilen kareler albümün en sevilen sayfaları olur.", uygun: ["Günün tamamını belgelemek isteyen çiftler"], ipucu: ["Hazırlık mekânının ışığını ve düzenini önceden ayarlayın."], rehber: "gelin-sabahi-hazirlik-cekimi" },
          { slug: "nisan-cekimi", ad: "Nişan ve Save the Date Çekimi", ozet: "Düğünden önce yapılan, davetiye ve paylaşımlarda kullanılabilecek çift çekimidir. Fotoğrafçıyla tanışmanızı ve kamera karşısında rahatlamanızı sağlar; düğün günü daha doğal kareler ortaya çıkar.", uygun: ["Fotoğrafçıyla önceden tanışmak isteyenler"], ipucu: ["Bu çekim kamera karşısında rahatlamanız için iyi bir provadır."], rehber: "nisan-fotograf-cekimi" },
          { slug: "drone", ad: "Drone Çekimi", ozet: "Mekânı ve kalabalığı havadan gösteren fotoğraf ve videolardır. Özellikle açık hava, sahil ve kır düğünlerinde mekânın büyüklüğünü ve atmosferini tek karede anlatır. Çekim için hava koşulları ve izinler belirleyicidir.", uygun: ["Açık hava, sahil ve kır düğünleri"], ipucu: ["Uçuş izinlerinin ve mekân kurallarının fotoğrafçı tarafından sağlandığını teyit edin."], rehber: "dugun-drone-cekimi" },
          { slug: "ilk-bakis", ad: "İlk Bakış (First Look) Çekimi", ozet: "Gelin ve damadın törenden önce baş başa ilk karşılaştığı anın çekildiği özel bölümdür. Törenden önce baş başa yaşanan bu an hem heyecanı paylaşmanızı hem de günün geri kalanında daha rahat olmanızı sağlar.", uygun: ["Duygusal anları kayıt altına almak isteyen çiftler"], ipucu: ["Sessiz ve kalabalıktan uzak bir köşe seçin."], rehber: "ilk-bakis-cekimi" },
        ],
      },
    ],
    sss: [{ s: "Fotoğraflar ne zaman teslim edilir?", c: "Teslim süresi fotoğrafçıya ve albüm türüne göre değişir; sözleşmeye ham dosya ve albüm teslim tarihini yazdırın." }],
  },
  {
    kategori: "video-cekimi",
    baslik: "Düğün Videosu Türleri",
    kisa: "video türleri",
    ozet: "Düğün videosu kısa bir klipten tüm günü anlatan bir filme kadar farklı biçimlerde hazırlanabilir. Bu rehber video türlerini ve ekipten ne isteyeceğinizi anlatır.",
    gruplar: [
      {
        baslik: "Video türleri",
        modeller: [
          { slug: "klip", ad: "Düğün Klibi", ozet: "Günün en güzel anlarını müzikle birleştiren kısa ve paylaşılabilir videodur. Paylaşması ve yeniden izlemesi kolaydır; düğünün atmosferini birkaç dakikada özetler.", uygun: ["Sosyal medyada paylaşmak isteyen çiftler"], ipucu: ["Kullanılacak müziğin telif durumunu ekiple konuşun."], rehber: "dugun-klibi-ve-video" },
          { slug: "belgesel", ad: "Belgesel (Tam Düğün) Videosu", ozet: "Törenin ve konuşmaların kesintisiz kaydedildiği uzun videodur. Nikâh, konuşmalar ve danslar baştan sona kaydedildiği için yıllar sonra o günü tüm ayrıntılarıyla yeniden izleyebilirsiniz. Aile büyükleri için de değerli bir hatıradır.", uygun: ["Tüm anları saklamak isteyen aileler"], ipucu: ["Ses kaydının nasıl alındığını sorun; nikâh ve konuşmalar için mikrofon gerekir."], rehber: "dugun-klibi-ve-video" },
          { slug: "kisa-film", ad: "Düğün Kısa Filmi", ozet: "Çiftin hikâyesini sinematik bir kurgu ile anlatan, klipten uzun ve kurgusu daha zengin videodur. Anlatı odaklı kurgusu sayesinde yıllar sonra izlendiğinde de duygusal etkisini korur.", uygun: ["Duygusal ve anlatı odaklı bir video isteyenler"], ipucu: ["Örnek filmleri baştan sona izleyin."], rehber: "video-ekibine-sorulacak-sorular" },
          { slug: "canli-yayin", ad: "Canlı Yayın", ozet: "Düğüne gelemeyen yakınların töreni internetten izleyebilmesi için yapılan yayındır. Yurt dışındaki ya da sağlık nedeniyle gelemeyen yakınlarınızın töreninize ortak olmasını sağlar.", uygun: ["Uzakta yaşayan aile ve arkadaşları olan çiftler"], ipucu: ["Mekânın internet bağlantısını önceden test edin."], rehber: "video-ekibine-sorulacak-sorular" },
        ],
      },
    ],
    sss: [{ s: "Fotoğrafçı ve video ekibi aynı firma mı olmalı?", c: "Zorunlu değil, ancak aynı ekip çalıştığında çekimlerde koordinasyon kolaylaşır. Ayrı ekiplerle çalışacaksanız tanışmalarını sağlayın." }],
  },
  {
    kategori: "muzik-ve-orkestra",
    baslik: "Düğün Müziği Seçenekleri",
    kisa: "müzik seçenekleri",
    ozet: "Düğünün enerjisini müzik belirler. Bu rehber orkestra, DJ, davul zurna, fasıl ve akustik gibi seçenekleri; hangi düğün türüne uyduklarını anlatır.",
    gruplar: [
      {
        baslik: "Müzik seçenekleri",
        modeller: [
          { slug: "orkestra", ad: "Canlı Orkestra", ozet: "Solist ve enstrümanlarla canlı çalınan müzik, düğüne güçlü bir atmosfer katar. Halay, oyun havası ve canlı istekler için esnek bir repertuvar sunar; misafirlerle anlık etkileşim kurar.", uygun: ["Salon ve otel düğünleri", "Halay ve oyun havası ağırlıklı geceler"], ipucu: ["Mola sürelerini ve molalarda çalacak müziği konuşun."], rehber: "dugun-muzigi-dj-orkestra" },
          { slug: "dj", ad: "DJ", ozet: "Her türden şarkıyı kesintisiz çalabilen, geniş bir repertuvar sunan seçenektir. Gecenin temposunu misafirlerin enerjisine göre anlık ayarlayabilir ve farklı kuşakların zevkine hitap eder.", uygun: ["Modern düğünler ve after party", "Farklı müzik zevklerine hitap etmek isteyenler"], ipucu: ["Çalınmasını ve çalınmamasını istediğiniz şarkıların listesini verin."], rehber: "dj-sarki-listesi-hazirlama", kategori: "dj" },
          { slug: "davul-zurna", ad: "Davul Zurna", ozet: "Gelin alma, kına ve halay için geleneksel ve coşkulu bir seçenektir. Gelin evinden çıkış, halay ve kına gecesine gelenekselin coşkusunu taşır; çoğu zaman orkestra ya da DJ ile birlikte kullanılır.", uygun: ["Geleneksel düğünler ve gelin alma", "Kına geceleri"], ipucu: ["Mekânın ses ve saat kurallarını önceden öğrenin."], rehber: "dugunde-davul-zurna", stil: "geleneksel" },
          { slug: "fasil-akustik", ad: "Fasıl ve Akustik", ozet: "Yemekli ve samimi davetlerde arka planda keyifli bir müzik sunar. Sohbeti bastırmayan ses düzeyiyle yemekli ve küçük davetlerde misafirlerin keyifle vakit geçirmesini sağlar. Gecenin ilerleyen saatlerinde DJ ile tamamlanabilir.", uygun: ["Küçük ve samimi davetler", "Nikâh sonrası yemekler"], ipucu: ["Ses seviyesinin sohbeti bastırmamasını isteyin."], rehber: "dugun-muzigi-dj-orkestra", stil: "samimi" },
        ],
      },
    ],
    sss: [{ s: "Orkestra mı DJ mi?", c: "Canlı atmosfer ve oyun havası ağırlıklı bir gece için orkestra, geniş repertuvar ve kesintisiz müzik için DJ öne çıkar. Pek çok çift ikisini birleştirir." }],
  },
  {
    kategori: "organizasyon",
    baslik: "Düğün Konsept ve Temaları",
    kisa: "konseptler",
    ozet: "Organizasyon firmaları süslemeden aydınlatmaya kadar düğünün görsel dilini kurar. Bu rehber en bilinen düğün konseptlerini ve her biri için organizasyon firmasından neler isteyebileceğinizi anlatır.",
    gruplar: [
      {
        baslik: "Konseptler",
        modeller: [
          { slug: "klasik", ad: "Klasik ve Zarif", ozet: "Beyaz çiçekler, kristal detaylar ve simetrik masa düzeniyle zamansız bir konsepttir. Salon ve otel düğünlerinin zarafetini öne çıkarır ve fotoğraflarda zamansız kalır.", uygun: ["Salon ve otel düğünleri"], ipucu: ["Işık planı klasik konseptin en çok fark yaratan kalemidir."], rehber: "dugun-konsepti-fikirleri", stil: "klasik" },
          { slug: "bohem", ad: "Bohem", ozet: "Kuru otlar, makrome, halılar ve sıcak ışıklarla rahat ve özgür bir atmosfer. Kır, bağ ve sahil düğünlerinde doğal ortamla bütünleşen rahat bir hava kurar.", uygun: ["Kır, bağ ve sahil düğünleri"], ipucu: ["Rüzgâr ve hava durumu için yedek plan isteyin."], rehber: "bohem-dugun-temasi", stil: "bohem" },
          { slug: "rustik", ad: "Rustik", ozet: "Ahşap masalar, doğal malzemeler ve yeşillikle sıcak bir kır düğünü havası. Uzun masalar ve doğal dokular misafirler arasında samimi bir sohbet ortamı yaratır.", uygun: ["Bağ evi ve çiftlik düğünleri"], ipucu: ["Uzun masa düzeni misafirler arası sohbeti artırır."], rehber: "rustik-dugun-temasi", stil: "rustik" },
          { slug: "vintage", ad: "Vintage", ozet: "Dantel, eski fotoğraflar ve nostaljik objelerle geçmişe göz kırpan bir tema. Aile hatıralarıyla kişiselleştirilebilir ve misafirlere nostaljik bir deneyim yaşatır.", uygun: ["Tarihi köşk ve bahçe düğünleri"], ipucu: ["Eski aile fotoğraflarıyla bir anı köşesi kurulabilir."], rehber: "vintage-dugun-temasi", stil: "vintage" },
          { slug: "renk-temasi", ad: "Renk Temalı Düğün", ozet: "Bordo, lacivert-altın, pudra ya da zümrüt gibi bir ana renk etrafında kurulan konsepttir. Renk paleti davetiyeden buket ve masa süslemesine kadar her detayda tekrar ederek fotoğraflarda güçlü bir bütünlük yaratır.", uygun: ["Bütünlüklü bir görsel dil isteyen çiftler"], ipucu: ["Renk paletini davetiye, buket ve damatlıkla birlikte düşünün."], rehber: "pudra-pembe-dugun-temasi", stil: "modern" },
        ],
      },
    ],
    sss: [{ s: "Düğün konsepti ne zaman belirlenmeli?", c: "Mekân seçildikten hemen sonra; çünkü konsept davetiyeden buket ve pastaya kadar pek çok kararı etkiler." }],
  },
  {
    kategori: "kina-organizasyonu",
    baslik: "Kına Gecesi Konseptleri",
    kisa: "kına konseptleri",
    ozet: "Kına gecesi geleneksel ritüellerle modern eğlenceyi bir araya getirir. Bu rehber kına gecesi konseptlerini ve organizasyon firmasından neler isteyebileceğinizi anlatır.",
    gruplar: [
      {
        baslik: "Kına konseptleri",
        modeller: [
          { slug: "geleneksel-kina", ad: "Geleneksel Kına", ozet: "Bindallı, kına tahtı, mumlu tepsiler ve türkülerle geleneği ön plana alan gecedir. Aile büyüklerinin ritüelleri yaşatmasına alan açar ve gecenin duygusal anlarını ön plana çıkarır.", uygun: ["Aile büyüklerinin ağırlıkta olduğu geceler"], ipucu: ["Kına yakma ritüelinin akışını organizasyonla önceden prova edin."], rehber: "kina-gecesi-nasil-yapilir", stil: "geleneksel" },
          { slug: "modern-kina", ad: "Modern Kına", ozet: "Kaftan, DJ ve modern süslemeyle geleneksel ritüelleri hafif bir dille yaşatan gecedir. Geleneğin anlamını korurken genç misafirlerin de keyif alacağı bir eğlence dengesi kurar.", uygun: ["Genç ve kalabalık arkadaş grupları"], ipucu: ["Geleneksel bölüm ile eğlence bölümünü zaman planında ayırın."], rehber: "kina-gecesi-akisi", stil: "modern" },
          { slug: "evde-kina", ad: "Evde Kına", ozet: "Ev ya da bahçede yakın çevreyle yapılan samimi kına gecesidir. Kalabalık bir salon yerine yakın akraba ve arkadaşlarla daha içten bir gece isteyen gelinler için sıcak bir seçenektir. Süsleme ve ikram küçük dokunuşlarla hazırlanabilir.", uygun: ["Küçük ve samimi kutlamalar"], ipucu: ["Komşuları önceden bilgilendirin; ses ve saat konusunda nazik olun."], rehber: "evde-kina-gecesi", stil: "samimi" },
          { slug: "karma-kina", ad: "Karma Kına", ozet: "Kadın ve erkeklerin birlikte katıldığı, damadın da yer aldığı kına gecesidir. Ailelerin ve arkadaş gruplarının birbirini tanımasını kolaylaştırır; damadın da ritüellere katılmasına imkân verir.", uygun: ["Damat tarafıyla birlikte kutlamak isteyen çiftler"], ipucu: ["Oturma düzenini ve damat girişini programa ekleyin."], rehber: "karma-kina-gecesi" },
        ],
      },
    ],
    sss: [{ s: "Kına gecesi ne zaman yapılır?", c: "Geleneksel olarak düğünden bir iki gün önce yapılır; bugün düğün haftası programına göre esnek planlanabiliyor." }],
  },
  {
    kategori: "gelin-arabasi",
    baslik: "Gelin Arabası Seçenekleri",
    kisa: "gelin arabası seçenekleri",
    ozet: "Gelin arabası, gelin alma ve fotoğraf çekiminin önemli bir parçasıdır. Bu rehber araç türlerini, süslemeyi ve kiralamada nelere dikkat edeceğinizi anlatır.",
    gruplar: [
      {
        baslik: "Araç türleri",
        modeller: [
          { slug: "klasik-arac", ad: "Klasik ve Nostaljik Araç", ozet: "Eski model klasik otomobiller fotoğraflarda zamansız bir hava katar. Dış çekimlerde ve gelin alma anında fotoğraflara karakter katar.", uygun: ["Vintage ve klasik düğünler", "Dış çekim"], ipucu: ["Klasik araçların klima ve yol durumunu sorun; uzun yolda yedek araç planı yapın."], rehber: "gelin-arabasi-kiralama", stil: "vintage" },
          { slug: "ustu-acik", ad: "Üstü Açık (Cabrio) Araç", ozet: "Gelin ve damadın görünür olduğu, yaz düğünlerinde sık tercih edilen araçlardır. Konvoy ve gelin alma sırasında çiftin görünür olmasını sağlar; fotoğraflarda neşeli bir hava yaratır.", uygun: ["Yaz ve sahil düğünleri"], ipucu: ["Saç ve duvak için rüzgâra karşı yavaş sürüşü konuşun."], rehber: "gelin-arabasi-kiralama" },
          { slug: "luks-sedan", ad: "Lüks Sedan", ozet: "Konforlu, geniş ve şık araçlar kabarık gelinlikle rahat yolculuk sağlar. Klimalı ve sessiz kabini sayesinde uzun ve sıcak günlerde gelinin rahat etmesini sağlar.", uygun: ["Kabarık gelinlik", "Uzun yolculuklar"], ipucu: ["Arka koltuk genişliğini gelinlikle düşünerek seçin."], rehber: "gelin-arabasi-kiralama", stil: "luks" },
          { slug: "susleme", ad: "Gelin Arabası Süsleme", ozet: "Çiçek, kurdele ve tül ile yapılan süsleme; araç kiralamaya dahil olabilir ya da çiçekçiden ayrıca alınabilir. Aracın rengine ve düğünün temasına uygun seçildiğinde fotoğraflarda bütünlük sağlar.", uygun: ["Kendi aracını kullanacak çiftler"], ipucu: ["Süslemenin araç boyasına zarar vermeyecek şekilde yapıldığından emin olun."], rehber: "gelin-arabasi-susleme" },
        ],
      },
    ],
    sss: [{ s: "Gelin arabası kiralamada şoför dahil mi?", c: "Firmadan firmaya değişir. Şoför, yakıt, bekleme süresi ve süslemenin fiyata dahil olup olmadığını yazılı alın." }],
  },
  {
    kategori: "dugun-mekanlari",
    baslik: "Düğün Mekânı Türleri",
    kisa: "mekân türleri",
    ozet: "Düğün mekânı; davetli sayısı, mevsim, bütçe ve hayal ettiğiniz atmosferle seçilir. Bu rehber düğün salonundan tekne düğününe kadar mekân türlerini karşılaştırır ve her birinin doğrulanmış işletmelerine bağlantı verir.",
    gruplar: [
      {
        baslik: "Mekân türleri",
        modeller: [
          { slug: "dugun-salonu", ad: "Düğün Salonu", ozet: "Kapalı, kalabalık davetlere uygun, ses-ışık ve ikramı çoğunlukla bir paket hâlinde sunan mekânlardır. Hava koşullarından bağımsız plan yapmak ve tek muhatapla çalışmak isteyen çiftler için pratik bir seçenektir.", uygun: ["Kalabalık davetler", "Her mevsim", "Hava durumundan bağımsız plan isteyenler"], ipucu: ["Fiyata nelerin dahil olduğunu yazılı alın.", "Aynı gün başka düğün olup olmadığını sorun."], rehber: "dugun-salonu-mu-kir-dugunu-mu", kategori: "dugun-salonlari" },
          { slug: "kir-dugunu", ad: "Kır Düğünü", ozet: "Bahçe, bağ ya da doğa içinde yapılan açık hava düğünleridir. Doğal ışık, yeşillik ve geniş alanlar hem tören hem de fotoğraflar için güçlü bir atmosfer sunar. Hava koşullarına göre plan yapmak gerekir.", uygun: ["İlkbahar, yaz ve erken sonbahar", "Doğal ve rahat bir atmosfer isteyenler"], ipucu: ["Yağmur planını ve çadır seçeneğini mutlaka sorun."], rehber: "kir-dugunu-rehberi", kategori: "kir-dugunu" },
          { slug: "otel-dugunu", ad: "Otel Düğünü", ozet: "Konaklama, profesyonel servis ve geniş salonları bir arada sunar. Şehir dışından gelen misafirlerin konaklaması, otopark ve profesyonel servis tek bir çatı altında çözülür.", uygun: ["Şehir dışından gelen misafirler", "Resmî ve görkemli davetler"], ipucu: ["Misafirler için oda indirimi ve gelin odası olup olmadığını sorun."], rehber: "dugun-salonu-mu-kir-dugunu-mu", kategori: "otel-dugunu" },
          { slug: "tekne-dugunu", ad: "Tekne Düğünü", ozet: "Deniz üzerinde, sınırlı sayıda misafirle yapılan özel davetlerdir. Manzara ve deniz esintisiyle unutulmaz bir atmosfer sunar; kapasite ve hava koşulları planı belirler.", uygun: ["Küçük ve özel davetler", "Deniz kenarı şehirler"], ipucu: ["Hava ve deniz koşullarında iptal ya da erteleme koşullarını sözleşmede görün."], rehber: "dugun-konsepti-fikirleri", kategori: "tekne-dugunu" },
          { slug: "davet-salonu", ad: "Davet Salonu ve Davet Evi", ozet: "Daha küçük ve samimi nişan, kına ve nikâh davetleri için tasarlanmış mekânlardır. Kendi ikram ve süsleme tercihlerinizi yansıtmanıza daha fazla alan tanır.", uygun: ["Nişan, kına ve nikâh sonrası davetler"], ipucu: ["Kendi ikramınızı getirip getiremeyeceğinizi sorun."], rehber: "kokteyl-dugun", kategori: "davet-salonu" },
          { slug: "kina-salonu", ad: "Kına Salonu", ozet: "Kına gecesine özel süsleme, kına tahtı ve müzik altyapısı sunan mekânlardır. Kına gecesinin akışına hazır altyapı sayesinde organizasyon yükünü azaltır.", uygun: ["Kına geceleri"], ipucu: ["Kına tahtı ve bindallı kiralama gibi ek hizmetleri sorun."], rehber: "kina-gecesi-nasil-yapilir", kategori: "kina-salonu" },
          { slug: "nisan-salonu", ad: "Nişan Salonu", ozet: "Nişan ve söz törenleri için uygun boyutta, süslemeli mekânlardır. Ailelerin bir araya geldiği törenler için uygun kapasite ve süsleme seçenekleri sunar.", uygun: ["Nişan ve söz törenleri"], ipucu: ["Kız isteme ve nişan aynı gün yapılacaksa programı salonla birlikte planlayın."], rehber: "nisan-elbisesi-secimi", kategori: "nisan-salonu" },
        ],
      },
    ],
    sss: [{ s: "Düğün mekânı ne kadar önceden ayırtılmalı?", c: "Talep gören tarihler erken dolduğu için mekân, düğün planlamasında ilk ayırtılan kalemdir. Tarih esnekse hafta içi ve sezon dışı seçenekler daha fazla alternatif sunar." }],
  },
];
