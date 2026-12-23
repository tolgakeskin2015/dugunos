import type { StudioSpec } from "@/lib/social-studio";
import type { ReadyPost } from "./index";

/**
 * Hazır içeriklerin tasarım tanımları. Uygulama bu dosyayı yüklemez; dosyalar bilgisayarda bir kez üretilir:
 *   node scripts/sosyal-uret.mjs [anahtar…]   → public/sosyal/hazir/<anahtar>/ + src/content/sosyal/paketler.json
 */
export type ReadyDesign = Omit<ReadyPost, "media" | "kind"> & {
  video?: boolean;
  /** Dışarıda hazırlanan videoda boştur: video.mp4 ve kapak.jpg klasöre elle konur */
  spec?: StudioSpec;
  /** Dosyalar başka bir paketin klasöründen alınır (aynı içeriğin yeniden paylaşımı) */
  dosyalar?: string;
};

const HER_YER: ReadyPost["platforms"] = ["instagram", "facebook", "tiktok", "x"];
const VIDEO: ReadyPost["platforms"] = ["instagram", "facebook", "youtube", "tiktok", "x"];

const REKLAM: ReadyPost["platforms"] = ["instagram", "youtube", "tiktok"];
/** Kurumsal resim gönderileri: yalnızca bağlı ve resim alan hesaplar */
const RESIM: ReadyPost["platforms"] = ["instagram", "tiktok"];

