import type { Guide } from "./types";

/** Çift için ek rehberler (pasta, nikâh şekeri, ilk dans). Kural: uydurma rakam/fiyat yok. */
const D = "2026-12-16";

export const EK_CIFT: Guide[] = [
  {
    slug: "dugun-pastasi-secimi",
    title: "Düğün Pastası Nasıl Seçilir? Kat, Tat, Tasarım ve Tadım Rehberi",
    metaTitle: "Düğün Pastası Seçimi: Kat, Tat, Tasarım ve Tadım",
    description: "Düğün pastası nasıl seçilir? Davetli sayısına göre kat ve boyut, tat ve dolgu seçimi, tasarım trendleri, tadım, teslimat ve mekânla koordinasyon, sözleşmede dikkat edilecekler.",
    audience: "cift",
    keywords: ["düğün pastası", "düğün pastası seçimi", "düğün pastası modelleri", "nişan pastası", "pasta tadımı"],
    image: "/images/kategori/salon.webp",
    published: D,
    updated: D,
    excerpt: "Kaç katlı olmalı, hangi tat sıcak havada dayanır, pasta kesiminde ne olur? Düğün pastası için pastaneyle konuşmadan önce bilmeniz gerekenler.",
    body: `Düğün pastası, hem fotoğrafların hem de gecenin en tatlı anlarından birinin yıldızıdır. Güzel görünmesi kadar, misafirlere yetecek büyüklükte olması ve lezzetli olması da önemlidir.

## Önce mekâna sorun

Birçok düğün salonu ve otel pastayı paketlerine dahil eder veya dışarıdan pasta getirilmesine ek ücret uygular. Pastaneyle görüşmeden önce mekânınıza şunları sorun:

- Pasta pakete dahil mi? Dahilse hangi seçenekler var?
- Dışarıdan pasta getirmek mümkün mü, ek ücreti var mı?
- Pastanın saklanacağı uygun bir soğuk alan var mı?
- Pasta kesimi ve servisi kim tarafından yapılacak?

## Boyut ve kat sayısı

Pastanın büyüklüğü, **pastayı yiyecek misafir sayısına** göre belirlenir. Pastaneniz kişi sayısına göre porsiyon hesabı yapacaktır. Bazı çiftler:

- Fotoğraf ve kesim için daha küçük ama gösterişli bir pasta,
- Servis için ayrıca mutfakta kesilecek düz pastalar tercih eder. Bu, hem görüntüyü hem de bütçeyi dengeleyebilir.

**Maket katlar** (yenilmeyen, süs amaçlı katlar) pastayı daha büyük gösterir; ancak misafirlere yetecek porsiyonu ayrıca hesaplayın.

## Tat ve dolgu

- **Mevsim:** Sıcak yaz düğünlerinde ve açık havada, kremalı ve hassas dolgular uzun süre dışarıda kalamayabilir. Pastanenize hangi dolguların sıcağa dayanıklı olduğunu sorun.
- **Farklı katlar, farklı tatlar:** Her katı farklı bir tatla hazırlatmak, misafirlerin farklı damak zevklerine hitap eder.
- **Alerjiler:** Fındık, fıstık veya gluten hassasiyeti olan misafirler için bilgi kartı veya alternatif tatlı düşünün.

## Tasarım

- **Konsept uyumu:** Pastayı düğünün renk paleti ve çiçekleriyle uyumlu tasarlayın.
- **Taze çiçek:** Kullanılacaksa gıdaya temas eden çiçeklerin uygun olduğundan ve pastanenin bunu nasıl uyguladığından emin olun.
- **Sade ve zarif:** Beyaz, tek renk, dokulu krema veya minimal süslemeler zamansız görünür.
- **Pasta süsü:** İsim, baş harf veya figür; önceden pastaneyle konuşun.

## Tadım

Birçok pastane düğün pastası için **tadım** imkânı sunar. Tadımda:

- Birkaç tat ve dolgu kombinasyonunu deneyin.
- Tasarım eskizini veya örnek fotoğrafları birlikte inceleyin.
- Yapılan değişiklikleri yazılı olarak not alın.

## Sözleşmede olması gerekenler

- Pastanın kat sayısı, boyutu ve kaç kişilik olduğu
- Tatlar ve dolgular
- Tasarım (eskiz veya örnek fotoğraf)
- Teslimat tarihi, saati, adresi ve kurulum
- Pasta standı veya ekipman ücreti ve iadesi
- Kapora, kalan ödeme ve iptal koşulları

## Pasta kesimi

Pasta kesimi genellikle yemekten sonra yapılır ve düğünün en çok fotoğraflanan anlarından biridir. Fotoğrafçınıza ve DJ'e bu anın saatini [düğün günü akışında](/rehber/dugun-gunu-akisi) belirtin.`,
    faq: [
      { q: "Düğün pastası kaç kişilik olmalı?", a: "Pastanın büyüklüğü pastayı yiyecek misafir sayısına göre belirlenir. Pastaneniz kişi sayısına göre porsiyon hesabı yapar; maket kat kullanılacaksa porsiyonu ayrıca hesaplayın." },
      { q: "Düğün pastası ne zaman sipariş edilir?", a: "Mekânınız ve tarih netleştikten sonra, tadım ve tasarım için zaman bırakacak şekilde birkaç ay önceden görüşmeye başlamak önerilir." },
      { q: "Yaz düğününde hangi pasta tercih edilmeli?", a: "Sıcak havada uzun süre dışarıda kalabilecek, sıcağa daha dayanıklı dolgular tercih edilmelidir. Hangi dolguların uygun olduğunu pastanenize sorun." },
    ],
    services: [{ label: "Düğün pastası", href: "/kategori/dugun-pastasi" }, { label: "Catering", href: "/kategori/catering" }],
    related: ["dugun-gunu-akisi", "nikah-sekeri-fikirleri", "dugun-salonu-secimi"],
  },
  {
    slug: "nikah-sekeri-fikirleri",
    title: "Nikâh Şekeri Fikirleri: Klasikten Kişiye Özele",
    metaTitle: "Nikâh Şekeri Fikirleri ve Seçim Rehberi",
    description: "Nikâh şekeri fikirleri ve seçim rehberi: klasik badem şekeri, lokum, kolonya, mum, tohum ve sabun gibi alternatifler; adet hesaplama, kişiselleştirme ve sipariş zamanlaması.",
    audience: "cift",
    keywords: ["nikah şekeri", "nikah şekeri fikirleri", "farklı nikah şekeri", "nikah hediyelik", "nikah şekeri kaç adet"],
    image: "/images/kategori/organizasyon.webp",
    published: D,
    updated: D,
    excerpt: "Badem şekerinden çiçek tohumuna, mini kolonyadan el yapımı sabuna: misafirlerinizin evine götüreceği hatıra için fikirler ve sipariş ipuçları.",
    body: `Nikâh şekeri, misafirlerinize düğününüzden bir hatıra bırakmanın geleneksel yoludur. Günümüzde klasik şekerin yanında kullanışlı ve kişiye özel alternatifler de çok tercih ediliyor.

## Klasik seçenekler

- **Badem şekeri:** Geleneğin sembolü; tül kese veya küçük kutularda.
- **Lokum:** Özellikle aile büyükleri tarafından sevilir.
- **Akide şekeri ve çikolata:** Renkli ve konsepte uyarlanabilir.

## Kullanışlı alternatifler

- **Mini kolonya:** Hem geleneksel hem kullanışlı.
- **Mum:** Kokulu veya dekoratif, isim ve tarih etiketli.
- **El yapımı sabun:** Doğal ve şık.
- **Çiçek tohumu veya sukulent:** Misafirin evinde büyüyen bir hatıra.
- **Bal veya reçel kavanozu:** Yöresel ürünlerinizi tanıtmak için güzel bir fikir.
- **Kahve:** Türk kahvesi paketi ve kişiye özel etiket.

## Kişiselleştirme

- Çiftin adı ve nikâh tarihi yazılı etiket veya kurdele
- Düğün renk paletiyle uyumlu ambalaj
- Kısa bir teşekkür notu

## Kaç adet sipariş edilir?

- Davetli listesini **hane bazında** mı, **kişi bazında** mı dağıtacağınıza karar verin.
- Kesin katılım sayısına göre hesaplayın ve bir miktar **yedek** ekleyin.
- Nikâh ve düğün ayrı günlerdeyse her biri için ayrı hesap yapın.

## Ne zaman sipariş verilir?

Kişiselleştirilmiş ürünlerde üretim süresi uzayabilir. Davetiyeler gönderildikten sonra, katılım sayısı netleşmeye başladığında sipariş vermek idealdir. Kesin teslim tarihini firmadan **yazılı** alın.

## Sipariş verirken kontrol listesi

- Ürün içeriği ve son tüketim tarihi (gıda ürünlerinde)
- Ambalaj ve etiket örneği (baskıdan önce onaylayın)
- İsim ve tarih yazımı (Türkçe karakterler)
- Teslim tarihi ve teslimat yeri (mekâna mı, eve mi?)
- Kapora ve iptal koşulları

## Dağıtım nasıl yapılır?

- Masalara önceden yerleştirilebilir.
- Çıkışta bir sepette veya standda sunulabilir.
- Gelin ve damat çıkışta misafirleri uğurlarken kendi elleriyle verebilir.

Davetiye ve basılı ürünler için [davetiye rehberi](/rehber/davetiye-rehberi) yazımıza bakın.`,
    faq: [
      { q: "Nikâh şekeri kaç adet sipariş edilmeli?", a: "Kesin katılım sayısına göre, hane veya kişi bazında dağıtım tercihinize göre hesaplanır ve bir miktar yedek eklenir." },
      { q: "Nikâh şekeri yerine ne verilebilir?", a: "Mini kolonya, mum, el yapımı sabun, çiçek tohumu, bal veya kahve gibi kullanışlı ve kişiselleştirilebilir alternatifler tercih edilebilir." },
      { q: "Nikâh şekeri ne zaman sipariş edilir?", a: "Kişiselleştirilmiş ürünlerde üretim süresi uzayabileceği için, katılım sayısı netleşmeye başladığında ve teslim tarihi düğünden önceye denk gelecek şekilde sipariş verin." },
    ],
    services: [{ label: "Nikâh şekeri", href: "/kategori/nikah-sekeri" }, { label: "Davetiye", href: "/kategori/davetiye" }],
    related: ["davetiye-rehberi", "dugun-pastasi-secimi", "dugun-hazirlik-listesi"],
  },
  {
    slug: "ilk-dans-hazirligi",
    title: "İlk Dans Nasıl Hazırlanır? Şarkı Seçimi, Dans Dersi ve Prova",
    metaTitle: "Düğünde İlk Dans: Şarkı Seçimi, Ders ve Prova Rehberi",
    description: "Düğünde ilk dans nasıl hazırlanır? İlk dans şarkısı seçimi, dans dersi ne zaman alınır, koreografi, gelinlik ve ayakkabıyla prova, DJ ve ışıkla koordinasyon ipuçları.",
    audience: "cift",
    keywords: ["ilk dans", "düğün ilk dans", "ilk dans şarkısı", "düğün dansı", "dans dersi düğün"],
    image: "/images/hero-cift.webp",
    published: D,
    updated: D,
    excerpt: "Hiç dans etmediyseniz bile ilk dansınız güzel olabilir. Şarkı seçiminden dans dersine, gelinlikle provaya kadar hazırlık adımları.",
    body: `İlk dans, gelin ve damadın evli bir çift olarak misafirlerin önündeki ilk anıdır. Profesyonel dansçı olmanıza gerek yok; biraz hazırlık, hem rahat hissetmenizi hem de güzel fotoğraflar çıkmasını sağlar.

## Şarkı seçimi

- **Anlamı olan bir şarkı:** Tanıştığınız dönem, ilk konseriniz, birlikte sık dinlediğiniz bir parça.
- **Tempo:** Yavaş şarkılar dans etmeyenler için daha kolaydır.
- **Süre:** Uzun bir şarkının tamamı yerine kısaltılmış bir versiyon tercih edebilirsiniz. DJ'inizden şarkıyı uygun bir noktada bitirmesini veya kesilmiş bir versiyon hazırlamasını isteyin.
- **Sözler:** Şarkının sözlerinin tamamını dinleyin; nakarat güzel olsa bile sözler bir ayrılığı anlatıyor olabilir.

## Dans dersi: gerekli mi?

Zorunlu değil, ama birçok çift için rahatlatıcıdır. Dans dersi almaya karar verirseniz:

- Düğünden **birkaç ay önce** başlamak, figürleri rahatça oturtmak için zaman bırakır.
- Eğitmene şarkınızı ve gelinliğinizin modelini önceden söyleyin; kabarık etek veya kuyruk bazı figürleri zorlaştırabilir.
- Ders sonrası evde kısa provalar yapın; videoya alın.

## Basit ama etkili bir koreografi

- Sallanma (sway) ile başlayın, birkaç dönüş ekleyin.
- Bir "an" planlayın: bir dönüş, eğilme veya şarkının en güçlü yerinde bir figür.
- Son bölümde misafirleri piste davet edin; bu, ilk dansın sonunu doğal hale getirir.

## Prova

- En az bir provayı **düğün ayakkabılarınızla** yapın.
- Gelinliğinizi giyemiyorsanız benzer uzunlukta bir etekle prova edin.
- Kuyruk varsa dans öncesi toplanabilir bir çözüm (bustle) için gelinlikçinizle konuşun.

## Düğün gecesi koordinasyon

- DJ veya orkestraya şarkının tam adını, versiyonunu ve başlangıç-bitiş noktalarını yazılı verin.
- Işık efektleri (spot, duman, havai fişek efekti vb.) kullanılacaksa mekân ve DJ ile önceden konuşun; mekân kurallarını kontrol edin.
- Fotoğrafçı ve video ekibine ilk dansın saatini [düğün günü akışında](/rehber/dugun-gunu-akisi) bildirin.

## Heyecanı yönetmek

- Birbirinize bakın, konuşun, gülümseyin. Misafirler figürden çok sizin mutluluğunuzu hatırlar.
- Bir figür aksarsa devam edin; kimse fark etmeyecektir.`,
    faq: [
      { q: "İlk dans için dans dersi ne zaman alınmalı?", a: "Düğünden birkaç ay önce başlamak, figürleri rahatça öğrenmek ve prova yapmak için yeterli zaman bırakır." },
      { q: "İlk dans ne kadar sürmeli?", a: "Kesin bir kural yoktur; birçok çift misafirlerin ilgisini korumak için şarkının kısaltılmış bir versiyonunu tercih eder. DJ'inizle önceden konuşun." },
      { q: "Gelinlikle dans ederken nelere dikkat edilmeli?", a: "Kuyruk ve etek uzunluğu figürleri etkileyebilir. En az bir provayı düğün ayakkabılarıyla ve benzer uzunlukta bir etekle yapın; gerekirse kuyruk için toplanabilir bir çözüm isteyin." },
    ],
    services: [{ label: "DJ", href: "/kategori/dj" }, { label: "Müzik ve orkestra", href: "/kategori/muzik-ve-orkestra" }, { label: "Ses ve ışık sistemleri", href: "/kategori/ses-ve-isik-sistemleri" }],
    related: ["dugun-gunu-akisi", "dugun-konusmasi-ornekleri", "gelinlik-secimi-rehberi"],
  },
];
