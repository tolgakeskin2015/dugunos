"""Açık harita verisinden (Overture Maps) düğünle ilgili gerçek firmaları ayıklar.

Kurallar: src/content/yasal (KVKK metni) ve docs/FIRMA-REHBERI.md ile aynı olmalı.
- Kategorisi veya adı düğün hizmetini açıkça göstermeyen, güveni düşük ya da kapanmış yer alınmaz.
- Cep telefonu ve kişisel e-posta hiç alınmaz: yalnızca sabit/kurumsal numara ve info@ gibi genel adresler.
- Yalnızca kişi adından oluşan kayıt alınmaz.
"""
import hashlib, json, re, sys, unicodedata
from collections import Counter, defaultdict
from urllib.parse import urlsplit

TR = str.maketrans("çğıöşüâîûÇĞİIÖŞÜÂÎÛ", "cgiosuaiucgiiosuaiu")


def fold(s):
    s = unicodedata.normalize("NFKD", (s or "").translate(TR).lower())
    return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in s if not unicodedata.combining(c))).strip()


def slugify(s):
    return fold(s).replace(" ", "-")


# Adında bunlar geçen kayıt düğün hizmeti sayılmaz (başka iş, kamu yeri, uygunsuz içerik)
YASAK = re.compile(
    r"\b(masaj|masoz|escort|spa|gay|swinger|night ?club|pavyon|bar|bet|casino|epilasyon cihaz\w*|oto|otomotiv|lastik|emlak|insaat|nakliyat|nakliye|"
    r"dernegi|dernek|vakfi|vakif|okulu|okul|lisesi|ortaokulu|ilkokulu|anaokulu|kres|universitesi|universite|fakultesi|camii?|mescit|belediyesi|mudurlugu|"
    r"muduriyeti|baskanligi|kaymakamligi|valiligi|hastanesi|hastane|eczanesi|eczane|parti|partisi|akp|chp|mhp|sendikasi|kursu|kurs|akademi|akademisi|"
    r"veteriner|pet|kopek|kedi|mezarligi|mezarlik|cenaze|taziye|taziyeevi|duragi|duragi|apartmani|sitesi|benzinlik|petrol|market|supermarket|kasap|"
    r"fan|hayranlari|sayfasi|test|deneme|satilik|kiralik daire|kapandi|kapali|toptan gida|hirdavat|ucuz|indirim\w*|second hand|cekilis|takipci|"
    r"cocuk kuafor\w*|erkek kuafor\w*|bay kuafor\w*|berber\w*|barber\w*|turkcell|vodafone|asansor|laboratuvar\w*|konutlari|caddesi|sokagi|carsisi|pasaji|sertifika\w*|belgelendirme|ptt|"
    r"senfoni|ofis mobilya\w*|buro\w*|office|prefabrik|konteyner|mermer\w*|orman urunleri|pvc|tekel|taksi\w*|guvenlik|jeans?|servisi|tamir\w*|psikolog|dr|uzm)\b"
)