export const DESIGNS: ReadyDesign[] = [
  {
    key: "2026-12-tanisma",
    title: "Tanışma: DüğünOS nedir?",
    platforms: HER_YER,
    captions: {
      ortak:
        "Merhaba, biz DüğünOS 💍\n\nEvlilik telaşını tek yerde toplamak için yola çıktık. Bütçeniz, davetli listeniz, davetiyeniz ve firmalardan gelen teklifler artık farklı defterlerde, farklı telefonlarda dağılmıyor.\n\nSiz ve eşiniz ayrı hesaplarla aynı plana bakıyorsunuz. Çiftler için ücretsiz.\n\nPlanınızı oluşturmak için: dugunos.com\n\n#düğünos #düğünhazırlığı #evleniyoruz #düğünplanı #nişanlıyız #gelin #damat",
      x: "Merhaba, biz DüğünOS 💍 Bütçe, davetli listesi, davetiye ve firma teklifleri tek yerde. Siz ve eşiniz aynı plana birlikte bakıyorsunuz. Çiftler için ücretsiz: dugunos.com",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "hero-cift", eyebrow: "Merhaba", title: "Düğün hazırlığı artık tek yerde", text: "Bütçe, davetliler, davetiye ve teklifler. Çiftler için ücretsiz." },
        { layout: "liste", title: "DüğünOS ile neler yaparsınız?", items: ["Düğün tarihinize göre hazır yapılacaklar listesi", "Bütçe ve harcama takibi", "Davetli listesi, katılım yanıtı ve masa planı", "Dijital davetiye ve düğün sitesi", "Firmalardan teklif alma ve karşılaştırma"] },
        { layout: "kart", photo: "mutlu-cift", eyebrow: "Birlikte", title: "İki kişi, tek plan", text: "Ayrı hesaplarla aynı plana girersiniz. Kim neyi halletti, ikiniz de görürsünüz." },
        { layout: "kapanis", title: "Planınızı bugün oluşturun", text: "Birkaç soruya yanıt verin, listeniz hazır olsun." },
      ],
    },
  },
  {
    key: "2026-12-ilk-adimlar-video",
    title: "Video: Evlenmeye karar verdiniz, peki şimdi?",
    platforms: VIDEO,
    video: true,
    captions: {
      youtubeTitle: "Evlenmeye karar verdiniz, peki şimdi? Düğün planında ilk 5 adım",
      ortak:
        "Evet dediniz, tebrikler! 🤍 Peki şimdi nereden başlayacaksınız?\n\n1. Kaç kişi davet edeceğinizi aşağı yukarı yazın.\n2. Bütçeyi baştan konuşun.\n3. Tek tarihe takılmayın, iki üç seçenek belirleyin.\n4. Önce mekânı netleştirin, gerisi ona göre şekillenir.\n5. Kararları tek yerde toplayın.\n\nKaydedin, lazım olacak. Planınızı ücretsiz oluşturmak için dugunos.com\n\n#düğünhazırlığı #evleniyoruz #düğünplanı #nişanlı #gelinlik #düğünönerileri #düğünos",
      x: "Evet dediniz, peki şimdi? 🤍 Önce davetli sayısı, sonra bütçe, sonra iki üç tarih ve mekân. Gerisi ona göre şekilleniyor. Ücretsiz düğün planı: dugunos.com",
    },
    spec: {
      size: "hikaye",
      music: "romantik",
      slides: [
        { layout: "foto", photo: "mutlu-cift", eyebrow: "Tebrikler", title: "Evet dediniz. Peki şimdi?", text: "Düğün planında ilk beş adım" },
        { layout: "kart", photo: "yemekli-salon", eyebrow: "1. adım", title: "Kaç kişi geleceğini yazın", text: "Kesin olması gerekmez. Mekânı da bütçeyi de bu sayı belirler." },
        { layout: "kart", photo: "alyans", eyebrow: "2. adım", title: "Bütçeyi baştan konuşun", text: "Kim neyi karşılayacak, en önemli kaleminiz hangisi?" },
        { layout: "kart", photo: "nikah-toreni", eyebrow: "3. adım", title: "İki üç tarih belirleyin", text: "Tek tarihe takılırsanız istediğiniz mekânı kaçırabilirsiniz." },
        { layout: "kart", photo: "deniz-dugunu", eyebrow: "4. adım", title: "Önce mekân", text: "Süsleme, fotoğraf ve yemek ona göre şekillenir." },
        { layout: "kart", photo: "kir-dugunu", eyebrow: "5. adım", title: "Her şeyi tek yerde tutun", text: "Notlar, teklifler ve ödemeler dağılmasın." },
        { layout: "kapanis", title: "Planınızı ücretsiz oluşturun", text: "Tarihinizi yazın, yapılacaklar listeniz hazır olsun." },
      ],
    },
  },
  {
    key: "2026-12-nikah-belgeleri",
    title: "Nikâh başvurusu için neler gerekiyor?",
    platforms: HER_YER,
    captions: {
      ortak:
        "Nikâh günü almadan önce dosyanız hazır olsun 📂\n\nGenel liste görsellerde. Belediyeler arasında küçük farklar olabiliyor, o yüzden gitmeden önce evlendirme memurluğunu bir arayın.\n\nAyrıntılı anlatım, şahit şartları ve sağlık raporu bilgisi rehberimizde: dugunos.com/rehber/nikah-icin-gerekli-belgeler\n\nNişanlı arkadaşınıza gönderin, işine yarar.\n\n#nikah #nikahbaşvurusu #evleniyoruz #düğünhazırlığı #nikahşahidi #düğünos",
      x: "Nikâh başvurusu için genel liste: kimlik kartı, vesikalık, sağlık raporu, başvuruda doldurulan beyanname. Belediyenizi önceden arayın, küçük farklar olabiliyor. dugunos.com/rehber/nikah-icin-gerekli-belgeler",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "nikah-masasi", eyebrow: "Kaydedin", title: "Nikâh başvurusu için neler gerekiyor?", text: "Gitmeden önce dosyanızı tamamlayın." },
        { layout: "liste", title: "Genel belge listesi", items: ["Fotoğraflı, geçerli kimlik kartı", "Yeni çekilmiş vesikalık fotoğraf", "Aile hekiminden evlilik sağlık raporu", "Başvuruda doldurulan evlenme beyannamesi", "Başka yerde kıyılacaksa evlenme izin belgesi"] },
        { layout: "soz", eyebrow: "Küçük not", title: "Gitmeden önce bir telefon açın", text: "Fotoğraf sayısı ve istenen belgeler belediyeden belediyeye değişebiliyor. Yabancı uyruklu adaylarda liste ayrıca farklıdır." },
        { layout: "kapanis", title: "Ayrıntılı nikâh rehberi sitede", text: "Şahit şartları, sağlık raporu ve müftülük nikâhı." },
      ],
    },
  },
  {
    key: "2026-12-butce-sorusu",
    title: "Soru: Bütçede en çok hangi kalem zorluyor?",
    platforms: HER_YER,
    aiMedia: false,
    captions: {
      ortak: "Dürüst olalım 😅 Düğün bütçesinde sizi en çok hangisi zorluyor?\n\nMekân mı, kıyafetler mi, fotoğraf mı, yoksa sonradan çıkan küçük küçük masraflar mı?\n\nYorumlara yazın, bir sonraki gönderide en çok yazılanı konuşalım.\n\n#düğünbütçesi #düğünhazırlığı #evleniyoruz #gelin #damat #düğünos",
      x: "Dürüst olalım 😅 Düğün bütçesinde sizi en çok hangisi zorluyor: mekân mı, kıyafetler mi, fotoğraf mı, yoksa sonradan çıkan küçük masraflar mı?",
    },
    spec: { size: "dikey", slides: [{ layout: "soz", eyebrow: "Size soruyoruz", title: "Düğün bütçesinde sizi en çok ne zorluyor?", text: "Mekân mı, kıyafetler mi, yoksa hesapta olmayan küçük masraflar mı? Yorumlara yazın." }] },
  },
  {
    key: "2026-12-salon-sorulari-video",
    title: "Video: Salon sözleşmesinden önce sorun",
    platforms: VIDEO,
    video: true,
    captions: {
      youtubeTitle: "Düğün salonuyla sözleşme imzalamadan önce bu soruları sorun",
      ortak:
        "Salonu gezdiniz, çok beğendiniz. İmzayı atmadan önce bir dakika durun ✋\n\nFiyata neler dahil? Davetli sayısı değişirse ne oluyor? Dışarıdan fotoğrafçı getirebiliyor musunuz? Tarih ertelenirse kapora ne olacak?\n\nVerilen her sözün sözleşmede yazılı olmasını isteyin. Salon gezmeye gitmeden önce bu videoyu kaydedin.\n\nBölgenizdeki mekânlara bakmak için: dugunos.com\n\n#düğünsalonu #kırdüğünü #düğünmekanı #düğünhazırlığı #evleniyoruz #düğünos",
      x: "Salonla sözleşme imzalamadan önce sorun: Fiyata neler dahil? Davetli sayısı değişirse ne olur? Dışarıdan fotoğrafçı gelebilir mi? Ertelenirse kapora ne olacak? Hepsini yazılı isteyin. dugunos.com",
    },
    spec: {
      size: "hikaye",
      music: "enerjik",
      slides: [
        { layout: "foto", photo: "balo-salonu", eyebrow: "İmzadan önce", title: "Salona bu soruları sormadan imza atmayın" },
        { layout: "kart", photo: "yemekli-salon", eyebrow: "1", title: "Fiyata tam olarak neler dahil?", text: "Süsleme, müzik, servis ve temizlik ayrı mı?" },
        { layout: "kart", photo: "bahce", eyebrow: "2", title: "Davetli sayısı değişirse ne oluyor?", text: "Son bildirim tarihini ve alt sınırı öğrenin." },
        { layout: "kart", photo: "fotograf", eyebrow: "3", title: "Dışarıdan firma getirebiliyor muyuz?", text: "Fotoğrafçı, müzik ve pasta için ek ücret olabilir." },
        { layout: "kart", photo: "deniz-dugunu", eyebrow: "4", title: "Tarih değişirse kapora ne olacak?", text: "Erteleme ve iptal şartlarını yazılı isteyin." },
        { layout: "kapanis", title: "Mekânları karşılaştırın", text: "Birden fazla salondan ücretsiz teklif isteyin." },
      ],
    },
  },
  {
    key: "2026-12-gelinlik-provasi",
    title: "Gelinlik provasına giderken",
    platforms: HER_YER,
    captions: {
      ortak: "İlk gelinlik provanız yaklaşıyor mu? 👗\n\nKüçük bir hazırlık, provayı çok rahatlatıyor. Listeyi kaydedin, provadan bir gün önce açıp bakın.\n\nSizin eklemek istediğiniz bir şey var mı?\n\n#gelinlik #gelinlikprovası #gelinlikmodelleri #gelin #düğünhazırlığı #düğünos",
      x: "Gelinlik provasına giderken: giyeceğiniz ayakkabı, ten rengi iç çamaşırı, toplu saç, az makyaj ve fikrine güvendiğiniz bir iki kişi. Kalabalık gitmek karar vermeyi zorlaştırıyor.",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "gelinlik", eyebrow: "Gelinlik provası", title: "Provaya giderken yanınıza alın", text: "Beş küçük hazırlık, daha rahat bir prova." },
        { layout: "liste", title: "Prova çantası", items: ["Düğünde giyeceğiniz topukta bir ayakkabı", "Ten rengi, dikişsiz iç çamaşırı", "Saçınızı toplamak için toka", "Beğendiğiniz modellerin fotoğrafları", "Fikrine güvendiğiniz bir ya da iki kişi"] },
        { layout: "soz", eyebrow: "Aklınızda olsun", title: "Oturun, yürüyün, kollarınızı kaldırın", text: "Gelinlik ayakta güzel durabilir. Bütün gece rahat edip etmeyeceğinizi hareket ederken anlarsınız." },
      ],
    },
  },
  {
    key: "2026-12-isletme-davet",
    title: "Düğün firmalarına çağrı",
    platforms: HER_YER,
    captions: {
      ortak:
        "Salon, fotoğrafçı, gelinlikçi, organizasyon, kuaför, müzik… Düğün sektöründeyseniz DüğünOS'ta yeriniz hazır 🤝\n\n✔️ Vitrin sayfası ve yönetim paneli ücretsiz\n✔️ Takvim, ödeme, personel ve stok takibi aynı yerde\n✔️ Sıralamada parayla öne geçmek yok\n\nBaşvurunuz belge kontrolünden sonra yayına alınıyor.\n\nKayıt: dugunos.com/kayit/isletme\n\nTanıdığınız bir firmayı etiketleyin, haberi olsun.\n\n#düğünsalonu #düğünfotoğrafçısı #organizasyon #gelinlikçi #kuaför #düğünsektörü #düğünos",
      x: "Düğün sektöründeyseniz DüğünOS'ta yeriniz hazır 🤝 Vitrin ve yönetim paneli ücretsiz, sıralamada parayla öne geçmek yok. Kayıt: dugunos.com/kayit/isletme",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "kart", photo: "nikah-toreni", eyebrow: "Düğün firmaları", title: "Firmanızın vitrini burada, ücretsiz", text: "Profil sayfanızı açın, çiftler size doğrudan yazsın." },
        { layout: "liste", title: "Panelinizde neler var?", items: ["Rezervasyon ve seans takvimi", "Teklif talepleri ve mesajlar", "Ödeme planı ve vade takibi", "Personel, stok ve gider kayıtları", "Sözleşme ve teklif çıktıları"] },
        { layout: "soz", eyebrow: "Adil sıralama", title: "Parayla öne geçmek yok", text: "Çiftler firmaları aradıkları bölgeye, tarihe ve hizmete göre görür." },
        { layout: "kapanis", title: "Firmanızı ücretsiz kaydedin", text: "Belge kontrolünden sonra yayındasınız." },
      ],
    },
  },
  {
    key: "2026-12-davetiye-video",
    title: "Video: Davetiyeniz telefonda hazır",
    platforms: VIDEO,
    video: true,
    captions: {
      youtubeTitle: "Dijital düğün davetiyesi nasıl hazırlanır?",
      ortak:
        "Davetiyeyi kendiniz tasarlayın, bağlantısını WhatsApp'tan gönderin 💌\n\nDavetliler gelip gelmeyeceklerini aynı sayfadan yanıtlıyor. Kim geliyor, kaç kişiler, hepsi listenizde görünüyor. Tek tek arayıp sormaya gerek kalmıyor.\n\n31 tasarımdan birini seçip denemek ücretsiz: dugunos.com\n\n#düğündavetiyesi #dijitaldavetiye #davetiye #evleniyoruz #düğünhazırlığı #düğünos",
      x: "Davetiyenizi kendiniz tasarlayın, bağlantısını WhatsApp'tan gönderin 💌 Davetliler gelip gelmeyeceğini aynı sayfadan yanıtlıyor. 31 tasarım, ücretsiz: dugunos.com",
    },
    spec: {
      size: "hikaye",
      music: "romantik",
      slides: [
        { layout: "foto", photo: "hero-cift", eyebrow: "Dijital davetiye", title: "Davetiyeniz birkaç dakikada hazır" },
        { layout: "kart", photo: "nikah-masasi", eyebrow: "Seçin", title: "31 tasarımdan birini beğenin", text: "İsimleri, tarihi ve mekânı yazın." },
        { layout: "kart", photo: "mutlu-cift", eyebrow: "Gönderin", title: "Bağlantıyı WhatsApp'tan paylaşın", text: "Uzaktaki akrabalar da aynı anda haber alsın." },
        { layout: "kart", photo: "yemekli-salon", eyebrow: "Takip edin", title: "Kim geliyor, listenizde görün", text: "Yanıtlar davetli listenize kendiliğinden eklenir." },
        { layout: "kapanis", title: "Davetiyenizi ücretsiz deneyin", text: "Beğendiğiniz tasarımı seçip başlayın." },
      ],
    },
  },
  {
    key: "2026-12-son-hafta",
    title: "Düğüne bir hafta kala",
    platforms: HER_YER,
    captions: {
      ortak: "Düğüne bir hafta kaldıysa derin bir nefes alın, listeyi açın 📝\n\nSon hafta yeni karar alma haftası değil, teyit haftası. Arayın, onaylatın, işaretleyin, sonra dinlenin.\n\nDüğünü yaklaşan arkadaşınıza gönderin.\n\n#düğünhazırlığı #düğünesayılıgünler #gelin #damat #evleniyoruz #düğünos",
      x: "Düğüne bir hafta kala yeni karar almayın, teyit alın: firmaların geliş saati, son davetli sayısı, kıyafetlerin son provası, kalan ödemeler ve acil durum çantası.",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "bahce", eyebrow: "Son 7 gün", title: "Düğüne bir hafta kala ne yapmalı?", text: "Yeni karar almayın, teyit alın." },
        { layout: "liste", title: "Son hafta listesi", items: ["Bütün firmalarla geliş saatini teyit edin", "Son davetli sayısını mekâna bildirin", "Kıyafetleri son kez deneyin", "Kalan ödemeleri tarih sırasına dizin", "Acil durum çantasını hazırlayın", "Günün akışını iki kişiyle paylaşın"] },
        { layout: "soz", title: "Bir akşamı yalnızca kendinize ayırın", text: "Telefonlar sessizde, konu düğün değil." },
      ],
    },
  },
  {
    key: "2026-12-kis-dugunu",
    title: "Kış düğünü yapanlar burada mı?",
    platforms: HER_YER,
    captions: {
      ortak: "Herkes yaz düğünü ister derler. Biz pek emin değiliz ❄️\n\nMum ışığı, sıcak bir salon, kadife detaylar… Kış düğününün havası bambaşka.\n\nSiz hangi mevsimi seçtiniz?\n\n#kışdüğünü #düğünsalonu #düğünkonsepti #evleniyoruz #düğünos",
      x: "Herkes yaz düğünü ister derler. Biz pek emin değiliz ❄️ Mum ışığı, sıcak bir salon, kadife detaylar… Siz hangi mevsimi seçtiniz?",
    },
    spec: { size: "dikey", slides: [{ layout: "foto", photo: "balo-salonu", eyebrow: "Yaz mı, kış mı?", title: "Kış düğünü yapan var mı aramızda?", text: "Mum ışığı, sıcak bir salon ve sevdikleriniz." }] },
  },
  {
    key: "2026-12-reklam-cift",
    title: "Reklam: Evet dediniz! (gelin ve damat)",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Evet dediniz! Peki düğün hazırlığına kim yetişecek? | DüğünOS",
      ortak:
        "Evet dediniz! 💍 Peki salon, gelinlik, davetiye, bütçe… Hepsine kim yetişecek?\n\nDüğün planınızı yapın, firmalardan teklif isteyin, davetiyenizi seçip gönderin. Hepsi DüğünOS'ta ve çiftler için tamamen ücretsiz.\n\ndugunos.com\n\nDüğün hazırlığında sizi en çok ne yoruyor? Yorumlara yazın 👇\n\n#evleniyoruz #düğünhazırlığı #gelin #damat #nişanlıyız #düğünplanı #düğünos",
    },
  },
  {
    key: "2026-12-reklam-firma",
    title: "Reklam: Siz işinizin ustasısınız (firmalar)",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Siz işinizin ustasısınız. Peki çiftler sizi bulabiliyor mu? | DüğünOS",
      ortak:
        "Fotoğrafçı, çiçekçi, salon, gelinlikçi… Siz işinizin ustasısınız. Peki çiftler sizi bulabiliyor mu? 📸\n\nDüğünOS'ta vitrininizi açın, gelen taleplere teklif verin, takviminizi tek panelden yönetin. Firmalar için ücretsiz.\n\nKayıt: dugunos.com/kayit/isletme\n\nDüğün sektöründe çalışan bir arkadaşınızı etiketleyin 🤝\n\n#düğünfotoğrafçısı #düğünsalonu #gelinlikçi #düğünorganizasyonu #çiçekçi #düğünsektörü #düğünos",
    },
  },
  {
    key: "2026-12-reklam-cift-shorts",
    title: "Reklam: Evet dediniz! (YouTube Shorts)",
    platforms: ["youtube"],
    video: true,
    dosyalar: "2026-12-reklam-cift",
    captions: {
      youtubeTitle: "Evet dediniz! Hepsine kim yetişecek? 💍 #shorts",
      ortak:
        "Salon, gelinlik, davetiye, bütçe… Düğün planınızı yapın, firmalardan teklif isteyin, davetiyenizi seçip gönderin. Çiftler için tamamen ücretsiz.\n\ndugunos.com\n\n#evleniyoruz #düğünhazırlığı #gelin #damat #düğünos",
    },
  },
  {
    key: "2026-12-kurumsal-biz-kimiz",
    title: "Kurumsal: Evliliğin akıllı hali",
    platforms: RESIM,
    captions: {
      ortak:
        "DüğünOS, evlenecek çiftleri ve düğün firmalarını aynı yerde buluşturan bir platform.\n\nÇiftler planını, bütçesini, davetlilerini ve tekliflerini tek hesaptan yönetiyor. Firmalar vitrinini açıyor, gelen talepleri ve takvimini aynı panelden takip ediyor.\n\nÇiftler için de firmalar için de ücretsiz.\n\nBizi yakından tanımak için: dugunos.com\n\n#düğünos #düğünhazırlığı #düğünplanlama #evleniyoruz #düğünsektörü #düğünfirmaları",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "hero-cift", eyebrow: "Biz kimiz?", title: "Evliliğin akıllı hali", text: "Evlenecek çiftlerle düğün firmalarını aynı yerde buluşturuyoruz." },
        { layout: "kart", photo: "yemekli-salon", eyebrow: "Ne yapıyoruz?", title: "Düğün hazırlığını tek yerde topluyoruz", text: "Plan, bütçe, davetliler, davetiye ve teklifler aynı hesapta." },
        { layout: "liste", title: "Kimler için?", items: ["Düğününü planlayan çiftler", "Düğün salonları ve kır düğünü mekânları", "Fotoğraf ve video çekimi yapanlar", "Gelinlik, damatlık, kuaför ve makyaj", "Organizasyon, müzik, çiçek ve pasta"] },
        { layout: "kapanis", title: "Bizi yakından tanıyın", text: "Çiftler ve firmalar için ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-kurumsal-ilkeler",
    title: "Kurumsal: Çalışma ilkelerimiz",
    platforms: RESIM,
    captions: {
      ortak:
        "Düğün için firma seçerken içiniz rahat olsun istiyoruz. Bu yüzden baştan üç ilke koyduk.\n\n1. Firmalar parayla öne geçemez.\n2. Firmalar, belgeleri kontrol edildikten sonra yayına alınır.\n3. Yorumu, o firmadan DüğünOS üzerinden hizmet alan çift yazar.\n\nSizce bir düğün platformunda en önemlisi hangisi?\n\ndugunos.com\n\n#düğünos #güven #düğünhazırlığı #düğünfirmaları #evleniyoruz #düğünplanı",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "alyans", eyebrow: "İlkelerimiz", title: "Güven için üç kuralımız var", text: "DüğünOS'taki her firma için geçerli." },
        { layout: "soz", eyebrow: "1. ilke", title: "Parayla öne geçmek yok", text: "Hiçbir firma ücret ödeyerek listede yukarı çıkamaz." },
        { layout: "soz", eyebrow: "2. ilke", title: "Önce belge, sonra yayın", text: "Firmalar, belgeleri kontrol edildikten sonra yayına alınır." },
        { layout: "soz", eyebrow: "3. ilke", title: "Yorumu hizmeti alan yazar", text: "Yorum için DüğünOS üzerinden yapılmış bir rezervasyon gerekir." },
        { layout: "kapanis", title: "Gönül rahatlığıyla planlayın", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-kurumsal-teklif",
    title: "Kurumsal: Teklif almak nasıl işliyor?",
    platforms: RESIM,
    captions: {
      ortak:
        "Tek tek firma aramak yerine ihtiyacınızı bir kez yazın.\n\nTarihinizi, davetli sayınızı ve ilçenizi belirtin, firmaların teklifleri hesabınıza gelsin. Fiyatları ve fiyata dahil olanları yan yana görün, sorularınızı mesajla sorun, kararı eşinizle birlikte verin.\n\nTeklif istemek ücretsiz: dugunos.com\n\nBu gönderiyi kaydedin, salon ararken elinizin altında olsun.\n\n#düğünsalonu #düğünteklifi #düğünbütçesi #düğünhazırlığı #evleniyoruz #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "balo-salonu", eyebrow: "Nasıl çalışır?", title: "Teklif almanın kolay yolu", text: "Üç adımda firmalardan teklif isteyin." },
        { layout: "kart", photo: "bahce", eyebrow: "1. adım", title: "İhtiyacınızı yazın", text: "Hizmeti, tarihi, ilçeyi ve davetli sayısını belirtin." },
        { layout: "kart", photo: "fotograf", eyebrow: "2. adım", title: "Teklifleri karşılaştırın", text: "Fiyatı ve fiyata dahil olanları yan yana görün." },
        { layout: "kart", photo: "mutlu-cift", eyebrow: "3. adım", title: "Kararı birlikte verin", text: "Eşiniz de aynı teklifleri kendi hesabından görür." },
        { layout: "kapanis", title: "İlk teklifinizi isteyin", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-kurumsal-firma-adimlari",
    title: "Kurumsal: Firmanız DüğünOS'ta nasıl yer alır?",
    platforms: RESIM,
    captions: {
      ortak:
        "Düğün sektöründe çalışıyorsanız DüğünOS'ta yerinizi almak birkaç adım.\n\nKaydolun, belgelerinizi yükleyin, vitrininizi hazırlayın. Belge kontrolünden sonra çiftler sizi bulunduğunuz bölgede görmeye başlar.\n\nVitrin ve yönetim paneli ücretsiz. Kayıt: dugunos.com/kayit/isletme\n\nBu gönderiyi sektörden bir arkadaşınıza gönderin.\n\n#düğünsektörü #düğünsalonu #düğünfotoğrafçısı #gelinlikçi #düğünorganizasyonu #kuaför #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "deniz-dugunu", eyebrow: "Firmalar için", title: "Firmanız DüğünOS'ta nasıl yer alır?", text: "Kayıttan yayına kadar bütün adımlar." },
        { layout: "liste", title: "Kayıttan yayına", items: ["Firma bilgilerinizle kaydolun", "Faaliyet belgelerinizi yükleyin", "Fotoğraflarınızı ve paketlerinizi ekleyin", "Belge kontrolü tamamlansın", "Gelen taleplere teklif verin"] },
        { layout: "kart", photo: "nikah-masasi", eyebrow: "Tek panel", title: "İşinizi aynı yerden yönetin", text: "Takvim, teklif, ödeme, personel ve stok kayıtları bir arada." },
        { layout: "kapanis", title: "Firmanızı ücretsiz kaydedin", text: "Vitrin ve yönetim paneli ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-sesli-ilk-adimlar",
    title: "Video: Evlenmeye karar verdiniz, nereden başlamalı?",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Evlenmeye karar verdiniz! Peki nereden başlayacaksınız? 💍 #shorts",
      ortak:
        "Evlenmeye karar verdiniz! 🤍 Peki nereden başlayacaksınız?\n\n1. Önce bütçenizi konuşun.\n2. Davetli sayınızı netleştirin.\n3. Salona ondan sonra bakın.\n\nPlanınızı DüğünOS'ta adım adım yapın, çiftler için ücretsiz: dugunos.com\n\nSiz ilk neye karar verdiniz? Yorumlara yazın 👇\n\n#evleniyoruz #düğünhazırlığı #düğünplanı #nişanlıyız #gelin #damat #düğünos",
    },
  },
  {
    key: "2026-12-sesli-salon-sozlesmesi",
    title: "Video: Salon sözleşmesinden önce üç soru",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Salon sözleşmesini imzalamadan önce bu üç soruyu sorun ✋ #shorts",
      ortak:
        "Salonu çok beğendiniz, sözleşme önünüzde. Bir dakika ✋\n\nFiyata neler dahil?\nDavetli sayısı değişirse ne olur?\nİptal ederseniz kaporanız ne olacak?\n\nÖnce sorun, cevapları sözleşmeye yazdırın. Tekliflerinizi DüğünOS'ta isteyin, yan yana karşılaştırın: dugunos.com\n\nSalon gezmeye gitmeden önce kaydedin.\n\n#düğünsalonu #kırdüğünü #düğünmekanı #düğünhazırlığı #evleniyoruz #düğünos",
    },
  },
  {
    key: "2026-12-sesli-davetiye",
    title: "Video: Davetiyenizi WhatsApp'tan gönderin",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Düğün davetiyenizi WhatsApp'tan gönderin, yanıtları takip edin 💌 #shorts",
      ortak:
        "Kim gelecek, kim gelmeyecek? Tek tek aramayın 💌\n\n31 tasarımdan birini seçin, davetiyenizi WhatsApp'tan gönderin. Misafirleriniz yanıtlasın, siz listeden takip edin.\n\nÇiftler için ücretsiz: dugunos.com\n\n#düğündavetiyesi #dijitaldavetiye #davetiye #evleniyoruz #düğünhazırlığı #düğünos",
    },
  },
  {
    key: "2026-12-tanisma-yeniden",
    title: "Tanışma: DüğünOS nedir? (Instagram, yeniden)",
    platforms: ["instagram"],
    dosyalar: "2026-12-tanisma",
    captions: {
      ortak:
        "Merhaba, biz DüğünOS 💍\n\nEvlilik telaşını tek yerde toplamak için yola çıktık. Bütçeniz, davetli listeniz, davetiyeniz ve firmalardan gelen teklifler artık farklı defterlerde, farklı telefonlarda dağılmıyor.\n\nSiz ve eşiniz ayrı hesaplarla aynı plana bakıyorsunuz. Çiftler için ücretsiz.\n\nPlanınızı oluşturmak için: dugunos.com\n\n#düğünos #düğünhazırlığı #evleniyoruz #düğünplanı #nişanlıyız #gelin #damat",
    },
  },
  {
    key: "2026-12-butce-sorusu-yeniden",
    title: "Soru: Bütçede en çok hangi kalem zorluyor? (Instagram, yeniden)",
    platforms: ["instagram"],
    dosyalar: "2026-12-butce-sorusu",
    aiMedia: false,
    captions: {
      ortak:
        "Dürüst olalım 😅 Düğün bütçesinde sizi en çok hangisi zorluyor?\n\nMekân mı, kıyafetler mi, fotoğraf mı, yoksa sonradan çıkan küçük küçük masraflar mı?\n\nYorumlara yazın, bir sonraki gönderide en çok yazılanı konuşalım.\n\n#düğünbütçesi #düğünhazırlığı #evleniyoruz #gelin #damat #düğünos",
    },
  },
];
