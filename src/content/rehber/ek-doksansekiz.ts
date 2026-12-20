import type { Guide } from "./types";

/** 98. dalga: gelinlikçiye, damatlıkçıya, kına organizasyonuna ve DJ-orkestraya sorulacak sorular; kiler ve erzak düzeni; yeni ev bakım takvimi. */
const D = "2026-12-18";

export const EK_DOKSANSEKIZ: Guide[] = [
  {
    slug: "gelinlikciye-sorulacak-sorular",
    title: "Gelinlikçiye Sorulacak Sorular: Kontrol Listesi",
    metaTitle: "Gelinlikçiye Sorulacak Sorular ve Sözleşme Kontrolü",
    description: "Gelinlik mağazasında hangi sorular sorulmalı? Model, kumaş, prova sayısı, tadilat, teslim tarihi, kiralama koşulları ve sözleşme için gelinlikçiye sorulacak sorular listesi.",
    audience: "gelin",
    topic: "gelinlik",
    keywords: ["gelinlikçiye sorulacak sorular", "gelinlik alırken sorulacaklar", "gelinlik sözleşmesi", "gelinlik prova sayısı", "gelinlik teslim tarihi"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Gelinlik mağazasında karar vermeden önce sormanız gereken sorular.",
    body: `Gelinlik mağazasına giden çoğu gelin, beğendiği modelin heyecanıyla önemli detayları sormayı unutur. Oysa prova sayısı, tadilat kapsamı ve teslim tarihi gibi konular, düğün öncesi son haftalarda büyük stres kaynağı olabilir. Genel seçim süreci için: [Gelinlik seçimi rehberi](/rehber/gelinlik-secimi-rehberi)

## Model ve kumaş hakkında

1. Bu model sıfır mı üretilecek, yoksa mağazadaki numune mi satılıyor?
2. Kumaşın içeriği nedir; ağırlığı ve nefes alması nasıl?
3. Aynı modelin farklı renk tonları (beyaz, kırık beyaz, şampanya) var mı?
4. Kol, yaka ya da kuyruk gibi detaylarda değişiklik yapılabilir mi?

Kumaş farkları için: [Gelinlik kumaşları](/rehber/gelinlik-kumaslari)

## Ölçü, prova ve tadilat

5. Ölçüler ne zaman alınacak ve kaç prova yapılacak?
6. Tadilat fiyata dahil mi; hangi değişiklikler ek ücretli?
7. Son prova düğüne kaç gün kala yapılacak?
8. Kilo değişimi olursa son provada düzeltme yapılabilir mi?

Prova süreci için: [Gelinlik provası](/rehber/gelinlik-provasi) ve [Gelinlik tadilatı](/rehber/gelinlik-tadilati)

## Teslim ve sonrası

9. Gelinlik hangi tarihte teslim edilecek?
10. Teslimde ütü ve buharlama yapılıyor mu?
11. Gelinlik askısı ve koruyucu kılıf veriliyor mu?
12. Düğün sonrası temizlik hizmeti var mı?

## Kiralamada ek sorular

Gelinliği kiralıyorsanız şunları da netleştirin: kaç gün elinizde kalacak, iade nasıl yapılacak, leke ya da yırtık olursa ne olacak, depozito var mı? Karşılaştırma için: [Gelinlik kiralama mı, satın alma mı?](/rehber/gelinlik-kiralama-mi-satin-alma-mi)

## Aksesuarlar

13. Duvak, jüpon, eldiven gibi aksesuarlar dahil mi?
14. Aksesuarlar ayrı alınacaksa gelinlikle aynı tonda bulunabilir mi?

## Ödeme ve iptal

15. Kapora oranı ve kalan ödemenin zamanı nedir?
16. Düğün iptal olursa ya da ertelenirse ne olur?

Kapora konusu için: [Düğün iptalinde kapora iadesi](/rehber/dugun-iptalinde-kapora-iadesi)

## Mağaza ziyareti öncesi hazırlık

Randevuya giderken düğün tarihinizi, mekânın türünü ve beğendiğiniz modellerin fotoğraflarını yanınızda götürün. Gelinliği deneyeceğiniz gün giyeceğiniz iç çamaşırına ve yaklaşık topuk yüksekliğindeki bir ayakkabıya dikkat edin. Fikrine güvendiğiniz bir ya da iki kişiyle gitmek, kararı kolaylaştırır.

## Sözleşmeye yazdırın

Sözlü verilen tüm sözleri sözleşmeye yazdırın: model adı ya da fotoğrafı, renk, teslim tarihi, prova sayısı, dahil olan tadilatlar ve aksesuarlar. Mağazadan çıkmadan önce sözleşmenin bir kopyasını alın.`,
    faq: [
      { q: "Gelinlikçiye ilk ne sorulmalı?", a: "Modelin sıfır mı üretileceği yoksa numune mi olduğu, teslim tarihi ve kaç prova yapılacağı ilk netleştirilmesi gereken konulardır." },
      { q: "Gelinlikte tadilat fiyata dahil mi?", a: "Mağazadan mağazaya değişir; hangi tadilatların dahil, hangilerinin ek ücretli olduğunu sorup sözleşmeye yazdırın." },
      { q: "Gelinlik sözleşmesinde neler olmalı?", a: "Model adı veya fotoğrafı, renk, teslim tarihi, prova sayısı, dahil olan tadilat ve aksesuarlar ile ödeme ve iptal koşulları yazılmalıdır." },
    ],
    services: [
      { label: "Gelinlik", href: "/kategori/gelinlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["gelinlik-secimi-rehberi", "gelinlik-provasi", "gelinlik-tadilati", "gelinlik-secerken-yapilan-hatalar"],
  },
  {
    slug: "damatlikciya-sorulacak-sorular",
    title: "Damatlıkçıya Sorulacak Sorular: Damat İçin Liste",
    metaTitle: "Damatlık Alırken Sorulacak Sorular ve Prova Kontrolü",
    description: "Damatlık alırken ya da kiralarken hangi sorular sorulmalı? Kumaş, kalıp, tadilat, prova, gömlek ve aksesuar, teslim tarihi ve ödeme için damatlıkçıya sorulacak sorular.",
    audience: "damat",
    keywords: ["damatlıkçıya sorulacak sorular", "damatlık alırken dikkat", "damatlık tadilat", "damatlık prova", "damatlık kiralarken sorulacaklar"],
    image: "/images/kategori/gelinlik.webp",
    published: D,
    updated: D,
    excerpt: "Damatlık mağazasında karar vermeden önce sorulacak sorular listesi.",
    body: `Damatlık alışverişi gelinliğe göre daha hızlı görünse de doğru kalıp, kumaş ve tadilat için sorulması gereken pek çok soru vardır. Bu liste, mağazada aklınıza gelmeyebilecek detayları hatırlatır. Genel rehber için: [Damatlık seçimi rehberi](/rehber/damatlik-secimi-rehberi)

## Kumaş ve kalıp

1. Kumaşın içeriği nedir; mevsime uygun mu?
2. Bu modelin slim, regular gibi farklı kalıpları var mı?
3. Ceket ve pantolon ayrı bedenlerde alınabilir mi?
4. Kumaş kırışmaya ne kadar dayanıklı?

Kumaş farkları için: [Damatlık kumaşları](/rehber/damatlik-kumaslari)

## Ölçü ve tadilat

5. Ölçüleri kim alacak; kaç prova yapılacak?
6. Kol, paça ve bel tadilatı fiyata dahil mi?
7. Ceket omuzları tadilatla düzeltilebilir mi? (Omuz tadilatı zordur; ceketi omuza göre seçmek gerekir.)
8. Son prova düğüne kaç gün kala?

Ölçü için: [Damatlık ölçüsü nasıl alınır?](/rehber/damatlik-olcusu-nasil-alinir)

## Takımın parçaları

9. Fiyata ceket, pantolon ve yelek dahil mi?
10. Gömlek, kravat ya da papyon, yaka mendili dahil mi?
11. Ayakkabı ve kemer önerisi var mı?

Aksesuarlar için: [Damat aksesuarları](/rehber/damat-aksesuarlari)

## Kiralıyorsanız

12. Takım kaç gün elinizde kalacak ve ne zaman iade edilecek?
13. Kiralık takımda hangi tadilatlar yapılabilir?
14. Leke ya da hasar durumunda ne olur, depozito var mı?

Kiralama için: [Damatlık kiralama](/rehber/damatlik-kiralama)

## Teslim ve ödeme

15. Teslim tarihi ne zaman; ütülü teslim ediliyor mu?
16. Kapora ve kalan ödemenin zamanı nedir?
17. Düğün ertelenirse ya da iptal olursa ne olur?

## Gelinle uyum

Gelinliğin rengini ve düğünün renk paletini damatlıkçıya söyleyin. Kırık beyaz bir gelinliğin yanında kar beyazı bir gömlek uyumsuz görünebilir: [Gelin damat kıyafet uyumu](/rehber/gelin-damat-kiyafet-uyumu)

## Mağazaya ne zaman gidilmeli?

Hazır damatlıklarda bile tadilat ve prova için zaman gerekir. Düğüne birkaç ay kala mağaza ziyaretine başlamak, son haftalarda acele etmenizi önler. Provaya düğünde giyeceğiniz ayakkabı ve kemerle gitmek, pantolon boyunun doğru ayarlanmasını sağlar.

## Sözleşmeye yazdırın

Model, renk, kumaş, beden, prova sayısı, dahil olan parçalar ve teslim tarihini yazılı olarak alın. Damatlık alırken yapılan yaygın hatalar için: [Damatlık seçerken yapılan hatalar](/rehber/damatlik-secerken-yapilan-hatalar)`,
    faq: [
      { q: "Damatlıkta tadilat fiyata dahil mi?", a: "Mağazaya göre değişir; kol, paça ve bel tadilatının dahil olup olmadığını sorup sözleşmeye yazdırın." },
      { q: "Damatlık ceketinde omuz tadilatı yapılır mı?", a: "Omuz tadilatı zor ve sınırlıdır; bu yüzden ceketi omuzlarınıza tam oturan bedene göre seçmek gerekir." },
      { q: "Damatlık kiralarken ne sorulmalı?", a: "Teslim ve iade tarihleri, yapılabilecek tadilatlar, hasar durumu ve depozito koşulları netleştirilmelidir." },
    ],
    services: [
      { label: "Damatlık", href: "/kategori/damatlik" },
      { label: "Kiralama hizmetleri", href: "/kategori/kiralama-hizmetleri" },
    ],
    related: ["damatlik-secimi-rehberi", "damatlik-olcusu-nasil-alinir", "damatlik-kiralama", "damatlik-secerken-yapilan-hatalar"],
  },
  {
    slug: "kina-organizasyonuna-sorulacak-sorular",
    title: "Kına Organizasyonuna Sorulacak Sorular",
    metaTitle: "Kına Organizasyon Firmasına Sorulacak Sorular Listesi",
    description: "Kına organizasyon firması seçerken hangi sorular sorulmalı? Paket içeriği, kına tahtı ve süsleme, kıyafet, müzik, ikram, kurulum saatleri ve sözleşme için soru listesi.",
    audience: "gelin",
    topic: "kina",
    keywords: ["kına organizasyonu", "kına organizasyonuna sorulacak sorular", "kına paketi neleri kapsar", "kına organizasyon firması", "kına gecesi organizasyon"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Kına organizasyonu firmasıyla anlaşmadan önce sorulacak sorular.",
    body: `Kına gecesini bir organizasyon firmasıyla planlamak işinizi çok kolaylaştırabilir; ancak paketlerin içeriği firmadan firmaya büyük farklılık gösterir. Doğru soruları sormak, gece sırasında sürprizlerle karşılaşmanızı önler. Kınanın genel planı için: [Kına gecesi nasıl yapılır?](/rehber/kina-gecesi-nasil-yapilir)

## Paket içeriği

1. Pakete tam olarak neler dahil? Liste halinde yazılı alabilir miyim?
2. Kına tahtı ya da gelin koltuğu, sahne ve fon süslemesi dahil mi?
3. Masa süslemesi, örtüler ve sandalye giydirmesi dahil mi?
4. Kına tepsisi, mumlar ve kına keseleri dahil mi?

Süsleme fikirleri için: [Kına gecesi süsleme](/rehber/kina-gecesi-susleme) ve [Kına tahtı ve gelin koltuğu](/rehber/kina-tahti-ve-gelin-koltugu)

## Kıyafet

5. Gelin için kaftan ya da bindallı kiralama seçeneği var mı?
6. Nedimeler ve yakın akrabalar için kıyafet sağlanıyor mu?
7. Kına duvağı pakete dahil mi?

Kıyafet için: [Kına kaftanı seçimi](/rehber/kina-kaftani-secimi)

## Müzik ve eğlence

8. Müzik ekibi, DJ ya da davul-zurna pakete dahil mi?
9. Gelin girişi ve kına yakma anı için özel bir kurgu var mı?
10. Mekânın saat ve ses sınırlarına göre program yapılıyor mu?

Müzik için: [Kına gecesi müzikleri](/rehber/kina-gecesi-muzikleri)

## İkram

11. İkram ve yemek pakete dahil mi, yoksa ayrı mı organize edilmeli?
12. Kişi sayısı değişirse ne olur?

İkram için: [Kına gecesi menüsü](/rehber/kina-gecesi-menusu)

## Kurulum ve ekip

13. Kurulum ve toplama saatleri nedir? Mekân bu saatlere uygun mu?
14. Gece boyunca organizasyondan bir sorumlu kalacak mı?
15. Evde kına yapıyorsak kurulum evde de yapılıyor mu?

Evde kına için: [Evde kına gecesi](/rehber/evde-kina-gecesi)

## Fotoğraf

16. Fotoğrafçı ve video pakete dahil mi? Dahil değilse dışarıdan fotoğrafçı getirebilir miyim?

## Referans ve geçmiş işler

Firmanın daha önce düzenlediği kına gecelerinden fotoğraf ve video isteyin; mümkünse bir kurulumu yerinde görün. Tanıdıklarınızdan gelen tavsiyeler, firmanın dakikliği ve gece boyunca nasıl davrandığı hakkında en değerli bilgiyi verir.

## Ödeme ve sözleşme

17. Kapora ve kalan ödeme ne zaman yapılacak?
18. Erteleme ve iptal koşulları nelerdir?

Bütün maddeleri sözleşmeye yazdırın. Bütçe planı için: [Kına gecesi bütçesi](/rehber/kina-gecesi-butcesi)`,
    faq: [
      { q: "Kına organizasyonu paketine neler dahildir?", a: "Firmaya göre değişir; genellikle süsleme, kına tahtı, kına tepsisi ve bazen kıyafet, müzik ve ikram dahildir. İçeriği yazılı olarak isteyin." },
      { q: "Kına organizasyonu evde yapılır mı?", a: "Birçok firma evde de kurulum yapar; alan, kurulum saatleri ve apartman kurallarını önceden konuşun." },
      { q: "Kına organizasyonunda sözleşmeye neler yazılmalı?", a: "Paket içeriği, kurulum-toplama saatleri, kişi sayısı, ödeme takvimi ve erteleme-iptal koşulları yazılmalıdır." },
    ],
    services: [
      { label: "Kına organizasyonu", href: "/kategori/kina-organizasyonu" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["kina-gecesi-nasil-yapilir", "kina-gecesi-butcesi", "kina-gecesi-susleme", "kina-organizasyonu-fiyatlari"],
  },
  {
    slug: "dj-ve-orkestraya-sorulacak-sorular",
    title: "DJ ve Orkestraya Sorulacak Sorular: Düğün Müziği",
    metaTitle: "Düğün DJ'i ve Orkestrasına Sorulacak Sorular",
    description: "Düğün için DJ ya da orkestra seçerken hangi sorular sorulmalı? Repertuvar, ekipman, süre, mola, istek şarkı, ses kontrolü, mekân uyumu ve sözleşme için soru listesi.",
    audience: "cift",
    keywords: ["düğün dj sorulacak sorular", "orkestraya sorulacak sorular", "düğün müzik ekibi seçimi", "dj sözleşmesi", "düğün orkestrası seçimi"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Düğün müzik ekibini seçerken sorulacak soruların listesi.",
    body: `Düğünün enerjisi büyük ölçüde müzik ekibine bağlıdır. İyi bir DJ ya da orkestra, misafirleri dans pistine çeker ve gecenin akışını yönetir. Seçim yaparken aşağıdaki soruları sormak, doğru ekibi bulmanıza yardımcı olur. DJ mi orkestra mı kararı için: [Düğün müziği: DJ mi, orkestra mı?](/rehber/dugun-muzigi-dj-orkestra)

## Deneyim ve tarz

1. Daha önce hangi tür düğünlerde çaldınız? Video kayıtlarınızı görebilir miyim?
2. Repertuvarınızda hangi türler var? Yöresel oyun havaları çalabiliyor musunuz?
3. Aynı gün başka bir etkinlik var mı?

Yöresel müzikler için: [Düğünde halay ve oyun havaları](/rehber/dugunde-halay-ve-oyun-havalari)

## Süre ve program

4. Kaç saat çalınacak; molalar nasıl planlanıyor?
5. Mesai uzarsa ek süre koşulları nedir?
6. Giriş, ilk dans, pasta ve takı gibi anlarda müzik geçişlerini siz mi yöneteceksiniz?
7. Anons ve sunuculuk hizmeti veriyor musunuz?

Anonslar için: [Düğün sunucusu](/rehber/dugun-sunucusu-secimi)

## İstek ve liste

8. Bizim hazırladığımız listeyi uygulayabilir misiniz?
9. Çalınmasını istemediğimiz şarkılara uyulur mu?
10. Misafirlerden gelen istekleri nasıl yönetiyorsunuz?

Liste hazırlığı için: [DJ şarkı listesi hazırlama](/rehber/dj-sarki-listesi-hazirlama)

## Ekipman ve teknik

11. Ses ve ışık sistemini siz mi getiriyorsunuz, mekânın sistemini mi kullanacaksınız?
12. Nikâh ya da konuşmalar için kablosuz mikrofon var mı?
13. Ses kontrolü ve kurulum ne zaman yapılacak?
14. Elektrik kesintisine karşı yedek planınız var mı?

Teknik konular için: [Düğün ses ve ışık sistemi](/rehber/dugun-ses-ve-isik-sistemi)

## Mekân uyumu

15. Mekânın ses ve saat sınırlarını biliyor musunuz?
16. Açık hava düğününde rüzgâr ve yağmura karşı ekipman koruması var mı?

## Kıyafet ve ekip

17. Ekip kaç kişi, düğünde ne giyecekler?
18. Ekibin yemeği ve molası nasıl planlanmalı? [Düğünde ekibe yemek](/rehber/dugunde-ekibe-yemek)

## Tanışma görüşmesi

Seçim yapmadan önce müzik ekibiyle yüz yüze ya da görüntülü bir görüşme yapın. Sizi dinleyip dinlemediği, önerilerde bulunup bulunmadığı ve misafir profilinizi anlamaya çalışıp çalışmadığı, gece boyunca nasıl bir iş çıkaracağı hakkında ipucu verir.

## Sözleşme

Çalma süresi, ekip sayısı, ekipman, ek süre ücreti koşulları, ödeme takvimi ve iptal-erteleme koşullarını yazılı olarak alın.`,
    faq: [
      { q: "Düğün DJ'ine ilk ne sorulmalı?", a: "Tarihinizin boş olup olmadığı, daha önce çaldığı düğünlerin kayıtları, repertuvarı ve çalma süresi ilk sorulacak konulardır." },
      { q: "Orkestra ses sistemini kendisi mi getirir?", a: "Ekipten ekibe değişir; ses ve ışık sistemini kimin getireceğini ve mekânın sistemiyle uyumunu önceden netleştirin." },
      { q: "DJ sözleşmesinde neler yazmalı?", a: "Çalma süresi, ekipman, ek süre koşulları, ödeme takvimi ve iptal-erteleme şartları yazılı olmalıdır." },
    ],
    services: [
      { label: "DJ", href: "/kategori/dj" },
      { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" },
    ],
    related: ["dugun-muzigi-dj-orkestra", "dj-sarki-listesi-hazirlama", "dugun-ses-ve-isik-sistemi", "dugun-sunucusu-secimi"],
  },
  {
    slug: "kiler-ve-erzak-dolabi-duzeni",
    title: "Kiler ve Erzak Dolabı Düzeni: Yeni Ev Rehberi",
    metaTitle: "Kiler ve Erzak Dolabı Nasıl Düzenlenir? Liste ve İpuçları",
    description: "Yeni evde kiler ve erzak dolabı nasıl düzenlenir? Temel erzak listesi, saklama kapları, etiketleme, son kullanma tarihi takibi ve küçük mutfaklar için yer kazanma fikirleri.",
    audience: "cift",
    keywords: ["kiler düzeni", "erzak dolabı düzenleme", "temel erzak listesi", "kiler düzenleme fikirleri", "yeni ev erzak listesi"],
    image: "/images/kategori/beyaz-esya.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evde düzenli bir kiler ve erzak dolabı kurmanın adımları.",
    body: `Kiler ya da erzak dolabı, mutfağın görünmeyen ama en çok iş gören alanıdır. Yeni evde baştan doğru kurulan bir düzen, israfı azaltır, alışverişi kolaylaştırır ve yemek hazırlığını hızlandırır. İlk alışveriş için: [Yeni ev ilk alışveriş listesi](/rehber/yeni-ev-ilk-alisveris-listesi)

## Temel erzak listesi

Yeni evliler için başlangıçta şu temel ürünler yeterlidir:

- **Kuru gıdalar:** Pirinç, bulgur, makarna, mercimek, nohut, fasulye
- **Unlu mamuller:** Un, irmik, galeta unu
- **Yağ ve soslar:** Sıvı yağ, zeytinyağı, salça, sirke
- **Baharatlar:** Tuz, karabiber, pul biber, nane, kimyon
- **Kahvaltılık:** Çay, kahve, bal, reçel, zeytin
- **Konserve:** Domates, mısır, ton balığı gibi uzun ömürlü ürünler

İhtiyacınıza göre listeyi genişletin; az ve sık alışveriş, büyük stoklardan daha az israf yaratır.

## Saklama kapları

Kuru gıdaları orijinal paketlerinden çıkarıp hava geçirmez ve şeffaf kaplara aktarmak, hem nem ve böceklere karşı korur hem de ne kadar kaldığını görmeyi kolaylaştırır. Kap seçimi için: [Mutfak saklama kapları](/rehber/mutfak-saklama-kaplari)

## Etiketleme

Her kaba ürün adını ve son kullanma tarihini yazın. Benzer görünen ürünler (un ve irmik, pirinç ve bulgur) etiketle kolayca ayırt edilir.

## Yerleşim düzeni

- **Göz hizası:** En sık kullanılan ürünler
- **Üst raflar:** Yedek stok ve az kullanılanlar
- **Alt raflar:** Ağır ürünler, şişeler ve büyük paketler
- **Kapı arkası:** Baharat ve sos şişeleri için asılı düzenleyiciler

## İlk giren ilk çıkar

Yeni alınan ürünleri rafın arkasına, eskileri öne koyun. Bu basit kural son kullanma tarihi geçen ürün sayısını azaltır. Ayda bir kez kileri gözden geçirip haftalık yemek planınızı eldeki ürünlere göre yapın: [Yeni evliler için haftalık yemek planı](/rehber/yeni-evliler-icin-haftalik-yemek-plani)

## Küçük mutfaklar için

Ayrı bir kiler yoksa üst dolaplardan birini erzak dolabı olarak ayırın. Döner tabla, katlı raf ve çekmeceli kutular dar alanları verimli kullanmanızı sağlar: [Mutfak dolabı düzenleme](/rehber/mutfak-dolabi-duzenleme) ve [Küçük evde depolama fikirleri](/rehber/kucuk-evde-depolama-fikirleri)

## Hijyen

Kileri serin, kuru ve güneş almayan bir yerde tutun. Rafları birkaç ayda bir boşaltıp silin; böcek ya da nem belirtisi görürseniz ilgili ürünleri ayırın.`,
    faq: [
      { q: "Yeni evde hangi erzaklar alınmalı?", a: "Pirinç, bulgur, makarna, bakliyat, un, yağ, salça, temel baharatlar, çay ve kahve başlangıç için yeterli temel ürünlerdir." },
      { q: "Kuru gıdalar nasıl saklanır?", a: "Hava geçirmez, şeffaf kaplarda; serin, kuru ve güneş almayan bir yerde saklanmalı ve etiketlenmelidir." },
      { q: "Kiler düzeninde ilk giren ilk çıkar ne demek?", a: "Yeni alınan ürünleri arkaya, eskileri öne koyarak önce eski ürünlerin tüketilmesini sağlamaktır." },
    ],
    services: [
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
      { label: "Çeyiz", href: "/kategori/ceyiz" },
    ],
    related: ["mutfak-saklama-kaplari", "mutfak-dolabi-duzenleme", "yeni-ev-ilk-alisveris-listesi", "buzdolabi-duzenleme"],
  },
  {
    slug: "yeni-ev-bakim-takvimi",
    title: "Yeni Ev Bakım Takvimi: Mevsim Mevsim Yapılacaklar",
    metaTitle: "Ev Bakım Takvimi: Aylık ve Mevsimlik Kontrol Listesi",
    description: "Yeni evde hangi bakımlar ne zaman yapılır? Kombi, klima, beyaz eşya filtreleri, tesisat, pencere ve balkon için aylık ve mevsimlik ev bakım takvimi ve kontrol listesi.",
    audience: "cift",
    keywords: ["ev bakım takvimi", "ev bakımı kontrol listesi", "kombi bakımı ne zaman", "mevsimlik ev bakımı", "yeni ev bakım"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Yeni evinizi yıllarca sorunsuz kullanmak için bakım takvimi.",
    body: `Yeni bir evde ilk yıllar genellikle sorunsuz geçer; ancak düzenli bakım yapılmazsa küçük sorunlar zamanla büyük masraflara dönüşebilir. Basit bir bakım takvimi, evinizi ve eşyalarınızı uzun süre iyi durumda tutar.

> **Not:** Cihaz bakımlarında üreticinin kullanım kılavuzundaki talimatları esas alın. Gaz, elektrik ve tesisat işlerini yetkili kişilere yaptırın.

## Aylık kontroller

- Bulaşık ve çamaşır makinesinin filtrelerini temizleyin.
- Davlumbaz filtresini kontrol edin; yağlanmışsa yıkayın.
- Lavabo ve duş giderlerinde tıkanma belirtisi olup olmadığına bakın.
- Duman dedektörü varsa test düğmesiyle çalıştığını kontrol edin.

Çamaşır makinesi bakımı için: [Çamaşır yıkama rehberi](/rehber/camasir-yikama-rehberi)

## Sonbahar: kışa hazırlık

- Kombinin bakımını ısıtma sezonu başlamadan yetkili servise yaptırın: [Yeni evde ısınma ve kombi](/rehber/yeni-evde-isinma-ve-kombi)
- Peteklerin havasını alın ve ısınmayan petek olup olmadığını kontrol edin.
- Pencere ve kapı fitillerini kontrol edin; hava kaçağı varsa yenileyin.
- Balkon giderlerini yapraklardan temizleyin.

## Kış

- Rutubet ve küf belirtilerini takip edin; evi günde birkaç kez kısa süreli havalandırın.
- Dış mekândaki su borularını dondan koruyun.

## İlkbahar: genel bakım

- Klimanın filtrelerini temizleyin; gerekirse yaz öncesi bakımını yaptırın: [Klima seçimi](/rehber/klima-secimi)
- Pencere ve sinekliklerini yıkayın.
- Kışlıkları temizleyip kaldırın: [Kıyafet dolabı düzenleme](/rehber/kiyafet-dolabi-duzenleme)
- Balkonu yaz kullanımına hazırlayın: [Küçük balkon düzenleme](/rehber/kucuk-balkon-duzenleme)

## Yaz

- Buzdolabının arka kısmındaki tozları temizleyin; yoğun sıcakta verimliliği artırır.
- Uzun tatile çıkarken su vanasını kapatmayı ve prizdeki gereksiz cihazları çekmeyi düşünün.

## Yıllık kontroller

- Su arıtma cihazı varsa filtre değişim zamanını takip edin: [Su arıtma cihazı seçimi](/rehber/su-aritma-cihazi-secimi)
- Konut ve DASK sigortası yenileme tarihlerini kontrol edin: [DASK ve konut sigortası](/rehber/dask-ve-konut-sigortasi)
- Silikon ve derzlerde açılma varsa yenileyin.

## Kiracıysanız

Kiralık evde oturuyorsanız hangi bakımların ev sahibine, hangilerinin size ait olduğunu kira sözleşmesinden kontrol edin. Kombi bakımı gibi işlemler için ev sahibiyle önceden konuşmak anlaşmazlıkları önler: [Kiralık ev tutarken dikkat edilecekler](/rehber/kiralik-ev-tutarken-dikkat)

## Takibi kolaylaştırın

Ortak bir takvime bakım hatırlatıcıları ekleyin ve görevleri paylaşın. Garanti belgelerini ve servis numaralarını tek bir yerde tutmak işinizi hızlandırır: [Çeyiz ürünlerinde garanti ve fatura](/rehber/ceyiz-urunlerinde-garanti-ve-fatura)`,
    faq: [
      { q: "Kombi bakımı ne zaman yapılır?", a: "Genellikle ısıtma sezonu başlamadan, sonbaharda yetkili servise yaptırılması önerilir; üreticinin talimatlarını esas alın." },
      { q: "Evde aylık hangi bakımlar yapılmalı?", a: "Bulaşık ve çamaşır makinesi filtreleri, davlumbaz filtresi ve giderlerin kontrolü aylık yapılabilecek basit bakımlardır." },
      { q: "Ev bakım takvimi nasıl takip edilir?", a: "Ortak bir dijital takvime hatırlatıcılar eklemek ve garanti belgeleriyle servis numaralarını tek yerde tutmak takibi kolaylaştırır." },
    ],
    services: [
      { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
      { label: "Küçük ev aletleri", href: "/kategori/kucuk-ev-aletleri" },
    ],
    related: ["yeni-evde-isinma-ve-kombi", "haftalik-ev-temizligi-plani", "yeni-evde-guvenlik", "dask-ve-konut-sigortasi"],
  },
];
