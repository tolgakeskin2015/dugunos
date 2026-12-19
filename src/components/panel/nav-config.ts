export type NavItem = { href: string; label: string; icon: string; scope?: string; soon?: boolean; badgeKey?: string };

export const COUPLE_NAV: NavItem[] = [
  { href: "/panel", label: "Genel Bakış", icon: "House", scope: "overview" },
  { href: "/panel/planlama", label: "Planlama Adımları", icon: "ListChecks", scope: "tasks" },
  { href: "/panel/butce", label: "Bütçe & Harcamalar", icon: "Wallet", scope: "budget" },
  { href: "/panel/teklifler", label: "Tekliflerim", icon: "FileText", scope: "offers", badgeKey: "offers" },
  { href: "/panel/rezervasyonlar", label: "Rezervasyonlarım", icon: "CalendarCheck", scope: "reservations" },
  { href: "/panel/satin-alimlar", label: "Satın Alımlarım", icon: "ShoppingBag", scope: "purchases", soon: true },
  { href: "/panel/ceyiz", label: "Çeyiz Listem", icon: "Gift", scope: "trousseau", soon: true },
  { href: "/panel/misafirler", label: "Misafir Listesi", icon: "Users", scope: "guests" },
  { href: "/panel/dugun-sitesi", label: "Düğün Sitesi & Davetiye", icon: "MailOpen", scope: "guests" },
  { href: "/panel/fotograflar", label: "Misafir Fotoğrafları", icon: "Image", scope: "guests" },
  { href: "/panel/hediye-defteri", label: "Takı & Hediye Defteri", icon: "Coins", scope: "partner_only" },
  { href: "/panel/dugun-gunu", label: "Düğün Günüm", icon: "CalendarHeart", scope: "wedding_day" },
  { href: "/panel/balayi", label: "Balayı Planım", icon: "Plane", scope: "honeymoon", soon: true },
  { href: "/panel/sanal-studyo", label: "Sanal Gelinlik Stüdyosu", icon: "WandSparkles", soon: true },
  { href: "/panel/salon-tasarimi", label: "Masa Planı", icon: "LayoutGrid", scope: "guests" },
  { href: "/panel/ev-kurma", label: "Ev Kurma Merkezim", icon: "Sofa", soon: true },
  { href: "/panel/belgeler", label: "Belgeler & Sözleşmeler", icon: "Files", scope: "documents", soon: true },
  { href: "/panel/odemeler", label: "Ödemelerim", icon: "CreditCard", scope: "payments" },
  { href: "/panel/favoriler", label: "Favorilerim", icon: "Heart" },
  { href: "/panel/gercek-dugunumuz", label: "Gerçek Düğünümüz", icon: "Camera" },
  { href: "/panel/mesajlar", label: "Mesajlarım", icon: "MessageSquare", scope: "offers", badgeKey: "messages" },
  { href: "/panel/notlar", label: "Notlarım", icon: "StickyNote" },
  { href: "/panel/asistan", label: "Yapay Zekâ Asistanı", icon: "Bot", soon: true },
  { href: "/panel/ayarlar", label: "Ayarlar", icon: "Settings" },
];

export const COUPLE_TOPNAV = [
  { href: "/panel", label: "Planım", icon: "ClipboardList" },
  { href: "/kategoriler", label: "Pazaryeri", icon: "Store" },
  { href: "/panel/teklifler", label: "Tekliflerim", icon: "FileText" },
  { href: "/panel/rezervasyonlar", label: "Rezervasyonlarım", icon: "CalendarCheck" },
  { href: "/panel/mesajlar", label: "Konuşmalar", icon: "MessageSquare" },
  { href: "/panel/misafirler", label: "Misafir Listem", icon: "Users" },
];

