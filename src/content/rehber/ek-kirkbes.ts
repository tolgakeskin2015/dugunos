import type { Guide } from "./types";

/** 45. dalga: DASK ve konut sigortası, ev satın alırken dikkat, yeni evliler için tasarruf, davetli listesi nasıl kısaltılır, nikâh şekeri yerine bağış, alkolsüz düğün. */
const D = "2026-12-17";

export const EK_KIRKBES: Guide[] = [
  {
    slug: "dask-ve-konut-sigortasi",
    title: "DASK ve Konut Sigortası: Yeni Evliler Ne Bilmeli?",
    metaTitle: "DASK ve Konut Sigortası: Yeni Evliler İçin Rehber",
    description: "DASK ile konut sigortasının farkı nedir? Kimin yaptırması gerekir, kiracı ve ev sahibi için öneriler, eşya teminatı ve poliçe seçerken dikkat edilecekler.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["dask nedir", "konut sigortası", "zorunlu deprem sigortası", "kiracı ev sigortası", "eşya sigortası"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Zorunlu deprem sigortası ile konut sigortasının farkı, kiracı ve ev sahibi için öneriler.",
    body: `Yeni bir eve taşınırken çeyiz, mobilya ve beyaz eşya için ciddi bir emek ve bütçe harcanır. Bu birikimi korumanın yollarından biri doğru sigortadır. Türkiye'de konutlar için iki temel sigorta türü öne çıkar: zorunlu deprem sigortası (DASK) ve isteğe bağlı konut sigortası.

> Bu yazı genel bilgilendirme amaçlıdır. Teminatlar, limitler ve koşullar poliçeye ve döneme göre değişir; güncel bilgi için sigorta şirketinize veya acentenize danışın.

## DASK nedir?

Zorunlu Deprem Sigortası, deprem ve depremin yol açtığı yangın, patlama, yer kayması gibi durumlarda **binanın kendisinde** oluşan zararları belirli bir limite kadar karşılar.

- Konut sahipleri için yasal bir yükümlülüktür.
- Binanın yapısını kapsar; ev eşyalarını kapsamaz.
- Teminat limiti sınırlıdır; daha yüksek koruma isteyenler ek sigorta yaptırabilir.
- Tapu ve bazı abonelik işlemlerinde poliçe sorgulanabilir.

## Konut sigortası nedir?

İsteğe bağlı bir sigortadır ve poliçeye göre şu riskleri kapsayabilir:

- Yangın, yıldırım, infilak
- Su baskını ve tesisat kaynaklı su hasarları
- Hırsızlık
- Fırtına, dolu gibi doğal olaylar
- Cam kırılması
- Komşulara verilen zararlar (sorumluluk teminatı)
- Ek teminat olarak deprem (DASK limitinin üzerindeki kısım için)

## Bina mı, eşya mı?

Konut sigortasında iki ayrı teminat düşünülmelidir:

- **Bina teminatı:** Evin yapısı için; genellikle ev sahibini ilgilendirir.
- **Eşya teminatı:** Mobilya, beyaz eşya, elektronik ve çeyiz gibi ev içindeki eşyalar için. Kiracılar da kendi eşyaları için bu teminatı yaptırabilir.

Çeyiz, takı ve değerli eşyaların poliçede nasıl değerlendirildiğini mutlaka sorun. Takılar için bkz. [Düğün takılarını saklama](/rehber/dugun-takilarini-saklama).

## Kiracıysanız

1. Binanın DASK poliçesi olup olmadığını ev sahibine sorun.
2. Kendi eşyalarınız için eşya teminatlı bir konut sigortası düşünün.
3. Kiracının sebep olabileceği zararlar (örneğin su taşması) için sorumluluk teminatını sorun.

Kiralık ev seçimi için bkz. [Evlilik öncesi ev seçimi](/rehber/evlilik-oncesi-ev-secimi).

## Ev sahibiyseniz

1. DASK poliçenizin güncel olduğundan emin olun ve her yıl yenileyin.
2. Bina ve eşya için konut sigortasını birlikte değerlendirin.
3. Ev kredisi kullanıyorsanız bankanın istediği sigortaları ve bunların kapsamını öğrenin. Bkz. [Ev satın alırken dikkat edilecekler](/rehber/ev-satin-alirken-dikkat).

## Poliçe seçerken sorulacaklar

- Hangi riskler kapsanıyor, hangileri kapsam dışı?
- Muafiyet (hasarın sizin karşılayacağınız kısmı) var mı?
- Eşya değeri nasıl belirleniyor?
- Hasar durumunda başvuru süreci nasıl işliyor?
- Asistans hizmetleri (tesisatçı, çilingir, elektrikçi) dahil mi?

## Hasar anında

- Hasarın fotoğraflarını çekin ve zararı büyütecek durumları (su vanasını kapatmak gibi) önleyin.
- Sigorta şirketine en kısa sürede bildirin.
- Fatura ve belgeleri saklayın; büyük eşyaların faturalarını bir klasörde tutmak işinizi kolaylaştırır. Bkz. [Beyaz eşya alırken dikkat](/rehber/beyaz-esya-alirken-dikkat).`,
    faq: [
      { q: "DASK ev eşyalarını kapsar mı?", a: "Hayır. DASK yalnızca binanın yapısında depremden kaynaklanan zararları belirli bir limite kadar karşılar. Eşyalar için eşya teminatlı konut sigortası gerekir." },
      { q: "Kiracı konut sigortası yaptırabilir mi?", a: "Evet. Kiracılar kendi eşyaları için eşya teminatlı konut sigortası yaptırabilir. Binanın DASK poliçesi ise genellikle ev sahibinin sorumluluğundadır." },
      { q: "Konut sigortası neleri kapsar?", a: "Poliçeye göre değişmekle birlikte yangın, su baskını, hırsızlık, doğal olaylar, cam kırılması ve sorumluluk gibi riskleri kapsayabilir. Kapsamı mutlaka poliçeden kontrol edin." },
    ],
    services: [
      { label: "Beyaz eşya", href: "/kategori/beyaz-esya" },
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["evlilik-oncesi-ev-secimi", "yeni-eve-tasinma", "ev-satin-alirken-dikkat", "evlilik-sonrasi-resmi-islemler"],
  },
  {
    slug: "ev-satin-alirken-dikkat",
    title: "Ev Satın Alırken Dikkat Edilecekler: Yeni Evliler İçin Rehber",
    metaTitle: "Ev Satın Alırken Dikkat Edilecekler: Tapu, İskân, Ekspertiz",
    description: "Ev alacak çiftler nelere dikkat etmeli? Tapu ve iskân kontrolü, ekspertiz, bina güvenliği, kredi, ek masraflar ve mal rejiminin etkisi için kontrol listesi.",
    audience: "cift",
    topic: "hukuk",
    keywords: ["ev alırken dikkat edilecekler", "tapu kontrolü", "iskan nedir", "ekspertiz raporu", "yeni evliler ev alma"],
    image: "/images/kategori/mobilya.webp",
    published: D,
    updated: D,
    excerpt: "Ev satın alırken tapu, iskân, ekspertiz, bina güvenliği, kredi ve mal rejimi açısından kontrol listesi.",
    body: `Ev satın almak, birçok çift için hayatlarının en büyük finansal kararıdır. Heyecanla verilen hızlı kararlar yıllarca sürecek sorunlara yol açabilir. Aşağıdaki kontrol listesi, alım sürecinde gözden kaçabilecek önemli noktaları özetler.

> Bu yazı genel bilgilendirme amaçlıdır. Hukuki ve finansal kararlar için bir avukata, gayrimenkul danışmanına veya bankanıza danışın; resmî işlemlerin güncel koşullarını ilgili kurumlardan teyit edin.

## Önce kendinize sorun

- Bütçeniz ne kadar, peşinat ve aylık taksit dengesi nasıl olacak?
- Evin konumu işe, ailelere ve ulaşıma göre uygun mu?
- Kısa vadede çocuk ve daha geniş bir ev ihtiyacı olacak mı?
- Ortak bütçeyle mi alınacak, birinizin birikimiyle mi? Bkz. [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce).

## Tapu kontrolü

- Tapudaki malikin satıcıyla aynı kişi olduğunu doğrulayın.
- Taşınmaz üzerinde ipotek, haciz, şerh gibi kısıtlamalar olup olmadığını kontrol edin.
- Tapunun **kat mülkiyeti** mi **kat irtifakı** mı olduğunu öğrenin; kat mülkiyeti genellikle yapının tamamlandığını ve iskânın alındığını gösterir.

## İskân (yapı kullanma izin belgesi)

- İskânı olmayan binalarda abonelik, kredi ve satış süreçlerinde sorun yaşanabilir.
- Belediyeden binanın projesine uygun yapılıp yapılmadığını araştırın.

## Ekspertiz ve bina güvenliği

- Bağımsız bir ekspertiz raporu, evin gerçek değerini ve olası sorunlarını ortaya koyar. Kredi kullanacaksanız banka da ekspertiz yaptırır.
- Binanın yapım yılını, deprem yönetmeliğine uygunluğunu ve zemin durumunu araştırın.
- Nem, çatlak, tesisat ve çatı durumunu yerinde kontrol edin; mümkünse farklı saatlerde ve yağmurlu bir günde görün.

## Masraflar

Satış fiyatının dışında şu masrafları hesaba katın:

- Tapu harcı ve döner sermaye ücreti
- Varsa emlakçı komisyonu
- Kredi kullanılıyorsa kredi masrafları ve zorunlu sigortalar
- Tadilat, boya ve taşınma
- Abonelikler ve DASK. Bkz. [DASK ve konut sigortası](/rehber/dask-ve-konut-sigortasi).

## Kredi kullanacaksanız

- Farklı bankaların koşullarını karşılaştırın; yalnızca faiz oranına değil, toplam geri ödeme tutarına bakın.
- Gelirinize göre sürdürülebilir bir taksit belirleyin.
- Devlet destekli kampanyaları ve konut kredisi seçeneklerini araştırın. Bkz. [Evlilik kredisi ve devlet destekleri](/rehber/evlilik-kredisi-ve-devlet-destekleri).

## Evlilik ve mülkiyet

- Evlilik içinde edinilen malların paylaşımı, tabi olduğunuz mal rejimine göre belirlenir. Bkz. [Evlilikte mal rejimi](/rehber/evlilikte-mal-rejimi).
- Evi tek kişi adına mı, ortak mı alacağınızı bilinçli bir şekilde konuşun.
- Evlenmeden önce alınan evin durumu ile evlilik içinde alınan evin durumu farklı olabilir; bir hukukçudan bilgi almak faydalıdır.

## Son adımlar

1. Satış öncesi tüm belgeleri yazılı olarak isteyin.
2. Ödemeleri kayıt altına alınabilecek yöntemlerle yapın.
3. Tapu devrini resmî kanallar üzerinden ve randevu ile gerçekleştirin.
4. Anahtar tesliminde evin durumunu fotoğraflarla kayıt altına alın.

Taşınma süreci için bkz. [Yeni eve taşınma](/rehber/yeni-eve-tasinma).`,
    faq: [
      { q: "Ev alırken tapuda nelere bakılmalı?", a: "Malikin satıcıyla aynı kişi olduğu, taşınmaz üzerinde ipotek, haciz veya şerh olup olmadığı ve tapunun kat mülkiyeti mi kat irtifakı mı olduğu kontrol edilmelidir." },
      { q: "İskânsız ev alınır mı?", a: "Alınabilir, ancak abonelik, kredi ve ileride satış süreçlerinde sorun yaşanabilir. Satın almadan önce belediyeden durumu araştırmak önemlidir." },
      { q: "Evlilikte alınan ev kimin olur?", a: "Paylaşım tabi olduğunuz mal rejimine göre belirlenir. Tapu kimin adına olursa olsun, evlilik içinde edinilen mallar için hukuki durumu bir uzmandan öğrenmek faydalıdır." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["evlilikte-mal-rejimi", "evlilik-kredisi-ve-devlet-destekleri", "dask-ve-konut-sigortasi", "evlilik-oncesi-ev-secimi"],
  },
  {
    slug: "yeni-evliler-icin-tasarruf",
    title: "Yeni Evliler İçin Tasarruf: İlk Yılda Bütçeyi Rahatlatmanın Yolları",
    metaTitle: "Yeni Evliler İçin Tasarruf Önerileri: İlk Yıl Bütçe Planı",
    description: "Yeni evli çiftler nasıl tasarruf eder? Düğün sonrası bütçe, sabit giderler, mutfak ve fatura tasarrufu, acil durum fonu ve ortak hedefler için öneriler.",
    audience: "cift",
    keywords: ["yeni evliler tasarruf", "evlilikte tasarruf", "aile bütçesi", "evde tasarruf yolları", "birikim nasıl yapılır"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Düğün sonrası bütçeyi toparlamak, giderleri azaltmak ve birlikte birikim yapmak için pratik öneriler.",
    body: `Düğün ve ev kurma masraflarının ardından birçok çift, ilk yılda bütçesini yeniden dengelemek ister. İyi haber şu ki, birkaç basit alışkanlık ve ortak bir planla hem harcamalarınızı kontrol altına alabilir hem de birikim yapmaya başlayabilirsiniz.

## Önce durumu görün

1. **Gelirleri yazın:** İkinizin toplam aylık geliri.
2. **Sabit giderleri listeleyin:** Kira veya konut kredisi, aidat, faturalar, ulaşım, borç taksitleri.
3. **Değişken giderleri takip edin:** Market, dışarıda yemek, giyim, eğlence.
4. **Düğünden kalan borçları ekleyin:** Kredi kartı veya kredi taksitleri varsa öncelik sırasını belirleyin.

Bir ay boyunca tüm harcamaları kaydetmek, paranın nereye gittiğini görmenin en etkili yoludur. Bkz. [Evlilikte ortak bütçe](/rehber/evlilikte-ortak-butce).

## Düğün sonrası bütçeyi toparlamak

- Düğün takılarını nasıl değerlendireceğinizi birlikte kararlaştırın: borç kapatmak, birikim veya ev ihtiyaçları. Bkz. [Düğün takıları kime aittir](/rehber/dugun-takilari-kime-aittir).
- Yüksek faizli borçları öncelikli kapatmak uzun vadede en büyük tasarrufu sağlar.
- Kullanılmayan düğün eşyalarını (ikinci gelinlik, dekor, aksesuar) satmayı düşünün. Bkz. [İkinci el gelinlik](/rehber/ikinci-el-gelinlik).

## Mutfak ve market

- Haftalık menü planı yapıp alışveriş listesiyle markete gitmek, gereksiz alışverişi azaltır.
- Toplu alım ve mevsim ürünleri genellikle daha ekonomiktir.
- Artan yemekleri değerlendirmek ve dondurucuyu etkin kullanmak israfı önler.
- Dışarıda yemeyi tamamen bırakmak yerine haftalık bir sınır belirleyin.

## Fatura ve enerji

- Beyaz eşyaları tam dolu çalıştırın ve ekonomik programları kullanın.
- Enerji verimli ampuller ve cihazlar uzun vadede tasarruf sağlar. Bkz. [Avize ve aydınlatma seçimi](/rehber/avize-ve-aydinlatma-secimi).
- Isıtmada pencere ve kapı yalıtımına dikkat edin; termostatı makul bir sıcaklıkta tutun.
- Kullanmadığınız abonelikleri (dijital platformlar, üyelikler) gözden geçirin.

## Acil durum fonu

Beklenmedik masraflar (sağlık, iş kaybı, ev arızaları) için birkaç aylık temel giderinizi karşılayacak bir acil durum fonu oluşturmayı hedefleyin. Bu fonu günlük harcama hesabından ayrı tutmak, harcanmasını önler.

## Ortak hedefler belirleyin

- Kısa vadeli: bir tatil, yeni bir mobilya.
- Orta vadeli: araba, ev için peşinat.
- Uzun vadeli: çocukların eğitimi, emeklilik.

Hedefleri yazmak ve her ay ne kadar ayıracağınızı belirlemek motivasyonu artırır. Yatırım kararları için mutlaka lisanslı bir uzmana danışın.

## Birlikte takip etmek

- Ayda bir "bütçe akşamı" yapın; harcamaları ve hedefleri birlikte değerlendirin.
- Suçlamak yerine çözüm odaklı konuşun.
- Küçük başarıları kutlayın; tasarruf bir yarış değil, ortak bir yolculuktur.

İlk yılın diğer konuları için bkz. [Evliliğin ilk yılı](/rehber/evliligin-ilk-yili).`,
    faq: [
      { q: "Yeni evliler tasarrufa nereden başlamalı?", a: "Önce gelirleri, sabit ve değişken giderleri ve varsa düğünden kalan borçları yazarak durumu görmek gerekir. Bir ay boyunca harcamaları kaydetmek en etkili başlangıçtır." },
      { q: "Acil durum fonu ne kadar olmalı?", a: "Genel bir hedef olarak birkaç aylık temel giderleri karşılayacak bir fon önerilir. Bu fonu günlük harcama hesabından ayrı tutmak önemlidir." },
      { q: "Düğün takıları borç kapatmak için kullanılmalı mı?", a: "Bu çiftin ortak kararıdır. Yüksek faizli borçları kapatmak uzun vadede tasarruf sağlayabilir; ancak takıların kime ait olduğu ve nasıl değerlendirileceği konusunda önceden uzlaşmak gerekir." },
    ],
    services: [
      { label: "Evlilik öncesi danışmanlık", href: "/kategori/evlilik-oncesi-danismanlik" },
    ],
    related: ["evlilikte-ortak-butce", "evliligin-ilk-yili", "dugun-takilari-kime-aittir", "dugun-masraflarini-azaltma"],
  },
  {
    slug: "davetli-listesi-nasil-kisaltilir",
    title: "Davetli Listesi Nasıl Kısaltılır? Kırmadan Azaltmanın Yolları",
    metaTitle: "Davetli Listesi Nasıl Kısaltılır? Kırmadan Azaltmanın Yolları",
    description: "Davetli listesi çok mu kalabalık? Öncelik grupları, aileler arası kota, çocuk ve artı bir kuralı, iş çevresi sınırı ve nazik açıklama yolları.",
    audience: "cift",
    topic: "davetiye",
    keywords: ["davetli listesi kısaltma", "düğün misafir sayısı azaltma", "davetli sayısı nasıl azaltılır", "küçük düğün davetli listesi"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kalabalık davetli listesini adil kurallar ve nazik iletişimle kısaltmanın yolları.",
    body: `Davetli listesi, düğün bütçesini en çok etkileyen kalemlerden biridir. Mekân, yemek, davetiye ve hatta nikâh şekeri sayısı bu listeye göre şekillenir. Liste kabardığında kimseyi kırmadan nasıl azaltacağınızı bilmek, hem bütçeyi hem de huzuru korur.

## Önce kriterleri birlikte belirleyin

Tek tek isim tartışmak yerine, önce ortak kurallar koyun:

- Son birkaç yılda görüşmediğimiz kişileri davet ediyor muyuz?
- Çocuklar davetli mi?
- Bekâr misafirlere "artı bir" hakkı veriyor muyuz?
- İş çevresinden kimleri çağırıyoruz?

Kurallar belirlendiğinde liste kendiliğinden kısalır ve kararlar kişisel değil, ilkesel olur.

## Öncelik grupları

Listeyi üç gruba ayırın:

1. **Mutlaka:** Aile, yakın akrabalar, en yakın arkadaşlar.
2. **Tercihen:** Uzak akrabalar, arkadaş çevresi, yakın iş arkadaşları.
3. **Yer olursa:** Tanıdıklar, komşular, ailelerin geniş çevresi.

Mekân kapasitesi ve bütçe sınırına göre gruplardan aşağıya doğru kesin.

## Aileler arası kota

- Her iki aileye ve çifte kendi davet hakkı için bir sayı belirlemek adil bir yöntemdir.
- Ailelerin kendi kotalarını kendi içinde yönetmesi, çifti tartışmaların ortasında bırakmaz.
- Masrafların nasıl paylaşıldığı da kotaları etkileyebilir. Bkz. [Düğün masraflarını kim öder](/rehber/dugun-masraflarini-kim-oder).

## Pratik kısaltma kuralları

- **Çocuksuz düğün:** Yakın aile çocukları dışında çocukları davet etmemek. Bkz. [Düğünde çocuklar](/rehber/dugunde-cocuklar).
- **Artı bir sınırı:** Yalnızca evli, nişanlı veya uzun süreli ilişkisi olan misafirlere eş daveti.
- **İş çevresi:** Sadece yakın çalıştığınız ekip.
- **Karşılıklılık kuralı:** "Onların düğününe gittik" gerekçesi tek başına yeterli değildir.

## Alternatif çözümler

- **Küçük nikâh, ayrı kutlama:** Nikâhı yakın çevreyle yapıp daha geniş çevre için ayrı ve sade bir kutlama düzenlemek. Bkz. [Küçük düğün ve nikâh yemeği](/rehber/kucuk-dugun-ve-nikah-yemegi).
- **Kına ve nişanı ayırmak:** Geniş çevreyi kına veya nişana, yakın çevreyi düğüne davet etmek.
- **Canlı yayın:** Uzaktaki tanıdıklarınızın düğünü canlı izlemesini sağlamak. Bkz. [Düğün canlı yayını](/rehber/dugun-canli-yayin).

## Davet edemediklerinize nasıl söylenir?

- Açık ve kısa bir açıklama yeterlidir: "Düğünümüzü küçük ve aile içinde yapıyoruz."
- Düğünden sonra fotoğraf paylaşmak veya küçük bir buluşma düzenlemek ilişkiyi korur.
- Aile büyüklerine kararlarınızı birlikte ve saygıyla anlatın.

## Son kontrol

Kısaltılmış listeyi mekân kapasitesi ve bütçeyle karşılaştırın, sonra davetiye adedini hesaplayın. Bkz. [Davetli listesi nasıl hazırlanır](/rehber/davetli-listesi-nasil-hazirlanir) ve [Kaç davetiye bastırılmalı](/rehber/davetiye-kac-adet-bastirilmali).`,
    faq: [
      { q: "Davetli listesi nasıl kısaltılır?", a: "Önce ortak kurallar belirleyin, listeyi öncelik gruplarına ayırın ve mekân ile bütçe sınırına göre en alttaki gruptan başlayarak kesin. Aileler arası kota belirlemek de adil bir yöntemdir." },
      { q: "Davet edilmeyen yakınlara ne söylenir?", a: "Açık ve kısa bir açıklama yeterlidir: düğünü küçük ve aile içinde yaptığınızı söyleyin. Düğünden sonra fotoğraf paylaşmak veya küçük bir buluşma ilişkiyi korur." },
      { q: "Çocuksuz düğün kaba mı karşılanır?", a: "Önceden açıkça belirtildiğinde genellikle anlayışla karşılanır. Yakın aile çocukları için istisna yapmak yaygın bir uygulamadır." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Davetiye", href: "/kategori/davetiye" },
    ],
    related: ["davetli-listesi-nasil-hazirlanir", "dugun-masraflarini-azaltma", "kucuk-dugun-ve-nikah-yemegi", "davetiye-kac-adet-bastirilmali"],
  },
  {
    slug: "nikah-sekeri-yerine-bagis",
    title: "Nikâh Şekeri Yerine Bağış: Anlamlı Bir Teşekkür Yolu",
    metaTitle: "Nikâh Şekeri Yerine Bağış ve Fidan: Anlamlı Hediye Fikirleri",
    description: "Nikâh şekeri yerine bağış yapılır mı? Fidan, eğitim ve sosyal yardım bağışı, güvenilir kurum seçimi, bağış kartı hazırlama ve misafirlere duyurma.",
    audience: "cift",
    keywords: ["nikah şekeri yerine bağış", "nikah şekeri yerine fidan", "düğün bağış kartı", "anlamlı nikah şekeri", "düğünde bağış"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Nikâh şekeri yerine bağış yapmanın yolları, kurum seçimi, bağış kartı ve misafirlere duyurma ipuçları.",
    body: `Son yıllarda birçok çift, nikâh şekeri yerine ya da onunla birlikte bir hayır kurumuna bağış yapmayı tercih ediyor. Bu yaklaşım, misafirlere teşekkür etmenin yanında düğünün sevincini ihtiyaç sahipleriyle paylaşmanın anlamlı bir yoludur.

## Bağış türleri

- **Fidan bağışı:** Her misafir adına bir fidan dikilmesi; çevreye duyarlı çiftlerin sık tercihi.
- **Eğitim bursu:** Öğrencilere burs veya kırtasiye desteği.
- **Sosyal yardım:** İhtiyaç sahibi ailelere gıda veya giyim desteği.
- **Hayvan hakları:** Sokak hayvanları için mama veya tedavi desteği.
- **Sağlık:** Hastalara ve tedavi süreçlerine destek veren kurumlar.

Seçtiğiniz alanın sizin için bir anlamı olması, bağışı daha kişisel kılar.

## Güvenilir kurum seçimi

1. Kurumun resmî ve yasal statüsünü araştırın; dernek ve vakıfların kayıtlı olup olmadığını kontrol edin.
2. Bağışın nasıl kullanıldığına dair şeffaf raporlar sunup sunmadığına bakın.
3. Kurumun düğün veya özel gün bağışı için bir uygulaması olup olmadığını sorun; birçok kurum isme özel bağış belgesi veya kartı sağlar.
4. Bağış makbuzunu mutlaka alın.

## Bağış kartı nasıl hazırlanır?

- Kartta kısa bir teşekkür mesajı ve bağışın hangi amaçla yapıldığı yer alabilir.
- Kart, masalara isimlik yanına veya küçük bir zarfla misafirlere verilebilir. Bkz. [Masa isimlikleri](/rehber/masa-isimlikleri).
- Düğün logonuzu veya monogramınızı kartta kullanmak bütünlük sağlar. Bkz. [Düğün logosu ve monogram](/rehber/dugun-logosu-ve-monogram).

Örnek ifade: "Bu mutlu günümüzü sizinle paylaşmanın yanında, sevincimizi ihtiyaç sahipleriyle de paylaşmak istedik. Sizin adınıza yapılan bağış için teşekkür ederiz."

Yazı fikirleri için bkz. [Nikâh şekeri yazıları](/rehber/nikah-sekeri-yazilari).

## Bağış ve küçük ikram birlikte

Bazı misafirler masadan bir şey almayı sever. Bağışla birlikte şu küçük ikramlar sunulabilir:

- Tek bir lokum veya çikolata
- Küçük bir tohum paketi (fidan bağışıyla uyumlu)
- Yerel bir üreticiden küçük bir kavanoz reçel veya bal

Klasik nikâh şekeri fikirleri için bkz. [Nikâh şekeri fikirleri](/rehber/nikah-sekeri-fikirleri).

## Misafirlere nasıl duyurulur?

- Davetiyede veya dijital davetiyede kısa bir not.
- Masa kartı veya karşılama panosunda bir bilgi.
- Düğün sırasında kısa bir anons. Bkz. [Düğün anons metinleri](/rehber/dugun-anons-metinleri).

Duyuruyu sade tutmak önemlidir; bağış bir gösteriş değil, paylaşımdır.

## Ailelerle konuşun

Bazı aile büyükleri geleneksel nikâh şekerine önem verir. Bağış fikrini önceden anlatmak ve gerekirse ikisini birlikte uygulamak herkesi memnun eder. Adet hesabı için bkz. [Nikâh şekeri kaç adet](/rehber/nikah-sekeri-kac-adet).`,
    faq: [
      { q: "Nikâh şekeri yerine bağış yapılır mı?", a: "Evet, birçok çift nikâh şekeri yerine veya onunla birlikte bir hayır kurumuna bağış yapmayı tercih ediyor. Misafirlere bağışı anlatan bir kart verilebilir." },
      { q: "Düğün bağışı için kurum nasıl seçilir?", a: "Kurumun resmî ve yasal statüsünü, bağışların kullanımına dair şeffaflığını ve özel gün bağışı uygulaması olup olmadığını araştırın. Bağış makbuzunu mutlaka alın." },
      { q: "Bağış kartına ne yazılır?", a: "Kısa bir teşekkür mesajı ve bağışın hangi amaçla yapıldığı yeterlidir. Düğün logonuzu kullanarak kartı kişiselleştirebilirsiniz." },
    ],
    services: [
      { label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" },
      { label: "Davetiye", href: "/kategori/davetiye" },
    ],
    related: ["nikah-sekeri-fikirleri", "nikah-sekeri-yazilari", "nikah-sekeri-kac-adet", "masa-isimlikleri"],
  },
  {
    slug: "alkolsuz-dugun",
    title: "Alkolsüz Düğün: Keyifli ve Unutulmaz Bir Kutlama Planı",
    metaTitle: "Alkolsüz Düğün: İçecek, Eğlence ve Program Önerileri",
    description: "Alkolsüz düğün nasıl eğlenceli olur? Mekân seçimi, şerbet ve içecek menüsü, müzik ve halay, oyunlar, program akışı ve aile beklentilerini dengeleme.",
    audience: "cift",
    keywords: ["alkolsüz düğün", "alkolsüz düğün nasıl olur", "alkolsüz düğün içecekleri", "alkolsüz düğün mekanı", "muhafazakar düğün"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Alkolsüz düğün için mekân, içecek menüsü, eğlence ve program önerileri.",
    body: `Türkiye'de birçok düğün alkolsüz yapılır ve bu düğünler en az diğerleri kadar coşkulu geçer. İnanç, aile hassasiyetleri, sağlık veya kişisel tercih; sebep ne olursa olsun, iyi planlanmış bir alkolsüz düğünde misafirler eğlenir ve gecenin tadına varır.

## Mekân seçimi

- Alkolsüz düğün paketleri sunan salonları tercih edin; birçok mekân bu konuda tecrübelidir.
- Mekânla sözleşme yaparken alkol servisi yapılmayacağını açıkça yazdırın; masalarda veya barda alkol bulundurulmamasını netleştirin. Bkz. [Düğün salonuna sorulacak sorular](/rehber/dugun-salonuna-sorulacak-sorular).
- Kır, bahçe ve gündüz düğünleri alkolsüz bir kutlamaya çok uygun atmosfer sunar. Bkz. [Gündüz mü akşam mı düğün](/rehber/gunduz-mu-aksam-mi-dugun).

## İçecek menüsü

Alkolsüz bir düğün, içecek menüsünde yaratıcı olmak için harika bir fırsattır:

- **Şerbet:** Geleneksel ve anlamlı bir seçim. Bkz. [Düğün şerbeti](/rehber/dugun-serbeti).
- **Taze meyve kokteylleri ve limonatalar:** Mevsim meyveleriyle renkli seçenekler.
- **Ayran, kola ve gazozlar:** Klasik ve sevilen içecekler.
- **Sıcak içecek köşesi:** Çay, Türk kahvesi, salep ve sıcak çikolata; özellikle kış düğünlerinde.
- **Kahve ve tatlı istasyonu:** Gecenin ilerleyen saatlerinde misafirleri canlı tutar.

Ayrıntılar için bkz. [Düğün içecek menüsü](/rehber/dugun-icecek-menusu).

## Eğlence

- **Müzik ve halay:** Alkolsüz düğünlerin vazgeçilmezi; iyi bir orkestra veya DJ geceyi taşır. Bkz. [Düğünde halay ve oyun havaları](/rehber/dugunde-halay-ve-oyun-havalari).
- **Davul zurna:** Coşkuyu artırır. Bkz. [Düğünde davul zurna](/rehber/dugunde-davul-zurna).
- **Oyunlar:** Çiftin birbirini ne kadar tanıdığını ölçen oyunlar, misafirleri de eğlenceye katar.
- **Fotoğraf köşesi:** Misafirlerin aktif olduğu eğlenceli bir alan. Bkz. [Düğün fotoğraf köşesi](/rehber/dugun-fotograf-kosesi).
- **Sürpriz anlar:** Kısa sürprizler programı canlı tutar. Bkz. [Düğünde sürpriz fikirleri](/rehber/dugunde-surpriz-fikirleri).

## Program akışı

- Programı yoğun ve dinamik tutun; uzun boşluklar enerjiyi düşürür.
- Giriş, ilk dans, pasta, takı ve halay bölümlerini dengeli dağıtın. Bkz. [Düğün günü akışı](/rehber/dugun-gunu-akisi).
- Düğünü çok uzatmamak, enerjinin gece boyunca yüksek kalmasını sağlar.

## Dinî hassasiyetler

Bazı çiftler düğünlerinde dua, mevlit veya Kur'an tilaveti gibi manevi bölümlere yer verir. Bu bölümleri programın başına veya nikâh sonrasına koymak yaygındır. Ailelerinizin beklentilerini önceden konuşun. Bkz. [Dinî nikâh ve resmî nikâh](/rehber/dini-nikah-ve-resmi-nikah).

## Misafirlere bilgi verme

- Davetiyede belirtmek zorunda değilsiniz; ancak bazı çiftler kısa bir notla bilgi verir.
- Mekân ve garsonlara misafirlerden gelebilecek taleplere nasıl yanıt verileceğini önceden söyleyin.

## Aile beklentilerini dengelemek

İki ailenin beklentileri farklıysa, çiftin kararını birlikte ve saygıyla açıklaması önemlidir. Ortak bir dil bulmak ve kararı netleştirmek, düğün günü yaşanabilecek gerginlikleri önler.`,
    faq: [
      { q: "Alkolsüz düğün nasıl eğlenceli olur?", a: "İyi bir müzik ekibi, halay, davul zurna, oyunlar, fotoğraf köşesi ve dinamik bir program alkolsüz düğünü coşkulu kılar. Yaratıcı bir içecek menüsü de misafirleri memnun eder." },
      { q: "Alkolsüz düğünde hangi içecekler sunulur?", a: "Şerbet, taze meyve kokteylleri, limonata, ayran, gazlı içecekler ve çay, Türk kahvesi, salep gibi sıcak içecekler sık tercih edilir." },
      { q: "Alkolsüz düğün davetiyede belirtilmeli mi?", a: "Zorunlu değildir. Bazı çiftler kısa bir notla bilgi verir; mekânla da alkol servisi yapılmayacağını sözleşmede netleştirmek önemlidir." },
    ],
    services: [
      { label: "Düğün salonları", href: "/kategori/dugun-salonlari" },
      { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" },
      { label: "Catering", href: "/kategori/catering" },
    ],
    related: ["dugun-icecek-menusu", "dugun-serbeti", "dugunde-halay-ve-oyun-havalari", "dugun-gunu-akisi"],
  },
];
