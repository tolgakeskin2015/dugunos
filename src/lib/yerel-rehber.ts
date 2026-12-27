/**
 * İl ve ilçe sayfalarındaki "Düğün rehberi" yazısı.
 *
 * Her yazı o yerin kendi verisinden kurulur: TÜİK evlenme ve nüfus verisi, ilin en yoğun düğün ayları,
 * coğrafi bölge ve iklim, kıyı ili olup olmadığı, belde/köy nüfus payı, DüğünOS'taki gerçek firma sayıları
 * ve işletmelerin kendi girdiği fiyatlar. Hangi paragrafların yazılacağı bu verilere göre seçilir, aynı
 * anlam için birden çok anlatım yer adına göre belirlenir; böylece iki sayfa birbirinin kopyası olmaz.
 *
 * Kural: doğrulanamayan yerel bilgi (firma adı, belediye adresi, tahmini fiyat, bütçe) yazılmaz. Dış çekim yerleri ve
 * yöreye özgü notlar elle yazılır (src/content/yerel/notlar), yalnızca yaygın bilinen doğal ve tarihî yerleri anar.
 * Fiyat yalnızca en az 3 işletmenin girdiği veriden gösterilir.
 */
import { AY_ADLARI, fmtDec, fmtInt, TUIK_YIL, type CityMarriage, type DistrictMarriage } from "./tuik";
import { formatTRY } from "./money";
import { PRICE_UNIT_LABEL } from "./search";
import type { PriceStat } from "./price-stats";
import type { Faq } from "./geo-faq";
import { ek } from "./tr-ek";
import { IL_NOTLARI } from "@/content/yerel/notlar/iller";
import { ILCE_NOTLARI } from "@/content/yerel/notlar/ilceler";

export type RehberBolum = { id: string; baslik: string; paragraflar: string[]; maddeler?: string[]; baglantilar?: { label: string; href: string }[] };
export type YerelRehber = { baslik: string; bolumler: RehberBolum[]; sss: Faq[] };

export type RehberGirdi = {
  kind: "city" | "district";
  name: string;
  slug: string;
  cityName: string;
  citySlug: string;
  region: string | null;
  m: CityMarriage;
  d?: DistrictMarriage | null;
  /** DüğünOS'taki doğrulanmış firma sayıları (ana kategori slug → sayı). */
  firms: Record<string, number>;
  firmTotal: number;
  prices: { salon: PriceStat[]; gelinlik: PriceStat[]; kuafor: PriceStat[]; fotograf: PriceStat[] };
  /** İl içinde evlenme sayısı en yüksek ilçeler (bu ilçe hariç). */
  digerIlceler: { name: string; slug: string; n: number }[];
  ilceSayisi: number;
};

/* ---------- yardımcılar ---------- */

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Aynı anlam için yer adına bağlı, her zaman aynı kalan anlatım seçimi. */
const sec = <T>(seed: string, key: string, v: T[]): T => v[hash(`${seed}|${key}`) % v.length];

/** Havuzdan yer adına bağlı, sırası da değişen n farklı öğe seçer. */
function secN<T>(seed: string, key: string, v: T[], n: number): T[] {
  return v
    .map((x, i) => ({ x, k: hash(`${seed}|${key}|${i}`) }))
    .sort((a, b) => a.k - b.k)
    .slice(0, Math.min(n, v.length))
    .map((o) => o.x);
}

const ay = (m: number) => AY_ADLARI[(((m - 1) % 12) + 12) % 12];
const ayNo = (ad: string) => AY_ADLARI.indexOf(ad) + 1;

function mevsim(m: number): "yaz" | "sonbahar" | "kis" | "ilkbahar" {
  if (m >= 6 && m <= 8) return "yaz";
  if (m >= 9 && m <= 11) return "sonbahar";
  if (m >= 3 && m <= 5) return "ilkbahar";
  return "kis";
}

const KIYI_ILLER = new Set([
  "istanbul", "kocaeli", "sakarya", "duzce", "zonguldak", "bartin", "kastamonu", "sinop", "samsun", "ordu", "giresun", "trabzon", "rize", "artvin",
  "kirklareli", "tekirdag", "edirne", "canakkale", "balikesir", "bursa", "yalova", "izmir", "aydin", "mugla", "antalya", "mersin", "adana", "hatay",
]);


export const kiyiIliMi = (citySlug: string) => KIYI_ILLER.has(citySlug);

type Boyut = "cokBuyuk" | "buyuk" | "orta" | "kucuk" | "cokKucuk";
function boyut(nufus: number, kind: "city" | "district"): Boyut {
  if (kind === "city") return nufus >= 3_000_000 ? "cokBuyuk" : nufus >= 1_000_000 ? "buyuk" : nufus >= 500_000 ? "orta" : nufus >= 250_000 ? "kucuk" : "cokKucuk";
  return nufus >= 300_000 ? "cokBuyuk" : nufus >= 100_000 ? "buyuk" : nufus >= 40_000 ? "orta" : nufus >= 15_000 ? "kucuk" : "cokKucuk";
}

function fiyatCumlesi(ps: PriceStat[], neyin: string): string | null {
  if (!ps.length) return null;
  const p = ps[0];
  const birim = PRICE_UNIT_LABEL[p.unit] ?? p.unit;
  return `DüğünOS'ta fiyat bilgisi giren ${p.firms} ${neyin} işletmesinin başlangıç fiyatları ${formatTRY(p.min)} ile ${formatTRY(p.max)} arasında (${birim}; ortanca ${formatTRY(p.median)}). Bu rakamlar işletmelerin kendi girdiği başlangıç fiyatlarıdır; tarih, gün ve kişi sayısına göre değişir.`;
}

function firmaCumlesi(seed: string, yer: string, n: number, ne: string, il: string | null, sira: number): string {
  const sec = <T,>(sd: string, key: string, v: T[]): T => v[(hash(`${sd}|${key.split("-")[0]}`) + sira) % v.length];
  if (n > 0) return sec(seed, `f-${ne}`, [
    `DüğünOS'ta ${yer} bölgesine hizmet veren ${n} doğrulanmış ${ne} işletmesi listeleniyor.`,
    `Şu an ${yer} için ${n} doğrulanmış ${ne} işletmesini karşılaştırıp teklif isteyebilirsiniz.`,
    `${ek(yer, "e")} hizmet veren ${n} ${ne} işletmesi DüğünOS'ta doğrulanmış olarak yer alıyor.`,
  ]);
  return il
    ? sec(seed, `f0-${ne}`, [
        `${yer} için henüz doğrulanmış ${ne} işletmesi yok; ${il} genelindeki seçeneklere bakabilir, ilçeye gelecek firmaların yol ve konaklama ücretini baştan sorabilirsiniz.`,
        `DüğünOS'ta ${yer} adresli ${ne} işletmesi henüz doğrulanmadı. Bu sürede ${il} merkezli firmalardan teklif alırken ilçeye ulaşım ücretinin fiyata dahil olup olmadığını netleştirin.`,
        `${ne.charAt(0).toLocaleUpperCase("tr") + ne.slice(1)} tarafında ${yer} için doğrulanmış kayıt şimdilik bulunmuyor; ${ek(il, "in")} diğer ilçelerinden hizmet veren firmalar da ${ek(yer, "e")} gelebilir, bunu teklif isterken sormanız yeterli.`,
      ])
    : sec(seed, `f0-${ne}`, [
        `${yer} için ${ne} işletmesi doğrulamaları sürüyor; listeye eklenen işletmeler bu sayfada görünecek.`,
        `${ek(yer, "de")} ${ne} işletmelerinin doğrulanması devam ediyor; onaylanan firmalar burada ilçe ilçe listelenecek.`,
      ]);
}

/* ---------- bölge bilgisi (genel ve temkinli) ---------- */

