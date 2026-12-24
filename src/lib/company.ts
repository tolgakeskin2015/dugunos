/**
 * DüğünOS'u işleten şirketin bilgileri: yasal metinler, İletişim sayfası ve altbilgi tek yerden buradan okur.
 * Boş bırakılan alan sitede hiç görünmez. MERSİS 16, vergi numarası 10 hanelidir; tahmini değer yazılmaz.
 */
export const COMPANY = {
  title: "TATİLPOİNT TURİZM TİCARET LİMİTED ŞİRKETİ",
  brand: "DüğünOS",
  address: "Taşyaka Mah. Ölüdeniz (TSY) Cad. Fethiye Otogar No: 12 BF, Fethiye / Muğla",
  taxOffice: "Fethiye V.D.",
  taxNumber: "8311019748",
  mersis: "0831101974800001",
  kep: "",
  phone: "",
  chamber: "",
  email: "info@dugunos.com",
};

/** Dolu olan şirket bilgileri, gösterim sırasıyla. */
export function companyLines(c = COMPANY): { label: string; value: string }[] {
  return [
    { label: "Ticaret unvanı", value: c.title },
    { label: "Marka", value: c.brand },
    { label: "Adres", value: c.address },
    { label: "Vergi dairesi ve no", value: `${c.taxOffice} · ${c.taxNumber}` },
    { label: "MERSİS no", value: c.mersis },
    { label: "KEP adresi", value: c.kep },
    { label: "Telefon", value: c.phone },
    { label: "Meslek odası", value: c.chamber },
    { label: "E-posta", value: c.email },
  ].filter((x) => x.value);
}
