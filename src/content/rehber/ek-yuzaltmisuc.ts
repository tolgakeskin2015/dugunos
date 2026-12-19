import type { Guide } from "./types";

/** 163. dalga: ev yapımı içecekler — ayran, hoşaf, çay demleme, bitki çayları, buzlu kahve, buzlu çay, smoothie, sıcak çikolata, menengiç, nane limon, aromalı su, elma tarçın. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISUC: Guide[] = [
  {
    slug: "ayran-tarifi",
    title: "Ayran Tarifi: Evde Köpüklü Yayık Ayranı",
    metaTitle: "Ayran Tarifi: Evde Köpüklü Ayran Nasıl Yapılır?",
    description: "Evde köpüklü ayran nasıl yapılır? Yoğurt ve su oranı, tuz ayarı, blender ya da çırpma teliyle köpürtme, naneli ve sade seçenekler, servis önerileri.",
    audience: "cift",
    keywords: ["ayran tarifi", "köpüklü ayran", "evde ayran", "yayık ayranı", "naneli ayran"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sofraların milli içeceği: evde bol köpüklü ayran.",
    body: `Ayran, Türk sofralarının en sevilen içeceğidir. Kebabın, mantının, böreğin ve pilavın yanında serinletici bir eşlikçi olur. Evde birkaç dakikada, yalnızca yoğurt, su ve tuzla hazırlanır. Köpüğünü artırmanın birkaç basit püf noktası, ev ayranını yayık ayranına yaklaştırır.

## Malzemeler (4 bardak)

- 2 su bardağı yoğurt
- 2 su bardağı soğuk su
- Yarım çay kaşığı tuz
- İsteğe göre birkaç yaprak taze nane ya da kuru nane
- Buz

## Oran

Klasik ayranda yoğurt ve su genellikle eşit oranda kullanılır. Daha koyu bir ayran isterseniz yoğurdu, daha hafif bir ayran isterseniz suyu artırabilirsiniz. Tam yağlı yoğurt daha kremsi ve köpüklü bir ayran verir. Süzme yoğurt kullanıyorsanız su miktarını artırmanız gerekir.

## Köpürtme

1. Yoğurdu bir kaba ya da blendera alın ve tuzu ekleyin.
2. Suyun bir kısmını ekleyip yoğurdu pürüzsüz olana kadar çırpın.
3. Kalan suyu ekleyin.
4. Blenderda yüksek hızda birkaç saniye ya da çırpma teliyle güçlüce çırpın.

Suyun buz gibi soğuk olması köpüğün daha uzun süre kalmasını sağlar. Blender yoksa kapaklı bir şişe ya da kavanozda güçlüce çalkalamak da işe yarar.

## Naneli ayran

Blendera birkaç yaprak taze nane ekleyerek çekmek ayrana ferah bir aroma verir. Kuru nane kullanıyorsanız servis sırasında üzerine bir tutam serpebilirsiniz. Bazı bölgelerde ayrana biraz salatalık rendesi de eklenir.

## Servis

Ayranı köpüğü ile birlikte bardaklara ya da bakır taslara dökün ve hemen servis edin. Köpük zamanla söner; servisten hemen önce çırpmak en iyisidir. Kalabalık davetlerde sürahide hazırlayıp her servis öncesi kısa süre çırpabilirsiniz.

## Yaz düğünleri ve davetler

Ayran, özellikle yaz düğünlerinde ve kır davetlerinde en çok tercih edilen içeceklerdendir. Kalabalık organizasyonlarda soğuk zincirin korunması ve sürahilerin sık yenilenmesi önemlidir. İçecek menüsünü catering firmanızla birlikte planlayın.

${NOT_TARIF}`,
    faq: [
      { q: "Ayran neden köpürmez?", a: "Su ılık olduğunda ya da yeterince çırpılmadığında köpük oluşmaz. Buz gibi su ve güçlü çırpma köpüğü artırır." },
      { q: "Ayran kaç gün saklanır?", a: "Ev ayranı buzdolabında bir gün içinde tüketilmelidir." },
      { q: "Ayrana tuz konur mu?", a: "Geleneksel ayranda az tuz kullanılır. Damak zevkinize göre ayarlayabilir ya da hiç eklemeyebilirsiniz." },
    ],
    services: MUTFAK,
    related: ["dugun-icecek-menusu", "yaz-dugunu-ikramlari", "manti-tarifi"],
  },
  {
    slug: "kuru-meyve-hosafi-tarifi",
    title: "Hoşaf Tarifi: Kuru Kayısı, Erik ve Üzüm Hoşafı",
    metaTitle: "Hoşaf Tarifi: Kuru Meyve Hoşafı ve Komposto Nasıl Yapılır?",
    description: "Kuru meyve hoşafı nasıl yapılır? Kuru kayısı, erik, üzüm ve inciri ıslatma, şeker ayarı, karanfil ve tarçınla aromalandırma, pilav yanında soğuk servis.",
    audience: "cift",
    keywords: ["hoşaf tarifi", "kuru meyve hoşafı", "kayısı hoşafı", "komposto tarifi", "pilav yanı içecek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Pilavın yanında serin bir eşlikçi: kuru meyve hoşafı.",
    body: `Hoşaf, kuru meyvelerin şekerli suda pişirilmesiyle hazırlanan, pilavın ve etli yemeklerin yanında soğuk olarak içilen geleneksel bir içecektir. Ramazan iftarlarında, bayram sofralarında ve düğün yemeklerinde sıkça yer alır. Taze meyvelerle yapılan versiyonuna ise komposto denir.

## Malzemeler (6 kişilik)

- 1 su bardağı kuru kayısı
- 1 su bardağı kuru erik
- Yarım su bardağı kuru üzüm
- 4-5 kuru incir (isteğe bağlı)
- Yarım su bardağı toz şeker (meyvelerin tatlılığına göre)
- 6 su bardağı su
- 3-4 karanfil
- 1 çubuk tarçın
- Birkaç dilim limon ya da portakal kabuğu

## Meyveleri hazırlama

Kuru meyveleri yıkayın ve büyük olanları ikiye bölün. Meyveleri birkaç saat ya da bir gece suda ıslatmak, pişerken daha yumuşak ve dolgun olmalarını sağlar. Islatma suyunu atmayın; hoşafın suyu olarak kullanabilirsiniz.

## Pişirme

1. Meyveleri ıslatma suyuyla birlikte tencereye alın ve gerekirse su tamamlayın.
2. Şeker, karanfil, tarçın ve limon kabuğunu ekleyin.
3. Kaynamaya başladıktan sonra ocağı kısın ve meyveler yumuşayana kadar birkaç dakika pişirin.
4. Meyvelerin dağılmaması için uzun süre kaynatmayın.

## Soğutma

Hoşafı tencerede soğumaya bırakın, ardından karanfil ve tarçını çıkarın. Buzdolabında birkaç saat soğutun. Hoşaf, bir gece dinlendiğinde meyvelerin aroması suya daha iyi geçer.

## Taze meyve kompostosu

Yaz aylarında vişne, çilek, ayva, elma ya da armut gibi taze meyvelerle komposto yapabilirsiniz. Taze meyveler kuru meyvelerden daha kısa sürede pişer; kısa kaynatıp hemen ocaktan alın. Ayva ve elma kompostosu, karanfil ve tarçınla çok uyumludur.

## Servis

Hoşafı kâselerde ya da bardaklarda, meyveleriyle birlikte soğuk olarak servis edin. Pilavın yanında, etli yemeklerden sonra ya da iftar sofrasında ferahlatıcı bir içecek olarak sunun.

${NOT_TARIF}`,
    faq: [
      { q: "Hoşaf ile komposto farkı nedir?", a: "Hoşaf genellikle kuru meyvelerle, komposto ise taze meyvelerle yapılır." },
      { q: "Hoşafa şeker eklemek şart mı?", a: "Kuru meyveler zaten tatlı olduğu için şeker azaltılabilir ya da hiç kullanılmayabilir." },
      { q: "Hoşaf kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["dugun-pilavi-tarifi", "ramazanda-dugun", "asure-tarifi"],
  },
  {
    slug: "cay-nasil-demlenir",
    title: "Çay Nasıl Demlenir? Evde Tavşan Kanı Çay Rehberi",
    metaTitle: "Çay Nasıl Demlenir? Demlik, Oran ve Süre Rehberi",
    description: "Evde tavşan kanı çay nasıl demlenir? Demlik seçimi, çay ve su oranı, demleme süresi, suyun sertliği, bekleyen çay sorunu ve servis için ipuçları.",
    audience: "cift",
    keywords: ["çay nasıl demlenir", "tavşan kanı çay", "çay demleme", "demlik çay", "türk çayı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Misafirlerinize sunacağınız ilk çayın kusursuz olması için demleme rehberi.",
    body: `Türk evlerinde misafire ilk ikram edilen şey çoğu zaman bir bardak çaydır. Tavşan kanı renginde, ne çok açık ne çok demli bir çay, ev sahipliğinin ilk izlenimidir. Yeni evli çiftler için çay demlemeyi doğru öğrenmek, her gün ve her misafirde işe yarayacak küçük ama önemli bir beceridir.

## Malzemeler (6-8 bardak)

- Çaydanlık ve demlik
- 3-4 yemek kaşığı siyah çay (demliğin büyüklüğüne göre)
- Taze su

## Demlik seçimi

Porselen ya da paslanmaz çelik demlikler ısıyı dengeli tutar. Alt kısımdaki çaydanlıkta su kaynarken üstteki demlik buharla ısınır; bu, çayın yavaş ve dengeli demlenmesini sağlar. Demliğin temiz ve kokusuz olması önemlidir; deterjan kalıntısı çayın tadını bozar.

## Su

Taze ve soğuk suyla başlayın. Daha önce kaynamış ve bekleyen su, oksijenini kaybettiği için çayın tadını düzleştirir. Suyunuz çok sertse filtrelenmiş su kullanmak daha berrak bir çay verir. Çaydanlıktaki kireç de tadı etkiler; düzenli temizlemeyi unutmayın.

## Demleme

1. Çaydanlığa su koyup ocağa yerleştirin, demliği üzerine oturtun.
2. Kuru çayı demliğe koyun; demlik ısınırken çay hafifçe ısınır ve aroması açılır.
3. Su kaynayınca bir miktar kaynar suyu demliğe dökün; çayın yarısını geçecek kadar yeterlidir.
4. Çaydanlığa su ekleyip ocağı kısın ve demliği tekrar üzerine oturtun.
5. Çayı kısık ateşte demlenmeye bırakın. Demlenme süresi çayın türüne göre değişir; genellikle on beş dakika civarı yeterlidir.
6. Yapraklar demliğin dibine çöktüğünde çay hazırdır.

## Servis

İnce belli bardağa önce demlikten istenen kadar çay, ardından çaydanlıktan sıcak su ekleyin. Tavşan kanı, açık kırmızımsı bir renktir. Misafirlerinize açık mı demli mi istediklerini sormak nazik bir alışkanlıktır.

## Bekleyen çay

Demlenen çay bir saatten fazla beklediğinde acılaşır ve rengi koyulaşır. Kalabalık misafirlerde çayı tazelemek için demliği boşaltıp yeniden demleyin. Bekleyen çayı kaynatmak tadını daha da bozar.

${NOT_TARIF}`,
    faq: [
      { q: "Çay kaç dakika demlenir?", a: "Çayın türüne göre değişir. Genellikle kısık ateşte on beş dakika civarı yeterlidir." },
      { q: "Çay neden acı olur?", a: "Uzun süre beklemek, fazla demlemek ya da kaynatmak çayın acılaşmasına neden olur." },
      { q: "Çay neden bulanık olur?", a: "Sert su ve kireçli çaydanlık bulanıklığa neden olabilir. Filtrelenmiş su ve temiz çaydanlık kullanın." },
    ],
    services: MUTFAK,
    related: ["cay-ve-kahve-takimi-secimi", "caydanlik-ve-kettle-kireci-temizleme", "turk-kahvesi-nasil-pisirilir"],
  },
  {
    slug: "bitki-caylari-nasil-hazirlanir",
    title: "Bitki Çayları Nasıl Hazırlanır? Ihlamur, Adaçayı ve Fazlası",
    metaTitle: "Bitki Çayı Nasıl Demlenir? Ihlamur, Adaçayı, Nane Limon",
    description: "Ihlamur, adaçayı, kuşburnu, papatya ve rezene gibi bitki çayları nasıl hazırlanır? Demleme süreleri, kaynatma ve demleme farkı, saklama ve dikkat edilecekler.",
    audience: "cift",
    keywords: ["bitki çayı nasıl yapılır", "ıhlamur nasıl demlenir", "adaçayı demleme", "kuşburnu çayı", "kış çayları"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış akşamlarının sıcak eşlikçileri: doğru demlenmiş bitki çayları.",
    body: `Kış akşamlarında bir fincan sıcak bitki çayı, evin en sevilen ritüellerinden biri olabilir. Ihlamur, adaçayı, kuşburnu ve papatya gibi bitkiler doğru hazırlandığında hem aromalarını hem renklerini en güzel şekilde verir. Her bitkinin demleme şekli farklıdır; kaynatmak bazılarının tadını bozarken bazıları için gereklidir.

## Malzemeler (2 fincan)

- İstediğiniz kuru bitki (ıhlamur, adaçayı, papatya, kuşburnu, rezene, nane)
- 2 su bardağı su
- İsteğe göre bal ve limon

## Demleme ve kaynatma farkı

Yapraklı ve çiçekli bitkiler, yani ıhlamur, adaçayı, papatya ve nane, genellikle kaynamış suyla demlenir. Kaynatmak aromatik yağlarının uçmasına ve tadın acılaşmasına neden olabilir. Kuşburnu gibi sert meyve ve kabuklar ise kısa süre kaynatıldığında aromasını daha iyi verir.

## Ihlamur

Bir fincan için bir iki yemek kaşığı ıhlamuru demliğe ya da kupaya koyun. Üzerine kaynamış ve birkaç saniye dinlenmiş su dökün. Ağzını kapatarak birkaç dakika demlendirin ve süzün. Bal ve bir dilim limonla servis edin.

**Adaçayı:** Birkaç yaprak adaçayını kaynamış suyla demleyin. Adaçayı güçlü bir aromaya sahiptir; az miktar yeterlidir ve uzun demlemek acılaştırabilir.

## Kuşburnu ve rezene

Kuşburnunu hafifçe ezip suyla birlikte kısa süre kaynatın, ardından ocaktan alıp demlenmeye bırakın. Kırmızı rengi ve ekşimsi tadıyla kış akşamlarına çok yakışır.

**Rezene ve papatya:** Kaynamış suyla birkaç dakika demlemek yeterlidir. Papatya, hafif ve yumuşak bir tat verir.

## Saklama

Kuru bitkileri hava almayan kavanozlarda, ışıktan ve nemden uzak bir yerde saklayın. Zamanla aromaları azalır; büyük miktarlarda almak yerine ihtiyacınız kadarını tazeleyerek kullanmak daha iyidir.

## Dikkat edilmesi gerekenler

Bitki çayları her bünyeye uygun olmayabilir. Hamilelik, emzirme dönemi, kronik bir rahatsızlık ya da düzenli ilaç kullanımı varsa bitki çaylarını düzenli tüketmeden önce mutlaka doktorunuza ya da eczacınıza danışın. Bitki çayları bir tedavi yöntemi değildir. Güvenilir kaynaklardan, ambalajlı ve etiketli ürünler tercih edin.

${NOT_TARIF}`,
    faq: [
      { q: "Ihlamur kaynatılır mı?", a: "Genellikle kaynatılmaz, kaynamış suyla demlenir. Kaynatmak aromasını azaltabilir." },
      { q: "Bitki çayı ne kadar demlenir?", a: "Çoğu bitki için birkaç dakika yeterlidir. Uzun demlemek bazı bitkilerde acılaşmaya neden olur." },
      { q: "Bitki çayları herkese uygun mu?", a: "Her bünyeye uygun olmayabilir. Hamilelik, emzirme ya da ilaç kullanımı varsa doktorunuza danışın." },
    ],
    services: MUTFAK,
    related: ["nane-limon-tarifi", "cay-nasil-demlenir", "yeni-ev-ecza-dolabi"],
  },
  {
    slug: "buzlu-kahve-tarifi",
    title: "Buzlu Kahve Tarifi: Evde Soğuk Kahve ve Cold Brew",
    metaTitle: "Buzlu Kahve Tarifi: Evde Iced Latte ve Cold Brew",
    description: "Evde buzlu kahve nasıl yapılır? Filtre kahve ya da granül kahveyle iced latte, soğuk demleme cold brew, tatlandırma, süt seçenekleri ve buz küpü ipuçları.",
    audience: "cift",
    keywords: ["buzlu kahve tarifi", "evde iced latte", "cold brew nasıl yapılır", "soğuk kahve", "yaz içecekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kafeye gitmeden evde buzlu kahve ve soğuk demleme.",
    body: `Yaz aylarında buzlu kahve, sıcak kahvenin yerini alan en sevilen içeceklerden biridir. Evde kafe tadında buzlu kahve hazırlamak için pahalı makinelere gerek yoktur. Granül kahve, filtre kahve ya da soğuk demleme yöntemiyle kendi buzlu kahvenizi dakikalar içinde hazırlayabilirsiniz.

## Malzemeler (2 bardak)

- 2 tatlı kaşığı granül kahve ya da 1 su bardağı demlenmiş sert filtre kahve
- Yarım su bardağı sıcak su (granül kahve için)
- 1,5 su bardağı soğuk süt
- Bol buz
- İsteğe göre şeker, bal ya da şurup

## Granül kahveyle iced latte

Granül kahveyi az miktarda sıcak suda eritin ve tatlandırıcıyı ekleyin. Bardağı buzla doldurun, üzerine soğuk sütü dökün ve son olarak kahveyi ekleyin. Katmanlı görünüm için kahveyi yavaşça dökebilirsiniz. Servis öncesi karıştırın.

## Filtre kahveyle

Sert demlenmiş filtre kahveyi oda sıcaklığına kadar soğutun, ardından buzdolabında bekletin. Sıcak kahveyi doğrudan buza dökmek buzu hızla eritir ve kahveyi sulandırır. Soğuyan kahveyi buzlu bardağa döküp isteğe göre süt ekleyin.

## Cold brew: Soğuk demleme

1. İri çekilmiş kahveyi bir kavanoza koyun.
2. Kahvenin birkaç katı soğuk su ekleyip karıştırın.
3. Kavanozun kapağını kapatıp buzdolabında on iki ila on sekiz saat bekletin.
4. Kahveyi ince bir süzgeç ya da filtre kâğıdından süzün.

Cold brew daha yumuşak, az asitli bir tada sahiptir. Elde edilen yoğun kahveyi suyla ya da sütle seyrelterek kullanabilirsiniz. Buzdolabında birkaç gün saklanabilir.

## Kahve buz küpü

Artan kahveyi buz kalıplarına döküp dondurun. Buzlu kahvede normal buz yerine kahve buzu kullanmak, buz eridikçe kahvenin sulanmasını önler. Bu basit hile, özellikle sıcak günlerde fark yaratır.

## Tatlandırma ve varyasyonlar

- Şeker soğuk içecekte zor erir; şeker şurubu ya da bal kullanmak daha pratiktir.
- Bir tutam tarçın ya da vanilya aroması farklı bir tat katar.
- Süt yerine bitkisel sütler de kullanılabilir.
- Bir top vanilyalı dondurma ekleyerek bir tür kahveli dondurma tatlısı hazırlayabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Buzlu kahve neden sulanır?", a: "Sıcak kahvenin doğrudan buza dökülmesi buzu eritir. Kahveyi önceden soğutmak ya da kahve buzu kullanmak sulanmayı önler." },
      { q: "Cold brew ne kadar bekletilir?", a: "Genellikle buzdolabında on iki ila on sekiz saat bekletilir." },
      { q: "Buzlu kahve için hangi kahve kullanılır?", a: "Granül, filtre ya da espresso kullanılabilir. Cold brew için iri çekilmiş kahve önerilir." },
    ],
    services: MUTFAK,
    related: ["evde-kahve-kosesi", "kahve-makinesi-secimi", "ev-yapimi-buzlu-cay-tarifi"],
  },
  {
    slug: "ev-yapimi-buzlu-cay-tarifi",
    title: "Ev Yapımı Buzlu Çay Tarifi: Şeftalili ve Limonlu",
    metaTitle: "Ev Yapımı Buzlu Çay: Şeftalili, Limonlu, Naneli Tarif",
    description: "Evde buzlu çay nasıl yapılır? Siyah ya da yeşil çay demleme, soğutma, şeftali, limon ve nane ile aromalandırma, şeker şurubu ve bulanıklığı önleme.",
    audience: "cift",
    keywords: ["ev yapımı buzlu çay", "şeftalili buzlu çay", "limonlu buzlu çay", "soğuk çay tarifi", "yaz içecekleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hazır içeceklerden çok daha taze: ev yapımı şeftalili buzlu çay.",
    body: `Ev yapımı buzlu çay, hazır şişelenmiş içeceklerden çok daha taze ve şeker miktarını kendiniz ayarlayabildiğiniz ferahlatıcı bir yaz içeceğidir. Siyah ya da yeşil çayla, şeftali, limon ve naneyle aromalandırılarak hazırlanır. Sürahide hazırlayıp buzdolabında saklayarak gün boyu tüketebilirsiniz.

## Malzemeler (1 sürahi)

- 4 su bardağı su
- 3 tatlı kaşığı siyah çay ya da 3 poşet yeşil çay
- 2 olgun şeftali
- 1 limon
- Birkaç dal taze nane
- Yarım su bardağı şeker ya da bal (damak tadına göre)
- Bol buz

## Çayı demleme

Suyun yarısını kaynatıp çayın üzerine dökün. Siyah çayı birkaç dakika, yeşil çayı ise daha kısa süre ve kaynamış suyu biraz bekletip dökerek demleyin. Fazla demlemek çayı acılaştırır; buzlu çayda hafif bir demleme yeterlidir. Çayı süzün.

## Tatlandırma

Şekeri ya da balı çay henüz sıcakken ekleyip eritin. Soğuk içecekte şeker zor çözüldüğü için bu adım önemlidir. Daha az şekerli bir buzlu çay isterseniz miktarı azaltabilir ya da meyvelerin doğal tatlılığına güvenebilirsiniz.

## Aromalandırma

1. Şeftalileri dilimleyin ve bir kısmını çatalla hafifçe ezin.
2. Limonu dilimleyin.
3. Sıcak çayı kalan soğuk suyla seyreltin.
4. Şeftali, limon ve nane yapraklarını çayın içine ekleyin.
5. Sürahiyi buzdolabında en az bir iki saat bekletin; meyvelerin aroması çaya geçsin.

## Bulanıklığı önlemek

Sıcak çayın aniden buzdolabına konulması ya da çok demli olması buzlu çayın bulanıklaşmasına neden olabilir. Çayı önce oda sıcaklığına kadar soğutup sonra buzdolabına almak berrak bir görünüm sağlar. Bulanıklık tadı etkilemez ama görüntüyü bozar.

## Servis

Bardakları buzla doldurun, buzlu çayı dökün ve birer dilim limon ile nane yaprağıyla süsleyin. Yaz davetlerinde ve bahçe toplantılarında sürahide sunmak şık bir görünüm sağlar. Buzdolabında bir iki gün içinde tüketin.

${NOT_TARIF}`,
    faq: [
      { q: "Buzlu çay neden bulanıklaşır?", a: "Sıcak çayın aniden soğutulması ve fazla demleme bulanıklığa neden olabilir." },
      { q: "Yeşil çayla buzlu çay olur mu?", a: "Evet. Yeşil çay daha hafif ve ferah bir buzlu çay verir." },
      { q: "Buzlu çay kaç gün saklanır?", a: "Buzdolabında kapalı sürahide bir iki gün içinde tüketilmesi önerilir." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-limonata-tarifi", "buzlu-kahve-tarifi", "yaz-dugunu-ikramlari"],
  },
  {
    slug: "meyveli-smoothie-tarifi",
    title: "Meyveli Smoothie Tarifi: Kahvaltı İçin 5 Pratik Karışım",
    metaTitle: "Smoothie Tarifi: Muzlu, Çilekli, Yeşil Smoothie Önerileri",
    description: "Evde smoothie nasıl yapılır? Muzlu yulaflı, çilekli yoğurtlu, orman meyveli, yeşil ve tropik smoothie tarifleri, kıvam ayarı ve dondurulmuş meyve kullanımı.",
    audience: "cift",
    keywords: ["smoothie tarifi", "meyveli smoothie", "muzlu smoothie", "kahvaltılık smoothie", "yeşil smoothie"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yoğun sabahlar için blenderda iki dakikada hazırlanan smoothie'ler.",
    body: `Smoothie, meyve, süt ya da yoğurdun blenderda çekilmesiyle hazırlanan, kıvamlı ve pratik bir içecektir. Yoğun iş sabahlarında hızlı bir kahvaltı, spor sonrası bir ara öğün ya da sıcak yaz günlerinde serinletici bir ikram olabilir. Elinizdeki meyvelere göre sonsuz kombinasyon oluşturabilirsiniz.

## Malzemeler (her tarif 2 bardak)

- Muz, çilek, orman meyveleri, ananas, mango gibi taze ya da dondurulmuş meyveler
- Süt, yoğurt ya da bitkisel süt
- Yulaf ezmesi
- Bal
- Ispanak ya da yeşil yapraklar
- Buz

## Temel formül

İyi bir smoothie için bir ölçü sıvı, bir iki ölçü meyve ve isteğe göre kıvam verici bir malzeme yeterlidir. Muz ve yoğurt kremsi bir kıvam sağlar. Dondurulmuş meyve kullanmak buza gerek bırakmadan soğuk ve yoğun bir içecek verir. Blenderı önce sıvıyla, sonra meyvelerle doldurmak bıçakların rahat dönmesini sağlar.

## 1. Muzlu yulaflı

1 muz, 1 su bardağı süt, 2 yemek kaşığı yulaf ezmesi, 1 tatlı kaşığı bal ve bir tutam tarçın. Doyurucu bir kahvaltı alternatifidir.

**2. Çilekli yoğurtlu:** 1 su bardağı çilek, yarım su bardağı yoğurt, yarım su bardağı süt ve 1 tatlı kaşığı bal. Hafif ve ferahtır.

## 3. Orman meyveli

1 su bardağı dondurulmuş orman meyvesi, 1 muz, 1 su bardağı süt ya da yoğurt. Koyu rengi ve ekşimsi tadıyla öne çıkar.

**4. Yeşil smoothie:** Bir avuç ıspanak, 1 muz, 1 yeşil elma, yarım su bardağı su ya da süt ve birkaç dal nane. Ispanağın tadı muz ve elmayla neredeyse hissedilmez.

**5. Tropik:** Yarım su bardağı ananas, yarım mango, 1 su bardağı süt ya da Hindistan cevizi sütü. Yaz günleri için idealdir.

## Kıvam ayarı

Smoothie çok koyu olursa biraz daha sıvı, çok sulu olursa biraz daha meyve ya da yulaf ekleyin. Olgun muzları soyup dilimleyerek dondurmak, smoothie'lerde dondurma gibi bir kıvam sağlar ve muzların israf olmasını önler.

## Servis ve dikkat

Smoothie'yi hazırladıktan hemen sonra içmek en iyisidir; bekledikçe ayrışabilir ve rengi değişebilir. Kahvaltı yerine düzenli olarak tüketecekseniz dengeli bir beslenme için protein ve lif kaynaklarını da eklemeyi unutmayın. Özel bir beslenme planınız varsa diyetisyeninize danışın.

${NOT_TARIF}`,
    faq: [
      { q: "Smoothie için dondurulmuş meyve kullanılır mı?", a: "Evet. Dondurulmuş meyve buza gerek bırakmadan soğuk ve kıvamlı bir içecek sağlar." },
      { q: "Smoothie bekletilebilir mi?", a: "Hemen içilmesi önerilir. Bekledikçe ayrışabilir ve tazeliğini kaybeder." },
      { q: "Smoothie kahvaltı yerine geçer mi?", a: "Yulaf, yoğurt gibi malzemelerle doyurucu hâle getirilebilir. Dengeli beslenme için çeşitli besin gruplarını içermesi önemlidir." },
    ],
    services: MUTFAK,
    related: ["dugun-oncesi-beslenme", "buzlu-kahve-tarifi", "kucuk-ev-aletleri-listesi"],
  },
  {
    slug: "sicak-cikolata-tarifi",
    title: "Sıcak Çikolata Tarifi: Evde Yoğun ve Kremsi",
    metaTitle: "Sıcak Çikolata Tarifi: Evde Kafe Usulü Yoğun Kıvam",
    description: "Evde sıcak çikolata nasıl yapılır? Bitter çikolata ve kakaolu iki versiyon, kıvam için nişasta, süt seçimi, tarçın ve marşmelov ile servis önerileri.",
    audience: "cift",
    keywords: ["sıcak çikolata tarifi", "evde sıcak çikolata", "kakaolu sıcak içecek", "kış içecekleri", "kafe usulü sıcak çikolata"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kış akşamlarında battaniye altında yoğun ve kremsi sıcak çikolata.",
    body: `Sıcak çikolata, soğuk kış akşamlarının en keyifli içeceklerinden biridir. Evde hazırlanan sıcak çikolata, hazır toz karışımlardan çok daha yoğun ve lezzetlidir. Bitter çikolatayla kafe tadında kremsi bir versiyon, kakao ile ise daha hafif ve pratik bir versiyon hazırlayabilirsiniz.

## Malzemeler (2 kupa)

- 2 su bardağı süt
- Yarım su bardağı doğranmış bitter ya da sütlü çikolata (yoğun versiyon için)
- 2 yemek kaşığı kakao ve 2 yemek kaşığı şeker (kakaolu versiyon için)
- 1 tatlı kaşığı nişasta (isteğe bağlı, kıvam için)
- Bir tutam tuz
- İsteğe göre tarçın, vanilya
- Servis için krem şanti ya da marşmelov

## Çikolatalı yoğun versiyon

1. Sütü tencereye alıp kısık ateşte ısıtın; kaynatmayın.
2. Süt ısınınca doğranmış çikolatayı ekleyin ve sürekli karıştırarak eritin.
3. Bir tutam tuz ekleyin; tuz çikolatanın tadını belirginleştirir.
4. Daha koyu bir kıvam isterseniz nişastayı biraz soğuk sütle açıp ekleyin ve birkaç dakika karıştırarak pişirin.

## Kakaolu pratik versiyon

Kakao, şeker ve nişastayı bir kapta karıştırın. Az miktarda soğuk sütle pürüzsüz bir macun elde edin. Kalan sütü ısıtıp macunu ekleyin ve sürekli çırparak kıvam alana kadar pişirin. Bu versiyon daha hafiftir ve topaklanmaması için kakaoyu önceden açmak önemlidir.

## Aroma eklemek

Bir tutam tarçın, birkaç damla vanilya ya da bir parça portakal kabuğu sıcak çikolataya farklı bir karakter katar. Acı sevenler için bir tutam acı biber ekleyerek baharatlı bir versiyon da deneyebilirsiniz.

## Servis

Sıcak çikolatayı kupalara dökün, üzerine krem şanti ya da marşmelov ekleyin ve rendelenmiş çikolata ya da tarçın serpin. Yanına un kurabiyesi ya da brownie çok yakışır. Kış akşamlarında film izlerken ya da kış düğünlerinde sıcak içecek köşesinde sunabilirsiniz.

## Püf noktaları

- Sütü kaynatmamak çikolatanın yanmasını ve sütün kaymak bağlamasını önler.
- Kaliteli bitter çikolata yoğun bir lezzet sağlar.
- Bitkisel sütlerle de hazırlanabilir; kıvam biraz daha hafif olur.

${NOT_TARIF}`,
    faq: [
      { q: "Sıcak çikolata neden topaklanır?", a: "Kakao doğrudan sıcak süte eklendiğinde topaklanır. Önce az soğuk sütle macun hâline getirin." },
      { q: "Sıcak çikolata nasıl koyulaşır?", a: "Az miktarda nişasta eklemek ya da çikolata miktarını artırmak kıvamı koyulaştırır." },
      { q: "Sıcak çikolatada hangi çikolata kullanılır?", a: "Bitter çikolata yoğun, sütlü çikolata daha tatlı ve yumuşak bir tat verir." },
    ],
    services: MUTFAK,
    related: ["salep-tarifi", "kis-dugunu-ikramlari", "brownie-tarifi"],
  },
  {
    slug: "menengic-kahvesi-nasil-yapilir",
    title: "Menengiç Kahvesi Nasıl Yapılır? Sütlü Güneydoğu Kahvesi",
    metaTitle: "Menengiç Kahvesi Nasıl Yapılır? Cezvede Sütlü Tarif",
    description: "Menengiç kahvesi nasıl yapılır? Menengiç ezmesini sütle cezvede pişirme, kıvam ve köpük, şeker ayarı, kafeinsiz bir alternatif olarak servis önerileri.",
    audience: "cift",
    keywords: ["menengiç kahvesi nasıl yapılır", "menengiç kahvesi tarifi", "sütlü menengiç", "güneydoğu kahvesi", "kafeinsiz kahve alternatifi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yabani fıstığın kavrulmasından gelen, sütlü ve kremsi menengiç kahvesi.",
    body: `Menengiç kahvesi, yabani fıstık olarak da bilinen menengiç ağacının meyvelerinin kavrulup ezilmesiyle elde edilen bir içecektir. Aslında bir kahve türü değildir ve kahve çekirdeği içermez; ancak cezvede kahve gibi pişirilir. Kendine özgü fıstıksı aroması ve kremsi dokusuyla Güneydoğu Anadolu'nun sevilen içeceklerindendir.

## Malzemeler (2 fincan)

- 2 tatlı kaşığı menengiç ezmesi ya da toz menengiç
- 2 fincan süt
- Şeker (isteğe göre)

## Menengiç ezmesi ve tozu

Menengiç genellikle yağlı bir ezme ya da toz olarak satılır. Ezme formu daha yaygındır ve daha yoğun bir aroma verir. Aktarlarda, yöresel ürün satan dükkânlarda ve bazı marketlerde bulunabilir. Kapalı kavanozda, serin bir yerde saklanmalıdır.

## Hazırlama

1. Cezveye menengiç ezmesini ve isteğe göre şekeri koyun.
2. Önce az miktarda sütü ekleyip ezmeyi pürüzsüz bir hâle gelene kadar karıştırın. Bu, topaklanmayı önler.
3. Kalan sütü ekleyin.
4. Cezveyi kısık ateşe alın ve ara ara karıştırarak ısıtın.
5. Köpürmeye başladığında köpüğü fincanlara paylaştırın ve cezveyi tekrar ocağa alın.
6. Bir kez daha kabardığında fincanlara dökün.

## Kıvam ve tat

Menengiç kahvesi Türk kahvesinden daha kremsi ve hafif tatlımsıdır. Yoğun bir tat isterseniz ezme miktarını artırabilirsiniz. Su ile de hazırlanabilir ama süt, menengiçin aromasını en iyi taşıyan sıvıdır.

## Servis

Menengiç kahvesini kahve fincanlarında, yanında bir bardak su ve lokum ya da kurabiyeyle servis edin. Kahve çekirdeği içermediği için Türk kahvesine göre farklı bir alternatif arayan misafirleriniz için iyi bir seçenektir. Kafein içeriğiyle ilgili hassasiyeti olanlar ürün etiketini kontrol etmelidir.

## Misafir ikramı

Kız isteme, nişan ya da ev ziyaretlerinde Türk kahvesinin yanında menengiç kahvesi de sunmak, ikramınıza yöresel bir dokunuş katar. Özellikle Güneydoğu kökenli aileleri ağırlarken bu jest çok takdir edilir.

${NOT_TARIF}`,
    faq: [
      { q: "Menengiç kahvesinde kahve var mı?", a: "Hayır. Kavrulmuş menengiç meyvesinden yapılır, kahve çekirdeği içermez." },
      { q: "Menengiç kahvesi suyla yapılır mı?", a: "Yapılabilir ama sütle hazırlanan versiyonu daha kremsi ve yaygındır." },
      { q: "Menengiç ezmesi nasıl saklanır?", a: "Kapalı kavanozda, serin ve kuru bir yerde saklanmalıdır." },
    ],
    services: MUTFAK,
    related: ["turk-kahvesi-nasil-pisirilir", "kiz-istemede-ikram", "evde-kahve-kosesi"],
  },
  {
    slug: "nane-limon-tarifi",
    title: "Nane Limon Tarifi: Kış Akşamları İçin Sıcak İçecek",
    metaTitle: "Nane Limon Nasıl Yapılır? Ballı ve Zencefilli Tarif",
    description: "Nane limon nasıl yapılır? Kuru ya da taze nane demleme, limon ve bal ekleme zamanı, zencefil ve tarçınlı versiyon, servis ve dikkat edilecekler.",
    audience: "cift",
    keywords: ["nane limon tarifi", "ballı nane limon", "zencefilli nane limon", "kış içeceği", "sıcak bitki çayı"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Soğuk kış akşamlarında içi ısıtan ballı nane limon.",
    body: `Nane limon, soğuk kış akşamlarında ve üşüttüğünüzü hissettiğiniz günlerde Türk evlerinde ilk akla gelen sıcak içeceklerden biridir. Hazırlaması çok kolaydır ve evde her zaman bulunan malzemelerle yapılır. Bal ve zencefil ekleyerek daha zengin bir versiyon da hazırlayabilirsiniz.

## Malzemeler (2 kupa)

- 2 su bardağı su
- 1 yemek kaşığı kuru nane ya da bir avuç taze nane yaprağı
- Yarım limonun suyu ve birkaç dilim limon
- 1-2 tatlı kaşığı bal
- İsteğe göre birkaç dilim taze zencefil ve 1 çubuk tarçın

## Demleme

Suyu kaynatın. Kuru nane kullanıyorsanız kaynayan suya ekleyip ocağı kapatın ve kapağı kapalı birkaç dakika demlenmeye bırakın. Taze nane kullanıyorsanız yaprakları kupaya koyup üzerine kaynamış su dökün. Naneyi uzun süre kaynatmak aromasını azaltabilir.

## Zencefilli ve tarçınlı versiyon

Zencefil dilimlerini ve tarçın çubuğunu suyla birlikte birkaç dakika kaynatın, ardından naneyi ekleyip ocağı kapatın. Zencefil içeceğe hafif yakıcı, ısıtan bir tat verir. Tarçın ise tatlımsı bir aroma katar.

## Limon ve bal

Demlenen içeceği süzüp kupalara paylaştırın. Limon suyunu ve balı içecek biraz ılındıktan sonra ekleyin. Çok sıcak suya eklenen bal ve limon aromalarını kaybedebilir. Kupaya birer dilim limon bırakmak görünümü güzelleştirir.

## Servis

Nane limonu sıcak olarak, battaniye altında kitap okurken ya da film izlerken için. Misafirlerinize kış akşamlarında Türk çayına alternatif olarak sunabilirsiniz.

## Dikkat edilmesi gerekenler

Nane limon bir ev içeceğidir; hastalıkların tedavisinin yerini tutmaz. Ateş, uzun süren öksürük ya da rahatsızlık hâlinde doktorunuza başvurun. Bal, bir yaşından küçük bebeklere verilmemelidir. Hamilelik, emzirme ya da düzenli ilaç kullanımı varsa bitki çaylarını düzenli tüketmeden önce doktorunuza danışın.

## Kupa hazırlığı

Kalabalık bir akşam için nane limonu tencerede hazırlayıp termosa aktarabilirsiniz. Böylece içecek uzun süre sıcak kalır ve her misafir kendi kupasına balı ve limonu dilediği kadar ekleyebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Nane limonda nane kaynatılır mı?", a: "Kuru nane kısa süre kaynatılabilir ya da kaynamış suda demlenebilir. Uzun kaynatmak aromasını azaltır." },
      { q: "Bal ne zaman eklenir?", a: "İçecek biraz ılındıktan sonra eklenmesi önerilir." },
      { q: "Nane limon herkese uygun mu?", a: "Genellikle sevilen bir ev içeceğidir ama sağlık durumunuzla ilgili sorularda doktorunuza danışın." },
    ],
    services: MUTFAK,
    related: ["bitki-caylari-nasil-hazirlanir", "yeni-ev-ecza-dolabi", "sicak-cikolata-tarifi"],
  },
  {
    slug: "aromali-su-tarifleri",
    title: "Aromalı Su Tarifleri: Meyveli ve Naneli Ev Yapımı Sular",
    metaTitle: "Aromalı Su Tarifleri: Limonlu, Salatalıklı, Çilekli Su",
    description: "Evde aromalı su nasıl hazırlanır? Limon-nane, salatalık-limon, çilek-fesleğen, portakal-tarçın gibi kombinasyonlar, bekleme süresi ve davetlerde sunum.",
    audience: "cift",
    keywords: ["aromalı su tarifleri", "meyveli su", "limonlu naneli su", "yaz içecekleri", "şekersiz içecek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Gün boyu daha çok su içmeniz için meyveli ve naneli aromalı sular.",
    body: `Aromalı su, sade suya meyve, sebze ve bitkiler eklenerek hazırlanan, şekersiz ve ferahlatıcı bir içecektir. Gün içinde daha fazla su içmek isteyenler için keyifli bir yöntemdir. Cam sürahilerde hazırlandığında yaz davetlerinde, nişan ve kına gecelerinde de renkli ve şık bir ikram olur.

## Malzemeler (1 sürahi)

- 1 sürahi soğuk su
- Limon, portakal, çilek, salatalık gibi meyve ve sebzeler
- Nane, fesleğen, biberiye gibi taze otlar
- Tarçın çubuğu, zencefil gibi baharatlar
- Buz

## Temel yöntem

Meyveleri ve sebzeleri iyice yıkayın ve ince dilimleyin. Taze otları elinizde hafifçe ezerek aromalarının açılmasını sağlayın. Tüm malzemeleri sürahiye koyun, üzerine soğuk su ekleyin ve buzdolabında en az bir iki saat bekletin. Bekleme süresi uzadıkça aroma yoğunlaşır.

## Önerilen kombinasyonlar

- **Limon ve nane:** En klasik ve ferahlatıcı karışımdır.
- **Salatalık ve limon:** Hafif ve serinletici, sıcak günler için idealdir.
- **Çilek ve fesleğen:** Hafif tatlı ve aromatik bir tat verir.
- **Portakal ve tarçın:** Kış ayları için sıcak bir aroma sunar.
- **Karpuz ve nane:** Yaz akşamlarında çok sevilir.
- **Elma ve tarçın:** Hafif tatlı ve baharatlı bir karışımdır.

## Bekleme ve saklama

Aromalı suyu buzdolabında bir gün içinde tüketin. Narenciye kabukları uzun süre beklediğinde suya acımsı bir tat verebilir; bu yüzden limon ve portakalı birkaç saat sonra çıkarabilirsiniz. Sürahideki su azaldıkça aynı meyvelerle bir kez daha doldurabilirsiniz ama aroma hafifleyecektir.

## Davetlerde sunum

Cam sürahiler ya da musluklu içecek kapları, renkli meyvelerle birlikte sofrada dekoratif bir görüntü oluşturur. Nişan, kına ve yaz davetlerinde aromalı su istasyonu kurmak, şekerli içeceklere hafif bir alternatif sunar. Sürahilerin yanına küçük etiketlerle karışımın adını yazabilirsiniz.

## Dikkat edilmesi gerekenler

Aromalı su sağlıklı bir alışkanlığa destek olabilir ama mucizevi etkiler beklemeyin; internette yaygın olan detoks iddiaları bilimsel olarak kanıtlanmış değildir. Meyveleri iyice yıkamak ve suyu bekletmemek hijyen açısından önemlidir.

${NOT_TARIF}`,
    faq: [
      { q: "Aromalı su ne kadar bekletilir?", a: "Buzdolabında en az bir iki saat bekletmek yeterlidir. Bir gün içinde tüketilmesi önerilir." },
      { q: "Aromalı su detoks etkisi yapar mı?", a: "Bu tür iddialar bilimsel olarak kanıtlanmış değildir. Aromalı su, daha fazla su içmeyi keyifli hâle getirir." },
      { q: "Aynı meyvelerle tekrar su doldurulur mu?", a: "Bir kez daha doldurulabilir ama aroma hafifler." },
    ],
    services: MUTFAK,
    related: ["ev-yapimi-limonata-tarifi", "ev-yapimi-buzlu-cay-tarifi", "dugun-icecek-menusu"],
  },
  {
    slug: "elma-tarcin-sicak-icecek-tarifi",
    title: "Elma Tarçın Sıcak İçecek Tarifi: Kış Akşamlarına Meyveli Sıcaklık",
    metaTitle: "Elma Tarçın Çayı Tarifi: Sıcak Meyveli Kış İçeceği",
    description: "Elma tarçın sıcak içecek nasıl yapılır? Taze ya da kuru elma, tarçın çubuğu, karanfil ve portakal kabuğuyla kaynatma, tatlandırma ve kış davetlerinde servis.",
    audience: "cift",
    keywords: ["elma tarçın çayı", "sıcak elma içeceği", "tarçınlı içecek", "kış içecekleri", "alkolsüz sıcak içecek"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Evi tarçın kokusuyla saran, sıcak ve meyveli kış içeceği.",
    body: `Elma tarçın sıcak içeceği, soğuk kış akşamlarında evi mis gibi bir kokuyla dolduran, alkolsüz ve meyveli bir içecektir. Taze ya da kurutulmuş elmanın tarçın, karanfil ve portakal kabuğuyla kaynatılmasıyla hazırlanır. Kış davetlerinde, yılbaşı akşamlarında ve misafir ağırlarken çay ve kahveye farklı bir alternatif sunar.

## Malzemeler (4 kupa)

- 2 elma ya da bir avuç kuru elma
- 4 su bardağı su
- 2 çubuk tarçın
- 4-5 karanfil
- Birkaç parça portakal kabuğu
- 1 dilim taze zencefil (isteğe bağlı)
- Bal ya da şeker (damak tadına göre)

## Hazırlama

Taze elma kullanıyorsanız elmaları yıkayıp kabuklarıyla birlikte dilimleyin. Kabuk, içeceğe hem renk hem aroma katar. Kuru elma kullanıyorsanız doğrudan ekleyebilirsiniz; daha yoğun ve tatlı bir tat verir.

## Kaynatma

1. Elmaları, tarçın çubuklarını, karanfilleri, portakal kabuğunu ve zencefili tencereye alın.
2. Suyu ekleyip kaynatın.
3. Kaynamaya başladıktan sonra ocağı kısın ve kapağı kapalı on beş yirmi dakika demlenmeye bırakın.
4. Ocaktan alıp süzün.

## Tatlandırma

İçecek biraz ılındıktan sonra bal ya da şeker ekleyin. Elmanın doğal tatlılığı yeterli olabilir; önce tadına bakın. Bal, tarçın ve elmayla çok uyumludur.

## Elma suyu ile versiyon

Daha yoğun bir içecek isterseniz suyun bir kısmı yerine şekersiz elma suyu kullanabilirsiniz. Elma suyunu baharatlarla birlikte kısık ateşte ısıtıp kaynatmadan demlemek, kış davetleri için yoğun aromalı bir içecek sağlar.

## Servis

Sıcak içeceği kupalara dökün ve her birine birer tarçın çubuğu ve elma dilimi ekleyin. Kış düğünlerinde, kına gecelerinde ya da yılbaşı akşamlarında sıcak içecek köşesinde sunmak misafirlere sıcak bir karşılama sağlar. Yanına kurabiye ve kek çok yakışır.

## Evi kokulandırmak için

Kaynayan elma ve tarçın, evin her köşesine sıcak bir koku yayar. Misafirler gelmeden kısa süre önce tencereyi kısık ateşte bırakmak, kapıdan girer girmez sıcak bir karşılama hissi yaratır.

${NOT_TARIF}`,
    faq: [
      { q: "Elma tarçın içeceği önceden hazırlanabilir mi?", a: "Evet. Hazırlayıp buzdolabında saklayabilir, servis öncesi ısıtabilirsiniz." },
      { q: "Kuru elma mı taze elma mı?", a: "İkisi de kullanılabilir. Kuru elma daha yoğun ve tatlı, taze elma daha hafif bir tat verir." },
      { q: "Bu içecek alkol içerir mi?", a: "Hayır. Bu tarif tamamen alkolsüzdür." },
    ],
    services: MUTFAK,
    related: ["sicak-cikolata-tarifi", "salep-tarifi", "kis-dugunu-ikramlari"],
  },
];
