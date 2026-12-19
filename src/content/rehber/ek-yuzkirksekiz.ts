import type { Guide } from "./types";

/** 148. dalga: kız isteme, kına ve misafir sofrası tarifleri — yaprak sarma, sigara böreği, mercimek köftesi, kısır, revani, misafir keki, limonata, patates salatası. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Catering", href: "/kategori/catering" },
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
];

export const EK_YUZKIRKSEKIZ: Guide[] = [
  {
    slug: "yaprak-sarma-tarifi",
    title: "Zeytinyağlı Yaprak Sarma Tarifi: İnce İnce Misafir Sarması",
    metaTitle: "Zeytinyağlı Yaprak Sarma Tarifi: İnce Sarma Nasıl Yapılır?",
    description: "Zeytinyağlı yaprak sarma nasıl yapılır? Asma yaprağı hazırlama, pirinçli iç harç, ince sarma tekniği, tencereye dizme ve pişirme; misafir sofrası ipuçları.",
    audience: "cift",
    keywords: ["yaprak sarma tarifi", "zeytinyağlı sarma", "asma yaprağı sarması", "ince sarma nasıl yapılır", "misafir sofrası tarifleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına, nişan ve misafir sofralarının baş tacı zeytinyağlı yaprak sarma tarifi.",
    body: `Zeytinyağlı yaprak sarma, Türk mutfağının en zarif mezelerinden biridir. İnce ince sarılmış yapraklar, kına gecesi sofralarından nişan ve kız isteme ikramlarına kadar pek çok özel günde masayı süsler. Biraz sabır isteyen ama sonucu her zaman takdir edilen bir tariftir.

## Malzemeler (kalabalık bir tabak)

- Salamura ya da taze asma yaprağı (yaklaşık bir kavanoz)
- 1,5 su bardağı pirinç
- 3 adet kuru soğan
- 1 çay bardağı zeytinyağı
- 2 yemek kaşığı çam fıstığı
- 1 yemek kaşığı kuş üzümü
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı yenibahar
- 1 tatlı kaşığı tarçın
- Kuru nane, karabiber, tuz
- Yarım demet maydanoz ve dereotu
- 1 adet limon

## Yaprak hazırlığı

Salamura yaprakları birkaç kez suda bekletip tuzunu alın. Taze yaprakları ise kaynar suda kısa süre haşlayıp soğuk suya alın. Yaprakların sap kısımlarını kesin.

## İç harç

1. Zeytinyağında ince doğranmış soğanları yumuşayana kadar kavurun.
2. Çam fıstığını ekleyip hafifçe pembeleştirin.
3. Yıkanıp süzülmüş pirinci ekleyip birkaç dakika kavurun.
4. Kuş üzümü, şeker ve baharatları ekleyin.
5. Yarım su bardağı sıcak su ekleyip pirinç suyunu çekene kadar kısık ateşte pişirin. Pirinç tam pişmemelidir.
6. Ocaktan alıp soğuyunca kıyılmış yeşillikleri ekleyin.

## Sarma tekniği

Yaprağın parlak yüzünü alta getirin. Geniş kısmına az miktarda iç harç koyun. Önce alt kısmı harcın üzerine kapatın, ardından iki yanı içe katlayın ve sıkıca rulo yapın. İnce sarma için harç miktarını az tutmak gerekir.

## Pişirme

1. Tencerenin dibine birkaç yaprak serin; bu sarmaların dibinin tutmasını önler.
2. Sarmaları sıkıca yan yana dizin.
3. Üzerine limon dilimleri yerleştirin ve zeytinyağı gezdirin.
4. Sarmaların üzerini geçmeyecek kadar sıcak su ekleyin.
5. Üzerine ters bir tabak kapatın; bu sarmaların açılmasını önler.
6. Kısık ateşte pirinçler tamamen pişene kadar pişirin.
7. Tencerede soğumaya bırakın.

## Servis

Sarmalar soğuk servis edilir. Limon dilimleri ve yoğurtla sunulabilir. Kına ve nişan sofralarında büyük bir tabağa düzenli dizerek sunmak şık bir görünüm sağlar. Bir gün önceden hazırlamak hem zaman kazandırır hem de lezzetin oturmasını sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Yaprak sarma neden açılır?", a: "Sıkı sarılmamış sarmalar ya da üzerine tabak kapatılmadan pişirilenler açılabilir. Sıkı sarın ve tencereye sıkıca dizin." },
      { q: "Sarma bir gün önceden yapılabilir mi?", a: "Evet. Hatta bir gün bekleyen sarmanın lezzeti daha iyi oturur." },
      { q: "Sarma için pirinç tam pişirilir mi?", a: "Hayır. İç harçtaki pirinç yarı pişmiş olmalıdır; pişirme tencerede tamamlanır." },
    ],
    services: MUTFAK,
    related: ["kina-gecesi-menusu", "kiz-istemede-ikram", "yeni-evde-ilk-misafir-agirlama", "zeytinyagli-taze-fasulye-tarifi"],
  },
  {
    slug: "sigara-boregi-tarifi",
    title: "Sigara Böreği Tarifi: Peynirli ve Çıtır Çay Saati Klasiği",
    metaTitle: "Sigara Böreği Tarifi: Çıtır Peynirli Sigara Böreği",
    description: "Peynirli sigara böreği nasıl yapılır? Yufka kesimi, iç harç, sarma tekniği, kızartma ve fırında pişirme seçenekleri, önceden hazırlama ve dondurma.",
    audience: "cift",
    keywords: ["sigara böreği tarifi", "peynirli sigara böreği", "çıtır börek", "fırında sigara böreği", "misafir böreği"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Çay saatlerinin ve misafir sofralarının vazgeçilmezi çıtır sigara böreği tarifi.",
    body: `Sigara böreği, hazır yufka ile kısa sürede hazırlanan, çıtır dokusuyla herkesin sevdiği bir hamur işidir. Kız isteme, nişan, kına ve çay saatlerinde misafirlere sıcak sıcak ikram etmek için idealdir.

## Malzemeler (yaklaşık bir tabak)

- 3 adet hazır yufka
- 1 su bardağı ufalanmış beyaz peynir
- Yarım demet maydanoz
- 1 adet yumurta (isteğe bağlı, iç harç için)
- Kızartmak için sıvı yağ

Yufkayı yapıştırmak için:
- Biraz su ya da yumurta beyazı

## İç harç

Ufalanmış peyniri ince kıyılmış maydanozla karıştırın. İsterseniz harca bir yumurta ekleyebilirsiniz; bu harcın daha bütün durmasını sağlar. Peynir çok tuzluysa bir süre suda bekletip süzmek tuzunu azaltır.

## Yufka kesimi

Yufkaları üst üste koyup önce ikiye, sonra her yarımı dört ila altı üçgen parçaya kesin. Yufkaların kurumaması için kesilen parçaların üzerini nemli bir bezle örtün.

## Sarma tekniği

1. Üçgen yufkanın geniş kenarına bir parmak kalınlığında iç harç koyun.
2. Önce kenarları içe katlayın.
3. Ardından sıkıca rulo yaparak sarın.
4. Ucuna biraz su ya da yumurta beyazı sürüp kapatın.

## Kızartma

Kızgın yağda her yüzü altın rengi alana kadar kızartın. Yağın yeterince sıcak olması böreklerin yağ çekmesini önler. Kızaran börekleri kâğıt havlu üzerine alarak fazla yağını süzün.

## Fırında sigara böreği

Daha hafif bir versiyon için börekleri yağlı kâğıt serili bir tepsiye dizin. Üzerlerine az sıvı yağ ve süt karışımı sürün. Önceden ısıtılmış fırında üzerleri kızarana kadar pişirin. Fırında yapılan börek kızartma kadar çıtır olmasa da hafif ve lezzetlidir.

## Önceden hazırlama ve dondurma

Sarılmış börekleri pişirmeden bir tepsiye dizip dondurabilirsiniz. Donduktan sonra poşetlere alıp saklayın. Misafir geldiğinde dondurucudan çıkarıp doğrudan kızartmak büyük kolaylık sağlar.

## Varyasyonlar

Peynirin yanı sıra patatesli, kıymalı ya da ıspanaklı iç harçlar da kullanılabilir. Kaşar peyniri eklemek uzayan bir iç harç sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Sigara böreği neden açılır?", a: "Ucuna yeterince su ya da yumurta beyazı sürülmeyen börekler kızartırken açılabilir. Sıkı sarıp ucunu iyice kapatın." },
      { q: "Sigara böreği fırında yapılır mı?", a: "Evet. Üzerine yağ ve süt karışımı sürüp fırında pişirmek daha hafif bir alternatiftir." },
      { q: "Sigara böreği dondurulur mu?", a: "Pişirmeden dondurulabilir ve dondurucudan çıkarılıp doğrudan kızartılabilir." },
    ],
    services: MUTFAK,
    related: ["pogaca-tarifi", "tuzlu-kurabiye-tarifi", "kiz-istemede-ikram", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "mercimek-koftesi-tarifi",
    title: "Mercimek Köftesi Tarifi: Gün ve Kına Sofrasının Yıldızı",
    metaTitle: "Mercimek Köftesi Tarifi: Kıvamında Mercimek Köftesi",
    description: "Mercimek köftesi nasıl yapılır? Kırmızı mercimek ve bulgurla kıvamında köfte tarifi: malzemeler, bulguru demleme, soğan ve salça kavurma, yoğurma ve servis önerileri.",
    audience: "cift",
    keywords: ["mercimek köftesi tarifi", "mercimek köftesi nasıl yapılır", "gün yemekleri", "kına sofrası yemekleri", "vejetaryen meze"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına, gün ve misafir sofralarında en çok sevilen mercimek köftesi tarifi.",
    body: `Mercimek köftesi, kına gecelerinden kadın günlerine, nişan sofralarından piknik sepetlerine kadar pek çok buluşmanın vazgeçilmezidir. Etsiz olduğu için vejetaryen misafirler için de uygundur. Önceden hazırlanabilmesi, kalabalık sofralar için büyük avantajdır.

## Malzemeler (kalabalık bir tabak)

- 1 su bardağı kırmızı mercimek
- 1,5 su bardağı ince bulgur
- 3 su bardağı su
- 1 adet büyük kuru soğan
- 1 çay bardağı zeytinyağı ya da sıvı yağ
- 1 yemek kaşığı domates salçası
- 1 yemek kaşığı biber salçası
- 1 demet yeşil soğan
- Yarım demet maydanoz
- 1 tatlı kaşığı kimyon
- Pul biber, tuz
- Yarım limonun suyu (isteğe bağlı)

Servis için:
- Marul yaprakları
- Limon dilimleri

## Yapılışı

1. Mercimeği yıkayıp su ile birlikte tencereye alın. Mercimekler dağılana ve suyunu çekmeye başlayana kadar pişirin.
2. Ocağı kapatın ve bulguru ekleyip karıştırın. Kapağını kapatarak bulgurun demlenmesini bekleyin.
3. Ayrı bir tavada yağı ısıtıp ince doğranmış soğanı kavurun.
4. Salçaları ekleyip kokusu çıkana kadar kavurun.
5. Kavrulmuş soğan ve salçayı mercimekli bulgura ekleyin.
6. Kimyon, pul biber ve tuzu ilave edin.
7. Karışım ılıyınca iyice yoğurun.
8. İnce kıyılmış yeşil soğan ve maydanozu ekleyip karıştırın. İsterseniz limon suyu ekleyin.

## Kıvam

Karışım yoğurdukça kıvamlanır. Çok kuru gelirse birkaç kaşık sıcak su, çok yumuşak gelirse bir süre bekletmek kıvamı dengeler. Bulgurun iyice demlenmesi, köftelerin dağılmadan şekil almasını sağlar.

## Şekil verme

Elinizi hafifçe ıslatarak karışımdan ceviz büyüklüğünde parçalar alın ve avucunuzda sıkarak parmak izi bırakacak şekilde şekil verin. Bu klasik şekil, mercimek köftesinin tanınan görüntüsüdür.

## Servis

Köfteleri marul yaprakları üzerinde, limon dilimleriyle servis edin. Misafirler köfteyi marul yaprağına sarıp limon sıkarak yer. Nar ekşisi de güzel bir eşlikçidir.

## Saklama

Mercimek köftesi buzdolabında kapalı kapta bir iki gün saklanabilir. Yeşillikleri servise yakın eklemek tazeliğini korur.

${NOT_TARIF}`,
    faq: [
      { q: "Mercimek köftesi neden dağılır?", a: "Bulgur yeterince demlenmezse ya da karışım yeterince yoğrulmazsa köfteler dağılabilir." },
      { q: "Mercimek köftesi önceden yapılabilir mi?", a: "Evet. Buzdolabında bir iki gün saklanabilir; yeşillikleri servise yakın eklemek tazeliğini korur." },
      { q: "Mercimek köftesi hangi bulgurla yapılır?", a: "İnce köftelik bulgur kullanılır. Pilavlık bulgur köftenin şekil almasını zorlaştırır." },
    ],
    services: MUTFAK,
    related: ["kina-gecesi-menusu", "kisir-tarifi", "yaprak-sarma-tarifi", "yemeksiz-dugun-ikramlari"],
  },
  {
    slug: "kisir-tarifi",
    title: "Kısır Tarifi: Bulgurlu, Nar Ekşili ve Bol Yeşillikli",
    metaTitle: "Kısır Tarifi: Nar Ekşili Bol Yeşillikli Kısır",
    description: "Kısır nasıl yapılır? İnce bulguru demleme, salça ve baharatla yoğurma, bol yeşillik, nar ekşisi ve limonla tatlandırma; gün, kına ve misafir sofraları için pratik kısır tarifi.",
    audience: "cift",
    keywords: ["kısır tarifi", "kısır nasıl yapılır", "nar ekşili kısır", "bulgur salatası", "gün menüsü tarifleri"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Misafir sofralarının renkli ve ferah lezzeti kısırı evde yapmak için tarif.",
    body: `Kısır, bulgurla hazırlanan, bol yeşillikli ve ekşili bir salatadır. Hazırlaması kolay, önceden yapılabilen ve kalabalık sofralara uygun olduğu için gün, kına ve nişan sofralarında sıkça yer alır. Vejetaryen misafirler için de güzel bir seçenektir.

## Malzemeler (6–8 kişilik)

- 2 su bardağı ince bulgur
- 1,5 su bardağı sıcak su
- 1 yemek kaşığı domates salçası
- 1 yemek kaşığı biber salçası
- Yarım çay bardağı zeytinyağı
- 2 yemek kaşığı nar ekşisi
- Yarım limonun suyu
- 1 demet yeşil soğan
- 1 demet maydanoz
- Birkaç dal taze nane
- 2 adet domates
- 1 adet salatalık (isteğe bağlı)
- Kimyon, pul biber, kuru nane, tuz

Servis için:
- Marul ya da kıvırcık yaprakları

## Yapılışı

1. Bulguru geniş bir kaba alın ve sıcak suyu ekleyin. Üzerini kapatıp bulgurun suyu çekmesini ve yumuşamasını bekleyin.
2. Bulgur ılıyınca salçaları ekleyin ve elinizle iyice yoğurun. Salçanın bulgura iyice yedirilmesi kısırın rengini ve lezzetini belirler.
3. Zeytinyağı, nar ekşisi, limon suyu ve baharatları ekleyip yoğurmaya devam edin.
4. İnce kıyılmış yeşil soğan, maydanoz ve naneyi ekleyin.
5. Küçük doğranmış domates ve salatalığı ekleyip karıştırın.
6. Tuzunu ve ekşisini damak zevkinize göre ayarlayın.

## Kıvam ve lezzet

Kısırın kuru değil, hafif nemli olması gerekir. Kuru gelirse biraz daha zeytinyağı ya da domates suyu ekleyebilirsiniz. Nar ekşisi ve limon arasındaki dengeyi kendi damak zevkinize göre kurabilirsiniz.

## Servis

Kısırı marul ya da kıvırcık yaprakları üzerinde servis edin. Misafirler kısırı yaprağa sararak yiyebilir. Üzerine nar taneleri serpmek hem renk hem lezzet katar.

## Önceden hazırlama

Kısır bir gün önceden hazırlanabilir. Ancak domates ve salatalık su bıraktığı için bunları servise yakın eklemek daha iyi sonuç verir. Yeşillikleri de servis günü eklemek tazeliği korur.

## Yöresel farklar

Bazı yörelerde kısıra ceviz içi, bazı yörelerde ise ekşi yerine bol limon eklenir. Acı seven sofralarda isot ya da acı biber salçası kullanılabilir.

${NOT_TARIF}`,
    faq: [
      { q: "Kısır neden kuru olur?", a: "Bulgur fazla su çekerse ya da yağ ve ekşi az kalırsa kısır kuru olabilir. Biraz zeytinyağı ya da domates suyu ekleyin." },
      { q: "Kısır bir gün önceden yapılır mı?", a: "Yapılabilir. Domates, salatalık ve yeşillikleri servise yakın eklemek tazeliği korur." },
      { q: "Kısır hangi bulgurla yapılır?", a: "İnce köftelik bulgur kullanılır. Daha iri bulgur kısırın dokusunu değiştirir." },
    ],
    services: MUTFAK,
    related: ["mercimek-koftesi-tarifi", "kina-gecesi-menusu", "patates-salatasi-tarifi", "yemeksiz-dugun-ikramlari"],
  },
  {
    slug: "revani-tarifi",
    title: "Revani Tarifi: Yumuşacık Şerbetli İrmik Tatlısı",
    metaTitle: "Revani Tarifi: Şerbetini Çeken Yumuşak Revani",
    description: "Yumuşacık revani nasıl yapılır? İrmikli kek hamuru, yumurtayı iyi çırpma, pişirme, şerbet hazırlama, sıcak-soğuk kuralı ve sunum önerileri.",
    audience: "cift",
    keywords: ["revani tarifi", "yumuşak revani", "şerbetli irmik tatlısı", "kolay şerbetli tatlı", "misafir tatlısı"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Hazırlaması kolay, şerbetini çeken yumuşacık revani tarifi.",
    body: `Revani, irmikli kek hamurunun şerbetle buluştuğu hafif ve yumuşak bir tatlıdır. Hazırlaması kolay olduğu için mutfağa yeni başlayanlar için ideal bir şerbetli tatlı seçeneğidir. Bayram, nişan ve misafir sofralarında sıkça tercih edilir.

## Malzemeler (orta boy bir tepsi)

Hamur için:
- 3 adet yumurta
- 1 su bardağı toz şeker
- 1 su bardağı yoğurt
- Yarım su bardağı sıvı yağ
- 1 su bardağı irmik
- 1 su bardağı un
- 1 paket kabartma tozu
- 1 paket vanilya
- 1 limonun kabuğu rendesi

Şerbet için:
- 2,5 su bardağı toz şeker
- 3 su bardağı su
- Birkaç damla limon suyu

Üzeri için:
- Hindistan cevizi ya da dövülmüş fıstık

## Şerbet

Şeker ve suyu tencereye alın, şeker eriyene kadar karıştırın. Kaynadıktan sonra kısık ateşte bir süre daha kaynatın ve limon suyunu ekleyin. Şerbeti ocaktan alıp tamamen soğumaya bırakın. Revani için şerbet soğuk, tatlı sıcak olmalıdır.

## Yapılışı

1. Yumurta ve şekeri mikserle köpük köpük, açık renkli bir kıvam alana kadar çırpın. Bu adım revaninin kabarmasının sırrıdır.
2. Yoğurt ve sıvı yağı ekleyip karıştırın.
3. İrmik, un, kabartma tozu, vanilya ve limon kabuğunu ekleyip spatula ile nazikçe karıştırın.
4. Karışımı yağlanmış bir tepsiye dökün.
5. Önceden ısıtılmış orta ısılı fırında, üzeri altın rengi alana ve kürdan temiz çıkana kadar pişirin.
6. Fırından çıkan sıcak revaniyi dilimleyin.
7. Soğuk şerbeti sıcak revaninin üzerine yavaş yavaş dökün.

## Şerbetini çekmesi için

Şerbeti bir kerede değil, yavaş yavaş dökmek revaninin şerbeti eşit çekmesini sağlar. Tatlıyı şerbet döküldükten sonra birkaç saat dinlendirin.

## Sunum

Revani dilimlerinin üzerine hindistan cevizi ya da fıstık serperek servis edin. Bir top kaymak ya da dondurma ile sunmak tatlıyı daha özel kılar.

## Saklama

Revani buzdolabında kapalı kapta birkaç gün saklanabilir. Önceden hazırlanabildiği için misafir hazırlıklarında zaman kazandırır.

${NOT_TARIF}`,
    faq: [
      { q: "Revani neden kabarmaz?", a: "Yumurta ve şeker yeterince çırpılmazsa revani kabarmayabilir. Köpük köpük olana kadar çırpmak önemlidir." },
      { q: "Revaniye şerbet ne zaman dökülür?", a: "Revani fırından sıcak çıktığında üzerine soğuk şerbet yavaş yavaş dökülür." },
      { q: "Revani kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["sekerpare-tarifi", "irmik-helvasi-tarifi", "bayram-ikramlari", "misafir-keki-tarifi"],
  },
  {
    slug: "misafir-keki-tarifi",
    title: "Misafir Keki Tarifi: Kabarık ve Yumuşak Çay Saati Keki",
    metaTitle: "Misafir Keki Tarifi: Kabarık Limonlu ya da Kakaolu Kek",
    description: "Kabarık ve yumuşak misafir keki nasıl yapılır? Temel kek hamuru, limonlu, kakaolu ve mozaik seçenekler, kalıp hazırlama, pişirme kontrolü ve sönmemesi için ipuçları.",
    audience: "cift",
    keywords: ["misafir keki tarifi", "kabarık kek tarifi", "kakaolu kek", "limonlu kek", "çay saati keki"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Habersiz gelen misafirler için kısa sürede hazırlanan kabarık kek tarifi.",
    body: `Kek, habersiz gelen misafirlere, çay saatlerine ve hafta sonu kahvaltılarına kısa sürede hazırlanabilen bir ikramdır. Temel bir kek hamurunu öğrendiğinizde, limonlu, kakaolu ya da meyveli pek çok farklı versiyonunu kolayca yapabilirsiniz.

## Malzemeler (orta boy bir kalıp)

- 3 adet yumurta (oda sıcaklığında)
- 1 su bardağı toz şeker
- 1 su bardağı süt
- Yarım su bardağı sıvı yağ
- 2,5 su bardağı un
- 1 paket kabartma tozu
- 1 paket vanilya

Limonlu kek için:
- 1 limonun kabuğu rendesi ve yarım limonun suyu

Kakaolu kek için:
- 3 yemek kaşığı kakao

## Kalıp hazırlığı

Kek kalıbını yağlayıp unlamak ya da yağlı kâğıt sermek, kekin kalıptan kolayca çıkmasını sağlar. Fırını önceden orta ısıya ayarlayın.

## Yapılışı

1. Yumurta ve şekeri mikserle açık renkli ve köpüklü bir kıvam alana kadar çırpın.
2. Süt ve sıvı yağı ekleyip çırpmaya devam edin.
3. Unu, kabartma tozunu ve vanilyayı eleyerek ekleyin.
4. Karışımı spatula ile alttan üste doğru nazikçe karıştırın; fazla karıştırmak kekin kabarmasını engeller.
5. Limonlu kek için limon kabuğu ve suyunu, kakaolu kek için kakaoyu bu aşamada ekleyin.
6. Hamuru kalıba dökün.
7. Önceden ısıtılmış fırında kürdan temiz çıkana kadar pişirin.

## Mozaik kek

Hamurun yarısını kalıba dökün. Kalan yarısına kakao ekleyip karıştırın ve beyaz hamurun üzerine dökün. Bir çatalla hafifçe dalgalandırarak mermer görünüm elde edin.

## Sönmemesi için

Yumurtaların oda sıcaklığında olması, hamurun fazla karıştırılmaması ve pişme süresince fırın kapağının açılmaması kekin sönmesini önler. Keki fırından çıkardıktan sonra birkaç dakika kalıpta dinlendirip öyle ters çevirin.

## Servis

Kekin üzerine pudra şekeri serpebilir ya da çikolata sosu dökebilirsiniz. Dilimleyip çay ve kahve ile servis edin.

## Saklama

Kek, üzeri kapalı olarak oda sıcaklığında birkaç gün yumuşaklığını korur. Dilimlenmiş keki dondurup gerektiğinde çözdürebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Kek neden söner?", a: "Fırın kapağını erken açmak, hamuru fazla karıştırmak ya da soğuk yumurta kullanmak kekin sönmesine yol açabilir." },
      { q: "Kekin piştiği nasıl anlaşılır?", a: "Kekin ortasına batırılan kürdan temiz çıkıyorsa kek pişmiştir." },
      { q: "Kek dondurulur mu?", a: "Evet. Dilimlenmiş keki dondurup gerektiğinde oda sıcaklığında çözdürebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["revani-tarifi", "yeni-evde-ilk-misafir-agirlama", "blender-ve-mutfak-robotu-secimi", "kahvalti-sofrasi-hazirlama"],
  },
  {
    slug: "ev-yapimi-limonata-tarifi",
    title: "Ev Yapımı Limonata Tarifi: Kına, Nişan ve Yaz Sofraları İçin",
    metaTitle: "Ev Yapımı Limonata Tarifi: Naneli ve Ferah Limonata",
    description: "Ev yapımı limonata nasıl yapılır? Limon kabuğu ve şekerle demleme, sıkma, süzme, nane ve meyveli versiyonlar, kalabalık sofralar için miktar planı, saklama ve şık sunum önerileri.",
    audience: "cift",
    keywords: ["ev yapımı limonata", "limonata tarifi", "naneli limonata", "düğün limonatası", "kına içeceği"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına, nişan ve yaz sofraları için ferahlatıcı ev yapımı limonata tarifi.",
    body: `Ev yapımı limonata, yaz kınalarında, bahçe nişanlarında ve sıcak günlerde misafirleri ferahlatan klasik bir içecektir. Limon kabuğundan gelen aroması, hazır içeceklerden çok daha lezzetli ve doğal bir tat sunar.

## Malzemeler (yaklaşık bir sürahi)

- 4–5 adet limon
- 1 su bardağı toz şeker (damak zevkine göre)
- 5–6 su bardağı soğuk su
- Birkaç dal taze nane
- Buz

## Yapılışı

1. Limonları iyice yıkayın. Kabuklarının sarı kısmını rendeleyin ya da soyacakla ince şeritler halinde soyun. Beyaz kısmı acılık verdiği için almamaya özen gösterin.
2. Limon kabuklarını ve şekeri bir kaba alın ve elinizle ya da bir kaşıkla ovarak şekerin limon yağını çekmesini sağlayın.
3. Limonların suyunu sıkın ve şekerli kabuklara ekleyin.
4. Soğuk suyu ilave edip şeker eriyene kadar karıştırın.
5. Karışımı buzdolabında birkaç saat dinlendirin. Bu süre aromanın suya geçmesini sağlar.
6. Limonatayı süzerek sürahiye alın.
7. Taze nane ve buzla servis edin.

## Tatlılık ayarı

Limonların ekşiliği mevsime ve türüne göre değişir. Şekeri azar azar ekleyerek damak zevkinize göre ayarlayın. Şeker yerine bal kullanmak da farklı bir lezzet sunar.

## Varyasyonlar

- **Naneli limonata:** Nane yapraklarını şekerle birlikte hafifçe ezerek aromasını artırın.
- **Çilekli limonata:** Bir avuç çileği püre haline getirip limonataya ekleyin.
- **Zencefilli limonata:** Rendelenmiş taze zencefil ferah ve hafif acımsı bir lezzet katar.
- **Maden sulu limonata:** Servis sırasında suyun bir kısmı yerine maden suyu ekleyerek hafif köpüklü bir içecek elde edin.

## Kalabalık sofralar için

Kına ve nişan gibi kalabalık buluşmalarda limonatayı birkaç sürahi halinde hazırlayın. Konsantre şurubu önceden hazırlayıp servis sırasında su ve buzla açmak hem pratik hem tazeliği korur. Cam sürahi ve bardaklarda, limon dilimleri ve nane yapraklarıyla sunmak şık bir görünüm sağlar.

## Saklama

Ev yapımı limonata buzdolabında kapalı bir şişede birkaç gün saklanabilir. Konsantre şurup daha uzun süre dayanır.

${NOT_TARIF}`,
    faq: [
      { q: "Limonata neden acı olur?", a: "Limon kabuğunun beyaz kısmı acılık verir. Yalnızca sarı kısmı kullanmak acılığı önler." },
      { q: "Limonata kaç gün saklanır?", a: "Buzdolabında kapalı şişede birkaç gün saklanabilir." },
      { q: "Kalabalık için limonata nasıl hazırlanır?", a: "Konsantre şurubu önceden hazırlayıp servis sırasında su ve buzla açmak pratik bir yöntemdir." },
    ],
    services: MUTFAK,
    related: ["dugun-icecek-menusu", "yaz-dugunu-ikramlari", "dugun-serbeti", "kina-gecesi-menusu"],
  },
  {
    slug: "patates-salatasi-tarifi",
    title: "Patates Salatası Tarifi: Gün ve Piknik Sofrasına Pratik Lezzet",
    metaTitle: "Patates Salatası Tarifi: Yeşillikli ve Limonlu",
    description: "Patates salatası nasıl yapılır? Patates haşlama, dağılmadan doğrama, yeşil soğan, maydanoz ve dereotu, zeytinyağı ve limonlu sos; gün ve piknik sofrası için.",
    audience: "cift",
    keywords: ["patates salatası tarifi", "yeşillikli patates salatası", "gün salatası", "piknik salatası", "kolay salata tarifi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Gün, kına ve piknik sofraları için pratik ve sevilen patates salatası tarifi.",
    body: `Patates salatası, hazırlaması kolay, ekonomik ve doyurucu bir salatadır. Gün sofralarında, kına gecelerinde ve pikniklerde mercimek köftesi ve kısırla birlikte sıkça yer alır. Yeni evlilerin ilk misafir sofrasında da güvenle hazırlanabilir.

## Malzemeler (6 kişilik)

- 5–6 adet orta boy patates
- 1 demet yeşil soğan
- Yarım demet maydanoz
- Yarım demet dereotu
- 1 adet kırmızı soğan (isteğe bağlı)
- Yarım çay bardağı zeytinyağı
- 1 limonun suyu
- 1 tatlı kaşığı pul biber
- Tuz, karabiber, kimyon (isteğe bağlı)
- Turşu ya da zeytin (isteğe bağlı)

## Patates haşlama

Patatesleri kabuklarıyla birlikte, üzerini geçecek kadar soğuk suda haşlamaya başlayın. Kabuklu haşlamak patateslerin su çekip dağılmasını önler. Bıçak kolayca batacak kadar yumuşadığında süzün. Fazla haşlanan patates doğrarken dağılır.

## Yapılışı

1. Haşlanan patatesler ılıyınca kabuklarını soyun.
2. Patatesleri küp şeklinde doğrayın.
3. Yeşil soğan, maydanoz ve dereotunu ince kıyın. Kırmızı soğan kullanacaksanız ince piyazlık doğrayıp tuzla ovun ve yıkayın; bu acılığını alır.
4. Zeytinyağı, limon suyu, tuz ve baharatları bir kâsede çırparak sos hazırlayın.
5. Patatesleri ve yeşillikleri geniş bir kaba alın.
6. Sosu ekleyip patatesleri dağıtmadan nazikçe karıştırın.

## Lezzet dengesi

Patatesler sosu ılıkken daha iyi emer. Bu yüzden sosu patatesler tamamen soğumadan eklemek lezzeti artırır. Limon ve tuz miktarını tadarak ayarlayın.

## Varyasyonlar

- **Yumurtalı patates salatası:** Haşlanmış yumurta dilimleri ekleyin.
- **Hardallı sos:** Zeytinyağlı sosa bir çay kaşığı hardal ekleyin.
- **Turşulu versiyon:** Küçük doğranmış kornişon turşu ferah bir ekşilik katar.

## Servis

Patates salatasını geniş bir tabakta, üzerine pul biber ve yeşillik serperek servis edin. Mercimek köftesi ve kısırla birlikte sunulduğunda klasik bir gün sofrası oluşur.

## Saklama

Patates salatası buzdolabında kapalı kapta bir gün saklanabilir. Yeşillikleri servise yakın eklemek tazeliği korur.

${NOT_TARIF}`,
    faq: [
      { q: "Patates salatası için patates nasıl haşlanır?", a: "Kabuklu olarak, soğuk suda haşlamaya başlamak patateslerin dağılmasını önler." },
      { q: "Patates salatasına sos ne zaman eklenir?", a: "Patatesler ılıkken eklenen sos daha iyi emilir ve lezzeti artırır." },
      { q: "Patates salatası önceden yapılabilir mi?", a: "Bir gün önceden hazırlanabilir. Yeşillikleri servise yakın eklemek tazeliğini korur." },
    ],
    services: MUTFAK,
    related: ["kisir-tarifi", "mercimek-koftesi-tarifi", "kina-gecesi-menusu", "yemeksiz-dugun-ikramlari"],
  },
];
