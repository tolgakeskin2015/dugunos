/** Davetiye metni oluşturucu: özgün şablonlar ve saf metin üretimi (istemci ve test ortak kullanır). */

export type InviteType = "dugun" | "nisan" | "kina" | "nikah" | "soz";
export type InviteTone = "klasik" | "modern" | "dini" | "esprili";

export const INVITE_TYPES: { value: InviteType; label: string }[] = [
  { value: "dugun", label: "Düğün" },
  { value: "nikah", label: "Nikâh" },
  { value: "nisan", label: "Nişan" },
  { value: "kina", label: "Kına gecesi" },
  { value: "soz", label: "Söz" },
];

export const INVITE_TONES: { value: InviteTone; label: string }[] = [
  { value: "klasik", label: "Klasik" },
  { value: "modern", label: "Modern ve samimi" },
  { value: "dini", label: "Dinî motifli" },
  { value: "esprili", label: "Esprili" },
];

export type InviteInput = {
  type: InviteType;
  tone: InviteTone;
  bride: string;
  groom: string;
  brideFamily?: string;
  groomFamily?: string;
  date?: string; // YYYY-MM-DD
  time?: string; // HH:MM
  venue?: string;
  address?: string;
  rsvp?: string;
  variant?: number;
};

/** {B} gelin, {G} damat */
const T: Record<InviteType, Record<InviteTone, string[]>> = {
  dugun: {
    klasik: [
      "Hayatımızı birleştirdiğimiz bu mutlu günümüzde sizleri de aramızda görmekten onur duyarız.",
      "İki gönlün bir olduğu bu güzel günde, mutluluğumuzu paylaşmak için sizi de aramızda görmek isteriz.",
      "Ailelerimizin hayır duaları ile kurduğumuz yuvamızın ilk adımında sevdiklerimizle birlikte olmak istiyoruz. Teşriflerinizi rica ederiz.",
    ],
    modern: [
      "Bir \"evet\" ile başlayan hikâyemizin en güzel gününde, dans pistinde sizi de görmek istiyoruz!",
      "Birlikte yürüdüğümüz yolu bir ömre çeviriyoruz. Bu kutlamada yanımızda olur musunuz?",
      "Kahvemizi, sofralarımızı ve hayallerimizi artık resmî olarak paylaşıyoruz. Bunu kutlamak için sizi bekliyoruz.",
    ],
    dini: [
      "Allah'ın izni ve Peygamberimizin sünneti ile hayatımızı birleştiriyoruz. Bu mutlu günümüzde sizleri de aramızda görmekten şeref duyarız.",
      "Rabbimizin takdiri ve ailelerimizin duaları ile çıktığımız bu yolda, hayır dualarınızı bekler, teşriflerinizi rica ederiz.",
    ],
    esprili: [
      "Sonunda karar verdik! Yıllardır \"ne zaman?\" diye soranlara cevap veriyoruz. Gelin, birlikte kutlayalım.",
      "Bu kez kaçış yok, evleniyoruz! Dans ayakkabılarınızı hazırlayın.",
    ],
  },
  nikah: {
    klasik: [
      "Nikâh masasında \"evet\" diyeceğimiz bu anlamlı günde şahitliğiniz bizim için çok değerli.",
      "Sade bir törenle hayatlarımızı birleştiriyoruz. Bu özel anımızda yanımızda olmanızı isteriz.",
    ],
    modern: [
      "İmzalar atılıyor, hayatlar birleşiyor! Bu küçük ama kocaman anımızda yanımızda olun.",
      "Kalabalık değil, kalpten bir tören istedik. En yakınlarımızla paylaşacağımız nikâhımıza davetlisiniz.",
    ],
    dini: [
      "Allah'ın izniyle hayatlarımızı birleştireceğimiz nikâh törenimizde sizleri de aramızda görmekten mutluluk duyarız.",
    ],
    esprili: [
      "Kimliklerimizi yanımıza aldık, şahitlerimizi ikna ettik. Geriye sadece sizin gelmeniz kaldı!",
    ],
  },
  nisan: {
    klasik: [
      "Bir ömür boyu sürecek mutluluğumuzun ilk adımı olan nişan törenimizde sizleri de aramızda görmek isteriz.",
      "Yüzüklerimizi takacağımız bu özel günde, sevdiklerimizin yanımızda olmasını diliyoruz.",
    ],
    modern: [
      "Yüzükler hazır, kurdele hazır, bir tek siz eksiksiniz! Nişanımızda bizimle olun.",
      "Hayatımızın yeni bölümüne ilk adımı atıyoruz. Bu mutluluğu sizinle paylaşmak istiyoruz.",
    ],
    dini: [
      "Allah'ın izniyle hayırlı bir yolun ilk adımını atacağımız nişan törenimize, dualarınızla teşriflerinizi rica ederiz.",
    ],
    esprili: [
      "Resmen \"nişanlı\" sıfatını almaya hazırlanıyoruz. Bu tarihi anda tanığımız olun!",
    ],
  },
  kina: {
    klasik: [
      "Gelinimizin ellerine kına yakacağımız, türkülerle, halaylarla dolu bu gecede sizi de aramızda görmek isteriz.",
      "Baba evinden uğurlanmadan önceki bu anlamlı gecede kınamızı sizinle birlikte yakmak istiyoruz.",
    ],
    modern: [
      "Bindallılar giyildi, tefler hazır! Kına gecemizde birlikte eğlenmeye ne dersiniz?",
      "Gelinin son bekâr gecesini gelenekle ve bolca eğlenceyle kutluyoruz. Sizi de bekliyoruz.",
    ],
    dini: [
      "Hayırlı bir yuvanın eşiğinde, gelinimizin kınasını dualarla yakacağımız gecemize teşriflerinizi rica ederiz.",
    ],
    esprili: [
      "Kına yakılacak, gözyaşları dökülecek, halaylar çekilecek. Mendilinizi ve dans ayakkabınızı unutmayın!",
    ],
  },
  soz: {
    klasik: [
      "Ailelerimizin rızası ile söz keseceğimiz bu güzel günde sizleri de aramızda görmekten mutluluk duyarız.",
    ],
    modern: [
      "Kahveler içildi, sözler verildi! Bu güzel başlangıcı sevdiklerimizle kutlamak istiyoruz.",
    ],
    dini: [
      "Allah'ın izniyle hayırlı bir yolun başında, söz merasimimize dualarınızla katılmanızı rica ederiz.",
    ],
    esprili: [
      "Tuzlu kahve sınavı geçildi, sıra sözde! Bu güzel günde bizimle olun.",
    ],
  },
};

