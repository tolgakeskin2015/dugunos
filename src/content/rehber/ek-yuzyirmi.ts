import type { Guide } from "./types";

/** 120. dalga: eşiniz hastalandığında, evlilikte özür dilemek, ortak karar almak, çocuk sahibi olma konuşması, aynı evde yaşamaya alışmak, evlilikte kariyer kararları. */
const D = "2026-12-18";

export const EK_YUZYIRMI: Guide[] = [
  {
    slug: "esi-hastalandiginda",
    title: "Eşiniz Hastalandığında: Evlilikte Bakım ve Destek",
    metaTitle: "Eşi Hastalanınca Nasıl Destek Olunur? Öneriler",
    description: "Eşiniz hastalandığında nasıl destek olursunuz? Gündelik bakım, ev işlerini üstlenmek, doktor randevuları, duygusal destek, kendinizi ihmal etmemek ve aileden yardım istemek.",
    audience: "cift",
    keywords: ["eşim hasta", "eşe bakım", "hasta eşe destek", "evlilikte hastalık", "eşim hastalandığında ne yapmalıyım"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Basit bir soğuk algınlığından uzun bir tedaviye kadar, hastalık dönemlerinde birbirine destek olmanın yolları.",
    body: `Evlilik yeminlerinde sıkça geçen "hastalıkta ve sağlıkta" sözü, bir gün mutlaka gerçek hayatta karşınıza çıkar. Basit bir grip de olsa, daha uzun bir tedavi süreci de olsa, eşinizin hasta olduğu dönemler ilişkinizin en anlamlı sınavlarından biridir.

## Kısa süreli hastalıklarda

- Dinlenmesi için ortamı sessiz ve rahat tutun.
- Su, çorba ve hafif yiyecekler hazırlayın.
- Ev işlerini birkaç gün tamamen üstlenin.
- İlaç saatlerini hatırlatın ama ısrarcı olmayın.

Evinizde temel ilk yardım malzemeleri hazır olsun: [Evde ilk yardım çantası](/rehber/evde-ilk-yardim-cantasi)

## Doktor süreçlerinde

Muayene ve tahlillerde yanında olmak, randevuları takip etmek ve doktorun söylediklerini not almak büyük destektir. Ortak takviminize randevuları eklemek işinizi kolaylaştırır: [Evlilikte ortak takvim](/rehber/evlilikte-ortak-takvim)

## Duygusal destek

Hasta olan kişi kendini güçsüz, yük olmuş ya da huzursuz hissedebilir. Ona yük olmadığını hissettirmek, sabırla dinlemek ve küçük şeylerle moralini yükseltmek iyileşme sürecine katkı sağlar. Bazen yalnızca yanında oturmak bile yeterlidir.

## İş ve ev dengesi

Uzun süreli bir hastalıkta ev ve iş sorumlulukları bir kişinin üzerine kalabilir. İş yerinizle esnek çalışma imkânlarını konuşun ve ev işlerini sadeleştirin: [Evlilikte iş ve ev dengesi](/rehber/evlilikte-is-ve-ev-dengesi)

## Yardım istemekten çekinmeyin

Aileden, arkadaşlardan ya da komşulardan yemek, alışveriş ya da ev işi konusunda yardım istemek zayıflık değildir. Yardım tekliflerini kabul etmek, uzun süreçlerde gücünüzü korumanızı sağlar.

## Kendinizi ihmal etmeyin

Bakım veren eş de yorulur. Kendi uykunuza, beslenmenize ve kısa molalara dikkat edin. Uzun süreçlerde duygularınızı güvendiğiniz biriyle paylaşmak ya da bir uzmandan destek almak iyi gelir.

## Mahremiyete saygı

Eşinizin sağlık durumunu kiminle, ne kadar paylaşacağınıza birlikte karar verin. Sosyal medyada ya da geniş aile çevresinde onun istemediği bilgileri paylaşmayın.

> **Önemli:** Bu yazı genel bilgilendirme amaçlıdır, tıbbi tavsiye değildir. Belirtiler ağırlaşırsa ya da endişe verici bir durum olursa vakit kaybetmeden bir sağlık kuruluşuna başvurun.

## İyileştikten sonra

Hastalık dönemi geçtiğinde birbirinize teşekkür etmek ve bu süreçte neyin iyi geldiğini konuşmak, bir sonraki zor döneme daha hazırlıklı olmanızı sağlar.`,
    faq: [
      { q: "Eşim hastalandığında nasıl destek olabilirim?", a: "Dinlenmesi için ortamı rahat tutmak, ev işlerini üstlenmek, doktor süreçlerinde yanında olmak ve sabırla dinlemek en önemli destek yollarıdır." },
      { q: "Uzun süreli hastalıkta bakım veren eş ne yapmalı?", a: "Ev işlerini sadeleştirmeli, aileden ve arkadaşlardan yardım istemeli ve kendi uykusunu, beslenmesini ve molalarını ihmal etmemelidir." },
      { q: "Eşimin sağlık durumunu başkalarıyla paylaşmalı mıyım?", a: "Bunu eşinizle birlikte kararlaştırın. Onun istemediği bilgileri aile çevresinde ya da sosyal medyada paylaşmamak gerekir." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["evde-ilk-yardim-cantasi", "evlilikte-is-ve-ev-dengesi", "evlilikte-ortak-takvim"],
  },
  {
    slug: "evlilikte-ozur-dilemek",
    title: "Evlilikte Özür Dilemek: Samimi Bir Özür Nasıl Dilenir?",
    metaTitle: "Eşten Nasıl Özür Dilenir? Evlilikte Özrün Önemi",
    description: "Evlilikte özür dilemek neden önemlidir, samimi bir özür nasıl dilenir? Sorumluluk almak, mazeret üretmemek, doğru zaman, özrü kabul etmek ve aynı hatayı tekrarlamamak.",
    audience: "cift",
    keywords: ["eşten özür dilemek", "evlilikte özür", "samimi özür nasıl dilenir", "tartışmadan sonra barışmak", "özür mesajı eşe"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Tartışmaların ardından ilişkiyi onaran samimi bir özrün adımları.",
    body: `Her evlilikte kırgınlıklar ve hatalar olur. Önemli olan hiç hata yapmamak değil, hata yapıldığında ilişkiyi onarabilmektir. Samimi bir özür, kırgınlığı küçültür ve güveni yeniden kurar.

## Özür neden önemlidir?

Özür dilemek, karşınızdakinin duygusunu önemsediğinizi gösterir. Kimin haklı olduğundan çok, ilişkinin sağlığını önemsediğinizi anlatır. Özür dileyebilen çiftler, tartışmalardan daha hızlı toparlanır.

## Samimi bir özrün adımları

1. **Ne yaptığınızı açıkça söyleyin:** "Dün akşam seni dinlemeden sözünü kestim."
2. **Karşınızdakinin duygusunu kabul edin:** "Bunun seni kırdığını anlıyorum."
3. **Sorumluluk alın:** "Haklıydın, böyle yapmamalıydım."
4. **Ne yapacağınızı söyleyin:** "Bir dahaki sefere önce seni dinleyeceğim."

## Mazeret üretmeyin

"Özür dilerim ama sen de..." diye başlayan cümleler, özrü bir suçlamaya dönüştürür. Kendi payınıza odaklanın; karşı tarafın payını başka bir zaman, sakin bir şekilde konuşabilirsiniz.

## Doğru zaman

Öfke anında dilenen özür çoğu zaman yüzeysel kalır. Birkaç dakika sakinleştikten sonra, yüz yüze ve dikkatin dağılmadığı bir ortamda konuşmak daha etkilidir. Uzun süre beklemek ise kırgınlığın büyümesine yol açabilir.

## Özrü kabul etmek

Özür dilemek kadar özrü kabul etmek de önemlidir. Eşiniz samimi bir şekilde özür dilediğinde, konuyu sürekli yeniden açmak yerine onarıma izin verin. Hemen hazır hissetmiyorsanız, bunu nazikçe söyleyebilirsiniz: "Biraz zamana ihtiyacım var ama özrünü duydum."

## Aynı hatayı tekrarlamamak

Özrün en güçlü kanıtı davranış değişikliğidir. Aynı konuda tekrar tekrar özür dilemek, özrün değerini azaltır. Neyin değişmesi gerektiğini birlikte konuşun.

## Özür ve gurur

Bazen özür dilememizin önündeki en büyük engel gururdur. Özür dilemek, haksız olduğunuzu kabul etmek değil, ilişkinin sizin için önemli olduğunu göstermektir. Haklı olduğunuzu düşündüğünüz durumlarda bile, eşinizin kırılmasına yol açan tavrınız için özür dilemek mümkündür.

## Küçük jestler

Özrü bir çiçek, sevdiği bir yemek ya da kısa bir not ile desteklemek güzel bir jesttir; ama sözlü ve samimi bir özrün yerini tutmaz.

## Ne zaman destek almalı?

Aynı konular tekrar tekrar tartışmaya dönüşüyor ve özürler işe yaramıyorsa, bir çift danışmanından destek almak faydalı olabilir. İletişim için: [Evlilikte iletişim](/rehber/evlilikte-iletisim) Düğün dönemi tartışmaları için: [Düğün hazırlığında çift tartışmaları](/rehber/dugun-hazirliginda-cift-tartismalari)`,
    faq: [
      { q: "Eşten nasıl özür dilenir?", a: "Ne yaptığınızı açıkça söyleyerek, eşinizin duygusunu kabul ederek, sorumluluk alarak ve bundan sonra ne yapacağınızı belirterek samimi bir özür dileyebilirsiniz." },
      { q: "Özür dilerken nelerden kaçınılmalı?", a: "\"Ama sen de\" gibi mazeret ve suçlama içeren ifadelerden, öfke anında yüzeysel özürlerden ve aynı hatayı tekrar etmekten kaçınılmalıdır." },
      { q: "Özrü kabul etmek için hazır hissetmezsem ne yapmalıyım?", a: "Bunu nazikçe söyleyebilirsiniz; örneğin özrü duyduğunuzu ama biraz zamana ihtiyacınız olduğunu belirtmek onarım sürecini açık tutar." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Çiçekçi", href: "/kategori/cicekci" },
    ],
    related: ["evlilikte-iletisim", "dugun-hazirliginda-cift-tartismalari", "evlilikte-kiskanclik"],
  },
  {
    slug: "evlilikte-ortak-karar-almak",
    title: "Evlilikte Ortak Karar Almak: Büyük ve Küçük Kararlar İçin Yöntem",
    metaTitle: "Evlilikte Ortak Karar Nasıl Alınır? Pratik Yöntem",
    description: "Evlilikte ortak karar nasıl alınır? Ev, araba, taşınma ve büyük harcamalar gibi önemli kararlar için adımlar, farklı görüşleri uzlaştırmak, ailelerin rolü ve karar sonrası destek.",
    audience: "cift",
    keywords: ["evlilikte ortak karar", "eşimle karar veremiyoruz", "büyük kararlar evlilik", "çiftler karar alma", "evlilikte uzlaşma"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Ev, araba, taşınma ya da büyük harcamalar gibi kararları birlikte ve huzurla almak için bir yöntem.",
    body: `Evlilikte kararlar artık tek başına alınmaz. Yemekte ne pişeceği gibi küçük seçimlerden ev almak ya da başka bir şehre taşınmak gibi büyük kararlara kadar, birlikte karar vermeyi öğrenmek ilişkinin temel becerilerinden biridir.

## Küçük ve büyük kararları ayırın

Her kararı uzun bir tartışmaya dönüştürmek yorucudur. Gündelik konularda, örneğin market alışverişi ya da hafta sonu planı, sorumlu kişiye güvenmek işleri hızlandırır. Belirli bir tutarın üzerindeki harcamalar, ev, araba, taşınma ve iş değişikliği gibi kararlar ise mutlaka birlikte alınmalıdır.

## Karar adımları

1. **Konuyu açıkça tanımlayın:** Neye karar veriyoruz, ne zamana kadar?
2. **Bilgi toplayın:** Seçenekleri, maliyetleri ve sonuçlarını birlikte araştırın.
3. **Her birinizin önceliğini söyleyin:** Sizin için en önemli olan nedir?
4. **Seçenekleri karşılaştırın:** Artıları ve eksileri yazın.
5. **Karar verin ve takvim koyun:** Kim neyi, ne zaman yapacak?

## Farklı görüşleri uzlaştırmak

Görüşleriniz farklıysa, karşınızdakinin neden o seçeneği istediğini anlamaya çalışın. Çoğu zaman arkasındaki ihtiyaç ortaktır: güvenlik, rahatlık, birikim ya da aileye yakınlık. Bu ihtiyaçları karşılayan üçüncü bir seçenek bulmak mümkündür.

## Acele etmeyin

Büyük kararları tek bir konuşmada bitirmek zorunda değilsiniz. Konuyu konuşup birkaç gün düşünmek, duygusal değil daha dengeli kararlar almanızı sağlar.

## Ailelerin rolü

Aile büyüklerinin tecrübesinden faydalanmak değerlidir; ancak son karar çiftindir. Ailelerin görüşünü dinleyin, ama kararı birlikte verin ve birbirinizi aile önünde destekleyin: [Evlilikte aile ziyaretleri dengesi](/rehber/evlilikte-aile-ziyaretleri-dengesi)

## Paranın konuşulduğu kararlar

Büyük harcamalarda ortak bütçeyi ve borç durumunu birlikte değerlendirin: [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce) ve [Evlenmeden önce borçları konuşmak](/rehber/evlenmeden-once-borclari-konusmak)

## Sorumluluk paylaşımı

Karar verildikten sonra uygulama adımlarını da paylaşın. Örneğin bir taşınma kararında biriniz ev araştırmasını, diğeriniz bütçe ve nakliye işlerini üstlenebilir. Görevleri ortak takviminize eklemek, kararın hayata geçmesini kolaylaştırır.

## Karardan sonra

Bir karar beklendiği gibi sonuçlanmasa bile "Ben demiştim" demek yerine birlikte çözüm aramak, sonraki kararlarda güveni korur. Ortak verilen bir kararın sorumluluğu da ortaktır.

## Ne zaman destek almalı?

Aynı konuda sürekli anlaşamıyorsanız, tarafsız bir uzmandan destek almak yeni bir bakış açısı kazandırabilir: [Evlilikte iletişim](/rehber/evlilikte-iletisim)`,
    faq: [
      { q: "Evlilikte hangi kararlar birlikte alınmalı?", a: "Ev, araba, taşınma, iş değişikliği ve belirli bir tutarın üzerindeki harcamalar gibi önemli kararlar birlikte alınmalıdır." },
      { q: "Eşimle bir konuda anlaşamıyorsak ne yapmalıyız?", a: "Her birinizin önceliğini ve arkasındaki ihtiyacı anlamaya çalışın; çoğu zaman bu ihtiyaçları karşılayan üçüncü bir seçenek bulunabilir." },
      { q: "Ailelerin evlilikteki kararlara etkisi ne olmalı?", a: "Ailelerin görüşleri dinlenebilir ve tecrübelerinden faydalanılabilir, ancak son karar çiftin olmalı ve eşler birbirini desteklemelidir." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["evlilikte-ortak-butce", "evlilikte-iletisim", "evlilikte-aile-ziyaretleri-dengesi"],
  },
  {
    slug: "cocuk-sahibi-olma-konusmasi",
    title: "Çocuk Sahibi Olmak: Evlenmeden ve Evlendikten Sonra Konuşulacaklar",
    metaTitle: "Çocuk Sahibi Olma Konusu Eşle Nasıl Konuşulur?",
    description: "Çocuk sahibi olma konusu eşle nasıl konuşulur? Beklentiler, zamanlama, kariyer ve bütçe, ailelerin baskısı, farklı görüşleri uzlaştırmak ve uzman desteği hakkında öneriler.",
    audience: "cift",
    keywords: ["çocuk sahibi olmak konuşması", "evlilikte çocuk planı", "ne zaman çocuk yapmalı", "eşimle çocuk konusu", "aile baskısı çocuk"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Çocuk sahibi olma konusunu baskısız ve açık bir şekilde konuşmak için yol gösterici sorular.",
    body: `Çocuk sahibi olmak, evliliğin en büyük kararlarından biridir. Bu konuyu evlenmeden önce ve evlendikten sonra açıkça konuşmak, beklentilerin örtüşüp örtüşmediğini anlamanızı ve sürprizlerle karşılaşmamanızı sağlar.

## Evlenmeden önce

Evlilik öncesinde şu soruları konuşmak faydalıdır:

- İkimiz de çocuk istiyor muyuz?
- Kabaca ne zaman düşünüyoruz?
- Kaç çocuk hayal ediyoruz?
- Çocuk yetiştirme konusunda temel değerlerimiz neler?

Diğer önemli sorular için: [Evlilik öncesi sorulacak sorular](/rehber/evlilik-oncesi-sorulacak-sorular)

## Zamanlama

Bazı çiftler evlenir evlenmez, bazıları ise birkaç yıl sonra çocuk sahibi olmayı düşünür. İkinizin de kariyeri, eğitimi, evi ve bütçesi bu zamanlamayı etkiler. Kesin bir takvim yerine düzenli olarak konuşup birlikte değerlendirmek en sağlıklısıdır.

## Bütçe ve yaşam düzeni

Çocukla birlikte ev düzeni, iş planları ve giderler değişir. Ortak bütçenizi bu değişikliğe göre önceden düşünmek, kararı daha bilinçli almanızı sağlar: [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce)

## Ailelerin baskısı

"Ne zaman torun göreceğiz?" sorusu, evliliğin ilk yıllarında sık duyulur. Bu karar yalnızca çifte aittir. Aile büyüklerine kibarca ama net bir şekilde, zamanı geldiğinde kendi kararınızı vereceğinizi söyleyebilirsiniz. Eşinizi bu konuda yalnız bırakmayın; ortak bir tutum belirleyin.

## Farklı görüşler

Eşlerden biri daha erken, diğeri daha geç istiyorsa ya da biri emin değilse, bu farkı suçlamadan konuşun. Endişelerin arkasında genellikle kariyer, maddi güvence ya da hazır hissetmeme gibi anlaşılabilir nedenler vardır.

## Sağlık

Çocuk planlaması yapan çiftlerin önceden bir sağlık kontrolünden geçmesi önerilir. Evlilik öncesi sağlık raporu hakkında: [Evlilik sağlık raporu](/rehber/evlilik-saglik-raporu)

> **Not:** Sağlıkla ilgili sorularınızı mutlaka bir hekimle konuşun. Bu yazı yalnızca çiftler arasındaki iletişime dair genel önerileri içerir.

## Hassas durumlar

Bazı çiftler çocuk sahibi olma sürecinde beklemedikleri zorluklar yaşayabilir. Bu dönemde birbirinize destek olmak, birbirinizi suçlamamak ve gerekirse uzman desteği almak çok önemlidir. Bu konular çevreye açılmak zorunda değildir; mahremiyetinize saygı gösterin.

## Konuşmayı sürdürün

Bu konu bir kez konuşulup biten bir şey değildir. Hayatınız değiştikçe isteklerinizi yeniden konuşmak, ikinizin de kendini duyulmuş hissetmesini sağlar.`,
    faq: [
      { q: "Çocuk sahibi olma konusu ne zaman konuşulmalı?", a: "İdeal olarak evlenmeden önce temel beklentiler konuşulmalı, evlendikten sonra da hayat koşulları değiştikçe düzenli olarak yeniden değerlendirilmelidir." },
      { q: "Aileler torun konusunda baskı yaparsa ne yapılmalı?", a: "Bu kararın çifte ait olduğunu kibarca ama net bir şekilde söyleyin ve eşinizle ortak bir tutum belirleyin." },
      { q: "Eşler çocuk konusunda farklı düşünüyorsa ne yapmalı?", a: "Farkı suçlamadan konuşmak ve endişelerin arkasındaki nedenleri anlamak önemlidir; gerekirse bir uzmandan destek alınabilir." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Balayı", href: "/kategori/balayi" },
    ],
    related: ["evlilik-oncesi-sorulacak-sorular", "evlilikte-ortak-butce", "evlilik-saglik-raporu"],
  },
  {
    slug: "ayni-evde-yasamaya-alismak",
    title: "Aynı Evde Yaşamaya Alışmak: Yeni Evliler İçin Uyum Rehberi",
    metaTitle: "Evlenince Aynı Evde Yaşamaya Alışmak: Öneriler",
    description: "Evlendikten sonra aynı evde yaşamaya nasıl alışılır? Farklı uyku ve temizlik alışkanlıkları, ses ve ısı tercihleri, kişisel eşyalar ve küçük anlaşmazlıkları çözme yolları.",
    audience: "cift",
    keywords: ["evlenince birlikte yaşamak", "yeni evli uyum", "farklı alışkanlıklar evlilik", "eşimin dağınıklığı", "evlilikte ilk ay"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Farklı alışkanlıklarla aynı evi paylaşırken küçük sürtüşmeleri büyümeden çözmek için öneriler.",
    body: `Birbirinizi ne kadar iyi tanırsanız tanıyın, aynı evde yaşamaya başlamak yeni alışkanlıklar keşfetmek demektir. Diş macununun kapağı, havlunun yeri, odanın sıcaklığı ya da yatma saati gibi küçük konular, ilk aylarda beklenmedik tartışmalara yol açabilir. İyi haber şu ki bunlar çok normaldir ve konuşarak kolayca çözülür.

## Farklı uyku alışkanlıkları

Biriniz erken yatıp erken kalkarken diğeriniz gece kuşu olabilir. Ortak bir yatma saati belirlemek, hafif uyuyan eş için kulak tıkacı ya da göz bandı kullanmak ve sabah sessiz hazırlanmak dengeyi kurar. Uyku düzeni için: [Düğün öncesi uyku düzeni](/rehber/dugun-oncesi-uyku-duzeni)

## Temizlik ve düzen standartları

Birinize göre "toplu" olan ev, diğerine göre dağınık olabilir. Her odanın asgari düzenini birlikte tanımlayın: Ortak alanlar toplu kalsın, kişisel köşeler biraz daha serbest olabilir. Haftalık temizlik planı yapmak tartışmayı azaltır: [Haftalık ev temizliği planı](/rehber/haftalik-ev-temizligi-plani)

## Ev işleri

Ev işlerini kimin yapacağını varsaymak yerine açıkça konuşun. Her birinizin sevdiği ve sevmediği işleri paylaşmak adil bir düzen kurmanızı sağlar: [Evlilikte ev işleri paylaşımı](/rehber/evlilikte-ev-isleri-paylasimi)

## Isı, ses ve ışık

Klimanın derecesi, televizyonun sesi, perdelerin açık ya da kapalı olması gibi tercihler farklı olabilir. Orta bir nokta bulun ya da odalara göre esneklik tanıyın; örneğin üşüyen eşe ince bir battaniye, ses hassasiyeti olana kulaklık.

## Kişisel eşyalar ve alan

Her birinizin kendi eşyaları için bir dolap, çekmece ya da köşesi olması, ev paylaşımını kolaylaştırır. Birlikte yaşarken de yalnız kalabileceğiniz zamanlara ihtiyaç duyabilirsiniz: [Evlilikte kişisel alan](/rehber/evlilikte-kisisel-alan)

## Küçük şeyleri büyütmeyin

Her alışkanlık farkını tartışma konusu yapmak yorucudur. Kendinize şunu sorun: "Bu gerçekten önemli mi, yoksa sadece alışkın olmadığım bir şey mi?" Bazı farkları kabullenmek, bazılarını ise nazikçe konuşmak gerekir.

## Konuşma şekli

"Hep dağıtıyorsun" yerine "Akşamları salon toplu olunca daha rahat ediyorum" demek, karşınızdakini savunmaya geçirmeden ihtiyacınızı anlatır: [Evlilikte iletişim](/rehber/evlilikte-iletisim)

## Zaman tanıyın

İlk birkaç ay uyum dönemidir. Zamanla ortak bir düzen oluşur ve bugün tartıştığınız pek çok şey, birkaç ay sonra fark etmediğiniz alışkanlıklara dönüşür: [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili)`,
    faq: [
      { q: "Evlenince birlikte yaşamaya alışmak ne kadar sürer?", a: "Her çift için farklıdır, ancak genellikle ilk birkaç ay uyum dönemidir ve zamanla ortak bir düzen oluşur." },
      { q: "Eşler farklı temizlik standartlarına sahipse ne yapılmalı?", a: "Her odanın asgari düzenini birlikte tanımlamak, ortak alanları toplu tutmak ve haftalık bir temizlik planı yapmak işe yarar." },
      { q: "Küçük alışkanlık farkları nasıl konuşulmalı?", a: "Suçlayıcı ifadeler yerine kendi ihtiyacınızı anlatan cümlelerle, sakin bir zamanda konuşmak en etkili yoldur." },
    ],
    services: [
      { label: "Ev tekstili", href: "/kategori/ev-tekstili" },
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["evlilikte-ev-isleri-paylasimi", "evlilikte-kisisel-alan", "evliligin-ilk-yili"],
  },
  {
    slug: "evlilikte-kariyer-kararlari",
    title: "Evlilikte Kariyer Kararları: İş Değişikliği, Eğitim ve Taşınma",
    metaTitle: "Evlilikte Kariyer Kararları Nasıl Alınır?",
    description: "Evlilikte iş değişikliği, yüksek lisans, iş için şehir değiştirme gibi kariyer kararları nasıl alınır? Eşin desteği, bütçe planı, zaman dengesi ve iki kariyeri birlikte yürütmek.",
    audience: "cift",
    keywords: ["evlilikte kariyer", "eşimin işi için taşınmak", "evliyken yüksek lisans", "iş değişikliği evlilik", "iki kariyerli çift"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Birinizin ya da ikinizin kariyerini etkileyen kararları birlikte ve adil şekilde almak için öneriler.",
    body: `Evlilikte kariyer kararları artık yalnızca bir kişiyi değil, iki kişinin hayatını etkiler. Yeni bir iş teklifi, yüksek lisans, iş için başka bir şehre taşınmak ya da kendi işini kurmak gibi kararlar, birlikte konuşulduğunda hem daha sağlıklı alınır hem de ilişkiyi güçlendirir.

## Erken paylaşın

Bir iş teklifi ya da eğitim fırsatı düşünüyorsanız, karar aşamasına gelmeden eşinizle paylaşın. Son anda öğrenilen bir karar, içeriği ne olursa olsun kırgınlık yaratabilir.

## Etkileri birlikte değerlendirin

- **Bütçe:** Gelir değişecek mi, geçiş döneminde nasıl idare edilecek?
- **Zaman:** Çalışma saatleri, seyahat ve ders programı ev düzenini nasıl etkileyecek?
- **Yer:** Taşınma gerekiyor mu, eşin işi ve aile yakınlığı ne olacak?
- **Uzun vadeli hedefler:** Bu karar ortak planlarınıza nasıl uyuyor?

Bütçe tarafı için: [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce)

## İş için taşınmak

Eşlerden birinin işi için şehir değiştirmek, diğer eşin işini, sosyal çevresini ve aileye yakınlığını etkiler. Bu kararı birlikte, taşınan şehirdeki iş imkânlarını da araştırarak verin: [Evlenip başka şehre taşınmak](/rehber/evlenip-baska-sehre-tasinmak)

## Eğitim dönemleri

Yüksek lisans ya da uzun bir eğitim döneminde ev işleri ve bütçe yükü geçici olarak diğer eşe kayabilir. Bu dönemin ne kadar süreceğini ve sonrasında dengenin nasıl kurulacağını önceden konuşun.

## İki kariyeri birlikte yürütmek

İki eşin de kariyeri önemlidir. Bir dönemde birinizin, başka bir dönemde diğerinizin önceliği öne çıkabilir. Bu sırayı adil bir şekilde konuşmak, kimsenin kendini sürekli geri planda hissetmemesini sağlar.

## Destek olmak

Eşinizin kariyer hedeflerine ilgi göstermek, başarılarını kutlamak ve zor dönemlerde moral vermek evliliği güçlendirir. Yoğun dönemlerde ev işlerini geçici olarak üstlenmek de güzel bir destektir: [Evlilikte iş ve ev dengesi](/rehber/evlilikte-is-ve-ev-dengesi)

## Ortak karar yöntemi

Büyük kariyer kararlarında seçenekleri yazmak, artı ve eksileri birlikte değerlendirmek ve acele etmemek işinizi kolaylaştırır: [Evlilikte ortak karar almak](/rehber/evlilikte-ortak-karar-almak)

## Planlar değişebilir

Kariyer planları hayat boyunca değişir. Bugün alınan bir karar birkaç yıl sonra yeniden değerlendirilebilir; önemli olan bu değişiklikleri her zaman birlikte konuşmaktır.`,
    faq: [
      { q: "Evlilikte iş değişikliği kararı nasıl alınır?", a: "Fırsatı erken paylaşmak, bütçeye, zamana, yaşam yerine ve ortak hedeflere etkisini birlikte değerlendirmek ve acele etmemek en sağlıklı yoldur." },
      { q: "Eşimin işi için başka şehre taşınmalı mıyım?", a: "Bu kararı, sizin işiniz, sosyal çevreniz ve aileye yakınlık gibi etkileri birlikte değerlendirerek ve yeni şehirdeki imkânları araştırarak verin." },
      { q: "Evliyken yüksek lisans yapmak zor mu?", a: "Planlama ile mümkündür. Eğitim süresince ev işleri ve bütçe yükünün nasıl paylaşılacağını önceden konuşmak işleri kolaylaştırır." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["evlilikte-is-ve-ev-dengesi", "evlenip-baska-sehre-tasinmak", "evlilikte-ortak-karar-almak"],
  },
];
