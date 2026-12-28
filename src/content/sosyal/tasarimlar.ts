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
  // 27 Aralık 2026 - 2 Ocak 2027: günde üç gönderi
  {
    key: "2026-12-kac-ay-kala",
    title: "Düğüne kaç ay kala ne yapılır?",
    platforms: RESIM,
    captions: {
      ortak:
        "Düğüne kaç ay kaldı? ⏳\n\nHer şeyi aynı anda düşünmeyin. Önce mekân ve tarih, sonra fotoğrafçı ve kıyafet, en son davetiye ve oturma düzeni. Bu gönderiyi kaydedin, sırası gelince bakarsınız.\n\nTarihinizi yazınca listeniz kendiliğinden hazırlansın isterseniz: dugunos.com\n\n#düğünhazırlığı #düğünplanı #evleniyoruz #düğüntakvimi #nişanlıyız #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "kir-dugunu", eyebrow: "Kaydedin", title: "Düğüne kaç ay kala ne yapılır?", text: "Sıra belli olunca telaş azalır." },
        { layout: "liste", title: "12 ay ile 6 ay arası", items: ["Bütçeyi ve davetli sayısını konuşun", "Mekânı gezip tarihi kesinleştirin", "Fotoğrafçı ve müzik için görüşün", "Gelinlik ve damatlık bakmaya başlayın"] },
        { layout: "liste", title: "Son 6 ay", items: ["Davetiyenizi seçin", "Nikâh belgelerini hazırlayın", "Provaları tamamlayın", "Yanıtlara göre masaları yerleştirin"] },
        { layout: "kapanis", title: "Listeniz tarihinize göre hazır olsun", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-kurumsal-cift-hesabi",
    title: "Kurumsal: Çift hesabında neler var?",
    platforms: RESIM,
    captions: {
      ortak:
        "Düğün hazırlığı genelde üç defter, iki telefon ve bir sürü ekran görüntüsüyle yürüyor.\n\nDüğünOS çift hesabında yapılacaklar, bütçe, davetliler, masa planı ve gelen teklifler aynı yerde duruyor. Eşiniz de kendi hesabıyla aynı plana giriyor.\n\nHesap açmak ücretsiz: dugunos.com\n\n#düğünos #düğünplanlama #düğünhazırlığı #evleniyoruz #nişanlıyız",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "mutlu-cift", eyebrow: "Çiftler için", title: "Çift hesabında neler var?", text: "Hazırlığın tamamı tek hesapta." },
        { layout: "kart", photo: "nikah-masasi", eyebrow: "Plan", title: "Sırada ne var, hep görün", text: "Yapılacaklar düğün tarihinize göre sıralanır." },
        { layout: "kart", photo: "yemekli-salon", eyebrow: "Davetliler", title: "Kim geliyor, nerede oturuyor?", text: "Yanıtları toplayın, masaları aynı listeden yerleştirin." },
        { layout: "kart", photo: "alyans", eyebrow: "Bütçe", title: "Ne harcadınız, ne kaldı?", text: "Ödemelerinizi kalem kalem takip edin." },
        { layout: "kapanis", title: "Hesabınızı bugün açın", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-kina-gecesi",
    title: "Kına gecesi hazırlık listesi",
    platforms: RESIM,
    captions: {
      ortak:
        "Kına gecesinde en çok ne unutuluyor? Genelde küçük şeyler 🌿\n\nListeyi kaydedin, kına günü bir arkadaşınıza verin. Siz o akşam yalnızca eğlenin.\n\nEksik gördüğünüz bir şey varsa yorumlara yazın, birlikte tamamlayalım 👇\n\n#kınagecesi #kınahazırlığı #gelin #bindallı #düğünhazırlığı #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "bahce", eyebrow: "Kına gecesi", title: "Kına gecesinde bunlar eksik kalmasın", text: "Listeyi bir arkadaşınıza emanet edin." },
        { layout: "liste", title: "Kına listesi", items: ["Kına, tepsi ve mumlar", "Bindallı ve örtü", "Kına eldiveni ya da kesesi", "Misafirlere küçük hediyeler", "Çalınacak şarkıların sırası"] },
        { layout: "soz", eyebrow: "Küçük not", title: "Fotoğrafları kimin çekeceğini baştan konuşun", text: "O akşam herkes eğlenirken kimse aklına getirmiyor." },
      ],
    },
  },
  {
    key: "2026-12-ceyiz-listesi",
    title: "Çeyiz alışverişine başlamadan önce",
    platforms: RESIM,
    captions: {
      ortak:
        "Çeyiz alışverişine çıkmadan önce evdekileri bir yazın 🎁\n\nAynı tencere takımından iki tane olmasın. Alınanları işaretleyin, hediye gelecekleri ayırın, kalanı sırayla alın.\n\nDüğünOS'ta çeyiz listenizi hazırlayıp eksikleri WhatsApp'tan ailenize gönderebilirsiniz: dugunos.com\n\nSizin listenizde ilk sırada ne var?\n\n#çeyiz #çeyizlistesi #çeyizhazırlığı #evleniyoruz #yeniev #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "ceyiz", eyebrow: "Çeyiz", title: "Alışverişe çıkmadan önce liste yapın", text: "Aynı şeyi iki kez almayın." },
        { layout: "liste", title: "Üç küçük kural", items: ["Önce evde olanları yazın", "Hediye gelecekleri ayrı işaretleyin", "Büyük parçalar için evin ölçüsünü alın"] },
        { layout: "kart", photo: "salon-ev", eyebrow: "Kolay yol", title: "Eksikleri ailenizle paylaşın", text: "Listenizi hazırlayın, alınacakları WhatsApp'tan gönderin." },
        { layout: "kapanis", title: "Çeyiz listenizi oluşturun", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2026-12-hangi-ay",
    title: "Soru: 2027'de hangi ay evleniyorsunuz?",
    platforms: RESIM,
    captions: {
      ortak:
        "2027'de evlenecekler, el kaldırsın 🙋‍♀️🙋‍♂️\n\nDüğününüz hangi ayda? Yorumlara yazın, aynı ayda evlenenler birbirini bulsun.\n\n#2027gelinleri #2027düğünü #evleniyoruz #nişanlıyız #gelin #damat #düğünos",
    },
    spec: { size: "dikey", slides: [{ layout: "foto", photo: "deniz-dugunu", eyebrow: "2027 gelinleri ve damatları", title: "Düğününüz hangi ayda?", text: "Yorumlara yazın, aynı ayda evlenenler tanışsın." }] },
  },
  {
    key: "2026-12-mutlu-yillar",
    title: "Yeni yıl kutlaması",
    platforms: RESIM,
    captions: {
      ortak:
        "Yeni yıla sevdiklerinizle, sağlıkla ve bol kahkahayla girin ✨\n\nBu yıl \"evet\" diyecek bütün çiftlere ve onların en güzel gününü hazırlayan bütün firmalara mutlu yıllar.\n\nDüğünOS\n\n#mutluyıllar #hoşgeldin2027 #yeniyıl #düğünos",
    },
    spec: { size: "dikey", slides: [{ layout: "foto", photo: "hero-cift", eyebrow: "Hoş geldin 2027", title: "Mutlu yıllar", text: "Bu yıl evet diyecek bütün çiftlere sevgiyle." }] },
  },
  {
    key: "2027-01-ocak-listesi",
    title: "2027'de evleniyorsanız ocakta yapılacaklar",
    platforms: RESIM,
    captions: {
      ortak:
        "Bu yıl evleniyorsanız ocak ayı güzel bir başlangıç 🗓️\n\nHepsini bir haftada bitirmeniz gerekmiyor. Haftada bir madde, ay sonunda işin en zor kısmı geride.\n\nKaydedin ve eşinize gönderin.\n\nMekânlardan ücretsiz teklif istemek için: dugunos.com\n\n#2027düğünü #düğünhazırlığı #evleniyoruz #düğünplanı #nişanlıyız #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "nikah-toreni", eyebrow: "Yılın ilk listesi", title: "2027'de evleniyorsanız ocakta ne yapmalı?", text: "Haftada bir madde yeter." },
        { layout: "liste", title: "Ocak listesi", items: ["1. hafta: Bütçeyi birlikte konuşun", "2. hafta: Davetli listesini çıkarın", "3. hafta: İki üç uygun tarih seçin", "4. hafta: Mekânlardan teklif isteyin"] },
        { layout: "kapanis", title: "İlk teklifinizi isteyin", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2027-01-masa-plani",
    title: "Masa planı yaparken",
    platforms: RESIM,
    captions: {
      ortak:
        "Masa planı küçük bir bulmaca gibi 🧩\n\nKim kiminle rahat eder, büyükler nereye otursun, çocuklu aileler kapıya yakın mı olsun? Önce yanıtları toplayın, sonra yerleştirin.\n\nDüğünOS'ta masaları davetli listenizden seçerek doldurabilirsiniz: dugunos.com\n\nSizde en zor masa hangisi oldu?\n\n#masaplanı #oturmadüzeni #düğünhazırlığı #düğünmasası #evleniyoruz #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "yemekli-salon", eyebrow: "Masa planı", title: "Kim nereye otursun?", text: "Akşamın keyfi biraz da masada belli olur." },
        { layout: "liste", title: "Yerleştirirken", items: ["Büyükleri hoparlörden uzak oturtun", "Çocuklu ailelere geçişi rahat masa verin", "Kimseyi tanımayan misafiri yalnız bırakmayın", "Son anda gelenler için birkaç yer ayırın"] },
        { layout: "kapanis", title: "Masalarınızı listeden yerleştirin", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2027-01-balayi-sorusu",
    title: "Soru: Balayında deniz mi, şehir mi?",
    platforms: RESIM,
    captions: {
      ortak:
        "Tartışma başlasın 😄 Balayında deniz kenarında dinlenmek mi, yeni bir şehri gezmek mi?\n\nEşinizi etiketleyin, bakalım aynı cevabı verecek misiniz 👇\n\n#balayı #balayıtatili #evleniyoruz #yenievli #gelin #damat #düğünos",
    },
    spec: { size: "dikey", slides: [{ layout: "foto", photo: "balayi", eyebrow: "Eşinizi etiketleyin", title: "Balayında deniz mi, şehir mi?", text: "Bakalım aynı cevabı verecek misiniz?" }] },
  },
  {
    key: "2026-12-sesli-butce",
    title: "Video: Düğün bütçeniz neden hep şaşıyor?",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Düğün bütçeniz neden hep şaşıyor? 💸 #shorts",
      ortak:
        "Büyük kalemleri herkes hesaplıyor. Bütçeyi şaşırtan, sona kalan küçük masraflar 💸\n\nHepsini baştan yazın, ödedikçe işaretleyin, geriye ne kaldığını görün.\n\nÇiftler için ücretsiz: dugunos.com\n\nSizi en çok hangi masraf şaşırttı? Yorumlara yazın 👇\n\n#düğünbütçesi #düğünhazırlığı #evleniyoruz #nişanlıyız #gelin #damat #düğünos",
    },
  },
  {
    key: "2026-12-sesli-firma-tek-panel",
    title: "Video: Hangisi hangi tarihti? (firmalar)",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Düğün firmaları: Hangisi hangi tarihti? 📅 #shorts",
      ortak:
        "Bir çift mesaj attı, biri aradı, öbürü fiyat sordu. Peki hangisi hangi tarihti? 📅\n\nTalepler, takvim, sözleşmeler ve kaporalar DüğünOS'ta aynı panelde. Firmalar için ücretsiz.\n\nKayıt: dugunos.com/kayit/isletme\n\nDüğün sektöründe çalışan bir arkadaşınıza gönderin 🤝\n\n#düğünsektörü #düğünsalonu #düğünfotoğrafçısı #düğünorganizasyonu #gelinlikçi #düğünos",
    },
  },
  {
    key: "2027-01-sesli-yeni-yil",
    title: "Video: Bu yıl evleniyorsunuz, ilk iş ne?",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Bu yıl evleniyorsunuz! İlk işiniz ne olmalı? 🥂 #shorts",
      ortak:
        "Yeni yıl geldi, bu yıl evleniyorsunuz 🥂\n\nÖnce bütçe, sonra iki üç tarih, ardından mekân teklifleri. Yaz ayları erken doluyor, acele etmeden ama şimdiden sorun.\n\nTarihinizi yazın, yapılacaklar listeniz hazır olsun. Çiftler için ücretsiz: dugunos.com\n\nBu yıl evlenecek arkadaşınızı etiketleyin 💍\n\n#2027düğünü #evleniyoruz #düğünhazırlığı #nişanlıyız #gelin #damat #düğünos",
    },
  },
  {
    key: "2027-01-sesli-fotografci",
    title: "Video: Fotoğrafçınıza üç soru sorun",
    platforms: REKLAM,
    video: true,
    captions: {
      youtubeTitle: "Düğün fotoğrafçınızı seçmeden önce 3 soru 📸 #shorts",
      ortak:
        "Albüme bakıp hemen karar vermeyin 📸\n\n1. O gün çekimi kim yapacak?\n2. Albüm ne zaman teslim edilecek?\n3. Ham fotoğraflar da dahil mi?\n\nCevapları sözleşmeye yazdırın. Teklifleri yan yana karşılaştırmak için: dugunos.com\n\nKaydedin, görüşmeye giderken açarsınız.\n\n#düğünfotoğrafçısı #düğünfotoğrafı #dışçekim #düğünhazırlığı #evleniyoruz #düğünos",
    },
  },
  {
    key: "2027-01-dugun-gunu-akisi",
    title: "Düğün günü saat saat",
    platforms: RESIM,
    plan: "2027-01-03T20:30",
    captions: {
      ortak:
        "Düğün sabahı telefonunuz hiç susmasın istemiyorsanız akışı önceden yazın 🕰️\n\nGörseldeki saatler akşam düğünü için bir örnek. Kendi mekânınıza ve gün batımına göre kaydırın, sonra fotoğrafçınıza, kuaförünüze ve sağdıcınıza gönderin.\n\nÖrnek programın tamamı: dugunos.com/rehber/dugun-gunu-akisi\n\nKaydedin, son hafta çok işinize yarar.\n\n#düğüngünü #düğünprogramı #düğünhazırlığı #evleniyoruz #gelin #damat #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "gelin-arabasi", eyebrow: "Kaydedin", title: "Düğün günü nasıl akmalı?", text: "Akşam düğünü için örnek akış." },
        { layout: "liste", title: "Mekâna kadar", items: ["10:00 Gelin kuaförde", "11:00 Damat hazırlanıyor", "13:30 Hazırlık fotoğrafları", "15:00 Dış çekim", "17:30 Mekâna varış ve dinlenme"] },
        { layout: "liste", title: "Akşam", items: ["18:30 Misafirler karşılanıyor", "19:00 Giriş ve ilk dans", "19:30 Nikâh", "20:00 Yemek", "21:00 Takı töreni, ardından pasta"] },
        { layout: "soz", eyebrow: "Küçük not", title: "Araya boşluk bırakın", text: "Trafik, rötuş, son dakika telefonu derken yarım saat hemen geçer." },
        { layout: "kapanis", title: "Gününüzü önceden planlayın", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2027-01-kurumsal-dugun-sitesi",
    title: "Kurumsal: Kendi düğün siteniz",
    platforms: RESIM,
    plan: "2027-01-05T20:30",
    captions: {
      ortak:
        "\"Düğün nerede, saat kaçta?\" sorusuna tek bir bağlantıyla cevap verin 💌\n\nDüğünOS'ta her çift kendi düğün sitesini hazırlayabiliyor. Tarih, mekân ve yol tarifi bir arada duruyor, anılarınızı ve fotoğraflarınızı da ekleyebiliyorsunuz. Misafirleriniz gelip gelmeyeceğini kendi davet bağlantısından bildiriyor.\n\nÇiftler için ücretsiz: dugunos.com\n\nSiz sitenize ilk hangi fotoğrafı koyardınız?\n\n#düğünsitesi #dijitaldavetiye #düğündavetiyesi #evleniyoruz #düğünhazırlığı #düğünos",
    },
    spec: {
      size: "dikey",
      slides: [
        { layout: "foto", photo: "kir-dugunu", eyebrow: "DüğünOS'ta", title: "Kendi düğün siteniz olsun", text: "Misafirleriniz her şeyi tek bağlantıda bulsun." },
        { layout: "kart", photo: "mutlu-cift", eyebrow: "Hikâyeniz", title: "Anılarınızı ekleyin", text: "Nasıl tanıştınız, nasıl evet dediniz? Fotoğraflarla anlatın." },
        { layout: "kart", photo: "deniz-dugunu", eyebrow: "Misafirleriniz", title: "Geliyor musunuz?", text: "Katılım yanıtları doğrudan davetli listenize işlensin." },
        { layout: "kapanis", title: "Düğün sitenizi hazırlayın", text: "Çiftler için ücretsiz." },
      ],
    },
  },
  {
    key: "2027-01-ilk-dans-sorusu",
    title: "Soru: İlk dans şarkınız hangisi?",
    platforms: RESIM,
    plan: "2027-01-07T20:30",
    captions: {
      ortak:
        "Işıklar kısıldı, herkes size bakıyor. Hangi şarkı çalıyor? 🎶\n\nİlk dans şarkınızı yorumlara yazın. Hâlâ karar veremeyenler de buradan fikir alsın.\n\n#ilkdans #ilkdansşarkısı #düğünşarkıları #düğünmüziği #evleniyoruz #gelin #damat #düğünos",
    },
    spec: { size: "dikey", slides: [{ layout: "foto", photo: "balo-salonu", eyebrow: "Size soruyoruz", title: "İlk dans şarkınız hangisi?", text: "Yorumlara yazın, kararsızlara fikir olsun." }] },
  },
];