const TYPE_TITLE: Record<InviteType, string> = { dugun: "Düğün Davetiyesi", nikah: "Nikâh Davetiyesi", nisan: "Nişan Davetiyesi", kina: "Kına Gecesi Davetiyesi", soz: "Söz Davetiyesi" };
const TYPE_EVENT: Record<InviteType, string> = { dugun: "Düğün", nikah: "Nikâh", nisan: "Nişan", kina: "Kına gecesi", soz: "Söz" };

export function variantCount(type: InviteType, tone: InviteTone) {
  return T[type][tone].length;
}

export function formatTrDate(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) return "";
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", weekday: "long", timeZone: "UTC" }).format(dt);
}

/** Davetiye metnini üretir. Boş alanlar atlanır. */
export function buildInvite(input: InviteInput): string {
  const list = T[input.type][input.tone];
  const n = list.length;
  const v = ((input.variant ?? 0) % n + n) % n;
  const bride = input.bride.trim() || "Gelin";
  const groom = input.groom.trim() || "Damat";
  const lines: string[] = [];
  const bf = input.brideFamily?.trim();
  const gf = input.groomFamily?.trim();
  if (bf || gf) lines.push([bf, gf].filter(Boolean).join(" & "), "");
  lines.push(`${bride} & ${groom}`, "", list[v], "");
  const date = input.date ? formatTrDate(input.date) : "";
  if (date || input.time) lines.push(`${TYPE_EVENT[input.type]}: ${[date, input.time ? `saat ${input.time}` : ""].filter(Boolean).join(", ")}`);
  if (input.venue?.trim()) lines.push(`Yer: ${input.venue.trim()}`);
  if (input.address?.trim()) lines.push(`Adres: ${input.address.trim()}`);
  if (input.rsvp?.trim()) lines.push("", `Katılım teyidi: ${input.rsvp.trim()}`);
  return `${TYPE_TITLE[input.type]}\n\n${lines.join("\n")}`.trim();
}