export const IKLIM: Record<string, { yaz: string; kis: string; acikHava: string; yaz2?: string; kis2?: string }> = {
  Karadeniz: {
    yaz: "Karadeniz'de yaz aylarında bile yağış ihtimali yüksektir; açık havada planlanan düğün ve çekimler için kapalı ya da çadırlı bir yedek plan şarttır.",
    kis: "Kış aylarında yağış ve kısa günler nedeniyle düğünlerin çoğu kapalı salonlarda yapılır; yayla ve köy yollarında ulaşım önceden düşünülmelidir.",
    yaz2: "Yağmur Karadeniz'de yazın da sürpriz yapabilir; bahçe ya da yayla düğünü düşünüyorsanız aynı gün kurulabilecek bir çadırı ve kapalı bir alternatifi şimdiden ayarlayın.",
    kis2: "Karadeniz kışında düğünlerin neredeyse tamamı kapalı mekânlarda yapılır; köy ve yayla yollarının durumu misafir ulaşımını belirler.",
    acikHava: "yağışsız günün garantisi olmadığı için",
  },
  "Doğu Anadolu": {
    yaz: "Doğu Anadolu'da yazlar kısa, akşamlar serindir; açık hava düğünlerinde akşam için şal ve ısıtıcı düşünmek gerekir.",
    kis: "Kışlar uzun ve karlı geçer; kış düğünlerinde misafirlerin ulaşımı, salonun ısıtması ve otoparkın karla kapanmaması önemlidir.",
    yaz2: "Bölgede yaz kısa sürer ve hava akşamüstü hızla serinler; açık havada yapılacak bir düğün için ısıtıcı, battaniye ya da şal hazırda olmalı.",
    kis2: "Uzun ve karlı kışlar, bu dönemde yapılan düğünlerde yol, otopark ve salon ısıtmasını en önemli konular hâline getirir.",
    acikHava: "akşam serinliği ve erken düşen sıcaklık nedeniyle",
  },
  "İç Anadolu": {
    yaz: "İç Anadolu'da yaz günleri sıcak, geceler serindir; açık havada öğle sıcağı yerine ikindi ve akşam saatleri tercih edilir.",
    kis: "Kışlar soğuk ve zaman zaman karlıdır; kış düğünlerinde salonun ısıtması ve misafirlerin yol durumu planın parçasıdır.",
    yaz2: "Karasal iklimde yaz günleri sıcak geçer ama gece serinliği belirgindir; açık havada başlayan bir düğünün geç saatlerinde misafirler üşüyebilir.",
    kis2: "Soğuk kış günlerinde salonun ısıtması, vestiyer düzeni ve misafirlerin yol durumu düğün planının ayrılmaz parçasıdır.",
    acikHava: "gündüz ile gece arasındaki sıcaklık farkı nedeniyle",
  },
  Akdeniz: {
    yaz: "Akdeniz'de yazlar çok sıcak ve nemlidir; düğünler genellikle güneş battıktan sonra başlar, makyaj ve saç için neme dayanıklı ürünler önemlidir.",
    kis: "Kışlar ılık geçer; bu da kış aylarını açık hava ya da yarı açık mekânlar için değerlendirilebilir kılar, yine de yağmur ihtimali hesaba katılmalıdır.",
    yaz2: "Yaz sıcağı ve yüksek nem Akdeniz düğünlerinde saati belirler; birçok düğün güneş battıktan sonra başlar ve gece yarısına kadar sürer.",
    kis2: "Ilık kış ayları Akdeniz'de yarı açık mekânları da seçenek hâline getirir; yine de yağışlı günler için kapalı bir alan ayırtmak akıllıca olur.",
    acikHava: "yaz sıcağı ve nem nedeniyle",
  },
  Ege: {
    yaz: "Ege'de yazlar sıcak ve kurudur; kıyıda akşam rüzgârı çıkabildiği için açık hava süslemeleri ve masa düzeni buna göre sabitlenmelidir.",
    kis: "Kışlar ılıman ama yağışlıdır; kış düğünleri çoğunlukla kapalı mekânlarda yapılır.",
    yaz2: "Ege yazı sıcak ve kurudur; kıyıya yakın yerlerde akşamüstü çıkan rüzgâr süsleme, duvak ve ses düzenini etkileyebilir.",
    kis2: "Ege'de kışlar ılık ama yağmurludur; bu dönemde düğünler genellikle kapalı salonlarda yapılır.",
    acikHava: "öğle sıcağı ve kıyıdaki akşam rüzgârı nedeniyle",
  },
  Marmara: {
    yaz: "Marmara'da yazlar sıcak ve nemlidir; akşam saatlerinde başlayan düğünler hem misafir hem gelin için daha rahattır.",
    kis: "Kışlar yağışlı ve değişkendir; kış düğünlerinde ulaşım, otopark ve vestiyer düzeni önem kazanır.",
    yaz2: "Marmara yazında nem yüksektir; düğünü akşam saatlerine almak, hem gelin-damadın hem de misafirlerin gece boyu rahat etmesini sağlar.",
    kis2: "Marmara kışı yağışlı ve değişken geçer; ulaşım, otopark ve vestiyer bu dönemde salon seçiminde öne çıkar.",
    acikHava: "değişken hava ve nem nedeniyle",
  },
  "Güneydoğu Anadolu": {
    yaz: "Güneydoğu Anadolu'da yazlar çok sıcak ve kurudur; açık hava düğünleri hava serinledikten sonra, genellikle akşam saatlerinde yapılır.",
    kis: "Kışlar görece ılıman ama yağışlıdır; kapalı salonlar bu dönemde öne çıkar.",
    yaz2: "Güneydoğu'da yaz gündüzleri çok sıcaktır; açık havadaki düğünler genellikle hava serinledikten sonra başlar.",
    kis2: "Bölgede kışlar görece ılıman ama yağışlıdır; bu aylarda kapalı salonlar daha çok tercih edilir.",
    acikHava: "gündüz sıcaklığı çok yüksek olduğu için",
  },
};

export const GELENEK: Record<string, string[]> = {
  Karadeniz: [
    "Karadeniz düğünlerinde horon, kemençe ve tulum eşliğinde eğlence birçok ailenin vazgeçilmezidir; müzik ekibini seçerken yöresel repertuvarı sormak iyi olur.",
    "Köy düğünlerinde komşu ve akrabaların hazırlığa katılması, yemeklerin birlikte yapılması hâlâ yaygındır.",
  ],
  "Doğu Anadolu": [
    "Doğu Anadolu'da davul zurna ve halay düğünlerin merkezindedir; düğünlerin birkaç gün sürdüğü, kına gecesinin ayrı ve kalabalık yapıldığı aileler çoktur.",
    "Kalabalık davetli listeleri yaygın olduğundan salon kapasitesi ve yemek düzeni erken netleştirilmelidir.",
  ],
  "Güneydoğu Anadolu": [
    "Güneydoğu Anadolu'da davul zurna, halay ve kalabalık davetli listeleri düğünlerin belirgin özellikleridir; kına gecesi çoğu ailede ayrı bir gün olarak kutlanır.",
    "Davetli sayısı yüksek olduğunda salonun kapasitesi, servis hızı ve otopark kararın ilk sırasına çıkar.",
  ],
  "İç Anadolu": [
    "İç Anadolu'da kına gecesi, gelin alma ve davul zurna eşliğinde konvoy pek çok düğünün parçasıdır; bazı ailelerde düğün yemeği ayrı bir gün verilir.",
    "Gelin alma ve konvoy saatleri, salonun başlama saatine ve kuaför programına göre planlanmalıdır.",
  ],
  Ege: [
    "Ege'de zeybek ve köy düğünlerinde kazanlarda pişen keşkek gibi gelenekler bazı yerlerde sürmektedir; açık havada, bahçede ya da köy meydanında yapılan düğünler yaygındır.",
    "Kıyı ilçelerinde yaz aylarında tatilci yoğunluğu otel ve mekân fiyatlarını etkileyebilir; tarih seçerken bunu hesaba katın.",
  ],
  Akdeniz: [
    "Akdeniz'de yaz akşamlarında açık havada yapılan düğünler yaygındır; kına gecesi ve gelin alma birçok ailede korunur.",
    "Turizm sezonunda otel ve sahil mekânlarının takvimi erken dolabilir.",
  ],
  Marmara: [
    "Marmara, farklı yörelerden gelen ailelerin bir arada yaşadığı bir bölgedir; düğün adetleri aileden aileye çok değişir, Trakya tarafında karşılama ve Roman havaları sevilir.",
    "İki ailenin farklı yörelerden geldiği düğünlerde kına, takı ve müzik düzenini erkenden konuşmak sürprizleri önler.",
  ],
};


/* ---------- ipucu havuzları (her sayfada farklı bir alt küme ve sıra) ---------- */

