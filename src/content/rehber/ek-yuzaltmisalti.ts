import type { Guide } from "./types";

/** 166. dalga: özel gün mesajları 2 — Ramazan ve Kurban Bayramı, kandil, yılbaşı, eşe teşekkür ve özür, hamilelik müjdesi, doğum tebriki, geçmiş olsun, kayın aileye doğum günü, eşe özlem, nişanlıya doğum günü. */
const D = "2026-12-19";

const NOT_SOZ = "> **Not:** Bu sayfadaki cümleler DüğünOS ekibi tarafından örnek olarak yazılmıştır. Dilediğiniz gibi uyarlayabilirsiniz; şarkı sözü ve başkasına ait şiir paylaşırken eserin sahibini belirtmeyi unutmayın.";

const HEDIYE = [
  { label: "Çiçekçi", href: "/kategori/cicekci" },
  { label: "Takı", href: "/kategori/taki" },
];

export const EK_YUZALTMISALTI: Guide[] = [
  {
    slug: "ramazan-bayrami-mesajlari",
    title: "Ramazan Bayramı Mesajları: Aileye, Eşe ve Kayın Aileye",
    metaTitle: "Ramazan Bayramı Mesajları: Özgün Kısa ve Uzun Tebrikler",
    description: "Ramazan Bayramı için özgün tebrik mesajları: eşe, anne babaya, kayın aileye, nişanlıya ve arkadaşlara kısa ve uzun mesajlar, yeni evli çiftler için ilk bayram notları.",
    audience: "cift",
    keywords: ["ramazan bayramı mesajları", "bayram tebrik mesajı", "kayınvalideye bayram mesajı", "eşe bayram mesajı", "şeker bayramı mesajları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evlendikten sonraki ilk bayramda iki aileye de gönül alan tebrikler.",
    body: `Ramazan Bayramı, yeni evli çiftler için iki ailenin birden bayramlaşıldığı ilk büyük gündür. Bayram ziyaretlerine gidemediğiniz büyüklerinize, uzaktaki akrabalarınıza ya da kayın ailenize göndereceğiniz bir mesaj, gönül bağını güçlendirir. Aşağıdaki örnekleri kişiselleştirerek kullanabilirsiniz.

## Kısa bayram mesajları

- Bayramınız mübarek olsun, sofranız bereketli, gönlünüz huzurlu olsun.
- Ramazan boyunca kurulan sofraların bereketi bayramda da evinizden eksik olmasın.
- Tatlı bir bayram geçirmeniz dileğiyle, ellerinizden öperiz.
- Nice sağlıklı ve huzurlu bayramlara, hep birlikte.

## Eşe bayram mesajı

- Evliliğimizin ilk bayramını seninle karşılamak bana dünyanın en güzel hediyesi.
- Bu bayram iki aileyi birden ziyaret edeceğiz ama benim bayramım yanımda olman.
- Her bayram sabahı seninle uyanmak istiyorum. Bayramın mübarek olsun, canım eşim.

## Kayın aileye bayram mesajı

- Sevgili annem ve babam, ailenize katıldığım bu ilk bayramda sizi çok düşünüyorum. Bayramınız mübarek olsun, ellerinizden öperim.
- Bu bayram yanınızda olamasak da kalbimiz sizinle. Sağlıkla nice bayramlar görmenizi dileriz.
- Bizi evladınız gibi bağrınıza bastığınız için teşekkür ederiz. Bayramınız kutlu olsun.

## Anne babaya ve büyüklere

- Bayram sabahı ilk aklıma gelen sizin dualarınız. Ellerinizden öperim, bayramınız mübarek olsun.
- Evimizi kurduk ama gönlümüz hep sizin evinizde. Sağlıklı ve huzurlu bir bayram geçirin.
- Bayram harçlığımızı artık biz torunlara vereceğiz ama sizin duanız hep başımızın üstünde.

## Nişanlıya ve arkadaşlara

- Bu bayram ailelerimizin arasında bayramlaşan son nişanlı bayramımız olsun. Bayramın kutlu olsun.
- Bayram tatlınız bol, telefonunuz bayram mesajıyla dolu olsun. İyi bayramlar.
- Aynı sofraya oturamasak da aynı duaları ediyoruz. Mutlu bayramlar.

## Mesajı kişiselleştirme

Toplu gönderilen mesajlar yerine her kişiye adıyla hitap etmek, mesajı çok daha samimi kılar. Kayın ailenize yazarken onlara nasıl hitap ettiğinize dikkat edin; anne baba diyorsanız mesajda da aynı hitabı kullanın. Bayram ziyaretine gidemeyecekseniz kısa bir sesli mesaj ya da görüntülü arama, yazılı mesajdan çok daha değerli karşılanır. Büyüklerinize gönderilen mesajlarda el öpme ve dua ifadeleri geleneksel bir saygı göstergesidir.

${NOT_SOZ}`,
    faq: [
      { q: "Bayram mesajı ne zaman gönderilir?", a: "Genellikle bayram sabahı ya da arife akşamı gönderilir. Büyüklere sabah erken saatte yazmak saygı göstergesidir." },
      { q: "Kayın aileye bayram mesajı mı yoksa telefon mu?", a: "Mümkünse telefonla aramak daha samimidir. Arayamıyorsanız kişisel bir mesaj gönderin." },
      { q: "Toplu bayram mesajı göndermek uygun mu?", a: "Arkadaşlar için olabilir, ancak aile büyüklerine kişisel mesaj göndermek daha uygundur." },
    ],
    services: HEDIYE,
    related: ["gelinin-ilk-bayrami", "damadin-ilk-bayrami", "bayramda-hangi-aileye-gidilir"],
  },
  {
    slug: "kurban-bayrami-mesajlari",
    title: "Kurban Bayramı Mesajları: Aileye ve Eşe Tebrikler",
    metaTitle: "Kurban Bayramı Mesajları: Özgün Kısa ve Anlamlı Tebrikler",
    description: "Kurban Bayramı için özgün tebrik mesajları: eşe, aileye, kayın aileye ve arkadaşlara kısa ve uzun mesajlar, paylaşma ve dayanışma vurgulu anlamlı tebrikler.",
    audience: "cift",
    keywords: ["kurban bayramı mesajları", "kurban bayramı tebrik", "kayın aileye bayram mesajı", "anlamlı bayram mesajları", "eşe kurban bayramı mesajı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Paylaşmanın ve birlikteliğin bayramına yakışan özgün tebrik mesajları.",
    body: `Kurban Bayramı, paylaşmanın, yardımlaşmanın ve aile birliğinin öne çıktığı bir bayramdır. Yeni evli çiftler için bu bayram, kendi evlerinden ilk kez misafir ağırladıkları ya da iki aile arasında ziyaretleri planladıkları bir dönem olabilir. Aşağıdaki mesajlar, sevdiklerinize bayram dileklerinizi iletmeniz için örnek olarak hazırlanmıştır.

## Kısa Kurban Bayramı mesajları

- Paylaştıkça çoğalan bereketin evinizden eksik olmaması dileğiyle, bayramınız mübarek olsun.
- Kurban Bayramınız kutlu, sofralarınız kalabalık, gönlünüz ferah olsun.
- Bayramın getirdiği huzur ve birlik tüm yıl evinizde olsun.
- Nice sağlıklı bayramlara, sevdiklerinizle birlikte.

## Eşe bayram mesajı

- Seninle aynı sofrayı paylaşmak, her bayramı daha anlamlı kılıyor. Bayramın mübarek olsun.
- Bu bayram ilk kez kendi evimizde misafir ağırlayacağız. Her şeyi seninle yapmak çok güzel.
- Paylaşmayı en güzel sen öğrettin bana. İyi bayramlar, hayat arkadaşım.

## Kayın aileye ve büyüklere

- Sevgili annem ve babam, bayramınızı en içten dileklerimle kutlar, ellerinizden öperim.
- Bu bayram yanınızda olamıyoruz ama dualarınızı hep yanımızda hissediyoruz. Bayramınız mübarek olsun.
- Bizi bir aile yapan sizlerin emeğine teşekkür ederiz. Sağlıkla nice bayramlara.

## Uzaktaki akrabalara

- Kilometreler aramıza girse de bayram sofranızda aklımız sizinle. Hayırlı bayramlar.
- Bu bayramda sizi özlemle anıyoruz. Bir sonraki bayramda aynı sofrada buluşmak dileğiyle.
- Bayram vesilesiyle hal hatır sormak istedik. Sağlıklı ve huzurlu günler dileriz.

## Arkadaşlara

- Bayram tatili dinlendirici, sofralar lezzetli geçsin. İyi bayramlar.
- Bu bayram yolda olanlara selamet, evde olanlara huzur diliyorum.
- Bayram ziyaretleri bitince bir kahvede buluşalım. Mutlu bayramlar.

## Yeni evli çiftler için ipuçları

Evlendikten sonraki ilk Kurban Bayramı'nda iki ailenin bayram geleneklerini öğrenmek önemlidir. Kimi ailede bayramın ilk günü büyüklerin evinde toplanılır, kimi ailede ziyaretler günlere bölünür. Bayram mesajlarınızı gönderirken ziyaret planınızı da kısaca belirtmek, ailelerin sizi ne zaman bekleyeceğini bilmesini sağlar. Ziyarete gidemediğiniz yakınlarınızı mutlaka arayın; bayramda bir telefon, uzun bir mesajdan daha çok gönül alır.

${NOT_SOZ}`,
    faq: [
      { q: "Kurban Bayramı mesajında nelere dikkat edilmeli?", a: "Paylaşma, birlik ve dua vurgusu öne çıkar. Hitap ettiğiniz kişiye göre resmi ya da samimi bir dil seçin." },
      { q: "Bayram mesajı kaçıncı gün gönderilir?", a: "Genellikle arife akşamı ya da bayramın ilk sabahı gönderilir." },
      { q: "Kayın aileye mesaj kimin adına yazılır?", a: "Çift olarak ikinizin adına yazmak yaygın ve samimi bir yöntemdir." },
    ],
    services: HEDIYE,
    related: ["ramazan-bayrami-mesajlari", "bayram-ikramlari", "bayramda-hangi-aileye-gidilir"],
  },
  {
    slug: "kandil-mesajlari",
    title: "Kandil Mesajları: Aileye ve Sevdiklere Özgün Dualar",
    metaTitle: "Kandil Mesajları: Kısa, Anlamlı ve Özgün Kandil Tebrikleri",
    description: "Kandil geceleri için özgün ve anlamlı mesajlar: aileye, eşe, kayın aileye ve arkadaşlara kısa dualar, mesaj gönderirken dikkat edilecek nezaket kuralları.",
    audience: "cift",
    keywords: ["kandil mesajları", "kandiliniz mübarek olsun", "anlamlı kandil mesajı", "kayınvalideye kandil mesajı", "kısa kandil mesajları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kandil gecelerinde sevdiklerinize sade ve içten dualar.",
    body: `Kandil geceleri, pek çok ailede dua edilen, büyüklerin arandığı ve hal hatır sorulan özel gecelerdir. Yeni evli çiftler için kandil, kayın aileye ve büyüklerine yakınlık göstermenin güzel bir vesilesi olabilir. Aşağıdaki mesajlar sade, içten ve herkesin gönül rahatlığıyla kullanabileceği şekilde hazırlanmıştır.

## Kısa kandil mesajları

- Kandiliniz mübarek olsun. Dualarınızda bizi de unutmayın.
- Bu mübarek gecede gönlünüz huzurla, eviniz bereketle dolsun.
- Kandil gecesinin nuru evinizi aydınlatsın. Hayırlı kandiller.
- Edilen dualar kabul, gönüller ferah olsun. Kandiliniz mübarek olsun.

## Anne babaya ve büyüklere

- Sevgili annem, babam; bu mübarek gecede ellerinizden öper, dualarınızı beklerim. Kandiliniz mübarek olsun.
- Sizin dualarınızla büyüdük, şimdi kendi yuvamızı kurduk. Bu gece de dualarınızda bizi anın. Hayırlı kandiller.
- Sağlıkla, huzurla nice kandillere. Ellerinizden öperiz.

## Kayın aileye

- Kandil gecenizi en içten dileklerimle kutlar, ellerinizden öperim. Dualarınızda bizi de anmanız dileğiyle.
- Ailenize katıldığım bu yılın ilk kandilinde sizi saygıyla anıyorum. Kandiliniz mübarek olsun.
- Evimizin huzuru için ettiğiniz dualara teşekkür ederiz. Hayırlı kandiller.

## Eşe ve nişanlıya

- Bu gece yuvamız için, sağlığımız için ve birlikte geçireceğimiz yıllar için dua ediyorum. Kandilin mübarek olsun.
- Dualarımın en güzel yerinde sen varsın. Hayırlı kandiller, canım.
- Seninle kurduğumuz yuvanın huzurunun daim olması dileğiyle. Kandilin mübarek olsun.

## Mesaj gönderirken nezaket

Kandil mesajları kişisel bir dua niteliği taşıdığı için kısa ve sade tutulduğunda daha içten karşılanır. Görsellerle dolu zincir mesajlar yerine kendi cümlelerinizle yazılmış bir mesaj daha değerlidir. Gece geç saatte büyüklerinize mesaj göndermekten kaçının; akşam saatlerinde ya da kandil gününün sabahında yazmak daha uygundur. Herkesin inanç ve gelenek pratiklerinin farklı olabileceğini düşünerek mesajlarınızı saygılı ve kapsayıcı bir dille yazın.

## Arkadaşlara

- Bu güzel gecede tüm dualarınız kabul olsun. Hayırlı kandiller.
- Gönlünüzde huzur, evinizde bereket eksik olmasın. Kandiliniz mübarek olsun.
- Bu gece sevdiklerinizle huzurlu bir akşam geçirmeniz dileğiyle.

${NOT_SOZ}`,
    faq: [
      { q: "Kandil mesajı ne zaman gönderilir?", a: "Genellikle kandil akşamı ya da o günün içinde gönderilir. Büyüklere geç saatte mesaj atmamaya özen gösterin." },
      { q: "Kandil mesajı uzun mu olmalı?", a: "Kısa ve içten mesajlar daha uygun karşılanır." },
      { q: "Kayınvalideye kandil mesajı nasıl yazılır?", a: "Saygılı bir hitapla, el öpme ve dua ifadeleriyle kısa bir mesaj yazabilirsiniz." },
    ],
    services: HEDIYE,
    related: ["nisanliya-kandil-hediyesi", "ramazan-bayrami-mesajlari", "kayinvalide-ile-iliski"],
  },
  {
    slug: "yilbasi-mesajlari-ese-ve-sevgiliye",
    title: "Yılbaşı Mesajları: Eşe, Sevgiliye ve Aileye",
    metaTitle: "Yılbaşı Mesajları: Eşe ve Sevgiliye Romantik Yeni Yıl Sözleri",
    description: "Yeni yıl için özgün mesajlar: eşe ve sevgiliye romantik yılbaşı sözleri, nişanlıya düğün yılı mesajları, aileye ve arkadaşlara kısa yeni yıl dilekleri.",
    audience: "cift",
    keywords: ["yılbaşı mesajları", "eşe yılbaşı mesajı", "sevgiliye yeni yıl mesajı", "romantik yılbaşı sözleri", "yeni yıl dilekleri"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni yıla birlikte girerken eşinize ve sevdiklerinize özgün dilekler.",
    body: `Yılbaşı, geride kalan yılı değerlendirmek ve yeni yıl için dilek tutmak için güzel bir fırsattır. Evliliğinizin ilk yılbaşı, düğün yılına giren nişanlılar ya da yıllardır birlikte olan çiftler için yeni yıl mesajları farklı bir anlam taşır. Aşağıdaki örnekleri kendi hikâyenize göre uyarlayabilirsiniz.

## Eşe yılbaşı mesajları

- Geçen yılın en güzel anı seninle evlendiğim gündü. Yeni yılda da her günümüz öyle olsun.
- Yeni yılda dileğim basit: aynı evde, aynı sofrada, aynı kahkahada seninle olmak.
- Bu yıl birlikte bir yuva kurduk. Yeni yılda o yuvayı sevgiyle doldurmaya devam edelim.
- Takvim değişiyor ama sana olan sevgim hep aynı yerde duruyor. Mutlu yıllar, canım eşim.

## Nişanlıya: düğün yılı mesajları

- Bu yıl, adımızın yan yana yazılacağı yıl. Yeni yılımız ve yuvamız kutlu olsun.
- Takvimde düğün tarihimizi işaretledim. Yeni yılda en büyük dileğim o güne seninle el ele varmak.
- Yılın her ayını birlikte planlayacağız ama en güzel gününü zaten biliyoruz. Mutlu yıllar, nişanlım.

## Sevgiliye kısa ve romantik

- Gece yarısı saat çalarken aklımdaki tek kişi sensin.
- Yeni yılda bütün dileklerim senin adını taşıyor.
- Bu yılın bana en güzel hediyesi sendin; yeni yılda da sen ol.

## Aileye ve kayın aileye

- Yeni yılın size sağlık, huzur ve bol mutluluk getirmesini dileriz. Ellerinizden öperiz.
- Bu yıl ailemiz büyüdü, kalbimiz genişledi. Yeni yılda hep birlikte nice güzel günler görmek dileğiyle.
- Bizi her zaman destekleyen sevgili ailemize mutlu, sağlıklı bir yeni yıl dileriz.

## Arkadaşlara

- Yeni yılda dertler az, kahkahalar bol olsun.
- Geçen yılın yorgunluğu geride kalsın, yeni yıl sana sürprizlerle gelsin.
- Yeni yılda aynı masada daha çok buluşalım. Mutlu yıllar.

## Yılbaşında birlikte yapılabilecekler

Mesajın yanında küçük bir ritüel, yeni yıla girişi daha anlamlı kılabilir. Eşinizle birlikte geçen yılın en güzel anlarını bir kâğıda yazıp kavanoza koyabilir, yeni yıl için ortak hedeflerinizi belirleyebilirsiniz. El yazısıyla bir yeni yıl kartı yazmak ya da yeni yılın ilk kahvaltısını birlikte hazırlamak da hatırlanacak küçük jestlerdir. Düğün yılına giren nişanlılar için yeni yıl, düğün planlama takvimini birlikte gözden geçirmek için de iyi bir başlangıçtır.

${NOT_SOZ}`,
    faq: [
      { q: "Eşe yılbaşı mesajı ne zaman gönderilir?", a: "Gece yarısı saat on ikide göndermek klasiktir. Aynı ortamdaysanız mesajı bir kart olarak da verebilirsiniz." },
      { q: "Yılbaşı mesajı kısa mı olmalı?", a: "Arkadaşlara kısa, eşe ve aileye daha kişisel ve uzun mesajlar uygundur." },
      { q: "Kayın aileye yılbaşı mesajı atılır mı?", a: "Ailenin geleneğine bağlıdır. Kısa bir sağlık ve mutluluk dileği genellikle güzel karşılanır." },
    ],
    services: HEDIYE,
    related: ["ese-romantik-mesajlar", "aralik-ayinda-dugun", "evlilik-yildonumu-mesajlari"],
  },
  {
    slug: "ese-tesekkur-mesajlari",
    title: "Eşe Teşekkür Mesajları: Emeğini Gördüğünü Söyleyin",
    metaTitle: "Eşe Teşekkür Mesajları: Takdir ve Minnet Sözleri",
    description: "Eşinize teşekkür etmek için özgün mesajlar: günlük emek için takdir, zor günlerde destek, ailesine teşekkür ve kendi teşekkür notunuzu yazma ipuçları.",
    audience: "cift",
    keywords: ["eşe teşekkür mesajı", "kocama teşekkür sözleri", "karıma teşekkür mesajı", "eşe minnet sözleri", "eşime takdir mesajı"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Görülmeyen emeği görmek: eşinize içten teşekkür mesajları.",
    body: `Evlilikte en çok ihmal edilen cümlelerden biri basit bir teşekkürdür. Günlük işler, iş yükü ve aile sorumlulukları arasında eşinizin emeğini gördüğünüzü söylemek, ilişkideki sıcaklığı korur. Aşağıdaki mesajlar, küçük ve büyük emekler için teşekkür etmenize yardımcı olacak örneklerdir.

## Günlük emek için

- Sabah kahvemi hazırladığın için teşekkür ederim. Küçük şeylerde bile beni düşündüğünü biliyorum.
- Yorgun geldiğim akşam sofrayı hazır bulmak beni çok mutlu etti. Eline sağlık, canım.
- Evimizin bu kadar huzurlu olmasında senin emeğin çok büyük. Teşekkür ederim.
- Bugün çocukla sen ilgilendin, ben dinlenebildim. Bunu çok değerli buluyorum.

## Zor günlerde destek için

- En zor haftamda bir kez bile şikâyet etmeden yanımda durdun. Sana minnettarım.
- Kararsız kaldığımda bana inandığın için teşekkür ederim. Sensiz bu adımı atamazdım.
- Hastayken bana baktığın günleri hiç unutmayacağım. İyi ki varsın.

## Düğün ve ev kurma sürecindeki emek için

- Düğün hazırlıkları boyunca her ayrıntıyla ilgilendin. O güzel günü bize sen hediye ettin.
- Evimizi kurarken gösterdiğin sabır ve özen için sana çok teşekkür ederim.
- Taşınma gününün yorgunluğunu bile seninle güzel hatırlıyorum. Emeğine sağlık.

## Eşin ailesine teşekkür

- Annenlerin bize her zaman kapılarını açması için onlara da çok teşekkür ediyorum. Lütfen benden selam söyle.
- Babanın bize verdiği destek için minnettarım. Onlara bir akşam yemek hazırlayalım mı?

## Teşekkürü somut yapmak

Etkili bir teşekkür, genel bir övgüden çok somut bir davranışı fark ettiğinizi gösterir. "Her şey için teşekkürler" yerine "Dün annemi hastaneye götürdüğün için teşekkür ederim" demek, eşinize emeğinin görüldüğünü hissettirir. Teşekkürü yalnızca mesajla değil, yüz yüze ve davranışla da göstermek önemlidir: eşinizin üstlendiği bir işi bir sonraki sefer siz üstlenmek, en güçlü teşekkür şekillerinden biridir.

## Kısa notlar

- Teşekkürler, ekip arkadaşım.
- Sen olmasan yapamazdım.
- Emeğini görüyorum ve çok seviyorum.
- Bugünkü kahramanım sensin.

${NOT_SOZ}`,
    faq: [
      { q: "Eşe neden teşekkür etmek gerekir?", a: "Teşekkür, emeğin fark edildiğini gösterir ve ilişkideki karşılıklı takdiri güçlendirir." },
      { q: "Teşekkür mesajı mı yüz yüze teşekkür mü?", a: "İkisi de değerlidir. Mesaj gün içinde sürpriz yaratır, yüz yüze teşekkür ise daha kalıcı etki bırakır." },
      { q: "Küçük şeyler için teşekkür etmek abartı mı?", a: "Hayır. Küçük şeylere teşekkür etmek, günlük hayatta takdiri canlı tutar." },
    ],
    services: HEDIYE,
    related: ["evlilikte-takdir-ve-tesekkur", "ese-romantik-mesajlar", "evlilikte-ev-isleri-paylasimi"],
  },
  {
    slug: "ese-ozur-mesajlari",
    title: "Eşe Özür Mesajları: Gönül Almak İçin Özgün Sözler",
    metaTitle: "Eşe Özür Mesajları: Kırgınlığı Onaran Samimi Sözler",
    description: "Eşinize özür dilemek için özgün mesajlar: kısa gönül alma notları, tartışma sonrası samimi özürler, içten bir özrün öğeleri ve mesajdan sonra yapılacaklar.",
    audience: "cift",
    keywords: ["eşe özür mesajı", "kocamdan özür dileme", "karımdan özür mesajı", "gönül alma mesajları", "barışma mesajları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Tartışmanın ardından gönül almak için samimi özür mesajları.",
    body: `Her evlilikte kırgınlıklar ve tartışmalar olur. Önemli olan, hata yaptığınızda bunu kabul edip ilişkiyi onarabilmektir. Bir özür mesajı, yüz yüze konuşmanın yerini tutmaz; ama ilk adımı atmak, buzları eritmek ve konuşmaya kapı açmak için güçlü bir araçtır.

## Kısa gönül alma mesajları

- Haklıydın, ben acele ettim. Özür dilerim.
- Sesimi yükselttiğim için çok üzgünüm. Akşam konuşabilir miyiz?
- Kırgın olman beni çok üzüyor. Gönlünü almak istiyorum.
- Seninle tartışmak istemiyorum, seni anlamak istiyorum.

## Tartışma sonrası samimi özür

- Dün akşam söylediklerim haksızdı. Yorgunluğumu senden çıkardım ve bunu hak etmedin. Özür dilerim; bir daha böyle olmaması için dikkat edeceğim.
- Seni dinlemek yerine kendimi savundum. Şimdi düşününce ne kadar kırıldığını anlıyorum. Bu akşam seni gerçekten dinlemek istiyorum.
- Ailen hakkında söylediklerim yanlıştı. Onlara da sana da saygısızlık ettim. Özür dilerim.

## Unutulan bir şey için

- Yıl dönümümüzü unuttuğum için çok mahcubum. Bunu telafi etmek istiyorum; bu hafta sonu tamamen senin.
- Sana söz verdiğim işi yapmadım ve bu senin yükünü artırdı. Özür dilerim, bugün hallediyorum.
- Önemli günündeki telefonuna dönemedim. Seni yalnız bıraktığım için üzgünüm.

## İçten bir özrün öğeleri

Samimi bir özür genellikle birkaç öğe içerir: ne yaptığınızı açıkça kabul etmek, karşı tarafın nasıl hissettiğini anladığınızı göstermek, sorumluluk almak ve tekrarlamamak için ne yapacağınızı söylemek. "Kırıldıysan özür dilerim" gibi koşullu cümleler, sorumluluğu karşı tarafa yükler ve çoğu zaman kırgınlığı artırır. Özrün ardından gelen "ama" da özrün etkisini azaltır.

## Mesajdan sonra

Özür mesajı bir başlangıçtır. Eşiniz hemen yanıt vermeyebilir; ona zaman tanıyın ve ısrarcı olmayın. Sakinleştiğinizde yüz yüze konuşun. Küçük bir jest, örneğin sevdiği bir yemeği hazırlamak ya da bir çiçek almak gönül almayı destekleyebilir, ancak sorunun konuşulmasının yerini tutmaz. Tekrarlayan tartışmalarda bir aile danışmanından destek almak da değerlendirilebilir.

${NOT_SOZ}`,
    faq: [
      { q: "Özür mesajla mı yüz yüze mi dilenmeli?", a: "Mesaj ilk adım olabilir, ancak asıl konuşmanın yüz yüze yapılması daha sağlıklıdır." },
      { q: "Eşim özrümü kabul etmezse ne yapmalıyım?", a: "Zaman tanıyın, ısrar etmeyin ve sözlerinizle tutarlı davranın." },
      { q: "Kim önce özür dilemeli?", a: "Hatayı fark eden ilk adımı atabilir. Önce özür dilemek zayıflık değil, ilişkiye verilen değerin göstergesidir." },
    ],
    services: HEDIYE,
    related: ["evlilikte-ozur-dilemek", "evlilikte-iletisim", "ese-romantik-mesajlar"],
  },
  {
    slug: "hamilelik-mujdesi-mesajlari",
    title: "Hamilelik Müjdesi: Aileye ve Eşe Duyuru Mesajları",
    metaTitle: "Hamilelik Müjdesi Mesajları ve Yaratıcı Duyuru Fikirleri",
    description: "Hamileliği aileye, eşe ve arkadaşlara duyurmak için özgün mesajlar, büyükanne ve büyükbabalara yaratıcı müjde fikirleri, ne zaman ve nasıl paylaşılacağına dair öneriler.",
    audience: "cift",
    keywords: ["hamilelik müjdesi mesajı", "bebek müjdesi", "hamileliği aileye söyleme", "eşe hamilelik sürprizi", "hamilelik duyurusu"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Aileye en güzel haberi vermek için müjde mesajları ve fikirler.",
    body: `Bir bebek haberi, iki aile için de büyük bir sevinçtir. Bu haberi nasıl ve ne zaman paylaşacağınız tamamen size ve eşinize aittir. Kimi çiftler haberi önce en yakın aile üyeleriyle paylaşmayı, kimileri ise bir süre kendilerine saklamayı tercih eder. Aşağıda eşinize, ailelerinize ve arkadaşlarınıza müjdeyi verirken kullanabileceğiniz örnekler var.

## Eşe müjde mesajları

- Evimize küçük bir misafir geliyor. Artık biz üç kişiyiz.
- Bugün sana anlatmam gereken çok güzel bir haberim var; akşam erken gel, sana bir hediyem var.
- Seninle kurduğumuz yuva büyüyor. Baba olmaya hazır mısın?

## Anne babaya ve kayın aileye

- Sevgili annem, babam; size bir müjdemiz var: yakında büyükanne ve büyükbaba oluyorsunuz.
- Bu yıl ailemize yeni bir üye katılacak. Dualarınızı bekliyoruz.
- Torununuzun ilk ziyareti için şimdiden hazırlanın. Müjdemizi verdik.

## Arkadaşlara

- Ekibimiz büyüyor: yakında aramıza küçük bir üye katılıyor.
- Yeni bir maceraya başlıyoruz, adı henüz belli değil ama şimdiden çok seviliyor.
- Bebek kıyafetleri için önerilerinizi bekliyoruz, sebebini tahmin edersiniz.

## Yaratıcı müjde fikirleri

Büyükanne ve büyükbabalara haberi vermek için küçük bir kutunun içine bir çift bebek patiği koyabilirsiniz. Akşam yemeğinde "büyükanne" ve "büyükbaba" yazan kupalarda çay ikram etmek de hatırlanacak bir sürpriz olur. Aile fotoğrafı çekerken "peynir" yerine bir müjde cümlesi söylemek ve tepkileri videoya kaydetmek de sık tercih edilen bir yöntemdir. Kardeşlere ise teyze, hala, amca ya da dayı olacaklarını yazan küçük bir kartla haber verebilirsiniz.

## Ne zaman paylaşmalı?

Haberi ne zaman paylaşacağınız tamamen kişisel bir karardır. Birçok çift, ilk doktor kontrollerinden sonra ve kendilerini hazır hissettiklerinde paylaşmayı tercih eder. Sosyal medyada paylaşmadan önce ailelerinize kendiniz haber vermeniz, onları başkalarından duymalarının önüne geçer. Bu süreçte eşinizle birlikte karar vermek önemlidir.

> **Önemli:** Hamilelik sürecine dair tıbbi takip, kontroller ve sağlıkla ilgili tüm sorular için doktorunuza danışın. Bu sayfa yalnızca müjde mesajlarına ilişkin örnekler sunar.

${NOT_SOZ}`,
    faq: [
      { q: "Hamilelik haberi önce kime verilir?", a: "Genellikle önce eşe, ardından iki tarafın anne babasına verilir. Sıralama tamamen çiftin tercihidir." },
      { q: "Hamilelik sosyal medyada ne zaman paylaşılır?", a: "Kendinizi hazır hissettiğinizde ve yakın ailenize haber verdikten sonra paylaşmanız önerilir." },
      { q: "İki aileye aynı anda mı söylenmeli?", a: "Mümkünse aynı gün ya da yakın zamanda söylemek, iki tarafın da kendini değerli hissetmesini sağlar." },
    ],
    services: HEDIYE,
    related: ["hamile-gelin-rehberi", "cocuk-sahibi-olma-konusmasi", "dogum-tebrik-mesajlari"],
  },
  {
    slug: "dogum-tebrik-mesajlari",
    title: "Doğum Tebrik Mesajları: Yeni Bebek ve Ailesine",
    metaTitle: "Doğum Tebrik Mesajları: Yeni Doğan Bebek İçin Özgün Dilekler",
    description: "Yeni doğan bebek için özgün tebrik mesajları: anne ve babaya, kardeşe, arkadaşa ve akrabaya kısa ve uzun dilekler, hastane ve ev ziyaretinde nezaket önerileri.",
    audience: "cift",
    keywords: ["doğum tebrik mesajı", "yeni doğan bebek mesajı", "hayırlı olsun bebek mesajı", "bebek doğum kutlama", "yeni anne babaya mesaj"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni dünyaya gelen bebek ve ailesi için içten dilekler.",
    body: `Bir bebeğin dünyaya gelmesi, ailenin ve arkadaş çevresinin en sevindirici anlarından biridir. Yeni anne ve babaya gönderilen bir tebrik mesajı, onları bu yoğun günlerde hatırladığınızı gösterir. Aşağıdaki örnekler, farklı yakınlık düzeylerine uygun olarak hazırlanmıştır.

## Kısa tebrik mesajları

- Minik bebeğiniz hayırlı olsun, sağlıkla büyüsün.
- Ailenize katılan yeni üyeye hoş geldin diyoruz. Anne ve babasına sağlıklı günler.
- Evinize neşe getiren bebeğiniz bol şanslı ve uzun ömürlü olsun.
- Gözünüz aydın, bebeğiniz hayırlı olsun.

## Yeni anne babaya

- Bugün yalnızca bir bebek doğmadı, bir anne ve bir baba da doğdu. Yeni rolünüz hayırlı olsun.
- Uykusuz gecelerin her biri, ilk gülüşünü gördüğünüzde unutulacak. Sağlıkla büyütün.
- Size en güzel dileklerimizi gönderiyoruz. Bir ihtiyacınız olursa biz buradayız.

## Kardeşe ve yakın akrabaya

- Teyze olmanın sevinci anlatılamaz. Kardeşim, bebeğin ve sen sağlıklı olun.
- Ailemizin en küçüğü hoş geldin. Seni şımartmak için sabırsızlanıyoruz.
- Annemle babam artık büyükanne ve büyükbaba. Ailemiz büyüdü, kalbimiz genişledi.

## Arkadaşlara ve iş arkadaşlarına

- Ailenize yeni katılan üyeyi tebrik ederiz. Sağlıklı ve mutlu günler dileriz.
- Bebeğiniz hayırlı olsun. Dinlenmeye ve aileye zaman ayırmanızı dileriz.
- Aramıza yeni katılan minik dostu tebrik ediyoruz.

## Ziyarette nezaket

Doğumdan sonraki ilk günler anne ve bebek için dinlenme dönemidir. Hastane ya da ev ziyaretinden önce mutlaka haber alın ve ailenin uygun olduğu zamanı bekleyin. Ziyareti kısa tutun, hastaysanız ertelemeyi tercih edin ve bebeği kucağa almadan önce ellerinizi yıkayın. Hediye olarak bebek ihtiyaçlarının yanı sıra anneye yönelik küçük bir jest ya da aileye hazır bir yemek götürmek çok değerli karşılanır.

> **Not:** Yenidoğan ziyaretleriyle ilgili sağlık önerileri için ailenin doktoruna danışmasını tavsiye edebilirsiniz; ailenin koyduğu kurallara uymak en doğru yaklaşımdır.

## Kart için uzun mesaj

Hayatınıza katılan bu minik mucize, evinizi kahkahayla, gecelerinizi masallarla dolduracak. Onu büyütürken her anın tadını çıkarın; çünkü zaman çok hızlı geçiyor. Bebeğinizin sağlıkla, sevgiyle ve iyi insanlarla çevrili bir hayatı olması dileğiyle. Kucak dolusu sevgilerle.

${NOT_SOZ}`,
    faq: [
      { q: "Doğum tebrik mesajı ne zaman gönderilir?", a: "Doğum haberini aldıktan sonra kısa bir mesaj gönderebilirsiniz. Aileye dinlenme fırsatı tanımak için uzun telefon görüşmelerini sonraya bırakın." },
      { q: "Doğumdan sonra ziyarete ne zaman gidilir?", a: "Ailenin uygun gördüğü zamanı beklemek en doğrusudur. Ziyaretten önce mutlaka haber alın." },
      { q: "Doğum hediyesi olarak ne alınır?", a: "Bebek ihtiyaçlarının yanı sıra anneye yönelik küçük bir hediye ya da aileye hazır yemek de güzel bir seçenektir." },
    ],
    services: HEDIYE,
    related: ["hamilelik-mujdesi-mesajlari", "evlilik-tebrik-mesajlari", "yeni-ev-tebrik-mesajlari"],
  },
  {
    slug: "gecmis-olsun-mesajlari",
    title: "Geçmiş Olsun Mesajları: Aileye, Eşe ve Dostlara",
    metaTitle: "Geçmiş Olsun Mesajları: Kısa, Samimi ve Moral Veren Dilekler",
    description: "Hasta ya da ameliyat olmuş sevdiklerinize özgün geçmiş olsun mesajları: eşe, kayın aileye, arkadaşa ve iş arkadaşına kısa ve uzun dilekler, ziyaret nezaketi.",
    audience: "cift",
    keywords: ["geçmiş olsun mesajları", "acil şifalar mesajı", "ameliyat sonrası geçmiş olsun", "kayınvalideye geçmiş olsun", "moral mesajları"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Zor günlerde moral veren, içten geçmiş olsun mesajları.",
    body: `Bir yakınınız hastalandığında ya da ameliyat olduğunda, kısa bir geçmiş olsun mesajı onu düşündüğünüzü ve yanında olduğunuzu gösterir. Bu tür mesajlarda amaç moral vermek ve destek olmaktır; tıbbi tavsiye vermek ya da hastalığın ayrıntılarını sormak yerine sıcak ve sade bir dil kullanmak daha uygundur.

## Kısa geçmiş olsun mesajları

- Geçmiş olsun, acil şifalar diliyorum.
- Bir an önce sağlığına kavuşmanı diliyorum. Bir ihtiyacın olursa buradayım.
- Kendine iyi bak, dinlen. En kısa zamanda ayağa kalkmanı bekliyoruz.
- Seni çok düşünüyoruz. Geçmiş olsun.

## Eşe

- Bugün sadece dinle, bütün işler bende. Geçmiş olsun, canım.
- Seni böyle yorgun görmek beni üzüyor ama yanındayım. Bir an önce iyileş.
- Çorban ocakta, ilacın başucunda, ben de yanındayım. Geçmiş olsun.

## Kayın aileye ve büyüklere

- Sevgili annem, geçmiş olsun. Bir ihtiyacınız olursa çekinmeden söyleyin, hemen geliriz.
- Babacığım, rahatsızlandığınızı duyunca çok üzüldük. Acil şifalar diliyoruz.
- Hastaneden çıktığınızı duyunca çok sevindik. Kendinizi yormayın, dinlenin.

## Arkadaşa ve iş arkadaşına

- İşler bekleyebilir, önce sağlık. Geçmiş olsun.
- Ekip olarak seni çok özledik. Acil şifalar, kendine iyi bak.
- İyileşme sürecinde bir şeye ihtiyacın olursa haber ver. Geçmiş olsun.

## Mesaj yazarken dikkat

Geçmiş olsun mesajında hastalığın ayrıntılarını sormak, kendi deneyimlerinizi uzun uzun anlatmak ya da tedaviyle ilgili tavsiye vermek yorucu olabilir. "Bir ihtiyacın olursa söyle" yerine somut bir yardım teklif etmek daha etkilidir: "Yarın akşam yemeğinizi getireyim mi?" gibi. Hasta kişinin hemen yanıt vermesini beklemeyin; mesajın sonuna "cevap vermene gerek yok" eklemek nazik bir dokunuştur.

> **Önemli:** Sağlıkla ilgili tavsiye ve kararlar için hastanın doktoruna güvenmesini destekleyin; mesajlarınızda tedavi önerisi vermekten kaçının.

## Ziyarette nezaket

Hastane ya da ev ziyaretinden önce mutlaka haber alın. Ziyaretleri kısa tutun, hastanın dinlenmesine izin verin ve kendiniz hastaysanız ziyareti erteleyin. Çiçek götürmeden önce hastanenin kurallarını öğrenmek faydalıdır; bazı servislerde çiçek kabul edilmeyebilir.

${NOT_SOZ}`,
    faq: [
      { q: "Geçmiş olsun mesajı ne zaman gönderilir?", a: "Hastalık ya da ameliyat haberini aldıktan sonra kısa bir mesaj gönderebilirsiniz." },
      { q: "Geçmiş olsun ziyaretinde ne götürülür?", a: "Hastanın durumuna göre meyve, kitap ya da aileye hazır yemek uygun olabilir. Hastane kurallarını önceden öğrenin." },
      { q: "Hastaya ne yazılmamalı?", a: "Hastalığın ayrıntılarını sormak, korkutucu deneyimler anlatmak ve tedavi önermek yerine moral veren sade bir dil kullanın." },
    ],
    services: HEDIYE,
    related: ["kayinvalide-ile-iliski", "ese-tesekkur-mesajlari", "yeni-ev-ecza-dolabi"],
  },
  {
    slug: "kayin-aileye-dogum-gunu-mesaji",
    title: "Kayınvalide ve Kayınpedere Doğum Günü Mesajı",
    metaTitle: "Kayınvalideye ve Kayınpedere Doğum Günü Mesajları",
    description: "Kayınvalideniz ve kayınpederiniz için özgün doğum günü mesajları: saygılı, samimi ve esprili örnekler, kart notları ve doğum günü jesti önerileri.",
    audience: "cift",
    keywords: ["kayınvalideye doğum günü mesajı", "kayınpedere doğum günü mesajı", "kayın aileye doğum günü", "kaynanaya doğum günü mesajı", "kayınbabaya iyi ki doğdun"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kayın ailenizin doğum gününde gönül kazanan özgün mesajlar.",
    body: `Kayın ailenin doğum gününü hatırlamak ve içten bir mesajla kutlamak, aile içindeki bağı güçlendiren küçük ama etkili bir jesttir. Özellikle evliliğin ilk yıllarında bu tür jestler karşılıklı sevgi ve saygının temelini atar. Aşağıdaki örnekleri ilişkinizin samimiyet düzeyine göre seçebilirsiniz.

## Kayınvalideye saygılı mesajlar

- Sevgili annem, doğum gününüzü en içten dileklerimle kutlar, ellerinizden öperim. Nice sağlıklı ve mutlu yıllara.
- Bana bir evlat gibi kucak açtığınız için teşekkür ederim. İyi ki doğdunuz.
- Hayatımın en kıymetli insanını yetiştirdiğiniz için size minnettarım. Doğum gününüz kutlu olsun.

## Kayınvalideye samimi ve esprili

- Dünyanın en güzel dolmasını yapan anneme iyi ki doğdun. Bu yıl tarifini öğretme sözünü tutmanı bekliyorum.
- Oğlunuzu bu kadar iyi yetiştirdiğiniz için doğum gününüzü ayrıca kutluyorum.
- Mutfakta rakibim, hayatta destekçim olan sevgili anneme iyi ki doğdun.

## Kayınpedere mesajlar

- Sevgili babam, doğum gününüzü kutlar, sağlıklı ve huzurlu nice yıllar dilerim.
- Ailemizin direği olduğunuz için teşekkür ederiz. İyi ki doğdunuz.
- Bize her zaman yol gösteren babamıza nice mutlu yıllar. Bu akşam yemeğe bekliyoruz.

## Çift olarak ortak mesaj

- Sevgili annemiz, bu güzel gününüzde ikimiz de sizi çok seviyoruz. Nice sağlıklı yıllara.
- Sevgili babamız, doğum gününüzü kutlar, sizinle daha nice güzel günler geçirmeyi dileriz.
- Doğum gününüzde size bir sürprizimiz var: hafta sonu kahvaltısı bizden.

## Mesajın yanında küçük bir jest

Doğum günü mesajını küçük bir jestle desteklemek etkisini artırır. El yazısıyla yazılmış bir kart, sevdiği bir çiçek, birlikte çekilmiş bir aile fotoğrafının çerçevesi ya da sevdiği bir tatlıyı kendi ellerinizle yapmak değerli karşılanır. Eşinizden kayın ailenizin neleri sevdiğini öğrenmek, doğru jesti seçmenize yardımcı olur. Doğum günlerini telefonunuzun takvimine kaydetmek, unutmamanın en kolay yoludur.

## Hitap meselesi

Kayın ailenize nasıl hitap ettiğiniz, mesajın tonunu da belirler. Anne baba diye hitap ediyorsanız mesajda da aynı hitabı kullanın; henüz bu kadar yakın değilseniz adlarıyla ya da hanım ve bey ekiyle saygılı bir hitap tercih edebilirsiniz. Hitap konusunda emin değilseniz eşinize danışın.

${NOT_SOZ}`,
    faq: [
      { q: "Kayınvalideye doğum günü mesajı nasıl yazılır?", a: "Saygılı bir hitap, kısa bir teşekkür ve sağlık dileğiyle içten bir mesaj yazabilirsiniz." },
      { q: "Kayın aileye doğum günü hediyesi alınmalı mı?", a: "Zorunlu değildir, ancak küçük bir jest ya da kart güzel karşılanır." },
      { q: "Mesajı kim göndermeli?", a: "İkinizin adına ortak bir mesaj ya da her birinizin ayrı mesajı uygundur." },
    ],
    services: HEDIYE,
    related: ["kayinvalideye-anneler-gunu-mesaji", "kayinbabaya-babalar-gunu-mesaji", "kayinvalide-ile-iliski"],
  },
  {
    slug: "ese-ozledim-mesajlari",
    title: "Eşe Özledim Mesajları: Uzaktayken Yakın Hissettiren",
    metaTitle: "Eşe Özledim Mesajları: İş Seyahati ve Uzak Mesafe İçin",
    description: "Eşinizden uzak kaldığınızda gönderebileceğiniz özgün özlem mesajları: iş seyahati, askerlik, uzak mesafe ve kısa ayrılıklar için kısa ve duygusal sözler.",
    audience: "cift",
    keywords: ["eşe özledim mesajı", "kocamı özledim sözleri", "karımı özledim mesajı", "uzak mesafe evlilik mesajı", "eşe özlem sözleri"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Kilometreleri kısaltan, eşinize özgün özlem mesajları.",
    body: `İş seyahatleri, askerlik, nöbetli işler ya da şehirlerarası çalışma düzeni bazen eşleri bir süre ayrı düşürür. Bu dönemlerde gönderilen kısa bir özlem mesajı, aradaki mesafeyi kısaltır ve bağı canlı tutar. Aşağıdaki mesajları kendi rutininize ve ortak anılarınıza göre uyarlayabilirsiniz.

## Kısa özlem mesajları

- Ev sensiz çok sessiz.
- Kahvemi iki fincan hazırladım, alışkanlık işte. Seni özledim.
- Yastığın yerinde ama sen yoksun. Çabuk dön.
- Gün bitmiyor, sen gelmiyorsun. Seni çok özledim.

## İş seyahatindeki eşe

- Toplantıların iyi geçsin ama akşam aramayı unutma; sesini duymadan uyuyamıyorum.
- Dönüşünü sayıyorum. Geldiğinde en sevdiğin yemek sofrada olacak.
- Bu şehirde her şey var ama sen yoksun. Eve dönmek için sabırsızlanıyorum.

## Uzun ayrılıklar için

- Takvimde günleri tek tek çiziyorum. Her çizgi, sana bir adım daha yakın.
- Aramızdaki mesafe ne olursa olsun, kalbim her akşam seninle aynı sofraya oturuyor.
- Seni özlemek zor ama seni beklemek dünyanın en güzel sabrı.

## Esprili özlem mesajları

- Kumanda bende, yatağın tamamı bende ama yine de seni özledim.
- Bulaşıkları kimseyle paylaşamamak beni senin yokluğunda daha çok üzüyor.
- Bitkilerimiz bile seni soruyor, ne cevap vereyim?

## Uzaktayken bağı canlı tutmak

Uzak dönemlerde düzenli bir iletişim rutini oluşturmak, ikiniz için de güven verir. Her akşam aynı saatte kısa bir görüntülü arama, aynı filmi aynı anda izlemek ya da birbirinize günün fotoğrafını göndermek gibi küçük ritüeller bağı güçlendirir. Kısa ayrılıklarda eşinizin çantasına gizlice bırakacağınız bir not, gittiği yerde onu gülümsetebilir. Dönüş gününü birlikte planlamak da beklemeyi kolaylaştırır.

## Dönüş günü için

- Bu akşam evde iki kişiyiz. Hoş geldin, yuvana.
- Kapı çaldığında koşacağım, haberin olsun.
- Bugün dünyanın en mutlu insanıyım, çünkü sen dönüyorsun.

${NOT_SOZ}`,
    faq: [
      { q: "Uzak mesafede eşe ne sıklıkla yazılmalı?", a: "Bir kural yoktur; önemli olan ikinizin de rahat ettiği düzenli bir iletişim rutinidir." },
      { q: "Özlem mesajı eşi üzer mi?", a: "Dengeli bir dille yazılmış özlem mesajı genellikle sevindirir. Sürekli sitem içeren mesajlar ise yük olabilir." },
      { q: "Askerlikteki eşe ne yazılır?", a: "Moral veren, evden haberler içeren ve dönüş gününü hatırlatan mesajlar uygundur." },
    ],
    services: HEDIYE,
    related: ["nisanliya-ozlem-mesajlari", "ese-romantik-mesajlar", "uzak-mesafe-nisanlilik"],
  },
  {
    slug: "nisanliya-dogum-gunu-mesajlari",
    title: "Nişanlıya Doğum Günü Mesajları: Romantik ve Özgün",
    metaTitle: "Nişanlıya Doğum Günü Mesajları ve Romantik Kutlama Sözleri",
    description: "Nişanlınızın doğum günü için özgün mesajlar: romantik, duygusal, esprili ve düğün hazırlığına göz kırpan sözler, kart notu ve sürpriz önerileri.",
    audience: "cift",
    keywords: ["nişanlıya doğum günü mesajı", "nişanlıma iyi ki doğdun", "nişanlıya romantik doğum günü", "nişanlı doğum günü sözleri", "müstakbel eşe doğum günü"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Evlilik öncesi son doğum günlerinden birine yakışan romantik mesajlar.",
    body: `Nişanlılık dönemindeki doğum günleri, evlilik öncesi kutlanan son doğum günlerinden biri olduğu için ayrı bir heyecan taşır. Düğün hazırlıklarının yoğunluğu arasında nişanlınıza yazacağınız içten bir mesaj, ona bu süreçte ne kadar değer verdiğinizi hatırlatır. Aşağıdaki örnekleri kendi hikâyenizle kişiselleştirebilirsiniz.

## Romantik mesajlar

- İyi ki doğdun, iyi ki benim hayatıma doğdun. Seninle geçireceğim tüm doğum günlerini şimdiden sabırsızlıkla bekliyorum.
- Bu yıl doğum gününü nişanlım olarak kutluyorum, seneye eşim olarak kutlayacağım. İyi ki doğdun.
- Yüzüğünü taktığım günden beri her günüm bayram. Bugün ise en güzel bayram.

## Duygusal ve uzun mesaj

Seninle tanıştığım günü hâlâ dün gibi hatırlıyorum. O günden bu yana hayatıma kattığın neşe, sabır ve sevgi için sana minnettarım. Bugün senin günün; ama aslında bana en güzel hediyeyi veren sensin. Birlikte kuracağımız yuvada her doğum gününü yan yana kutlamak dileğiyle. İyi ki doğdun, sevgilim.

## Düğün hazırlığına göz kırpan mesajlar

- Bugün düğün listesi yok, salon görüşmesi yok, sadece sen varsın. İyi ki doğdun.
- Davetli listesine yazdığım en özel isim senin adın. Doğum günün kutlu olsun.
- Hazırlıkların stresini bugünlük unutalım; bütün gün seni şımartacağım.

## Esprili mesajlar

- Bir yaş daha büyüdün ama düğüne kadar hâlâ nişanlımsın, keyfini çıkar.
- Pastadaki mumları saymadım, söz. İyi ki doğdun.
- Doğum günü hediyen bende, düğün hediyelerin sırada.

## Kart ve sürpriz önerileri

Mesajın yanında el yazısıyla bir kart, birlikte çekildiğiniz fotoğraflardan küçük bir albüm ya da ilk buluştuğunuz yere yapılan bir akşam yemeği unutulmaz bir sürpriz olabilir. Nişanlınızın ailesiyle birlikte küçük bir kutlama düzenlemek de iki aile arasındaki bağı güçlendirir. Düğün bütçesini zorlamamak için büyük hediyeler yerine anlamlı ve kişisel jestleri tercih edebilirsiniz.

## Kısa notlar

- İyi ki doğdun, müstakbel eşim.
- Bugün senin günün, yarınlar bizim.
- Hayatımın en güzel hediyesi, iyi ki doğdun.

${NOT_SOZ}`,
    faq: [
      { q: "Nişanlıya doğum günü mesajı ne zaman gönderilir?", a: "Gece yarısı ilk mesajı atmak romantik bir gelenektir. Gün içinde de küçük sürprizlerle devam edebilirsiniz." },
      { q: "Nişanlıya doğum gününde ne hediye alınır?", a: "Kişisel ve anlamlı hediyeler, örneğin fotoğraf albümü ya da özel bir takı, güzel seçeneklerdir." },
      { q: "Nişanlının ailesi de kutlamaya dahil edilmeli mi?", a: "Ailelerin yakınlığına bağlıdır. Küçük bir ortak kutlama iki aileyi yakınlaştırabilir." },
    ],
    services: HEDIYE,
    related: ["nisanliya-dogum-gunu-hediyesi", "ese-dogum-gunu-mesajlari", "nisanliya-ozlem-mesajlari"],
  },
];