# (hizmet, ada göre kural). İlk eşleşen kazanır: özel hizmet genelden önce gelir.
AD = [
    ("nikah-sekeri", r"\bnikah seker\w*|\bbebek seker\w*"),
    ("davetiye", r"\bdavetiye\w*"),
    ("gelin-arabasi", r"\bgelin arab\w*|\bdugun arab\w*|\bklasik ara(c|ba) kirala\w*"),
    ("vip-transfer", r"\bvip (transfer|tasima|arac)\w*|\btransfer vip\b"),
    ("tekne-dugunu", r"\b(tekne|yat|gulet) (kirala\w*|organizasyon\w*|davet\w*|dugun\w*)\b|\bteknede (dugun|davet|nikah)\w*|\byacht (charter|rental)\b"),
    ("kir-dugunu", r"\bkir (dugun\w*|davet\w*|organizasyon\w*)\b|\bkir bahce\w*(?=.*\b(dugun|davet|organizasyon|nikah))|\b(dugun|davet|nikah)\b.*\bkir bahce\w*|\bdugun bahce\w*"),
    ("kina-salonu", r"\bkina (salon\w*|ev|evi|konagi|mekan\w*|sarayi)\b"),
    ("nisan-salonu", r"\bnisan (salon\w*|ev|evi|mekan\w*)\b"),
    ("dugun-salonlari", r"\b(dugun|balo|nikah) (salon\w*|saray\w*)\b|\bdugun (ve |nisan |kina |davet |toplanti |balo |sunnet )*(salon\w*|saray\w*)\b|\bdugun\b.*\b(salon\w*|saray\w*)\b|\bwedding (hall|venue|garden|palace|park)\b"),
    ("davet-salonu", r"\bdavet (salon\w*|ev|evi|alan\w*|bahce\w*|sarayi|mekan\w*)\b|\bdavet ve (toplanti|organizasyon|balo)\b"),
    ("soz-organizasyonu", r"\bsoz (nisan )?(organizasyon\w*|masasi|konsept\w*)\b|\bsoz nisan\b"),
    ("nisan-organizasyonu", r"\bnisan (organizasyon\w*|masasi|konsept\w*|kina organizasyon\w*)\b"),
    ("kina-organizasyonu", r"\bkina\b.*\b(organizasyon\w*|gecesi|konsept\w*|kiyafet\w*)|\bkinalik\w*|\bbindalli\w*"),
    ("ses-ve-isik-sistemleri", r"\bses (ve )?(isik|goruntu)\b|\bses sistem\w*|\bsahne isik\b|\bses isik"),
    ("dj", r"\bdj\b(?!.*\b(academy|shop|store|okul|ekipman\w*|led|technolog\w*|guzellik|cafe)\b)"),
    ("muzik-ve-orkestra", r"\borkestra\w*|\bmehter\w*|\bbando\w*|\bdavul( ve)? zurna\w*|\bmuzik (grubu|organizasyon\w*)\b|\bfasil (grubu|ekibi)\b|\bdugun muzi\w*"),
    ("gelinlik", r"\bgelinlik\w*|\bbridal\w*|\bmoda ?evi gelin\w*|\bwedding dress\w*|\bgelin (evi|moda)\b"),
    ("damatlik", r"\bdamatlik\w*|\bsmokin\w*"),
    ("nisanlik", r"\bnisanlik\w*"),
    ("abiye", r"\babiye\w*"),
    ("alyans", r"\balyans\w*"),
    ("ceyiz", r"\bceyiz\w*"),
    ("dugun-pastasi", r"\bdugun pasta\w*|\bbutik pasta\w*|\bpasta ?evi\b"),
    ("fotograf-ve-video", r"\b(foto|fotograf\w*|photo\w*|wedding film\w*|dugun (hikaye\w*|cekim\w*|fotograf\w*|video\w*|film\w*))\b"),
    ("kiralama-hizmetleri", r"\b(masa|sandalye|cadir|ekipman|kostum|abiye|organizasyon malzeme\w*)\b.*\bkirala\w*"),
    ("evlilik-oncesi-danismanlik", r"\b(evlilik|aile)\b.*\bdanis\w*.*\bmerkez\w*|\baile danismanlig\w*|\bevlilik danismanlig\w*"),
]
AD = [(k, re.compile(p)) for k, p in AD]

