import type { Guide } from "./types";

/** 167. dalga: yeni evde bakım 4 — yanmış tencere, ütü tabanı, klozet, gider kokusu, kombi, balkon, PVC pencere, ekran, duvar lekesi, cam bardak, mutfak hijyeni, evye. */
const D = "2026-12-19";

const NOT_TEMIZLIK = "> **Önemli:** Temizlik ürünlerini birbirine karıştırmayın; çamaşır suyu ile asit ya da amonyak içeren ürünlerin karışması zararlı gaz oluşturabilir. Ürün etiketindeki kullanım ve güvenlik talimatlarına, kumaş ya da yüzey üreticisinin bakım önerilerine uyun ve ortamı havalandırın.";

const BEYAZ = [
  { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];
const TEKSTIL = [
  { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISYEDI: Guide[] = [
  {
    slug: "yanmis-tencere-temizligi",
    title: "Yanmış Tencere Nasıl Temizlenir? Çelik, Döküm ve Teflon",
    metaTitle: "Yanmış Tencere Temizliği: Çelik, Döküm, Granit ve Teflon",
    description: "Dibi tutmuş ve yanmış tencere nasıl temizlenir? Paslanmaz çelik, döküm, granit ve teflon tencerelerde kaynatma, karbonat ve sirke yöntemleri, kaçınılması gerekenler.",
    audience: "cift",
    keywords: ["yanmış tencere temizleme", "dibi tutan tencere", "çelik tencere yanığı", "teflon tava temizliği", "döküm tencere bakımı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Dibi tutmuş tencereyi çizmeden kurtarmanın yolları.",
    body: `Yeni evde yemek yapmayı öğrenirken bir tencerenin dibini tutturmak neredeyse kaçınılmazdır. Yanmış yemek tabakası ilk bakışta tencereyi kullanılmaz gibi gösterse de doğru yöntemle çoğu zaman kurtarılabilir. Önemli olan, tencerenin malzemesine uygun yöntemi seçmek ve kaplamayı zedeleyecek sert müdahalelerden kaçınmaktır.

## İlk müdahale

Yanık fark edildiği anda tencereyi ocaktan alın ve yanmamış yemeği başka bir kaba aktarın. Tencere biraz soğuduktan sonra dibini kaplayacak kadar sıcak su ve birkaç damla bulaşık deterjanı ekleyin. Sıcak tencereye soğuk su dökmek, özellikle döküm ve emaye tencerelerde çatlamaya neden olabilir. Bir süre bekletmek, yanık tabakanın yumuşamasını sağlar.

## Paslanmaz çelik tencere

1. Tencerenin dibini kaplayacak kadar su koyun ve birkaç yemek kaşığı karbonat ekleyin.
2. Kısık ateşte birkaç dakika kaynatın.
3. Ocaktan alıp soğumaya bırakın.
4. Tahta bir spatula ile yumuşayan yanıkları kazıyın.
5. Kalan lekeler için karbonat ve az suyla macun yapıp yumuşak bir süngerle ovun.

Çelik tencerelerde oluşan gökkuşağı renkli lekeler için biraz sirkeli suyla silmek genellikle yeterlidir.

## Teflon ve granit kaplamalar

Yapışmaz kaplamalı tencere ve tavalarda tel ve metal kazıyıcı kesinlikle kullanılmamalıdır. Tencereye sıcak su ve deterjan koyup bekletin, ardından yumuşak bir süngerle temizleyin. Gerekirse su ve karbonatla kısa süre kaynatıp tahta ya da silikon spatula ile yumuşayan kısımları alın. Kaplaması soyulmuş ya da derin çizilmiş tavaların değiştirilmesi önerilir.

## Döküm tencere

Döküm tencerelerde sabunlu suda uzun süre bekletmek pas yapabilir. Sıcak suyla kısa süre bekletip fırçayla temizleyin, inatçı kısımlar için iri tuzla ovun. Temizledikten sonra hemen kurulayın, ocağa koyup tamamen kurumasını sağlayın ve ince bir tabaka yağ sürün. Emaye kaplı dökümlerde ise karbonatla kaynatma yöntemi güvenle uygulanabilir.

## Kaçınılması gerekenler

Çelik yünü ve tel bulaşık süngeri kaplamalı yüzeyleri kalıcı olarak çizer. Çamaşır suyu çelik tencerelerde lekelenmeye neden olabilir. Farklı temizlik ürünlerini aynı tencerede karıştırmak zararlı buhar oluşturabilir; sirke ve çamaşır suyunu asla bir arada kullanmayın.

## Dibi tutmaması için

Kalın tabanlı tencereler ısıyı daha dengeli dağıtır. Yemeği kısık ateşte pişirin, suyunu çeken yemekleri ara ara karıştırın ve ocaktan uzaklaşacaksanız zamanlayıcı kurun. Pilav ve sütlü tatlılar en çok dibi tutan yemeklerdir; bu tarifleri yaparken ocak başından ayrılmamak en iyi önlemdir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Yanmış tencere karbonatla nasıl temizlenir?", a: "Dibine su ve karbonat koyup kısa süre kaynatın, soğuyunca tahta spatulayla kazıyın." },
      { q: "Teflon tencere tel ile temizlenir mi?", a: "Hayır. Tel ve metal kazıyıcı kaplamayı bozar. Yumuşak sünger kullanın." },
      { q: "Yanık tencere kokusu nasıl gider?", a: "Sirkeli su ya da limonlu suyla kısa süre kaynatmak kokuyu azaltır." },
    ],
    services: BEYAZ,
    related: ["tencere-seti-secimi", "tava-seti-secimi", "ev-temizlik-malzemeleri-listesi"],
  },
  {
    slug: "utu-tabani-temizligi",
    title: "Ütü Tabanı Nasıl Temizlenir? Yanık, Kireç ve Leke",
    metaTitle: "Ütü Tabanı Temizliği: Yanık Leke ve Kireç Çözme Rehberi",
    description: "Ütü tabanı nasıl temizlenir? Yanık kumaş lekesi, yapışkan kalıntılar ve buhar deliklerindeki kireç için yöntemler, buhar kazanlı ütü bakımı ve kireç önleme.",
    audience: "cift",
    keywords: ["ütü tabanı temizleme", "ütü yanığı çıkarma", "ütü kireci temizleme", "buhar kazanlı ütü bakımı", "ütü lekesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kıyafetlerinizi lekelemeyen, kayganlığını koruyan bir ütü için bakım.",
    body: `Ütünün tabanı zamanla yanmış kumaş artıkları, kola kalıntıları ve kireçle kirlenir. Kirli bir taban kıyafetlerde iz bırakabilir, kumaşın üzerinde kaymak yerine takılır ve buhar çıkışını azaltır. Düzenli bakım hem ütünün ömrünü uzatır hem de ütü yapmayı kolaylaştırır.

## Başlamadan önce

Ütünün fişini çekin ve tabanın tamamen soğuduğundan emin olun. Ütünüzün kullanım kılavuzunu kontrol edin; bazı taban kaplamaları için üretici belirli temizlik yöntemleri önerir ya da bazı ürünlerin kullanılmamasını ister.

## Yanık leke

Soğuk tabandaki yanık lekeler için karbonat ve az suyla koyu bir macun hazırlayın. Macunu lekeli kısma sürüp yumuşak bir bezle dairesel hareketlerle silin. Buhar deliklerine macun kaçarsa kürdanla temizleyin. Ardından nemli bir bezle silip kurulayın. Metal ya da aşındırıcı süngerler tabandaki kaplamayı çizer; kullanmayın.

## Yapışkan kalıntılar

Sentetik kumaş eriği ya da kola kalıntısı tabana yapıştıysa, ütüyü düşük sıcaklıkta hafif ısıtıp eski bir pamuklu bezin üzerinde birkaç kez gezdirin. Isınan kalıntı beze geçer. Bu işlemi yaparken dikkatli olun ve ütüyü sürekli hareket ettirin.

## Buhar deliklerindeki kireç

Kireçli su, buhar deliklerini tıkayarak beyaz lekelere ve damlamaya yol açar. Ütünüzde kireç temizleme ya da kendi kendini temizleme özelliği varsa kılavuzdaki adımları izleyin. Bu özellik genellikle su haznesini doldurup ütüyü lavabo üzerinde tutarak düğmeye basmayı içerir. Hazneye sirke koymadan önce mutlaka kılavuza bakın; bazı modellerde üretici bunu önermez.

## Buhar kazanlı ütü

Buhar kazanlı ütülerde kazanın içindeki kireç kartuşu ya da tahliye vanası düzenli olarak temizlenmelidir. Kılavuzda belirtilen aralıklarla kazanı boşaltıp durulamak, kirecin birikmesini önler. Kazan uyarı ışığı yandığında ertelemeden temizleyin.

## Kirecin önlenmesi

Suyunuz sertse, üreticinin önerdiği şekilde arıtılmış su ya da musluk suyu ile karışık arıtılmış su kullanmak kireç birikimini azaltır. Her kullanımdan sonra hazneyi boşaltın ve ütüyü dik olarak saklayın. Ütünün tabanını haftada bir nemli bezle silmek de büyük temizlik ihtiyacını azaltır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Ütüye sirke konur mu?", a: "Bazı modellerde önerilmez. Önce kullanım kılavuzunu kontrol edin." },
      { q: "Ütü kıyafete neden leke yapar?", a: "Taban kirliyse ya da buhar deliklerinde kireç varsa kıyafetlerde leke oluşabilir." },
      { q: "Ütü tabanı neyle silinir?", a: "Soğuk tabanı karbonat macunu ve yumuşak bir bezle silebilirsiniz." },
    ],
    services: BEYAZ,
    related: ["utu-secimi", "gomlek-utuleme-teknigi", "camasir-yikama-rehberi"],
  },
  {
    slug: "klozet-ve-tuvalet-temizligi",
    title: "Klozet ve Tuvalet Temizliği: Kireç, Sararma ve Koku",
    metaTitle: "Klozet Temizliği: Kireç, Sararma ve Kötü Koku Nasıl Gider?",
    description: "Klozet nasıl temizlenir? Klozet içindeki kireç ve sararma, rezervuar bakımı, klozet kapağı ve menteşeler, kötü koku nedenleri ve haftalık hijyen düzeni.",
    audience: "cift",
    keywords: ["klozet temizliği", "klozet kireci", "tuvalet sararması", "rezervuar temizliği", "tuvalet kokusu"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Banyonun en hassas köşesi için adım adım hijyen rehberi.",
    body: `Klozet, evin hijyen açısından en dikkat isteyen noktasıdır. Düzenli temizlenmediğinde kireç, sararma ve kötü koku kısa sürede oluşur. Doğru bir sırayla ve uygun ürünlerle yapılan haftalık temizlik, hem görünümü hem hijyeni korur. Yeni evinizde bu rutini baştan oturtmak, ileride inatçı lekelerle uğraşmanızı önler.

## Hazırlık

Temizliğe başlamadan önce eldiven giyin ve banyoyu havalandırın. Klozet için ayrı bir fırça, ayrı bezler ve mümkünse farklı renkte bir sünger kullanın; bu malzemeleri banyonun diğer yüzeylerinde kullanmayın. Temizliği yukarıdan aşağıya ve temizden kirliye doğru yapmak, kirin yayılmasını önler.

## Klozet içi

1. Sifonu çekip klozet içine uygun bir klozet temizleyicisini kenarların altına doğru uygulayın.
2. Ürünü etiketinde belirtilen süre kadar bekletin.
3. Klozet fırçasıyla kenar altları dahil tüm yüzeyi ovun.
4. Sifonu çekerek durulayın.

Kenar altları, kirecin ve bakterilerin en çok biriktiği bölgedir; fırçayı buralara özellikle yönlendirin.

## Kireç ve sararma

Su seviyesindeki sarı ve kahverengi halka genellikle kireç ve mineral birikimidir. Kireç çözücü ürünler bu lekeleri yumuşatır. Leke çok eskiyse ürünü uygulayıp daha uzun bekletmek ve ardından fırçalamak gerekebilir. Asidik kireç çözücüleri çamaşır suyuyla asla aynı anda ya da art arda kullanmayın; arada bol suyla durulayın ve ürünlerin karışmasını önleyin.

## Kapak, menteşe ve dış yüzey

Klozet kapağını ve oturağı, menteşe çevresini ve klozetin dış gövdesini dezenfektan bir ürünle silin. Menteşelerin etrafı ve klozetin zemine birleştiği yer genellikle gözden kaçar ve kokuya neden olabilir. Bazı kapakların menteşeleri kolayca çıkarılabilir; ayda bir çıkarıp altını temizlemek faydalıdır.

## Rezervuar

Rezervuar içinde zamanla kireç ve tortu birikir. Kapağı açıp içini kontrol edin; tortu varsa uygun bir ürünle temizleyin. Rezervuara konan tablet ve blokların bazıları iç parçalara zarar verebilir; üretici önerilerine dikkat edin. Sürekli su sızdıran bir rezervuar hem su israfına hem de kireç izlerine neden olur; bu durumda bir tesisatçıdan destek alın.

## Koku ve haftalık düzen

Kalıcı kötü koku, klozetin zemine birleştiği yerdeki contanın bozulduğuna ya da tesisatta bir soruna işaret edebilir. Temizlikten sonra koku devam ediyorsa bir tesisatçıya kontrol ettirin. Haftada bir ayrıntılı temizlik ve gün aşırı kısa bir fırçalama, klozeti uzun süre temiz tutar.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Klozet sararması nasıl geçer?", a: "Kireç çözücü ürünü uygulayıp bekletin ve fırçalayın. Eski lekelerde işlemi tekrarlamak gerekebilir." },
      { q: "Klozet ne sıklıkla temizlenmeli?", a: "Haftada en az bir ayrıntılı temizlik ve ara ara kısa fırçalama önerilir." },
      { q: "Çamaşır suyu ve kireç çözücü birlikte kullanılır mı?", a: "Hayır. Bu ürünlerin karışması zararlı gaz oluşturabilir." },
    ],
    services: TEKSTIL,
    related: ["banyo-kirec-temizligi", "haftalik-ev-temizligi-plani", "ev-temizlik-malzemeleri-listesi"],
  },
  {
    slug: "gider-kokusu-giderme",
    title: "Gider Kokusu Nasıl Gider? Lavabo, Duş ve Mutfak",
    metaTitle: "Gider Kokusu Giderme: Lavabo, Duş ve Banyo Gideri",
    description: "Lavabo, duş ve mutfak giderinden gelen kötü koku nasıl gider? Sifon temizliği, kuruyan su kapanı, yağ birikimi, karbonat ve sıcak su yöntemi ve ne zaman usta çağırmalı.",
    audience: "cift",
    keywords: ["gider kokusu", "lavabo kokusu", "banyo gider kokusu", "mutfak gideri koku", "sifon temizliği"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Banyoda ve mutfakta giderden gelen kötü kokuya kalıcı çözümler.",
    body: `Giderden gelen kötü koku, temiz bir evde bile can sıkıcı olabilir. Kokunun nedeni çoğu zaman sifonda biriken saç, sabun ve yağ kalıntıları ya da kullanılmayan bir giderde kuruyan su kapanıdır. Nedenini doğru belirlemek, çözümü de kolaylaştırır. Yeni taşındığınız bir evde ilk haftalarda bu sorunla karşılaşmak oldukça yaygındır.

## Kokunun nedenleri

Sifonlarda bulunan su kapanı, kanalizasyon kokusunun eve girmesini engeller. Uzun süre kullanılmayan bir lavabo ya da yer süzgecinde bu su buharlaşır ve koku doğrudan eve gelir. Banyo giderlerinde saç ve sabun birikintisi, mutfak giderlerinde ise yağ ve yemek artıkları bakteri üremesine ve kokuya neden olur.

## Kuruyan su kapanı

Misafir banyosu, balkon süzgeci ya da çamaşır makinesi gideri gibi az kullanılan noktalara haftada bir kez bir bardak su dökmek, su kapanının dolu kalmasını sağlar. Uzun süreli seyahatlerden dönüşte de tüm giderlere biraz su akıtmak faydalıdır.

## Lavabo sifonu temizliği

Lavabonun altındaki sifon genellikle elle sökülebilir. Altına bir kova koyun, eldiven giyin ve sifonun alt parçasını çevirerek çıkarın. İçindeki saç ve tortuyu temizleyip sabunlu suyla yıkayın. Contaların yerine düzgün oturduğundan emin olarak geri takın ve su akıtarak sızıntı olup olmadığını kontrol edin.

## Karbonat ve sıcak su

Hafif kokular için gidere birkaç yemek kaşığı karbonat döküp ardından bir miktar sirke ekleyebilirsiniz. Köpürme bittikten sonra bir süre bekleyip bol sıcak suyla durulayın. Bu yöntem ağır tıkanıklıkları açmaz, ancak düzenli uygulandığında birikimi azaltır. Plastik borularda kaynar su yerine sıcak musluk suyu kullanmak daha güvenlidir.

## Mutfak gideri

Kızartma yağını ve yemek artıklarını lavaboya dökmeyin; yağ soğudukça borularda katılaşır. Kullanılmış yağı kapaklı bir şişede biriktirip atık yağ toplama noktalarına verebilirsiniz. Lavaboya bir süzgeç takmak, yemek artıklarının gidere kaçmasını önler.

## Ne zaman usta çağırmalı?

Temizliğe rağmen koku devam ediyorsa, birden fazla giderden aynı anda koku geliyorsa ya da su yavaş akıyorsa sorun daha derinde olabilir. Havalandırma borusu, bozulmuş contalar ya da ana hattaki tıkanıklıklar bir tesisatçı tarafından kontrol edilmelidir. Kimyasal gider açıcıları sık kullanmak borulara zarar verebilir; etiket talimatlarına dikkat edin.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Gider kokusu neden olur?", a: "Sifonda biriken kalıntılar ya da kuruyan su kapanı en yaygın nedenlerdir." },
      { q: "Gider kokusu için ne dökülür?", a: "Karbonat ve ardından sirke, sonrasında sıcak su hafif kokularda işe yarar." },
      { q: "Kullanılmayan giderde koku nasıl önlenir?", a: "Haftada bir kez bir bardak su dökerek su kapanını dolu tutun." },
    ],
    services: TEKSTIL,
    related: ["lavabo-tikanikligi-acma", "evde-guzel-koku", "banyo-kirec-temizligi"],
  },
  {
    slug: "kombi-bakimi",
    title: "Kombi Bakımı: Ne Zaman, Neden ve Neler Kontrol Edilir?",
    metaTitle: "Kombi Bakımı Ne Zaman Yapılır? Basınç, Petek ve Servis",
    description: "Kombi bakımı neden önemlidir? Yıllık servis bakımı, basınç kontrolü, petek havası alma, oda termostatı kullanımı ve kış öncesi yeni evde yapılacak kontroller.",
    audience: "cift",
    keywords: ["kombi bakımı", "kombi basıncı", "petek havası alma", "kombi servis bakımı", "kombi ne zaman bakım"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kış gelmeden yeni evinizin kombisini hazırlamak için kontrol listesi.",
    body: `Kombi, kış aylarında evin hem ısınmasını hem sıcak suyunu sağlayan en önemli cihazlardan biridir. Düzenli bakım yapılmayan bir kombi daha fazla yakıt harcayabilir, arıza riski artar ve güvenlik açısından sorun oluşturabilir. Yeni bir eve taşındığınızda kombinin en son ne zaman bakım gördüğünü öğrenmek ve kış öncesi kontrolleri yaptırmak önemlidir.

## Yıllık servis bakımı

Kombilerin genellikle yılda bir kez, ısıtma sezonu başlamadan önce yetkili servis tarafından bakımdan geçirilmesi önerilir. Bakımda yanma odası, eşanjör, fan, baca bağlantısı ve gaz kaçağı kontrol edilir. Bu işlemler uzmanlık gerektirir; kombinin içini kendiniz açmayın. Bakım için cihazınızın markasının yetkili servisini ya da gaz dağıtım şirketinizin yetkilendirdiği firmaları tercih edin.

## Basınç kontrolü

Kombinin ön panelinde ya da göstergesinde su basıncı gösterilir. Kullanım kılavuzunda belirtilen aralığın altına düşen basınç, kombinin çalışmamasına neden olabilir. Basınç düşükse kılavuzda tarif edilen doldurma musluğu ile basıncı tamamlayabilirsiniz. Basınç sık sık düşüyorsa tesisatta bir kaçak olabilir; servise haber verin.

## Peteklerin havasını alma

Peteklerin üst kısmı soğuk, alt kısmı sıcaksa içinde hava birikmiş olabilir. Kombi kapalıyken ve petekler soğukken, peteğin üst köşesindeki hava alma vidasını bir bezle tutarak hafifçe açın. Hava çıkışı bitip su gelmeye başladığında vidayı kapatın. Bu işlemden sonra kombi basıncını tekrar kontrol edin; genellikle biraz düşer.

## Termostat ve tasarruf

Oda termostatı, evi istediğiniz sıcaklıkta tutarak kombinin gereksiz çalışmasını önler. Gece saatlerinde ve evde olmadığınız zamanlarda sıcaklığı biraz düşürmek yakıt tüketimini azaltabilir. Petek önlerini mobilya ve kalın perdelerle kapatmamak, ısının odaya dengeli yayılmasını sağlar.

## Güvenlik

Kombinin bulunduğu alanın havalandırmasını kapatmayın ve baca bağlantısının sağlam olduğundan emin olun. Evde gaz kokusu alırsanız elektrik düğmelerine dokunmayın, pencereleri açın, gaz vanasını kapatın ve gaz acil hattını arayın. Karbonmonoksit dedektörü kullanmak ek bir güvenlik önlemidir.

> **Önemli:** Kombi ve doğalgaz tesisatına yönelik bakım, onarım ve müdahaleler yalnızca yetkili ve uzman kişilerce yapılmalıdır. Bu sayfa genel bilgilendirme amaçlıdır; cihazınızın kullanım kılavuzunu ve servis önerilerini esas alın.

## Yeni evde kış öncesi kontrol listesi

1. Kombinin son bakım tarihini ev sahibine ya da önceki sakine sorun.
2. Kış başlamadan servis randevusu alın.
3. Basınç göstergesini kontrol edin.
4. Peteklerin hepsinin eşit ısındığını kontrol edin.
5. Termostatın pilini ve ayarlarını kontrol edin.
6. Gaz acil hattı numarasını görünür bir yere not edin.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Kombi bakımı ne sıklıkla yapılır?", a: "Genellikle yılda bir kez, ısıtma sezonu öncesinde yapılması önerilir. Cihazınızın kılavuzunu kontrol edin." },
      { q: "Kombi basıncı neden düşer?", a: "Petek havası alındıktan sonra ya da tesisattaki bir kaçak nedeniyle düşebilir. Sık düşüyorsa servise haber verin." },
      { q: "Kombi bakımını kendim yapabilir miyim?", a: "Basınç kontrolü ve petek havası almayı kullanıcı yapabilir. Cihazın iç bakımı yetkili servis tarafından yapılmalıdır." },
    ],
    services: BEYAZ,
    related: ["yeni-evde-guvenlik", "yeni-ev-bakim-takvimi", "yeni-evde-nem-ve-kuf"],
  },
  {
    slug: "balkon-temizligi",
    title: "Balkon Temizliği: Zemin, Korkuluk, Cam ve Bitkiler",
    metaTitle: "Balkon Temizliği Nasıl Yapılır? Zemin, Korkuluk ve Cam",
    description: "Balkon nasıl temizlenir? Zemin yıkama sırasında komşuya su akıtmama, korkuluk ve cam balkon temizliği, kuş kirliliği, saksı düzeni ve mevsimlik bakım önerileri.",
    audience: "cift",
    keywords: ["balkon temizliği", "balkon yıkama", "cam balkon temizliği", "balkon korkuluğu temizliği", "balkon düzenleme"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Evin açık havadaki köşesini temiz ve keyifli tutmak için bakım rehberi.",
    body: `Balkon, şehir evlerinde açık havada vakit geçirilebilecek değerli bir alandır. Toz, yağmur suyu izleri, kuş kirliliği ve saksı toprağı nedeniyle diğer odalardan daha hızlı kirlenir. Düzenli bir temizlikle balkonunuz sabah kahvesi ve akşam sohbetleri için keyifli bir köşeye dönüşür. Temizlik sırasında komşularınızı da düşünmek önemlidir.

## Önce boşaltma ve süpürme

Balkondaki mobilya, minder ve saksıları kenara alın ya da içeri taşıyın. Zemindeki toz, yaprak ve toprağı süpürerek toplayın. Kuru kirleri önce süpürmek, yıkama sırasında çamur oluşmasını önler. Balkon giderinin ağzındaki yaprak ve toprağı temizleyerek suyun rahatça akmasını sağlayın.

## Zemin yıkama

Zemini kovadaki ılık sabunlu suyla ve sert bir fırçayla ovun. Hortumla bol su kullanmak alt kattaki komşuların balkonuna su akmasına neden olabilir; bunun yerine kova ve paspas kullanmak daha uygundur. Suyun gidere doğru aktığından emin olun. Seramik zeminde derzlerdeki kararmalar için fırçayla ayrıca ovalayabilirsiniz.

## Korkuluk ve duvarlar

Metal korkulukları nemli bir bezle silin ve iyice kurulayın; nem pas oluşumunu hızlandırabilir. Paslanmaya başlayan noktaları erken fark etmek önemlidir. Ahşap korkuluklar için ahşaba uygun temizlik ürünleri kullanın. Duvarlardaki yağmur izlerini sabunlu suyla silebilirsiniz.

## Cam balkon

Cam balkon panellerini cam temizleyicisi ya da ılık su ve birkaç damla sirke ile silip mikrofiber bezle kurulayın. Panellerin alt ve üst raylarında biriken tozu süpürge ucu ya da küçük bir fırçayla temizleyin; ray temizliği panellerin rahat açılıp kapanmasını sağlar. Dış yüzeyleri silmek için sarkmayın; dış yüzey temizliği gerekiyorsa sistemin izin verdiği şekilde panelleri içe çevirin ya da profesyonel destek alın.

## Kuş kirliliği

Kuş pisliği hem görüntü hem hijyen sorunu yaratır. Temizlerken eldiven ve maske kullanın, kurumuş pisliği önce nemlendirip ardından kazıyarak alın ve yüzeyi dezenfekte edin. Kuşların sürekli konduğu noktalara zarar vermeyen caydırıcılar kullanılabilir.

## Mevsimlik bakım

İlkbaharda kış boyunca biriken kiri ayrıntılı temizleyin, minderleri yıkayın ve bitkileri yenileyin. Sonbaharda bahçe mobilyalarını örtün ya da içeri alın ve gideri yapraklardan temizleyin. Balkonu küçük bir oturma köşesine dönüştürmek için katlanır mobilya ve dikey saksı düzeni yer kazandırır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Balkon hortumla yıkanır mı?", a: "Alt katlara su akabileceği için kova ve paspas kullanmak daha uygundur." },
      { q: "Cam balkon rayları nasıl temizlenir?", a: "Süpürge ucu ve küçük bir fırçayla tozu alın, nemli bezle silin." },
      { q: "Balkon ne sıklıkla temizlenmeli?", a: "Haftalık süpürme ve mevsimlik ayrıntılı temizlik yeterlidir." },
    ],
    services: TEKSTIL,
    related: ["yeni-eve-bitki", "cam-silme-teknigi", "haftalik-ev-temizligi-plani"],
  },
  {
    slug: "pvc-pencere-ve-kapi-temizligi",
    title: "PVC Pencere ve Kapı Temizliği: Kasa, Ray ve Conta",
    metaTitle: "PVC Pencere Temizliği: Sararan Kasa, Ray ve Conta Bakımı",
    description: "PVC pencere ve kapılar nasıl temizlenir? Beyaz kasada sararma, ray ve su tahliye kanalları, conta bakımı, menteşe yağlama ve iç kapılarda el izi temizliği.",
    audience: "cift",
    keywords: ["pvc pencere temizliği", "pencere kasası temizliği", "sararan pvc", "pencere contası bakımı", "kapı temizliği"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Pencere kasalarını ve kapıları ilk günkü gibi tutmanın yolları.",
    body: `Pencere camlarını silmek alışkanlıktır, ancak kasalar, raylar ve contalar çoğu zaman unutulur. Oysa bu kısımlarda biriken toz ve kir, pencerenin hem görüntüsünü hem işlevini etkiler. Su tahliye kanalları tıkandığında yağmur suyu içeri sızabilir, kuruyan contalar ise ısı kaybına neden olur. Düzenli bir bakım, pencere ve kapılarınızın ömrünü uzatır.

## Kasa temizliği

PVC kasaları ılık su ve birkaç damla bulaşık deterjanıyla nemlendirilmiş yumuşak bir bezle silin. Aşındırıcı tozlar, tel süngerler ve çözücü içeren ürünler PVC yüzeyi matlaştırabilir ve çizebilir. Sararan kasalar için PVC'ye uygun olduğu belirtilen temizleyicileri tercih edin. Temizlikten sonra temiz suyla silip kurulayın.

## Ray ve köşeler

Pencere ve sürgülü kapı raylarındaki toz ve kumu önce süpürgenin ince ucuyla çekin. Köşelerde kalan kiri eski bir diş fırçası ya da kulak çubuğuyla temizleyin. Raylar temiz olduğunda pencere daha kolay açılıp kapanır ve mekanizma daha az zorlanır.

## Su tahliye kanalları

PVC pencerelerin alt kasasında, yağmur suyunun dışarı akmasını sağlayan küçük tahliye delikleri bulunur. Bu delikler tozla tıkandığında su kasanın içinde birikir ve içeri sızabilir. İnce bir çubukla delikleri nazikçe temizleyin ve biraz su dökerek akışı kontrol edin.

## Conta bakımı

Lastik contalar zamanla kuruyup çatlayabilir. Contaları nemli bir bezle silin ve kurulayın. Üreticinin önerdiği conta bakım ürünleri contaların esnekliğini korur. Çatlamış ya da yerinden çıkmış contalar ısı kaybına ve rüzgâr sesine neden olur; bu durumda değiştirilmeleri gerekebilir.

## Menteşe ve kol

Pencere ve kapı menteşeleri yılda bir iki kez, üreticinin önerdiği şekilde yağlanabilir. Kolların gevşemesi durumunda vidaları nazikçe sıkın. Zor açılan ya da kapanırken sürten pencereler ayar gerektirebilir; bunu pencere firmasına ya da bir ustaya yaptırmak daha doğrudur.

## İç kapılar

İç kapılardaki el izleri ve lekeler, özellikle kol çevresinde birikir. Lake ve boyalı kapılarda yumuşak bir bez ve hafif sabunlu su kullanın, sonra kurulayın. Ahşap kaplama kapılarda fazla su kullanmaktan kaçının. Kapı kollarını haftalık temizlik rutinine eklemek hijyen açısından da faydalıdır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Sararan PVC pencere nasıl beyazlatılır?", a: "PVC'ye uygun temizleyicilerle silin. Aşındırıcı ürünler yüzeyi matlaştırabilir." },
      { q: "Pencere rayı neyle temizlenir?", a: "Süpürgenin ince ucu, eski bir diş fırçası ve nemli bez yeterlidir." },
      { q: "Pencere contası nasıl korunur?", a: "Düzenli silme ve üreticinin önerdiği bakım ürünleri esnekliği korur." },
    ],
    services: TEKSTIL,
    related: ["cam-silme-teknigi", "yeni-ev-perde-secimi", "yeni-ev-bakim-takvimi"],
  },
  {
    slug: "televizyon-ve-ekran-temizligi",
    title: "Televizyon ve Ekran Temizliği: Çizmeden Silme",
    metaTitle: "Televizyon Ekranı Nasıl Temizlenir? Laptop ve Telefon Ekranı",
    description: "Televizyon, laptop ve telefon ekranı nasıl temizlenir? Mikrofiber bez kullanımı, ekrana zarar veren ürünler, kumanda ve klavye hijyeni, kablo düzeni önerileri.",
    audience: "cift",
    keywords: ["televizyon ekranı temizleme", "ekran nasıl silinir", "laptop ekranı temizliği", "kumanda temizliği", "klavye temizliği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ekranları çizmeden ve lekesiz temizlemek için doğru yöntem.",
    body: `Televizyon, bilgisayar ve telefon ekranları evde en sık dokunulan ama en yanlış temizlenen yüzeylerdendir. Cam silme ürünleri, kâğıt havlu ya da sert bezler ekranın yüzey kaplamasına zarar verebilir. Doğru malzemeyle yapılan kısa bir temizlik ise hem görüntü kalitesini korur hem de cihazın ömrünü uzatır.

## Başlamadan önce

Cihazı kapatın ve fişini çekin. Kapalı ekranda lekeler daha kolay görünür ve sıvının iç devrelere ulaşma riski azalır. Cihazınızın kullanım kılavuzunda temizlikle ilgili özel öneriler varsa onlara uyun; bazı ekran kaplamaları belirli ürünlere karşı hassastır.

## Televizyon ekranı

1. Kuru ve temiz bir mikrofiber bezle ekranı tek yönde, hafifçe silin.
2. İnatçı lekeler için bezi saf suyla çok hafif nemlendirin; bez ıslak değil, nemli olmalıdır.
3. Sıvıyı asla doğrudan ekrana püskürtmeyin.
4. Ekrana bastırmadan silin; özellikle ince panellerde basınç hasara yol açabilir.
5. Son olarak kuru bir mikrofiber bezle nemi alın.

## Kaçınılması gerekenler

Alkol, amonyak, aseton ya da cam temizleyicisi içeren ürünler ekran kaplamasını bozabilir. Kâğıt havlu ve peçeteler yüzeyde mikro çizikler bırakabilir. Elektrik süpürgesi ucu ve sert fırçalar da ekrana zarar verir.

## Laptop ve telefon ekranı

Laptop ekranlarını da mikrofiber bez ve gerekirse çok hafif nemlendirilmiş bezle silin. Ekranı kapatmadan önce klavyedeki kırıntıları temizlemek, ekranda tuş izlerinin oluşmasını azaltır. Telefon ekranları için üreticinin önerdiği temizlik yöntemlerine bakın; ekran koruyucu kullanıyorsanız temizlik daha kolay olur.

## Kumanda ve klavye

Kumandalar evin en çok dokunulan nesnelerindendir. Pillerini çıkarıp hafif nemli bir bezle silin, tuş aralarını kuru bir kulak çubuğuyla temizleyin. Klavyelerde tuş aralarındaki tozu hafifçe ters çevirerek ya da yumuşak bir fırçayla alın. Sıvıyı doğrudan kumanda ya da klavyeye dökmeyin.

## Toz ve kablo düzeni

Televizyon ünitesinin arkasında biriken toz ve kablolar, hem görüntüyü bozar hem de cihazların havalandırmasını engelleyebilir. Kablo toplayıcılarla kabloları düzenleyin ve havalandırma deliklerinin önünü kapatmayın. Haftalık toz alma rutinine televizyon ünitesini ve arkasını eklemek temizliği kolaylaştırır.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Televizyon ekranı neyle silinir?", a: "Kuru ya da saf suyla çok hafif nemlendirilmiş mikrofiber bezle silinir." },
      { q: "Ekrana cam sil kullanılır mı?", a: "Önerilmez. Cam temizleyicilerdeki bileşenler ekran kaplamasına zarar verebilir." },
      { q: "Kumanda nasıl dezenfekte edilir?", a: "Pillerini çıkarıp hafif nemli bir bezle silin; sıvıyı doğrudan dökmeyin." },
    ],
    services: BEYAZ,
    related: ["soundbar-ve-ev-sinema-sistemi", "evde-sinema-gecesi", "haftalik-ev-temizligi-plani"],
  },
  {
    slug: "duvar-lekesi-silme",
    title: "Duvar Lekesi Nasıl Silinir? Boyayı Bozmadan Temizlik",
    metaTitle: "Duvar Lekesi Silme: Kalem, Yağ, El İzi ve Kir Lekesi",
    description: "Boyalı duvardaki lekeler nasıl temizlenir? Silinebilir ve mat boya farkı, kalem, el izi, yağ ve kir lekeleri, önce test etme kuralı ve rötuş boyası önerileri.",
    audience: "cift",
    keywords: ["duvar lekesi silme", "boyalı duvar temizliği", "duvardaki kalem izi", "duvar yağ lekesi", "silinebilir boya"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Duvarlardaki lekeleri boyaya zarar vermeden çıkarmanın yolları.",
    body: `Yeni boyanmış bir evde duvarlardaki ilk leke hep can sıkar. El izleri, mobilya sürtmeleri, kalem çizgileri ve mutfakta yağ sıçramaları zamanla kaçınılmazdır. Doğru yöntemle bu lekelerin çoğu boyaya zarar vermeden temizlenebilir. Önemli olan, duvardaki boyanın türünü bilmek ve sert ovalamadan kaçınmaktır.

## Boya türünü bilin

Silinebilir boyalar, hafif nemli bezle temizlemeye dayanacak şekilde üretilir. Mat ve sıradan iç cephe boyaları ise ovalandığında parlaklaşabilir, solabilir ya da boyası çıkabilir. Evinizdeki boyanın türünü ev sahibine ya da boyacınıza sorabilirsiniz. Emin değilseniz her zaman en yumuşak yöntemle başlayın.

## Önce gizli bir köşede deneyin

Her temizlik yöntemini önce dolap arkası ya da kapı arkası gibi görünmeyen bir noktada deneyin. Boyada renk değişimi, parlama ya da silinme olmuyorsa lekeli bölgeye uygulayın. Bu küçük adım, duvarda daha büyük bir iz kalmasını önler.

## El izi ve kir

El izleri ve hafif kir için ılık suya birkaç damla bulaşık deterjanı ekleyin. Yumuşak bir süngeri ya da mikrofiber bezi iyice sıkın ve lekeyi dairesel hareketlerle, bastırmadan silin. Ardından temiz suyla nemlendirilmiş bezle durulayıp kuru bir bezle kurulayın. Lekenin çevresini de hafifçe silmek, temizlenen bölgenin belirgin bir halka bırakmasını önler.

## Kalem ve boya kalemi

Kurşun kalem izleri genellikle beyaz bir silgiyle hafifçe silinerek çıkar. Pastel boya ve mum boya izleri için önce kuru bir bezle fazlasını alın, ardından hafif sabunlu suyla silin. Tükenmez kalem izleri daha inatçıdır; yüzeye zarar verebilecek çözücüler yerine önce sabunlu su ile deneyin. Çocuklu evlerde silinebilir boya tercih etmek işi kolaylaştırır.

## Yağ lekesi

Mutfak duvarındaki yağ lekeleri için ılık su ve bulaşık deterjanı genellikle etkilidir. Taze yağ lekesine önce kuru bir kâğıt havluyla bastırıp fazlasını çekin. Eski yağ lekeleri boyanın içine işlemiş olabilir; bu durumda temizlik tam sonuç vermeyebilir ve rötuş gerekebilir. Ocak arkasında silinebilir bir yüzey ya da fayans kullanmak uzun vadeli bir çözümdür.

## Rötuş boyası

Silinmeyen lekeler ya da sürtme izleri için en temiz çözüm rötuştur. Boya yapılırken bir miktar boyayı etiketli bir kavanozda saklamak, ileride rötuş için büyük kolaylık sağlar. Rötuşu küçük bir fırça ya da rulo ile, çevreye taşırmadan yapın. Eski boyalarda renk tonu zamanla değişebilir; geniş alanlarda tüm duvarı boyamak daha düzgün sonuç verir.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Mat boyalı duvar silinir mi?", a: "Hafif nemli bezle dikkatlice silinebilir, ancak ovalamak boyayı parlatabilir ya da çıkarabilir." },
      { q: "Duvardaki yağ lekesi nasıl çıkar?", a: "Ilık su ve bulaşık deterjanıyla silin. Eski lekelerde rötuş gerekebilir." },
      { q: "Duvar temizliğinde çamaşır suyu kullanılır mı?", a: "Önerilmez; boyada renk değişimine neden olabilir." },
    ],
    services: TEKSTIL,
    related: ["kiyafet-lekesi-cikarma", "yeni-ev-bakim-takvimi", "tasinmadan-once-ev-temizligi"],
  },
  {
    slug: "cam-bardak-ve-kristal-parlatma",
    title: "Cam Bardak ve Kristal Parlatma: Matlık ve Lekeler",
    metaTitle: "Cam Bardak Parlatma: Matlaşan Bardak ve Kristal Bakımı",
    description: "Matlaşan cam bardaklar ve kristaller nasıl parlatılır? Kireç ve su lekesi, bulaşık makinesinde aşınma, elde yıkama, kurulama ve misafir öncesi parlatma ipuçları.",
    audience: "cift",
    keywords: ["cam bardak parlatma", "matlaşan bardak", "kristal bardak temizliği", "bardak lekesi", "çeyiz bardak bakımı"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çeyizden gelen bardak ve kristallerin ışıltısını korumanın yolları.",
    body: `Çeyizle gelen kristal kadehler, çay bardakları ve su bardakları zamanla matlaşabilir ve üzerinde beyaz lekeler oluşabilir. Bu lekelerin bir kısmı kireçtir ve temizlenebilir, bir kısmı ise camın yüzeyinde oluşan kalıcı aşınmadır. Farkı anlamak ve doğru bakım yapmak, bardaklarınızın uzun yıllar parlak kalmasını sağlar.

## Kireç mi aşınma mı?

Bardaktaki beyaz tabakanın kireç mi yoksa aşınma mı olduğunu anlamak için bardağı biraz sirkeli suya batırın ya da sirkeli bir bezle silin. Leke kayboluyorsa kireçtir ve temizlenebilir. Leke duruyorsa ve yüzey pürüzlü hissediliyorsa, bu genellikle camın aşınmasıdır ve geri döndürülemez.

## Kireç lekesi temizliği

1. Bir kabı ılık su ve bir miktar sirke ile doldurun.
2. Bardakları bu karışımda bir süre bekletin.
3. Yumuşak bir süngerle hafifçe silin.
4. Temiz suyla durulayın.
5. Tüy bırakmayan bir bezle hemen kurulayın.

İnce kristallerde sıcak su ile soğuk su arasında ani geçişlerden kaçının; ısı farkı çatlamaya neden olabilir.

## Bulaşık makinesi ve aşınma

Bulaşık makinesinde sık yıkanan bardaklarda yüksek sıcaklık ve güçlü deterjan zamanla aşınmaya yol açabilir. Kristal ve el yapımı camlar genellikle makineye uygun değildir; üretici etiketini kontrol edin. Günlük bardaklar için makinenin düşük sıcaklıklı programını kullanmak, parlatıcı ve tuz haznesini dolu tutmak lekelenmeyi azaltır.

## Elde yıkama

Kristal kadehleri tek tek, ılık su ve az deterjanla yıkayın. Lavabonun dibine bir havlu sermek, kayan bir kadehin kırılmasını önler. Kadehleri gövdesinden değil, kâse kısmından tutarak yıkayın; ince sap kısmı burulduğunda kırılabilir.

## Kurulama ve parlatma

Bardakları kendi kendine kurumaya bırakmak su lekesi bırakabilir. Tüy bırakmayan pamuklu ya da mikrofiber bir bezle hemen kurulayın. Misafir öncesi kadehleri parlatmak için kaynar su buharına kısa süre tutup kuru bir bezle silmek eski bir yöntemdir; buhar sırasında elinizi korumaya dikkat edin.

## Saklama

Kristal kadehleri ağzı aşağı değil, ağzı yukarı gelecek şekilde saklamak kenarlarını korur. Bardakları üst üste dizmek çizilmeye ve sıkışmaya yol açabilir. Uzun süre kullanmayacağınız çeyiz kristallerini kutularında ya da aralarına yumuşak kâğıt koyarak saklayın.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Matlaşan bardak eski haline gelir mi?", a: "Kireç kaynaklıysa sirkeli suyla temizlenir. Aşınma kaynaklıysa geri döndürülemez." },
      { q: "Kristal bardak bulaşık makinesinde yıkanır mı?", a: "Çoğu kristal için önerilmez. Üreticinin etiketini kontrol edin." },
      { q: "Bardaklar neden lekeli kurur?", a: "Sert su ve kendi kendine kuruma lekelere neden olur. Hemen kurulamak lekeyi önler." },
    ],
    services: TEKSTIL,
    related: ["cay-ve-kahve-takimi-secimi", "bulasik-makinesi-temizligi", "gumus-ve-bakir-temizligi"],
  },
  {
    slug: "mutfak-hijyeni-sunger-ve-bez",
    title: "Mutfak Hijyeni: Sünger, Bez ve Kesme Tahtası",
    metaTitle: "Bulaşık Süngeri ve Mutfak Bezi Hijyeni: Ne Zaman Değişmeli?",
    description: "Bulaşık süngeri, mutfak bezi ve kesme tahtası hijyeni nasıl sağlanır? Değiştirme sıklığı, kurutma, renk kodlu bez düzeni, çiğ et ve sebze ayrımı ve günlük alışkanlıklar.",
    audience: "cift",
    keywords: ["bulaşık süngeri hijyeni", "mutfak bezi temizliği", "kesme tahtası hijyeni", "mutfak hijyeni", "sünger ne zaman değişir"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mutfağın görünmeyen kirini azaltan küçük ama önemli alışkanlıklar.",
    body: `Mutfak temiz görünse de bulaşık süngeri, mutfak bezleri ve kesme tahtaları sürekli nemli kaldıkları için mikroorganizmaların kolayca üreyebildiği yüzeylerdir. Yeni evde baştan oturtulan birkaç basit alışkanlık, mutfak hijyenini büyük ölçüde artırır. Bu alışkanlıklar özellikle çiğ et, tavuk ve yumurta ile çalışırken önemlidir.

## Bulaşık süngeri

Bulaşık süngerini her kullanımdan sonra iyice sıkın ve kuruyabileceği havadar bir yere koyun. Lavabonun içinde ıslak bırakılan sünger kötü koku yapar. Süngeri düzenli olarak değiştirmek en etkili yöntemdir; kötü koku, renk değişimi ya da dağılma başladıysa beklemeden yenisini kullanın. Çiğ et suyunu sildiğiniz süngerle bardak yıkamamaya dikkat edin.

## Mutfak bezleri

El kurulama, bulaşık kurulama ve tezgâh silme için ayrı bezler kullanın. Farklı renkler seçmek, hangi bezin nerede kullanılacağını hatırlamayı kolaylaştırır. Bezleri birkaç günde bir, bezin bakım etiketinde izin verilen en yüksek sıcaklıkta yıkayın. Çiğ et ya da tavuk sıvısı silinen bezi hemen yıkamaya ayırın.

## Kesme tahtası

Çiğ et ve tavuk için ayrı, sebze ve ekmek için ayrı kesme tahtası kullanmak çapraz bulaşmayı önler. Plastik tahtalar sıcak sabunlu suyla yıkanabilir; makineye uygunsa bulaşık makinesinde de yıkanabilir. Ahşap tahtaları sıcak sabunlu suyla yıkayıp hemen kurulayın ve suda bekletmeyin. Derin çizikler ve yarıklar oluşmuş tahtalar kir tutar; zamanla değiştirilmelidir.

## Tezgâh ve lavabo

Yemek hazırlamadan önce ve sonra tezgâhı sıcak sabunlu suyla silin. Çiğ etle çalıştıktan sonra tezgâhı, lavabo kenarlarını ve musluk kolunu da silmeyi unutmayın. Lavabo süzgecini her gün boşaltın; yemek artıkları hem koku hem bakteri kaynağıdır.

## El yıkama alışkanlığı

Mutfakta en etkili hijyen önlemi, sık ve doğru el yıkamadır. Çiğ et, tavuk, yumurta ve yıkanmamış sebzelere dokunduktan sonra ve yemeğe geçmeden önce ellerinizi sabunla yıkayın. Mutfakta el kurulamak için ayrı bir havlu bulundurun.

## Haftalık kontrol listesi

1. Süngerin durumunu kontrol edin, gerekiyorsa değiştirin.
2. Tüm mutfak bezlerini yıkayın.
3. Kesme tahtalarında derin çizik olup olmadığına bakın.
4. Çöp kovasını boşaltıp içini yıkayın.
5. Buzdolabı kapı contasını ve kollarını silin.

> **Not:** Gıda güvenliğine ilişkin ayrıntılı ve güncel öneriler için resmî sağlık ve gıda kurumlarının yayınladığı rehberlere başvurabilirsiniz.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Bulaşık süngeri ne sıklıkla değiştirilmeli?", a: "Kötü koku, renk değişimi ya da dağılma başladığında beklemeden değiştirin; düzenli değiştirmek en iyisidir." },
      { q: "Ahşap kesme tahtası hijyenik mi?", a: "Doğru yıkanıp kurulandığında kullanılabilir. Suda bekletmeyin ve derin çizikli tahtaları değiştirin." },
      { q: "Mutfak bezleri kaç günde yıkanmalı?", a: "Birkaç günde bir ve çiğ et sıvısıyla temas ettiğinde hemen yıkanmalıdır." },
    ],
    services: BEYAZ,
    related: ["buzdolabi-temizligi", "ev-temizlik-malzemeleri-listesi", "mutfak-tezgahi-duzenleme"],
  },
  {
    slug: "paslanmaz-evye-temizligi",
    title: "Paslanmaz ve Granit Evye Temizliği: Leke ve Çizik",
    metaTitle: "Evye Temizliği: Paslanmaz Çelik ve Granit Evye Bakımı",
    description: "Mutfak evyesi nasıl temizlenir? Paslanmaz çelik evyede su lekesi ve çizik, granit ve kompozit evyede beyazlaşma, süzgeç ve musluk temizliği, günlük bakım.",
    audience: "cift",
    keywords: ["evye temizliği", "paslanmaz evye lekesi", "granit evye temizliği", "eviye parlatma", "musluk temizliği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mutfağın en çok çalışan köşesini parlak ve hijyenik tutmak.",
    body: `Mutfak evyesi gün boyunca bulaşık, sebze yıkama ve su dökme gibi işlerde kullanılır. Bu yoğun kullanım; su lekeleri, kireç, renk değişimi ve kötü koku olarak geri döner. Evyenin malzemesine uygun bakım, hem görüntüsünü korur hem de hijyen sağlar.

## Günlük bakım

Her gün bulaşık bittikten sonra evyeyi sıcak su ve az deterjanla durulayıp yumuşak bir süngerle silin. Ardından kuru bir bezle kurulamak, su lekelerinin ve kirecin oluşmasını büyük ölçüde önler. Evyede bulaşık ya da ıslak sünger bekletmek leke ve kokuya neden olur.

## Paslanmaz çelik evye

Paslanmaz çelik evyelerde su lekeleri ve parmak izleri için ılık su ve birkaç damla sirke ile silmek etkilidir. İnatçı lekeler için karbonat ve az suyla macun yapıp çeliğin damar yönünde yumuşak bir süngerle ovun. Tel sünger ve çelik yünü yüzeyde çizikler ve pas lekeleri oluşturabilir. Evyede uzun süre bekleyen metal tencere ve konserve kutuları da pas izi bırakabilir.

## Granit ve kompozit evye

Granit ve kompozit evyelerde zamanla beyazımsı kireç izleri ve koyu lekeler oluşabilir. Üreticinin önerdiği ürünler ya da yumuşak bir sünger ve hafif sabunlu su kullanın. Kireç lekeleri için seyreltilmiş sirkeyi kısa süre uygulayıp durulayabilirsiniz; ancak önce üreticinin bakım talimatlarını kontrol edin. Aşındırıcı tozlar yüzeyi matlaştırabilir.

## Süzgeç ve gider ağzı

Evye süzgecinde biriken yemek artıklarını her gün boşaltın. Süzgeci haftada bir çıkarıp sıcak sabunlu suyla fırçalayın. Gider ağzındaki kauçuk kısımlar kötü kokunun sık kaynaklarındandır; eski bir diş fırçasıyla temizleyin.

## Musluk ve armatür

Musluk gövdesindeki kireç ve su lekeleri için sirkeli suyla nemlendirilmiş bir bezi muslukla temas ettirip bir süre bekletin, ardından silip kurulayın. Musluk ucundaki perlatör kireçten tıkanırsa çıkarıp sirkeli suda bekletebilirsiniz. Krom kaplamalarda aşındırıcı ürün kullanmayın.

## Parlaklığı koruma

Paslanmaz çelik evyeyi temizlik sonrası birkaç damla zeytinyağı damlatılmış kuru bir bezle silmek, yüzeye hafif bir parlaklık verir ve su lekelerinin tutunmasını azaltır. Bu işlemi ince bir tabaka halinde yapın ve fazlasını silin. Evyede kesme tahtası olarak kullanılabilen özel aksesuarlar, çizilmeyi de önler.

${NOT_TEMIZLIK}`,
    faq: [
      { q: "Paslanmaz evyede pas olur mu?", a: "Evyede bekleyen metal nesneler ve tel sünger pas izi bırakabilir. Bu izler genellikle yüzeyseldir ve temizlenebilir." },
      { q: "Granit evye beyazlaşması nasıl geçer?", a: "Kireç kaynaklıysa üreticinin önerdiği ürünlerle temizlenebilir." },
      { q: "Evye kokusu nasıl gider?", a: "Süzgeci ve gider ağzını düzenli temizleyin, artıkları biriktirmeyin." },
    ],
    services: BEYAZ,
    related: ["gider-kokusu-giderme", "mutfak-tezgahi-duzenleme", "caydanlik-ve-kettle-kireci-temizleme"],
  },
];
