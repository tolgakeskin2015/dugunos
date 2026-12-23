/** Çift hesabındaki paylaşım kapsamları. Partner (eş) tümüne sahiptir. */
export const COUPLE_SCOPES = {
  overview: "Genel bakış ve geri sayım",
  tasks: "Planlama adımları",
  budget: "Bütçe ve harcamalar (tamamı)",
  offers: "Teklifler",
  reservations: "Rezervasyonlar",
  purchases: "Satın alımlar",
  trousseau: "Çeyiz listesi",
  guests: "Misafir listesi",
  wedding_day: "Düğün günü",
  honeymoon: "Balayı planı",
  documents: "Belgeler ve sözleşmeler",
  payments: "Ödemeler",
} as const;
export type CoupleScope = keyof typeof COUPLE_SCOPES | `budget:${string}`;

/** Platform yönetici izinleri */
export const ADMIN_PERMISSIONS = {
  "admin.dashboard": "Genel kontrol merkezini görüntüleme",
  "admin.auto.view": "Otomatik Yönetici: sabah özeti, ziyaret ve reklam takibi",
  "admin.businesses.review": "İşletme başvurularını onaylama / reddetme",
  "admin.businesses.manage": "İşletmeleri askıya alma ve düzenleme",
  "admin.couples.view": "Çift hesaplarını listeleme (kişisel veriler maskeli)",
  "admin.sensitive.view": "Hassas kişisel verileri görüntüleme (kayıt altına alınır)",
  "admin.categories.manage": "Kategori ve alt kategori yönetimi",
  "admin.geo.manage": "İl ve ilçe yönetimi",
  "admin.content.manage": "Ana sayfa, içerik ve SEO yönetimi",
  "admin.social.manage": "Sosyal medya merkezi: içerik onayı, paylaşım ve hesap bağlantıları",
  "admin.mail.manage": "E-posta merkezi: kurumsal adrese gelen e-postaları okuma ve yanıtlama",
  "admin.accounting.manage": "Muhasebe ve fatura: şirketin gelir, gider ve faturaları",
  "admin.plans.manage": "Abonelik paketleri yönetimi",
  "admin.support.manage": "Şikâyet ve destek talepleri",
  "admin.reviews.moderate": "Yorum denetimi (yayınlama, reddetme, gizleme, itirazlar)",
  "admin.users.manage": "Yönetici kullanıcıları ve yetkilendirme",
  "admin.audit.view": "Sistem ve denetim kayıtları",
} as const;
export type AdminPermission = keyof typeof ADMIN_PERMISSIONS;

export const ADMIN_ROLES: Record<string, { name: string; permissions: AdminPermission[] | "all" }> = {
  super_admin: { name: "Süper Yönetici", permissions: "all" },
  operations: {
    name: "Operasyon",
    permissions: ["admin.dashboard", "admin.businesses.review", "admin.businesses.manage", "admin.couples.view", "admin.categories.manage", "admin.geo.manage", "admin.support.manage", "admin.reviews.moderate", "admin.mail.manage"],
  },
  content_editor: { name: "İçerik Editörü", permissions: ["admin.dashboard", "admin.content.manage", "admin.categories.manage", "admin.reviews.moderate", "admin.social.manage"] },
  auditor: { name: "Denetçi", permissions: ["admin.dashboard", "admin.audit.view"] },
};

export const BUSINESS_ROLE_LABELS = { owner: "Sahip", manager: "Yönetici", staff: "Personel", accountant: "Muhasebe" } as const;