# Harita kategorisi → (hizmet, adda aranan sözcük, en az güven). Adda sözcük yoksa kayıt alınmaz.
ORG = r"organizasyon\w*|event\w*|wedding\w*|davet\w*|dugun\w*|balon\w*|konsept\w*"
KATEGORI = {
    "bridal_shop": [("gelinlik", r"gelin\w*|moda\w*|bridal\w*|wedding\w*|couture|haute|dugun\w*", 0.5)],
    "wedding_planning": [("organizasyon", ORG, 0.5)],
    "wedding_chapel": [("dugun-salonlari", r"dugun\w*|salon\w*|davet\w*|saray\w*|balo\w*", 0.5)],
    "party_and_event_planning": [("organizasyon", ORG, 0.6)],
    "event_or_party_service": [("organizasyon", ORG, 0.6)],
    "event_venue": [("davet-salonu", r"salon\w*|davet\w*|balo\w*|bahce\w*|garden\w*|event\w*", 0.6)],
    "party_supply_store": [("organizasyon", ORG + r"|parti\w*|party", 0.6)],
    "event_photography_service": [("fotograf-ve-video", r"stud\w*|foto\w*|photo\w*|film\w*|video\w*|produksiyon\w*|kamera\w*|media|medya", 0.5)],
    "photography_service": [("fotograf-ve-video", r"stud\w*|foto\w*|photo\w*|film\w*|video\w*", 0.5)],
    "hair_salon": [("kuafor", r"kuafor\w*|coiffeur\w*|coiffure|hair\w*|sac\w*|guzellik\w*|beauty|salon\w*", 0.6)],
    "hair_stylist": [("kuafor", r"kuafor\w*|coiffeur\w*|coiffure|hair\w*|sac\w*", 0.6)],
    "makeup_artist": [("makyaj", r"makyaj\w*|make ?up\w*|beauty|guzellik\w*", 0.5)],
    "permanent_makeup": [("makyaj", r"makyaj\w*|make ?up\w*", 0.5)],
    "beauty_salon": [("makyaj", r"makyaj\w*|make ?up\w*", 0.6), ("kuafor", r"kuafor\w*|coiffeur\w*|coiffure|hair\w*", 0.6), ("guzellik-merkezi", r"guzellik\w*|beauty\w*|estetik\w*|bakim\w*|esthetic\w*", 0.6)],
    "jewelry_store": [("kuyumcu", r"kuyum\w*|altin\w*|sarraf\w*|mucevher\w*|jewel\w*|pirlanta\w*|gold|diamond\w*", 0.7), ("taki", r"taki\w*|gumus\w*|bijuteri\w*|silver|aksesuar\w*", 0.7)],
    "flowers_and_gifts_store": [("cicekci", r"cicek\w*|flower\w*|florist\w*|floral|orkide\w*|flora", 0.7)],
    "florist": [("cicekci", r"cicek\w*|flower\w*|florist\w*|floral|orkide\w*|flora", 0.6)],
    "bakery": [("dugun-pastasi", r"pasta\w*|patisserie|cake\w*", 0.8)],
    "dessert_shop": [("dugun-pastasi", r"pasta|pastane\w*|pastacilik|patisserie|cake\w*", 0.8)],
    "cupcake_shop": [("dugun-pastasi", r"pasta\w*|patisserie|cake\w*", 0.7)],
    "patisserie_cake_shop": [("dugun-pastasi", r"pasta\w*|patisserie|cake\w*", 0.7)],
    "caterer": [("catering", r"catering|yemekcilik|toplu yemek|davet\w*|ikram\w*", 0.5)],
    "travel_service": [("balayi", r"turizm\w*|seyahat\w*|tur|tour\w*|travel\w*|tatil\w*|acent\w*", 0.85)],
    "travel_agent": [("balayi", r"turizm\w*|seyahat\w*|tur|tour\w*|travel\w*|tatil\w*|acent\w*", 0.8)],
    "travel_company": [("balayi", r"turizm\w*|seyahat\w*|tur|tour\w*|travel\w*|tatil\w*|acent\w*", 0.8)],
    "furniture_store": [("mobilya", r"mobilya\w*|furniture|koltuk\w*|yatak\w*|home|ev", 0.85)],
    "interior_design": [("ic-mimarlik", r"ic mimar\w*|mimar\w*|interior\w*|dekorasyon\w*|design|tasarim\w*", 0.6)],
    "home_goods_store": [("mutfak-gerecleri", r"zuccaciye\w*|mutfak\w*|porselen\w*|cam", 0.7), ("ev-dekorasyonu", r"dekorasyon\w*|dekor\w*|home", 0.8)],
    "home_decor_store": [("ev-dekorasyonu", r"\w+", 0.6)],
    "kitchen_supply_store": [("mutfak-gerecleri", r"zuccaciye\w*|mutfak\w*|porselen\w*", 0.6)],
    "linen_store": [("ev-tekstili", r"tekstil\w*|perde\w*|nevresim\w*|havlu\w*|yorgan\w*|home|linen\w*|ev", 0.7)],
    "appliance_store": [("beyaz-esya", r"\w+", 0.85)],
    "second_hand_store": [("ikinci-el-urunler", r"ikinci el\w*|2 el\w*|spot\w*|eskici\w*|esya\w*", 0.8)],
    "boat_rental_and_training": [("tekne-dugunu", r"tekne\w*|yat|yacht\w*|gulet\w*", 0.6)],
    # Konaklama çok kalabalıktır: yalnızca sitesi olan, adından anlaşılan ve güveni çok yüksek tesisler (aşağıda ayrıca denetlenir)
    "resort": [("villa-ve-otel", r"\w+", 0.9)],
    "hotel": [("villa-ve-otel", r"otel\w*|hotel\w*|resort|butik|boutique|palace|villa\w*|suites?", 0.97)],
    "holiday_rental_home": [("villa-ve-otel", r"villa\w*|konak\w*|bungalov\w*|bungalow\w*", 0.8)],
    "limo_service": [("vip-transfer", r"\w+", 0.6)],
    "mens_clothing_store": [("damatlik", r"damat\w*|takim elbise\w*", 0.6)],
}
KATEGORI = {k: [(h, re.compile(rf"\b(?:{p})\b"), g) for h, p, g in v] for k, v in KATEGORI.items()}

