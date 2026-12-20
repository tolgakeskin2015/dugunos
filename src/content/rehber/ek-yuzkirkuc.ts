import type { Guide } from "./types";

/** 143. dalga: yurt dışı balayı rotaları 4 — Ürdün, Azerbaycan, Malta, İzlanda, Norveç, Singapur ve Malezya, Güney Kore, Londra. */
const D = "2026-12-19";

const NOT_YD = "> **Önemli:** Vize, pasaport ya da kimlikle giriş koşulları, geçerlilik süreleri ve sağlık gereklilikleri ülkeye ve döneme göre değişir. Plan yapmadan önce ilgili ülkenin resmi kaynaklarından ve Dışişleri Bakanlığı'ndan güncel bilgiyi kontrol edin; seyahat sağlık sigortası yaptırmayı unutmayın.";

const SERVIS = [
  { label: "Balayı", href: "/kategori/balayi" },
  { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
];

export const EK_YUZKIRKUC: Guide[] = [
  {
    slug: "urdun-petra-balayi",
    title: "Ürdün Balayı Rehberi: Petra, Wadi Rum ve Ölü Deniz",
    metaTitle: "Ürdün Balayı Rehberi: Petra, Wadi Rum, Ölü Deniz",
    description: "Ürdün'de balayı için Petra antik kenti, Wadi Rum çölünde kamp, Ölü Deniz'de yüzme, Akabe'de dalış, ulaşım, mevsimler, kültürel kurallar ve rota önerisi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["ürdün balayı", "petra balayı", "wadi rum", "ölü deniz balayı", "ürdün gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Antik kentler, çöl geceleri ve Ölü Deniz'i bir arada sunan maceralı bir balayı rotası.",
    body: `Ürdün, tarih ve doğayı kısa mesafelerde bir araya getiren bir ülkedir. Kayalara oyulmuş antik kentler, kızıl çöl manzaraları ve tuzlu suyuyla bilinen Ölü Deniz, klasik plaj balayından farklı bir deneyim arayan çiftlere hitap eder.

## Petra

Kayalara oyulmuş yapılarıyla dünyanın en etkileyici antik kentlerinden biridir. Dar bir kanyondan yürüyerek ulaşılan Hazine binası, ziyaretin en unutulmaz anıdır. Petra geniş bir alana yayılır; rahat ayakkabı, bol su ve en az bir tam gün ayırmak gerekir. Bazı akşamlarda düzenlenen mum ışığı yürüyüşleri romantik bir deneyim sunar.

## Wadi Rum

Kızıl kum tepeleri ve kayalık vadileriyle Wadi Rum, çölde konaklama için ideal bir yerdir. Cip turu, gün batımı izleme ve yıldızların altında geçirilen bir gece, balayının en özel anları arasında yer alabilir. Çölde gece ile gündüz arasındaki sıcaklık farkı büyük olabilir; kalın bir katman almayı unutmayın.

## Ölü Deniz

Yüksek tuz oranı nedeniyle suyun üzerinde kolayca yüzebildiğiniz Ölü Deniz, rahatlatıcı bir mola sunar. Kıyıdaki oteller spa ve dinlenme olanaklarıyla bilinir. Suyun gözle temasından kaçınmak ve uzun süre suda kalmamak gerekir.

## Akabe

Kızıldeniz kıyısındaki Akabe, mercan resifleri ve şnorkel ile dalış imkânlarıyla rotaya deniz ayağı ekler.

## Rota önerisi

Başkent Amman'dan başlayıp Ölü Deniz'de dinlenme, ardından Petra ve Wadi Rum, son olarak Akabe ile biten bir rota yaygın bir plandır. Şehirler arası ulaşım için araç kiralamak ya da şoförlü tur almak tercih edilebilir.

## Ne zaman gidilmeli?

İlkbahar ve sonbahar, yürüyüş ve çöl gezileri için en uygun dönemlerdir. Yaz aylarında sıcaklık çok yüksek olabilir, kışın ise çölde geceler soğuk geçer.

## Kültürel kurallar

Ürdün misafirperver bir ülkedir. Dini mekânlarda ve kırsal bölgelerde omuzları ve dizleri kapatan kıyafetler tercih etmek saygı göstergesidir. İnsanların fotoğrafını çekmeden önce izin isteyin.

## Kaç gün?

Bir hafta, ana durakları görmek için yeterli bir süredir. Daha sakin bir tempo isteyenler birkaç gün ekleyebilir.

${NOT_YD}`,
    faq: [
      { q: "Ürdün balayı için güvenli mi?", a: "Ürdün turistlerin sık ziyaret ettiği bir ülkedir. Seyahatten önce Dışişleri Bakanlığı'nın güncel seyahat uyarılarını kontrol edin." },
      { q: "Petra için kaç gün gerekir?", a: "Ana alanı görmek için en az bir tam gün gerekir. Daha ayrıntılı keşif için iki gün ayırmak önerilir." },
      { q: "Ürdün'e ne zaman gidilmeli?", a: "İlkbahar ve sonbahar en uygun dönemlerdir. Yazın sıcaklık çok yüksek, kışın çöl geceleri soğuk olabilir." },
    ],
    services: SERVIS,
    related: ["kizildeniz-misir-balayi", "fas-balayi", "dubai-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "azerbaycan-baku-balayi",
    title: "Azerbaycan Balayı Rehberi: Bakü, Şeki ve Gabala",
    metaTitle: "Azerbaycan Balayı Rehberi: Bakü, Şeki, Gabala Rotası",
    description: "Azerbaycan'da balayı için Bakü'nün eski şehri ve modern yüzü, Hazar kıyısı, Şeki'nin tarihi dokusu, Gabala'nın dağları, mutfak, ulaşım, mevsimler ve kısa uçuşlu rota önerisi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["azerbaycan balayı", "bakü balayı", "şeki", "gabala", "azerbaycan gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Kardeş ülkede tarihi şehirler, dağ manzaraları ve Hazar kıyısını bir arada yaşayın.",
    body: `Azerbaycan, kısa uçuş mesafesi, ortak dil ve kültür bağları sayesinde Türk çiftlerin rahatça gezebileceği bir balayı rotasıdır. Modern Bakü, tarihi Şeki ve doğası güzel Gabala, farklı tatları tek bir seyahatte sunar.

## Bakü

Hazar Denizi kıyısındaki başkent, sur içindeki eski şehri ile modern mimarisini yan yana barındırır. Eski şehrin dar sokakları, kervansarayları ve kız kalesi, tarihi bir yürüyüş için idealdir. Akşamları sahil boyunca uzanan bulvar ve ışıklandırılmış modern binalar romantik bir manzara sunar.

## Hazar kıyısı

Bakü çevresindeki sahiller yaz aylarında denize girmek için tercih edilir. Hazar'ın kıyısında gün batımını izlemek, şehir gezisinin yorgunluğunu atmanın güzel bir yoludur.

## Şeki

Kafkas dağlarının eteğindeki Şeki, tarihi sarayı, kervansarayı ve taş evleriyle bilinir. Yöresel tatlıları ve el sanatlarıyla tanınan şehir, sakin ve nostaljik bir atmosfer sunar. Tarihi bir kervansarayda konaklamak deneyimi daha da özel kılabilir.

## Gabala

Ormanlarla kaplı dağları, şelaleleri ve gölleriyle Gabala, doğa yürüyüşleri ve teleferik gezileri için uygundur. Kışın kayak, yazın serin bir dağ havası sunar.

## Mutfak

Azerbaycan mutfağı, pilav çeşitleri, kebaplar, dolmalar ve tatlılarıyla Türk damak tadına yakındır. Çay kültürü de önemli bir yer tutar; semaverde demlenen çayın yanında reçel ikram edilmesi yaygındır.

## Ulaşım

Bakü'den Şeki ve Gabala'ya karayoluyla ulaşılabilir. Araç kiralamak ya da şoförlü tur almak, dağ yollarında rahat bir yolculuk sağlar.

## Ne zaman gidilmeli?

Geç ilkbahar ve erken sonbahar şehir gezileri ve doğa için en uygun dönemlerdir. Yaz aylarında Bakü sıcak olabilir, ancak dağ bölgeleri serin kalır. Kışın dağlarda kar yağışı olur.

## Kaç gün?

Bir hafta, Bakü ve bir ya da iki bölgeyi görmek için yeterlidir. Kısa bir kaçamak için Bakü'de birkaç gün de güzel bir balayı olabilir.

## Kimlere uygun?

Yakın, dil sorunu olmayan, kültürel ve doğal güzellikleri bir arada sunan bir rota arayan çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Azerbaycan'a Türk vatandaşları vizesiz gidebilir mi?", a: "Giriş koşulları dönemsel olarak değişebilir. Seyahatten önce resmi kaynaklardan güncel bilgiyi kontrol edin." },
      { q: "Azerbaycan balayı için kaç gün yeterli?", a: "Bir hafta Bakü ile birlikte Şeki veya Gabala'yı görmek için yeterlidir; kısa kaçamak için Bakü'de birkaç gün de olur." },
      { q: "Azerbaycan'da dil sorunu yaşanır mı?", a: "Azerbaycan Türkçesi Türkiye Türkçesine yakın olduğu için genellikle iletişim kolaydır." },
    ],
    services: SERVIS,
    related: ["gurcistan-balayi", "yurt-disi-balayi-planlama", "balayi-planlama-rehberi", "kis-balayi-fikirleri"],
  },
  {
    slug: "malta-balayi",
    title: "Malta Balayı Rehberi: Valletta, Gozo ve Mavi Koylar",
    metaTitle: "Malta Balayı Rehberi: Valletta, Gozo, Mavi Lagün",
    description: "Malta'da balayı için Valletta'nın tarihi sokakları, sessiz şehir Mdina, Gozo adası, Mavi Lagün ve koylar, tekne turları, ulaşım, mevsimler ve rota önerisi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["malta balayı", "valletta", "gozo adası", "mavi lagün malta", "malta gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Akdeniz'in ortasında tarih, berrak deniz ve küçük adaları bir arada sunan Malta.",
    body: `Malta, Akdeniz'in ortasında küçük ama tarih yüklü bir ada ülkesidir. Bal rengi taş binaları, kristal berraklığındaki koyları ve kısa mesafeleriyle hem şehir hem deniz balayı isteyen çiftler için dengeli bir seçenektir.

## Valletta

Başkent Valletta, surlarla çevrili tarihi yapısı, renkli ahşap balkonları ve limana bakan bahçeleriyle bilinir. Şehir küçüktür ve yürüyerek kolayca gezilebilir. Gün batımında liman manzarasına karşı bir akşam yemeği, balayının romantik anlarından biri olabilir.

## Mdina

"Sessiz şehir" olarak bilinen Mdina, adanın iç kesiminde, surlarla çevrili eski bir kenttir. Dar sokakları ve sakin atmosferi akşam saatlerinde özellikle büyüleyicidir.

## Gozo

Feribotla kısa sürede ulaşılan Gozo, Malta'ya göre daha sakin ve kırsal bir adadır. Kayalık kıyıları, küçük köyleri ve dalış noktalarıyla huzurlu bir gün ya da birkaç günlük konaklama için uygundur.

## Mavi Lagün ve koylar

Comino adasındaki Mavi Lagün, turkuaz rengi suyuyla Malta'nın en ünlü yüzme noktasıdır. Yaz aylarında kalabalık olabileceği için sabah erken saatlerde gitmek daha keyifli olur. Adanın farklı köşelerindeki küçük koylar da daha sakin alternatifler sunar.

## Tekne turları

Adalar arasında yapılan tekne turları, mağaraları ve koyları denizden görmenin en güzel yoludur. Özel tekne kiralamak romantik bir gün için iyi bir seçenektir.

## Ulaşım

Ada küçük olduğu için toplu taşıma, taksi ve kiralık araçla kolayca dolaşılabilir. Malta'da trafik soldan akar; araç kiralayacaksanız bunu göz önünde bulundurun.

## Ne zaman gidilmeli?

Geç ilkbahar ve erken sonbahar, hem deniz hem gezi için en dengeli dönemlerdir. Yaz ayları sıcak ve kalabalık olabilir.

## Kaç gün?

Bir hafta, Valletta, Mdina, Gozo ve koyları rahatça görmek için yeterlidir.

## Kimlere uygun?

Tarihi şehirleri ve deniz tatilini kısa mesafelerle birleştirmek isteyen, sakin ama dolu bir balayı arayan çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Malta balayı için kaç gün yeterli?", a: "Bir hafta, ana şehirleri, Gozo adasını ve koyları görmek için yeterli bir süredir." },
      { q: "Malta'da araç kiralamak gerekli mi?", a: "Zorunlu değildir; toplu taşıma ve taksi ile dolaşılabilir. Araç kiralarsanız trafiğin soldan aktığını unutmayın." },
      { q: "Mavi Lagün'e ne zaman gidilmeli?", a: "Yaz aylarında kalabalık olabileceği için sabah erken saatler daha keyifli bir deneyim sunar." },
    ],
    services: SERVIS,
    related: ["yunan-adalari-balayi", "italya-balayi", "ispanya-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "izlanda-balayi",
    title: "İzlanda Balayı Rehberi: Kuzey Işıkları, Şelaleler ve Kaplıcalar",
    metaTitle: "İzlanda Balayı Rehberi: Kuzey Işıkları ve Doğa Rotası",
    description: "İzlanda'da balayı için kuzey ışıkları, şelaleler, buzullar, sıcak su kaplıcaları, Reykjavik, araçla çevre yolu turu, mevsimlere göre plan ve hava koşullarına hazırlık.",
    audience: "cift",
    topic: "balayi",
    keywords: ["izlanda balayı", "kuzey ışıkları balayı", "reykjavik", "izlanda gezi rotası", "izlanda kaplıca"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Doğa harikalarıyla dolu İzlanda'da kuzey ışıkları ve kaplıcalarla unutulmaz bir balayı.",
    body: `İzlanda, volkanlar, buzullar, şelaleler ve sıcak su kaynaklarıyla dünyanın en etkileyici doğa manzaralarına sahip ülkelerinden biridir. Kuzey ışıklarını birlikte izlemek isteyen ve maceralı bir balayı hayal eden çiftler için benzersiz bir seçenektir.

## Kuzey ışıkları

Kuzey ışıkları genellikle sonbahar sonundan ilkbahar başına kadar olan karanlık aylarda görülebilir. Işıkları görmek için açık hava, karanlık bir gökyüzü ve biraz şans gerekir. Şehir ışıklarından uzak konaklama yerleri ve gece turları şansınızı artırır.

## Şelaleler ve buzullar

Ülkenin güneyindeki büyük şelaleler, siyah kumlu plajlar ve buzul gölleri en çok ziyaret edilen noktalardır. Buzul yürüyüşü ve buz mağarası turları rehber eşliğinde yapılmalıdır. Bu tür aktiviteler için güvenilir tur şirketlerini tercih edin.

## Kaplıcalar

İzlanda'nın jeotermal kaynakları, açık havada sıcak suda yüzme imkânı sunar. Karla çevrili bir kaplıcada birlikte dinlenmek, balayının en romantik anlarından biri olabilir. Popüler kaplıcalar için önceden rezervasyon yapmak gerekebilir.

## Reykjavik

Başkent Reykjavik, renkli evleri, kafeleri ve sanat ortamıyla küçük ama keyifli bir şehirdir. Seyahatin başında ve sonunda birkaç gün geçirmek için uygundur.

## Çevre yolu turu

Adanın etrafını dolaşan ana yol, araçla yapılan bir gezinin omurgasını oluşturur. Tüm çevreyi dolaşmak uzun zaman alır; kısa bir balayında güney kıyısına odaklanmak daha rahat bir plandır.

## Mevsimlere göre

Yaz aylarında günler çok uzun olur ve neredeyse gece karanlığı yaşanmaz; doğa yürüyüşleri ve yol gezileri için idealdir. Kış aylarında günler kısadır ama kuzey ışıkları ve karlı manzaralar öne çıkar. Kışın yol koşulları zorlu olabilir.

## Hava koşullarına hazırlık

İzlanda'da hava çok hızlı değişebilir. Su geçirmez mont, katmanlı kıyafetler, sağlam yürüyüş ayakkabıları ve mayo bavulunuzda mutlaka olmalı. Araç kullanacaksanız yol ve hava durumunu resmi kaynaklardan günlük olarak takip edin.

## Kaç gün?

Bir hafta ile on gün, güney kıyısını ve Reykjavik'i görmek için uygun bir süredir.

${NOT_YD}`,
    faq: [
      { q: "İzlanda'da kuzey ışıkları ne zaman görülür?", a: "Genellikle sonbahar sonundan ilkbahar başına kadar olan karanlık aylarda, açık ve karanlık gecelerde görülebilir." },
      { q: "İzlanda'da araç kiralamak gerekli mi?", a: "Doğayı özgürce keşfetmek için yaygın bir tercihtir. Kışın yol koşulları zorlu olabileceği için turlar da iyi bir alternatiftir." },
      { q: "İzlanda balayı için hangi mevsim daha iyi?", a: "Yaz uzun günler ve doğa yürüyüşleri, kış ise kuzey ışıkları ve karlı manzaralar sunar. Seçim önceliklerinize bağlıdır." },
    ],
    services: SERVIS,
    related: ["norvec-fiyortlari-balayi", "kis-balayi-fikirleri", "isvicre-balayi", "balayinda-saglik-ve-sigorta"],
  },
  {
    slug: "norvec-fiyortlari-balayi",
    title: "Norveç Fiyortları Balayı Rehberi: Doğa, Tekne ve Dağ Evleri",
    metaTitle: "Norveç Fiyortları Balayı Rehberi: Rota ve Mevsimler",
    description: "Norveç'te balayı için fiyortlar, manzaralı tren ve tekne yolculukları, Bergen ve Oslo, kuzeyde gece yarısı güneşi ve kuzey ışıkları, dağ evinde konaklama ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["norveç balayı", "norveç fiyortları", "bergen", "lofoten", "norveç gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Fiyortlar, şelaleler ve dağ evleriyle Norveç'te huzurlu ve manzaralı bir balayı.",
    body: `Norveç, sarp dağların arasına uzanan derin fiyortları, şelaleleri ve renkli kıyı kasabalarıyla doğa tutkunu çiftler için büyüleyici bir balayı rotasıdır. Kalabalıktan uzak, sakin ve manzaralı bir tatil arayanlar için idealdir.

## Fiyortlar

Ülkenin batı kıyısındaki fiyortlar, Norveç'in en tanınan manzaralarıdır. Fiyortları en iyi tekne turlarıyla ya da kenarlarındaki manzaralı yürüyüş rotalarıyla keşfedebilirsiniz. Küçük fiyort köylerinde konaklamak, sabahları sisli suların üzerinde uyanma deneyimi sunar.

## Manzaralı yolculuklar

Norveç'in tren ve feribot hatları başlı başına bir deneyimdir. Dağların arasından geçen manzaralı tren yolculukları ve fiyortlar arasında yapılan feribot seyahatleri, ulaşımı gezinin bir parçası haline getirir.

## Bergen

Fiyortlara açılan kapı olarak bilinen Bergen, renkli ahşap liman evleri, balık pazarı ve teleferikle çıkılan tepe manzarasıyla rotanın keyifli bir durağıdır.

## Oslo

Başkent Oslo, müzeleri, modern mimarisi ve fiyort kıyısındaki yürüyüş yollarıyla bir iki günlük şehir molası için uygundur.

## Kuzey Norveç

Kuzeydeki Lofoten adaları ve Tromsø bölgesi, yazın gece yarısı güneşi, kışın ise kuzey ışıklarıyla bilinir. Kırmızı balıkçı kulübelerinde konaklamak romantik ve farklı bir deneyimdir.

## Dağ evinde konaklama

Göl ya da fiyort kenarındaki bir dağ evinde birkaç gün geçirmek, Norveç'in sakin doğasını en iyi yaşamanın yoludur. Şömine başında geçen akşamlar balayının huzurlu anları olur.

## Ne zaman gidilmeli?

Geç ilkbahar ve yaz, fiyort gezileri ve yürüyüşler için en uygun dönemlerdir; günler uzun ve yollar açıktır. Kış aylarında kuzeyde kuzey ışıkları görülebilir, ancak bazı dağ yolları kapanabilir.

## Bütçe ve planlama

Norveç genel olarak pahalı bir ülke olarak bilinir. Konaklama ve ulaşımı önceden planlamak, bazı öğünleri market alışverişiyle karşılamak bütçeyi dengelemeye yardımcı olur.

## Kaç gün?

Bir hafta ile on gün, batı fiyortlarını ve bir şehri görmek için uygundur. Kuzey bölgeleri eklemek için daha uzun bir süre gerekir.

${NOT_YD}`,
    faq: [
      { q: "Norveç fiyortlarına ne zaman gidilmeli?", a: "Geç ilkbahar ve yaz, uzun günler ve açık yollar sayesinde fiyort gezileri için en uygun dönemdir." },
      { q: "Norveç'te kuzey ışıkları görülür mü?", a: "Evet, özellikle kuzey bölgelerde kış aylarında açık ve karanlık gecelerde görülebilir." },
      { q: "Norveç balayı pahalı mı?", a: "Genel olarak pahalı bir ülke olarak bilinir. Erken planlama ve bazı öğünleri kendiniz hazırlamak bütçeyi dengeler." },
    ],
    services: SERVIS,
    related: ["izlanda-balayi", "isvicre-balayi", "kis-balayi-fikirleri", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "singapur-ve-malezya-balayi",
    title: "Singapur ve Malezya Balayı Rehberi: Şehir, Ada ve Doğa",
    metaTitle: "Singapur ve Malezya Balayı: Kuala Lumpur, Langkawi",
    description: "Singapur ve Malezya'da balayı için Singapur'un modern bahçeleri, Kuala Lumpur, Langkawi ve Penang adaları, yağmur ormanları, mutfak, ulaşım ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["singapur balayı", "malezya balayı", "langkawi balayı", "kuala lumpur", "uzak doğu balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Modern şehirler, tropik adalar ve yağmur ormanlarını tek rotada birleştiren Uzak Doğu balayı.",
    body: `Singapur ve Malezya, birbirine yakın konumları sayesinde tek bir balayında birleştirilebilecek iki farklı deneyim sunar. Singapur'un modern ve düzenli şehir yaşamı, Malezya'nın tropik adaları ve yağmur ormanlarıyla güzel bir denge oluşturur.

## Singapur

Singapur, fütüristik bahçeleri, gökdelenlerle çevrili körfezi ve farklı kültürlerin yan yana yaşadığı mahalleleriyle bilinir. Akşamları ışık gösterileri ve şehir manzaralı teraslar romantik bir atmosfer sunar. Temiz ve güvenli bir şehir olması, ilk kez Uzak Doğu'ya giden çiftler için rahat bir başlangıç sağlar.

## Kuala Lumpur

Malezya'nın başkenti, ikiz kuleleri, renkli pazarları ve sokak yemekleriyle canlı bir şehirdir. Şehrin yakınındaki mağara tapınakları ve tepelik bölgeler günübirlik gezilerle görülebilir.

## Langkawi

Andaman Denizi'ndeki Langkawi adası, beyaz kumlu plajları, mangrov ormanları ve teleferikle çıkılan dağ manzarasıyla balayının deniz ayağı için uygundur. Sakin bir tropik ada tatili sunar.

## Penang

Tarihi George Town bölgesi, sokak sanatı ve koloni dönemi binalarıyla bilinir. Malezya mutfağının en lezzetli örneklerinin bulunduğu şehirlerden biri olarak da tanınır.

## Yağmur ormanları

Malezya'nın yağmur ormanları, dünyanın en eski ormanları arasında yer alır. Rehberli doğa yürüyüşleri ve orman konaklamaları macera seven çiftler için güzel bir deneyimdir.

## Mutfak

Bölge mutfağı Malay, Çin ve Hint etkilerini bir araya getirir. Sokak yemekleri ve gece pazarları, yerel lezzetleri keşfetmenin en keyifli yoludur. Malezya'da helal seçenekler yaygındır.

## Ulaşım

Singapur ile Kuala Lumpur arasında uçak, otobüs ve tren seçenekleri bulunur. Adalara iç hat uçuşları ya da feribotlarla ulaşılabilir.

## Ne zaman gidilmeli?

Bölge yıl boyunca sıcak ve nemlidir. Yağmur mevsimleri bölgeye göre değişir; batı kıyısındaki adalar ve doğu kıyısı farklı dönemlerde yağış alır. Seyahat tarihinize göre rotanızı seçin.

## Kaç gün?

On gün ile iki hafta, iki ülkeyi rahatça birleştirmek için uygun bir süredir.

${NOT_YD}`,
    faq: [
      { q: "Singapur ve Malezya aynı balayında gezilir mi?", a: "Evet. İki ülke birbirine yakındır ve uçak, otobüs ya da trenle kolayca bağlanır." },
      { q: "Malezya'da helal yemek bulunur mu?", a: "Malezya'da helal seçenekler yaygındır. Singapur'da da birçok helal restoran bulunur." },
      { q: "Langkawi'ye ne zaman gidilmeli?", a: "Yağış dönemleri bölgeye göre değişir. Seyahat tarihinize göre güncel iklim bilgisini kontrol edin." },
    ],
    services: SERVIS,
    related: ["bali-balayi", "tayland-balayi", "vietnam-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "guney-kore-balayi",
    title: "Güney Kore Balayı Rehberi: Seul, Busan ve Jeju Adası",
    metaTitle: "Güney Kore Balayı Rehberi: Seul, Busan, Jeju Adası",
    description: "Güney Kore'de balayı için Seul'ün sarayları ve modern semtleri, Busan sahili, Jeju adasının doğası, yöresel mutfak, ulaşım, mevsimlere göre plan ve rota önerisi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["güney kore balayı", "seul balayı", "jeju adası", "busan", "kore gezi rotası"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tarihi saraylar, modern şehirler ve volkanik bir adayı bir arada sunan Güney Kore balayı.",
    body: `Güney Kore, geleneksel saraylarıyla modern şehir yaşamını, dağ manzaralarıyla sahil şehirlerini bir araya getiren bir ülkedir. Kore kültürüne ilgi duyan ve Uzak Doğu'da farklı bir rota arayan çiftler için heyecan verici bir seçenektir.

## Seul

Başkent Seul, tarihi sarayları ve geleneksel evlerden oluşan mahalleleriyle geçmişi, alışveriş caddeleri ve canlı gece hayatıyla bugünü yansıtır. Geleneksel kıyafetler kiralayıp saray bahçelerinde fotoğraf çektirmek, çiftlerin sevdiği bir deneyimdir. Şehrin tepelerinden ve kulelerinden izlenen gece manzarası da romantik bir an sunar.

## Busan

Güneydeki liman şehri Busan, plajları, kıyı tapınakları ve renkli tepe mahalleleriyle bilinir. Deniz ürünleri pazarı ve sahil yürüyüşleri şehrin öne çıkan deneyimleridir.

## Jeju adası

Volkanik kökenli Jeju adası, krater tepeleri, şelaleleri, lav tüpleri ve sahilleriyle doğa severler için idealdir. Kore'de balayı adası olarak da bilinir. Adayı araç kiralayarak gezmek esneklik sağlar.

## Gyeongju

Antik bir krallığın başkenti olan Gyeongju, tarihi tapınakları ve mezar tepeleriyle açık hava müzesi gibidir. Seul ile Busan arasındaki rotaya kolayca eklenebilir.

## Mutfak

Kore mutfağı ızgara etler, fermente sebzeler, çorbalar ve sokak lezzetleriyle zengindir. Bazı yemekler acı olabilir; sipariş verirken acı seviyesini sormak faydalıdır. Domuz eti içeren yemekler yaygın olduğundan, beslenme tercihiniz varsa içerikleri sorun.

## Ulaşım

Hızlı tren ağı, Seul ile Busan arasında rahat bir yolculuk sağlar. Jeju'ya iç hat uçuşlarıyla ulaşılır. Şehir içinde metro sistemi oldukça gelişmiştir.

## Ne zaman gidilmeli?

İlkbaharda kiraz çiçekleri, sonbaharda renkli yapraklar Kore'nin en güzel manzaralarını sunar. Yaz ayları sıcak, nemli ve yağışlı, kış ayları ise soğuk geçer.

## Kaç gün?

On gün ile iki hafta, Seul, Busan ve Jeju'yu rahat bir tempoda görmek için uygundur.

## Kimlere uygun?

Modern şehir hayatını, kültürel deneyimleri ve doğayı bir arada isteyen, uzun uçuşu göze alan çiftler için uygundur.

${NOT_YD}`,
    faq: [
      { q: "Güney Kore'ye ne zaman gidilmeli?", a: "İlkbaharda kiraz çiçekleri ve sonbaharda renkli yapraklar nedeniyle bu iki mevsim en çok tercih edilen dönemlerdir." },
      { q: "Güney Kore balayı için kaç gün gerekir?", a: "On gün ile iki hafta, Seul, Busan ve Jeju adasını rahatça görmek için uygun bir süredir." },
      { q: "Kore'de helal yemek bulunur mu?", a: "Büyük şehirlerde helal restoranlar bulunur, ancak seçenekler sınırlı olabilir. Önceden araştırma yapmak faydalıdır." },
    ],
    services: SERVIS,
    related: ["japonya-balayi", "vietnam-balayi", "singapur-ve-malezya-balayi", "yurt-disi-balayi-planlama"],
  },
  {
    slug: "londra-balayi",
    title: "Londra Balayı Rehberi: Şehir, Parklar ve Kısa Kaçamaklar",
    metaTitle: "Londra Balayı Rehberi: Gezilecek Yerler ve Rota",
    description: "Londra'da balayı için tarihi yapılar, nehir kenarı yürüyüşleri, parklar, müzeler, tiyatro geceleri, pazarlar, çevredeki kırsal kasabalara günübirlik geziler ve mevsim önerileri.",
    audience: "cift",
    topic: "balayi",
    keywords: ["londra balayı", "londra gezi rehberi", "ingiltere balayı", "londra gezilecek yerler", "şehir balayı"],
    image: "/images/kategori/balayi.webp",
    published: D,
    updated: D,
    excerpt: "Tarihi yapılar, parklar ve tiyatro gecelerinin şehri Londra'da bir şehir balayı.",
    body: `Londra, tarih, kültür ve eğlenceyi bir arada sunan dünyanın en canlı şehirlerinden biridir. Plaj yerine müzeler, parklar, tiyatrolar ve şehir yürüyüşleriyle dolu bir balayı isteyen çiftler için ideal bir rotadır.

## Tarihi yapılar

Parlamento binası ve saat kulesi, kraliyet sarayı ve nöbet değişimi töreni, tarihi kale ve köprüler şehrin simgeleridir. Bu noktaları nehir kenarı boyunca yürüyerek birbirine bağlamak, Londra'yı tanımanın en keyifli yoludur.

## Nehir kenarı ve manzara

Thames nehri boyunca uzanan yürüyüş yolları, özellikle akşam saatlerinde ışıklandırılmış binalarla romantik bir atmosfer sunar. Dev dönme dolap ya da yüksek binaların seyir terasları şehri yukarıdan görme imkânı verir. Nehir teknesiyle yapılan bir yolculuk da farklı bir bakış açısı kazandırır.

## Parklar

Londra'nın geniş parkları, şehrin kalabalığından kaçmak için harika alanlardır. Göl kenarında piknik, sabah yürüyüşü ya da kiralık bir kayıkla kısa bir tur, balayına sakin anlar ekler.

## Müzeler

Şehrin büyük müzelerinin birçoğu ücretsiz olarak ziyaret edilebilir. Sanat, tarih ve doğa müzeleri, yağmurlu günlerde de keyifli vakit geçirmenizi sağlar.

## Tiyatro ve gece hayatı

West End bölgesindeki müzikaller ve tiyatro oyunları, Londra balayının vazgeçilmez deneyimlerinden biridir. Biletleri önceden almak daha iyi koltuklar bulmanızı sağlar.

## Pazarlar ve semtler

Tarihi pazarlar, sokak yemekleri ve antika tezgâhlarıyla farklı semtler, şehrin renkli yüzünü gösterir. Her semtin kendine özgü bir karakteri vardır; birkaç farklı bölgeyi keşfetmek seyahati zenginleştirir.

## Günübirlik geziler

Londra'dan trenle kısa sürede ulaşılan tarihi üniversite şehirleri, taş evli kırsal köyler ve sahil kasabaları, şehir temposuna güzel bir mola sağlar.

## Ne zaman gidilmeli?

Geç ilkbahar ve yaz, parklar ve açık hava etkinlikleri için en uygun dönemdir. Aralık ayındaki yılbaşı süslemeleri de ayrı bir atmosfer yaratır. Londra'da hava her mevsim değişken olabilir; şemsiye ve ince bir yağmurluk bulundurun.

## Kaç gün?

Dört ile yedi gün, şehri tanımak ve bir iki günübirlik gezi yapmak için uygun bir süredir.

${NOT_YD}`,
    faq: [
      { q: "Londra balayı için kaç gün yeterli?", a: "Dört ile yedi gün, şehrin ana noktalarını görmek ve günübirlik bir gezi eklemek için uygundur." },
      { q: "Londra'da müzeler ücretli mi?", a: "Büyük müzelerin birçoğu ücretsiz ziyaret edilebilir; özel sergiler ücretli olabilir." },
      { q: "Londra'ya hangi mevsimde gidilmeli?", a: "Geç ilkbahar ve yaz en popüler dönemdir. Hava her mevsim değişken olabileceği için yağmurluk almanız önerilir." },
    ],
    services: SERVIS,
    related: ["paris-balayi", "amsterdam-balayi", "orta-avrupa-balayi", "yurt-disi-balayi-planlama"],
  },
];
