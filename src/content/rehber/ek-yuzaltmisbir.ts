import type { Guide } from "./types";

/** 161. dalga: salatalar ve mezeler — çoban, gavurdağı, piyaz, köz patlıcan, muhammara, atom, fava, Rus salatası, makarna salatası, semizotu, ton balıklı salata, salata sosları. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZALTMISBIR: Guide[] = [
  {
    slug: "coban-salatasi-tarifi",
    title: "Çoban Salatası Tarifi: Her Sofraya Yakışan Klasik",
    metaTitle: "Çoban Salatası Tarifi: Ferah ve Bol Limonlu Klasik Salata",
    description: "Çoban salatası nasıl yapılır? Domates, salatalık, biber ve soğanı doğru doğrama, soğanın acısını alma, limon ve zeytinyağıyla tatlandırma ipuçları.",
    audience: "cift",
    keywords: ["çoban salatası tarifi", "klasik salata", "mevsim salatası", "domates salatası", "yaz salatası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Izgaradan kuru fasulyeye her yemeğe yakışan çoban salatası.",
    body: `Çoban salatası, Türk sofralarının en temel ve en sevilen salatasıdır. Domates, salatalık, biber ve soğanın taze ve basit uyumu; kebaptan kuru fasulyeye, köfteden pilava kadar her yemeğe eşlik eder. Basit görünmesine rağmen doğru doğrama ve tatlandırma sonucu belirgin biçimde değiştirir.

## Malzemeler (4 kişilik)

- 3 olgun domates
- 2 salatalık
- 2 sivri biber
- 1 küçük kuru soğan
- Yarım demet maydanoz
- Birkaç dal taze nane (isteğe bağlı)
- 3 yemek kaşığı zeytinyağı
- 1 limonun suyu
- Tuz
- İsteğe göre sumak ve nar ekşisi

## Doğrama

Tüm sebzeleri küçük ve eşit küpler hâlinde doğrayın. Eşit doğrama hem görüntüyü güzelleştirir hem de her lokmada tüm tatların bir arada olmasını sağlar. Domateslerin çok sulu çekirdekli kısmını isterseniz ayırabilirsiniz; bu, salatanın sulanmasını azaltır. Salatalıkları kabukları ince ise soymadan, kalınsa alacalı soyarak kullanın.

## Soğanın acısını almak

Küçük doğranmış soğanı bir kâseye alıp bir tutam tuzla ovun. Birkaç dakika bekletip soğuk suyla durulayın ve süzün. Sumakla ovmak da hem acılığını yumuşatır hem de güzel bir renk ve ekşilik verir.

## Tatlandırma

Doğranmış sebzeleri, soğanı ve kıyılmış yeşillikleri geniş bir kâseye alın. Zeytinyağı, limon suyu ve tuzu ekleyip nazikçe karıştırın. İsterseniz bir yemek kaşığı nar ekşisi ekleyerek gavurdağı salatasına yakın bir tat elde edebilirsiniz.

## Servis zamanı

Çoban salatasını servisten hemen önce tatlandırın. Tuz ve limon sebzelerin suyunu çeker; bekleyen salata sulanır ve tazeliğini kaybeder. Sebzeleri önceden doğrayıp buzdolabında bekletebilir, sosu son anda ekleyebilirsiniz.

## Püf noktaları

- Mevsiminde, olgun domates kullanmak salatanın tadını belirler.
- Salatalığı ve domatesi ayrı kaplarda doğrayıp servis öncesi birleştirmek sulanmayı geciktirir.
- Beyaz peynir ufalayarak salatayı bir öğün hâline getirebilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Çoban salatası neden sulanır?", a: "Tuz ve limonun erken eklenmesi sebzelerin suyunu çeker. Sosu servisten hemen önce ekleyin." },
      { q: "Çoban salatasında sirke kullanılır mı?", a: "Kullanılabilir ama limon daha ferah bir tat verir ve daha yaygındır." },
      { q: "Çoban salatası önceden hazırlanabilir mi?", a: "Sebzeler önceden doğranabilir, tatlandırma ise servis anında yapılmalıdır." },
    ],
    services: MUTFAK,
    related: ["gavurdagi-salatasi-tarifi", "kisir-tarifi", "yaz-dugunu-ikramlari"],
  },
  {
    slug: "gavurdagi-salatasi-tarifi",
    title: "Gavurdağı Salatası Tarifi: Cevizli ve Nar Ekşili Salata",
    metaTitle: "Gavurdağı Salatası Tarifi: Cevizli, Nar Ekşili Kebapçı Salatası",
    description: "Gavurdağı salatası nasıl yapılır? Domates, biber ve soğanı ince doğrama, ceviz, nar ekşisi, sumak ve zeytinyağıyla kebapçı usulü tatlandırma.",
    audience: "cift",
    keywords: ["gavurdağı salatası tarifi", "cevizli salata", "nar ekşili salata", "kebapçı salatası", "antep salatası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kebap sofralarının yıldızı: cevizli, nar ekşili gavurdağı salatası.",
    body: `Gavurdağı salatası, Güneydoğu mutfağından gelen, cevizi ve nar ekşisiyle sıradan bir salatayı özel kılan bir lezzettir. Kebapçıların vazgeçilmezi olan bu salata, çoban salatasına benzer ama daha ince doğranır ve daha yoğun bir tat profiline sahiptir. Mangal ve et yemeklerinin yanında çok yakışır.

## Malzemeler (4 kişilik)

- 3 domates
- 2 sivri biber ya da 1 kapya biber
- 1 kuru soğan
- Yarım demet maydanoz
- Yarım su bardağı iri kırılmış ceviz
- 3 yemek kaşığı nar ekşisi
- 3 yemek kaşığı zeytinyağı
- 1 tatlı kaşığı sumak
- 1 tatlı kaşığı pul biber ya da isot
- Tuz
- Süslemek için nar taneleri (isteğe bağlı)

## Doğrama

Gavurdağı salatasının sırrı ince doğramadır. Domateslerin kabuğunu ve çekirdekli kısmını ayırıp çok küçük küpler hâlinde kesin. Biberleri ve soğanı da aynı incelikte doğrayın. Maydanozu ince kıyın. Domatesin çekirdekli kısmını ayırmak salatanın sulanmasını önler.

## Soğanı hazırlama

Doğranmış soğanı sumak ve bir tutam tuzla ovun. Bu işlem soğanın acılığını yumuşatır ve salataya kendine özgü rengini verir.

## Birleştirme

Tüm sebzeleri, sumaklı soğanı ve maydanozu bir kâsede birleştirin. Nar ekşisi, zeytinyağı, pul biber ve tuzu ekleyin. Cevizin yarısını karıştırın, kalan yarısını servis için ayırın. Cevizi kuru tavada hafifçe kavurmak aromasını belirgin şekilde artırır.

## Servis

Salatayı servis tabağına alın, üzerine kalan cevizi ve isterseniz nar tanelerini serpin. Kebap, köfte, lahmacun ve tavuk şişin yanında servis edin. Servisten hemen önce tatlandırmak salatanın tazeliğini korur.

## Çoban salatasından farkı

Çoban salatası iri doğranır ve limonla tatlandırılır. Gavurdağı salatası ise daha ince doğranır, ceviz ve nar ekşisi içerir ve tatlı ekşi bir lezzet sunar. Her iki salata da farklı yemeklere farklı karakterler katar.

${NOT_TARIF}`,
    faq: [
      { q: "Gavurdağı salatası neden sulanır?", a: "Domatesin çekirdekli kısmı ayrılmadığında ve salata erken tatlandırıldığında sulanır." },
      { q: "Nar ekşisi yerine ne kullanılır?", a: "Limon suyu ve az bal ile benzer bir denge kurulabilir, ancak tat farklı olur." },
      { q: "Ceviz alerjisi varsa ne yapılır?", a: "Cevizi çıkarabilir ya da misafirlerinize önceden belirterek ayrı bir kâsede sunabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["coban-salatasi-tarifi", "acili-ezme-tarifi", "tavuk-sis-tarifi"],
  },
  {
    slug: "piyaz-tarifi",
    title: "Piyaz Tarifi: Tahinli Antalya Usulü ve Klasik Fasulye Piyazı",
    metaTitle: "Piyaz Tarifi: Tahinli Antalya Piyazı ve Klasik Piyaz",
    description: "Piyaz nasıl yapılır? Kuru fasulyeyi haşlama, klasik limonlu piyaz ile tahinli Antalya usulü piyaz, yumurta ve soğanla servis ve köfte yanında sunum.",
    audience: "cift",
    keywords: ["piyaz tarifi", "fasulye piyazı", "tahinli piyaz", "antalya piyazı", "köfte yanı salata"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Köftenin en iyi arkadaşı: klasik ve tahinli fasulye piyazı.",
    body: `Piyaz, haşlanmış kuru fasulyenin soğan, maydanoz ve sosla buluştuğu, köftecilerin ve ev sofralarının klasik eşlikçisidir. Klasik versiyonu limon ve zeytinyağıyla, Antalya usulü versiyonu ise tahinli bir sosla hazırlanır. Her ikisi de besleyici ve doyurucu bir yan yemek ya da salata olarak sofraya gelir.

## Malzemeler (4-6 kişilik)

- 2 su bardağı kuru fasulye (ya da 2 kavanoz haşlanmış fasulye)
- 1 kuru soğan ya da 4-5 taze soğan
- 1 demet maydanoz
- 2 haşlanmış yumurta
- 1 domates
- Klasik sos için: 4 yemek kaşığı zeytinyağı, 1 limonun suyu, 1 yemek kaşığı sirke, tuz
- Tahinli sos için: 3 yemek kaşığı tahin, 1 limonun suyu, 2 diş sarımsak, yarım su bardağı soğuk su, tuz
- Üzeri için sumak ve pul biber

## Fasulyeyi hazırlama

Kuru fasulyeyi bir gece önceden bol suda ıslatın. Ertesi gün suyunu değiştirerek, taneleri dağılmadan yumuşayana kadar haşlayın. Tuzu haşlamanın sonuna doğru ekleyin. Süzüp soğumaya bırakın. Hazır haşlanmış fasulye kullanıyorsanız iyice durulayıp süzün.

## Klasik piyaz

Soğanı piyazlık doğrayıp sumak ve tuzla ovun. Fasulyeyi soğan, kıyılmış maydanoz ve doğranmış domatesle birleştirin. Zeytinyağı, limon suyu, sirke ve tuzu çırpıp salatanın üzerine dökün ve nazikçe karıştırın.

## Antalya usulü tahinli piyaz

Tahini limon suyu ve ezilmiş sarımsakla karıştırın. Karışım önce koyulaşacaktır; soğuk suyu azar azar ekleyerek akışkan bir sos elde edin. Tuzla tatlandırın. Fasulyeleri servis tabağına alıp tahinli sosu üzerine dökün. Üzerine soğan, maydanoz, domates ve dörde bölünmüş yumurta yerleştirin.

## Servis

Piyazı köfte, ızgara et ve tavukla birlikte servis edin. Haşlanmış yumurta, piyazı tek başına bir öğün hâline getirir. Üzerine sumak ve pul biber serpmek renk katar.

## Püf noktaları

- Fasulyeyi fazla haşlamak tanelerin dağılmasına neden olur.
- Piyazı servisten kısa süre önce soslamak tazeliğini korur.
- Tahinli sos zamanla koyulaşır; servis öncesi biraz su ekleyerek açabilirsiniz.

${NOT_TARIF}`,
    faq: [
      { q: "Piyaz için hangi fasulye kullanılır?", a: "Genellikle orta boy kuru beyaz fasulye kullanılır. Taneleri dağılmayan çeşitler tercih edilir." },
      { q: "Tahinli piyaz nereye özgüdür?", a: "Tahinli piyaz özellikle Antalya mutfağıyla bilinir." },
      { q: "Piyaz kaç gün saklanır?", a: "Sos eklenmemiş fasulye buzdolabında birkaç gün saklanabilir. Soslu piyazı aynı gün tüketmek daha lezzetlidir." },
    ],
    services: MUTFAK,
    related: ["izmir-kofte-tarifi", "kuru-fasulye-tarifi", "coban-salatasi-tarifi"],
  },
  {
    slug: "kozlenmis-patlican-salatasi-tarifi",
    title: "Köz Patlıcan Salatası Tarifi: Yoğurtlu ve Zeytinyağlı",
    metaTitle: "Köz Patlıcan Salatası: Zeytinyağlı ve Yoğurtlu Tarif",
    description: "Köz patlıcan salatası nasıl yapılır? Patlıcanı ocakta ya da fırında közleme, kabuğunu soyma, acılığını alma, zeytinyağlı ve yoğurtlu iki farklı versiyon.",
    audience: "cift",
    keywords: ["köz patlıcan salatası", "közlenmiş patlıcan", "yoğurtlu patlıcan salatası", "patlıcan mezesi", "mangal mezeleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Közün dumanlı tadını taşıyan, yoğurtlu ve zeytinyağlı patlıcan salatası.",
    body: `Köz patlıcan salatası, patlıcanın ateşte közlenmesiyle kazandığı dumanlı aromayı sarımsak, zeytinyağı ve isteğe göre yoğurtla buluşturan bir mezedir. Mangal sofralarının, rakı masalarının ve yaz akşamlarının vazgeçilmezidir. Zeytinyağlı versiyonu hafif ve ferah, yoğurtlu versiyonu ise kremsi ve yumuşaktır.

## Malzemeler (4 kişilik)

- 3-4 adet bostan patlıcanı
- 2 diş sarımsak
- 3 yemek kaşığı zeytinyağı
- Yarım limonun suyu
- Yarım demet maydanoz
- Tuz
- Zeytinyağlı için: 1 domates, 1 sivri biber
- Yoğurtlu için: 1 su bardağı süzme yoğurt

## Patlıcanı közleme

Patlıcanları çatalla birkaç yerinden delin; bu, közlerken patlamalarını önler. Ocağın gözünde, mangalda ya da fırının ızgarasında, maşayla çevirerek kabukları tamamen kararıp içleri yumuşayana kadar közleyin. Ocakta közlerken altına alüminyum folyo sermek temizliği kolaylaştırır. Közlenen patlıcanlar dumanlı tadını bu aşamada kazanır.

## Soyma ve acılığını alma

Közlenen patlıcanları bir kâseye alıp üzerini örtün ve birkaç dakika buharda bekletin; bu, kabuklarının kolay soyulmasını sağlar. Kabukları soyup patlıcan içini limonlu suya bırakın; bu hem kararmayı önler hem de acılığı azaltır. Ardından süzgece alıp suyunu iyice süzdürün.

## Zeytinyağlı versiyon

Patlıcanları bıçakla iri iri doğrayın. Ezilmiş sarımsak, küçük doğranmış domates ve biber, maydanoz, zeytinyağı, limon suyu ve tuzla karıştırın.

## Yoğurtlu versiyon

Patlıcanları bıçakla ince ince kıyın ya da çatalla ezin. Süzme yoğurt, ezilmiş sarımsak, zeytinyağı ve tuzla karıştırın. Üzerine zeytinyağı gezdirip kıyılmış maydanoz serpin. İsterseniz pul biberli tereyağı da gezdirebilirsiniz.

## Servis

Köz patlıcan salatasını oda sıcaklığında ya da soğuk olarak, ızgara etler, lavaş ve diğer mezelerle birlikte servis edin. Buzdolabında kısa süre dinlenmesi tatların oturmasını sağlar.

## Közleme yöntemlerini karşılaştırma

Mangalda közlenen patlıcan en yoğun dumanlı tadı verir. Ocak gözünde közlemek pratik ve hızlıdır. Fırının ızgarasında közlemek ise daha az koku ve dağınıklık yaratır ama dumanlı aroma biraz daha hafif kalır.

${NOT_TARIF}`,
    faq: [
      { q: "Patlıcan közlerken neden patlar?", a: "İçindeki buhar dışarı çıkamadığında patlayabilir. Çatalla delmek bunu önler." },
      { q: "Közlenmiş patlıcan neden acı olur?", a: "Patlıcanın çekirdekli suyu acılık verebilir. Limonlu suda bekletip süzmek acılığı azaltır." },
      { q: "Köz patlıcan salatası kaç gün saklanır?", a: "Buzdolabında kapalı kapta bir iki gün saklanabilir. Yoğurtlu versiyonu daha kısa sürede tüketin." },
    ],
    services: MUTFAK,
    related: ["hunkar-begendi-tarifi", "haydari-tarifi", "saksuka-tarifi"],
  },
  {
    slug: "muhammara-tarifi",
    title: "Muhammara Tarifi: Közlenmiş Biberli ve Cevizli Acuka",
    metaTitle: "Muhammara Tarifi: Közlenmiş Biber ve Cevizli Meze",
    description: "Muhammara nasıl yapılır? Közlenmiş kırmızı biber, ceviz, galeta unu, nar ekşisi ve biber salçasıyla kıvamlı meze, acılık ayarı ve servis önerileri.",
    audience: "cift",
    keywords: ["muhammara tarifi", "acuka tarifi", "cevizli biber ezmesi", "kahvaltılık sürülebilir", "meze tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvaltıdan meze sofrasına: cevizli, közlenmiş biberli muhammara.",
    body: `Muhammara, közlenmiş kırmızı biberin ceviz ve nar ekşisiyle birleştiği, Güneydoğu ve Akdeniz mutfaklarının sevilen mezesidir. Bazı bölgelerde acuka adıyla da bilinir. Kahvaltıda ekmeğe sürülerek, meze sofralarında ise sebze ve lavaşla birlikte servis edilir. Yoğun ve dengeli tadı, sofrada hemen dikkat çeker.

## Malzemeler (4-6 kişilik)

- 3 adet kırmızı kapya biber
- 1 su bardağı ceviz içi
- 3 yemek kaşığı galeta unu ya da bayat ekmek içi
- 1 yemek kaşığı biber salçası
- 2 yemek kaşığı nar ekşisi
- 3 yemek kaşığı zeytinyağı
- 1 diş sarımsak
- 1 tatlı kaşığı kimyon
- 1 tatlı kaşığı pul biber
- Tuz

## Biberleri közleme

Kapya biberleri ocakta, fırında ya da mangalda kabukları kararana kadar közleyin. Bir kâseye alıp üzerini kapatarak birkaç dakika buharda bekletin, ardından kabuklarını ve çekirdeklerini ayıklayın. Közlenmiş biber yerine kavanozda hazır közlenmiş biber de kullanabilirsiniz; suyunu iyice süzün.

## Cevizi kavurma

Cevizi kuru tavada birkaç dakika hafifçe kavurmak aromasını belirgin şekilde güçlendirir. Kavrulan cevizin bir kısmını süsleme için ayırın.

## Karıştırma

1. Közlenmiş biber, ceviz, sarımsak ve galeta ununu robotta çekin. Tamamen pürüzsüz yerine hafif taneli bir kıvam tercih edilir.
2. Biber salçası, nar ekşisi, kimyon, pul biber ve tuzu ekleyin.
3. Zeytinyağını azar azar ekleyerek kıvamı ayarlayın.

Kıvam çok sulu olursa biraz daha galeta unu, çok koyu olursa biraz zeytinyağı ekleyebilirsiniz. Robot yoksa malzemeleri bıçakla ince kıyıp havanda ezebilirsiniz.

## Servis

Muhammarayı servis tabağına yayın, ortasını hafifçe çukurlaştırıp zeytinyağı gezdirin ve ayırdığınız cevizi serpin. Lavaş, kızarmış ekmek, havuç ve salatalık çubuklarıyla servis edin. Kahvaltıda peynir ve zeytinin yanında da çok yakışır.

## Saklama ve püf noktaları

- Buzdolabında kapalı kapta birkaç gün saklanabilir; dinlendikçe tatlar daha da oturur.
- Acılık seviyesini pul biber ve salça miktarıyla ayarlayın.
- Ceviz alerjisi olan misafirler için içeriği önceden belirtin.

${NOT_TARIF}`,
    faq: [
      { q: "Muhammara ile acuka aynı mı?", a: "Benzer malzemelerle hazırlanırlar ve çoğu zaman aynı lezzet için farklı isimler kullanılır." },
      { q: "Muhammara kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
      { q: "Galeta unu yerine ne kullanılır?", a: "Bayat ekmek içi ya da bir miktar daha ceviz kullanılabilir." },
    ],
    services: MUTFAK,
    related: ["acili-ezme-tarifi", "humus-tarifi", "haydari-tarifi"],
  },
  {
    slug: "atom-meze-tarifi",
    title: "Atom Meze Tarifi: Yoğurtlu ve Kuru Biberli Acılı Meze",
    metaTitle: "Atom Meze Tarifi: Süzme Yoğurtlu Acı Biber Mezesi",
    description: "Atom meze nasıl yapılır? Süzme yoğurt, tereyağında kızdırılmış kuru acı biber, sarımsak ve zeytinyağıyla hazırlanan acılı meze, acılık ayarı ve servis.",
    audience: "cift",
    keywords: ["atom meze tarifi", "acılı yoğurtlu meze", "kuru biberli meze", "süzme yoğurt mezesi", "meze tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Adı gibi iddialı: kuru acı biberli, yoğurtlu atom meze.",
    body: `Atom meze, süzme yoğurdun tereyağında kızdırılmış kuru acı biberlerle buluştuğu, adı gibi iddialı bir mezedir. Acıyı sevenlerin favorisi olan bu meze, beş dakikada hazırlanır. Yoğurdun serinliği ile biberin acısı arasındaki zıtlık, meze sofralarına canlılık katar.

## Malzemeler (4 kişilik)

- 2 su bardağı süzme yoğurt
- 4-6 adet kuru acı kırmızı biber
- 2 yemek kaşığı tereyağı
- 2 yemek kaşığı zeytinyağı
- 1-2 diş sarımsak
- Tuz
- İsteğe göre birkaç dal dereotu ya da nane

## Yoğurt tabanı

Süzme yoğurdu ezilmiş sarımsak ve tuzla pürüzsüz olana kadar karıştırın. Süzme yoğurt yoksa normal yoğurdu bir tülbent içinde birkaç saat süzerek kıvamlı hâle getirebilirsiniz. Koyu yoğurt, mezenin tabakta dağılmamasını sağlar.

## Biberleri kızdırma

Kuru biberlerin saplarını ayırın. Acılığın daha az olmasını isterseniz çekirdeklerini de çıkarın. Tereyağı ve zeytinyağını küçük bir tavada ısıtın. Kuru biberleri ekleyip kısık ateşte birkaç saniye, kokuları çıkana ve hafifçe şişene kadar kızdırın. Biberler çok çabuk yanar; dikkat edin. Yanmış biber acı ve hoş olmayan bir tat bırakır.

## Birleştirme

Yoğurdu servis tabağına yayın ve ortasını kaşıkla hafifçe çukurlaştırın. Kızdırılmış biberleri yağıyla birlikte yoğurdun üzerine dökün. İsterseniz biberleri ufalayıp yoğurtla karıştırabilir ya da bütün olarak üzerinde bırakabilirsiniz.

## Servis

Atom mezeyi ılık yağıyla hemen servis edin. Lavaş, kızarmış ekmek ve diğer mezelerle birlikte sunun. Kıyılmış dereotu ya da nane, mezeye ferah bir dokunuş katar.

## Acılık uyarısı

Bu meze oldukça acı olabilir. Misafirlerinizi önceden bilgilendirin ve acıya hassas olanlar için ayrı bir kâsede biberli yağ olmadan sade yoğurt sunmayı düşünün. Kuru biberleri tutarken ellerinizi göz ve yüzünüzden uzak tutun; ardından ellerinizi iyice yıkayın.

## Meze sofrasında yeri

Atom meze, haydari ve cacık gibi yoğurtlu mezelerin yanında acı bir alternatif olarak sofraya renk katar. Küçük kâselerde birkaç farklı meze hazırlamak misafirlerinize seçenek sunar.

${NOT_TARIF}`,
    faq: [
      { q: "Atom meze neden bu adı almış?", a: "Acılığının yüksekliği nedeniyle bu adla anıldığı söylenir." },
      { q: "Kuru biber yerine ne kullanılır?", a: "Pul biber ya da isot kullanılabilir; tat ve görüntü biraz farklı olur." },
      { q: "Atom meze önceden hazırlanır mı?", a: "Yoğurt tabanı önceden hazırlanabilir. Biberli yağı servis anında dökmek en iyi sonucu verir." },
    ],
    services: MUTFAK,
    related: ["haydari-tarifi", "cacik-tarifi", "acili-ezme-tarifi"],
  },
  {
    slug: "fava-tarifi",
    title: "Fava Tarifi: Zeytinyağlı Kuru Bakla Ezmesi",
    metaTitle: "Fava Tarifi: Ege Usulü Zeytinyağlı Bakla Ezmesi",
    description: "Fava nasıl yapılır? Kuru baklayı ıslatma ve haşlama, soğan ve zeytinyağıyla pürüzsüz ezme, kalıplama, dereotu ve kırmızı soğanla Ege usulü servis.",
    audience: "cift",
    keywords: ["fava tarifi", "bakla ezmesi", "zeytinyağlı fava", "ege mezeleri", "kuru bakla"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Ege meze sofralarının zarif yıldızı: dereotlu zeytinyağlı fava.",
    body: `Fava, kuru baklanın haşlanıp zeytinyağıyla pürüzsüz bir ezme hâline getirilmesiyle hazırlanan, Ege meze sofralarının zarif yıldızıdır. Soğuk servis edilir ve kalıplanarak dilimlendiğinde sofrada çok şık durur. Bir gün önceden hazırlanabildiği için misafir davetlerinde zaman kazandırır.

## Malzemeler (6 kişilik)

- 2 su bardağı kabuksuz kuru bakla
- 1 kuru soğan
- Yarım su bardağı zeytinyağı
- 1 tatlı kaşığı toz şeker
- Yarım limonun suyu
- Tuz
- Sıcak su
- Servis için dereotu, kırmızı soğan, zeytinyağı

## Baklayı hazırlama

Kabuksuz kuru baklayı bir gece önceden bol suda ıslatın. Ertesi gün süzüp yıkayın. Kabuklu bakla kullanıyorsanız ıslattıktan sonra kabuklarını tek tek ayıklamanız gerekir; bu yüzden kabuksuz bakla işinizi kolaylaştırır.

## Pişirme

1. Soğanı iri doğrayıp zeytinyağının bir kısmıyla tencerede yumuşayana kadar kavurun.
2. Baklaları ekleyip birkaç dakika çevirin.
3. Baklaların üzerini geçecek kadar sıcak su ve şekeri ekleyin.
4. Kısık ateşte, baklalar tamamen dağılıp lapa kıvamına gelene kadar pişirin. Dibi tutmaması için ara ara karıştırın ve gerekirse sıcak su ekleyin.
5. Tuzu pişmenin sonunda ekleyin.

## Ezme ve kalıplama

Pişen baklayı blenderda ya da el blenderıyla kalan zeytinyağı ve limon suyuyla birlikte pürüzsüz olana kadar çekin. Karışım sıcakken koyu bir püre gibi görünür, soğudukça sertleşir. Zeytinyağıyla hafifçe yağlanmış bir kaba ya da porsiyonluk kalıplara dökün, yüzeyini düzeltin ve buzdolabında birkaç saat ya da bir gece soğutun.

## Servis

Soğuyan favayı kalıptan ters çevirerek servis tabağına alın ve dilimleyin. Üzerine bolca zeytinyağı gezdirin, kıyılmış dereotu ve ince doğranmış kırmızı soğan serpin. Yanına limon dilimi ve taze ekmek koyun.

## Püf noktaları

- Baklanın tamamen dağılması pürüzsüz bir fava için önemlidir; acele etmeyin.
- Kıvam çok koyu olursa çekme sırasında biraz sıcak su ekleyin.
- Kaliteli zeytinyağı favanın tadını doğrudan etkiler.

${NOT_TARIF}`,
    faq: [
      { q: "Fava neden donmaz?", a: "Yeterince pişirilmeyen ve fazla su kalan fava soğuyunca sertleşmeyebilir. Lapa kıvamına gelene kadar pişirin." },
      { q: "Kabuklu bakla ile fava yapılır mı?", a: "Yapılabilir ama ıslattıktan sonra kabuklarının ayıklanması gerekir." },
      { q: "Fava kaç gün saklanır?", a: "Buzdolabında üzeri kapalı olarak birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["humus-tarifi", "zeytinyagli-enginar-tarifi", "haydari-tarifi"],
  },
  {
    slug: "rus-salatasi-tarifi",
    title: "Rus Salatası Tarifi: Mayonezli Sebze Salatası",
    metaTitle: "Rus Salatası Tarifi: Yoğurtlu ve Mayonezli Kolay Tarif",
    description: "Rus salatası nasıl yapılır? Havuç, bezelye ve patatesi haşlama, turşu ve mayonez ya da yoğurtlu hafif sosla birleştirme, kıvam ve servis ipuçları.",
    audience: "cift",
    keywords: ["rus salatası tarifi", "amerikan salatası", "mayonezli salata", "yoğurtlu rus salatası", "meze tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Gün ve doğum günü masalarının klasiği: hafifletilmiş Rus salatası.",
    body: `Rus salatası, bazı bölgelerde Amerikan salatası olarak da bilinen, haşlanmış sebzelerin turşu ve mayonezle buluştuğu bir mezedir. Gün toplantılarının, doğum günü masalarının ve kalabalık davetlerin klasiğidir. Mayonezin bir kısmının yerine yoğurt kullanarak daha hafif bir versiyon hazırlayabilirsiniz.

## Malzemeler (6 kişilik)

- 2 orta boy patates
- 2 havuç
- 1 su bardağı bezelye
- 4-5 adet kornişon turşu
- Yarım su bardağı mayonez
- Yarım su bardağı süzme yoğurt
- 1 diş sarımsak (isteğe bağlı)
- Birkaç dal dereotu
- Tuz, karabiber
- Süslemek için haşlanmış yumurta, zeytin

## Sebzeleri haşlama

Patates ve havucu soyup küçük küpler hâlinde doğrayın. Patatesler ve havuçlar farklı sürelerde piştiği için ayrı ayrı ya da havuçları önce ekleyerek tuzlu suda haşlayın. Sebzeler yumuşamalı ama dağılmamalıdır. Bezelyeyi son dakikalarda ekleyin. Süzüp tamamen soğutun; sıcak sebzeler mayonezin ayrışmasına neden olur.

## Turşu ve yeşillik

Kornişon turşuları küçük küpler hâlinde doğrayın. Turşu, salataya ekşi ve çıtır bir denge katar. Dereotunu ince kıyın.

## Sos ve birleştirme

Mayonez, süzme yoğurt, ezilmiş sarımsak, tuz ve karabiberi bir kapta karıştırın. Soğumuş sebzeleri, turşuyu ve dereotunu sosla nazikçe birleştirin. Fazla karıştırmak patatesleri ezer; spatula ile alttan üste doğru karıştırın.

## Servis

Salatayı servis kabına alıp yüzeyini düzeltin. Haşlanmış yumurta dilimleri, zeytin ve dereotu ile süsleyin. Buzdolabında en az bir saat dinlendirip soğuk servis edin. Halka kalıp kullanarak porsiyonluk şık sunumlar da yapabilirsiniz.

## Gıda güvenliği

Mayonez ve yoğurt içeren salatalar sıcak havada uzun süre dışarıda bırakılmamalıdır. Özellikle yaz davetlerinde salatayı buzdolabında tutun ve servis süresini kısa tutun.

## Önceden hazırlık

Sebzeleri bir gün önceden haşlayıp buzdolabında saklayabilirsiniz. Sosla birleştirme işlemini servis gününe bırakmak salatanın daha taze görünmesini sağlar. Kalabalık davetlerde salatayı iki kaba bölüp birini buzdolabında yedek tutmak, uzun süre masada kalmasını önler.

${NOT_TARIF}`,
    faq: [
      { q: "Rus salatası ile Amerikan salatası aynı mı?", a: "Türkiye'de çoğu zaman aynı salata için iki isim de kullanılır." },
      { q: "Rus salatası mayonezsiz yapılır mı?", a: "Evet. Tamamen süzme yoğurtla daha hafif bir versiyon hazırlanabilir." },
      { q: "Rus salatası kaç gün saklanır?", a: "Buzdolabında kapalı kapta bir iki gün içinde tüketilmelidir." },
    ],
    services: MUTFAK,
    related: ["patates-salatasi-tarifi", "makarna-salatasi-tarifi", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "makarna-salatasi-tarifi",
    title: "Makarna Salatası Tarifi: Sebzeli ve Yoğurtlu Seçenekler",
    metaTitle: "Makarna Salatası Tarifi: Yoğurtlu ve Zeytinyağlı Tarif",
    description: "Makarna salatası nasıl yapılır? Makarnayı al dente haşlama, mısır, turşu, biber ve ton balığı ile zenginleştirme, yoğurtlu ve zeytinyağlı sos seçenekleri.",
    audience: "cift",
    keywords: ["makarna salatası tarifi", "yoğurtlu makarna salatası", "ton balıklı makarna salatası", "piknik salatası", "gün salatası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Pikniklerin ve gün toplantılarının pratik yıldızı makarna salatası.",
    body: `Makarna salatası, pikniklerin, gün toplantılarının ve iş yerine götürülen öğle yemeklerinin pratik yıldızıdır. Önceden hazırlanabilir, kolayca taşınır ve herkes tarafından sevilir. Yoğurtlu kremsi bir versiyon ya da zeytinyağlı hafif bir versiyonla, elinizdeki malzemelere göre zenginleştirebilirsiniz.

## Malzemeler (6 kişilik)

- Yarım paket burgu ya da kalem makarna
- 1 su bardağı konserve mısır
- 4-5 adet kornişon turşu
- 1 kapya biber
- Yarım demet dereotu ya da maydanoz
- İsteğe göre 1 konserve ton balığı
- Yoğurtlu sos: 1 su bardağı yoğurt, 2 yemek kaşığı mayonez, 1 diş sarımsak, tuz
- Zeytinyağlı sos: 4 yemek kaşığı zeytinyağı, 1 limonun suyu, 1 tatlı kaşığı hardal, tuz, karabiber

## Makarnayı haşlama

Makarnayı bol tuzlu kaynar suda, paketteki süreden bir iki dakika kısa haşlayın. Salata için makarnanın hafif diri olması önemlidir; fazla pişen makarna sosla birleşince yumuşar. Süzdükten sonra soğuk sudan geçirip iyice süzün ve az zeytinyağıyla karıştırarak yapışmasını önleyin.

## Malzemeleri hazırlama

Turşuları ve kapya biberi küçük küpler hâlinde doğrayın. Mısırı süzün. Ton balığı kullanacaksanız yağını süzüp iri parçalara ayırın. Yeşillikleri ince kıyın.

## Yoğurtlu versiyon

Yoğurt, mayonez, ezilmiş sarımsak ve tuzu karıştırın. Soğumuş makarnayı, sebzeleri ve yeşillikleri sosla birleştirin. Bu versiyon kremsi ve doyurucudur.

## Zeytinyağlı versiyon

Zeytinyağı, limon suyu, hardal, tuz ve karabiberi çırparak bir sos hazırlayın. Makarna ve sebzelerle karıştırın. Bu versiyon daha hafiftir ve sıcak havada daha uzun süre taze kalır.

## Servis ve saklama

Makarna salatasını buzdolabında en az yarım saat dinlendirip soğuk servis edin. Yoğurtlu salatalar sıcak havada uzun süre dışarıda bırakılmamalıdır; piknikte soğutucu çanta kullanın. Kapalı kapta buzdolabında bir gün saklanabilir.

## İş yerine götürmek için

Makarna salatasını kapaklı porsiyonluk kaplara paylaştırarak haftanın birkaç günü için öğle yemeği hazırlayabilirsiniz. Sosu ayrı küçük bir kapta taşımak tazeliği korur.

${NOT_TARIF}`,
    faq: [
      { q: "Makarna salatası neden kuru olur?", a: "Makarna sosu emer. Servisten önce biraz daha sos ya da yoğurt ekleyerek kıvamı tazeleyebilirsiniz." },
      { q: "Makarna salatası için hangi makarna uygun?", a: "Burgu, kalem ya da kelebek gibi kısa makarnalar sosu iyi tutar." },
      { q: "Makarna salatası önceden hazırlanabilir mi?", a: "Evet. Bir gün önceden hazırlanıp buzdolabında saklanabilir." },
    ],
    services: MUTFAK,
    related: ["rus-salatasi-tarifi", "patates-salatasi-tarifi", "ton-balikli-salata-tarifi"],
  },
  {
    slug: "semizotu-salatasi-tarifi",
    title: "Semizotu Salatası Tarifi: Yoğurtlu ve Zeytinyağlı",
    metaTitle: "Semizotu Salatası Tarifi: Yoğurtlu ve Limonlu Semizotu",
    description: "Semizotu salatası nasıl yapılır? Semizotunu ayıklama ve yıkama, yoğurtlu sarımsaklı versiyon ile domatesli zeytinyağlı versiyon, servis ve saklama.",
    audience: "cift",
    keywords: ["semizotu salatası", "yoğurtlu semizotu", "semizotu tarifi", "yaz salatası", "yeşillik salatası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yazın en ferah yeşilliği: yoğurtlu ve zeytinyağlı semizotu salatası.",
    body: `Semizotu, yaz aylarında pazarlarda bolca bulunan, etli yaprakları ve hafif ekşimsi tadıyla bilinen bir yeşilliktir. Yoğurtla birleştiğinde cacığa benzer ferah bir meze, zeytinyağı ve domatesle hazırlandığında ise hafif bir salata olur. Kısa sürede hazırlanır ve sıcak yaz günlerinde iştah açar.

## Malzemeler (4 kişilik)

- 1 demet semizotu
- Yoğurtlu için: 1,5 su bardağı süzme yoğurt, 1-2 diş sarımsak, tuz, zeytinyağı
- Zeytinyağlı için: 1 domates, 1 salatalık, yarım kırmızı soğan, 3 yemek kaşığı zeytinyağı, yarım limonun suyu, tuz, isteğe göre ceviz

## Ayıklama ve yıkama

Semizotunun kalın ve sert saplarını ayırın; yaprakları ve ince sapları kullanın. Semizotu toprak tutabilir; bol suda birkaç kez yıkayıp süzgece alın. Kâğıt havluyla ya da salata kurutucuyla iyice kurutun. Islak yeşillikler salatanın sulanmasına neden olur.

## Yoğurtlu semizotu

Semizotunu iri doğrayın. Süzme yoğurdu ezilmiş sarımsak ve tuzla karıştırın, ardından semizotunu ekleyin. Servis tabağına alıp üzerine zeytinyağı gezdirin. Bu versiyon, cacık ve haydarinin yanında meze sofralarına çok yakışır.

## Zeytinyağlı semizotu

Semizotunu domates, salatalık ve ince doğranmış kırmızı soğanla bir kâseye alın. Zeytinyağı, limon suyu ve tuzla tatlandırın. Üzerine iri kırılmış ceviz serpmek salataya doyuruculuk ve çıtırlık katar.

## Servis

Semizotu salatasını servisten hemen önce hazırlayın ve soğuk servis edin. Izgara et, köfte ve balıkla iyi uyum sağlar. Yoğurtlu versiyonu sıcak yemeklerin yanında serinletici bir eşlikçi olur.

## Saklama

Semizotu taze tüketildiğinde en lezzetlidir. Yıkanmamış semizotunu buzdolabının sebzeliğinde, kâğıt havluya sararak kısa süre saklayabilirsiniz. Hazırlanmış salata ise aynı gün tüketilmelidir.

## Semizotunun mevsimi

Semizotu en taze ve bol hâlini yaz aylarında bulur. Pazardan alırken yaprakları dolgun, parlak ve solmamış demetleri seçin. Saplarının kırıldığında çıtır bir ses vermesi tazeliğin işaretidir. Balkonda saksıda da kolayca yetişebilen bir bitkidir; kendi semizotunuzu yetiştirmek yeni evinize küçük bir bahçe keyfi katar.

${NOT_TARIF}`,
    faq: [
      { q: "Semizotunun sapı yenir mi?", a: "İnce sapları yenebilir. Kalın ve sert saplar ayıklanmalıdır." },
      { q: "Semizotu nasıl yıkanır?", a: "Bol suda birkaç kez yıkayıp toprağın tamamen gittiğinden emin olun, ardından iyice kurutun." },
      { q: "Semizotu pişirilerek yenir mi?", a: "Evet. Kıymalı ya da zeytinyağlı semizotu yemeği de yapılabilir." },
    ],
    services: MUTFAK,
    related: ["cacik-tarifi", "coban-salatasi-tarifi", "balkonda-sebze-yetistirme"],
  },
  {
    slug: "ton-balikli-salata-tarifi",
    title: "Ton Balıklı Salata Tarifi: Pratik ve Doyurucu Öğle Yemeği",
    metaTitle: "Ton Balıklı Salata Tarifi: Mısırlı, Fasulyeli Pratik Salata",
    description: "Ton balıklı salata nasıl yapılır? Konserve ton balığı, yeşillik, mısır, fasulye ve yumurtayla doyurucu salata, limonlu hardallı sos ve yanına öneriler.",
    audience: "cift",
    keywords: ["ton balıklı salata", "ton balığı tarifleri", "doyurucu salata", "pratik öğle yemeği", "diyet salata"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Beş dakikada hazırlanan, protein dolu ton balıklı salata.",
    body: `Ton balıklı salata, konserve ton balığının yeşillikler ve sebzelerle buluştuğu, beş dakikada hazırlanan doyurucu bir öğündür. Yoğun iş günlerinde öğle yemeği, hafif akşam yemekleri ya da düğün öncesi daha dengeli beslenmek isteyen çiftler için pratik bir seçenektir. Elinizdeki malzemelere göre kolayca çeşitlendirebilirsiniz.

## Malzemeler (2 kişilik)

- 1 konserve ton balığı
- Yarım marul ya da bir avuç roka
- 1 domates
- 1 salatalık
- Yarım su bardağı konserve mısır
- Yarım su bardağı haşlanmış beyaz fasulye ya da nohut (isteğe bağlı)
- 1 haşlanmış yumurta
- Yarım kırmızı soğan
- Birkaç zeytin
- Sos için: 3 yemek kaşığı zeytinyağı, yarım limonun suyu, 1 tatlı kaşığı hardal, tuz, karabiber

## Hazırlık

Ton balığının yağını ya da suyunu süzün ve çatalla iri parçalara ayırın. Marulu yıkayıp iyice kurutun ve elinizle koparın. Domates ve salatalığı doğrayın, kırmızı soğanı ince halkalar hâlinde kesin. Mısır ve fasulyeyi süzüp durulayın.

## Sos

Zeytinyağı, limon suyu, hardal, tuz ve karabiberi küçük bir kavanoza koyup kapağını kapatarak çalkalayın. Hardal, sosun karışmasını ve kıvam almasını sağlar.

## Birleştirme

Geniş bir servis kâsesine yeşillikleri yayın. Üzerine domates, salatalık, mısır, fasulye ve soğanı ekleyin. Ton balığını ortaya yerleştirin, dörde bölünmüş yumurta ve zeytinlerle süsleyin. Sosu servisten hemen önce gezdirin.

## Dengeli bir öğün için

Ton balığı ve yumurta protein, fasulye ve nohut lif ve doyuruculuk sağlar. Yanına bir dilim tam buğday ekmeği eklemek salatayı tam bir öğün hâline getirir. Özel bir beslenme planı uyguluyorsanız porsiyonları ve içerikleri bir diyetisyenle planlamanız önerilir.

## Varyasyonlar

- Avokado ya da közlenmiş biber eklemek salatayı zenginleştirir.
- Makarna ile birleştirerek ton balıklı makarna salatası yapabilirsiniz.
- Yoğurtlu sos tercih edenler hardalı süzme yoğurtla değiştirebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Ton balıklı salata önceden hazırlanabilir mi?", a: "Malzemeler ayrı kaplarda hazırlanabilir. Sosu ve yeşillikleri servis anında birleştirmek tazeliği korur." },
      { q: "Hangi ton balığı tercih edilmeli?", a: "Su içinde ya da zeytinyağında konserve ton balığı kullanılabilir. Etiket bilgilerini kontrol edin." },
      { q: "Ton balıklı salata doyurucu mu?", a: "Ton balığı, yumurta ve baklagiller sayesinde doyurucu bir öğün olur." },
    ],
    services: MUTFAK,
    related: ["makarna-salatasi-tarifi", "dugun-oncesi-beslenme", "coban-salatasi-tarifi"],
  },
  {
    slug: "salata-sosu-cesitleri",
    title: "Salata Sosu Çeşitleri: Evde Hazırlanan 6 Pratik Sos",
    metaTitle: "Salata Sosu Tarifleri: Limonlu, Nar Ekşili, Yoğurtlu Sos",
    description: "Evde salata sosu nasıl yapılır? Limonlu zeytinyağı, nar ekşili, hardallı ballı, yoğurtlu, balzamikli ve tahinli sos tarifleri, oranlar ve saklama ipuçları.",
    audience: "cift",
    keywords: ["salata sosu tarifleri", "ev yapımı salata sosu", "nar ekşili sos", "hardallı ballı sos", "yoğurtlu salata sosu"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Sıradan bir salatayı özel kılacak, evde hazırlanan pratik soslar.",
    body: `İyi bir salata sosu, birkaç yaprak yeşilliği bile özel bir tabağa dönüştürebilir. Hazır soslar yerine evde birkaç dakikada hazırlanan soslar hem daha taze hem de damak zevkinize göre ayarlanabilir. Aşağıdaki altı temel sosu öğrenerek mutfağınızda her salataya uygun bir eşlikçi bulabilirsiniz.

## Malzemeler (her sos 2-4 kişilik salata için)

- Zeytinyağı
- Limon
- Nar ekşisi
- Hardal
- Bal
- Yoğurt
- Tahin
- Balzamik sirke ya da üzüm sirkesi
- Sarımsak, tuz, karabiber, sumak, kuru nane

## Temel oran

Klasik bir salata sosunda genellikle üç ölçü yağa bir ölçü ekşi malzeme kullanılır. Örneğin üç yemek kaşığı zeytinyağına bir yemek kaşığı limon suyu ya da sirke. Bu oranı damak zevkinize göre değiştirebilirsiniz. Sosu bir kavanozda çalkalamak, malzemelerin kolayca karışmasını sağlar.

## 1. Limonlu zeytinyağı sosu

Üç yemek kaşığı zeytinyağı, bir yemek kaşığı limon suyu, bir tutam tuz ve karabiber. Çoban salatası ve yeşil salatalar için en temel sostur.

**2. Nar ekşili sos:** Üç yemek kaşığı zeytinyağı, iki yemek kaşığı nar ekşisi, bir tatlı kaşığı sumak ve tuz. Gavurdağı ve roka salatalarına çok yakışır.

## 3. Hardallı ballı sos

Üç yemek kaşığı zeytinyağı, bir yemek kaşığı limon suyu ya da sirke, bir tatlı kaşığı hardal ve bir tatlı kaşığı bal. Tavuklu ve peynirli salatalar için idealdir.

**4. Yoğurtlu sos:** Yarım su bardağı yoğurt, bir diş ezilmiş sarımsak, bir yemek kaşığı zeytinyağı, kuru nane ve tuz. Makarna salatası ve közlenmiş sebzelerle uyumludur.

## 5. Balzamikli sos

Üç yemek kaşığı zeytinyağı, bir yemek kaşığı balzamik sirke, yarım tatlı kaşığı bal ve tuz. Domates, mozzarella ve roka ile hazırlanan salatalarda öne çıkar.

**6. Tahinli sos:** İki yemek kaşığı tahin, bir limonun suyu, bir diş sarımsak ve azar azar eklenen soğuk su. Kıvam akışkan olana kadar çırpın. Piyaz, falafel ve közlenmiş sebzelerle servis edilir.

## Saklama ve servis

Yağ ve sirke bazlı soslar buzdolabında kapalı kavanozda birkaç gün saklanabilir; kullanmadan önce çalkalayın. Yoğurtlu ve tahinli sosları ise bir iki gün içinde tüketin. Sosu salataya servisten hemen önce ekleyin; yeşillikler bekledikçe söner.

${NOT_TARIF}`,
    faq: [
      { q: "Salata sosu ne zaman eklenmeli?", a: "Servisten hemen önce eklenmelidir. Erken eklenen sos yeşilliklerin sönmesine neden olur." },
      { q: "Salata sosu nasıl saklanır?", a: "Yağ ve sirke bazlı soslar kapalı kavanozda buzdolabında birkaç gün saklanabilir." },
      { q: "Hardal sosa ne katar?", a: "Hardal, yağ ve ekşi malzemenin birbirine karışmasını kolaylaştırır ve hafif keskin bir tat verir." },
    ],
    services: MUTFAK,
    related: ["coban-salatasi-tarifi", "gavurdagi-salatasi-tarifi", "ton-balikli-salata-tarifi"],
  },
];
