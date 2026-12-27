/**
 * İl + hizmet sayfalarının (Kayseri düğün salonları, Ordu gelinlik…) o ile özgü rehberi.
 *
 * Kaynaklar: TÜİK evlenme verisi, elle yazılmış il, ilçe ve adet notları. Firma adı, fiyat ve tahmin yazılmaz.
 * Firma yokken sayfanın "firma listesi" gibi davranmaması için başlıklar seçim rehberi olduğunu açıkça söyler.
 */
import { AY_ADLARI, fmtDec, fmtInt, TUIK_YIL, type CityMarriage } from "./tuik";
import { ek } from "./tr-ek";
import type { RehberliHizmet } from "./seo-geo";
import { IKLIM, kiyiIliMi, type RehberBolum, type YerelRehber } from "./yerel-rehber";
import { IL_NOTLARI } from "@/content/yerel/notlar/iller";
import { ILCE_NOTLARI } from "@/content/yerel/notlar/ilceler";
import { IL_ADETLERI } from "@/content/yerel/notlar/adetler";

type Girdi = { hizmet: RehberliHizmet; il: string; slug: string; region: string | null; m: CityMarriage; ilceAdlari: Map<string, string> };

export const HIZMET_BASLIK: Record<RehberliHizmet, (il: string) => string> = {
  "dugun-salonlari": (il) => `${il} Düğün Salonları: İlçe İlçe Seçim Rehberi`,
  "kir-dugunu": (il) => `${il} Kır Düğünü: Yer, Mevsim ve Hazırlık Rehberi`,
  kuafor: (il) => `${il} Gelin Kuaförü ve Gelin Başı Rehberi`,
  gelinlik: (il) => `${il} Gelinlik Rehberi: Satın Alma, Kiralama, Dikim`,
  "fotograf-ve-video": (il) => `${il} Düğün Fotoğrafçısı ve Dış Çekim Yerleri`,
  "kina-organizasyonu": (il) => `${il} Kına Gecesi: Adetler ve Organizasyon`,
};

/** Rehber kutusunun başlığı; sayfa başlığını tekrar etmez. */
const KUTU_BASLIK: Record<RehberliHizmet, (il: string) => string> = {
  "dugun-salonlari": (il) => `${ek(il, "de")} düğün salonu nasıl seçilir?`,
  "kir-dugunu": (il) => `${ek(il, "de")} kır düğünü nasıl planlanır?`,
  kuafor: (il) => `${ek(il, "de")} gelin kuaförü nasıl seçilir?`,
  gelinlik: (il) => `${ek(il, "de")} gelinlik nasıl seçilir?`,
  "fotograf-ve-video": (il) => `${ek(il, "de")} düğün çekimi nasıl planlanır?`,
  "kina-organizasyonu": (il) => `${ek(il, "de")} kına gecesi nasıl planlanır?`,
};

export const HIZMET_ACIKLAMA: Record<RehberliHizmet, (il: string) => string> = {
  "dugun-salonlari": (il) => `${il} düğün salonu arayanlar için rehber: düğünlerin yoğun olduğu ilçeler ve aylar, kapasite hesabı, yöresel sofra ve salona sorulacak sorular.`,
  "kir-dugunu": (il) => `${ek(il, "de")} kır düğünü için uygun yerler ve mevsim, yağmur planı, köy ve bahçe düğününde kiralanacaklar, izin ve ses konuları.`,
  kuafor: (il) => `${il} gelin kuaförü seçimi: randevunun dolduğu aylar, prova takvimi, düğün sabahı saat planı, iklime uygun saç ve gelin başı fiyatını belirleyenler.`,
  gelinlik: (il) => `${ek(il, "de")} gelinlik almak, kiralamak ya da diktirmek isteyenler için takvim, mevsime göre kumaş, prova ve sözleşme rehberi.`,
  "fotograf-ve-video": (il) => `${ek(il, "de")} düğün fotoğrafı için ilçe ilçe dış çekim yerleri, en iyi ışık saatleri, izin konuları ve fotoğrafçıya sorulacak sorular.`,
  "kina-organizasyonu": (il) => `${ek(il, "de")} kına gecesi planı: yöresel oyunlar ve ikramlar, tarih seçimi, salon ya da evde kına ve organizasyona sorulacaklar.`,
};