# Ada göre kural yalnızca bu tür yerlerde geçerli olmasın: restoran adındaki "gelin", oteldeki "foto" gibi
AD_DISI = re.compile(r"school|college|university|government|park|historic|mosque|worship|hospital|clinic|doctor|pharmacy|bank|atm|real_estate|repair|manufacturer|b2b|freight|station|museum|gas_|political|organization|farm|condominium|grocery|butcher|mountain|lake|beach|software|cemetery|funeral|gym|sport|nightlife|adult|dance_club|bar$|pub$")
EV_ZUCCACIYE = re.compile(r"\bzuccaciye\w*")

GENEL_POSTA = re.compile(r"^(info|bilgi|iletisim|contact|destek|satis|sales|rezervasyon|reservation|hello|merhaba|organizasyon|dugun|davet|siparis|musteri\w*|mail|office|ofis|event\w*|wedding|booking)\d*$")
SAHIPSIZ_SITE = re.compile(r"(facebook|instagram|twitter|x|tiktok|youtube|linkedin|wa|whatsapp|t|telegram|linktr|google|goo|maps|bit|blogspot|wordpress|wixsite|business|sahibinden|letgo|hepsiburada|trendyol|n11|dugun|dugunbuketi|armut|foursquare|yandex|tripadvisor|booking|neredekal|etstur)\.")


def telefon(ps):
    """Sabit (2xx-4xx), 444 ve 850'li numara. Cep telefonu kişisel veri sayılır, alınmaz."""
    for p in ps or []:
        d = re.sub(r"\D", "", p)
        d = d[2:] if d.startswith("90") and len(d) in (12, 9) else d[1:] if d.startswith("0") else d
        if len(d) == 10 and (d[0] in "234" or d.startswith("850")):
            return "0" + d
        if len(d) == 7 and d.startswith("444"):
            return d
    return None


def site(ws):
    for w in ws or []:
        w = w.strip()
        if not re.match(r"^https?://", w):
            w = "http://" + w
        try:
            u = urlsplit(w)
            host = (u.hostname or "").lower()
        except ValueError:
            continue
        if not re.match(r"^[a-z0-9-]+(\.[a-z0-9-]+)+$", host) or SAHIPSIZ_SITE.search("." + host + ".") and SAHIPSIZ_SITE.search(re.sub(r"^(www|tr-tr|m|tr)\.", "", host)):
            continue
        return f"{u.scheme}://{host}{u.path if len(u.path) < 80 else ''}".rstrip("/")
    return None


def eposta(es):
    for e in es or []:
        m = re.match(r"^([a-z0-9._-]+)@([a-z0-9-]+(?:\.[a-z0-9-]+)+)$", e.strip().lower())
        if m and GENEL_POSTA.match(m[1]):
            return m[0]
    return None


def temiz_ad(n):
    n = re.sub(r"\s+", " ", re.sub(r"[^\w\s&.,'’\-+/()]", " ", n or "")).strip(" -.,/|&")
    if len(n) > 70:
        n = re.split(r"\s[-|/,]\s|[(,|]", n)[0].strip()
    harf = [c for c in n if c.isalpha()]
    if not 4 <= len(n) <= 80 or len(harf) < 4 or re.search(r"\d{4,}|www|http|\.com", n):
        return None
    n = n.replace("Ș", "Ş").replace("ș", "ş")
    # Tamamı büyük, küçük ya da karışık (GÜNeŞ, OrganİZasyon) yazılmış adlar Türkçe kurala göre baş harfi büyük yazılır
    if n == n.upper() or n == n.lower() or re.search(r"[a-zçğışöü][A-ZÇĞŞÖÜİ]{1,}[a-zçğışöü]?.*[a-zçğışöü]?[A-ZÇĞŞÖÜİ]{2,}|\w[İ]|[a-zçğışöü][ÇĞŞÖÜ]|[A-ZÇĞŞÖÜİ]{2,}[a-zçğışöü]", n):
        kucuk = n.replace("I", "ı").replace("İ", "i").lower()
        n = " ".join(w if w in ("ve", "&") else ({"i": "İ", "ı": "I"}.get(w[:1], w[:1].upper()) + w[1:]) for w in kucuk.split(" "))
    return n


