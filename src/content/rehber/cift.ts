import type { Guide } from "./types";

/**
 * Gelin ve damadın birlikte okuyacağı rehberler.
 * Kural: uydurma istatistik, fiyat veya yorum yok. Resmî işlemlerde kaynak gösterilir ve son kontrolün
 * başvurulacak kurumda yapılması gerektiği belirtilir.
 */
export const CIFT_GUIDES: Guide[] = [
  {
    slug: "nikah-icin-gerekli-belgeler",
    title: "Nikâh İçin Gerekli Belgeler ve Evlenme Başvurusu Adım Adım",
    metaTitle: "Nikâh İçin Gerekli Belgeler 2026: Evlenme Başvurusu Rehberi",
    description: "Nikâh başvurusu için gerekli belgeler: kimlik, sağlık raporu, vesikalık fotoğraf, evlenme beyannamesi. Başvuru nereye yapılır, şahit şartları, süreler ve müftülük nikâhı.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["nikah için gerekli belgeler", "evlenme başvurusu", "nikah başvurusu nereye yapılır", "evlilik sağlık raporu", "nikah şahidi şartları"],
    image: "/images/hero-cift.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Hangi belgeler istenir, sağlık raporu nereden alınır, başvuru ne kadar geçerli, şahitler kimler olabilir? Resmî nikâh sürecinin özeti.",
    body: `Resmî nikâh, düğün hazırlığının yasal olarak en önemli adımıdır. Süreç karmaşık değildir ama belgelerden biri eksik olduğunda tarih kaçırılabilir. Bu rehber, Türk vatandaşı iki kişinin Türkiye'de evlenmesi için genel süreci özetler.

> **Önemli:** Belge listesi ve uygulamalar belediyeden belediyeye küçük farklılıklar gösterebilir ve mevzuat değişebilir. Başvurudan önce nikâhı kıyacağınız **evlendirme memurluğunu veya müftülüğü** arayarak güncel listeyi teyit edin. Bu sayfa hukuki danışmanlık yerine geçmez.

## Evlenme başvurusu nereye yapılır?

Başvuru, çiftin birlikte **belediye evlendirme memurluğuna** yapılır. 2017'deki yasal düzenlemeyle **il ve ilçe müftülükleri** de evlendirme memuru olarak resmî nikâh kıyma yetkisine sahiptir. Pek çok belediye ikamet şartı aramadan başvuru kabul etse de bazı memurluklar çiftlerden birinin o ilçede ikamet etmesini isteyebilir; bunu önceden sorun.

Nikâhı bir düğün salonunda, otelde veya açık alanda kıydırmak istiyorsanız da başvuruyu yine evlendirme memurluğuna yaparsınız; memurun mekâna gelmesi için ayrıca talepte bulunulur ve ek ücret alınabilir.

## Nikâh için gerekli belgeler (genel liste)

- **Fotoğraflı ve geçerli kimlik kartı** (T.C. kimlik kartı veya nüfus cüzdanı). Bazı memurluklar pasaport veya ehliyeti kabul etmez.
- **Vesikalık fotoğraf:** Genellikle kişi başı birkaç adet, son 6 ay içinde çekilmiş, renkli ve ön cepheden. Kaç adet istendiğini memurluğa sorun.
- **Sağlık raporu:** Evlenmeye engel bir hastalık bulunmadığını gösteren rapor (aşağıda ayrıntılı).
- **Evlenme beyannamesi:** Başvuru sırasında evlendirme memurluğunda doldurulur ve çift tarafından imzalanır.
- **Nüfus kayıt örneği:** Birçok memurluk bu bilgiye sistem üzerinden ulaşır; yine de istenip istenmediğini sorun.
- **Başka bir yerde nikâh kıyılacaksa:** Kendi ikamet yerinizin memurluğundan alınan evlenme izin belgesi gerekebilir.

Ek belge gerektiren durumlar:

- **17 yaşını tamamlamış ama 18'ini doldurmamış adaylar:** Veli veya vasi izni.
- **Boşanmış veya eşi vefat etmiş kadın adaylar:** Medeni Kanun'daki bekleme süresi (iddet) dolmamışsa mahkeme kararı veya hamile olmadığını gösteren doktor raporu istenebilir.
- **Yabancı uyruklu aday:** Kendi ülkesinden alınmış evlenme ehliyet belgesi, doğum belgesi gibi belgelerin apostil şerhli ve noter onaylı Türkçe tercümeleri. Liste ülkeye göre değişir.

## Evlilik sağlık raporu nereden alınır?

Sağlık raporu genellikle **aile hekiminden** alınır. Bu süreçte Sağlık Bakanlığı'nın **Evlilik Öncesi Hemoglobinopati Tarama Programı** kapsamında talasemi (Akdeniz anemisi) ve orak hücre taşıyıcılığı için kan testi yapılır; bazı il ve programlarda ek taramalar da olabilir. Özel hastanelerden alınan raporların kabulü belediyeye göre değişebilir; aile hekimi raporu en sorunsuz yoldur.

Raporun geçerlilik süresi uygulamada genellikle **6 ay** olarak kabul edilir. Nikâh tarihinizi bu süreyi aşmayacak şekilde planlayın.

## Nikâh şahidi şartları

Medeni Kanun'a göre nikâh **iki tanık** huzurunda kıyılır. Tanıkların ergin (18 yaşını doldurmuş) ve ayırt etme gücüne sahip olması gerekir. Tanıklar nikâh sırasında yanlarında **fotoğraflı ve geçerli kimlik** bulundurmalıdır. Akraba olmaları engel değildir.

## Başvurudan nikâha: adım adım

1. Nikâh tarihini ve yerini belirleyin; popüler tarihler için memurlukla erkenden görüşün.
2. Aile hekiminizden sağlık raporu için randevu alın.
3. Vesikalık fotoğrafları çektirin.
4. Belgelerle birlikte **çift olarak** evlendirme memurluğuna gidin, beyannameyi doldurun ve imzalayın.
5. Nikâh salonu ve saatini kesinleştirin, nikâh ücretini öğrenin.
6. Nikâh günü kimlikleriniz, şahitler ve kimlikleriyle birlikte belirtilen saatten önce hazır olun.

## Nikâh günü yanınızda olması gerekenler

- Çiftin kimlik kartları
- İki şahit ve kimlik kartları
- (Varsa) memurluğun ayrıca istediği belgeler

Evlilik cüzdanı nikâhtan sonra çifte teslim edilir. Evliliğiniz nüfus kayıtlarına memurluk tarafından bildirilir.

## Sık yapılan hatalar

- Sağlık raporunun geçerlilik süresini kaçırmak
- Şahitlerin kimliklerini unutması
- Başvuruyu son haftaya bırakmak
- Belediye dışında bir mekânda nikâh için memurlukla ayrıca görüşmemek

Düğün hazırlığınızın tamamı için [düğün hazırlık listesi](/rehber/dugun-hazirlik-listesi) rehberimize göz atabilirsiniz.`,
    faq: [
      { q: "Nikâh başvurusu için hangi belgeler gerekli?", a: "Genel olarak fotoğraflı kimlik kartı, vesikalık fotoğraflar, aile hekiminden alınan sağlık raporu ve memurlukta doldurulan evlenme beyannamesi istenir. Liste memurluğa göre değişebileceği için başvurmadan önce teyit edin." },
      { q: "Evlilik sağlık raporu nereden alınır?", a: "Genellikle aile hekiminden alınır. Bu süreçte talasemi ve orak hücre taşıyıcılığı için evlilik öncesi tarama testi yapılır." },
      { q: "Nikâh başvurusu ne kadar süre geçerli?", a: "Evlenmeye ilişkin belgeler ve sağlık raporu uygulamada genellikle 6 ay geçerli kabul edilir. Kesin süreyi başvurduğunuz memurluğa sorun." },
      { q: "Nikâh şahidi kimler olabilir?", a: "18 yaşını doldurmuş ve ayırt etme gücüne sahip herkes şahit olabilir; akraba olmaları engel değildir. Şahitlerin nikâh günü kimliklerini yanlarında bulundurmaları gerekir." },
      { q: "Müftülükte resmî nikâh kıyılabilir mi?", a: "Evet. 2017'deki yasal düzenlemeyle il ve ilçe müftülükleri de resmî nikâh kıyma yetkisine sahiptir; başvuru ve belgeler belediyedekine benzerdir." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
      { label: "Fotoğrafçı", href: "/kategori/fotografci" },
    ],
    related: ["dugun-hazirlik-listesi", "dugun-gunu-akisi", "davetiye-rehberi"],
    sources: [
      { label: "T.C. Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü", href: "https://www.nvi.gov.tr" },
      { label: "Sağlık Bakanlığı Evlilik Öncesi Hemoglobinopati Tarama Programı", href: "https://hsgm.saglik.gov.tr" },
    ],
  },
  {
    slug: "dugun-hazirlik-listesi",
    title: "Düğün Hazırlık Listesi: 12 Ay Önceden Düğün Gününe Ay Ay Plan",
    metaTitle: "Düğün Hazırlık Listesi: Ay Ay Yapılacaklar (Eksiksiz)",
    description: "Eksiksiz düğün hazırlık listesi: düğüne 12 ay kala başlayıp son güne kadar ay ay yapılacaklar. Mekân, fotoğrafçı, gelinlik, davetiye, nikâh ve balayı planı tek listede.",
    audience: "cift",
    keywords: ["düğün hazırlık listesi", "düğün yapılacaklar listesi", "düğün planlama", "düğün kontrol listesi", "evlilik hazırlık listesi"],
    image: "/images/kategori/salon.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Mekândan balayına, davetiyeden nikâh belgelerine kadar tüm düğün hazırlığını aylara bölen eksiksiz kontrol listesi.",
    body: `Düğün planlamak; onlarca karar, tedarikçi ve son tarih demektir. İşleri zamana yaymak hem stresi hem de bütçe sürprizlerini azaltır. Aşağıdaki liste 12 aylık bir hazırlık süresi esas alınarak hazırlandı; daha kısa süreniz varsa ilk üç aşamayı birleştirin.

## 12–10 ay kala: temel kararlar

- Düğünün tarzını konuşun: büyük salon düğünü, kır düğünü, nikâh + yemek, sadece nikâh...
- Kabaca davetli sayısını belirleyin. Bu sayı mekân ve bütçeyi doğrudan belirler.
- [Bütçeyi hazırlayın](/rehber/dugun-butcesi-nasil-hazirlanir) ve aileler arasında paylaşımı konuşun.
- Tarih için 2–3 alternatif belirleyin.
- [Düğün mekânını](/rehber/dugun-salonu-secimi) araştırın ve rezervasyon yapın.

## 10–8 ay kala: ana tedarikçiler

- [Fotoğrafçı ve video ekibi](/rehber/dugun-fotografcisi-nasil-secilir)
- Organizasyon firması (kullanacaksanız)
- Müzik: orkestra veya DJ
- Gelinlik araştırması ([gelinlik rehberi](/rehber/gelinlik-secimi-rehberi))
- Kuaför ve makyaj sanatçısı

## 8–6 ay kala: detaylar

- Gelinlik kararı ve sipariş
- Nişan veya kına gecesi planı
- Balayı rotası ve bütçesi ([balayı rehberi](/rehber/balayi-planlama-rehberi))
- Davetli listesinin kesinleşmesi
- Ev ve çeyiz planlaması ([çeyiz listesi](/rehber/ceyiz-listesi))

## 6–4 ay kala: görünen her şey

- Davetiye tasarımı ve siparişi ([davetiye rehberi](/rehber/davetiye-rehberi))
- Damatlık seçimi ([damatlık rehberi](/rehber/damatlik-secimi-rehberi))
- Alyans seçimi
- Nikâh şekeri, düğün pastası ve süsleme
- Gelin arabası veya ulaşım planı
- Balayı rezervasyonları, pasaport ve vize kontrolü

## 4–2 ay kala: belgeler ve davetler

- [Nikâh için gerekli belgeler](/rehber/nikah-icin-gerekli-belgeler): sağlık raporu ve başvuru
- Davetiyelerin gönderilmesi
- Gelinlik ve damatlık provaları
- Saç ve makyaj denemesi
- Menü tadımı (mekân sunuyorsa)

## 2–1 ay kala: kesinleştirme

- Katılım teyitlerini toplayın, kesin davetli sayısını mekâna bildirin.
- Oturma planını hazırlayın.
- [Düğün günü akışını](/rehber/dugun-gunu-akisi) yazın ve tüm tedarikçilerle paylaşın.
- İlk dans şarkısını seçin, gerekiyorsa dans dersi alın.
- Tedarikçi sözleşmelerini ve kalan ödemeleri tek bir tabloda toplayın.

## Son hafta

- Tüm tedarikçilerden saat ve adres teyidi alın.
- Kalan ödemeleri zarflayıp düğün günü bir yakınınıza emanet edin.
- Gelinlik ve damatlığı teslim alın.
- Gelin ve damat çantalarını hazırlayın.
- Bavulunuzu balayı için hazırlayın.

## Düğün günü

- Kahvaltı yapın, su için.
- Telefonları bir yakınınıza verin.
- Günün tadını çıkarın; aksilikleri sorumlu kişiler çözsün.

## Tek bir yerden takip edin

Bu listeyi kâğıtta takip etmek mümkün ama zor. DüğünOS'ta ücretsiz çift hesabı açtığınızda ihtiyaç analizinize göre kişiselleştirilmiş bir görev listesi, ortak bütçe ve misafir listesi tek ekranda olur; gelin ve damat aynı planı birlikte görür.`,
    faq: [
      { q: "Düğün hazırlığına kaç ay önce başlanmalı?", a: "Yaygın öneri 10–12 ay öncesidir; bu süre özellikle popüler tarihlerde mekân ve fotoğrafçı gibi erken dolan hizmetlerde seçenek bırakır. 4–6 ayda da düğün planlanabilir, ancak kararların daha hızlı verilmesi gerekir." },
      { q: "Düğün hazırlığında ilk ne yapılmalı?", a: "Önce düğün tarzı, yaklaşık davetli sayısı ve bütçe belirlenmelidir. Bu üç karar mekân seçimini, mekân da tarihi belirler." },
      { q: "Davetiyeler düğünden ne kadar önce gönderilir?", a: "Genellikle 1,5–2 ay önce gönderilir; şehir dışından gelecek davetliler için daha erken haber verilmesi iyi olur." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "Fotoğrafçı", href: "/kategori/fotografci" },
      { label: "Davetiye", href: "/kategori/davetiye" },
    ],
    related: ["dugun-butcesi-nasil-hazirlanir", "nikah-icin-gerekli-belgeler", "dugun-oncesi-gelin-hazirlik-takvimi", "damadin-yapilacaklar-listesi"],
  },
  {
    slug: "dugun-butcesi-nasil-hazirlanir",
    title: "Düğün Bütçesi Nasıl Hazırlanır? Adım Adım Bütçe Planı",
    metaTitle: "Düğün Bütçesi Nasıl Hazırlanır? Kalem Kalem Plan",
    description: "Düğün bütçesi nasıl hazırlanır? Toplam bütçeyi belirleme, kalem kalem düğün masrafları listesi, öncelik sıralaması, aileler arası paylaşım ve bütçeyi aşmamanın yolları.",
    audience: "cift",
    keywords: ["düğün bütçesi", "düğün masrafları", "düğün bütçesi hesaplama", "düğün masraf listesi", "uygun maliyetli düğün"],
    image: "/images/paket/ekonomik.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Toplam bütçeyi nasıl belirlersiniz, hangi kalemleri unutmamalısınız ve bütçeyi aşmamak için neler yapabilirsiniz? Genel tahminlerle değil, kendi gerçek tekliflerinizle.",
    body: `Düğün bütçesi denince akla hemen "ortalama düğün ne kadar tutar?" sorusu gelir. Ancak fiyatlar şehre, mevsime, davetli sayısına ve tercihlerinize göre o kadar değişir ki genel bir rakam size pek yardım etmez. Bu rehber, **kendi bütçenizi kendi gerçek tekliflerinizle** kurmanın yöntemini anlatır.

## 1. Toplam bütçeyi belirleyin

Toplam bütçe üç kaynaktan oluşur:

- Çiftin birikimi ve düğüne kadar biriktirebileceği tutar
- Ailelerin katkısı (varsa ve ne kadar olduğu netse)
- Kredi veya taksit (kullanacaksanız, geri ödemeyi evlilik sonrası bütçenize dahil ederek)

> Düğünde takılacak takı ve hediyeleri bütçenin kaynağı olarak hesaplamamaya çalışın. Miktarı önceden bilinemez ve evlilik sonrası için daha önemli bir güvence olabilir.

## 2. Önceliklerinizi sıralayın

Her çiftin önem verdiği şey farklıdır. Birlikte oturup kalemleri üçe ayırın:

1. **Vazgeçilmezler:** Bütçenin büyük kısmını ayıracağınız kalemler (ör. mekân ve fotoğraf).
2. **Önemli ama esnek:** Daha uygun bir alternatifle değiştirilebilecekler.
3. **Olsa güzel olur:** Bütçe kalırsa eklenecekler.

## 3. Kalem kalem düğün masrafları listesi

| Grup | Kalemler |
|---|---|
| Tören ve mekân | Düğün salonu / mekân, yemek veya ikram, nikâh salonu ve ücretleri, süsleme |
| Kıyafet ve bakım | Gelinlik, damatlık, ayakkabı ve aksesuar, kuaför, makyaj |
| Takı | Alyanslar, tek taş, nişan ve düğün takıları |
| Fotoğraf ve müzik | Fotoğrafçı, video, albüm, orkestra veya DJ |
| Organizasyon | Söz, nişan, kına gecesi, çiçek, gelin buketi |
| Basılı ürünler | Davetiye, nikâh şekeri, masa kartları |
| Ulaşım | Gelin arabası, misafir servisi, şehir dışı misafirlerin konaklaması |
| Ev | Çeyiz, mobilya, beyaz eşya, taşınma |
| Balayı | Ulaşım, konaklama, vize, harcama |
| Diğer | Bahşişler, beklenmeyen giderler |

## 4. Gerçek teklifleri toplayın

Bütçenizi tahminle değil tekliflerle doldurun. Her ana kalem için **en az iki-üç firmadan yazılı teklif** alın ve tekliflerin aynı kapsamda olduğundan emin olun (ör. fotoğrafçıda çekim süresi, albüm ve teslim süresi). DüğünOS'ta işletmeleri il, ilçe ve kategoriye göre karşılaştırabilirsiniz; tek talepte birden fazla işletmeden teklif alma özelliği hazırlık aşamasında.

## 5. Beklenmeyen giderler için pay ayırın

Ne kadar iyi planlasanız da son dakika giderleri çıkar: ek misafir, fazla mesai, kargo, tadilat... Toplam bütçenin bir kısmını **beklenmeyen giderler** için ayrı tutun ve yalnızca gerçekten gerektiğinde kullanın.

## 6. Ödemeleri takvime bağlayın

Kapora ve kalan ödeme tarihlerini tek bir tabloda toplayın. Böylece aynı ay içinde birden fazla büyük ödeme denk gelmez. Her ödemenin dekontunu veya makbuzunu saklayın.

## Bütçeyi aşmamak için ipuçları

- **Davetli sayısı en büyük kaldıraçtır.** Kişi başı fiyatlanan her kalem davetli sayısıyla çarpılır.
- **Tarih esnekliği:** Hafta içi veya sezon dışı tarihler birçok tedarikçide daha uygun olabilir. Fiyat farkını mutlaka sorun.
- **Paket mi tek tek mi?** Paket teklifleri kalem kalem fiyatlarla karşılaştırın; kullanmayacağınız hizmet için ödeme yapmayın.
- **Sözleşmeleri okuyun:** Fiyata dahil olmayanları (servis ücreti, saat aşımı, KDV) önceden öğrenin.
- **Haftalık kontrol:** Bütçe tablosunu her hafta güncelleyin.

## Aileler arasında masraf paylaşımı

Hangi masrafı kimin üstleneceği yöreden yöreye ve aileden aileye değişir. En sağlıklı yol, tarafların beklentilerini erken ve açıkça konuşup kararları yazılı (bir mesaj ya da ortak tablo bile olur) kayıt altına almaktır.

## Bütçe aracı

DüğünOS çift panelindeki bütçe aracıyla kalemleri, teklifleri, ödenen ve kalan tutarları gelin ve damat olarak ortak takip edebilirsiniz. Hesap açmak çiftler için ücretsizdir.`,
    faq: [
      { q: "Düğün bütçesi nasıl hesaplanır?", a: "Önce birikim, aile katkısı ve varsa krediden oluşan toplam bütçeyi belirleyin. Ardından kalemleri önceliğe göre sıralayıp her kalem için gerçek, yazılı teklifler toplayın ve beklenmeyen giderler için bir pay ayırın." },
      { q: "Düğün masraflarını kim karşılar?", a: "Bu konu yöreye ve ailelere göre büyük farklılık gösterir. Tarafların beklentilerini erken konuşup kararları yazılı hale getirmek en sağlıklısıdır." },
      { q: "Düğünde en çok para nereye harcanır?", a: "Çoğu düğünde mekân ve ikram, davetli sayısıyla doğrudan arttığı için en büyük kalemdir. Ancak dağılım her çiftin önceliklerine göre değişir." },
      { q: "Düğün bütçesini düşürmenin en etkili yolu nedir?", a: "Davetli sayısını gözden geçirmek, esnek veya sezon dışı tarih seçmek ve paket teklifleri kalem kalem fiyatlarla karşılaştırmak en etkili yöntemlerdir." },
    ],
    services: [
      { label: "Evlilik paketleri", href: "/paketler" },
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
    ],
    related: ["dugun-hazirlik-listesi", "dugun-salonu-secimi", "ceyiz-listesi"],
  },
  {
    slug: "dugun-salonu-secimi",
    title: "Düğün Salonu Seçerken Sorulacak 25 Soru",
    metaTitle: "Düğün Salonu Seçimi: Sorulacak 25 Soru ve Kontrol Listesi",
    description: "Düğün salonu nasıl seçilir? Kapasite, menü, fiyata dahil olanlar, ses-ışık, otopark, kapora ve iptal koşulları: düğün salonu görüşmesinde sormanız gereken 25 soru.",
    audience: "cift",
    keywords: ["düğün salonu seçimi", "düğün salonu", "düğün mekanı nasıl seçilir", "düğün salonunda sorulacak sorular", "kır düğünü mekanı"],
    image: "/images/kategori/salon.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Mekân görüşmesine bu listeyle gidin: kapasite, menü, saat, dahil olanlar, ses-ışık, kapora ve iptal koşulları için sormanız gereken her şey.",
    body: `Düğün mekânı; tarihinizi, bütçenizi ve düğünün atmosferini belirleyen ilk büyük karardır. Görüşmede heyecana kapılıp önemli soruları atlamak kolaydır. Bu listeyi telefonunuza kaydedin ve her mekânda aynı soruları sorun; böylece teklifleri gerçekten karşılaştırabilirsiniz.

## Önce kendi cevaplarınızı bilin

Mekân gezmeden önce şu üç konuda netleşin:

- Yaklaşık davetli sayısı
- Düğün tarzı: kapalı salon, kır, otel, tekne, restoran
- Mekân için ayırdığınız bütçe aralığı

## Tarih ve kapasite

1. Hangi tarihler müsait? Alternatif tarihlerde fiyat farkı var mı?
2. Oturmalı ve ayakta kapasite nedir? Davetli sayımız için hangi düzen öneriliyor?
3. Aynı gün mekânda başka bir düğün veya etkinlik olacak mı?
4. Düğün saat kaçta başlıyor, en geç kaçta bitiyor? Süre aşımında ücret nedir?

## Fiyat ve dahil olanlar

5. Fiyat kişi başı mı, sabit mi?
6. Fiyata neler dahil: yemek, ikram, pasta, süsleme, masa-sandalye giydirme, ses-ışık?
7. KDV ve servis ücreti fiyata dahil mi?
8. Minimum davetli sayısı veya minimum harcama şartı var mı?
9. Kesin davetli sayısını en geç ne zaman bildirmemiz gerekiyor?

## Menü ve ikram

10. Menü seçenekleri neler? Tadım yapılabiliyor mu?
11. Vejetaryen, çocuk menüsü veya diyet ihtiyaçları için alternatif var mı?
12. Dışarıdan pasta, tatlı veya ikram getirmek mümkün mü, ek ücreti var mı?

## Teknik altyapı ve hizmetler

13. Ses ve ışık sistemi mekânın mı? Kendi DJ'imizi veya orkestramızı getirebilir miyiz?
14. Elektrik altyapısı (özellikle kır düğünlerinde) yeterli mi, jeneratör var mı?
15. Gelin odası var mı?
16. Otopark kapasitesi ve vale hizmeti var mı?
17. Engelli erişimi (rampa, asansör, uygun tuvalet) var mı?
18. Açık hava mekânlarında yağmur ve rüzgâr için B planı nedir?

## Nikâh

19. Mekânda nikâh masası kurulabiliyor mu? Belediye memurunun gelmesi için süreç nasıl işliyor?

## Organizasyon ve tedarikçiler

20. Mekânın anlaşmalı tedarikçileri var mı? Kendi fotoğrafçımızı, organizasyon firmamızı getirebilir miyiz?
21. Kurulum ve söküm için mekâna ne zaman girilebilir?
22. Düğün günü bizimle ilgilenecek sorumlu kişi kim olacak?

## Sözleşme ve ödeme

23. Kapora ne kadar, kalan ödeme ne zaman yapılıyor?
24. İptal veya tarih değişikliği durumunda kapora iadesi koşulları nelerdir?
25. Mücbir sebep (afet, salgın vb.) durumunda ne olur?

> Tüm cevapları **sözleşmeye yazdırın**. Sözlü verilen sözler düğün günü tartışma konusu olabilir.

## Mekânı ziyaret ederken

- Düğün saatinize yakın bir saatte gidin; ışığı ve atmosferi görün.
- Mümkünse kurulmuş bir düğün düzenini görmek isteyin.
- Tuvaletlerin, mutfağın ve gelin odasının temizliğine bakın.
- Mekânın çevresindeki trafik ve ulaşımı kontrol edin.

## Mekânları karşılaştırın

DüğünOS'ta bulunduğunuz il ve ilçeye göre [düğün salonlarını](/kategori/dugun-salonlari), [kır düğünü](/kategori/kir-dugunu), [otel](/kategori/otel-dugunu) ve [tekne düğünü](/kategori/tekne-dugunu) mekânlarını listeleyip karşılaştırabilirsiniz.`,
    faq: [
      { q: "Düğün salonu ne kadar önceden tutulmalı?", a: "Popüler tarihler ve yaz sezonu için genellikle 8–12 ay önceden rezervasyon önerilir. Sezon dışı ve hafta içi tarihlerde daha kısa sürede de yer bulunabilir." },
      { q: "Düğün salonunda fiyata neler dahil olur?", a: "Mekâna göre değişir: yemek, ikram, pasta, süsleme, masa-sandalye giydirme ve ses-ışık dahil olabilir veya ayrı ücretlendirilebilir. KDV ve servis ücreti dahil mi diye mutlaka sorun ve sözleşmeye yazdırın." },
      { q: "Düğün salonu kaporası iade edilir mi?", a: "İade koşulları mekânın sözleşmesine bağlıdır. İptal ve tarih değişikliği koşullarını imzalamadan önce okuyun ve yazılı alın." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Kır düğünü mekânları", href: "/kategori/kir-dugunu" },
      { label: "Otel düğünü", href: "/kategori/otel-dugunu" },
      { label: "Tekne düğünü", href: "/kategori/tekne-dugunu" },
    ],
    related: ["dugun-butcesi-nasil-hazirlanir", "dugun-hazirlik-listesi", "dugun-gunu-akisi"],
  },
  {
    slug: "dugun-fotografcisi-nasil-secilir",
    title: "Düğün Fotoğrafçısı Nasıl Seçilir? Görüşme Soruları ve Paket Karşılaştırma",
    metaTitle: "Düğün Fotoğrafçısı Nasıl Seçilir? Sorulacak Sorular",
    description: "Düğün fotoğrafçısı seçerken nelere bakılmalı? Çekim tarzları, tam düğün albümü inceleme, paket içeriği, teslim süresi, dış çekim ve sözleşmede olması gerekenler.",
    audience: "cift",
    topic: "fotograf",
    keywords: ["düğün fotoğrafçısı", "düğün fotoğrafçısı seçimi", "dış çekim", "düğün hikayesi", "düğün albümü"],
    image: "/images/kategori/fotograf.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Yalnızca en güzel karelere değil, tam bir düğünün teslim edilen albümüne bakın. Fotoğrafçı seçerken sorulacak sorular ve sözleşme kontrol listesi.",
    body: `Düğün bittiğinde geriye kalan en kalıcı şeyler fotoğraflar ve videolardır. Bu yüzden fotoğrafçı seçimi, bütçe kadar tarz ve güven meselesidir.

## Önce tarzınızı belirleyin

- **Belgesel / hikâye anlatımı:** Anları müdahale etmeden, doğal haliyle yakalar.
- **Klasik / pozlu:** Planlı, düzenli ve aile pozlarına ağırlık veren çekimler.
- **Editoryal / sanatsal:** Moda çekimi havasında, ışık ve kompozisyonun ön planda olduğu kareler.
- **Karma:** Çoğu fotoğrafçı bu tarzları birlikte kullanır; ağırlığın nerede olduğunu sorun.

## Portföy değil, tam düğün isteyin

Sosyal medyada gördüğünüz kareler, fotoğrafçının yüzlerce düğün arasından seçtiği en iyi işlerdir. Karar vermeden önce **bir düğünün baştan sona teslim edilmiş albümünü veya galerisini** görmek isteyin. Böylece:

- Zor ışık koşullarında (karanlık salon, öğle güneşi) nasıl sonuç aldığını,
- Misafir ve aile fotoğraflarına ne kadar özen gösterdiğini,
- Gün boyu tutarlı bir kalite sunup sunmadığını görürsünüz.

## Görüşmede sorulacak sorular

1. Tarihimiz müsait mi? Düğün günü kim çekecek, siz mi ekibinizden biri mi?
2. Ekipte kaç kişi olacak (fotoğraf, video, drone)?
3. Çekim kaç saat sürecek? Süre aşımında ücret nedir?
4. Paket içeriği nedir: dış çekim, hazırlık çekimi, nikâh, düğün, albüm, klip?
5. Kaç fotoğraf teslim edilecek, düzenlenmiş (rötuşlu) olanlar hangileri?
6. Ham dosyalar teslim ediliyor mu?
7. Teslim süresi ne kadar? Albüm teslimi ayrı mı?
8. Fotoğraflar hangi formatta ve nasıl teslim edilecek (çevrim içi galeri, USB)?
9. Dış çekim mekânlarının giriş veya izin ücretleri kime ait?
10. Ulaşım ve konaklama (şehir dışı) ücretleri fiyata dahil mi?
11. Yedekleme nasıl yapılıyor? (Profesyoneller çift kart yuvalı makine ve yedek ekipman kullanır.)
12. Fotoğraflarımızı tanıtım için paylaşacak mısınız? (KVKK kapsamında izninizi isteyip istemediğine dikkat edin.)

## Dış çekim planlaması

- Dış çekimi düğün günü mü, öncesinde mi (pre-wedding) yapacağınıza karar verin. Ayrı günde yapılan çekim, düğün günü zamanı rahatlatır.
- Işık için gün batımına yakın saatler idealdir; mekânın kapanış saatini kontrol edin.
- Rahat ayakkabı ve rötuş çantasını unutmayın.

## Sözleşmede olması gerekenler

- Tarih, başlangıç-bitiş saatleri ve çekim yapılacak yerler
- Ekip sayısı ve isimleri
- Teslim edilecek ürünler (fotoğraf sayısı, albüm sayfa ve ebadı, video süresi)
- Teslim tarihleri
- Kapora, kalan ödeme ve iptal koşulları
- Fotoğrafçının hastalık veya acil durumunda yerine kimin geleceği
- Fotoğrafların paylaşım izni

## Düğün günü fotoğrafçıya iletilecekler

- [Düğün günü akışı](/rehber/dugun-gunu-akisi) ve saatleri
- Mutlaka çekilmesini istediğiniz kişi ve aile grupları listesi
- Mekân ve dış çekim adresleri
- Ailedeki hassas durumlar (ayrı oturan ebeveynler gibi)

DüğünOS'ta [fotoğrafçıları](/kategori/fotografci) ve [video ekiplerini](/kategori/video-cekimi) il ve ilçeye göre listeleyip karşılaştırabilirsiniz.`,
    faq: [
      { q: "Düğün fotoğrafçısı ne kadar önceden ayarlanmalı?", a: "İyi fotoğrafçıların takvimi, özellikle yaz sezonunda erken dolar. Mekân ve tarih netleşir netleşmez, genellikle 8–10 ay önceden görüşmeye başlamak önerilir." },
      { q: "Düğün fotoğrafçısı seçerken nelere bakılmalı?", a: "Tarzının size uyması, baştan sona teslim edilmiş tam bir düğün albümünün kalitesi, paket içeriği, teslim süresi ve sözleşme koşulları en önemli kriterlerdir." },
      { q: "Ham fotoğraflar teslim edilir mi?", a: "Fotoğrafçıya göre değişir; bazıları yalnızca düzenlenmiş fotoğrafları teslim eder. Bunu görüşmede sorup sözleşmeye yazdırın." },
    ],
    services: [
      { label: "Fotoğrafçılar", href: "/kategori/fotografci" },
      { label: "Video çekimi", href: "/kategori/video-cekimi" },
    ],
    related: ["dugun-gunu-akisi", "dugun-salonu-secimi", "dugun-hazirlik-listesi"],
  },
  {
    slug: "davetiye-rehberi",
    title: "Düğün Davetiyesi Rehberi: Ne Zaman Gönderilir, Ne Yazılır?",
    metaTitle: "Düğün Davetiyesi: Ne Zaman Gönderilir? Metin Örnekleri",
    description: "Düğün davetiyesi ne zaman gönderilir, davetiyeye ne yazılır? Davetiye metni örnekleri, dijital davetiye, katılım teyidi ve davetiye siparişinde dikkat edilecekler.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["düğün davetiyesi", "davetiye sözleri", "davetiye ne zaman dağıtılır", "dijital davetiye", "davetiye metni"],
    image: "/images/kategori/organizasyon.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Davetiyeleri ne zaman sipariş etmeli, ne zaman göndermeli, üzerine neler yazmalı? Metin örnekleri ve dijital davetiye ipuçları.",
    body: `Davetiye, misafirlerinizin düğününüzle ilgili gördüğü ilk şeydir. Hem gerekli bilgileri eksiksiz vermeli hem de düğününüzün tarzını yansıtmalıdır.

## Davetiye zaman planı

- **4–6 ay önce:** Tasarım seçimi ve davetli listesinin kesinleşmesi
- **3–4 ay önce:** Sipariş ve baskı (prova baskıyı mutlaka kontrol edin)
- **1,5–2 ay önce:** Davetiyelerin gönderilmesi
- **Şehir dışı ve yurt dışı misafirler:** Ulaşım ve izin planı için çok daha erken, bir "tarihi ayırın" (save the date) mesajı ile haber verin.

## Davetiyede olması gereken bilgiler

- Gelin ve damadın adları
- Ailelerin adları (geleneğe göre)
- Tarih, gün ve saat
- Mekânın adı ve açık adresi
- Etkinlik türü: nikâh, düğün, nikâh + yemek
- Katılım teyidi için iletişim bilgisi ve son tarih
- (İsteğe bağlı) Kıyafet kodu, otopark ve ulaşım bilgisi, konum için karekod

## Davetiye metni örnekleri

**Klasik:**
"Hayatımızı birleştirdiğimiz bu mutlu günümüzde sizleri de aramızda görmekten mutluluk duyarız."

**Aile ağırlıklı:**
"Çocuklarımız [Gelin] ile [Damat]'ın düğün törenlerinde sizleri de aramızda görmekten onur duyarız." (Altına iki ailenin adları yazılır.)

**Modern ve kısa:**
"Evleniyoruz! Bu güzel günde yanımızda olmanızı çok isteriz."

**Nikâh ve yemek:**
"Nikâhımızı ve ardından verilecek yemeğimizi sizlerle paylaşmak isteriz."

## Basılı mı dijital mi?

| | Basılı davetiye | Dijital davetiye |
|---|---|---|
| Artıları | Geleneksel, hatıra değeri yüksek, büyüklere uygun | Hızlı, ekonomik, konum ve katılım teyidi kolay |
| Dikkat | Baskı ve dağıtım süresi, adres listesi | Kişisel mesajla gönderin; toplu ve imzasız göndermeyin |

Birçok çift ikisini birlikte kullanıyor: aile büyüklerine basılı davetiye, arkadaşlara dijital davetiye.

## Katılım teyidi (LCV) nasıl toplanır?

Kesin davetli sayısı mekân, ikram ve oturma planı için kritiktir. Davetiyeye bir son tarih yazın ve teyitleri tek bir listede toplayın. Son tarihten sonra yanıt vermeyenleri nazikçe arayın.

## Sipariş verirken dikkat edilecekler

- İsimlerin yazımını (özellikle Türkçe karakterleri) prova baskıda iki kişi kontrol etsin.
- Adet hesaplarken aileleri hane olarak sayın ve yedek ekleyin.
- Zarf, mühür, kurdele gibi eklerin fiyata dahil olup olmadığını sorun.
- Teslim tarihini yazılı alın.

DüğünOS'ta [davetiye firmalarını](/kategori/davetiye) ve [nikâh şekeri](/kategori/nikah-sekeri) üreticilerini il ve ilçeye göre karşılaştırabilirsiniz.`,
    faq: [
      { q: "Düğün davetiyesi ne zaman gönderilir?", a: "Genellikle düğünden 1,5–2 ay önce gönderilir. Şehir dışı ve yurt dışından gelecek misafirlere ise çok daha erken haber vermek iyi olur." },
      { q: "Davetiyede neler yazmalı?", a: "Gelin ve damadın adları, gerekirse ailelerin adları, tarih, gün ve saat, mekânın adı ve açık adresi, etkinlik türü ve katılım teyidi için iletişim bilgisi bulunmalıdır." },
      { q: "Dijital davetiye kabalık sayılır mı?", a: "Kişisel bir mesajla gönderildiğinde çoğu misafir için uygundur. Aile büyükleri için basılı davetiye tercih etmek iyi bir denge sağlar." },
    ],
    services: [
      { label: "Davetiye", href: "/kategori/davetiye" },
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
    ],
    related: ["dugun-hazirlik-listesi", "nikah-icin-gerekli-belgeler", "dugun-gunu-akisi"],
  },
  {
    slug: "balayi-planlama-rehberi",
    title: "Balayı Planlama Rehberi: Rota, Zamanlama, Bütçe ve Belgeler",
    metaTitle: "Balayı Planlama Rehberi: Rota, Bütçe ve Belgeler",
    description: "Balayı nasıl planlanır? Yurt içi ve yurt dışı balayı rotası seçimi, zamanlama, bütçe, pasaport ve vize, tur şirketi seçiminde dikkat edilecekler ve bavul listesi.",
    audience: "cift",
    topic: "balayi",
    keywords: ["balayı", "balayı planlama", "balayı rotaları", "yurt içi balayı", "yurt dışı balayı"],
    image: "/images/kategori/balayi.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Hemen mi, birkaç ay sonra mı? Deniz mi, şehir mi? Balayını hayalinizdeki gibi planlamak için rota, belge ve bütçe rehberi.",
    body: `Düğün telaşından sonra balayı, ikinizin baş başa kalacağı ilk büyük tatildir. İyi bir planlama, bu tatilin düğün kadar unutulmaz olmasını sağlar.

## Balayı ne zaman yapılmalı?

- **Düğünün hemen ardından:** Klasik tercih. Yorgunluğu hesaba katarak ilk gün ulaşımını hafif tutun.
- **Birkaç hafta veya ay sonra:** Düğün masraflarının ardından bütçeyi toparlamak, izinleri ayarlamak veya hedef rotanın en iyi mevsimini yakalamak için tercih edilir.

## Rota seçerken birlikte cevaplayın

1. Deniz-kum mu, şehir ve kültür mü, doğa ve macera mı?
2. Kaç gün izniniz var? Uzun uçuşlar kısa tatillerde yorucu olabilir.
3. Hangi mevsimde gideceksiniz? Hedefin yağmur veya kasırga sezonunu kontrol edin.
4. Toplam bütçeniz ne kadar?
5. Pasaport ve vize durumunuz ne?

## Yurt içi mi yurt dışı mı?

**Yurt içi** balayı; vize derdi olmaması, kısa ulaşım süresi ve esnek planlama avantajı sunar. Ege ve Akdeniz kıyıları, Kapadokya, Karadeniz yaylaları ve butik otelleriyle öne çıkan pek çok rota vardır.

**Yurt dışı** balayında ise belge ve zamanlama daha önemlidir: vize gerektiren ülkelerde başvurunun yoğun dönemlerde uzayabileceğini hesaba katın.

## Belgeler ve resmî işlemler

- **Pasaport:** Birçok ülke, dönüş tarihinden itibaren belirli bir süre geçerli pasaport ister. Pasaportunuzun geçerlilik tarihini rezervasyondan önce kontrol edin.
- **Vize:** Gideceğiniz ülkenin güncel vize koşullarını resmî kaynaklardan kontrol edin.
- **Soyadı değişikliği:** Nikâhtan sonra kimlik ve pasaport yenilemesi gerekebilir. Biletler pasaporttaki isimle birebir aynı olmalıdır; yeni belgeleriniz hazır değilse rezervasyonu mevcut pasaportunuzdaki adla yapın.
- **Seyahat sağlık sigortası:** Kapsamını ve teminat sınırlarını okuyun.

## Tur şirketi veya acente ile çalışırken

- Acentenin TÜRSAB belge numarasını kontrol edin.
- Paket içeriğini (uçuş, transfer, konaklama, yemek, turlar) kalem kalem yazılı alın.
- İptal ve değişiklik koşullarını okuyun.
- Balayı çiftlerine özel hizmetleri (oda süslemesi, akşam yemeği) sorun; bazen yalnızca rezervasyonda belirtmek yeterlidir.

## Bütçe ipuçları

- Uçuşları erken alın; tarih esnekliği fiyatı etkileyebilir.
- Yemek ve günlük harcamaları da bütçeye ekleyin.
- Döviz kurunu ve kart kullanım ücretlerini hesaba katın.
- Düğün bütçenizde balayını ayrı bir kalem olarak tutun ([düğün bütçesi rehberi](/rehber/dugun-butcesi-nasil-hazirlanir)).

## Balayı bavul listesi

- Pasaport, kimlik, biletler, rezervasyon belgeleri (dijital ve basılı kopya)
- Kredi kartı ve bir miktar nakit
- İlaçlar, güneş kremi, kişisel bakım ürünleri
- Adaptör, şarj cihazları, powerbank
- Hedefe uygun kıyafetler, rahat yürüyüş ayakkabısı
- Özel bir akşam için şık bir kıyafet

DüğünOS'ta [balayı ve seyahat](/kategori/balayi) kategorisindeki acenteleri inceleyebilirsiniz; bu kategoride işletmelerden kayıt sırasında yetki belgesi istenir.`,
    faq: [
      { q: "Balayı düğünden hemen sonra mı yapılmalı?", a: "Zorunlu değildir. Düğünün hemen ardından gitmek klasik tercihtir; ancak bütçe, izin veya mevsim nedeniyle birkaç hafta ya da ay sonra gitmek de yaygındır." },
      { q: "Balayı biletini hangi soyadıyla almalıyım?", a: "Biletteki isim, seyahatte kullanacağınız pasaporttaki isimle birebir aynı olmalıdır. Nikâhtan sonra yeni pasaportunuz hazır değilse rezervasyonu mevcut pasaportunuzdaki adla yapın." },
      { q: "Balayı için tur şirketi seçerken nelere dikkat edilmeli?", a: "TÜRSAB belge numarası, paket içeriğinin yazılı olması, iptal ve değişiklik koşulları ile seyahat sigortası kapsamı kontrol edilmelidir." },
    ],
    services: [
      { label: "Balayı", href: "/kategori/balayi" },
      { label: "Villa ve otel", href: "/kategori/villa-ve-otel" },
    ],
    related: ["dugun-butcesi-nasil-hazirlanir", "damadin-yapilacaklar-listesi", "nikah-icin-gerekli-belgeler"],
  },
  {
    slug: "nisan-ve-soz-organizasyonu",
    title: "Söz ve Nişan Nasıl Yapılır? Farkları, Gelenekler ve Organizasyon",
    metaTitle: "Söz ve Nişan Nasıl Yapılır? Farkları ve Hazırlık Listesi",
    description: "Söz ile nişan arasındaki fark nedir, söz ve nişan nasıl yapılır? Yüzük takma, nişan tepsisi, kurdele kesme, nişan kıyafeti, mekân ve organizasyon hazırlık listesi.",
    audience: "cift",
    keywords: ["nişan nasıl yapılır", "söz nasıl yapılır", "söz ve nişan farkı", "nişan organizasyonu", "nişan tepsisi"],
    image: "/images/kategori/kuyumcu.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Söz ve nişan arasındaki fark, yüzük takma ve kurdele kesme geleneği, kıyafet, mekân ve hazırlık listesi.",
    body: `Kız istemenin ardından gelen söz ve nişan, iki ailenin birlikteliğini daha geniş bir çevreyle paylaştığı törenlerdir. Bazı aileler ikisini ayrı yapar, bazıları tek bir törende birleştirir.

> Söz ve nişan gelenekleri yöreden yöreye çok farklıdır. Aşağıda en yaygın uygulamaları bulacaksınız; ailelerinizle konuşarak kendinize uyarlayın.

## Söz ile nişan arasındaki fark nedir?

| | Söz | Nişan |
|---|---|---|
| Kapsam | Genellikle yakın aile | Daha geniş aile ve arkadaşlar |
| Yer | Çoğunlukla kız evi | Ev, restoran, salon veya organizasyon mekânı |
| Yüzük | Söz yüzüğü (bazı ailelerde) | Nişan yüzükleri kurdeleyle bağlanır |
| Atmosfer | Sade ve samimi | Daha kalabalık ve eğlenceli |

## Söz nasıl yapılır?

Söz, genellikle kız istemeden kısa bir süre sonra kız evinde, yakın aile arasında yapılır. Damat tarafı çiçek ve çikolata getirir, bazı ailelerde söz yüzükleri takılır ve dualar edilir. Tören sade ve kısadır; ardından ikram ve sohbetle devam eder.

## Nişan nasıl yapılır?

### Nişan töreni akışı
1. **Misafirlerin karşılanması** ve ikramlar
2. **Çiftin girişi** (müzikli bir giriş tercih edilebilir)
3. **Yüzüklerin takılması:** Yüzükler bir kurdeleyle birbirine bağlanır ve nişan tepsisinde getirilir. Yüzükleri genellikle ailenin bir büyüğü takar.
4. **Kurdele kesme:** Yüzükleri takan büyük, aradaki kurdeleyi keser ve iyi dileklerde bulunur.
5. **Takı takma ve tebrikler**
6. **Pasta, eğlence ve fotoğraf**

### Nişan için hazırlık listesi
- Nişan yüzükleri ve nişan tepsisi (kurdele, makas)
- Gelin için nişanlık, damat için takım elbise
- Mekân ve süsleme
- İkramlar ve nişan pastası
- Müzik
- Fotoğrafçı
- Misafirlere küçük hediyeler (isteğe bağlı)
- Davet (telefon, mesaj veya küçük bir davetiye)

## Nişanlık seçimi

Nişanlık için pastel tonlar, pudra, şampanya, lila ve gece mavisi sık tercih edilir. Gelinlikten farklı bir siluet ve renk seçmek fotoğraflarda çeşitlilik sağlar. Kiralama veya satın alma seçeneklerini [gelinlik rehberimizdeki](/rehber/gelinlik-secimi-rehberi) kriterlerle değerlendirebilirsiniz.

## Nişanı evde mi, mekânda mı yapmalı?

Misafir sayısı birkaç aileyi aşıyorsa bir restoran, bahçe veya organizasyon mekânı hem ev sahiplerinin yükünü azaltır hem de fotoğraflar için daha uygun bir ortam sunar. Organizasyon firmasıyla çalışırsanız paket içeriğini (süsleme, nişan tepsisi, masa düzeni, müzik, süre) yazılı alın.

## Masrafları kim karşılar?

Yaygın uygulamada nişan masraflarını kız tarafı, yüzük ve takıları damat tarafı üstlenir; ancak bu konu yöreye ve ailelere göre değişir. Beklentileri önceden konuşmak her iki aileyi de rahatlatır.`,
    faq: [
      { q: "Söz ile nişan arasındaki fark nedir?", a: "Söz genellikle kız evinde yakın aile arasında yapılan sade bir törendir. Nişan ise daha geniş bir davetli grubuyla, yüzüklerin kurdeleyle takılıp kesildiği daha kalabalık bir kutlamadır." },
      { q: "Nişanda yüzüğü kim takar?", a: "Genellikle ailenin bir büyüğü yüzükleri takar ve aradaki kurdeleyi keser. Bu kişi çoğu zaman mutlu bir evliliği olan, saygı duyulan bir aile büyüğüdür." },
      { q: "Nişan masraflarını kim karşılar?", a: "Yaygın uygulamada nişan masraflarını kız tarafı, yüzük ve takıları damat tarafı üstlenir; ancak bu yöreden yöreye değişir." },
    ],
    services: [
      { label: "Nişan organizasyonu", href: "/kategori/nisan-organizasyonu" },
      { label: "Söz organizasyonu", href: "/kategori/soz-organizasyonu" },
      { label: "Nişanlık", href: "/kategori/nisanlik" },
      { label: "Kuyumcu", href: "/kategori/kuyumcu" },
    ],
    related: ["kiz-isteme-rehberi", "kina-gecesi-nasil-yapilir", "evlilik-teklifi-nasil-yapilir"],
  },
  {
    slug: "dugun-gunu-akisi",
    title: "Düğün Günü Akışı: Saat Saat Örnek Program",
    metaTitle: "Düğün Günü Akışı: Saat Saat Örnek Program ve Görevler",
    description: "Düğün günü nasıl planlanır? Gelin hazırlığından gelin almaya, dış çekimden nikâha ve düğün kapanışına kadar saat saat örnek düğün programı ve görev dağılımı.",
    audience: "cift",
    keywords: ["düğün günü akışı", "düğün programı", "düğün günü planı", "düğün sıralaması", "düğün akışı nasıl olmalı"],
    image: "/images/kategori/salon.webp",
    published: "2026-12-16",
    updated: "2026-12-16",
    excerpt: "Sabah hazırlığından son dansa kadar düğün gününü saat saat planlayın. Görev dağılımı ve tedarikçilerle paylaşılacak akış şablonu.",
    body: `Düğün günü, aylarca süren hazırlığın birkaç saate sığdığı gündür. Yazılı bir akış planı, herkesin ne zaman nerede olacağını bilmesini sağlar ve sizin günün tadını çıkarmanıza izin verir.

## Akış planını kimlerle paylaşmalı?

- Fotoğraf ve video ekibi
- Kuaför ve makyaj sanatçısı
- Mekân sorumlusu ve organizasyon firması
- Müzik ekibi (orkestra / DJ)
- Gelin arabası şoförü
- Sağdıç, nedime ve günün koordinasyonunu üstlenecek yakınınız

## Örnek düğün günü programı (akşam düğünü)

Aşağıdaki program, nikâhın düğünle aynı mekânda akşam kıyıldığı bir düğün için örnektir. Saatleri kendi mekânınıza, mevsime (gün batımı saati) ve geleneklerinize göre uyarlayın.

| Saat | Ne oluyor? | Sorumlu |
|---|---|---|
| 09:00 | Gelin ve damat kahvaltı | — |
| 10:00 | Gelin kuaförde: saç ve makyaj | Kuaför |
| 11:00 | Damat hazırlığı | Sağdıç |
| 13:30 | Hazırlık çekimi (gelinlik giyilmesi, detaylar) | Fotoğrafçı |
| 14:30 | Damat gelini almaya gider; ilk görüşme | Damat, fotoğrafçı |
| 15:00 | Dış çekim | Fotoğrafçı |
| 17:30 | Mekâna varış, gelin odasında dinlenme ve rötuş | Kuaför |
| 18:30 | Misafirlerin karşılanması | Aileler |
| 19:00 | Çiftin girişi ve ilk dans | DJ / orkestra |
| 19:30 | Nikâh töreni | Evlendirme memuru |
| 20:00 | Yemek / ikram | Mekân |
| 21:00 | Takı töreni | Aileler |
| 21:45 | Pasta kesimi | Mekân |
| 22:00 | Eğlence ve dans | DJ / orkestra |
| 23:30 | Kapanış ve uğurlama | — |

## Geleneksel unsurlar

Yöreye göre programa şunlar da eklenebilir:

- **Gelin alma:** Damat ve ailesinin davul-zurna veya konvoyla gelini baba evinden alması; kapıda "kapı parası" geleneği.
- **Bel bağlama:** Gelinin beline kırmızı kuşak bağlanması (genellikle baba veya ağabey tarafından).
- **Takı töreni:** Düğünün ortasında, misafirlerin çifte takı taktığı bölüm. Uzun sürebileceği için programda yeterli zaman ayırın.

## Akışı rahatlatan ipuçları

- **Her aşamaya tampon süre ekleyin.** Trafik, saç rötuşu, kayıp bir ayakkabı... 15–30 dakikalık boşluklar günü kurtarır.
- **Bir koordinatör belirleyin.** Tedarikçilerin size değil, bu kişiye ulaşması gerekir.
- **Ödemeleri önceden halledin.** Kalan ödemeleri düğünden önce yapın veya zarflayıp koordinatöre verin.
- **Yemek yemeyi unutmayın.** Mekândan gelin ve damat için tabakları ayrı ayırmasını isteyin.
- **Aile fotoğrafları listesi:** Fotoğrafçıya kimlerin hangi gruplarda çekileceğini önceden verin.

## Gündüz düğünü ve kır düğünü için not

Gündüz veya kır düğünlerinde dış çekimi düğünden önceki güne almak, öğle güneşinin sert ışığından kaçınmanızı ve günü daha rahat geçirmenizi sağlar. Açık hava düğünlerinde yağmur planını akışa mutlaka ekleyin.

Hazırlık sürecinin tamamı için [düğün hazırlık listesi](/rehber/dugun-hazirlik-listesi), gelin için [acil durum çantası](/rehber/gelin-dugun-gunu-cantasi), damat için [yapılacaklar listesi](/rehber/damadin-yapilacaklar-listesi) rehberlerimize göz atın.`,
    faq: [
      { q: "Düğünde nikâh ne zaman kıyılır?", a: "Nikâh düğünle aynı mekânda kıyılacaksa genellikle çiftin girişinden ve ilk danstan sonra, yemekten önce kıyılır. Sıralama mekâna ve tercihinize göre değişebilir." },
      { q: "Düğün günü dış çekim ne zaman yapılır?", a: "Akşam düğünlerinde genellikle öğleden sonra yapılır. Gün batımına yakın saatler ışık açısından idealdir; gündüz düğünlerinde dış çekimi önceki güne almak rahatlık sağlar." },
      { q: "Takı töreni düğünün hangi bölümünde yapılır?", a: "Genellikle yemek veya ikramın ardından, düğünün ortasında yapılır. Davetli sayısına göre uzun sürebileceği için programda yeterli zaman ayrılmalıdır." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Organizasyon", href: "/kategori/organizasyon" },
      { label: "DJ", href: "/kategori/dj" },
      { label: "Gelin arabası", href: "/kategori/gelin-arabasi" },
    ],
    related: ["dugun-hazirlik-listesi", "gelin-dugun-gunu-cantasi", "damadin-yapilacaklar-listesi", "dugun-fotografcisi-nasil-secilir"],
  },
];
