import type { KategoriYerel } from "./tipler";

/** Gelinlik, fotoğraf, organizasyon ve güzellik kategorileri. */
export const HIZMET: Record<string, KategoriYerel> = {
  "gelinlik-ve-damatlik": {
    baslik: "Gelinlik ve Damatlık",
    ozet:
      "{yer} bölgesinde gelinlik, damatlık, nişanlık ve abiye arayan çiftler için doğrulanmış mağazaları ve atölyeleri listeliyoruz. Satın alma, kiralama ve özel dikim seçenekleri; prova sayısı, tadilat ve teslim süreleri açısından birbirinden ayrılır. Karar vermeden önce aşağıdaki kontrol listesine göz atın.",
    dikkat: [
      "Satın alma, kiralama ve özel dikim arasında karar verin; her birinin teslim ve iade koşulları farklıdır.",
      "Prova sayısını, tadilatın fiyata dahil olup olmadığını ve son prova tarihini yazılı alın.",
      "Düğün mekânı ve mevsim; etek hacmi, kumaş ve kol seçimini etkiler.",
      "Kiralamada temizlik, hasar ve geç iade koşullarını sözleşmede görün.",
      "Duvak, iç etek, aksesuar ve askı/kılıf gibi kalemlerin dahil olup olmadığını sorun.",
    ],
    fiyat: ["Satış, kiralama veya özel dikim seçimi.", "Kumaş, işleme ve model.", "Tadilat ve prova sayısı.", "Aksesuarların dahil olup olmadığı.", "Sezon ve koleksiyon."],
    zaman: "Özel dikim ve sipariş modeller üretim ve prova süresi gerektirir; bu yüzden gelinlik arayışına düğün tarihinden aylar önce başlamak gerekir. Kiralamada da talep gören modeller sezonda erken rezerve edilir.",
    sorular: [
      "Kaç prova yapılıyor, tadilat ücrete dahil mi?",
      "Teslim ve (kiralamada) iade tarihi ne zaman?",
      "Kumaş ve işleme detayları neler, model onayını nasıl kayıt altına alıyoruz?",
      "Duvak, iç etek ve aksesuarlar fiyata dahil mi?",
      "Kapora ve iptal koşullarınız neler?",
    ],
    sss: [
      { s: "Gelinlik kiralamak mı satın almak mı mantıklı?", c: "Kiralama genellikle daha düşük bütçeyle daha geniş model seçeneği sunar; satın alma ve özel dikim ise modelin size göre şekillenmesini ve saklanmasını sağlar. Karar verirken toplam maliyeti, prova-tadilat kapsamını ve iade koşullarını birlikte değerlendirin." },
      { s: "Gelinlik provası kaç kez yapılır?", c: "Prova sayısı modele, kumaşa ve tadilat ihtiyacına göre değişir. Sözleşmede prova sayısını ve son prova tarihini yazılı olarak belirtmek en güvenli yoldur." },
    ],
    ilgili: ["gelinlik", "damatlik", "nisanlik", "abiye", "kuafor", "makyaj", "fotografci"],
  },

  gelinlik: {
    baslik: "Gelinlik Mağazaları ve Modelleri",
    ozet:
      "{yer} bölgesinde gelinlik arayan çiftler için doğrulanmış gelinlik mağazalarını ve atölyeleri listeliyoruz. Prenses, A kesim, balık ya da sade modeller; düğün mekânına, mevsime ve vücut tipine göre farklı sonuç verir. Kiralama, satın alma veya özel dikim kararını vermeden önce prova ve tadilat koşullarını mutlaka karşılaştırın.",
    dikkat: [
      "Düğün mekânını ve mevsimi düşünerek siluet seçin: kır düğününde hafif kumaşlar, kapalı salonda hacimli etekler öne çıkabilir.",
      "Prova sayısı, tadilat ve son prova tarihini yazılı alın.",
      "Kiralamada temizlik, hasar ve iade koşullarını sözleşmede görün.",
      "Tesettür gelinlik arıyorsanız kol, yaka ve astar seçeneklerini ve uyumlu başörtüsü/duvak seçeneklerini sorun.",
      "Gelinliğe uygun ayakkabı ve iç eteği provaya götürün; boy ayarı buna göre yapılır.",
    ],
    fiyat: ["Satış, kiralama veya özel dikim.", "Kumaş, dantel ve işleme yoğunluğu.", "Model ve koleksiyon.", "Tadilat ve prova kapsamı.", "Duvak ve aksesuarlar."],
    zaman: "Sipariş ve özel dikim gelinlikler üretim ve prova süresi gerektirdiği için araştırmaya erken başlamak gerekir. Son provayı düğünden kısa süre önceye koymak, kilo değişimlerine karşı payı korur.",
    sorular: [
      "Bu model kiralık mı, satılık mı, özel dikim seçeneği var mı?",
      "Kaç prova yapılıyor, tadilat ücrete dahil mi?",
      "Duvak, iç etek ve aksesuarlar dahil mi?",
      "Teslim ve iade tarihleri nasıl?",
      "Kapora ve iptal koşullarınız neler?",
    ],
    sss: [
      { s: "Gelinlik ne kadar önceden alınmalı?", c: "Özel dikim ve sipariş modeller üretim ile prova süresi gerektirir; bu yüzden düğünden aylar önce mağaza ziyaretlerine başlamak önerilir. Kiralamada da sezonda talep gören modeller erken ayrılır." },
      { s: "Gelinlik fiyatını ne belirler?", c: "Satış ya da kiralama tercihi, kumaş ve işleme yoğunluğu, modelin koleksiyonu, tadilat kapsamı ve aksesuarlar fiyatı belirler. Aynı model için bile farklı mağazalar farklı paketler sunabilir; teklifleri kapsamıyla birlikte karşılaştırın." },
      { s: "Tesettür gelinlik nereden bulunur?", c: "Pek çok gelinlik mağazası tesettür modeller ya da mevcut modellere kol, yaka ve astar ekleme hizmeti sunar. Arama yaparken mağazalara tesettür seçeneklerini ve uyumlu başörtüsü/duvak alternatiflerini sorun." },
    ],
    ilgili: ["damatlik", "nisanlik", "abiye", "kuafor", "makyaj", "fotografci", "gelin-arabasi"],
  },

  damatlik: {
    baslik: "Damatlık",
    ozet:
      "{yer} bölgesinde damatlık arayanlar için doğrulanmış mağazaları ve terzileri listeliyoruz. Klasik takım, smokin ya da modern kesimler arasında seçim yaparken düğünün saati, mekânı ve gelinlikle uyum belirleyici olur.",
    dikkat: [
      "Gelinliğin rengi ve tarzıyla uyumlu kumaş ve aksesuar seçin; mümkünse gelinlik provasından sonra karar verin.",
      "Hazır, kiralık veya ısmarlama dikim seçeneklerini karşılaştırın.",
      "Paça, kol ve bel tadilatının fiyata dahil olup olmadığını sorun.",
      "Gömlek, kravat/papyon, yelek ve ayakkabının pakete dahil olup olmadığını öğrenin.",
    ],
    fiyat: ["Hazır, kiralık veya ısmarlama.", "Kumaş kalitesi.", "Takımın parça sayısı ve aksesuarlar.", "Tadilat."],
    zaman: "Ismarlama dikim için birkaç prova gerekir; hazır takımlarda bile tadilat süresini hesaba katarak düğünden yeterince önce alışverişi tamamlayın.",
    sorular: ["Tadilat ücrete dahil mi, kaç günde teslim ediliyor?", "Gömlek ve aksesuarlar pakette var mı?", "Kiralamada iade ve temizlik koşulları neler?"],
    sss: [
      { s: "Damatlık mı smokin mi?", c: "Akşam düğünlerinde ve daha resmî mekânlarda smokin tercih edilebilir; gündüz ve kır düğünlerinde daha hafif kumaşlı takımlar rahat eder. Gelinliğin tarzıyla uyum en önemli ölçüttür." },
    ],
    ilgili: ["gelinlik", "nisanlik", "kuafor", "alyans", "fotografci"],
  },

  nisanlik: {
    baslik: "Nişanlık Modelleri",
    ozet:
      "{yer} bölgesinde nişanlık arayanlar için doğrulanmış mağaza ve atölyeleri listeliyoruz. Nişanlık; nişanın yapılacağı mekâna, saate ve davetin resmiyetine göre sade bir elbiseden işlemeli bir modele kadar geniş bir yelpazede seçilebilir.",
    dikkat: [
      "Nişanın yapılacağı salon veya evin ışığı ve dekoruyla uyumlu bir renk düşünün.",
      "Satın alma ve kiralama seçeneklerini, tadilat ve teslim tarihini karşılaştırın.",
      "Nişanlığın kınada veya diğer davetlerde de giyilip giyilmeyeceğini planlayın.",
    ],
    fiyat: ["Satış veya kiralama.", "Kumaş ve işleme.", "Tadilat.", "Aksesuarlar."],
    zaman: "Nişan tarihi belli olduğunda nişanlık arayışına başlayın; tadilat ve prova süresini hesaba katın.",
    sorular: ["Kiralık mı satılık mı, tadilat dahil mi?", "Teslim ve iade tarihleri nasıl?", "Kapora ve iptal koşulları neler?"],
    sss: [{ s: "Nişanlık kiralanır mı?", c: "Evet, pek çok mağaza nişanlıkları kiralık olarak da sunar. Kiralamada temizlik, hasar ve iade koşullarını sözleşmede açıkça görün." }],
    ilgili: ["nisan-salonu", "nisan-organizasyonu", "abiye", "kuafor", "alyans"],
  },

  abiye: {
    baslik: "Abiye ve Kına Kıyafetleri",
    ozet:
      "{yer} bölgesinde abiye, kına kıyafeti ve davet elbisesi arayanlar için doğrulanmış mağazaları listeliyoruz. Kına, nişan ve düğün gibi farklı davetler için kiralama, bu kıyafetleri bütçeyi zorlamadan çeşitlendirmenin pratik bir yoludur.",
    dikkat: ["Etkinliğin türüne (kına, nişan, düğün) ve saatine uygun model seçin.", "Kiralamada teslim-iade günlerini ve temizlik koşullarını netleştirin.", "Tadilatın mümkün olup olmadığını ve ücretini sorun."],
    fiyat: ["Satış veya kiralama.", "Model ve kumaş.", "Tadilat.", "Aksesuarlar."],
    zaman: "Davet tarihleri belli olunca mağaza ziyaretlerini planlayın; kiralamada talep gören modeller sezonda erken ayrılır.",
    sorular: ["Kiralama süresi kaç gün, teslim-iade nasıl?", "Tadilat yapılabiliyor mu?", "Hasar ve temizlik koşulları neler?"],
    sss: [{ s: "Kına gecesi için ne giyilir?", c: "Gelin geleneksel olarak bindallı ya da kına kıyafeti giyer; misafirler ise davetin tarzına göre abiye veya şık günlük kıyafet tercih eder. Bazı aileler kına için ortak bir renk ya da tema belirler." }],
    ilgili: ["kina-salonu", "kina-organizasyonu", "gelinlik", "kuafor", "makyaj"],
  },

  "fotograf-ve-video": {
    baslik: "Düğün Fotoğrafçıları ve Video Ekipleri",
    ozet:
      "Düğün fotoğrafları ve videosu, düğünden geriye kalan en kalıcı hatıralardır. {yer} bölgesinde hizmet veren doğrulanmış fotoğraf ve video ekiplerini listeliyor, seçerken bakmanız gerekenleri aşağıda özetliyoruz.",
    dikkat: [
      "Yalnızca seçilmiş kareleri değil, teslim edilmiş tam bir düğün albümünü ve videosunu isteyin.",
      "Çekim süresi, ekip sayısı, dış çekim, ham dosya teslimi ve teslim süresini yazılı alın.",
      "Albüm, klip, drone ve ikinci kamera gibi ek kalemlerin fiyata dahil olup olmadığını sorun.",
      "Fotoğrafçının tarzını (belgesel, poz verdirmeli, sinematik) sizin beklentinizle karşılaştırın.",
    ],
    fiyat: ["Çekim süresi ve ekip sayısı.", "Dış çekim, hikâye çekimi, drone gibi ekler.", "Albüm ve baskı.", "Video kurgusu ve klip süresi.", "Ulaşım ve konaklama (şehir dışı)."],
    zaman: "Deneyimli fotoğrafçılar sezon hafta sonlarında erken dolar. Mekân ve tarih belli olduktan sonra fotoğrafçıyı ayırmak, dış çekim planını da mekâna göre yapmanızı sağlar.",
    sorular: [
      "Tam bir düğünün teslim edilmiş albümünü ve videosunu görebilir miyiz?",
      "Çekime kaç kişilik ekiple geliyorsunuz, kaç saat çekim yapıyorsunuz?",
      "Fotoğraflar ve video ne zaman, hangi formatta teslim ediliyor?",
      "Dış çekim mekânlarının izin ve giriş ücretleri kime ait?",
      "Kapora, iptal ve tarih değişikliği koşullarınız neler?",
    ],
    sss: [
      { s: "Düğün fotoğrafçısı ne zaman ayarlanmalı?", c: "Mekân ve tarih kesinleştikten hemen sonra. Sezonun hafta sonları erken dolduğundan, tarzını beğendiğiniz fotoğrafçıyı geç kalmadan ayırmak gerekir." },
      { s: "Düğün fotoğrafçısı fiyatlarını ne belirler?", c: "Çekim süresi, ekip sayısı, dış çekim, albüm ve baskı, video ve drone gibi ek hizmetler fiyatı belirler. Paketleri karşılaştırırken teslim edilen fotoğraf sayısı ve teslim süresine de bakın." },
    ],
    ilgili: ["fotografci", "video-cekimi", "gelinlik", "kuafor", "dugun-salonlari", "kir-dugunu"],
  },

  fotografci: {
    baslik: "Düğün Fotoğrafçıları",
    ozet:
      "{yer} bölgesinde düğün, nişan, kına ve dış çekim için hizmet veren doğrulanmış fotoğrafçıları listeliyoruz. İyi bir düğün fotoğrafçısı; yalnızca güzel kareler değil, günün akışını aksatmadan çalışan, teslim süresine uyan ve sözleşmesi net bir profesyoneldir.",
    dikkat: [
      "Portföyde yalnızca en iyi kareler olur; mutlaka teslim edilmiş tam bir düğün albümü isteyin.",
      "Çekim saatlerini, dış çekim süresini ve ekipteki kişi sayısını yazılı alın.",
      "Teslim edilecek fotoğraf sayısı, düzenleme düzeyi ve teslim süresini sözleşmeye ekletin.",
      "Ham dosya, albüm, baskı ve dijital galeri gibi kalemlerin dahil olup olmadığını sorun.",
      "Mekânda fotoğrafçının çalışma kurallarını (flaş, sahne erişimi) önceden mekânla konuşun.",
    ],
    fiyat: ["Çekim süresi ve ekip sayısı.", "Dış çekim ve hikâye çekimi.", "Albüm, baskı ve dijital teslim.", "Drone ve ikinci fotoğrafçı.", "Ulaşım (şehir dışı)."],
    zaman: "Mekân ve tarih belli olunca fotoğrafçıyı hemen ayırın; dış çekim için mevsime ve gün ışığına göre ayrı bir plan yapın.",
    sorular: [
      "Teslim edilmiş tam bir düğün albümünü görebilir miyiz?",
      "Kaç fotoğraf ve hangi sürede teslim ediliyor?",
      "Dış çekim mekânlarının izin ve giriş ücretleri dahil mi?",
      "Yedek ekipman ve hastalık durumunda yedek fotoğrafçı planınız var mı?",
    ],
    sss: [
      { s: "Düğün fotoğrafları ne kadar sürede teslim edilir?", c: "Teslim süresi fotoğrafçının iş yüküne, düzenleme düzeyine ve albüm baskısına göre değişir. Sözleşmede teslim tarihini açıkça belirtin." },
      { s: "Dış çekim nerede yapılmalı?", c: "Düğün mekânınıza yakın, ulaşımı kolay ve izin gerektirip gerektirmediği bilinen yerler tercih edilir. Fotoğrafçınız bölgede daha önce çalıştığı noktaları önerebilir; giriş ve izin ücretlerini önceden sorun." },
    ],
    ilgili: ["video-cekimi", "gelinlik", "kuafor", "makyaj", "gelin-arabasi", "dugun-salonlari"],
  },

  "video-cekimi": {
    baslik: "Düğün Video Çekimi",
    ozet: "{yer} bölgesinde düğün videosu, klip ve drone çekimi yapan doğrulanmış ekipleri listeliyoruz. Video ekibinin tarzı, kurgu süresi ve teslim formatı, fotoğraf ekibiyle uyumlu çalışması kadar önemlidir.",
    dikkat: ["Daha önce teslim edilmiş tam bir düğün videosunu ve klibi izleyin.", "Klip süresi, tam kayıt teslimi ve müzik lisansı konusunu sorun.", "Drone çekimi için mekânın ve bölgenin izin durumunu öğrenin.", "Fotoğrafçıyla aynı ekipten mi farklı ekiplerden mi çalışacağınızı belirleyin."],
    fiyat: ["Çekim süresi ve kamera sayısı.", "Klip ve tam video kurgusu.", "Drone ve özel ekipman.", "Teslim formatı."],
    zaman: "Video ekipleri genellikle fotoğrafçıyla birlikte planlanır; tarih kesinleşince ikisini aynı anda ayırmak koordinasyonu kolaylaştırır.",
    sorular: ["Klip ve tam video ne kadar sürede teslim ediliyor?", "Kaç kamera ile çekim yapıyorsunuz?", "Drone çekimi için izinler kimin sorumluluğunda?"],
    sss: [{ s: "Düğün klibi ile düğün videosu arasındaki fark nedir?", c: "Klip, günün öne çıkan anlarından kurgulanmış kısa bir filmdir; düğün videosu ise töreni ve önemli bölümleri daha uzun ve kesintisiz biçimde içerir. Paketlerde hangisinin, hangi uzunlukta teslim edileceğini sorun." }],
    ilgili: ["fotografci", "dugun-salonlari", "kir-dugunu", "muzik-ve-orkestra"],
  },

  "organizasyon-hizmetleri": {
    baslik: "Düğün Organizasyon Firmaları",
    ozet:
      "Düğün, kına, nişan ve söz organizasyonu; süsleme, çiçek, ses-ışık, masa düzeni ve gün akışının yönetimi gibi pek çok işi tek elden toplar. {yer} bölgesinde hizmet veren doğrulanmış organizasyon firmalarını ve seçerken sorulacak soruları aşağıda bulabilirsiniz.",
    dikkat: [
      "Daha önce yaptıkları işlerin gerçek fotoğraflarını ve mümkünse referans çiftleri isteyin.",
      "Konsept, çiçek, süsleme, ekipman ve personel kalemlerini ayrı ayrı fiyatlandırmalarını isteyin.",
      "Kurulum ve söküm saatlerini mekânla birlikte netleştirin.",
      "Gün boyunca kimin sorumlu (koordinatör) olacağını ve iletişim bilgisini öğrenin.",
    ],
    fiyat: ["Konsept ve süsleme yoğunluğu.", "Çiçek türü ve mevsim.", "Ekipman (masa, sandalye, çadır, ses-ışık).", "Personel ve koordinasyon.", "Mekânın uzaklığı ve kurulum süresi."],
    zaman: "Organizasyon firması, mekân belli olduktan sonra ayarlanır; konsept ve çiçek seçimleri için düğünden önce birkaç görüşme yapılması gerekir.",
    sorular: [
      "Benzer büyüklükte yaptığınız bir organizasyonun gerçek fotoğraflarını görebilir miyiz?",
      "Teklifte hangi kalemler var, hangileri ek ücretli?",
      "Kurulum ve söküm saatleri nedir, mekânla koordinasyonu kim yapıyor?",
      "Düğün günü sahada kim sorumlu olacak?",
    ],
    sss: [
      { s: "Düğün organizasyon firması ne iş yapar?", c: "Konsept tasarımı, süsleme, çiçek, masa düzeni, ses-ışık ve ekipman kiralaması gibi işleri planlar ve düğün günü sahada koordine eder. Hizmet kapsamı firmadan firmaya değişir; teklifte kalemleri tek tek görün." },
      { s: "Organizasyon firması seçerken nelere dikkat edilmeli?", c: "Gerçek iş fotoğrafları, net kalem kalem teklif, mekânla uyumlu kurulum planı ve düğün günü sorumlu kişinin belli olması en önemli ölçütlerdir." },
    ],
    ilgili: ["organizasyon", "kina-organizasyonu", "nisan-organizasyonu", "soz-organizasyonu", "cicekci", "ses-ve-isik-sistemleri"],
  },

  organizasyon: {
    baslik: "Düğün Organizasyonu",
    ozet:
      "{yer} bölgesinde düğün organizasyonu yapan doğrulanmış firmaları listeliyoruz. Organizasyon firması; süsleme, çiçek, masa düzeni, ses-ışık ve gün akışını tek elden yöneterek çiftlerin ve ailelerin yükünü hafifletir.",
    dikkat: [
      "Gerçek iş fotoğraflarını ve referansları isteyin.",
      "Teklifi kalem kalem alın: süsleme, çiçek, ekipman, personel, ulaşım.",
      "Mekânın kendi süsleme kuralları ve kurulum saatleriyle uyumu kontrol edin.",
      "Düğün günü sahadaki koordinatörü ve gün akışını yazılı olarak paylaşın.",
    ],
    fiyat: ["Konsept ve süsleme yoğunluğu.", "Çiçek türü ve mevsim.", "Ekipman ve kurulum.", "Personel ve koordinasyon süresi."],
    zaman: "Mekân belli olduktan sonra organizasyon firmasını ayarlayın; konsept ve çiçek seçimleri için düğünden önce birkaç görüşme planlayın.",
    sorular: ["Teklifinizde hangi kalemler var?", "Kurulum ve söküm saatleriniz nedir?", "Düğün günü sahada kim sorumlu?"],
    sss: [{ s: "Organizasyon firması mekânı da ayarlar mı?", c: "Bazı firmalar mekân seçiminde danışmanlık verir veya anlaşmalı mekânlarla çalışır; ancak mekân sözleşmesini genellikle çift doğrudan mekânla yapar. Bunu baştan netleştirmek gerekir." }],
    ilgili: ["kina-organizasyonu", "nisan-organizasyonu", "soz-organizasyonu", "cicekci", "ses-ve-isik-sistemleri", "kir-dugunu"],
  },

  "kina-organizasyonu": {
    baslik: "Kına Organizasyonu",
    ozet:
      "Kına organizasyonu; kına tahtı, süsleme, bindallı, kına malzemeleri, müzik ve gecenin akışını bir arada planlar. {yer} bölgesinde kına organizasyonu yapan doğrulanmış firmaları ve kına gecesini planlarken işinize yarayacak bilgileri aşağıda bulabilirsiniz.",
    dikkat: [
      "Kına tahtı, gelin koltuğu, süsleme ve masa düzeninin pakete dahil olup olmadığını sorun.",
      "Bindallı/kına kıyafeti, kına tepsisi, mum ve kına malzemelerinin kim tarafından sağlanacağını netleştirin.",
      "Müzik (DJ, saz, darbuka, kına türküleri) ve gecenin akışını önceden planlayın.",
      "Ev, bahçe veya salon gibi mekânın kurulum için uygunluğunu firmayla birlikte kontrol edin.",
    ],
    fiyat: ["Süsleme ve konsept.", "Bindallı ve aksesuarlar.", "Müzik ve eğlence ekibi.", "Mekânın türü (ev, bahçe, salon) ve kurulum."],
    zaman: "Kına genellikle düğünden bir gün ya da birkaç gün önce yapılır; firmayı düğün tarihi ve kına mekânı belli olur olmaz ayarlayın.",
    sorular: ["Paketinizde kına tahtı, süsleme ve bindallı var mı?", "Müzik ekibini siz mi sağlıyorsunuz?", "Evde veya bahçede kurulum yapıyor musunuz?"],
    sss: [
      { s: "Kına organizasyonunda neler olur?", c: "Genellikle kına tahtı ve süsleme, gelin için bindallı veya kına kıyafeti, kına tepsisi ve malzemeleri, müzik ve gecenin akışının yönetimi yer alır. Paket içerikleri firmadan firmaya değişir." },
      { s: "Kına gecesi evde yapılabilir mi?", c: "Evet. Pek çok aile kınayı evde veya bahçede yapar; organizasyon firmaları bu mekânlara da kurulum yapabilir. Alanın büyüklüğünü ve elektrik altyapısını önceden firmayla paylaşın." },
    ],
    ilgili: ["kina-salonu", "davet-salonu", "abiye", "muzik-ve-orkestra", "dj", "nisan-organizasyonu"],
  },

  "nisan-organizasyonu": {
    baslik: "Nişan Organizasyonu",
    ozet: "{yer} bölgesinde nişan organizasyonu yapan doğrulanmış firmaları listeliyoruz. Nişan organizasyonu; süsleme, nişan tepsisi, yüzük anı, ikram düzeni ve fotoğraf köşesi gibi detayları bir arada planlar.",
    dikkat: ["Nişan tepsisi, kurdele ve süslemenin pakete dahil olup olmadığını sorun.", "Evde, bahçede veya salonda kurulum seçeneklerini karşılaştırın.", "Pasta ve ikramın kimden geleceğini netleştirin.", "Fotoğraf için ışığı iyi bir köşe planlayın."],
    fiyat: ["Süsleme ve konsept.", "Mekânın türü ve kurulum.", "İkram ve pasta.", "Müzik ve fotoğraf."],
    zaman: "Nişan tarihi belli olunca firmayı ayarlayın; hafta sonları hızla dolar.",
    sorular: ["Nişan paketinizde neler var?", "Evde kurulum yapıyor musunuz?", "İkramı siz mi sağlıyorsunuz?"],
    sss: [{ s: "Nişan evde mi salonda mı yapılmalı?", c: "Davetli sayısı ve ailelerin tercihi belirleyicidir. Kalabalık nişanlarda salon pratiklik sağlar; daha küçük ve samimi nişanlar için ev veya bahçe organizasyonu tercih edilebilir." }],
    ilgili: ["nisan-salonu", "davet-salonu", "nisanlik", "alyans", "soz-organizasyonu", "fotografci"],
  },

  "soz-organizasyonu": {
    baslik: "Söz ve Kız İsteme Organizasyonu",
    ozet: "{yer} bölgesinde söz ve kız isteme organizasyonu yapan doğrulanmış firmaları listeliyoruz. Söz ve kız isteme genellikle daha küçük, aile içi davetlerdir; süsleme, çikolata-çiçek ve ikram düzeni öne çıkar.",
    dikkat: ["Söz tepsisi, çikolata ve çiçek gibi detayların pakete dahil olup olmadığını sorun.", "Evde kurulum için alanın ölçülerini paylaşın.", "İkram ve sunumun kim tarafından yapılacağını netleştirin."],
    fiyat: ["Süsleme yoğunluğu.", "Çiçek ve çikolata.", "İkram.", "Mekân."],
    zaman: "Söz ve kız isteme tarihi aileler arasında belirlendikten sonra firmayla görüşmek yeterlidir; hafta sonları için erken ayırmak faydalıdır.",
    sorular: ["Söz paketinizde neler var?", "Evde kurulum yapıyor musunuz?", "Çiçek ve çikolata sizden mi?"],
    sss: [{ s: "Söz ile nişan arasındaki fark nedir?", c: "Söz, ailelerin evliliğe karar verdiğini sade bir törenle duyurduğu, genellikle daha küçük bir davettir; nişan ise yüzüklerin takıldığı, daha kalabalık ve kutlama niteliğinde bir etkinliktir. Yöreye göre adlandırma ve sıralama değişebilir." }],
    ilgili: ["nisan-organizasyonu", "davet-salonu", "cicekci", "nisan-salonu"],
  },

  cicekci: {
    baslik: "Düğün Çiçekçileri",
    ozet: "{yer} bölgesinde gelin buketi, masa süslemesi, gelin arabası süslemesi ve mekân çiçeklendirmesi yapan doğrulanmış çiçekçileri listeliyoruz.",
    dikkat: ["Mevsiminde bulunan çiçekleri tercih etmek hem tazelik hem bütçe açısından avantaj sağlar.", "Gelin buketinin teslim saatini ve tazeliğini koruma yöntemini sorun.", "Gelin arabası ve mekân süslemesinin aynı firmadan alınıp alınamayacağını öğrenin.", "Yapay ve canlı çiçek seçeneklerini karşılaştırın."],
    fiyat: ["Çiçek türü ve mevsim.", "Süsleme yoğunluğu.", "Teslim ve kurulum.", "Canlı veya yapay tercih."],
    zaman: "Özel çiçekler sipariş gerektirebilir; düğünden önce çiçekçiyle görüşüp örnek buket ve tasarım üzerinde anlaşın.",
    sorular: ["Bu mevsimde hangi çiçekler bulunuyor?", "Buket ve süslemeler ne zaman teslim edilecek?", "Mekâna kurulumu siz mi yapıyorsunuz?"],
    sss: [{ s: "Gelin buketi ne zaman hazırlanır?", c: "Canlı çiçek buketleri tazeliğini korumak için genellikle düğün günü ya da bir gün önce hazırlanır. Teslim saatini kuaför ve fotoğraf planına göre çiçekçinizle netleştirin." }],
    ilgili: ["organizasyon", "gelin-arabasi", "kir-dugunu", "dugun-salonlari"],
  },

  "ses-ve-isik-sistemleri": {
    baslik: "Ses ve Işık Sistemleri",
    ozet: "{yer} bölgesinde düğün, kına ve nişan için ses-ışık sistemi kiralayan ve kurulum yapan doğrulanmış firmaları listeliyoruz. Özellikle kır düğünü ve davet evleri gibi altyapısı sınırlı mekânlarda doğru ses-ışık planı eğlencenin kalitesini belirler.",
    dikkat: ["Mekânın elektrik altyapısını ve jeneratör ihtiyacını önceden kontrol ettirin.", "DJ veya orkestranın kendi ekipmanıyla uyumu konuşun.", "Kurulum ve ses kontrolü saatlerini mekânla planlayın.", "Açık alanda ses sınırı veya bitiş saati olup olmadığını öğrenin."],
    fiyat: ["Mekânın büyüklüğü.", "Ekipman listesi (hoparlör, ışık, sahne, efekt).", "Kurulum ve teknisyen.", "Ulaşım."],
    zaman: "Mekân ve müzik ekibi belli olduktan sonra ses-ışık firmasını ayarlayın; keşif ziyareti istemek sürprizleri önler.",
    sorular: ["Mekânda keşif yapıyor musunuz?", "Teknisyen etkinlik boyunca kalıyor mu?", "Jeneratör gerekiyor mu?"],
    sss: [{ s: "Düğün salonunda ses-ışık ayrıca kiralanır mı?", c: "Çoğu düğün salonunda temel ses-ışık sistemi bulunur; ek efekt, sahne ışığı veya özel düzen isteniyorsa ayrıca kiralanabilir. Salonun kendi sistemini ve dışarıdan ekipman kuralını sorun." }],
    ilgili: ["dj", "muzik-ve-orkestra", "kir-dugunu", "organizasyon"],
  },

  "guzellik-ve-bakim": {
    baslik: "Gelin Kuaförleri ve Güzellik Merkezleri",
    ozet: "{yer} bölgesinde gelin saçı, gelin makyajı ve düğün öncesi bakım hizmeti veren doğrulanmış kuaför ve güzellik merkezlerini listeliyoruz. Gelin başı ve makyaj için prova, düğün günü planının en kritik adımlarından biridir.",
    dikkat: ["Mutlaka prova yapın ve provadaki fotoğrafları saklayın.", "Düğün günü saatini fotoğrafçı ve gelin arabası planıyla birlikte belirleyin.", "Annelerin, nedimelerin ve damadın hizmet alıp almayacağını önceden bildirin.", "Kuaförün mekâna veya eve gelip gelmediğini sorun."],
    fiyat: ["Gelin başı ve makyaj paketi.", "Prova.", "Eve/otele gelme hizmeti.", "Ek kişiler (anne, nedime)."],
    zaman: "Talep gören kuaförler düğün sezonunda erken dolar; tarihiniz belli olunca hem prova hem düğün günü için randevu alın.",
    sorular: ["Prova ücrete dahil mi?", "Düğün günü kaç saat ayırıyorsunuz?", "Eve veya otele geliyor musunuz?", "Kullandığınız ürünleri öğrenebilir miyiz?"],
    sss: [{ s: "Gelin başı provası ne zaman yapılır?", c: "Prova genellikle düğünden birkaç hafta önce, gelinlik ve duvak belli olduktan sonra yapılır. Böylece saç ve makyaj gelinlikle birlikte değerlendirilebilir." }],
    ilgili: ["kuafor", "makyaj", "guzellik-merkezi", "gelinlik", "fotografci"],
  },

  kuafor: {
    baslik: "Gelin Kuaförleri",
    ozet:
      "{yer} bölgesinde gelin başı, gelin saçı ve tesettür gelin başı yapan doğrulanmış kuaförleri listeliyoruz. Gelin başında prova; modelin gelinlik, duvak ve yüz hatlarıyla uyumunu görmenin tek yoludur.",
    dikkat: [
      "Prova yapın; beğendiğiniz modeli fotoğraflayın ve düğün günü için referans olarak saklayın.",
      "Tesettür gelin başı istiyorsanız kuaförün bu konudaki çalışmalarını görün.",
      "Duvak, taç ve saç aksesuarlarını provaya götürün.",
      "Düğün günü randevu saatini dış çekim ve fotoğraf planına göre belirleyin.",
      "Anne, kardeş ve nedimelere hizmet verilecekse kişi sayısını önceden bildirin.",
    ],
    fiyat: ["Gelin başı modeli ve saç uzunluğu.", "Prova.", "Makyajın pakete dahil olup olmadığı.", "Eve/otele gelme.", "Ek kişiler."],
    zaman: "Gelin kuaförleri sezonda erken dolar. Tarihiniz belli olunca randevunuzu alın, gelinlik ve duvak kesinleşince provayı planlayın.",
    sorular: ["Prova ücrete dahil mi?", "Tesettür gelin başı çalışmalarınızı görebilir miyiz?", "Düğün günü kaç saat sürüyor?", "Eve veya otele geliyor musunuz?"],
    sss: [
      { s: "Gelin başı fiyatını ne belirler?", c: "Modelin zorluğu, saç uzunluğu, provanın dahil olup olmadığı, makyajın pakete eklenmesi ve kuaförün eve/otele gelmesi fiyatı belirler. Paket içeriklerini yan yana karşılaştırın." },
      { s: "Tesettür gelin başı yapan kuaför nasıl bulunur?", c: "Kuaförlere tesettür gelin başı çalışmalarının fotoğraflarını sorun ve mutlaka prova yapın. Başörtüsü, bone ve aksesuarları provaya götürmek sonucu netleştirir." },
    ],
    ilgili: ["makyaj", "guzellik-merkezi", "gelinlik", "fotografci", "gelin-arabasi"],
  },

  makyaj: {
    baslik: "Gelin Makyajı",
    ozet: "{yer} bölgesinde gelin makyajı yapan doğrulanmış makyaj sanatçılarını ve stüdyoları listeliyoruz. Gelin makyajı uzun saatler dayanmalı, fotoğrafta ve gün ışığında doğal görünmelidir.",
    dikkat: ["Prova yapın ve makyajı gün ışığında ve flaşla fotoğraflayarak kontrol edin.", "Hassas cildiniz varsa kullanılan ürünleri önceden öğrenin.", "Kirpik, dövme kaş vb. ek işlemlerin dahil olup olmadığını sorun.", "Rötuş için yanınızda kalacak ürünleri sorun."],
    fiyat: ["Makyaj türü ve süresi.", "Prova.", "Ek işlemler (kirpik vb.).", "Eve/otele gelme."],
    zaman: "Kuaförle aynı gün prova yapmak, saç ve makyajı birlikte değerlendirmenizi sağlar.",
    sorular: ["Prova dahil mi?", "Hangi ürünleri kullanıyorsunuz?", "Düğün günü rötuş için kalıyor musunuz?"],
    sss: [{ s: "Gelin makyajı ne kadar dayanır?", c: "Kalıcılık ürünlere, cilt tipine ve hava koşullarına bağlıdır. Provada makyajı gün boyu deneyip rötuş ihtiyacını görmek en güvenilir yoldur." }],
    ilgili: ["kuafor", "guzellik-merkezi", "gelinlik", "fotografci"],
  },

  "guzellik-merkezi": {
    baslik: "Düğün Öncesi Güzellik Merkezleri",
    ozet: "{yer} bölgesinde düğün öncesi cilt bakımı, manikür-pedikür ve benzeri bakım hizmetleri veren doğrulanmış güzellik merkezlerini listeliyoruz.",
    dikkat: ["Yeni bir cilt işlemini düğüne çok yakın denemeyin; cildin tepkisini görmek için zaman bırakın.", "İşletmenin izin ve belgelerini sorun.", "Paket hizmetlerde seans sayısını ve geçerlilik süresini yazılı alın."],
    fiyat: ["İşlem türü.", "Seans sayısı.", "Paket kapsamı."],
    zaman: "Bakım planını düğünden yeterince önce başlatın; son işlemleri düğün haftasına sıkıştırmayın.",
    sorular: ["Bu işlem için kaç seans gerekiyor?", "Paketin geçerlilik süresi nedir?", "Cilt tipime uygun mu, ön görüşme yapıyor musunuz?"],
    sss: [{ s: "Düğün öncesi cilt bakımına ne zaman başlanmalı?", c: "Cildin işlemlere tepkisini görmek için bakıma düğünden haftalar önce başlamak önerilir. Yeni bir işlemi düğün haftasında denemekten kaçının." }],
    ilgili: ["kuafor", "makyaj", "gelinlik"],
  },
};
