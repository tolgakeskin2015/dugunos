/** Akıllı plan / ihtiyaç analizi seçenekleri (Bölüm 4 ve 9). */
export const SERVICE_NEEDS = [
  { key: "salon", label: "Düğün salonu" },
  { key: "organizasyon", label: "Organizasyon" },
  { key: "gelinlik", label: "Gelinlik" },
  { key: "damatlik", label: "Damatlık" },
  { key: "fotograf", label: "Fotoğraf & video" },
  { key: "kuyumcu", label: "Kuyumcu & alyans" },
  { key: "ceyiz", label: "Çeyiz" },
  { key: "mobilya", label: "Mobilya" },
  { key: "beyaz_esya", label: "Beyaz eşya" },
  { key: "kuafor", label: "Kuaför & makyaj" },
  { key: "davetiye", label: "Davetiye" },
  { key: "muzik", label: "Müzik & DJ" },
  { key: "gelin_arabasi", label: "Gelin arabası" },
  { key: "balayi", label: "Balayı" },
] as const;

export const CONCEPTS = ["Klasik", "Kır düğünü", "Sahil / deniz kenarı", "Otel", "Modern / minimal", "Bohem", "Geleneksel", "Tekne", "Küçük ve samimi"] as const;

export const BUDGET_RANGES = [
  { value: "250000", label: "250.000 ₺'ye kadar" },
  { value: "500000", label: "250.000 – 500.000 ₺" },
  { value: "1000000", label: "500.000 – 1.000.000 ₺" },
  { value: "2000000", label: "1.000.000 – 2.000.000 ₺" },
  { value: "3000000", label: "2.000.000 ₺ ve üzeri" },
];
