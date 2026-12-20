import type { Guide } from "./types";

/** 147. dalga: yeni evliler için pratik ev yemekleri — mercimek çorbası, kuru fasulye, karnıyarık, tavuk sote, menemen, poğaça, sütlaç, zeytinyağlı taze fasulye. */
const D = "2026-12-19";

const NOT_TARIF = "> **Not:** Pişirme süreleri ocağa, fırına ve tencereye göre değişir; ilk denemede pişme durumunu kontrol ederek ilerleyin. Ölçüler standart su bardağı ve yemek kaşığına göredir. Alerjisi olan misafirler için malzemeleri önceden paylaşın.";

const MUTFAK = [
  { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
  { label: "Çeyiz", href: "/kategori/ceyiz" },
];

export const EK_YUZKIRKYEDI: Guide[] = [
  {
    slug: "mercimek-corbasi-tarifi",
    title: "Mercimek Çorbası Tarifi: Yeni Evliler İçin Kolay ve Pratik",
    metaTitle: "Mercimek Çorbası Tarifi: Lokanta Usulü Kolay Tarif",
    description: "Lokanta usulü kırmızı mercimek çorbası nasıl yapılır? Malzemeler, adım adım yapılışı, blender ile pürüzsüz kıvam, tereyağlı nane sosu ve yeni evliler için pratik ipuçları.",
    audience: "cift",
    keywords: ["mercimek çorbası tarifi", "lokanta usulü mercimek çorbası", "kırmızı mercimek çorbası", "kolay çorba tarifi", "yeni gelin yemek tarifleri"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Mutfağa yeni başlayan çiftlerin ilk öğrenmesi gereken tariflerden mercimek çorbası.",
    body: `Mercimek çorbası, Türk mutfağının en sevilen ve en kolay çorbalarından biridir. Az malzemeyle kısa sürede hazırlanır, doyurucudur ve hemen her öğüne yakışır. Mutfağa yeni başlayan çiftler için ilk öğrenilecek tariflerin başında gelir.

## Malzemeler (4–6 kişilik)

- 1,5 su bardağı kırmızı mercimek
- 1 adet kuru soğan
- 1 adet havuç
- 1 adet orta boy patates (isteğe bağlı, kıvam için)
- 1 yemek kaşığı un
- 2 yemek kaşığı sıvı yağ
- 1 tatlı kaşığı domates salçası (isteğe bağlı)
- 6–7 su bardağı sıcak su ya da et suyu
- Tuz, karabiber, kimyon

Üzeri için:
- 1 yemek kaşığı tereyağı
- 1 tatlı kaşığı pul biber
- 1 tatlı kaşığı kuru nane

## Yapılışı

1. Mercimeği suyu berraklaşana kadar yıkayıp süzün.
2. Tencerede sıvı yağı ısıtın, doğranmış soğanı pembeleşene kadar kavurun.
3. Doğranmış havuç ve patatesi ekleyip birkaç dakika kavurun.
4. Unu ve isteğe göre salçayı ekleyip kokusu çıkana kadar karıştırın.
5. Mercimeği ekleyin ve sıcak suyu ilave edin.
6. Kaynadıktan sonra kısık ateşte, mercimekler iyice yumuşayana kadar pişirin.
7. Çorbayı el blenderı ile pürüzsüz hale getirin.
8. Tuz, karabiber ve kimyonu ekleyip birkaç dakika daha kaynatın.

## Tereyağlı sos

Tereyağını küçük bir tavada eritin, pul biber ve naneyi ekleyip hafifçe kızdırın. Servis sırasında çorbanın üzerine gezdirin.

## Kıvam ayarı

Çorba çok koyu olursa sıcak su ekleyerek açabilirsiniz. Çok sulu olursa kapağı açık bir süre daha kaynatmak kıvamı koyulaştırır. Patates eklemek kremamsı bir doku sağlar.

## Servis

Limon dilimleri, kıtır ekmek ya da taze ekmekle servis edin. Lokanta usulü sunum için yanına turşu ve limon koymak klasik bir dokunuştur.

## Saklama

Mercimek çorbası buzdolabında kapalı kapta birkaç gün saklanabilir. Soğudukça koyulaşır; ısıtırken biraz su eklemek gerekebilir. Haftalık yemek planınıza eklemek için ideal bir tariftir.

${NOT_TARIF}`,
    faq: [
      { q: "Mercimek çorbası neden koyu olur?", a: "Mercimek pişip soğudukça suyu çeker. Isıtırken sıcak su ekleyerek kıvamı açabilirsiniz." },
      { q: "Mercimek çorbası blendersiz yapılır mı?", a: "Yapılabilir. Mercimek iyice pişince kendiliğinden dağılır, ancak blender daha pürüzsüz bir kıvam sağlar." },
      { q: "Mercimek çorbası kaç gün saklanır?", a: "Buzdolabında kapalı kapta birkaç gün saklanabilir." },
    ],
    services: MUTFAK,
    related: ["yeni-evliler-icin-mutfaga-baslangic", "yeni-evliler-icin-haftalik-yemek-plani", "dugun-corbasi-tarifi", "blender-ve-mutfak-robotu-secimi"],
  },
  {
    slug: "kuru-fasulye-tarifi",
    title: "Kuru Fasulye Tarifi: Etli, Tereyağlı ve Kıvamlı",
    metaTitle: "Etli Kuru Fasulye Tarifi: Lokanta Usulü Nasıl Yapılır?",
    description: "Lokanta usulü etli kuru fasulye nasıl yapılır? Fasulye ıslatma, haşlama, salçalı ve tereyağlı pişirme, düdüklü tencerede kuru fasulye ve servis önerileri.",
    audience: "cift",
    keywords: ["kuru fasulye tarifi", "etli kuru fasulye", "lokanta usulü kuru fasulye", "düdüklü tencerede kuru fasulye", "kuru fasulye nasıl yapılır"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Pilavın klasik eşi etli kuru fasulyeyi evde lokanta lezzetinde yapmak için tarif.",
    body: `Kuru fasulye, pilavla birlikte Türk sofralarının en klasik ikilisidir. Doyurucu, ekonomik ve hazırlaması kolay bir yemektir. Bir kez doğru yapmayı öğrendiğinizde, haftalık menünüzün vazgeçilmezi olur.

## Malzemeler (4–6 kişilik)

- 2 su bardağı kuru fasulye
- Kuşbaşı dana eti (küçük bir kâse dolusu, isteğe bağlı)
- 1 adet kuru soğan
- 1 yemek kaşığı domates salçası
- 1 tatlı kaşığı biber salçası
- 2 yemek kaşığı tereyağı
- 1 yemek kaşığı sıvı yağ
- Tuz, karabiber, pul biber
- Sıcak su

## Fasulye hazırlığı

Fasulyeleri bir gece önceden bol suda ıslatın. Sabah suyunu süzün, fasulyeleri yıkayın. Fasulyeleri birkaç dakika haşlayıp suyunu dökmek, sindirimi kolaylaştırdığı için birçok evde uygulanan bir yöntemdir.

## Yapılışı

1. Tencerede tereyağı ve sıvı yağı ısıtın. Eti ekleyip suyunu salıp çekene kadar kavurun.
2. Doğranmış soğanı ekleyip pembeleşene kadar kavurun.
3. Salçaları ekleyip kokusu çıkana kadar karıştırın.
4. Haşlanmış fasulyeleri ekleyin ve karıştırın.
5. Fasulyelerin üzerini geçecek kadar sıcak su ekleyin.
6. Kaynadıktan sonra kısık ateşte fasulyeler yumuşayana kadar pişirin.
7. Tuz ve baharatları pişmenin sonuna doğru ekleyin.

## Düdüklü tencerede kuru fasulye

Düdüklü tencere pişirme süresini kısaltır. Kavurma işleminden sonra fasulye ve suyu ekleyip kapağı kapatın. Su miktarını ve süreyi tencerenizin kullanım kılavuzuna göre ayarlayın. Kapağı açmadan önce buharın tamamen çıkmasını bekleyin.

## Kıvam

Lokanta usulü kuru fasulyenin suyu hafif koyu ve salçalı olmalıdır. Pişirme sonunda birkaç fasulyeyi kaşıkla ezip karıştırmak kıvamı koyulaştırır.

## Servis

Pilav, turşu, kuru soğan ve ayran kuru fasulyenin en iyi eşlikçileridir. Kuru fasulye ertesi gün daha da lezzetli olur; buzdolabında kapalı kapta saklayabilirsiniz.

## Etsiz kuru fasulye

Et kullanmak istemezseniz sıvı yağ ya da zeytinyağıyla etsiz kuru fasulye yapabilirsiniz. Bu versiyon soğuk da servis edilebilir.

${NOT_TARIF}`,
    faq: [
      { q: "Kuru fasulye neden geç pişer?", a: "Islatılmamış ya da eski fasulyeler geç pişer. Bir gece önceden ıslatmak ve tuzu sona eklemek pişmeyi kolaylaştırır." },
      { q: "Kuru fasulye düdüklü tencerede yapılır mı?", a: "Evet, süreyi belirgin şekilde kısaltır. Su miktarını tencere kılavuzuna göre ayarlayın." },
      { q: "Kuru fasulyeye tuz ne zaman eklenir?", a: "Pişmenin sonuna doğru eklemek fasulyenin daha iyi yumuşamasını sağlar." },
    ],
    services: MUTFAK,
    related: ["dugun-pilavi-tarifi", "etli-nohut-tarifi", "duduklu-tencere-secimi", "yeni-evliler-icin-haftalik-yemek-plani"],
  },
  {
    slug: "karniyarik-tarifi",
    title: "Karnıyarık Tarifi: Patlıcan ve Kıymayla Klasik Ev Yemeği",
    metaTitle: "Karnıyarık Tarifi: Fırında Karnıyarık Nasıl Yapılır?",
    description: "Fırında karnıyarık nasıl yapılır? Patlıcan hazırlama, acısını alma, kızartma ya da fırınlama, kıymalı iç harç ve sos için adım adım tarif; misafir sofrasına uygun sunum önerileri.",
    audience: "cift",
    keywords: ["karnıyarık tarifi", "fırında karnıyarık", "patlıcan yemeği", "kıymalı patlıcan", "misafir yemeği tarifi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz sofralarının klasiği karnıyarığı evde kolayca yapmak için adım adım tarif.",
    body: `Karnıyarık, patlıcanın en sevilen hallerinden biridir. Kıymalı iç harcı ve domates sosuyla hem ailenin hem misafirlerin beğenisini kazanır. İlk misafir ağırlamasında ya da kayınvalideye yapılacak bir davette güvenle hazırlanabilecek bir yemektir.

## Malzemeler (4 kişilik)

- 4 adet orta boy kemer patlıcan
- Yarım kâse kıyma
- 1 adet kuru soğan
- 2 adet sivri biber
- 2 adet domates
- 2 diş sarımsak
- 1 yemek kaşığı domates salçası
- Kızartmak için sıvı yağ (ya da fırınlamak için birkaç kaşık)
- Tuz, karabiber, pul biber
- Maydanoz

Sos için:
- 1 yemek kaşığı salça
- 1 su bardağı sıcak su

## Patlıcan hazırlığı

Patlıcanları alacalı soyun ve tuzlu suda bekletin. Bu işlem patlıcanın acısını alır ve daha az yağ çekmesini sağlar. Ardından iyice kurulayın.

## Patlıcanları pişirme

Geleneksel yöntemde patlıcanlar kızgın yağda her tarafı yumuşayana kadar kızartılır. Daha hafif bir versiyon için patlıcanları az yağla fırçalayıp fırında yumuşayana kadar pişirebilirsiniz. Kızartılan patlıcanları kâğıt havlu üzerine alarak fazla yağını süzün.

## İç harç

1. Tavada az yağla doğranmış soğanı kavurun.
2. Kıymayı ekleyip suyunu çekene kadar pişirin.
3. Doğranmış biber ve sarımsağı ekleyin.
4. Salça ve doğranmış domatesleri ilave edip birkaç dakika pişirin.
5. Tuz, karabiber ve doğranmış maydanozu ekleyip ocaktan alın.

## Fırınlama

1. Pişmiş patlıcanları fırın kabına dizin ve ortalarını bıçakla yarın.
2. Kaşıkla iç kısmını hafifçe açıp iç harcı doldurun.
3. Üzerlerine birer dilim domates ve biber koyun.
4. Salçayı sıcak suyla açıp kabın kenarından dökün.
5. Önceden ısıtılmış orta ısılı fırında sosu hafif çekene kadar pişirin.

## Servis

Karnıyarık pilav ve yoğurt ya da cacıkla servis edilir. Misafir sofralarında yanına bir salata eklemek dengeli bir menü oluşturur.

${NOT_TARIF}`,
    faq: [
      { q: "Patlıcanın acısı nasıl alınır?", a: "Alacalı soyulan patlıcanları tuzlu suda bekletip kurulamak acısını alır ve daha az yağ çekmesini sağlar." },
      { q: "Karnıyarık kızartmadan yapılır mı?", a: "Evet. Patlıcanları az yağla fırçalayıp fırında yumuşatmak daha hafif bir alternatiftir." },
      { q: "Karnıyarık önceden hazırlanabilir mi?", a: "Patlıcanları ve iç harcı önceden hazırlayıp servisten önce fırınlayabilirsiniz." },
    ],
    services: MUTFAK,
    related: ["yeni-evde-ilk-misafir-agirlama", "dugun-pilavi-tarifi", "firin-ve-ocak-secimi", "evde-birlikte-yemek-yapmak"],
  },
  {
    slug: "tavuk-sote-tarifi",
    title: "Tavuk Sote Tarifi: İş Çıkışı Hızlı Akşam Yemeği",
    metaTitle: "Tavuk Sote Tarifi: Sebzeli ve Pratik Tavuk Sote",
    description: "Sebzeli tavuk sote nasıl yapılır? Tavuğu sulandırmadan pişirme, biber ve domatesle sote, baharat seçimi, yanına pilav ya da makarna; iş çıkışı hızlı akşam yemeği için pratik tarif.",
    audience: "cift",
    keywords: ["tavuk sote tarifi", "sebzeli tavuk sote", "pratik akşam yemeği", "kolay tavuk yemeği", "yeni evliler için tarif"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Çalışan çiftler için kısa sürede hazırlanan sebzeli tavuk sote tarifi.",
    body: `Tavuk sote, iş çıkışı kısa sürede hazırlanabilen, hem doyurucu hem de hafif bir akşam yemeğidir. Az malzeme ve tek bir tava ile yapılır. Haftalık yemek planınızda en az bir kez yer alacak tariflerden biri olabilir.

## Malzemeler (2–3 kişilik)

- 2 adet tavuk göğsü ya da birkaç parça kemiksiz but
- 1 adet kuru soğan
- 2 adet sivri ya da kırmızı biber
- 1 adet domates ya da 1 yemek kaşığı salça
- 2 diş sarımsak
- 2 yemek kaşığı sıvı yağ ya da zeytinyağı
- Tuz, karabiber, kekik, pul biber
- İsteğe göre mantar

## Hazırlık

Tavukları kuşbaşı doğrayın. Sebzeleri de benzer büyüklükte doğramak eşit pişmelerini sağlar. Tavuğu pişirmeden önce kâğıt havluyla kurulamak, tavada su salmasını azaltır.

## Yapılışı

1. Geniş bir tavada yağı iyice ısıtın.
2. Tavukları ekleyin ve yüksek ateşte, karıştırmadan bir süre mühürleyin. Tavuk suyunu salarsa suyunu çekene kadar pişirin.
3. Doğranmış soğanı ekleyip birlikte kavurun.
4. Biberleri ve isteğe göre mantarı ekleyin.
5. Sarımsağı ekleyip kısa bir süre kavurun.
6. Domatesi ya da salçayı ekleyin, birkaç dakika pişirin.
7. Tuz ve baharatları ekleyip ocaktan alın.

## Sulanmaması için

Tavayı aşırı doldurmamak, tavuğu yüksek ateşte pişirmek ve tuzu sonda eklemek, tavuğun su salıp haşlanmış gibi olmasını önler. Kalabalık porsiyonlarda tavukları iki parti halinde mühürlemek daha iyi sonuç verir.

## Yanına ne gider?

Tavuk sote, pilav, bulgur pilavı, makarna ya da patates püresiyle servis edilebilir. Hafif bir akşam için yanına bir yeşil salata yeterlidir.

## Varyasyonlar

Krema eklenerek kremalı tavuk sote, köri ile baharatlı bir versiyon ya da kaşar peyniri ile fırında gratine bir versiyon hazırlanabilir. Farklı sebzelerle her hafta yeni bir lezzet deneyebilirsiniz.

## Birlikte mutfakta

Tavuk sote, iki kişinin birlikte hazırlaması kolay bir tariftir. Biri sebzeleri doğrarken diğeri tavuğu pişirebilir. Yeni evliler için mutfakta iş bölümü yapmanın keyifli bir başlangıcıdır.

${NOT_TARIF}`,
    faq: [
      { q: "Tavuk sote neden sulu olur?", a: "Tava aşırı doldurulduğunda ya da ateş yeterince yüksek olmadığında tavuk su salar. Partiler halinde ve yüksek ateşte pişirin." },
      { q: "Tavuk sote için hangi parça kullanılır?", a: "Tavuk göğsü daha hafif, kemiksiz but daha sulu ve lezzetli bir sonuç verir." },
      { q: "Tavuk sotenin yanına ne yapılır?", a: "Pilav, bulgur pilavı, makarna ya da patates püresi tavuk sotenin en iyi eşlikçileridir." },
    ],
    services: MUTFAK,
    related: ["yeni-evliler-icin-haftalik-yemek-plani", "evde-birlikte-yemek-yapmak", "yeni-evliler-icin-mutfaga-baslangic", "tava-seti-secimi"],
  },
  {
    slug: "menemen-tarifi",
    title: "Menemen Tarifi: Hafta Sonu Kahvaltısının Yıldızı",
    metaTitle: "Menemen Tarifi: Soğanlı mı Soğansız mı? Kolay Menemen",
    description: "Menemen nasıl yapılır? Domates, biber ve yumurtayla hazırlanan klasik menemen tarifi: malzemeler, adım adım yapılışı, soğanlı ve soğansız seçenek, sucuklu ve peynirli varyasyonlar.",
    audience: "cift",
    keywords: ["menemen tarifi", "menemen nasıl yapılır", "soğanlı menemen", "kahvaltılık tarif", "sucuklu menemen"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evlilerin hafta sonu kahvaltılarına sıcaklık katan klasik menemen tarifi.",
    body: `Menemen, Türk kahvaltısının en sevilen sıcak lezzetlerinden biridir. Birkaç malzeme ve tek bir tava ile kısa sürede hazırlanır. Yeni evlilerin hafta sonu kahvaltılarında birlikte hazırlayacağı ilk tariflerden biri olabilir.

## Malzemeler (2 kişilik)

- 2 adet olgun domates
- 2–3 adet sivri ya da çarliston biber
- 3 adet yumurta
- 1 yemek kaşığı tereyağı ya da zeytinyağı
- 1 adet küçük kuru soğan (isteğe bağlı)
- Tuz, karabiber, pul biber

## Yapılışı

1. Biberleri ince doğrayın. Domateslerin kabuğunu soyup küçük küpler halinde doğrayın ya da rendeleyin.
2. Tavada tereyağını eritin. Soğan kullanacaksanız önce soğanı kavurun.
3. Biberleri ekleyip yumuşayana kadar kavurun.
4. Domatesleri ekleyin ve suyunu biraz çekene kadar pişirin.
5. Tuz ve baharatları ekleyin.
6. Yumurtaları doğrudan tavaya kırın.
7. İsterseniz karıştırarak, isterseniz göz göz bırakarak yumurtalar istediğiniz kıvama gelene kadar pişirin.

## Soğanlı mı soğansız mı?

Menemene soğan konup konmayacağı, mutfaktaki en eğlenceli tartışmalardan biridir. Soğan, menemene hafif tatlımsı bir lezzet katar; soğansız menemen ise domates ve biberin tadını öne çıkarır. İkisi de lezzetlidir. Eşinizle ilk kahvaltıda bu tartışmayı yapmak kahvaltıya keyifli bir sohbet konusu ekler.

## Kıvam

Yumurtaları fazla pişirmemek menemenin yumuşak ve sulu kalmasını sağlar. Domatesleri fazla pişirmek ise sosun koyulaşmasına yol açar. Ocaktan aldıktan sonra tavanın sıcaklığıyla yumurtaların pişmeye devam ettiğini unutmayın.

## Varyasyonlar

- **Sucuklu menemen:** Sucukları önce tavada hafifçe kızartıp ardından biberleri ekleyin.
- **Peynirli menemen:** Pişmenin sonunda beyaz peynir ya da kaşar ekleyin.
- **Mantarlı menemen:** Biberlerle birlikte doğranmış mantar kavurun.

## Servis

Menemeni tavada, sıcak servis edin. Taze ekmek, zeytin, peynir ve demli çay ile hafta sonu kahvaltısı tamamlanır. Bakır sahan ya da döküm tava kullanmak hem sıcak tutar hem de sunumu güzelleştirir.

${NOT_TARIF}`,
    faq: [
      { q: "Menemene soğan konur mu?", a: "Bu tamamen tercih meselesidir. Soğan tatlımsı bir lezzet katar, soğansız menemen domates ve biberi öne çıkarır." },
      { q: "Menemen neden sulu olur?", a: "Domateslerin suyu yeterince çekilmeden yumurta eklenirse menemen sulu olabilir. Domatesleri biraz daha pişirin." },
      { q: "Menemende yumurta karıştırılır mı?", a: "İki şekilde de yapılır. Karıştırılan menemen daha homojen, göz göz bırakılan menemen daha farklı bir doku verir." },
    ],
    services: MUTFAK,
    related: ["kahvalti-sofrasi-hazirlama", "kahvalti-takimi-secimi", "evde-birlikte-yemek-yapmak", "tava-seti-secimi"],
  },
  {
    slug: "pogaca-tarifi",
    title: "Poğaça Tarifi: Misafir ve Kahvaltı İçin Yumuşacık Poğaça",
    metaTitle: "Poğaça Tarifi: Pamuk Gibi Peynirli Poğaça Nasıl Yapılır?",
    description: "Yumuşacık peynirli poğaça nasıl yapılır? Mayalı hamur hazırlama, mayalanma süresi, iç harç seçenekleri, şekil verme, pişirme ve sunum önerileri.",
    audience: "cift",
    keywords: ["poğaça tarifi", "peynirli poğaça", "yumuşak poğaça", "mayalı poğaça", "misafir poğaçası"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Kahvaltı ve misafir sofraları için pamuk gibi peynirli poğaça tarifi.",
    body: `Poğaça, kahvaltı sofralarının, çay saatlerinin ve misafir ağırlamanın vazgeçilmez hamur işidir. Yumuşacık dokusu ve peynirli iç harcıyla hem büyüklerin hem küçüklerin sevdiği bir lezzettir. Kız isteme, nişan ya da ilk misafir sofrasında güvenle hazırlanabilir.

## Malzemeler (yaklaşık bir tepsi)

Hamur için:
- 1 su bardağı ılık süt
- Yarım su bardağı sıvı yağ
- 1 paket kuru maya
- 1 tatlı kaşığı toz şeker
- 1 tatlı kaşığı tuz
- 1 adet yumurta (beyazı hamura, sarısı üzerine)
- Aldığı kadar un (yaklaşık 4 su bardağı)

İç harç için:
- Ufalanmış beyaz peynir
- Kıyılmış maydanoz ya da dereotu

Üzeri için:
- Yumurta sarısı
- Çörek otu ya da susam

## Yapılışı

1. Ilık süt, şeker ve mayayı bir kapta karıştırıp birkaç dakika bekletin. Mayanın köpürmesi aktif olduğunu gösterir.
2. Sıvı yağ, yumurta beyazı ve tuzu ekleyin.
3. Unu azar azar ekleyerek yumuşak ve ele hafif yapışan bir hamur yoğurun.
4. Hamurun üzerini örtüp ılık bir ortamda hacmi iki katına çıkana kadar mayalandırın.
5. Mayalanan hamurdan mandalina büyüklüğünde parçalar koparın.
6. Her parçayı elinizle açıp ortasına peynirli iç harcı koyun ve kapatın.
7. Yağlı kâğıt serili tepsiye aralıklı dizin ve üzerini örterek bir süre daha dinlendirin.
8. Üzerlerine yumurta sarısı sürüp çörek otu ya da susam serpin.
9. Önceden ısıtılmış orta ısılı fırında üzerleri altın rengi alana kadar pişirin.

## Yumuşak olması için

Hamura fazla un eklememek, mayalanma süresine sabırla uymak ve poğaçaları fırında fazla tutmamak yumuşaklığın sırrıdır. Fırından çıkan poğaçaların üzerini temiz bir bezle örtmek, buharla yumuşak kalmalarını sağlar.

## İç harç seçenekleri

Peynirin yanı sıra patatesli, kıymalı, zeytinli ya da kaşarlı iç harçlar da kullanılabilir. Misafir sofrası için iki farklı iç harç hazırlamak çeşitlilik sağlar.

## Saklama ve dondurma

Poğaçalar kapalı bir kapta bir iki gün yumuşaklığını korur. Pişmiş poğaçaları dondurup servis öncesi fırında ısıtabilirsiniz; bu yöntem kalabalık misafir hazırlıklarında büyük kolaylık sağlar.

${NOT_TARIF}`,
    faq: [
      { q: "Poğaça neden sert olur?", a: "Fazla un, yetersiz mayalanma ya da fırında fazla kalmak poğaçanın sertleşmesine yol açar." },
      { q: "Poğaça dondurulabilir mi?", a: "Evet. Pişmiş poğaçaları dondurup servis öncesi fırında ısıtabilirsiniz." },
      { q: "Poğaça hamuru ne kadar mayalanmalı?", a: "Hamurun hacmi iki katına çıkana kadar ılık bir ortamda mayalandırmak gerekir; süre ortam sıcaklığına göre değişir." },
    ],
    services: MUTFAK,
    related: ["tuzlu-kurabiye-tarifi", "kahvalti-sofrasi-hazirlama", "kiz-istemede-ikram", "yeni-evde-ilk-misafir-agirlama"],
  },
  {
    slug: "sutlac-tarifi",
    title: "Sütlaç Tarifi: Fırın Sütlaç ve Tencere Sütlacı",
    metaTitle: "Fırın Sütlaç Tarifi: Üstü Kızarmış Sütlaç Nasıl Yapılır?",
    description: "Fırın sütlaç nasıl yapılır? Pirinç haşlama, süt ve şeker ekleme, nişasta ile kıvam, fırında üstünü kızartma, tencere sütlacı seçeneği, soğutma ve servis.",
    audience: "cift",
    keywords: ["sütlaç tarifi", "fırın sütlaç", "sütlü tatlı tarifi", "tencere sütlacı", "kolay tatlı tarifi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Hafif ve sevilen sütlü tatlı fırın sütlacı evde yapmak için adım adım tarif.",
    body: `Sütlaç, Türk mutfağının en sevilen sütlü tatlılarından biridir. Hafif yapısı ve kolay hazırlanışıyla yemek sonrası, misafir sofraları ve kış akşamları için idealdir. Fırında üzeri kızartılan versiyonu ise sunumuyla da beğeni toplar.

## Malzemeler (6 kişilik)

- Yarım su bardağı pirinç
- 1 su bardağı su
- 5 su bardağı süt
- 1 su bardağı toz şeker
- 2 yemek kaşığı pirinç unu ya da buğday nişastası
- Yarım su bardağı soğuk süt (nişastayı açmak için)
- 1 paket vanilya (isteğe bağlı)

## Yapılışı

1. Pirinci yıkayıp süzün. Su ile birlikte tencereye alın ve pirinçler suyunu çekene kadar haşlayın.
2. Sütü ekleyip karıştırarak kaynamaya bırakın.
3. Süt kaynayınca şekeri ekleyin.
4. Pirinç unu ya da nişastayı soğuk sütle açın ve tencereye yavaş yavaş, sürekli karıştırarak ekleyin.
5. Kısık ateşte, dibi tutmaması için sürekli karıştırarak kıvam alana kadar pişirin.
6. İsterseniz vanilyayı ekleyip ocaktan alın.

## Fırın sütlaç

1. Sütlacı fırına dayanıklı kâselere paylaştırın.
2. Kâseleri derin bir fırın tepsisine dizin ve tepsiye kâselerin yarısına kadar soğuk su koyun. Bu yöntem sütlacın kesilmesini önler.
3. Önceden ısıtılmış fırının üst ızgarasında, üzerleri kızarana kadar pişirin.
4. Fırından çıkarıp oda sıcaklığına gelince buzdolabında soğutun.

## Tencere sütlacı

Fırın kullanmak istemezseniz sütlacı kâselere paylaştırıp soğutmanız yeterlidir. Üzerine tarçın serperek servis edebilirsiniz.

## Dibinin tutmaması için

Sütlü tatlılarda en sık yaşanan sorun tencerenin dibinin tutmasıdır. Kalın tabanlı bir tencere kullanmak, kısık ateşte pişirmek ve sürekli karıştırmak bu sorunu önler.

## Servis

Sütlaç soğuk servis edilir. Üzerine tarçın, dövülmüş fındık ya da fıstık serpilebilir. Misafir sofralarında küçük porselen kâselerde sunmak şık bir görünüm sağlar.

## Saklama

Sütlacı buzdolabında, üzeri kapalı olarak birkaç gün saklayabilirsiniz. Önceden hazırlanabilen bir tatlı olduğu için misafir hazırlıklarında zaman kazandırır.

${NOT_TARIF}`,
    faq: [
      { q: "Fırın sütlaç neden kesilir?", a: "Doğrudan yüksek ısıya maruz kalan sütlaç kesilebilir. Kâseleri soğuk su dolu bir tepside fırınlamak bunu önler." },
      { q: "Sütlaç sıcak mı soğuk mu yenir?", a: "Geleneksel olarak soğuk servis edilir. Buzdolabında birkaç saat soğutmak kıvamını oturtur." },
      { q: "Sütlaçta nişasta şart mı?", a: "Şart değildir, ancak pirinç unu ya da nişasta daha kıvamlı ve pürüzsüz bir sonuç verir." },
    ],
    services: MUTFAK,
    related: ["irmik-helvasi-tarifi", "sekerpare-tarifi", "yeni-evde-ilk-misafir-agirlama", "firin-kaplari-secimi"],
  },
  {
    slug: "zeytinyagli-taze-fasulye-tarifi",
    title: "Zeytinyağlı Taze Fasulye Tarifi: Klasik Yaz Yemeği",
    metaTitle: "Zeytinyağlı Taze Fasulye Tarifi: Rengi Kaçmayan Fasulye",
    description: "Zeytinyağlı taze fasulye nasıl yapılır? Fasulye ayıklama ve doğrama, soğan ve domatesle pişirme, rengini korumanın püf noktaları, soğuk servis önerileri.",
    audience: "cift",
    keywords: ["zeytinyağlı taze fasulye", "taze fasulye tarifi", "zeytinyağlı yemek tarifi", "yaz yemekleri", "hafif akşam yemeği"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yaz sofralarının vazgeçilmezi zeytinyağlı taze fasulyeyi evde yapmak için tarif.",
    body: `Zeytinyağlı taze fasulye, yaz sofralarının en sevilen hafif yemeklerinden biridir. Soğuk servis edildiği için önceden hazırlanabilir ve sıcak günlerde pratik bir öğün sunar. Vejetaryen misafirler için de güvenle hazırlanabilecek bir yemektir.

## Malzemeler (4 kişilik)

- Orta boy bir kâse dolusu taze fasulye
- 1 adet büyük kuru soğan
- 2 adet olgun domates
- Yarım çay bardağı zeytinyağı
- 1 tatlı kaşığı toz şeker
- Tuz
- 1 su bardağı sıcak su

## Fasulye hazırlığı

Fasulyelerin uçlarını kesin ve yan kenarlarındaki ipleri ayıklayın. Ardından ikiye ya da üçe bölerek doğrayın. Fasulyeleri yıkayıp süzün.

## Yapılışı

1. Tencereye zeytinyağını alın ve yemeklik doğranmış soğanı ekleyin. Soğanı yakmadan, yumuşayana kadar kavurun.
2. Kabuğu soyulup doğranmış domatesleri ekleyin ve birkaç dakika pişirin.
3. Fasulyeleri ekleyin, tuz ve şekeri serpin.
4. Sıcak suyu ekleyin; su fasulyeleri tamamen örtmemelidir. Zeytinyağlılar az suda kendi suyuyla pişer.
5. Kapağı kapatın ve kısık ateşte fasulyeler yumuşayana kadar pişirin.
6. Ocaktan alın ve tencerede soğumaya bırakın.

## Rengini korumanın püf noktaları

Şeker, fasulyenin rengini korumaya yardımcı olur. Fasulyeyi aşırı pişirmemek ve tencerenin kapağını kapalı tutmak da yeşil rengin kaybolmasını önler. Yemeği tencerede soğumaya bırakmak lezzetin oturmasını sağlar.

## Servis

Zeytinyağlılar oda sıcaklığında ya da soğuk servis edilir. Yanına yoğurt ve taze ekmek çok yakışır. Pilav ile birlikte ya da tek başına hafif bir akşam yemeği olarak sunulabilir.

## Saklama

Zeytinyağlı taze fasulye buzdolabında kapalı kapta birkaç gün saklanabilir. Önceden hazırlanabildiği için misafir sofralarında ve haftalık yemek planında zaman kazandırır.

## Diğer zeytinyağlılar

Aynı yöntemle barbunya, bezelye ve enginar gibi zeytinyağlılar da hazırlanabilir. Zeytinyağlılar Türk mutfağının vejetaryen dostu ve hafif yemek grubunu oluşturur.

${NOT_TARIF}`,
    faq: [
      { q: "Taze fasulyenin rengi neden kararır?", a: "Aşırı pişirme ve kapağı açık pişirmek rengin kararmasına yol açabilir. Bir miktar şeker eklemek rengi korumaya yardımcı olur." },
      { q: "Zeytinyağlı fasulye sıcak mı yenir?", a: "Geleneksel olarak oda sıcaklığında ya da soğuk servis edilir." },
      { q: "Zeytinyağlılarda neden az su kullanılır?", a: "Zeytinyağlı yemekler sebzenin kendi suyuyla pişer. Fazla su lezzeti ve kıvamı bozar." },
    ],
    services: MUTFAK,
    related: ["yeni-evliler-icin-haftalik-yemek-plani", "yeni-evliler-icin-mutfaga-baslangic", "yaz-dugunu-ikramlari", "mercimek-corbasi-tarifi"],
  },
];
