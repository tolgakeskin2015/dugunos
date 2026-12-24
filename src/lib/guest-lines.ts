/** Yapıştırılan misafir listesini okur. Ayraç virgül, noktalı virgül ya da sekme olabilir (Excel'den kopyalanan satırlar). */
export function parseGuestLines(text: string) {
  const guests: { fullName: string; partySize: number; phone: string | null }[] = [];
  const errors: string[] = [];
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  lines.forEach((line, i) => {
    if (!line) return;
    if (guests.length >= 500) {
      if (guests.length === 500 && !errors.length) errors.push("Tek seferde en fazla 500 misafir ekleyebilirsiniz.");
      return;
    }
    const [rawName, ...rest] = line.split(/[,;\t]/).map((x) => x.trim());
    // Numaralı listelerdeki "12." veya "12)" ve madde işaretleri addan sayılmaz
    const fullName = rawName.replace(/^(\d{1,4}[.)]|[-•*])\s*/, "").trim();
    let partySize = 1;
    let phone: string | null = null;
    for (const cell of rest.filter(Boolean)) {
      const people = cell.match(/^(\d{1,2})(\s*kişi)?$/i);
      if (people && Number(people[1]) >= 1 && Number(people[1]) <= 20) partySize = Number(people[1]);
      else if (/^[0-9+()\s-]{7,32}$/.test(cell)) phone = cell;
      else {
        errors.push(`${i + 1}. satırdaki "${cell.slice(0, 30)}" anlaşılmadı.`);
        return;
      }
    }
    if (fullName.length < 2 || fullName.length > 200) {
      errors.push(`${i + 1}. satırda ad soyad yok.`);
      return;
    }
    guests.push({ fullName, partySize, phone });
  });
  return { guests, errors };
}