const SALON_MADDE = [
  "Kapasite: oturma düzeninde rahat kaç kişi alıyor, pist ve sahne nerede?",
  "Fiyata neler dahil: menü, içecek, pasta, süsleme, ses-ışık, garson ve servis saati.",
  "Kapora ve iptal: kapora oranı, tarih değişikliği ve iptal şartları sözleşmede yazılı mı?",
  "Saat: düğün kaçta başlayıp kaçta bitmek zorunda, uzatma ücretli mi?",
  "Gelin odası: hazırlık ve kıyafet değişimi için ayrı, aynalı ve klimalı bir oda var mı?",
  "Aynı gün başka düğün: salonda aynı gün ikinci bir düğün yapılıyorsa giriş-çıkış saatleri nasıl ayarlanıyor?",
  "Engelli ve yaşlı misafirler: rampa, asansör ve girişe yakın masa imkânı.",
  "Dışarıdan hizmet: kendi fotoğrafçınızı, pastanızı ya da müzik ekibinizi getirebiliyor musunuz, ek ücret var mı?",
  "Menü tadımı: sözleşmeden önce yemeklerin tadına bakma imkânı sunuluyor mu?",
  "Ses ve ışık: salonun kendi sistemi mi kullanılıyor, DJ ya da orkestra için teknik destek var mı?",
];

const SALON_IPUCU = [
  "Salonu gezerken boş hâlini değil, mümkünse kurulu bir düğün düzenini görmeye çalışın; masa aralıkları ve pist büyüklüğü ancak böyle anlaşılır.",
  "Teklifleri karşılaştırırken kişi başı fiyatın yanında toplam tutarı da yazdırın; servis, içecek ve süsleme kalemleri en büyük farkı yaratır.",
  "Sözleşmeye tarih, saat aralığı, kişi sayısı, menü ve kapora tutarını tek tek yazdırmak, sonradan çıkabilecek anlaşmazlıkları önler.",
  "Davetli sayısının kesinleşme tarihini salonla konuşun; son sayıyı kaç gün önce vermeniz gerektiği, israfı ve ek maliyeti doğrudan etkiler.",
  "Salonun bulunduğu sokağa akşam saatlerinde bir kez gidip trafik ve park durumunu kendiniz görmek, en doğru bilgiyi verir.",
  "Kına ve nişanı da aynı mekânda yapmayı düşünüyorsanız paket fiyat isteyin; birçok mekân birden fazla etkinlik için farklı koşul sunar.",
];

const KUAFOR_IPUCU = [
  "Provaya, düğünde takacağınız duvak, taç ya da tokayla gidin; saç modelinin aksesuarla birlikte nasıl durduğunu ancak böyle görürsünüz.",
  "Gelin makyajında fotoğraf ve video ışığında nasıl göründüğünü anlamak için provadan sonra gün ışığında ve flaşla birkaç kare çekin.",
  "Cilt bakımı ve kaş-kirpik gibi uygulamaları düğünden en az bir hafta önce yaptırmak, olası kızarıklıkların geçmesine zaman tanır.",
  "Düğün sabahı için kuaförde geçecek süreyi saat saat planlayın; fotoğrafçının gelin hazırlığına ne zaman katılacağını da bu plana ekleyin.",
  "Anne, kız kardeş ve nedimelerin de hazırlanacağı durumlarda kuaförün kaç kişilik ekiple geleceğini ve toplam süreyi önceden konuşun.",
  "Gün boyu rötuş için küçük bir çanta hazırlayın: ruj, pudra, toka ve saç spreyi uzun bir gecede işinizi kolaylaştırır.",
];

const GELINLIK_IPUCU = [
  "Satın alma ile kiralama arasında karar verirken yalnızca fiyatı değil, tadilat imkânını ve düğünden sonra gelinliği saklama ya da satma planınızı da düşünün.",
  "Provalara düğünde giyeceğiniz ayakkabı ve iç çamaşırıyla gitmek, boy ve kalıp ayarının doğru yapılmasını sağlar.",
  "Gelinlikçiyle sözleşmede teslim tarihini, prova sayısını ve tadilatın fiyata dahil olup olmadığını yazılı hâle getirin.",
  "Damatlıkta ceket omzunun oturuşu ve pantolon boyu en çok dikkat edilmesi gereken noktalardır; hazır alınsa bile terzi ayarı farkı belirgin biçimde artırır.",
  "Kına ve nişan için ayrı kıyafet düşünüyorsanız, gelinlikle birlikte aynı mağazadan paket teklif istemek bütçeyi rahatlatabilir.",
  "Düğünden önceki son haftada kilo ve ölçü değişebileceği için son provayı düğüne bir-iki hafta kala yapmak idealdir.",
];

const FOTO_IPUCU = [
  "Çekilmesini istediğiniz aile kareleri için bir liste hazırlayıp bir yakınınıza verin; düğün temposunda kimsenin unutulmaması böyle sağlanır.",
  "Fotoğrafçı ile videocunun aynı ekipten olması, gün içinde birbirinin kadrajına girmeden çalışmalarını kolaylaştırır.",
  "Sözleşmede ham dosyaların teslim edilip edilmeyeceğini ve albüm tasarımında kaç revizyon hakkınız olduğunu netleştirin.",
  "Gelin hazırlığı, nikâh, dış çekim ve salon için fotoğrafçının kaç saat çalışacağını ve fazla mesai ücretini önceden sorun.",
  "Dış çekim için seçtiğiniz yerin özel mülk ya da izin gerektiren bir alan olup olmadığını fotoğrafçıyla birlikte kontrol edin.",
  "Düğün günü misafir fotoğraflarını toplamak için bir QR kod ya da paylaşım albümü hazırlamak, profesyonel çekimin göremediği anları da yakalar.",
];

const DIGER_IPUCU = [
  "Davetiyeleri düğünden altı-sekiz hafta önce dağıtmak, uzaktan gelecek misafirlerin yol planı yapmasına zaman tanır.",
  "Müzik ekibi ve gelin arabası yoğun aylarda salonla birlikte ilk ayrılan hizmetlerdendir; tarih kesinleşir kesinleşmez bunları da ayırtın.",
  "Organizasyon firmasıyla çalışacaksanız süsleme, masa düzeni ve kına-nişan gibi ek etkinliklerin aynı pakette olup olmadığını sorun.",
  "Nikâh şekeri ve hediyelik miktarını davetli sayısının biraz üzerinde tutmak, son dakika eklenen misafirler için rahatlık sağlar.",
  "Gelin arabası için güzergâhı, bekleme süresini ve süslemenin fiyata dahil olup olmadığını önceden konuşun.",
  "Tüm firmaların telefon numaralarını ve saatlerini tek bir listede toplayıp düğün günü bir yakınınıza vermek, sizi koordinasyon yükünden kurtarır.",
];

/* ---------- bölümler ---------- */

