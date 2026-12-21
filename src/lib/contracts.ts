/** Sözleşme durumları. Çift onayı ile e-imza ayrı tutulur; e-imza ücretli sağlayıcı gerektirir ve şu an kullanılmaz. */
export const CONTRACT_STATUS: Record<string, { label: string; tone: "success" | "neutral" | "warning" | "brand" | "danger" }> = {
  draft: { label: "Taslak", tone: "neutral" },
  sent: { label: "Çiftin onayında", tone: "warning" },
  approved_by_customer: { label: "Çift onayladı", tone: "success" },
  signed: { label: "İmzalandı", tone: "success" },
  cancelled: { label: "İptal", tone: "neutral" },
};

export const COUPLE_DOC_TYPES = {
  sozlesme: "Sözleşme",
  fatura: "Fatura / makbuz",
  garanti: "Garanti belgesi",
  nikah: "Nikâh belgesi",
  diger: "Diğer",
} as const;
