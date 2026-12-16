/** Ücretsiz araçlar: hub, sitemap ve sayfa metadatası buradan okunur. */
export type Tool = { slug: string; title: string; metaTitle: string; description: string; short: string; related: string[]; faq: { q: string; a: string }[] };

export const TOOLS: Tool[] = [
  {
    slug: "davetiye-metni-olusturucu",
    title: "Davetiye Metni Oluşturucu",
    metaTitle: "Ücretsiz Davetiye Metni Oluşturucu: Düğün, Nişan, Kına",
    description: "Düğün, nikâh, nişan, kına ve söz davetiyeniz için isimleri, tarihi ve mekânı girin; klasik, modern, dinî veya esprili davetiye metniniz saniyeler içinde hazır olsun.",
    short: "İsimleri ve tarihi girin, klasik, modern, dinî veya esprili davetiye metninizi hemen kopyalayın.",
    related: ["davetiye-sozleri", "dijital-davetiye", "davetiye-rehberi"],
    faq: [
      { q: "Davetiye metni oluşturucu ücretli mi?", a: "Hayır, tamamen ücretsizdir ve üyelik gerektirmez." },
      { q: "Girdiğim bilgiler kaydediliyor mu?", a: "Hayır. Bilgileriniz yalnızca tarayıcınızda işlenir, sunucuya gönderilmez." },
      { q: "Oluşturulan metni değiştirebilir miyim?", a: "Evet. Metni kopyalayıp davetiye firmanıza veya dijital davetiyenize yapıştırdıktan sonra dilediğiniz gibi düzenleyebilirsiniz." },
    ],
  },
  {
    slug: "dugun-butcesi-planlayici",
    title: "Düğün Bütçesi Planlayıcı",
    metaTitle: "Ücretsiz Düğün Bütçesi Hesaplama ve Planlama Aracı",
    description: "Düğün bütçenizi kalem kalem planlayın: mekân, gelinlik, fotoğraf, müzik, nişan, kına ve balayı için tahmini tutarları girin, toplamı ve kalan bütçeyi anında görün.",
    short: "Mekândan balayına kadar tüm kalemlere tahmini tutar girin, toplamı ve kalan bütçeyi anında görün.",
    related: ["dugun-butcesi-nasil-hazirlanir", "damat-tarafi-ne-alir", "dugun-hazirlik-listesi"],
    faq: [
      { q: "Düğün bütçesi planlayıcı ücretli mi?", a: "Hayır, ücretsizdir ve üyelik gerektirmez." },
      { q: "Girdiğim tutarlar nerede saklanıyor?", a: "Tutarlar yalnızca kullandığınız tarayıcıda saklanır. Farklı bir cihazdan erişmek veya eşinizle ortak takip etmek isterseniz ücretsiz DüğünOS çift hesabındaki bütçe aracını kullanabilirsiniz." },
      { q: "Araç ortalama fiyat gösteriyor mu?", a: "Hayır. Fiyatlar şehre, tarihe ve tercihlere göre çok değiştiği için tahmini tutarları siz girersiniz. Gerçek fiyatlar için firmalardan teklif alın." },
    ],
  },
];

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug)!;