export function yerelRehber(g: RehberGirdi): YerelRehber {
  const seed = `${g.citySlug}/${g.slug}`;
  const ilce = g.kind === "district";
  const yer = g.name;
  const nufus = ilce ? g.d!.nufus : g.m.nufus;
  const evlenme = ilce ? g.d!.y2025 : g.m.y2025;
  const hiz = ilce ? g.d!.rate : g.m.rate;
  const degisim = ilce ? g.d!.changePct : g.m.changePct;
  const kirsalPay = ilce ? g.d!.beldeKoyPct : g.m.beldeKoyPct;
  const b = boyut(nufus, g.kind);
  const kiyi = kiyiIliMi(g.citySlug);
  const aylar = g.m.topMonths;
  const zirve = ayNo(aylar[0]);
  const zMevsim = mevsim(zirve);
  const iklim = g.region ? IKLIM[g.region] : undefined;
  const ilAdi = ilce ? g.cityName : null;
  const base = ilce ? `/${g.citySlug}/${g.slug}` : `/${g.citySlug}`;
  const bolumler: RehberBolum[] = [];
  const firma = (k: string) => g.firms[k] ?? 0;

  const ilNotu = IL_NOTLARI[g.citySlug];
  const ilceNotu = ilce ? ILCE_NOTLARI[g.citySlug]?.[g.slug] : undefined;

  /* 1. Genel görünüm */
  const p1: string[] = [];
  if (!ilce && ilNotu) p1.push(ilNotu.ozet);
  const boyutCumle: Record<Boyut, string[]> = {
    cokBuyuk: [
      `${yer}, ${fmtInt(nufus)} kişilik nüfusuyla ${ilce ? (g.d!.nufusSira <= 3 ? `${ek(g.cityName, "in")} en kalabalık ilçelerinden biri` : `${ek(g.cityName, "in")} nüfusça ${g.d!.nufusSira}. büyük ilçesi`) : "Türkiye'nin en kalabalık illerinden biri"}; düğün hizmetlerinde seçenek bol, rekabet yüksek.`,
      `${fmtInt(nufus)} nüfuslu ${yer}, ${ilce ? "ilçe ölçeğinde" : "il ölçeğinde"} çok büyük bir düğün pazarı; mekândan fotoğrafçıya her hizmette çok sayıda alternatif bulunur.`,
    ],
    buyuk: [
      `${yer} ${fmtInt(nufus)} kişilik nüfusuyla büyük ${ilce ? "bir ilçe" : "bir il"}; hem kapalı salon hem açık hava seçenekleri arasında karşılaştırma yapmak mümkün.`,
      `${fmtInt(nufus)} nüfusa sahip ${yer}, ${ilce ? "ilçede" : "ilde"} düğün hizmetlerinin geniş bir yelpazede sunulduğu yerlerden.`,
    ],
    orta: [
      `${yer} ${fmtInt(nufus)} kişilik nüfusuyla orta ölçekli ${ilce ? "bir ilçe" : "bir il"}; temel düğün hizmetlerinin çoğu yerelde bulunurken bazı uzmanlık hizmetleri ${ilce ? "il merkezinden" : "komşu büyük şehirlerden"} gelebilir.`,
      `Yaklaşık ${fmtInt(nufus)} kişinin yaşadığı ${yer}, düğün hazırlığında yerel firmalarla ${ilce ? "il merkezindeki" : "büyük şehirlerdeki"} firmaları birlikte değerlendirmenin mantıklı olduğu bir ölçekte.`,
    ],
    kucuk: [
      `${yer}, ${fmtInt(nufus)} kişilik nüfusuyla görece küçük ${ilce ? "bir ilçe" : "bir il"}; düğün planında yerel salonlar kadar ${ilce ? `${ek(g.cityName, "in")} merkezindeki` : "komşu illerdeki"} firmalar da hesaba katılmalı.`,
      `${fmtInt(nufus)} nüfuslu ${yer} için düğün hazırlığı çoğu zaman yerel imkânlarla ${ilce ? "il merkezindeki" : "çevre illerdeki"} hizmetlerin birleşimiyle yapılır.`,
    ],
    cokKucuk: [
      `${yer} ${fmtInt(nufus)} kişilik nüfusuyla küçük ${ilce ? "bir ilçe" : "bir il"}; burada düğünler çoğunlukla tanıdıklar arasında, aile ve komşu desteğiyle yapılır ve birçok hizmet ${ilce ? "il merkezinden" : "çevre illerden"} sağlanır.`,
      `Yaklaşık ${fmtInt(nufus)} kişinin yaşadığı ${yer}, düğün hizmetlerinin bir kısmının ${ilce ? "il merkezinden ya da komşu ilçelerden" : "çevre illerden"} geldiği küçük ${ilce ? "bir ilçe" : "bir il"}.`,
    ],
  };
  p1.push(sec(seed, "boyut", [
    ...boyutCumle[b],
    `${yer} (${fmtInt(nufus)} nüfus) için düğün planlamak, ${b === "cokBuyuk" || b === "buyuk" ? "bol seçenek arasından doğru olanı bulmak" : b === "orta" ? "yerel imkânlarla dışarıdan gelecek hizmetleri dengelemek" : "sınırlı seçenekleri erkenden ayırtmak"} anlamına geliyor.`,
  ]));

  const kiyas = ilce ? g.d!.cityRate : g.m.trRate;
  const kiyasAdi = ilce ? g.cityName : "Türkiye";
  const fark = hiz - kiyas;
  let hizCumle = `TÜİK verilerine göre ${TUIK_YIL} yılında ${yer} için ${fmtInt(evlenme)} evlenme kaydedildi; bu, bin kişi başına ${fmtDec(hiz)} evlenme demek (${kiyasAdi}: ${fmtDec(kiyas)}).`;
  if (fark >= 1) hizCumle += sec(seed, "hiz+", [
    ` Nüfusuna oranla ${kiyasAdi} ortalamasının belirgin biçimde üzerinde düğün yapılıyor; yoğun aylarda iyi tarihler hızla dolar.`,
    ` Evlenme oranının ${kiyasAdi} ortalamasından yüksek olması, salon ve fotoğrafçı takviminin erken dolduğu anlamına gelir.`,
    ` Bu oran, ${yer} için düğün sezonunda talebin yüksek olduğunu ve iyi tarihlerin erken kapıldığını gösteriyor.`,
  ]);
  else if (fark <= -1) hizCumle += sec(seed, "hiz-", [
    ` Evlenme oranı ${kiyasAdi} ortalamasının altında; bu, bazı çiftlerin düğünü memleketlerinde ya da başka bir şehirde yaptığını da gösterebilir.`,
    ` Nüfusuna göre evlenme oranı ${kiyasAdi} ortalamasından düşük; nikâh ve düğün yerini seçerken ailelerin yaşadığı şehirler de hesaba katılabilir.`,
    ` Nüfusa göre daha az evlenme kaydı olması, burada yaşayan bazı çiftlerin nikâhı ailelerinin bulunduğu başka bir şehirde kıydığını düşündürebilir.`,
  ]);
  else hizCumle += ` Evlenme oranı ${kiyasAdi} ortalamasına yakın.`;
  p1.push(hizCumle);

  if (degisim !== null && Math.abs(degisim) >= 3) {
    p1.push(degisim > 0
      ? `Evlenme sayısı bir önceki yıla göre %${fmtDec(degisim)} arttı; talebin arttığı dönemlerde erken rezervasyon daha da önemli hâle gelir.`
      : `Evlenme sayısı bir önceki yıla göre %${fmtDec(-degisim)} azaldı; bu, özellikle yoğun aylar dışında firmalarla pazarlık payının arttığı bir dönem olabilir.`);
  }
  if (ilce) {
    p1.push(`${yer}, ${ek(g.cityName, "in")} ${g.d!.districtsInCity} ilçesi arasında evlenme sayısında ${g.d!.rankInCity}. sırada ve ildeki evlenmelerin %${fmtDec(g.d!.sharePct)} kadarı burada kayda geçiyor.`);
  } else {
    p1.push(`${g.cityName}, ${g.ilceSayisi} ilçesiyle Türkiye'de evlenme sayısında ${g.m.rankOf} il arasında ${g.m.rank}. sırada.`);
  }
  if (kirsalPay >= 15) {
    p1.push(sec(seed, "kirsal", [
      `Nüfusun %${fmtDec(kirsalPay)} kadarı belde ve köylerde yaşıyor; bu yüzden köy ve belde düğünleri, düğün evinde ya da açık alanda kurulan çadırlarda yapılan kutlamalar burada önemli yer tutar.`,
      `Belde ve köylerde yaşayanların payı %${fmtDec(kirsalPay)}; salon düğünlerinin yanında köyde, bahçede ya da çadırda yapılan düğünler de yaygın bir seçenek.`,
    `${ek(yer, "in")} nüfusunun %${fmtDec(kirsalPay)} kadarı belde ve köylerde; bu yüzden düğün evinde, köy meydanında ya da bahçede kurulan çadırlarda yapılan düğünler de sık görülür.`,
  ]));
  }
  bolumler.push({ id: "genel", baslik: `${yer} için düğün planlarken bilmeniz gerekenler`, paragraflar: p1 });

  /* 2. Tarih ve sezon */
  const p2: string[] = [];
  p2.push(sec(seed, "ay", [
    `${ek(g.cityName, "de")} düğünlerin en çok yapıldığı aylar sırasıyla ${aylar.join(", ")} (TÜİK, ${TUIK_YIL}). Bu aylarda hafta sonu tarihleri, özellikle cumartesi akşamları, ilk dolan günlerdir.`,
    `TÜİK'in ${TUIK_YIL} verisine göre ${g.cityName} ilinde en yoğun düğün ayları ${aylar[0]}, ${aylar[1]} ve ${aylar[2]}. Bu dönemde salon, fotoğrafçı ve kuaför takvimleri aylar öncesinden dolar.`,
  ]));
  const iklimMetni = iklim ? sec(seed, "iklim", zMevsim === "kis" ? [iklim.kis, iklim.kis2 ?? iklim.kis] : [iklim.yaz, iklim.yaz2 ?? iklim.yaz]) : null;
  if (iklimMetni) p2.push(iklimMetni);
  if (zMevsim === "yaz") p2.push(sec(seed, "sz", [`${aylar[0]} için hedeflediğiniz bir hafta sonu tarihi varsa salon görüşmelerini ${ay(zirve - 11)} ile ${ay(zirve - 9)} arasında başlatmak iyi bir kuraldır; yaz düğünlerinde fotoğrafçı ve müzik ekipleri de aynı hızla dolar. Hafta içi ya da yoğunluk dışı aylar fiyatta pazarlık payı bırakır.`, `Yoğun sezon yaz aylarına denk geldiği için ${aylar[0]} ayında hedeflediğiniz bir düğün için salon araştırmasına bir önceki yılın ${ay(zirve - 11)}–${ay(zirve - 9)} aralığında başlamak, tercih ettiğiniz tarihi alma şansını artırır. Yoğunluk dışındaki aylar ve hafta içi günler hem seçenek hem fiyat açısından daha esnektir.`]));
  else if (zMevsim === "sonbahar") p2.push(`Sonbaharın ilk aylarında yoğunlaşan düğün takvimi, yaz sıcağından kaçınmak isteyen çiftler için avantajlı; ancak ${aylar[0]} tarihleri için salon ve fotoğrafçıyla ${ay(zirve - 10)}–${ay(zirve - 8)} aylarında anlaşmak gerekir.`);
  else if (zMevsim === "ilkbahar") p2.push(`İlkbahar yoğunluğu nedeniyle ${aylar[0]} düğünleri için hazırlığa bir önceki yılın ${ay(zirve - 10)} ayında başlamak, gelinlik provaları ve davetiye baskısı için yeterli zaman bırakır.`);
  else p2.push(`Kış aylarının öne çıkması, düğünlerin büyük ölçüde kapalı salonlarda yapıldığını gösterir; ${aylar[0]} tarihleri için salon ve yemek anlaşmasını ${ay(zirve - 8)} ayına kadar tamamlamak iyi bir hedeftir.`);
  if (g.m.ageFemale && g.m.ageMale) p2.push(sec(seed, "yas", [
    `${ek(g.cityName, "de")} ortalama ilk evlenme yaşı kadınlarda ${fmtDec(g.m.ageFemale)}, erkeklerde ${fmtDec(g.m.ageMale)} (Türkiye: ${fmtDec(g.m.trAgeFemale)} / ${fmtDec(g.m.trAgeMale)}).`,
    `TÜİK'e göre ${g.cityName} ilinde kadınlar ortalama ${fmtDec(g.m.ageFemale)}, erkekler ${fmtDec(g.m.ageMale)} yaşında ilk kez evleniyor; Türkiye geneli için bu yaşlar ${fmtDec(g.m.trAgeFemale)} ve ${fmtDec(g.m.trAgeMale)}.`,
    `İlk evlilikte ortalama yaş ${ek(g.cityName, "de")} ${fmtDec(g.m.ageFemale)} (kadın) ve ${fmtDec(g.m.ageMale)} (erkek); ${g.m.ageFemale < g.m.trAgeFemale ? "kadınlarda Türkiye ortalamasının altında" : "kadınlarda Türkiye ortalamasının üzerinde"}.`,
  ]));
  bolumler.push({ id: "sezon", baslik: `${ek(yer, "de")} düğün ne zaman yapılır?`, paragraflar: p2 });

  /* 3. Düğün salonu ve mekân */
  const p3: string[] = [firmaCumlesi(seed, yer, firma("dugun-mekanlari"), "düğün mekânı", ilAdi, 0)];
  const fs = fiyatCumlesi(g.prices.salon, "düğün salonu");
  if (fs) p3.push(fs);
  if (b === "cokBuyuk" || b === "buyuk") p3.push(sec(seed, "salon-b", [
    `Seçenek çok olduğu için önce davetli sayısını ve bütçeyi netleştirip salonları buna göre elemek zaman kazandırır. Kalabalık bölgelerde misafirlerin ulaşımı ve otopark kapasitesi, salonun kendisi kadar önemlidir; toplu taşımaya yakınlığı ve düğün çıkışındaki trafik durumunu mutlaka sorun.`,
    `Büyük ölçekli bir yerde salonlar arasındaki fark çoğunlukla menüde, ses-ışık düzeninde ve otoparkta ortaya çıkar. Hafta içi ya da gündüz düğünleri için farklı fiyat uygulayan mekânlar olabileceğinden tarihte esnekseniz bunu teklif aşamasında sorun.`,
    `Çok sayıda mekân arasında seçim yaparken önce üç-dört salonla sınırlı bir kısa liste oluşturun ve hepsinden aynı tarih, aynı kişi sayısı ve aynı menü için yazılı teklif isteyin; ancak böyle gerçek bir karşılaştırma yapılabilir.`,
  ]));
  else p3.push(sec(seed, "salon-k", [
    `Yerel salon sayısı sınırlı olduğunda istediğiniz tarihi kaçırmamak için mekânı ilk iş olarak ayırmak gerekir. Salonun mutfağı yoksa dışarıdan yemek (catering) getirilip getirilemeyeceğini, masa-sandalye ve süslemenin fiyata dahil olup olmadığını sorun.`,
    `Seçeneklerin az olduğu yerlerde aileler çoğu zaman düğün salonu, belediye tesisi, düğün evi ya da açık alan arasında karar verir. Hangisini seçerseniz seçin; kapasite, ses sistemi, elektrik ve tuvalet imkânı gibi temel konuları yerinde görerek kontrol edin.`,
    `Az sayıda salonun bulunduğu yerlerde aynı salon hafta sonu birden fazla düğün alabilir; tarihinizi kesinleştirdiğinizde salonun o gün başka bir etkinliği olup olmadığını ve süslemenin ne zaman yapılacağını sorun.`,
  ]));
  if (kirsalPay >= 15) p3.push(sec(seed, "koy", [`Köy ya da bahçe düğünü planlıyorsanız çadır, masa-sandalye, jeneratör, ses sistemi ve aydınlatmanın ayrı ayrı kiralanması gerekir; misafirler için ulaşım servisi ve park alanı da ayrıca düşünülmelidir.`, `Köyde ya da düğün evinde yapılacak bir kutlamada salonun sağladığı her şeyi ayrıca düşünmek gerekir: çadır, aydınlatma, elektrik, ses, masa-sandalye, mutfak ve misafir ulaşımı.`]));
  if (kiyi) p3.push(sec(seed, "kiyi", [
    `${g.cityName} bir kıyı ili olduğundan sahil, otel bahçesi ya da tekne gibi deniz manzaralı seçenekler de değerlendirilebilir; kıyıda akşam rüzgârı ve nem, süsleme ve ses düzenini doğrudan etkiler.`,
    `Denize kıyısı olan ${g.cityName} ilinde sahil ve otel düğünleri popülerdir; bu mekânlarda gün batımı saati, rüzgâr ve yaz sezonundaki turist yoğunluğu planı doğrudan etkiler.`,
  ]));
  p3.push(...secN(seed, "salon-ip", SALON_IPUCU, 2));
  if (iklim) p3.push(sec(seed, "acik", [`Açık hava düğünü düşünüyorsanız, ${iklim.acikHava} kapalı ya da çadırlı bir yedek alanın sözleşmede yazılı olmasını isteyin.`, `Kır ya da bahçe düğünlerinde, ${iklim.acikHava} hava bozarsa düğünün nereye taşınacağını mekânla önceden kararlaştırın.`]));
  bolumler.push({
    id: "salon",
    baslik: `${ek(yer, "de")} düğün salonu seçerken dikkat edilmesi gerekenler`,
    paragraflar: p3,
    maddeler: [
      ...secN(seed, "salon-m", SALON_MADDE, 5),
      `Ulaşım: otopark kapasitesi${b === "cokBuyuk" || b === "buyuk" ? ", toplu taşımaya yakınlık ve trafik" : ", köylerden ve çevre ilçelerden gelecek misafirler için yol"}.`,
    ],
    baglantilar: [
      { label: `${yer} düğün salonları`, href: `${base}/dugun-salonlari` },
      { label: `${yer} kır düğünü mekânları`, href: `${base}/kir-dugunu` },
      { label: `${yer} kına salonları`, href: `${base}/kina-salonu` },
    ],
  });

  /* 4. Kuaför ve gelin makyajı */
  const p4: string[] = [firmaCumlesi(seed, yer, firma("guzellik-ve-bakim"), "kuaför ve güzellik", ilAdi, 1)];
  const fk = fiyatCumlesi(g.prices.kuafor, "kuaför ve makyaj");
  if (fk) p4.push(fk);
  p4.push(sec(seed, "kuafor", [
    `Gelin saçı ve makyajı için en az bir prova yapmak, düğün günü sürprizleri önler. ${aylar[0]} gibi yoğun aylarda iyi kuaförlerin aynı gün birden çok gelini olabileceğinden, size ayrılan saatin ve kaç kişilik ekip geleceğinin net yazılmasını isteyin.`,
    `Kuaför seçerken önceki gelinlerin fotoğraflarına, kullanılan ürünlere ve provanın fiyata dahil olup olmadığına bakın. Yoğun sezonda (${aylar.slice(0, 2).join(", ")}) sabah saatleri ilk dolan randevulardır.`,
    `Gelin kuaförü seçiminde en önemli ölçüt, sizin saç tipinize ve tarzınıza benzeyen gelinlerdeki sonuçlardır. ${aylar[0]} gibi yoğun aylarda provaya da geç kalmamak için randevuyu birkaç ay önceden alın.`,
  ]));
  p4.push(...secN(seed, "kuafor-ip", KUAFOR_IPUCU, 2));
  if (b === "kucuk" || b === "cokKucuk" || kirsalPay >= 15) p4.push(`Kuaförün eve ya da köye gelmesini istiyorsanız yol ücretini, kaç saat önce yola çıkacağını ve anne, kardeş gibi yakınların hazırlığının da dahil olup olmadığını önceden konuşun.`);
  if (g.region === "Akdeniz" || g.region === "Marmara" || g.region === "Karadeniz") p4.push(sec(seed, "nem", [`Bölgedeki nem saçın formunu ve makyajın kalıcılığını etkiler; provada neme dayanıklı ürün ve sabitleme yöntemini mutlaka deneyin.`, `Nemli havada dalgalı saç modelleri çabuk açılabilir; ${g.region} düğünlerinde topuz ya da yarı toplu modeller gece boyunca daha iyi korunur.`]));
  else if (g.region === "Doğu Anadolu" || g.region === "İç Anadolu") p4.push(sec(seed, "kuru", [`Kuru ve soğuk havalarda cildin düğünden önceki haftalarda nemlendirilmesi, makyajın daha pürüzsüz durmasını sağlar; provayı düğüne yakın bir tarihte yapmak bu yüzden önemlidir.`, `Kuru iklimde cilt çabuk gerilir; düğünden önceki haftalarda düzenli nemlendirme ve bol su, makyajın pul pul olmasını önler.`]));
  bolumler.push({
    id: "kuafor",
    baslik: `${yer} kuaför ve gelin makyajı`,
    paragraflar: p4,
    baglantilar: [
      { label: `${yer} kuaförleri`, href: `${base}/kuafor` },
      { label: `${yer} gelin makyajı`, href: `${base}/makyaj` },
    ],
  });

  /* 5. Gelinlik ve damatlık */
  const p5: string[] = [firmaCumlesi(seed, yer, firma("gelinlik-ve-damatlik"), "gelinlik ve damatlık", ilAdi, 2)];
  const fg = fiyatCumlesi(g.prices.gelinlik, "gelinlik");
  if (fg) p5.push(fg);
  p5.push(sec(seed, "gel-z", [
    `${aylar[0]} ayında yapılacak bir düğün için gelinlik araştırmasına ${ay(zirve - 8)}–${ay(zirve - 6)} döneminde başlamak; diktirme ya da tadilat için gereken provalara zaman bırakır. Kiralık gelinlikte de yoğun sezonda modeller önceden ayrıldığı için erken davranmak gerekir.`,
    `Gelinlik için ideal başlangıç, düğünden altı-sekiz ay öncesidir; ${aylar[0]} düğünü için bu ${ay(zirve - 8)} ile ${ay(zirve - 6)} arası demek. Diktirilecek modellerde bu süre daha da uzun tutulmalıdır.`,
    `${ek(g.cityName, "de")} düğünlerin yoğunlaştığı ${aylar[0]} ayı için gelinlikçiler ${ay(zirve - 6)} civarında dolmaya başlar; seçimi ${ay(zirve - 8)} gibi yapmak hem model hem prova takvimi açısından rahatlatır.`,
  ]));
  if (zMevsim === "ilkbahar" || zMevsim === "sonbahar") p5.push(sec(seed, "gel-gecis", [
    `${aylar[0]} gibi ${zMevsim === "ilkbahar" ? "ilkbahar" : "sonbahar"} aylarında gündüz ılık, akşam serin olabilir; tül ve dantel gibi hafif kumaşlarla birlikte akşam için ince bir bolero ya da şal iyi bir denge kurar.`,
    `Geçiş mevsiminde yapılan düğünlerde hava gün içinde değişebilir; gelinlikte orta ağırlıkta kumaşlar, damatlıkta dört mevsim kullanılabilen yün karışımları en rahat seçeneklerdir.`,
    `${zMevsim === "ilkbahar" ? "Bahar" : "Sonbahar"} düğünlerinde ne çok kalın ne çok ince bir kumaş seçmek gerekir; dış çekim için yanınızda hafif bir üst bulundurmak akşam serinliğinde işinizi kolaylaştırır.`,
  ]));
  else if (zMevsim === "yaz") p5.push(sec(seed, "gel-yaz", [
    `Düğünler ağırlıklı olarak sıcak aylarda yapıldığından hafif kumaşlar, astarı nefes alan modeller ve uzun gecede rahat edeceğiniz bir kesim tercih edilebilir. Damatlıkta da keten karışımlı ya da tek astarlı ceketler yaz için rahattır.`,
    `Yaz düğünlerinde ağır taşlı ve çok katlı gelinlikler uzun saatler boyunca yorabilir; ikinci bir hafif elbise ya da sökülebilir etek iyi bir çözümdür.`,
    `${aylar[0]} sıcağında uzun bir gece geçireceğinizi düşünerek kumaşın ağırlığını ve kolların rahatlığını önemseyin; damatta da açık tonlar ve nefes alan kumaşlar yaz düğünlerine daha uygundur.`,
  ]));
  else p5.push(sec(seed, "gel-kis", [
    `Serin aylarda saten, kadife detaylı ya da uzun kollu gelinlikler, bolero veya pelerinle birlikte düşünülebilir. Dış çekimler için kalın bir kap ya da şal, fotoğraflarda da şık durur.`,
    `Hava soğukken gelinliğin altına ince termal katman, damatlıkta yün karışımlı kumaş tercih etmek; özellikle konvoy ve dış çekim sırasında rahat ettirir.`,
    `Soğuk aylarda yapılan düğünlerde gelinlik seçerken salonla dış mekân arasındaki geçişleri düşünün; uzun kollu bir model ya da şık bir etol hem fotoğraflarda hem konvoyda iş görür.`,
  ]));
  p5.push(...secN(seed, "gel-ip", GELINLIK_IPUCU, 2));
  if (b === "kucuk" || b === "cokKucuk") p5.push(`Yerel gelinlikçi seçeneği az ise ${ilce ? `${ek(g.cityName, "in")} merkezindeki` : "çevre illerdeki"} mağazalarda deneme yapıp provalar için kaç kez gelmeniz gerektiğini baştan planlayın.`);
  bolumler.push({
    id: "gelinlik",
    baslik: `${yer} gelinlik ve damatlık rehberi`,
    paragraflar: p5,
    baglantilar: [
      { label: `${yer} gelinlik`, href: `${base}/gelinlik` },
      { label: `${yer} damatlık`, href: `${base}/damatlik` },
    ],
  });

  /* 6. Fotoğraf ve video */
  const p6: string[] = [firmaCumlesi(seed, yer, firma("fotograf-ve-video"), "fotoğraf ve video", ilAdi, 3)];
  const ff = fiyatCumlesi(g.prices.fotograf, "fotoğrafçı");
  if (ff) p6.push(ff);
  p6.push(sec(seed, "foto", [
    `Fotoğrafçıyla anlaşırken teslim süresini, albüm ve dijital dosya sayısını, drone ya da ikinci kamera gibi eklerin fiyata dahil olup olmadığını yazılı olarak netleştirin.`,
    `Fotoğrafçı seçmeden önce yalnızca seçilmiş kareleri değil, tam bir düğünün galerisini görmek isteyin; ışığın zor olduğu salon karelerindeki başarı, ustalığı en iyi gösteren şeydir.`,
    `Fotoğrafçıyla yapacağınız ön görüşmede düğün gününün akışını birlikte çıkarın; nikâh, dış çekim ve salon girişi arasında yolda geçecek süreler planın en çok aksayan kısmıdır.`,
  ]));
  p6.push(zMevsim === "ilkbahar" || zMevsim === "sonbahar"
    ? sec(seed, "foto-g", [
        `${aylar[0]} ayında ışık yumuşaktır ve doğa ${zMevsim === "ilkbahar" ? "yeşil ve çiçekli" : "sıcak sonbahar renklerinde"}; dış çekim için gün batımından önceki iki saat en verimli zamandır.`,
        `${zMevsim === "ilkbahar" ? "İlkbahar" : "Sonbahar"} aylarında dış çekim için hava çoğu zaman elverişlidir, ancak ani yağmura karşı fotoğrafçıyla bir yedek kapalı mekân belirlemek iyi olur.`,
      ])
    : zMevsim === "yaz"
    ? sec(seed, "foto-m", [`Yaz aylarında dış çekim için öğle güneşi sert gölgeler bırakır; gün batımından önceki bir-iki saat hem serin hem de ışık açısından en uygun zamandır.`, `Sıcak aylarda dış çekimi gün batımına yakın saatlere almak hem gelin-damadın terlemesini önler hem de daha yumuşak bir ışık sağlar.`, `${aylar[0]} gibi sıcak bir ayda çekim planlarken öğle saatlerinden kaçının; sabah erken ya da akşamüstü ışığı fotoğraflara çok daha iyi yansır.`])
    : sec(seed, "foto-m", [`Serin aylarda günler kısa olduğundan dış çekimi öğleden sonranın erken saatlerine planlamak, salon girişine yetişmeyi de kolaylaştırır.`, `Günlerin kısaldığı dönemde ışık erken kaybolur; dış çekimi öğle ile ikindi arasına sığdırmak ve yedek bir kapalı çekim yeri belirlemek iyi olur.`])); 
  p6.push(...secN(seed, "foto-ip", FOTO_IPUCU, 2));
  if (kiyi) p6.push(`${g.cityName} kıyılarında sahil çekimi de sevilen bir seçenek; rüzgârlı havada duvak ve saç için yedek tokalar ve fotoğrafçının asistanı işinizi kolaylaştırır.`);
  else if (kirsalPay >= 15 || b === "kucuk" || b === "cokKucuk") p6.push(`Doğa, bağ-bahçe ve köy manzaraları dış çekim için güzel bir fon olabilir; özel arazilerde çekim yapmadan önce izin almayı unutmayın.`);
  bolumler.push({
    id: "fotograf",
    baslik: `${yer} düğün fotoğrafçısı seçimi`,
    paragraflar: p6,
    baglantilar: [{ label: `${yer} fotoğraf ve video ekipleri`, href: `${base}/fotograf-ve-video` }],
  });

  /* 6b. Dış çekim yerleri: elle yazılmış yerel notlar */
  if (ilNotu) {
    const izin = sec(seed, "izin", [
      "Müze, ören yeri, park ve koruma alanlarında gelin-damat çekimi izne ya da ücrete bağlı olabilir; gitmeden önce ilgili kurumu arayın.",
      "Ören yerleri, belediye parkları ve özel bahçelerde düğün çekimi için kurallar değişebilir. Fotoğrafçınızdan izin konusunu önceden netleştirmesini isteyin.",
      "Çekim günü sürpriz yaşamamak için seçtiğiniz yerin açık olduğunu, çekime izin verdiğini ve aracın nereye kadar yaklaşabildiğini birkaç gün önce öğrenin.",
    ]);
    if (ilce) {
      const yakin = secN(seed, "ilyer", ilNotu.yerler, 2).map(([ad, not]) => `${ad} (${not})`);
      bolumler.push({
        id: "cekim",
        baslik: `${ek(yer, "de")} dış çekim için nereye gidilir?`,
        paragraflar: [...(ilceNotu ? [ilceNotu] : []), `${ek(g.cityName, "in")} genelinde bilinen çekim yerleri arasında ${yakin.join(" ile ")} var. ${ek(yer, "den")} çıkış saatinizi yol süresine göre ayarlayın.`, izin],
        baglantilar: [{ label: `${g.cityName} dış çekim yerleri`, href: `/${g.citySlug}#rehber-cekim` }],
      });
    } else {
      bolumler.push({
        id: "cekim",
        baslik: `${ek(yer, "de")} düğün fotoğrafı için en güzel yerler`,
        paragraflar: [izin],
        maddeler: ilNotu.yerler.map(([ad, not]) => `${ad}: ${not}.`),
      });
    }
  }

  /* 7. Gelenekler */
  if (g.region && GELENEK[g.region]) {
    const gl = GELENEK[g.region];
    bolumler.push({
      id: "gelenek",
      baslik: `${g.region} düğün gelenekleri ve ${yer}`,
      paragraflar: [
        sec(seed, "gelenek", [gl[0], `${gl[0]} ${gl[1]}`]),
        sec(seed, "adet", [
          `Adetler bölgeden bölgeye, hatta köyden köye değişir. ${ek(yer, "de")} kına, gelin alma, takı merasimi ve düğün yemeği gibi konularda iki ailenin büyükleriyle erkenden konuşmak, programın ve bütçenin doğru kurulmasını sağlar.`,
          `Her ailenin adeti farklıdır; kınanın hangi gün yapılacağı, takı merasiminin nasıl yürüyeceği ve düğün yemeğini kimin vereceği gibi konuları ${yer} özelinde aile büyükleriyle baştan netleştirmek en sağlıklısıdır.`,
          `Bu genel çerçeve her ailede aynı uygulanmaz. ${yer} için düğün programını hazırlarken iki tarafın büyüklerinin beklentilerini dinlemek, kına ve takı gibi adetlerin sırasını ve bütçesini doğru kurmanızı sağlar.`,
        ]),
      ],
      baglantilar: [
        { label: `${g.cityName} düğün adetleri ve yemekleri`, href: `/${g.citySlug}/dugun-adetleri` },
        { label: `${yer} kına organizasyonu`, href: `${base}/kina-organizasyonu` },
        { label: `${yer} müzik ve orkestra`, href: `${base}/muzik-ve-orkestra` },
      ],
    });
  }

  /* 8. Diğer hizmetler */
  const digerler: [string, string, string][] = [
    ["organizasyon-hizmetleri", "organizasyon", "organizasyon"],
    ["muzik-ve-eglence", "müzik ve eğlence", "muzik-ve-orkestra"],
    ["davetiye-ve-ikram", "davetiye ve ikram", "davetiye"],
    ["ulasim-ve-transfer", "gelin arabası ve ulaşım", "gelin-arabasi"],
    ["kuyumcu-ve-taki", "kuyumcu ve takı", "alyans"],
  ];
  const dolu = digerler.filter(([k]) => firma(k) > 0);
  bolumler.push({
    id: "diger",
    baslik: `${yer} için diğer düğün hizmetleri`,
    paragraflar: [
      dolu.length
        ? `${yer} için DüğünOS'ta ${dolu.map(([k, ad]) => `${firma(k)} ${ad}`).join(", ")} işletmesi doğrulanmış olarak yer alıyor. Teklif isteyerek fiyatları ve müsaitliği tek ekrandan karşılaştırabilirsiniz.`
        : sec(seed, "dig0", [`${yer} için organizasyon, müzik, davetiye ve ulaşım işletmelerinin doğrulamaları sürüyor. ${ilAdi ? `${ilAdi} genelindeki işletmelere göz atabilir` : "Kategori sayfalarından işletmeleri takip edebilir"}, ücretsiz planlama araçlarıyla hazırlığa şimdiden başlayabilirsiniz.`, `Organizasyon, müzik, davetiye ve gelin arabası gibi hizmetlerde ${yer} için doğrulanan işletmeler eklendikçe burada listelenecek. O zamana kadar ${ilAdi ? `${ek(ilAdi, "in")} genelindeki` : "kategori sayfalarındaki"} firmalardan teklif isteyebilirsiniz.`]),
      ...secN(seed, "diger-ip", DIGER_IPUCU, 2),
    ],
    baglantilar: digerler.map(([, ad, slug]) => ({ label: `${yer} ${ad}`, href: `${base}/${slug}` })),
  });

  /* 9. İlçe: il içindeki alternatifler / İl: öne çıkan ilçeler */
  const alt = g.digerIlceler.slice(0, 5);
  if (alt.length) {
    bolumler.push({
      id: "cevre",
      baslik: ilce ? `${ek(g.cityName, "in")} diğer ilçelerinde düğün` : `${ek(g.cityName, "in")} ilçelerinde düğün`,
      paragraflar: [
        ilce
          ? `${sec(seed, "cv", [`${yer} dışında da seçenek arıyorsanız`, `Mekân ve firma seçeneğini genişletmek isterseniz`, `Komşu ilçelerdeki imkânlara da bakmak isteyenler için:`])} ${ek(g.cityName, "de")} evlenme sayısının en yüksek olduğu ${alt.map((x) => `${x.name} (${fmtInt(x.n)})`).join(", ")} ilçelerinde mekân ve hizmet çeşitliliği daha fazladır (TÜİK, ${TUIK_YIL}).`
          : `${ek(g.cityName, "de")} evlenmelerin en çok kaydedildiği ilçeler ${alt.map((x) => `${x.name} (${fmtInt(x.n)})`).join(", ")} (TÜİK, ${TUIK_YIL}). Her ilçenin sayfasında o ilçeye özel nüfus, evlenme ve işletme bilgileri bulunuyor.`,
      ],
      baglantilar: alt.map((x) => ({ label: `${x.name} düğün hizmetleri`, href: `/${g.citySlug}/${x.slug}` })),
    });
  }

  /* 10. Takvim (ilin zirve ayına göre) */
  const once = (x: number) => zirve - x <= 0;
  const ara = (a: number, b?: number) => {
    if (b === undefined) return `${ay(zirve - a)}${once(a) ? " (bir önceki yıl)" : ""}`;
    if (once(a) && once(b)) return `${ay(zirve - a)}–${ay(zirve - b)} (bir önceki yıl)`;
    if (once(a)) return `${ay(zirve - a)} (bir önceki yıl)–${ay(zirve - b)}`;
    return `${ay(zirve - a)}–${ay(zirve - b)}`;
  };
  bolumler.push({
    id: "takvim",
    baslik: `${aylar[0]} düğünü için hazırlık takvimi`,
    paragraflar: [sec(seed, "t0", [`${ek(g.cityName, "in")} en yoğun düğün ayı ${aylar[0]}. Bu ayda düğün yapacak bir çift için örnek bir takvim:`, `${yer} için ${aylar[0]} ayında bir düğün planlıyorsanız hazırlığı şöyle dağıtabilirsiniz:`, `TÜİK verisine göre ${ek(g.cityName, "de")} en çok düğün ${aylar[0]} ayında yapılıyor. Bu aya göre örnek hazırlık takvimi:`])],
    maddeler: [
      sec(seed, "t1", [`${ara(12, 10)}: Bütçe, davetli sayısı ve tarih; salon ve nikâh yeri.`, `${ara(12, 10)}: Tarihi ve bütçeyi belirleyin, salonu ve nikâh yerini ayırtın.`, `${ara(12, 10)}: Davetli listesinin taslağı, bütçe ve salon kararı.`]),
      sec(seed, "t2", [`${ara(9, 7)}: Fotoğrafçı, müzik ekibi, organizasyon; gelinlik ve damatlık araştırması.`, `${ara(9, 7)}: Fotoğrafçı ve müzik ekibiyle anlaşma, gelinlik ve damatlık için mağaza ziyaretleri.`, `${ara(9, 7)}: Organizasyon, fotoğraf-video ve müzik; gelinlik seçimine başlama.`]),
      sec(seed, "t3", [`${ara(6, 4)}: Gelinlik provaları, kuaför provası, davetiye tasarımı, nikâh şekeri.`, `${ara(6, 4)}: Davetiye ve nikâh şekeri siparişi, ilk gelinlik provası, kuaför seçimi.`, `${ara(6, 4)}: Kuaför ve makyaj provası, davetiye tasarımı, gelin arabası.`]),
      sec(seed, "t4", [`${ara(3, 2)}: Nikâh başvurusu (evlilik dosyası 6 ay geçerlidir), davetiye dağıtımı, kına ve nişan programı.`, `${ara(3, 2)}: Belediyeye ya da müftülüğe nikâh başvurusu, davetiyelerin dağıtımı, kına gecesinin planı.`, `${ara(3, 2)}: Evlilik dosyasının hazırlanması ve nikâh günü randevusu, davetiye dağıtımı.`]),
      sec(seed, "t5", [`${ara(1)}: Son provalar, oturma planı, firmalara saat ve adres teyidi.`, `${ara(1)}: Masa ve oturma planı, son gelinlik provası, tüm firmalarla saat teyidi.`, `${ara(1)}: Kesin davetli sayısını salona bildirme, son provalar ve düğün günü akışı.`]),
    ],
  });

  /* SSS */
  const sss: Faq[] = [];
  const salonFiyat = fiyatCumlesi(g.prices.salon, "düğün salonu");
  sss.push({
    s: `${ek(yer, "de")} düğün salonu fiyatları ne kadar?`,
    c: salonFiyat ?? sec(seed, "sss-f", [
      `${yer} için henüz en az üç işletmenin fiyat girdiği bir aralık oluşmadı. Salon fiyatlarını en çok tarih (yoğun ay ve hafta sonu), davetli sayısı, menü ve içecek seçimi ile süsleme ve ses-ışığın pakete dahil olup olmadığı belirler. En doğru bilgi için birkaç salondan aynı tarih ve kişi sayısıyla teklif isteyin.`,
      `DüğünOS'ta ${yer} için yeterli sayıda salon fiyat girmediğinden bir aralık göstermiyoruz. Fiyatı belirleyen başlıca etkenler: tarih ve gün, kişi sayısı, yemekli ya da yemeksiz düzen, süsleme ve ses-ışık. Aynı koşullarla birden fazla salondan teklif almak en sağlıklı karşılaştırmayı sağlar.`,
    ]),
  });
  sss.push({
    s: `${ek(yer, "de")} düğün için en uygun ay hangisi?`,
    c: `${ek(g.cityName, "de")} en çok düğün ${aylar.join(", ")} aylarında yapılıyor (TÜİK, ${TUIK_YIL}). ${sec(seed, "sss-a", ["Bu aylarda seçenek daralır ve fiyatlar yükselebilir; yoğun aylar dışındaki bir tarih ya da hafta içi bir gün daha fazla salon ve fotoğrafçı seçeneği sunar.", "Bütçe ve seçenek sizin için öncelikliyse bu ayların dışında kalan bir tarih ya da bir hafta içi günü düşünebilirsiniz.", "En uygun ay, hava koşulları ile bütçe arasındaki dengeye göre değişir; yoğun aylarda fiyatlar ve bekleme süreleri artar."])}${iklimMetni ? ` ${iklimMetni}` : ""}`,
  });
  sss.push({
    s: `${ek(yer, "de")} düğün salonu ne kadar önceden ayrılmalı?`,
    c: `${sec(seed, "sss-o", [`${aylar[0]} gibi yoğun aylardaki hafta sonu tarihleri için 9–12 ay önceden, yoğunluk dışındaki tarihler için 4–6 ay önceden ayırmak genellikle yeterlidir.`, `Yoğun aylarda (${aylar.slice(0, 2).join(", ")}) cumartesi tarihleri için en az 9 ay, sakin dönemlerde 4–6 ay önceden salonla anlaşmak çoğu zaman yeterli olur.`])}${b === "kucuk" || b === "cokKucuk" ? ` ${yer} gibi salon seçeneğinin sınırlı olduğu yerlerde bu süreyi uzun tutmak daha güvenlidir.` : ""}`,
  });
  if (kirsalPay >= 15) sss.push({
    s: `${ek(yer, "de")} köy düğünü için neler gerekir?`,
    c: `Çadır ya da açık alan, masa-sandalye, ses sistemi ve aydınlatma, jeneratör, yemek (catering ya da aşçı), su ve tuvalet imkânı, misafir ulaşımı ve park alanı. Bunların her biri için ayrı firma veya tek bir organizasyon firmasıyla çalışabilirsiniz.`,
  });

  return { baslik: `${yer} düğün rehberi`, bolumler, sss };
}
