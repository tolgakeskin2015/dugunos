export type Audience = "gelin" | "damat" | "cift";
export type Topic = "hukuk" | "ceyiz" | "kina" | "gelinlik" | "guzellik" | "mekan" | "fotograf" | "davetiye" | "balayi";

export type Guide = {
  slug: string;
  /** Sayfadaki H1 başlık */
  title: string;
  /** <title> için; boşsa title kullanılır. ~60 karakter. */
  metaTitle?: string;
  /** Meta açıklama, ~150–160 karakter. */
  description: string;
  audience: Audience;
  /** Konu kümesi (varsa /rehber/<konu> merkez sayfasında da listelenir). */
  topic?: Topic;
  /** Hedeflenen ana arama ifadesi ve yakın ifadeler (iç kullanım, sayfada gösterilmez). */
  keywords: string[];
  /** Kart görseli / Open Graph görseli (public altında). */
  image: string;
  /** Yayın ve son içerik güncelleme tarihi (YYYY-AA-GG). */
  published: string;
  updated: string;
  /** Liste kartında ve giriş bölümünde görünen 1–2 cümle. */
  excerpt: string;
  /** Markdown gövde. "## " başlıkları içindekiler tablosunu oluşturur. */
  body: string;
  faq: { q: string; a: string }[];
  /** Yazının sonunda gösterilen ilgili hizmet kategorileri (/kategori/... bağlantıları). */
  services: { label: string; href: string }[];
  /** İlgili rehber slugları (iç bağlantı). */
  related: string[];
  /** Resmî işlemlerde kullanıcıya doğrulama hatırlatması ve kaynaklar. */
  sources?: { label: string; href: string }[];
};

export const AUDIENCES: Record<Audience, { slug: string; label: string; title: string; description: string; intro: string }> = {
  gelin: {
    slug: "gelin",
    label: "Gelin",
    title: "Gelin Rehberi",
    description: "Gelinlik seçimi, gelin saçı ve makyajı, düğün öncesi bakım takvimi, çeyiz listesi ve kına gecesi: gelin adayları için adım adım rehberler.",
    intro: "Gelinlik provasından kına gecesine, çeyiz listesinden düğün sabahına kadar gelin adaylarının en çok merak ettiği konuları sade ve uygulanabilir rehberlerde topladık.",
  },
  damat: {
    slug: "damat",
    label: "Damat",
    title: "Damat Rehberi",
    description: "Kız isteme, evlilik teklifi, damatlık seçimi, damat bohçası ve düğün günü sorumlulukları: damat adayları için pratik rehberler.",
    intro: "Kız istemeye nasıl hazırlanılır, damatlık nasıl seçilir, düğün gününde damadın görevleri neler? Damat adaylarının listesindeki her adım için kısa ve net rehberler.",
  },
  cift: {
    slug: "cift",
    label: "Çift",
    title: "Çiftler İçin Düğün Planlama Rehberi",
    description: "Nikâh için gerekli belgeler, düğün hazırlık listesi, bütçe planlama, salon ve fotoğrafçı seçimi, davetiye ve balayı: çiftlerin birlikte okuyacağı rehberler.",
    intro: "Nikâh başvurusundan bütçeye, salon seçiminden balayına kadar gelin ve damadın birlikte karar vereceği konular. Her rehberin sonunda ücretsiz planlama araçlarımıza geçebilirsiniz.",
  },
};

