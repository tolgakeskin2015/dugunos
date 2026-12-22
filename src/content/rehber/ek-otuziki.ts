import type { Guide } from "./types";

/** 32. dalga: düğünü ertelemek, çeyiz sandığı, tesettür nikâh elbisesi, nişanda damat ne giyer, bekârlığa veda oyunları, anneden kıza düğün mektubu. */
const D = "2026-12-17";

export const EK_OTUZIKI: Guide[] = [
  {
    slug: "dugunu-ertelemek",
    title: "Düğünü Ertelemek: Tedarikçiler, Misafirler ve Sözleşmeler",
    metaTitle: "Düğünü Ertelemek: Tedarikçiler, Misafirler ve Sözleşmeler",
    description: "Düğünü ertelemek zorunda kalırsanız ne yapmalı? Önce yapılacaklar, sözleşme ve kapora durumu, tedarikçilerle yeni tarih, misafirlere duyuru metni ve resmî nikâh randevusu.",
    audience: "cift",
    keywords: ["düğünü ertelemek", "düğün erteleme", "düğün iptali kapora", "düğün tarihini değiştirmek", "düğün erteleme mesajı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Beklenmedik bir nedenle düğünü ertelemek gerektiğinde adım adım yapılacaklar ve misafirlere duyuru örnekleri.",
    body: `Sağlık, aile, iş ya da beklenmedik olaylar nedeniyle düğünü ertelemek gerekebilir. Bu zor bir karar ama doğru sırayla atılan adımlar hem maddi kaybı hem de stresi azaltır.

## İlk yapılacaklar

1. **Kararı netleştirin:** İki aileyle birlikte erteleme kararını kesinleştirin.
2. **Sözleşmeleri toplayın:** Mekân, fotoğrafçı, organizasyon, kuaför, müzik ve diğer tüm tedarikçilerin sözleşmelerini bir araya getirin.
3. **İptal ve erteleme maddelerini okuyun:** Kaporanın, ödemelerin ve tarih değişikliğinin hangi koşullarda yapılabileceğine bakın.
4. **Önce mekânla görüşün:** Mekânın müsait olduğu tarihler, diğer tedarikçilerin yeni tarihini belirler.

Sözleşme maddeleri için [Düğün firmasıyla sözleşme](/rehber/dugun-sozlesmesi-nelere-dikkat) yazımıza bakın.

## Tedarikçilerle görüşme

- Mekânla birkaç alternatif tarih belirleyin.
- Diğer tedarikçilere bu tarihleri sorun; en çok tedarikçinin müsait olduğu tarihi seçin.
- Erteleme koşullarını ve ödemelerin yeni tarihe aktarılıp aktarılmayacağını **yazılı** olarak alın.
- Yeni tarihte müsait olmayan bir tedarikçi varsa, kaporanın durumu için sözleşmedeki maddelere göre hareket edin.
- Anlaşmazlık olursa tüketici hakları konusunda bilgi almak için tüketici hakem heyetine ya da bir hukukçuya başvurabilirsiniz.

## Resmî nikâh randevusu

- Nikâh salonu randevunuzu belediyeyle görüşerek iptal edin ya da yeni tarihe taşıyın.
- Evlenme başvurusunun belirli bir süre geçerli olduğunu unutmayın; süre geçerse başvuruyu yenilemeniz gerekebilir. Bkz. [Evlilik başvurusu nasıl yapılır](/rehber/evlilik-basvurusu-nasil-yapilir).
- Bazı çiftler nikâhı planlanan tarihte sade bir törenle kıyıp düğünü erteler. Bkz. [Nikâh ve düğün aynı gün mü](/rehber/nikah-ve-dugun-ayni-gun).

## Misafirlere duyuru

Misafirlere olabildiğince erken haber verin. Örnek metin:

"Değerli misafirlerimiz, [tarih] tarihinde gerçekleştirmeyi planladığımız düğünümüzü zorunlu sebeplerle ertelemek durumunda kaldık. Yeni tarihi en kısa sürede sizlerle paylaşacağız. Anlayışınız için teşekkür ederiz. Sevgiyle, [Gelin] & [Damat]"

Yeni tarih belli olduğunda:

"Düğünümüzün yeni tarihi [tarih], yeri [mekân] olarak belirlenmiştir. Sizleri aramızda görmekten mutluluk duyacağız."

- Şehir dışından gelecek misafirleri ayrıca arayın; konaklama ve ulaşım planlarını değiştirmeleri gerekebilir.
- Dijital davetiye kullandıysanız bağlantıyı güncelleyin. Bkz. [Dijital davetiye](/rehber/dijital-davetiye).

## Kendinize iyi bakın

Erteleme kararı hayal kırıklığı yaratabilir. Bu duyguları eşinizle paylaşın ve yeni tarihi yeni bir başlangıç olarak görmeye çalışın. Stres yönetimi için [Düğün stresiyle başa çıkma](/rehber/dugun-stresiyle-basa-cikma) yazımıza göz atın.`,
    faq: [
      { q: "Düğün ertelenirse kapora geri alınır mı?", a: "Bu, her tedarikçinin sözleşmesindeki iptal ve erteleme maddelerine bağlıdır. Sözleşmeleri okuyup tedarikçilerle görüşmek ve anlaşmayı yazılı almak gerekir." },
      { q: "Düğünü ertelerken ilk ne yapılmalı?", a: "Kararı ailelerle netleştirdikten sonra tüm sözleşmeleri toplayıp iptal maddelerini okumak ve önce mekânla alternatif tarihleri görüşmek gerekir." },
      { q: "Misafirlere düğün ertelemesi nasıl duyurulur?", a: "Olabildiğince erken, kısa ve nazik bir mesajla duyurulur; yeni tarih belli olduğunda ikinci bir duyuru yapılır ve şehir dışı misafirler ayrıca aranır." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }, { label: "Düğün salonları", href: "/kategori/dugun-salonlari" }],
    related: ["dugun-sozlesmesi-nelere-dikkat", "dugun-tarihi-secimi", "dugun-gunu-aksilikler"],
  },
  {
    slug: "ceyiz-sandigi",
    title: "Çeyiz Sandığı: Geleneği, Seçimi ve İçine Konacaklar",
    metaTitle: "Çeyiz Sandığı: Geleneği, Seçimi ve İçine Konacaklar",
    description: "Çeyiz sandığı nedir, nasıl seçilir? Sandık geleneğinin anlamı, ahşap ve modern sandık türleri, içine konulacak çeyiz eşyaları, koruma ve saklama önerileri.",
    audience: "gelin",
    topic: "ceyiz",
    keywords: ["çeyiz sandığı", "çeyiz sandığı içine ne konur", "ahşap çeyiz sandığı", "sandık geleneği", "çeyiz sandığı modelleri"],
    image: "/images/kategori/ceyiz.webp",
    published: D,
    updated: D,
    excerpt: "Çeyiz sandığının anlamı, seçimi, içine konulacaklar ve çeyizin sandıkta nasıl korunacağı.",
    body: `Çeyiz sandığı, Anadolu'da kuşaktan kuşağa aktarılan en köklü geleneklerden biridir. Genç kızlar yıllar içinde hazırladıkları el emeği eşyaları bu sandıkta biriktirir. Bugün çeyiz daha çok dolaplarda ve kutularda saklansa da sandık, yeni evde hem dekoratif hem de anlam taşıyan bir parça olmaya devam ediyor.

## Geleneğin anlamı

- Sandık, gelinin baba evinden yeni evine taşıdığı emeğin ve hatıraların simgesidir.
- Birçok yörede sandık, gelin alma gününde damat evine taşınır ve sandığın başında bahşiş geleneği yaşanır. Bkz. [Gelin arabası önü kesme ve kapı tutma](/rehber/gelin-arabasi-onu-kesme).
- Bazı ailelerde sandık anneden kıza aktarılır.

Çeyizin sergilenmesi için [Çeyiz serme geleneği](/rehber/ceyiz-serme-gelenegi) yazımıza bakabilirsiniz.

## Sandık türleri

- **Ahşap oymalı sandık:** Geleneksel ve dekoratif; ceviz, ıhlamur gibi ağaçlardan.
- **Sedef kakmalı sandık:** Özel ve değerli bir parça; özenli bakım ister.
- **Modern sandık/puf:** Oturma pufu olarak da kullanılabilen, kapaklı modeller.
- **Bavul tipi sandık:** Vintage görünümlü, metal köşeli modeller.

## Seçerken dikkat edilecekler

1. **Boyut:** Yeni evinizde nereye koyacağınızı düşünün; yatak ucu, koridor ya da salon.
2. **Malzeme:** İç yüzeyin pürüzsüz olması kumaşların takılmasını önler.
3. **Havalandırma:** Nem ve küf için iç yüzeyin işlenmiş olmasına dikkat edin.
4. **Kilit:** Değerli eşyalar konulacaksa kilitli model tercih edilebilir.
5. **Taşıma:** Kulplu ve sağlam köşeli sandıklar taşınmayı kolaylaştırır.

## Sandığa neler konur?

- El işi örtüler, dantel ve oyalar,
- Nakışlı yastık kılıfları ve havlular,
- Yatak örtüsü, pike ve nevresimler,
- Bohçalar ve yazmalar,
- Aile yadigârı eşyalar,
- Kına gecesi kıyafeti ve hatıralar.

Çeyiz listesi için [Çeyiz listesi](/rehber/ceyiz-listesi) ve [Yatak odası çeyiz listesi](/rehber/yatak-odasi-ceyiz-listesi) yazılarımıza bakın.

## Sandıkta çeyizi korumak

- Eşyaları temiz ve tamamen kuru olarak yerleştirin.
- Kumaşları asitsiz kâğıt ya da pamuklu bezlere sarın.
- Lavanta keseleri ya da sedir ağacı parçaları güveye karşı doğal bir koruma sağlar; naftalin kokusu kumaşa sinebilir.
- Yılda bir iki kez sandığı açıp havalandırın ve eşyaların katlarını değiştirin.

Ayrıntılı saklama önerileri için [Çeyiz saklama](/rehber/ceyiz-saklama) yazımıza göz atın.`,
    faq: [
      { q: "Çeyiz sandığına neler konur?", a: "El işi örtüler, dantel ve oyalar, nakışlı yastık kılıfları, havlular, yatak örtüleri, bohçalar ve aile yadigârı eşyalar çeyiz sandığına konulur." },
      { q: "Çeyiz sandığında eşyalar nasıl korunur?", a: "Eşyalar temiz ve kuru yerleştirilmeli, asitsiz kâğıt veya pamuklu bezlere sarılmalı, lavanta ya da sedir ile güveye karşı korunmalı ve sandık düzenli havalandırılmalıdır." },
    ],
    services: [{ label: "Çeyiz", href: "/kategori/ceyiz" }, { label: "Ev tekstili", href: "/kategori/ev-tekstili" }],
    related: ["ceyiz-listesi", "ceyiz-saklama", "ceyiz-serme-gelenegi"],
  },
  {
    slug: "tesettur-nikah-elbisesi",
    title: "Tesettür Nikâh Elbisesi: Model, Renk ve Şal Uyumu",
    metaTitle: "Tesettür Nikâh Elbisesi: Model, Renk ve Şal Uyumu Rehberi",
    description: "Tesettür nikâh elbisesi nasıl seçilir? Sade ve şık modeller, beyaz dışı renk seçenekleri, kumaş, şal ve bone uyumu, nikâh sonrası yemek için kombin ve aksesuar önerileri.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["tesettür nikah elbisesi", "tesettür nikah kıyafeti", "tesettürlü nikah elbisesi modelleri", "nikah şalı", "kapalı nikah elbisesi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Nikâhı düğünden ayrı yapan ya da sade bir nikâh isteyen tesettürlü gelinler için elbise, renk ve şal önerileri.",
    body: `Nikâhı düğünden ayrı bir günde yapan ya da sade bir nikâh töreni planlayan tesettürlü gelinler, gelinlik yerine şık bir nikâh elbisesi tercih edebilir. Doğru model ve şal uyumuyla hem zarif hem de rahat bir görünüm elde etmek mümkün.

## Model seçenekleri

- **Uzun, akışkan elbise:** Şifon ya da krep kumaşla zarif ve rahat.
- **Kap veya pelerinli elbise:** Omuzlardan dökülen pelerin hem kapalı hem şık bir görünüm verir.
- **Takım:** Uzun etek ile işlemeli tunik ya da ceket kombini.
- **Dantel detaylı elbise:** Kollarda veya yakada dantel, gelin havasını korur.
- **Sade düz kesim:** Minimalist bir görünüm isteyenler için; aksesuarla zenginleştirilebilir.

## Renk seçimi

- **Beyaz ve kırık beyaz:** Klasik gelin havası.
- **Pudra ve şampanya:** Yumuşak, romantik ve fotoğrafta çok güzel durur.
- **Lila ve adaçayı yeşili:** İlkbahar ve yaz nikâhları için ferah.
- **Bej ve krem tonları:** Zamansız ve sonradan başka davetlerde de giyilebilir.

## Şal ve bone uyumu

- Şal, elbiseyle aynı ya da bir ton açık renk olabilir.
- İpek, şifon ve tül şallar nikâh için şık seçeneklerdir.
- Kumaşı kaygan şallar için kaymaz bone tercih edin.
- Şal bağlama modelini kuaförünüzle önceden deneyin; taç ya da broş ile tamamlayabilirsiniz.

Gelin başı için [Tesettür gelin başı](/rehber/tesettur-gelin-basi) yazımıza bakabilirsiniz.

## Kumaş ve mevsim

- Yaz nikâhları için şifon, krep ve pamuklu karışımlar serin tutar.
- Kış için saten, kadife detaylar ya da üzerine giyilecek şık bir kaban/pelerin.

## Aksesuar ve ayakkabı

- Sade bir elbiseyle göz alıcı bir broş ya da kemer,
- Küçük bir el çantası veya kese,
- Rahat, alçak topuklu ayakkabı; nikâh sonrası yemekte de rahat edersiniz.

## Nikâh sonrası yemek için

Nikâhın ardından küçük bir yemek düzenleyecekseniz, elbisenin oturma ve gün boyu rahatlık açısından uygun olduğuna dikkat edin. Bkz. [Küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi).

Genel nikâh elbisesi önerileri için [Nikâh elbisesi seçimi](/rehber/nikah-elbisesi-secimi), düğün için [Tesettür gelinlik seçimi](/rehber/tesettur-gelinlik-secimi) yazılarımıza göz atın.`,
    faq: [
      { q: "Tesettür nikâh elbisesi hangi renk olmalı?", a: "Beyaz ve kırık beyaz klasik seçimdir; pudra, şampanya, lila ve bej tonları da hem romantik hem sonradan giyilebilir seçeneklerdir." },
      { q: "Nikâhta şal elbiseyle aynı renk mi olmalı?", a: "Aynı ya da bir ton açık renk şal uyumlu durur; ipek, şifon ve tül şallar nikâh için şık seçeneklerdir." },
      { q: "Tesettürlü gelinler nikâhta gelinlik giymeli mi?", a: "Zorunlu değildir; nikâh ayrı bir günse ya da sade bir tören planlanıyorsa şık bir nikâh elbisesi tercih edilebilir." },
    ],
    services: [{ label: "Gelinlik", href: "/kategori/gelinlik" }, { label: "Abiye", href: "/kategori/abiye" }],
    related: ["tesettur-gelinlik-secimi", "tesettur-gelin-basi", "nikah-elbisesi-secimi"],
  },
  {
    slug: "nisanda-damat-ne-giyer",
    title: "Nişanda Damat Ne Giyer? Takım, Renk ve Kombin Önerileri",
    metaTitle: "Nişanda Damat Ne Giyer? Takım, Renk ve Kombin Önerileri",
    description: "Nişanda ve kız istemede damat ne giymeli? Takım elbise, ceket-pantolon kombini, renk seçimi, gelinin elbisesiyle uyum, kravatlı ve kravatsız seçenekler ve aksesuar önerileri.",
    audience: "damat",
    keywords: ["nişanda damat ne giyer", "nişan damat kıyafeti", "nişan takım elbise", "kız istemede damat ne giyer", "nişan için erkek kombin"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Nişan ve kız isteme için damadın kıyafet seçimi: takım, renk, gelinin elbisesiyle uyum ve aksesuarlar.",
    body: `Nişan, damadın düğünden önceki en resmî günlerinden biridir; ama düğün kadar ağır bir kıyafet gerektirmez. Amaç, şık ve gelinin elbisesiyle uyumlu bir görünümdür.

## Kız isteme ve söz

- Koyu renk bir takım elbise ya da ceket-pantolon kombini,
- Açık renk bir gömlek,
- Kravat isteğe bağlı; aile büyüklerinin olduğu resmî bir ortamda kravat tercih edilebilir.

Kız isteme hazırlığı için [Kız isteme rehberi](/rehber/kiz-isteme-rehberi) yazımıza bakın.

## Nişan

### Takım elbise

- Lacivert, koyu gri ve siyah takımlar güvenli ve şık seçimlerdir.
- Gündüz nişanlarında açık gri ve bej tonlar da tercih edilebilir.
- Düğünde smokin giyecekseniz nişanda daha sade bir takım ile farklılık yaratabilirsiniz.

### Ceket-pantolon kombini

Daha rahat bir nişan için koyu bir pantolon ile farklı renkte bir ceket (ör. lacivert ceket, gri pantolon) şık ve modern bir seçenektir.

### Kravat mı, papyon mu, hiçbiri mi?

- Resmî bir salon nişanında kravat ya da papyon,
- Ev ya da bahçe nişanında kravatsız, düğmesi açık bir gömlek de şık durur.

Seçim için [Papyon mu kravat mı](/rehber/papyon-mu-kravat-mi) yazımıza bakın.

## Gelinin elbisesiyle uyum

- Gelinin nişan elbisesinin rengini önceden öğrenin. Bkz. [Nişan elbisesi seçimi](/rehber/nisan-elbisesi-secimi).
- Kravat, mendil ya da yaka çiçeğinde gelinin elbisesindeki bir tonu kullanmak fotoğraflarda uyum sağlar.
- Gelin renkli bir elbise giyiyorsa damadın takımını nötr tonlarda tutmak dengeyi korur.

## Aksesuar ve ayakkabı

- Takımla uyumlu bir kemer ve ayakkabı; kemer ve ayakkabı aynı renkte olmalı. Bkz. [Damat ayakkabısı seçimi](/rehber/damat-ayakkabisi-secimi).
- Bir saat ve kol düğmesi,
- Yaka çiçeği isteğe bağlı. Bkz. [Damat yaka çiçeği](/rehber/damat-yaka-cicegi).

## Bakım ve son dokunuşlar

- Nişandan birkaç gün önce saç kesimi yaptırın; yeni kesim doğal görünsün. Bkz. [Damat saç modelleri](/rehber/damat-sac-modelleri).
- Takımı ütületin, ayakkabıları boyatın.
- Yüzükler için ölçünün doğru olduğundan emin olun. Bkz. [Yüzük ölçüsü nasıl öğrenilir](/rehber/yuzuk-olcusu-nasil-ogrenilir).`,
    faq: [
      { q: "Nişanda damat takım elbise mi giymeli?", a: "Takım elbise en yaygın seçimdir; daha rahat nişanlarda ceket-pantolon kombini de şık bir alternatiftir." },
      { q: "Nişanda damat hangi rengi giymeli?", a: "Lacivert, koyu gri ve siyah güvenli seçimlerdir; gündüz nişanlarında açık gri ve bej de tercih edilebilir. Gelinin elbisesiyle uyum gözetilmelidir." },
      { q: "Nişanda kravat takmak şart mı?", a: "Şart değildir. Resmî salon nişanlarında kravat ya da papyon tercih edilirken ev veya bahçe nişanlarında kravatsız bir görünüm de şık durur." },
    ],
    services: [{ label: "Damatlık", href: "/kategori/damatlik" }],
    related: ["nisan-elbisesi-secimi", "kiz-isteme-kiyafeti", "damat-takim-elbise-ve-smokin"],
  },
  {
    slug: "bekarliga-veda-oyunlari",
    title: "Bekârlığa Veda Oyunları: Eğlenceli ve Herkesin Katılacağı Fikirler",
    metaTitle: "Bekârlığa Veda Oyunları: Eğlenceli ve Katılımcı Oyun Fikirleri",
    description: "Bekârlığa veda partisi için eğlenceli oyunlar: gelini ne kadar tanıyorsun, anı kavanozu, görev kartları, fotoğraf avı ve sakin oyunlar; herkesin rahat edeceği öneriler.",
    audience: "gelin",
    keywords: ["bekarlığa veda oyunları", "bekarlığa veda partisi oyunları", "gelin hakkında sorular oyunu", "bekarlığa veda eğlence", "kız partisi oyunları"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Bekârlığa veda partisini eğlenceli kılacak, herkesin keyifle katılabileceği oyun fikirleri.",
    body: `Bekârlığa veda partisi, gelinin yakın arkadaşlarıyla eğlendiği, anı biriktirdiği bir gecedir. İyi seçilmiş oyunlar, birbirini tanımayan misafirleri de kaynaştırır. En önemli kural: Gelinin ve herkesin rahat edeceği, kimseyi utandırmayacak oyunlar seçmek.

## Gelini ne kadar tanıyorsun?

Gelin hakkında sorulardan oluşan bir bilgi yarışması:

- En sevdiği yemek ne?
- Damatla ilk nerede tanıştı?
- Çocukken ne olmak istiyordu?
- En sevdiği film ya da dizi hangisi?

Cevapları önceden gelinden alın; en çok doğru bilen küçük bir ödül kazansın. Benzer bir oyun damat hakkında da yapılabilir: Damada sorulan soruların cevaplarını gelin tahmin eder.

## Anı kavanozu

Her misafir, gelinle ilgili bir anıyı ya da ona bir dileğini küçük bir kâğıda yazar ve kavanoza atar. Gelin bu notları gecenin sonunda ya da düğünden sonra okur. Duygusal ve kalıcı bir hatıra olur.

## Görev kartları

Geline ve misafirlere küçük, eğlenceli görevler verilen kartlar:

- Bir şarkının nakaratını söyle,
- Grupla aynı pozda fotoğraf çek,
- Gelinle ilgili komik bir anını anlat.

Görevlerin herkesin rahat edeceği türden olmasına dikkat edin.

## Fotoğraf avı

Gecede çekilmesi gereken fotoğrafların listesi: gelinle bir selfie, grup zıplama fotoğrafı, en komik poz, gelinin kahkahası... Listeyi en önce tamamlayan kazanır.

## Şarkıyı tamamla

Bir şarkının ilk dizesi okunur, takımlar devamını tamamlamaya çalışır. Gelinin sevdiği şarkılardan bir liste hazırlayın.

## Sakin oyunlar

Herkes hareketli oyunlardan hoşlanmayabilir:

- Gelin için dilek kartları,
- Kutu oyunları ve tabu,
- Gelinin çocukluk fotoğraflarını tahmin etme.

## Organizasyon ipuçları

1. Oyunları gelinin kişiliğine göre seçin; sürprizlerden hoşlanmayan bir gelin için sakin bir program yapın.
2. Ödüller küçük ve eğlenceli olsun.
3. Bir kişiyi oyun sorumlusu yapın.
4. Fotoğraf köşesi için aksesuarlar hazırlayın. Bkz. [Düğün fotoğraf köşesi](/rehber/dugun-fotograf-kosesi).

Partinin genel planlaması için [Bekârlığa veda partisi fikirleri](/rehber/bekarliga-veda-partisi-fikirleri), damat için [Erkek bekârlığa veda](/rehber/erkek-bekarliga-veda) yazılarımıza bakın.`,
    faq: [
      { q: "Bekârlığa veda partisinde hangi oyunlar oynanır?", a: "Gelini ne kadar tanıyorsun bilgi yarışması, anı kavanozu, görev kartları, fotoğraf avı ve şarkıyı tamamla gibi herkesin katılabileceği oyunlar sık tercih edilir." },
      { q: "Bekârlığa veda oyunları seçerken nelere dikkat edilmeli?", a: "Gelinin ve misafirlerin rahat edeceği, kimseyi utandırmayacak oyunlar seçilmeli; gelinin kişiliğine göre hareketli ya da sakin bir program yapılmalıdır." },
    ],
    services: [{ label: "Organizasyon", href: "/kategori/organizasyon" }],
    related: ["bekarliga-veda-partisi-fikirleri", "erkek-bekarliga-veda", "kina-gecesi-oyunlari"],
  },
  {
    slug: "anneden-kiza-dugun-mektubu",
    title: "Anneden Kıza Düğün Mektubu: Örnekler ve Yazma Önerileri",
    metaTitle: "Anneden Kıza Düğün Mektubu: Örnekler ve Yazma Önerileri",
    description: "Gelin annesinin kızına yazacağı düğün mektubu için örnekler ve öneriler; babadan kıza ve gelinden anne-babaya teşekkür mektubu, mektubun ne zaman verileceği.",
    audience: "gelin",
    keywords: ["anneden kıza düğün mektubu", "kızıma düğün mektubu", "babadan kıza mektup düğün", "gelinden anneye mektup", "düğün günü mektup"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sabahı okunmak üzere anneden, babadan ya da gelinden yazılacak duygusal mektuplar için örnekler.",
    body: `Düğün sabahı okunan bir mektup, o günün en çok hatırlanan anlarından biri olur. Gelinin annesi ya da babası tarafından yazılan birkaç satır, yıllarca saklanan bir hatıraya dönüşür. Aşağıdaki örnekleri kendi anılarınızla kişiselleştirebilirsiniz.

## Anneden kıza mektup örneği

"Canım kızım,

Seni ilk kez kucağıma aldığım günü dün gibi hatırlıyorum. O minicik elleri tutarken, bir gün bu ellerin başka bir eli tutacağını düşünmek bile zordu. Bugün o gün geldi.

Seninle gurur duyuyorum: güçlü, merhametli ve kendi yolunu çizen bir kadın oldun. Yeni evinde de bu sıcaklığı taşıyacağını biliyorum.

Unutma, evlilik her gün yeniden seçilen bir yol arkadaşlığıdır. Sabırlı ol, konuş, dinle ve gülmeyi hiç bırakma. Bu evin kapısı sana her zaman açık, kalbim her zaman seninle.

Seni çok seviyorum.

Annen"

## Babadan kıza mektup örneği

"Güzel kızım,

Bugün seni bir başka eve uğurlarken içimde hem hüzün hem de büyük bir mutluluk var. Bisiklet sürmeyi öğrettiğim, okul kapısında beklediğim küçük kız, bugün beyazlar içinde yeni bir hayata adım atıyor.

Seçtiğin yol arkadaşının seni benim kadar seveceğine inanıyorum. Ne olursa olsun, babanın her zaman arkanda olduğunu bil.

Mutluluğun en büyük duam olsun.

Baban"

## Gelinden anne ve babaya teşekkür mektubu

"Sevgili annem ve babam,

Bugün beni bu güne getiren her şey için teşekkür ederim: uykusuz gecelerinize, sabrınıza, bana öğrettiğiniz her şeye. Yeni bir yuva kuruyorum ama içinde sizin bana verdiğiniz sevgi olacak.

Sizi çok seviyorum.

Kızınız"

Anne ve babaya hediyeyle birlikte verilebilir. Bkz. [Anne babaya teşekkür hediyesi](/rehber/anne-babaya-tesekkur-hediyesi).

## Mektup yazarken öneriler

1. **Somut anılar ekleyin:** Bir doğum günü, bir tatil, birlikte yaşanan komik bir an mektubu kişisel kılar.
2. **Nasihat değil, sevgi:** Kısa bir öğüt güzel olabilir; ama mektubun ağırlığı sevgi ve gurur olsun.
3. **El yazısı:** Bilgisayarda yazıp sonra el yazısıyla temize çekmek mektubu çok daha değerli kılar.
4. **Uzunluk:** Bir sayfa yeterlidir; düğün sabahı uzun bir mektubu okumak zor olabilir.

## Ne zaman verilir?

- **Düğün sabahı:** Gelin hazırlanırken; bu an hazırlık çekimlerinde çok duygusal kareler verir. Bkz. [Gelin sabahı hazırlık çekimi](/rehber/gelin-sabahi-hazirlik-cekimi).
- **Kına gecesi:** Kına yakılmadan önce.
- **Gelin alma öncesi:** Baba evinden çıkmadan önce.

İpucu: Makyaj yapılmadan önce okumak, gözyaşlarının makyajı bozmasını önler.`,
    faq: [
      { q: "Anne kızına düğün günü ne yazmalı?", a: "Somut anılar, kızıyla duyduğu gurur, yeni hayatı için iyi dilekler ve her zaman yanında olacağı mesajı içeren, bir sayfayı geçmeyen içten bir mektup yazılabilir." },
      { q: "Düğün mektubu ne zaman verilir?", a: "En yaygın olarak düğün sabahı gelin hazırlanırken verilir; kına gecesinde veya gelin alma öncesinde de verilebilir. Makyajdan önce okumak önerilir." },
    ],
    services: [{ label: "Fotoğraf & Video", href: "/kategori/fotograf-ve-video" }],
    related: ["anne-babaya-tesekkur-hediyesi", "gelin-sabahi-hazirlik-cekimi", "gelin-ve-damat-birbirine-hediye"],
  },
];