def temiz_adres(a, il, ilce):
    a = re.sub(r"\s+", " ", re.sub(r"[\x00-\x1f<>]", " ", a or "")).strip(" ,.-/")
    if len(a) < 8 or len(a) > 220 or re.search(r"https?:|@|0?5\d\d[ -]?\d{3}", a) or fold(a) in (fold(il), fold(ilce), fold(f"{ilce} {il}"), fold(f"{il} {ilce}")):
        return None
    return a


# Tek başına marka sayılmayan adlar: "Çiçekçi", "Bayan Kuaförü", "Gelin Arabası"
GENEL_AD = re.compile(r"^(?:(?:bayan|gelin|dugun|nikah|kina|nisan|bebek|vip|oto|hali|altin|salon\w*|salonu|arabasi|sekeri|sekerleri|kuafor\w*|cicek\w*|bando|mobilya\w*|perde\w*|ceyiz\w*|pastane\w*|kuyumcu\w*|sarraf\w*|davetiye\w*|organizasyon\w*|organizasyonu|foto\w*|studyo\w*|guzellik|merkezi|salonlari|transfer|taki|gumus|gelinlik\w*|nisanlik\w*|abiye|ve|ses|isik|sistemleri|catering|zuccaciye|turizm|evi|center|beauty|moda|tekstil|ev|home|satis|magazasi|hizmetleri|yemek|spot|ikinci el|esya|makyaj|hair|bridal|wedding|event)\s?)+$")


def hizmet(ad, kat, guven):
    n = fold(ad)
    if GENEL_AD.match(n):
        return None
    if YASAK.search(n) and not re.search(r"\b(dugun|nikah) (salon|saray)", n):
        return None
    if kat and (kat == "barber" or AD_DISI.search(kat)):
        return None
    if guven >= 0.5:
        for h, p in AD:
            if p.search(n):
                # Yeme içme ve konaklama yerinde yalnızca açık düğün/davet adı geçerlidir
                if kat and re.search(r"restaurant|cafe|hotel|lodging|coffee|food|eatery", kat) and h not in ("kir-dugunu", "dugun-salonlari", "davet-salonu", "kina-salonu"):
                    continue
                if h == "fotograf-ve-video" and kat not in (None, "event_photography_service", "photography_service", "camera_and_photography_store", "party_and_event_planning", "professional_service", "wedding_planning", "arts_and_entertainment", "advertising_agency", "session_photography_service", "videographer"):
                    continue
                if h == "alyans" and kat not in (None, "jewelry_store", "jewelry_and_watches_manufacturer", "shopping"):
                    continue
                return "otel-dugunu" if kat and "hotel" in kat and h in ("dugun-salonlari", "davet-salonu") else h
        if EV_ZUCCACIYE.search(n):
            return "mutfak-gerecleri"
    for h, p, g in KATEGORI.get(kat or "", []):
        if guven >= g and p.search(n):
            return h
    return None