export const BUSINESS_NAV: NavItem[] = [
  { href: "/isletme", label: "Genel Bakış", icon: "House" },
  { href: "/isletme/takvim", label: "Rezervasyon & Takvim", icon: "CalendarCheck" },
  { href: "/isletme/teklifler", label: "Teklif Talepleri", icon: "Gavel", badgeKey: "tenders" },
  { href: "/isletme/mesajlar", label: "Mesajlar", icon: "MessageSquare", badgeKey: "messages" },
  { href: "/isletme/musteriler", label: "Müşteri Yönetimi (CRM)", icon: "UserRound" },
  { href: "/isletme/urunler", label: "Paket & Hizmet Yönetimi", icon: "Package", soon: true },
  { href: "/isletme/operasyon", label: "Operasyon & Görevler", icon: "ClipboardList" },
  { href: "/isletme/yorumlar", label: "Değerlendirmeler", icon: "Star" },
  { href: "/isletme/belgeler", label: "Sözleşmeler & Belgeler", icon: "Files" },
  { href: "/isletme/finans", label: "Ödeme & Finans", icon: "Wallet" },
  { href: "/isletme/is-ortaklari", label: "Tedarikçiler & İş Ortakları", icon: "Handshake", soon: true },
  { href: "/isletme/pazarlama", label: "Kampanyalar", icon: "Megaphone" },
  { href: "/isletme/raporlar", label: "Raporlar & Analiz", icon: "BarChart3", soon: true },
  { href: "/isletme/asistan", label: "Yapay Zekâ Asistanı", icon: "Bot", soon: true },
  { href: "/isletme/ayarlar", label: "Firma Ayarları", icon: "Settings" },
];

export const BUSINESS_TOPNAV = [
  { href: "/isletme", label: "İşletme Paneli", icon: "LayoutDashboard" },
  { href: "/kategoriler", label: "Pazaryeri", icon: "Store" },
  { href: "/isletme/is-ortaklari", label: "İş Ortaklıkları", icon: "Handshake" },
  { href: "/isletme/teklifler", label: "İhale Merkezi", icon: "Gavel" },
  { href: "/isletme/raporlar", label: "Raporlar", icon: "BarChart3" },
];

export const ADMIN_NAV: (NavItem & { perm: string })[] = [
  { href: "/yonetim", label: "Genel Kontrol Merkezi", icon: "LayoutDashboard", perm: "admin.dashboard" },
  { href: "/yonetim/isletme-onaylari", label: "İşletme Onayları", icon: "ShieldCheck", perm: "admin.businesses.review", badgeKey: "pending" },
  { href: "/yonetim/isletmeler", label: "İşletme Yönetimi", icon: "Store", perm: "admin.businesses.manage" },
  { href: "/yonetim/ciftler", label: "Çift Yönetimi", icon: "Heart", perm: "admin.couples.view" },
  { href: "/yonetim/kategoriler", label: "Kategori Yönetimi", icon: "Tags", perm: "admin.categories.manage" },
  { href: "/yonetim/iller", label: "İl ve İlçe Yönetimi", icon: "Map", perm: "admin.geo.manage" },
  { href: "/yonetim/ana-sayfa", label: "Ana Sayfa Yönetimi", icon: "Layers", perm: "admin.content.manage" },
  { href: "/yonetim/icerik", label: "İçerik ve SEO", icon: "ScrollText", perm: "admin.content.manage" },
  { href: "/yonetim/abonelik", label: "Abonelik Yönetimi", icon: "CreditCard", perm: "admin.plans.manage" },
  { href: "/yonetim/yorumlar", label: "Yorum Denetimi", icon: "Star", perm: "admin.reviews.moderate", badgeKey: "reviews" },
  { href: "/yonetim/gercek-dugunler", label: "Gerçek Düğün Denetimi", icon: "Camera", perm: "admin.content.manage" },
  { href: "/yonetim/rezervasyonlar", label: "Rezervasyon ve Uyuşmazlık", icon: "CalendarCheck", perm: "admin.support.manage", badgeKey: "disputes" },
  { href: "/yonetim/destek", label: "Şikâyet ve Destek", icon: "Inbox", perm: "admin.support.manage" },
  { href: "/yonetim/yetkilendirme", label: "Yetkilendirme", icon: "KeyRound", perm: "admin.users.manage" },
  { href: "/yonetim/kayitlar", label: "Sistem ve Denetim Kayıtları", icon: "Activity", perm: "admin.audit.view" },
  { href: "/yonetim/moduller", label: "Diğer Modüller", icon: "Boxes", perm: "admin.dashboard" },
];
