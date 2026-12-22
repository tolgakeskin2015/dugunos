import type { Guide } from "./types";

/** Damat kümesi: ikinci dalga. Kural: uydurma rakam/fiyat yok; yöresel farklılıklar belirtilir. */
const D = "2026-12-16";

export const EK_DAMAT: Guide[] = [
  {
    slug: "damat-tirasi",
    title: "Damat Tıraşı: Gelenek, Program ve Düzenleme Rehberi",
    metaTitle: "Damat Tıraşı Nedir, Nasıl Yapılır? Gelenek ve Program",
    description: "Damat tıraşı nedir, ne zaman ve nasıl yapılır? Damat tıraşı geleneği, kimler katılır, berber mi evde mi, müzik ve ikram, sağdıcın rolü ve modern damat tıraşı fikirleri.",
    audience: "damat",
    keywords: ["damat tıraşı", "damat tıraşı nasıl yapılır", "damat tıraşı geleneği", "damat tıraşı ne zaman yapılır"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Davul-zurnalı geleneksel tıraştan berberde arkadaşlarla bir sabaha kadar, damat tıraşını planlamanın tüm ayrıntıları.",
    body: `Damat tıraşı, damadın düğün öncesinde arkadaşları ve yakınlarıyla birlikte tıraş edildiği, eğlenceli ve duygusal bir gelenektir. Gelinin kına gecesi neyse, birçok yörede damat için de damat tıraşı odur.

> Damat tıraşı gelenekleri yöreden yöreye çok farklıdır. Bazı yerlerde köy meydanında davul-zurnayla, bazı yerlerde yalnızca yakın arkadaşlarla sade bir şekilde yapılır.

## Damat tıraşı ne zaman yapılır?

En yaygın uygulama **düğün günü sabahı** veya **düğünden bir önceki gün** yapılmasıdır. Düğün sabahına konacaksa, damadın hazırlanması, fotoğraf çekimi ve gelin alma saatiyle çakışmaması için programın erken saate yerleştirilmesi gerekir.

## Nerede yapılır?

| Yer | Artıları | Dikkat |
|---|---|---|
| Berber / erkek kuaförü | Profesyonel tıraş, hazır ortam | Kapasite, randevu, diğer müşteriler |
| Ev veya bahçe | Samimi, aile ortamı, geleneksel | Alan, ses, komşular |
| Mekân / kafe | Kalabalık gruplar için rahat | Kiralama ve süre |

## Geleneksel damat tıraşı akışı

1. Arkadaşlar ve akrabalar toplanır, müzik başlar.
2. Damat, ortadaki sandalyeye oturtulur; berber veya tıraşı yapacak kişi hazırlanır.
3. Tıraş sırasında şakalar yapılır, damada "bahşiş" için takılır.
4. Bazı yörelerde tıraş sonrası damadın başına bozuk para veya şeker saçılır.
5. Tıraşı yapan berbere, gelenekte sağdıç veya damadın ailesi bahşiş verir.
6. Halay, oyun ve ikramla devam edilir.

## Sağdıcın rolü

Sağdıç, damat tıraşının organizatörüdür: misafirleri toplar, berberle konuşur, müzik ve ikramı ayarlar, gerekirse bahşişi verir. Ayrıntılı görev listesi için [sağdıç rehberi](/rehber/sagdic-nedir-gorevleri) yazımıza bakın.

## Modern damat tıraşı fikirleri

- **Berberde sabah:** Yakın arkadaşlarla profesyonel tıraş, ardından birlikte kahvaltı.
- **Fotoğraf çekimi:** Fotoğrafçınız damat hazırlığıyla birlikte tıraşı da çeksin; samimi kareler çıkar.
- **Tema:** Herkesin aynı renk gömlek veya papyon taktığı bir grup fotoğrafı.
- **Bakım paketi:** Tıraş, cilt bakımı ve saç kesimi bir arada.

## Damatlar için tıraş ipuçları

- Cildiniz hassassa düğün günü sabahı ilk kez **jilet tıraşı** denemeyin; düğünden birkaç gün önce bir deneme yapın.
- Sakal bırakacaksanız şeklini düğünden önceki haftalarda berberinizle belirleyin.
- Tıraş sonrası tahrişe karşı alkolsüz bir losyon kullanın.

Damadın düğün öncesi bakımı için [damat bakımı rehberine](/rehber/damat-bakimi) göz atın.`,
    faq: [
      { q: "Damat tıraşı ne zaman yapılır?", a: "En yaygın olarak düğün günü sabahı veya düğünden bir önceki gün yapılır. Düğün sabahı yapılacaksa programın hazırlık ve gelin alma saatleriyle çakışmaması gerekir." },
      { q: "Damat tıraşında berbere bahşişi kim verir?", a: "Gelenekte genellikle sağdıç veya damadın ailesi verir; uygulama yöreye göre değişir." },
      { q: "Damat tıraşına kimler katılır?", a: "Damadın arkadaşları, erkek akrabaları ve sağdıcı katılır. Bazı yörelerde tüm köy veya mahalle davet edilir." },
    ],
    services: [{ label: "Kuaför", href: "/kategori/kuafor" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["sagdic-nedir-gorevleri", "damat-bakimi", "damadin-yapilacaklar-listesi"],
  },
  {
    slug: "sagdic-nedir-gorevleri",
    title: "Sağdıç Nedir? Sağdıcın Görevleri ve Kontrol Listesi",
    metaTitle: "Sağdıç Nedir, Görevleri Nelerdir? Eksiksiz Liste",
    description: "Sağdıç kimdir, nasıl seçilir, görevleri nelerdir? Damat tıraşından gelin almaya, nikâh şahitliğinden konvoya kadar sağdıcın düğün öncesi ve düğün günü sorumlulukları.",
    audience: "damat",
    keywords: ["sağdıç", "sağdıç nedir", "sağdıç görevleri", "sağdıç kimdir", "sağdıç ne yapar"],
    image: "/images/kategori/transfer.webp",
    published: D,
    updated: D,
    excerpt: "Damadın sağ kolu sağdıç: kim olmalı, ne yapar, düğün günü cebinde neler olmalı?",
    body: `Sağdıç, düğün sürecinde damadın en yakın yardımcısıdır. Geleneksel düğünlerde önemli bir rolü olan sağdıçlık, günümüzde damadın en güvendiği arkadaşına veya akrabasına verilen bir onur görevi olarak devam ediyor.

## Sağdıç nasıl seçilir?

- Damadın gerçekten güvendiği, sorumluluk alabilen biri olmalı.
- Düğün haftasında zamanı ve enerjisi olmalı.
- Kalabalık içinde iletişim kurabilen, sakin kalabilen biri olması işleri kolaylaştırır.
- Nikâh şahidi de olacaksa 18 yaşını doldurmuş olması ve kimliğini getirmesi gerekir.

Bazı yörelerde sağdıcın evli ve damattan büyük biri olması beklenir; bazı yerlerde ise yakın arkadaş tercih edilir. Ailelerinizin beklentisini önceden konuşun.

## Düğün öncesi görevler

- Damatla birlikte damatlık provasına gitmek
- [Damat tıraşını](/rehber/damat-tirasi) ve varsa [bekârlığa veda](/rehber/erkek-bekarliga-veda) programını organize etmek
- Damadın tarafındaki misafir ulaşımını ve konvoyu planlamak
- Gelin arabası ve süsleme ile ilgili tedarikçiyle iletişimde yardımcı olmak
- Düğün günü akışını damatla birlikte gözden geçirmek

## Düğün günü görevleri

- Sabah damadın yanında olmak, hazırlanmasına yardım etmek, yaka çiçeğini takmak
- **Alyansları** veya önemli belgeleri taşımak
- Gelin alma sırasında kapıda "kapı parası" pazarlığını yürütmek (yöreye göre)
- Gerekirse **nikâh şahitliği** yapmak
- Tedarikçilerin damadı değil kendisini aramasını sağlamak
- Damadın telefonunu, cüzdanını ve ödeme zarflarını taşımak
- Konvoyu yönetmek, misafirlerin doğru yere ulaşmasını sağlamak
- Gerekirse kısa bir kutlama konuşması yapmak ([düğün konuşması örnekleri](/rehber/dugun-konusmasi-ornekleri))

## Sağdıcın düğün günü çantası

- Alyanslar (ayrı ve güvenli bir kutuda)
- Kimlik (nikâh şahidiyse)
- Damadın yedek gömlek düğmesi, mendil, kol düğmesi
- Şarj cihazı ve powerbank
- Ağrı kesici, yara bandı, su
- Tedarikçi telefon listesi ve akış planının kopyası
- Kapı parası ve bahşiş için ayrılmış zarflar

## Sağdıçlık bir onur, ama bir iş de

Sağdıç olarak kabul ettiğinizde, düğün haftasında takviminizi damada göre ayarlamaya hazır olun. Damat ve sağdıç arasında net bir görev listesi yapmak, düğün günü "bunu kim halledecekti?" sorusunu ortadan kaldırır.`,
    faq: [
      { q: "Sağdıç ne demek?", a: "Sağdıç, düğün sürecinde damadın en yakın yardımcısı olan, hazırlıklarda ve düğün günü damada destek olan kişidir." },
      { q: "Sağdıç nikâh şahidi olur mu?", a: "Olabilir. Nikâh şahidi olacaksa 18 yaşını doldurmuş olması ve nikâh günü fotoğraflı kimliğini yanında getirmesi gerekir." },
      { q: "Sağdıç evli olmak zorunda mı?", a: "Kanuni bir şart değildir. Bazı yörelerde gelenek olarak evli birinin seçilmesi beklenir; ailelerinizin beklentisini konuşun." },
    ],
    services: [{ label: "Gelin arabası", href: "/kategori/gelin-arabasi" }, { label: "Damatlık", href: "/kategori/damatlik" }],
    related: ["damat-tirasi", "damadin-yapilacaklar-listesi", "dugun-gunu-akisi"],
  },
  {
    slug: "alyans-secimi-rehberi",
    title: "Alyans Seçimi Rehberi: Ayar, Model, Ölçü ve Hangi Ele Takılır?",
    metaTitle: "Alyans Seçimi: Ayar, Model, Ölçü ve Hangi Ele Takılır",
    description: "Alyans nasıl seçilir? 14 ve 22 ayar farkı, sarı-beyaz-rose altın, düz ve taşlı alyans modelleri, yüzük ölçüsü, alyansın içine yazı, nişan ve alyans hangi ele takılır.",
    audience: "damat",
    keywords: ["alyans", "alyans seçimi", "alyans modelleri", "alyans hangi ele takılır", "nişan yüzüğü hangi ele takılır", "14 ayar 22 ayar farkı"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Ömür boyu takacağınız yüzük için ayar, renk, model ve ölçü rehberi. Nişan yüzüğü ve alyans hangi ele takılır sorusunun cevabı da burada.",
    body: `Alyans, düğün alışverişlerinin en kalıcı parçasıdır: her gün takılır, yıllarca kullanılır. Bu yüzden yalnızca görünüşüne değil, dayanıklılığına ve konforuna da bakmak gerekir.

## Ayar seçimi: 8, 14, 18 veya 22 ayar?

Ayar, alaşımdaki saf altın oranını gösterir. Ayar yükseldikçe altın oranı artar.

| Ayar | Özelliği | Kimlere uygun? |
|---|---|---|
| 22 ayar | Altın oranı yüksek, rengi daha sarı, daha yumuşak | Klasik sarı alyans sevenler; daha kolay çizilebilir |
| 18 ayar | Altın oranı ile dayanıklılık arasında denge | Taşlı ve detaylı modeller |
| 14 ayar | Daha sert ve dayanıklı | Ellerini çok kullananlar, günlük yoğun kullanım |
| 8 ayar | En sert ve ekonomik | Bütçe öncelikli tercihler |

Ellerinizi işte yoğun kullanıyorsanız (zanaat, spor, sağlık sektörü) daha dayanıklı bir ayar tercih edin.

## Renk: sarı, beyaz veya rose

- **Sarı altın:** Klasik ve zamansız.
- **Beyaz altın:** Modern ve sade. Genellikle rodyum kaplıdır; zamanla kaplama yenilemesi gerekebilir. Bunu kuyumcuya sorun.
- **Rose (pembe) altın:** Sıcak ve romantik bir ton.
- **Kombin modeller:** İki rengin bir arada kullanıldığı alyanslar.

Nişan yüzüğü veya tek taşla birlikte takılacaksa renklerin uyumuna dikkat edin.

## Model: düz mü taşlı mı?

- **Düz (klasik) alyans:** En dayanıklı ve kolay bakımlı model.
- **Taşlı alyans:** Şık ama taşların zamanla gevşeyip gevşemediği kontrol edilmeli.
- **Mat veya desenli yüzey:** Modern görünüm; çiziklerin zamanla yüzeyin dokusunu değiştirebileceğini unutmayın.
- **Konfor kesim (iç yüzeyi oval):** Gün boyu takarken daha rahat hissettirir. Mutlaka deneyin.

## Ölçü nasıl alınır?

- Ölçüyü **kuyumcuda** aldırın; parmaklar gün içinde ve mevsime göre hafifçe incelip kalınlaşabilir.
- Ölçüyü günün sonunda, eller sıcakken alın.
- Geniş alyanslar daha dar hissettirir; kalınlığa göre ölçüyü kuyumcuyla birlikte ayarlayın.
- Ölçü değişikliğinin ücretli olup olmadığını ve modelin değişikliğe uygun olup olmadığını sorun.

## Alyansın içine ne yazılır?

En yaygın yazılar: eşin adı ve evlilik tarihi (ör. "Ayşe 14.06.2027"). Kısa bir söz veya iki ismin baş harfleri de tercih edilir. Yazı işletmenin süresini sorup siparişi buna göre verin.

## Nişan yüzüğü ve alyans hangi ele takılır?

Türkiye'de yaygın gelenek şudur:

- **Nişan yüzüğü sağ ele** takılır.
- Nikâhtan sonra **alyans sol ele** geçirilir.

Gelenekler aileden aileye farklılık gösterebilir; bazı çiftler alyansı sağ elde taşımayı tercih eder.

## Satın alırken kontrol listesi

- Ayar ve gram bilgisi faturada yazıyor mu?
- İşçilik bedeli ayrı mı gösteriliyor?
- Taşlı modellerde taşın türü ve varsa sertifikası
- Ölçü değişikliği, yazı ve bakım (parlatma, kaplama) koşulları
- Değişim ve geri alım politikası

Tek taş yüzük için [tek taş seçimi](/rehber/tek-tas-yuzuk-secimi) rehberimize bakın.`,
    faq: [
      { q: "Nişan yüzüğü hangi ele takılır?", a: "Türkiye'deki yaygın gelenekte nişan yüzüğü sağ ele takılır, nikâhtan sonra alyans sol ele geçirilir. Uygulama aileden aileye değişebilir." },
      { q: "Alyans için hangi ayar daha iyi?", a: "Tek bir doğru yoktur. 22 ayar daha sarı ve yumuşaktır, 14 ayar daha sert ve dayanıklıdır. Günlük kullanım yoğunsa daha dayanıklı ayarlar tercih edilebilir." },
      { q: "Alyansın içine ne yazılır?", a: "En sık eşin adı ve evlilik tarihi yazılır. Baş harfler veya kısa bir söz de tercih edilebilir." },
      { q: "Beyaz altın alyans kararır mı?", a: "Beyaz altın genellikle rodyum kaplıdır ve zamanla kaplama aşınabilir. Kaplama yenileme koşullarını kuyumcuya sorun." },
    ],
    services: [{ label: "Alyans", href: "/kategori/alyans" }, { label: "Kuyumcu", href: "/kategori/kuyumcu" }],
    related: ["tek-tas-yuzuk-secimi", "evlilik-teklifi-nasil-yapilir", "nisan-ve-soz-organizasyonu"],
  },
  {
    slug: "tek-tas-yuzuk-secimi",
    title: "Tek Taş Yüzük Nasıl Seçilir? Pırlantada 4C ve Sertifika Rehberi",
    metaTitle: "Tek Taş Yüzük Nasıl Seçilir? Pırlantada 4C Rehberi",
    description: "Tek taş yüzük alırken nelere dikkat edilir? Pırlantada 4C (karat, renk, berraklık, kesim), sertifika, montür ve kuyumcu seçimi, sahte ve laboratuvar pırlanta farkı.",
    audience: "damat",
    keywords: ["tek taş", "tek taş yüzük", "pırlanta nasıl seçilir", "pırlanta 4c", "pırlanta sertifikası"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Karat, renk, berraklık ve kesim: tek taş alırken bilmeniz gereken dört kavram, sertifika ve doğru kuyumcuyu seçme ipuçları.",
    body: `Tek taş, evlilik teklifinin sembolü olan ve çoğu zaman bir kez alınan bir mücevherdir. Pırlanta fiyatı birçok özelliğe bağlı olduğu için, temel kavramları bilmek hem doğru seçim yapmanızı hem de bütçenizi verimli kullanmanızı sağlar.

## Pırlantada 4C nedir?

Pırlantanın değerini belirleyen dört temel özellik uluslararası olarak "4C" diye anılır:

### 1. Karat (Carat) — ağırlık
Karat, taşın ağırlığını gösterir (1 karat = 0,2 gram). Aynı karattaki iki taş, kesim derinliğine göre farklı büyüklükte görünebilir. Bu yüzden yalnızca karata değil, taşın üstten görünen çapına da bakın.

### 2. Renk (Color)
Beyaz pırlantalarda renk, en renksizden sarımsı tona doğru harflerle derecelendirilir (D en renksiz). Montürün rengi de taşın nasıl göründüğünü etkiler: sarı altın montür, hafif renkli bir taşı daha sıcak gösterebilir.

### 3. Berraklık (Clarity)
Taşın içindeki doğal izlerin (inklüzyon) miktarını ve görünürlüğünü gösterir. Çıplak gözle görülmeyen izler, yüzüğün görünümünü genellikle etkilemez; bu nedenle en üst berraklık derecesi her zaman gerekli değildir.

### 4. Kesim (Cut)
Kesim, taşın ışığı ne kadar iyi yansıttığını belirler ve pırlantanın parlaklığını en çok etkileyen özelliktir. Bütçenizi dengelemeniz gerekiyorsa kesim kalitesinden ödün vermemeniz önerilir.

## Sertifika neden önemli?

Bağımsız bir gemoloji laboratuvarının (ör. GIA, HRD, IGI) düzenlediği sertifika, taşın 4C özelliklerini belgeler. Satın alırken:

- Sertifikanın aslını isteyin ve numarasını laboratuvarın resmî sitesinden doğrulayın.
- Bazı sertifikalı taşlarda sertifika numarası taşın kenarına lazerle yazılır; kuyumcudan büyüteçle göstermesini isteyin.
- Faturada taşın özelliklerinin ve sertifika numarasının yazmasını isteyin.

## Doğal ve laboratuvar pırlantası

Laboratuvarda üretilen pırlantalar, kimyasal ve fiziksel olarak doğal pırlantayla aynı özelliklere sahiptir ama doğal değildir. İkisi de meşru tercihlerdir; önemli olan satıcının bunu **açıkça belirtmesi** ve sertifikada yazmasıdır. Pırlanta benzeri başka taşlar (ör. zirkon, moissanit) ise farklı malzemelerdir.

## Montür seçimi

- **Altı tırnaklı klasik montür:** Taşı güvenle tutar, ışığı iyi alır.
- **Dört tırnaklı:** Taşı daha kare ve büyük gösterebilir.
- **Gömme (bezel):** Taşı çepeçevre sarar; aktif kullanımda daha korunaklıdır.
- **Halo:** Ana taşın etrafını küçük taşlarla çevreler; taşı daha büyük gösterir.

Alyansla birlikte takılacaksa montürün alyansla yan yana oturup oturmadığını deneyin.

## Kuyumcu seçimi ve satın alma

- Birden fazla kuyumcudan aynı özelliklerde taş için teklif alın.
- Değişim, geri alım ve ölçü değişikliği koşullarını yazılı alın.
- Bakım (tırnak kontrolü, temizlik) hizmeti verip vermediklerini sorun.
- Yüzük ölçüsünü fark ettirmeden öğrenmek için [evlilik teklifi rehberimizdeki](/rehber/evlilik-teklifi-nasil-yapilir) ipuçlarına bakın.`,
    faq: [
      { q: "Pırlantada 4C ne demek?", a: "Pırlantanın değerini belirleyen dört özellik: karat (ağırlık), renk, berraklık ve kesim. Parlaklığı en çok etkileyen özellik kesimdir." },
      { q: "Tek taş alırken sertifika şart mı?", a: "Kanuni bir zorunluluk değildir; ancak bağımsız bir laboratuvarın sertifikası taşın özelliklerini belgeler ve güvenli alışveriş için önerilir. Sertifika numarasını laboratuvarın sitesinden doğrulayın." },
      { q: "Laboratuvar pırlantası gerçek pırlanta mı?", a: "Laboratuvarda üretilen pırlanta, kimyasal ve fiziksel olarak pırlantadır ama doğal değildir. Satıcının bunu açıkça belirtmesi ve sertifikada yazması gerekir." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Alyans", href: "/kategori/alyans" }],
    related: ["evlilik-teklifi-nasil-yapilir", "alyans-secimi-rehberi", "kiz-isteme-rehberi"],
  },
  {
    slug: "damat-bakimi",
    title: "Düğün Öncesi Damat Bakımı: Cilt, Saç, Sakal ve Form Takvimi",
    metaTitle: "Düğün Öncesi Damat Bakımı: Cilt, Saç ve Sakal Takvimi",
    description: "Damadın düğün öncesi bakım takvimi: cilt bakımı, saç kesimi zamanı, sakal şekli, kaş ve el bakımı, uyku ve beslenme. Fotoğraflarda iyi görünmek için damat bakım rehberi.",
    audience: "damat",
    keywords: ["damat bakımı", "düğün öncesi damat bakımı", "damat cilt bakımı", "damat saç kesimi", "damat sakal"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Saç kesimi ne zaman, sakal kalsın mı, cilt nasıl hazırlanır? Damadın düğüne kadar uygulayacağı basit bir bakım takvimi.",
    body: `Düğün fotoğraflarında gelin kadar damat da yakın planda yer alır. Büyük değişiklikler gerekmez; birkaç ay önce başlayan basit bir rutin, düğün günü fark yaratır.

## 3 ay kala

- **Cilt rutini başlatın:** Temizleyici, nemlendirici ve gündüz güneş koruyucu. Basit ama düzenli olsun.
- **Sakal kararı verin:** Sakallı mı, temiz tıraşlı mı? Sakal bırakacaksanız şekillenmesi için zaman gerekir.
- **Spor ve beslenme:** Hedefiniz kilo değişimiyse damatlık provalarını buna göre planlayın; son provadan sonra büyük değişiklik tadilat gerektirebilir.
- Cilt sorunlarınız varsa bir **dermatoloğa** danışın; tedavilerin sonuç vermesi zaman alabilir.

## 1 ay kala

- Berberinizle düğün günkü saç modelini konuşun; bir deneme kesimi yaptırın.
- Kaş arası ve burun-kulak kılları gibi detaylar için berberinizden destek alın.
- Dişlerinizi kontrol ettirin; beyazlatma düşünüyorsanız diş hekiminize danışın ve son haftaya bırakmayın.

## Son 2 hafta

- Profesyonel cilt bakımı yaptıracaksanız bunu **düğünden en az bir hafta önce** yaptırın; işlem sonrası kızarıklık olabilir.
- El bakımı: Tırnaklar kısa ve temiz olsun. Yüzük takarken fotoğraflarda eller yakın planda görünür.

## Son hafta

- **Saç kesimi:** Düğünden birkaç gün önce. Son gün kesilen saç fazla "yeni" görünebilir.
- **Sakal düzeltme:** Düğünden bir-iki gün önce.
- Yeni bir ürün veya işlem **denemeyin**.
- Bol su için, alkolü sınırlayın, uyku düzeninizi koruyun.

## Düğün günü

- Sabah tıraşı yapacaksanız cildinizi daha önce denediğiniz ürünlerle yapın ([damat tıraşı](/rehber/damat-tirasi)).
- Fotoğraflarda parlamayı azaltmak için yağ alıcı kâğıt veya matlaştırıcı bir ürünü sağdıcınıza verin.
- Deodorant, yedek gömlek düğmesi ve küçük bir tarak cebinizde olsun.

## Kısa kontrol listesi

| Ne zaman? | Ne yapılır? |
|---|---|
| 3 ay önce | Cilt rutini, sakal kararı, spor |
| 1 ay önce | Deneme saç kesimi, diş kontrolü |
| 1–2 hafta önce | Profesyonel cilt bakımı, el bakımı |
| Birkaç gün önce | Saç kesimi |
| 1–2 gün önce | Sakal düzeltme |`,
    faq: [
      { q: "Damat saçını düğünden ne kadar önce kestirmeli?", a: "Genellikle düğünden birkaç gün önce kestirmek önerilir; böylece saç daha doğal görünür. Sakal düzeltmesi ise bir-iki gün önce yapılabilir." },
      { q: "Damat cilt bakımına ne zaman başlamalı?", a: "Basit bir rutine (temizleyici, nemlendirici, güneş koruyucu) düğünden yaklaşık 3 ay önce başlamak yeterli zaman bırakır. Profesyonel bakımı en az bir hafta önce yaptırın." },
    ],
    services: [{ label: "Kuaför ve berber", href: "/kategori/kuafor" }, { label: "Güzellik merkezi", href: "/kategori/guzellik-merkezi" }],
    related: ["damat-tirasi", "damatlik-secimi-rehberi", "damadin-yapilacaklar-listesi"],
  },
  {
    slug: "dugun-konusmasi-ornekleri",
    title: "Düğün Konuşması Nasıl Yapılır? Damat, Sağdıç ve Aileler İçin Örnekler",
    metaTitle: "Düğün Konuşması Örnekleri: Damat ve Aile İçin",
    description: "Düğünde konuşma nasıl yapılır? Damat konuşması, sağdıç ve nedime konuşması, gelin ve damadın babası için konuşma örnekleri; süre, yapı ve kaçınılması gerekenler.",
    audience: "damat",
    keywords: ["düğün konuşması", "damat konuşması", "düğün konuşma örnekleri", "sağdıç konuşması", "baba konuşması düğün"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kısa, samimi ve akılda kalıcı bir düğün konuşması için yapı, süre ve kendi sözlerinizle uyarlayabileceğiniz örnekler.",
    body: `Düğünde birkaç cümlelik bir konuşma, misafirlerin aklında en çok kalan anlardan biri olabilir. İyi bir konuşma uzun olmak zorunda değildir; samimi ve hazırlıklı olması yeterlidir.

## Konuşmanın süresi

Genel bir kural olarak **2–3 dakikayı** geçmemeye çalışın. Misafirler ayakta veya yemek arasında dinliyorsa kısa konuşma her zaman daha etkilidir.

## İyi bir konuşmanın yapısı

1. **Kendinizi tanıtın** (damat değilseniz): "Ben Mehmet, Ahmet'in çocukluk arkadaşıyım."
2. **Teşekkür:** Misafirlere, ailelere, emeği geçenlere.
3. **Kısa bir anı:** Çiftle ilgili sıcak, herkesin anlayabileceği bir hikâye.
4. **Dilek:** Çifte iyi dilekler.
5. **Kapanış:** Kadeh kaldırma veya alkış daveti.

## Damat konuşması örneği

"Hepinize hoş geldiniz. Bu gece burada olduğunuz için çok teşekkür ederiz. Önce anneme ve babama, bugüne kadar bana verdikleri her şey için; [gelinin adı]'nın ailesine de beni aralarına bu kadar sıcak kabul ettikleri için teşekkür ederim. [Gelinin adı], seninle tanıştığım gün hayatımın değiştiğini o zaman bilmiyordum. Bugün burada, en sevdiğimiz insanların önünde sana söz veriyorum: iyi günde de zor günde de yanında olacağım. Hepinize iyi eğlenceler!"

## Sağdıç konuşması örneği

"İyi akşamlar. Ben [ad], damadın [yıl]dır arkadaşıyım. [Damat] bana ilk kez [gelin]'den bahsettiğinde gözlerindeki ışığı hiç unutmayacağım. O günden beri bir şeyi çok iyi biliyorum: bu ikisi birbirini tamamlıyor. Hayatınız bu geceki kadar neşeli, birbirinize olan sevginiz bugünkü kadar taze olsun. Gelin ve damadımızı alkışlayalım!"

## Baba konuşması örneği

"Değerli misafirlerimiz, mutlu günümüzü paylaştığınız için hepinize teşekkür ederiz. Bugün bir evladımızı evlendirirken bir evlat daha kazanıyoruz. Çocuklarım, birbirinize saygıyı ve sabrı hiç eksik etmeyin. Allah mesut etsin, bir yastıkta kocayın."

Dinî ifadeleri ve dilekleri ailenizin tarzına göre uyarlayın.

## Kaçınılması gerekenler

- Yalnızca küçük bir grubun anlayacağı iç şakalar
- Eski ilişkilerden bahsetmek
- Utandırıcı anekdotlar
- Uzun teşekkür listeleri (ailelere toplu teşekkür yeterlidir)
- Hazırlıksız çıkmak: Notlarınızı telefonda veya küçük bir kartta tutun.

## Pratik ipuçları

- Konuşmayı yüksek sesle en az birkaç kez prova edin.
- Mikrofonu ağzınıza yakın tutun; DJ veya orkestradan sesi önceden kontrol etmesini isteyin.
- Konuşmanın [düğün günü akışında](/rehber/dugun-gunu-akisi) nereye yerleşeceğini önceden belirleyin; genellikle yemekten sonra, pasta kesiminden önce iyi bir zamandır.`,
    faq: [
      { q: "Düğün konuşması ne kadar sürmeli?", a: "Genellikle 2–3 dakikayı geçmemesi önerilir. Kısa ve samimi konuşmalar misafirlerin aklında daha çok kalır." },
      { q: "Düğünde konuşmayı kim yapar?", a: "Geleneğe göre değişir; damat, gelin, sağdıç, nedime veya ailelerin büyükleri konuşma yapabilir. Kimin konuşacağını önceden belirleyip akış planına ekleyin." },
      { q: "Damat konuşmasında kimlere teşekkür edilir?", a: "Misafirlere, iki aileye ve emeği geçenlere teşekkür edilir. Uzun bir isim listesi yerine toplu teşekkür daha akıcıdır." },
    ],
    services: [{ label: "DJ", href: "/kategori/dj" }, { label: "Ses ve ışık sistemleri", href: "/kategori/ses-ve-isik-sistemleri" }],
    related: ["dugun-gunu-akisi", "sagdic-nedir-gorevleri", "ilk-dans-hazirligi"],
  },
  {
    slug: "damat-tarafi-ne-alir",
    title: "Düğünde Damat Tarafı Ne Alır? Geleneksel Sorumluluklar ve Paylaşım",
    metaTitle: "Damat Tarafı Ne Alır? Düğün Masraf Paylaşımı Rehberi",
    description: "Kız isteme, söz, nişan, kına ve düğünde damat tarafının geleneksel olarak üstlendiği masraflar ve aldığı takılar; gelin tarafıyla masraf paylaşımını konuşmanın yolları.",
    audience: "damat",
    keywords: ["damat tarafı ne alır", "damat tarafının masrafları", "düğün masrafları kime ait", "gelin tarafı ne alır", "düğün takıları damat tarafı"],
    image: "/images/kategori/kuyumcu.webp",
    published: D,
    updated: D,
    excerpt: "Yüzükler, takılar, gelinlik, salon... Gelenekte damat tarafının üstlendiği kalemler ve iki aile arasında masrafı konuşmanın sağlıklı yolu.",
    body: `"Bunu kim alacak?" sorusu, düğün hazırlığında aileler arasında en çok konuşulan konulardan biridir. Türkiye'de kesin bir kural yoktur; gelenekler yöreden yöreye, aileden aileye ve hatta kuşaktan kuşağa değişir.

> Aşağıdaki liste yalnızca **yaygın uygulamaları** gösterir; bir zorunluluk değildir. En doğru paylaşım, iki ailenin ve çiftin açıkça konuşup birlikte karar verdiği paylaşımdır.

## Kız isteme ve söz

Damat tarafının yaygın olarak getirdikleri:

- Çiçek ve çikolata
- Söz yüzükleri (bazı ailelerde)
- Gelin adayına küçük bir hediye veya takı (bazı ailelerde)

Ayrıntılar için [kız isteme rehberi](/rehber/kiz-isteme-rehberi).

## Nişan

- **Nişan yüzükleri** çoğunlukla damat tarafından alınır.
- Gelin adayına takılacak **nişan takıları** (set, bilezik, altın) damat tarafının yaygın sorumluluğudur.
- Nişan organizasyonunun masrafı genellikle gelin tarafına aittir; ancak bu da değişkendir.

## Kına gecesi

- Kına gecesi genellikle gelin tarafının ev sahipliğinde yapılır.
- Damat tarafı, bazı yörelerde gelinin avucunu açması için **altın veya hediye** verir.
- Bazı yörelerde kınalık kıyafeti damat tarafı alır.

## Düğün

Yaygın olarak damat tarafına ait sayılan kalemler:

- **Alyanslar** ve gelinin düğün takıları
- **Gelinlik** (bazı yörelerde gelin tarafı alır)
- Düğün salonu ve yemek (bazı yörelerde iki aile paylaşır, bazı yörelerde gelin tarafı ayrı bir düğün yapar)
- Gelin arabası
- Müzik

## Ev kurma

Ev kurma sorumlulukları da yöreye göre farklıdır. Yaygın bir uygulamada mobilya ve beyaz eşyanın bir bölümü damat tarafına, çeyiz ve ev tekstili gelin tarafına ait sayılır. Ayrıntılı listeler için [çeyiz listesi](/rehber/ceyiz-listesi) ve [beyaz eşya rehberi](/rehber/beyaz-esya-alirken-dikkat).

## Paylaşımı konuşmanın sağlıklı yolu

1. **Önce çift olarak konuşun:** Kendi bütçeniz ve beklentileriniz netleşmeden aileleri masaya oturtmayın.
2. **Kalem kalem liste yapın:** [Düğün bütçesi](/rehber/dugun-butcesi-nasil-hazirlanir) rehberimizdeki tabloyu kullanabilirsiniz.
3. **Ailelerin beklentisini dinleyin:** Hangi geleneklere önem verdiklerini öğrenin.
4. **Kararları yazılı hale getirin:** Ortak bir tablo veya mesaj bile yeterlidir.
5. **Esnek olun:** Gelenekler bir rehberdir, bir sınav değil.`,
    faq: [
      { q: "Düğünde damat tarafı ne alır?", a: "Yaygın uygulamada damat tarafı nişan ve düğün yüzüklerini, gelinin takılarını ve çoğu zaman gelinliği, salon ve müzik gibi düğün masraflarının bir kısmını üstlenir. Bu, yöreye ve ailelere göre büyük farklılık gösterir." },
      { q: "Nişan masraflarını kim karşılar?", a: "Yaygın uygulamada nişan organizasyonu gelin tarafına, yüzük ve takılar damat tarafına aittir. Ancak bu konuda kesin bir kural yoktur." },
      { q: "Gelinliği kim alır?", a: "Birçok yörede gelinliği damat tarafı alır; bazı yörelerde ise gelin tarafı alır. Bunu iki ailenin önceden konuşması en sağlıklısıdır." },
    ],
    services: [{ label: "Kuyumcu", href: "/kategori/kuyumcu" }, { label: "Gelinlik", href: "/kategori/gelinlik" }, { label: "Düğün salonları", href: "/kategori/dugun-salonlari" }],
    related: ["dugun-butcesi-nasil-hazirlanir", "kiz-isteme-rehberi", "nisan-ve-soz-organizasyonu"],
  },
];