def main(yer, bolge, cities_json, out):
    import pyarrow.parquet as pq
    from shapely import STRtree, points, from_wkb

    iller = json.load(open(cities_json, encoding="utf-8"))
    # İlçe sınırları → bizim il/ilçe kayıtlarımız
    ilce = {(c["id"], fold(d["name"])): (c, d) for c in iller for d in c["districts"]}
    B = pq.read_table(bolge).to_pylist()
    geo, sahip, eksik = [], [], set()
    for r in B:
        if r["subtype"] != "county":
            continue
        plaka = int(r["region"][3:])
        ad = fold(r["names"]["primary"])
        k = ilce.get((plaka, ad)) or ilce.get((plaka, re.sub(r" (ilcesi|merkez)$", "", ad))) or (ilce.get((plaka, "merkez")) if ad in (fold(iller[plaka - 1]["name"]), fold(iller[plaka - 1]["name"]) + " merkez") else None)
        if not k:
            eksik.add((plaka, r["names"]["primary"]))
            continue
        geo.append(from_wkb(r["geometry"]))
        sahip.append(k)
    print("ilçe sınırı", len(geo), "eşleşen ilçe", len({(c["id"], d["slug"]) for c, d in sahip}), "eşleşmeyen", sorted(eksik)[:20], file=sys.stderr)
    tree = STRtree(geo)

    aday, sayac = [], Counter()
    f = pq.ParquetFile(yer)
    for batch in f.iter_batches(100_000):
        for r in batch.to_pylist():
            a = (r["addresses"] or [None])[0]
            if not a or a["country"] != "TR" or r["operating_status"] in ("permanently_closed", "temporarily_closed"):
                continue
            ad = temiz_ad((r["names"] or {}).get("primary"))
            if not ad:
                continue
            h = hizmet(ad, (r["taxonomy"] or {}).get("primary"), r["confidence"] or 0)
            if h:
                aday.append((r, a, ad, h))
    print("aday", len(aday), file=sys.stderr)
    P = points([((r["bbox"]["xmin"], r["bbox"]["ymin"])) for r, *_ in aday])
    yerlesim = {}
    for i, j in zip(*tree.query(P, predicate="within")):
        yerlesim.setdefault(int(i), int(j))

    tekil = {}
    for i, (r, a, ad, h) in enumerate(aday):
        if i not in yerlesim:
            sayac["ilçe dışı"] += 1
            continue
        c, d = sahip[yerlesim[i]]
        adres, tel, web, mail = temiz_adres(a["freeform"], c["name"], d["name"]), telefon(r["phones"]), site(r["websites"]), eposta(r["emails"])
        if h == "villa-ve-otel" and not (web and adres):
            sayac["konaklama"] += 1
            continue
        # Ziyaretçinin firmaya ulaşabileceği en az bir gerçek bilgi olmalı
        if not (adres or tel or web):
            sayac["iletişimsiz"] += 1
            continue
        # Aynı yerdeki aynı ad tek kayıttır; bilgisi çok olan kalır
        anahtar = hashlib.sha256(f"{c['id']}|{d['slug']}|{fold(ad)}".encode()).hexdigest()
        puan = (bool(adres) + bool(tel) + bool(web) + bool(mail)) + (r["confidence"] or 0)
        kayit = {"key": anahtar, "sourceId": r["id"], "name": ad, "category": h, "city": c["id"], "district": d["slug"], "address": adres, "phone": tel, "website": web, "email": mail,
                 "score": round(puan * 100), "sources": sorted({s["dataset"] for s in r["sources"] if s["dataset"] and not s["dataset"].startswith("Overture")})}
        if anahtar not in tekil or tekil[anahtar]["score"] < kayit["score"]:
            tekil[anahtar] = kayit
    L = list(tekil.values())
    # Aynı sabit telefonu ondan çok kayıt kullanıyorsa numara zincirin/rehberindir: kayıtlardan çıkarılır
    say = Counter(x["phone"] for x in L if x["phone"])
    for x in L:
        if x["phone"] and say[x["phone"]] > 10:
            x["phone"] = None
    L = [x for x in L if x["address"] or x["phone"] or x["website"]]
    # Aynı ilçede aynı telefon + aynı hizmet = aynı firma (farklı yazılmış ad)
    gor, son = set(), []
    for x in sorted(L, key=lambda x: (-x["score"], x["key"])):
        k = (x["phone"], x["city"], x["district"], x["category"])
        if x["phone"] and k in gor:
            sayac["aynı telefon"] += 1
            continue
        gor.add(k)
        son.append(x)
    json.dump(son, open(out, "w", encoding="utf-8"), ensure_ascii=False)
    print("elenen", dict(sayac), "\nkayıt", len(son), "\nadres/tel/site/posta", [sum(1 for x in son if x[k]) for k in ("address", "phone", "website", "email")], file=sys.stderr)
    print(Counter(x["category"] for x in son).most_common(), file=sys.stderr)
    print("en çok il", Counter(x["city"] for x in son).most_common(5), "en az", Counter(x["city"] for x in son).most_common()[-5:], file=sys.stderr)


if __name__ == "__main__":
    main(*sys.argv[1:5])