const ayOnce = (ad: string, n: number) => AY_ADLARI[(((AY_ADLARI.indexOf(ad) - n) % 12) + 12) % 12];
const liste = (x: string[]) => (x.length < 2 ? (x[0] ?? "") : `${x.slice(0, -1).join(", ")} ve ${x[x.length - 1]}`);

export function hizmetRehberi(g: Girdi): YerelRehber | null {
  const { il, slug, m } = g;
  const not = IL_NOTLARI[slug];
  const adet = IL_ADETLERI[slug];
  if (!not || !adet) return null;
  const iklim = g.region ? IKLIM[g.region] : undefined;
  const [ay1, ay2 = ay1, ay3 = ay2] = m.topMonths;
  const ilceler = m.topDistricts.map((d) => ({ ...d, ad: g.ilceAdlari.get(d.slug) ?? "", not: ILCE_NOTLARI[slug]?.[d.slug] })).filter((d) => d.ad);
  const ad = (d: { slug: string; ad: string }) => (d.slug === "merkez" ? `${il} Merkez` : d.ad);
  const ilk = ilceler[0];
  const ilk3 = ilceler.slice(0, 3);
  const pay3 = m.y2025 ? Math.round((ilk3.reduce((a, d) => a + d.n, 0) / m.y2025) * 100) : 0;
  const bag = (x: string, y: string) => ({ label: x, href: y });
  const ilceBag = ilceler.slice(0, 8).map((d) => bag(`${ad(d)} düğün rehberi`, `/${slug}/${d.slug}`));
  const adetBag = bag(`${il} düğün adetleri ve yemekleri`, `/${slug}/dugun-adetleri`);
  const yogun = `TÜİK ${TUIK_YIL} verisine göre ${ek(il, "de")} evlenmenin en çok olduğu aylar ${liste(m.topMonths)}.`;
  /** Yıllık evlenmenin aya düşen ortalaması: o ilçede aynı hizmeti arayan çift sayısı hakkında fikir verir. */
  const aylik = (n: number) => Math.max(1, Math.round(n / 12));
  const ilceYogunluk = ilceler.slice(0, 10).map((d) => `${ad(d)}: yılda ${fmtInt(d.n)} evlenme, ayda ortalama ${fmtInt(aylik(d.n))} çift.`);
  const degisim = m.changePct === null || m.changePct === 0 ? "" : ` Bir önceki yıla göre evlenme sayısı yüzde ${fmtDec(Math.abs(m.changePct))} ${m.changePct > 0 ? "arttı" : "azaldı"}.`;
  const b: RehberBolum[] = [];
  let sss: { s: string; c: string }[] = [];

  if (g.hizmet === "dugun-salonlari") {
    b.push({ id: "bakis", baslik: `${ek(il, "de")} salon ararken bilmeniz gerekenler`, paragraflar: [not.ozet, `${il}, ${TUIK_YIL} yılında ${fmtInt(m.y2025)} evlenmeyle ${m.rankOf} il içinde ${m.rank}. sırada. Bin kişiye ${fmtDec(m.rate)} evlenme düşüyor (Türkiye: ${fmtDec(m.trRate)}).`] });
    b.push({
      id: "ilce",
      baslik: `${ek(il, "de")} düğünler hangi ilçelerde yoğun?`,
      paragraflar: [ilceler.length > 3 ? `Evlenmelerin yüzde ${pay3} kadarı ${liste(ilk3.map(ad))} ilçelerinde. Bu ilçelerde salon seçeneği arayan çift de çok olur; tarih bulamazsanız listenin alt sıralarındaki komşu ilçelere bakın.` : `Evlenme sayısının ilçelere dağılımı, salon talebinin nerede toplandığını gösterir.`],
      maddeler: ilceler.slice(0, 10).map((d) => `${ad(d)}: ${fmtInt(d.n)} evlenme, ilin yüzde ${fmtDec((d.n / m.y2025) * 100)} payı.`),
      baglantilar: ilceBag,
    });
    b.push({ id: "tarih", baslik: `${il} düğün salonu için hangi tarih daha kolay?`, paragraflar: [`${yogun} ${ay1} için salon bulmak en zoru olduğundan aramaya ${ayOnce(ay1, 10)}–${ayOnce(ay1, 8)} döneminde başlamak rahatlatır.`, `Tarihiniz esnekse aynı salondan ${liste(m.topMonths)} dışındaki bir ay, hafta içi bir akşam ve gündüz saati için de fiyat isteyin. Üç teklifi yan yana koymak pazarlıktan daha çok işe yarar.`, ...(iklim ? [iklim.kis2 ?? iklim.kis] : [])] });
    b.push({ id: "sofra", baslik: `${ek(il, "in")} düğün sofrası ve pist düzeni`, paragraflar: [`Yemekli düğünde ${liste(adet.yemek)} gibi yöre lezzetlerinin menüye girip giremeyeceğini sorun; salonun mutfağı yapamıyorsa dışarıdan yemek kabul edip etmediğini öğrenin.`, `${adet.oyun} Masa planını yaparken pistin bu oyunlara yetecek kadar geniş kalmasını isteyin.`], baglantilar: [adetBag] });
    b.push({ id: "kapasite", baslik: "Kaç kişilik salon gerekir?", paragraflar: ["Davet edilen kişi sayısını değil, gelmesini beklediğiniz sayıyı esas alın. Onluk masa düzeninde 300 kişi 30 masa demektir; pist, sahne ve servis yolu bunun dışında yer ister. Salonun ayakta değil, masalı kapasitesini yazılı alın."], baglantilar: [bag("Davetli sayısı nasıl belirlenir?", "/rehber/davetli-sayisi-nasil-belirlenir"), bag("Salona sorulacak sorular", "/rehber/dugun-salonuna-sorulacak-sorular"), bag("Bütçe aracı", "/araclar")] });
    sss = [
      { s: `${ek(il, "de")} düğün salonu ne kadar önce tutulmalı?`, c: `${liste(m.topMonths)} için sekiz ile on ay önce aramaya başlamak güvenlidir. Diğer aylarda ve hafta içinde daha kısa sürede yer bulunabilir.` },
      ...(ilk ? [{ s: `${ek(il, "de")} en çok düğün hangi ilçede oluyor?`, c: `TÜİK ${TUIK_YIL} verisine göre en çok evlenme ${fmtInt(ilk.n)} kayıtla ${ad(ilk)} ilçesinde. Bu sayı nikâh kaydını gösterir, salon sayısını göstermez.` }] : []),
    ];
  } else if (g.hizmet === "kir-dugunu") {
    b.push({ id: "yer", baslik: `${ek(il, "de")} kır düğünü havası nerede var?`, paragraflar: [`Aşağıdaki yerler ${ek(il, "in")} doğasını ve tarihini tanımak için iyi bir başlangıçtır. Bunlar kiralık düğün alanı değildir; çevrelerindeki bahçe ve tesisleri ararken yön gösterir, düğün öncesi çekim için de kullanılabilir.`], maddeler: not.yerler.map(([x, y]) => `${x}: ${y}.`), baglantilar: [bag(`${il} dış çekim yerleri`, `/${slug}/fotograf-ve-video`)] });
    const kir = ilceler.filter((d) => d.not).slice(-6);
    if (kir.length) b.push({ id: "ilce", baslik: `${ek(il, "in")} daha sakin ilçelerinde bahçe düğünü`, paragraflar: ["Merkezden uzaklaştıkça açık alan bulmak kolaylaşır, hizmet getirmek zorlaşır. Yemek, ses ve süsleme ekibinin yol ücretini baştan sorun."], maddeler: kir.map((d) => `${ad(d)}: ${d.not}`), baglantilar: kir.map((d) => bag(`${ad(d)} düğün rehberi`, `/${slug}/${d.slug}`)) });
    b.push({ id: "mevsim", baslik: `${ek(il, "de")} açık hava düğünü ne zaman yapılır?`, paragraflar: [...(iklim ? [iklim.yaz2 ?? iklim.yaz] : []), `${yogun} Bu aylar kır bahçelerinin de en dolu dönemidir.`, ...(kiyiIliMi(slug) ? [`${il} kıyısında akşam rüzgârı çiçek süslemesini, mumları ve mikrofon sesini etkiler. Alanı düğün saatinizde gezip rüzgârı yerinde görün.`] : ["Denizden uzak illerde gündüz ile akşam arasındaki sıcaklık farkı büyük olabilir. Davetiyeye ince bir üst almayı hatırlatan kısa bir not ekleyin."])] });
    b.push({ id: "koy", baslik: "Köyde ya da kendi bahçenizde düğün için kontrol listesi", paragraflar: [`${adet.adet}`], maddeler: ["Elektrik: ses, ışık ve mutfağın aynı hatta yüklenmemesi için jeneratör sorun.", "Yağmur: çadırın aynı gün kurulup kurulamayacağını sözleşmeye yazdırın.", "Tuvalet, su ve el yıkama: davetli sayısına göre seyyar çözüm gerekir mi, bakın.", "Ses ve bitiş saati: açık havada müzik için belediye ya da kaymakamlığın kurallarını önceden öğrenin.", "Yol ve park: gece aydınlatması olmayan yolda işaret ve görevli bulundurun."], baglantilar: [bag("Kır düğünü rehberi", "/rehber/kir-dugunu-rehberi"), bag("Kır düğünü maliyet kalemleri", "/rehber/kir-dugunu-maliyet-kalemleri"), adetBag] });
    sss = [{ s: `${ek(il, "de")} kır düğünü için en uygun ay hangisi?`, c: `Çiftler en çok ${liste(m.topMonths)} aylarını seçiyor. ${iklim ? iklim.yaz : "Hava durumuna göre kapalı bir yedek alan ayarlayın."}` }];
  } else if (g.hizmet === "kuafor") {
    b.push({ id: "yogun", baslik: `${ek(il, "de")} gelin kuaförleri ne zaman doluyor?`, paragraflar: [`${yogun} ${TUIK_YIL} yılında ilde ${fmtInt(m.y2025)} evlenme kaydedildi; bu, ayda ortalama ${fmtInt(aylik(m.y2025))} gelin demektir.${degisim} ${ay1} ayının cumartesi günleri sabah randevuları en önce dolar.`, `${ay1} düğünü için kuaförü ${ayOnce(ay1, 6)}–${ayOnce(ay1, 4)} arasında seçin, ilk provayı ${ayOnce(ay1, 2)}, son provayı ${ayOnce(ay1, 1)} ayına koyun. ${ay2} ve ${ay3} için aynı takvimi birer ay kaydırarak düşünün.`] });
    b.push({ id: "iklim", baslik: `${il} havasına göre gelin başı`, paragraflar: [...(iklim ? [iklim.yaz] : []), g.region === "Karadeniz" || g.region === "Akdeniz" || g.region === "Marmara" || (g.region === "Ege" && kiyiIliMi(slug)) ? "Nemli havada açık ve dalgalı saç çabuk iner. Topuz, yarı toplu model ya da saç bandıyla desteklenen dalga daha uzun dayanır; provada modeli birkaç saat taşıyıp görün." : "Kuru havada saç elektriklenir, cilt gerilir. Provadan önceki hafta saç bakımını yaptırın, makyajda nemlendirici hazırlığa yer ayırın.", `Dış çekimi ${not.yerler[0][0]} gibi açık bir yerde yapacaksanız duvağın ve tokaların rüzgâra karşı sabitlenmesini isteyin.`] });
    b.push({ id: "saat", baslik: "Düğün sabahı için geriye doğru saat planı", paragraflar: ["Akşam 19.00'da başlayacak bir düğünde, çekim ve yol için dört saat ayırırsanız gelinin 15.00'te hazır olması gerekir. Saç, makyaj ve giyinme üç dört saat sürdüğünden koltuğa 11.00 civarında oturmak rahattır. Anne ve kardeşlerin hazırlığı için ayrı saat yazdırın."], baglantilar: [bag("Gelin hazırlığı kaç saat sürer?", "/rehber/gelin-hazirligi-kac-saat-surer"), bag("Gelin evde mi kuaförde mi hazırlanmalı?", "/rehber/gelin-evde-mi-kuaforde-mi-hazirlanmali")] });
    b.push({ id: "ilce", baslik: `${ek(il, "de")} kuaförü hangi ilçede seçmeli?`, paragraflar: [`Kuaför, çekim yeri ve salon aynı yönde olursa düğün günü yolda kaybolmaz. ${ilk ? `Evlenmelerin en yoğun olduğu ${liste(ilk3.map(ad))} tarafında rekabet de talep de fazladır; aynı saate kaç gelin aldıklarını sorun.` : ""}`, "Kuaförün eve ya da otele gelmesini istiyorsanız yol ücreti, ekip sayısı ve ışıklı ayna ihtiyacını yazılı netleştirin."], maddeler: ilceYogunluk, baglantilar: ilceBag });
    b.push({ id: "cekim", baslik: "Saç ve makyajı çekim yerine göre seçin", paragraflar: [not.ozet], maddeler: not.yerler.map(([x, y]) => `${x}: ${y}.`), baglantilar: [bag(`${il} dış çekim yerleri`, `/${slug}/fotograf-ve-video`)] });
    b.push({ id: "fiyat", baslik: `${il} gelin başı fiyatını neler belirler?`, paragraflar: ["Prova sayısı, saç eki, duvak takma, yakınların hazırlığı, rötuş ve eve gelme toplamı değiştirir. Her kuaföre bu kalemleri aynı sırayla sorun."], baglantilar: [bag("Gelin başı fiyatları", "/rehber/gelin-basi-fiyatlari"), bag("Gelin kuaförü seçimi", "/rehber/gelin-kuaforu-secimi"), bag("Tesettür gelin başı", "/rehber/tesettur-gelin-basi")] });
    sss = [{ s: `${ek(il, "de")} gelin kuaförü ne zaman ayarlanmalı?`, c: `${ay1} gibi yoğun bir ay için dört ile altı ay önce, diğer aylar için iki ile üç ay önce görüşmek yeterli olur.` }];
  } else if (g.hizmet === "gelinlik") {
    b.push({ id: "takvim", baslik: `${ek(il, "de")} gelinlik takvimi`, paragraflar: [`${yogun} İlde ayda ortalama ${fmtInt(aylik(m.y2025))} evlenme oluyor; ${ay1} çiftleri aynı modellere aynı haftalarda bakar.${degisim}`], maddeler: [`${ayOnce(ay1, 8)}: model araştırması ve ilk denemeler.`, `${ayOnce(ay1, 6)}: dikim ya da sipariş kararı, sözleşme.`, `${ayOnce(ay1, 4)}: kiralık gelinlikte tarih ayırtma.`, `${ayOnce(ay1, 2)}: ilk prova, ayakkabı ve iç giyim seçimi.`, `${ayOnce(ay1, 1)}: son prova ve ütü, teslim günü.`] });
    b.push({ id: "yol", baslik: "Satın almak, kiralamak, diktirmek", paragraflar: ["Kiralamada ayrılan tarih, tadilat sınırı ve leke koşulu önemlidir. Dikimde kumaşı, prova sayısını ve teslim gününü yazdırın. Hazır gelinlikte ise tadilatın fiyata dahil olup olmadığı toplam bedeli değiştirir.", ilceler.length > 1 ? `İlçede oturuyorsanız provalar için ${ad(ilk)} yönüne kaç kez gidip geleceğinizi hesaplayın; uzak ilçeler için iki provayı tek güne sığdıran bir randevu isteyin.` : "Provalar için kaç kez gelmeniz gerektiğini en başta sorun."], baglantilar: [bag("Kiralamak mı satın almak mı?", "/rehber/gelinlik-kiralama-mi-satin-alma-mi"), bag("Gelinlik seçimi rehberi", "/rehber/gelinlik-secimi-rehberi")] });
    b.push({ id: "kumas", baslik: `${il} iklimine göre kumaş ve kesim`, paragraflar: [...(iklim ? [iklim.yaz, iklim.kis] : []), `Çekim için ${liste(not.yerler.slice(0, 2).map(([x]) => x))} gibi açık yerler düşünüyorsanız uzun kuyruk yerine toplanabilen ya da sökülebilen etek seçin.`] });
    if (ilceler.length > 1) b.push({ id: "ilce", baslik: `${ek(il, "de")} gelinlik arayan çiftler hangi ilçelerde?`, paragraflar: ["Çift sayısı yüksek ilçelerde hafta sonu deneme randevusu zor bulunur; hafta içi saat isteyin."], maddeler: ilceYogunluk, baglantilar: ilceBag });
    b.push({ id: "cekim", baslik: "Gelinliği çekim yerinizi düşünerek seçin", paragraflar: ["Taşlık, kum ve merdiven eteğin boyunu; rüzgâr duvağın uzunluğunu belirler."], maddeler: not.yerler.map(([x, y]) => `${x}: ${y}.`) });
    b.push({ id: "kina", baslik: `${il} kınası ve ikinci kıyafet`, paragraflar: [adet.adet, `${adet.oyun} Rahat oynayabilmek için gelinliğin eteğini ve kollarını prova sırasında hareket ederek deneyin.`], baglantilar: [bag(`${il} kına gecesi`, `/${slug}/kina-organizasyonu`), adetBag] });
    sss = [
      { s: `${ek(il, "de")} gelinlik kiralamak mı almak mı daha mantıklı?`, c: "Gelinliği bir kez giyecekseniz ve modeliniz hazırda varsa kiralama uygundur. Özel ölçü, geç teslim riski istememe ya da saklama isteği varsa satın alma veya dikim düşünülür. Toplam bedele tadilat ve temizlik ücretini ekleyin." },
      { s: `${ek(il, "de")} ilk evlenme yaşı kaç?`, c: `TÜİK ${TUIK_YIL} verisine göre ortalama ilk evlenme yaşı kadınlarda ${fmtDec(m.ageFemale)}, erkeklerde ${fmtDec(m.ageMale)}.` },
    ];
  } else if (g.hizmet === "fotograf-ve-video") {
    b.push({ id: "yerler", baslik: `${ek(il, "de")} düğün fotoğrafı nerede çekilir?`, paragraflar: ["Bu yerler ilin en bilinen çekim noktalarıdır. Müze, ören yeri, park ve koruma alanlarında çekim izne ya da ücrete bağlı olabilir; gitmeden önce ilgili kurumu arayın."], maddeler: not.yerler.map(([x, y]) => `${x}: ${y}.`) });
    const notlu = ilceler.filter((d) => d.not).slice(0, 14);
    if (notlu.length) b.push({ id: "ilce", baslik: `İlçe ilçe ${il} dış çekim notları`, paragraflar: ["Salona yakın bir yer seçmek, konvoy ve yemek saatini korur. İlçenizi listede bulun, bir de yedek kapalı mekân belirleyin."], maddeler: notlu.map((d) => `${ad(d)}: ${d.not}`), baglantilar: notlu.slice(0, 10).map((d) => bag(`${ad(d)} düğün rehberi`, `/${slug}/${d.slug}`)) });
    b.push({ id: "isik", baslik: `${ay1}, ${ay2} ve ${ay3} çekimleri için ışık planı`, paragraflar: [`${yogun} Fotoğrafçılar da bu aylarda hızlı dolar.`, ...(iklim ? [iklim.yaz] : []), "Gün batımından önceki iki saat en yumuşak ışığı verir. Düğün akşamsa ilk bakış ve aile fotoğraflarını salona gitmeden bitirin."] });
    b.push({ id: "soru", baslik: "Fotoğrafçıyla anlaşırken", paragraflar: ["Portföyde yalnız seçilmiş kareleri değil, baştan sona bir düğünü görün. Salon ışığında çekilen kareler ustalığı en iyi gösterir."], maddeler: ["Teslim edilecek fotoğraf sayısı ve süre.", "Albüm, video, ikinci çekimci ve drone dahil mi?", `${il} dışına ya da uzak ilçelere yol ücreti var mı?`, "Fotoğraflar sosyal medyada paylaşılacak mı?"], baglantilar: [bag("Fotoğrafçıya sorulacak sorular", "/rehber/fotografciya-sorulacak-sorular"), bag("Dış çekim fikirleri", "/rehber/dugun-dis-cekim-fikirleri"), bag("Düğün fotoğrafçısı fiyatları", "/rehber/dugun-fotografcisi-fiyatlari")] });
    sss = [{ s: `${ek(il, "de")} gelin damat dış çekimi için en güzel yerler neresi?`, c: `En bilinen yerler arasında ${liste(not.yerler.map(([x]) => x))} var. İzin ve giriş koşullarını gitmeden önce sorun.` }];
  } else {
    b.push({ id: "adet", baslik: `${ek(il, "de")} kına gecesinde yörenin izi`, paragraflar: [adet.oyun, adet.adet, "Adetler ilçeden ilçeye ve aileden aileye değişir. İki ailenin büyükleriyle kısa bir liste çıkarın: kınayı kim yakacak, hangi türküler çalınacak, hediyeler ne zaman verilecek?"], baglantilar: [adetBag] });
    b.push({ id: "ikram", baslik: `${il} usulü kına ikramı`, paragraflar: [`Kına ikramı düğün yemeğinden hafif olur. ${liste(adet.yemek)} arasından salonda ya da evde kolay servis edilebilecek bir tanesini seçip yanına kuruyemiş, meyve ve şerbet eklemek yöresel ve sade bir masa kurar.`], baglantilar: [bag("Kına gecesi menüsü", "/rehber/kina-gecesi-menusu"), bag("Evde kına gecesi", "/rehber/evde-kina-gecesi")] });
    b.push({ id: "tarih", baslik: `${ek(il, "de")} kına tarihi nasıl seçilir?`, paragraflar: [`${yogun} Kınayı düğünden bir gün önceye koyarsanız uzaktan gelenler iki geceye de katılır; bir hafta önceye koyarsanız gelin dinlenir ve salon bulmak kolaylaşır.`, `Yoğun aylarda perşembe ve cuma akşamları kına için de dolar. ${ay1} düğünü olan çift kına yerini düğün salonuyla aynı hafta ayırtmalıdır.`] });
    b.push({ id: "organizasyon", baslik: "Kına organizasyonundan ne istemeli?", paragraflar: ["Paketleri aynı liste üzerinden karşılaştırın; hazır fotoğraftaki her parça fiyata dahil olmayabilir."], maddeler: ["Kına tahtı, tepsi, bindallı ve nedime şalları.", "Müzik sistemi, DJ ya da canlı müzik.", "Kurulum ve toplama saati, mekânın kabul saatiyle uyumu.", "Mum ve sis kullanımı için mekân izni.", `${ilk ? `${ad(ilk)} dışındaki ilçelere` : "İlçelere"} nakliye ücreti.`], baglantilar: [bag("Kına gecesi nasıl yapılır?", "/rehber/kina-gecesi-nasil-yapilir"), bag("Kına gecesi akışı", "/rehber/kina-gecesi-akisi"), ...ilceBag.slice(0, 5)] });
    b.push({ id: "ilce", baslik: `${ek(il, "de")} kına için hangi ilçede yer aramalı?`, paragraflar: [`${not.ozet} Kına yerini gelin evine yakın tutmak, yaşlı misafirlerin gelişini ve bindallı değişimini kolaylaştırır.`], maddeler: ilceYogunluk });
    sss = [{ s: `${ek(il, "de")} kına gecesinde ne oynanır?`, c: `${adet.oyun} Aileye göre başka yörelerin oyunları da eklenir.` }];
  }
  return { baslik: KUTU_BASLIK[g.hizmet](il), bolumler: b, sss };
}

