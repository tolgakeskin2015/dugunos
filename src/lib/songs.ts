/** Çiftin müzik ekibine ilettiği şarkı listesi alanları. Saf modül. */
export const SONG_FIELDS: { key: string; label: string; long?: boolean; placeholder: string }[] = [
  { key: "giris", label: "Salona giriş", placeholder: "Şarkı ve söyleyen, isterseniz bağlantısı" },
  { key: "ilkDans", label: "İlk dans", placeholder: "Şarkı ve söyleyen" },
  { key: "pasta", label: "Pasta kesimi", placeholder: "Şarkı ve söyleyen" },
  { key: "taki", label: "Takı töreni", placeholder: "Hafif müzik ya da şarkı adı" },
  { key: "cikis", label: "Kapanış", placeholder: "Son şarkı" },
  { key: "mutlaka", label: "Mutlaka çalınsın", long: true, placeholder: "Her satıra bir şarkı" },
  { key: "yasak", label: "Kesinlikle çalınmasın", long: true, placeholder: "Her satıra bir şarkı veya tür" },
  { key: "not", label: "Müzik ekibine not", long: true, placeholder: "Aileler halay seviyor, oyun havasına 21.30'da geçelim" },
];
export const songText = (data: Record<string, string>) => SONG_FIELDS.filter((f) => data[f.key]).map((f) => ({ label: f.label, text: data[f.key] }));