export const TOPICS: Record<Topic, { slug: string; label: string; title: string; description: string; intro: string }> = {
  hukuk: {
    slug: "hukuk",
    label: "Hukuk",
    title: "Evlilik ve Hukuk Rehberi",
    description: "Nikâh belgeleri, mal rejimi, soyadı, yabancıyla evlilik, dinî ve resmî nikâh, nişan bozulması ve düğün takıları: evlilikle ilgili hukuki konular sade bir dille.",
    intro: "Evlilik bir kutlama olduğu kadar hukuki bir sözleşmedir. Nikâhtan önce ve sonra bilmeniz gereken resmî işlemleri ve hakları sade bir dille özetledik. Bu yazılar genel bilgilendirme amaçlıdır; kişisel durumunuz için bir avukata danışın.",
  },
  ceyiz: {
    slug: "ceyiz",
    label: "Çeyiz",
    title: "Çeyiz ve Ev Kurma Rehberi",
    description: "Mutfak, banyo ve yatak odası çeyiz listeleri, beyaz eşya ve küçük ev aletleri seçimi, nevresim ve ev tekstili, çeyiz serme geleneği: yeni evi kurarken ihtiyacınız olan her şey.",
    intro: "Yeni bir ev kurmak heyecanlı ama uzun bir alışveriş listesi demek. Odalara ve ürün gruplarına bölünmüş listelerle hiçbir şeyi unutmayın, gereksiz alışverişten kaçının.",
  },
  kina: {
    slug: "kina",
    label: "Kına ve bekârlığa veda",
    title: "Kına Gecesi ve Bekârlığa Veda Rehberi",
    description: "Kına gecesi nasıl yapılır, kına oyunları, kınalık ve bindallı seçimi, kına tepsisi ve keseleri, ikramlar; gelin ve damat için bekârlığa veda partisi fikirleri.",
    intro: "Düğün öncesinin en eğlenceli geceleri: geleneksel kına gecesinden arkadaşlarla bekârlığa vedaya kadar fikirler, hazırlık listeleri ve programlar.",
  },
  gelinlik: {
    slug: "gelinlik",
    label: "Gelinlik",
    title: "Gelinlik ve Gelin Aksesuarları Rehberi",
    description: "A kesim, prenses, balık ve sade gelinlik modelleri, tesettür ve büyük beden seçimi, nikâh elbisesi, gelin ayakkabısı, duvak, taç ve buket: gelin görünümünün tüm parçaları.",
    intro: "Gelinlik seçimi düğün hazırlığının en heyecanlı adımlarından biri. Vücut tipinize, düğün mekânına ve tarzınıza uygun modeli bulmanız için kesimleri, kumaşları ve aksesuarları tek tek anlattık.",
  },
  guzellik: {
    slug: "guzellik",
    label: "Saç ve makyaj",
    title: "Gelin Saçı, Makyaj ve Bakım Rehberi",
    description: "Gelin saçı modelleri, kısa saç ve tesettür gelin başı, doğal gelin makyajı, düğün öncesi cilt bakımı ve güzellik takvimi, nişan saçı ve makyajı için uygulanabilir öneriler.",
    intro: "Düğün günü fotoğraflarda ve aynada kendinizi iyi hissetmeniz için saç, makyaj ve bakım hazırlığını aylar öncesinden planlayın. Deneme randevularından cilt bakımı takvimine kadar her adımı burada bulacaksınız.",
  },
  mekan: {
    slug: "mekan",
    label: "Mekân ve organizasyon",
    title: "Düğün Mekânı ve Organizasyon Rehberi",
    description: "Kır, otel, tekne ve kış düğünü, küçük düğün ve nikâh yemeği, salon mu kır mı kararı, nişan mekânı seçimi: düğün mekânını seçerken sormanız gereken her şey.",
    intro: "Mekân, düğünün tarihini, bütçesini ve davetli sayısını belirleyen ilk karardır. Farklı mekân türlerinin artı ve eksilerini, sözleşmeden önce sormanız gereken soruları ve organizasyon ipuçlarını derledik.",
  },
  fotograf: {
    slug: "fotograf",
    label: "Fotoğraf ve video",
    title: "Düğün Fotoğrafı ve Video Rehberi",
    description: "Düğün fotoğrafçısı seçimi, dış çekim fikirleri, düğün klibi ve video, save the date çekimi: düğününüzün hatıralarını en güzel şekilde saklamak için bilmeniz gerekenler.",
    intro: "Düğün günü birkaç saat sürer, fotoğraflar ve videolar ise ömür boyu kalır. Fotoğrafçı seçiminden dış çekim mekânına, klip planlamasından teslim sürelerine kadar her adımı derledik.",
  },
  davetiye: {
    slug: "davetiye",
    label: "Davetiye ve mesajlar",
    title: "Davetiye, Davet Metinleri ve Tebrik Mesajları",
    description: "Düğün ve nişan davetiyesi sözleri, dijital davetiye, davetiye gönderme zamanı ve evlilik tebrik mesajları: davet ve kutlama metinleri için hazır örnekler ve ipuçları.",
    intro: "Davetiye, misafirlerinizin düğününüzle ilk karşılaşmasıdır. Klasik, modern ve dinî davetiye metinlerinden dijital davete, tebrik mesajlarına kadar kullanıma hazır örnekler hazırladık.",
  },
  balayi: {
    slug: "balayi",
    label: "Balayı",
    title: "Balayı Planlama Rehberi",
    description: "Yurt içi balayı rotaları, yurt dışı balayı planlaması, balayı valizi listesi ve bütçe ipuçları: düğün yorgunluğunu atacağınız tatili kolayca planlamanız için rehberler.",
    intro: "Düğün telaşının ardından gelen balayı, evliliğin ilk anılarının biriktiği yolculuktur. Rota seçiminden belge hazırlığına ve valiz listesine kadar planlamanın her adımı burada.",
  },
};