/** /{il}/dugun-adetleri yazısı. */
export function adetRehberi(g: { il: string; slug: string; region: string | null; gelenek?: string[]; m: CityMarriage; ilceAdlari: Map<string, string> }): YerelRehber | null {
  const a = IL_ADETLERI[g.slug];
  if (!a) return null;
  const { il, slug, m } = g;
  const not = IL_NOTLARI[slug];
  const iklim = g.region ? IKLIM[g.region] : undefined;
  return {
    baslik: `${il} düğünü nasıl olur?`,
    bolumler: [
      { id: "adet", baslik: `${il} düğün adetleri`, paragraflar: [a.adet, ...(g.gelenek ?? []), "Bu notlar yörede yaygın bilinen örneklerdir. Aynı ilde iki komşu köyün adeti bile farklı olabilir; son sözü ailelerin büyükleri söyler."] },
      { id: "yemek", baslik: `${il} düğün yemekleri`, paragraflar: ["Yörenin tanınmış lezzetlerinden düğün, kına ya da misafir sofrasına uyarlanabilecekler:"], maddeler: a.yemek.map((y) => `${y.charAt(0).toLocaleUpperCase("tr")}${y.slice(1)}`), baglantilar: [{ label: "Yöresel düğün yemekleri", href: "/rehber/yoresel-dugun-yemekleri" }, { label: "Düğün yemeği menüsü", href: "/rehber/dugun-yemegi-menusu" }, ...(a.yemek.some((y) => /keşkek/i.test(y)) ? [{ label: "Keşkek tarifi", href: "/rehber/keskek-tarifi" }] : []), ...(a.yemek.some((y) => /perde pilavı/i.test(y)) ? [{ label: "Perde pilavı tarifi", href: "/rehber/perde-pilavi-tarifi" }] : [])] },
      { id: "oyun", baslik: `${il} düğün oyunları ve müziği`, paragraflar: [a.oyun, "Müzik ekibine yalnız türkü adlarını değil, oyunların hangi sırayla ve ne kadar süreceğini de yazın. İki aile farklı yöreden geliyorsa ilk toplu oyunu birine, kapanışı diğerine ayırabilirsiniz."], baglantilar: [{ label: "Düğünde halay ve oyun havaları", href: "/rehber/dugunde-halay-ve-oyun-havalari" }, { label: `${il} kına gecesi`, href: `/${slug}/kina-organizasyonu` }] },
      ...(not
        ? [{ id: "yer", baslik: `${ek(il, "de")} düğün günü ve gelin alma`, paragraflar: [not.ozet, "Gelin alma sırasında konvoy, dua ve davul için evin önünde en az yarım saat bırakın. Fotoğraf molasını aşağıdaki yerlerden salona en yakın olanında verirseniz davetliler beklemez."], maddeler: not.yerler.map(([x, y]) => `${x}: ${y}.`), baglantilar: [{ label: `${il} dış çekim yerleri`, href: `/${slug}/fotograf-ve-video` }, { label: `${il} gelin kuaförü`, href: `/${slug}/kuafor` }] }]
        : []),
      { id: "zaman", baslik: `${ek(il, "de")} düğün zamanı`, paragraflar: [`TÜİK ${TUIK_YIL} verisine göre ${ek(il, "de")} ${fmtInt(m.y2025)} evlenme kaydedildi. En yoğun aylar ${liste(m.topMonths)}; davulcu, aşçı ve orkestra da bu aylarda erken dolar.`, ...(iklim ? [iklim.yaz, iklim.kis] : [])], baglantilar: [{ label: `${il} düğün salonları`, href: `/${slug}/dugun-salonlari` }, { label: `${il} düğün rehberi`, href: `/${slug}` }, ...m.topDistricts.slice(0, 6).filter((d) => g.ilceAdlari.has(d.slug)).map((d) => ({ label: d.slug === "merkez" ? `${il} Merkez` : g.ilceAdlari.get(d.slug)!, href: `/${slug}/${d.slug}` }))] },
    ],
    sss: [
      { s: `${ek(il, "de")} düğünde hangi yemekler yapılır?`, c: `Yörenin bilinen lezzetleri arasında ${liste(a.yemek)} var. Hangisinin düğünde verileceği ilçeye, mevsime ve aileye göre değişir.` },
      { s: `${ek(il, "de")} düğünde ne oynanır?`, c: a.oyun },
      { s: `${ek(il, "de")} en çok hangi ayda düğün yapılır?`, c: `TÜİK ${TUIK_YIL} verisine göre en yoğun aylar ${liste(m.topMonths)}.` },
    ],
  };
}
