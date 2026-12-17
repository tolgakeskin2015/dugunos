"""TÜİK il/ilçe evlenme verisini (veri portalından alınmış düz metin) sitenin il/ilçe adreslerine eşler.

Girdi: IL|kod|ad|2024|2025 ve ILCE|kod|AD|2024|2025 satırları (il satırını ilçeleri izler),
       aylar/yaş dizesi: KOD:[ay1,ay2,ay3],erkek,kadın;...
       nüfus dizesi (ADNKS 2025, DF_ADNKS_T22): ilçeKodu,toplam,belde_ve_köy;...
Çıktı: src/content/yerel/tuik-evlilik.json  (ilçe: [evlenme2024, evlenme2025, nüfus, belde/köy nüfusu])
"""
import json, sys

def up(s):
    return s.replace("i", "İ").replace("ı", "I").upper()

def main(lines_path, extra_path, pop_path, cities_path, out_path):
    cities = json.load(open(cities_path, encoding="utf-8"))
    by_name = {up(c["name"]): c for c in cities}
    extra = {}
    for part in open(extra_path, encoding="utf-8").read().strip().split(";"):
        code, rest = part.split(":", 1)
        months, e, k = rest.rsplit(",", 2)
        extra[code] = {"aylar": [int(x) for x in months.strip("[]").split(",")], "ilkYasErkek": float(e), "ilkYasKadin": float(k)}
    pop = {}
    for part in open(pop_path, encoding="utf-8").read().strip().split(";"):
        code, t, bk = part.split(",")
        pop[code] = (int(t), int(bk))
    out, unmatched, cur, cur_code = {}, [], None, None
    for line in open(lines_path, encoding="utf-8"):
        kind, code, name, a, b = line.rstrip("\n").split("|")
        val = lambda v: int(v) if v else 0
        if kind == "IL":
            c = by_name[up(name)]
            cur = {"il": c["name"], "y2024": val(a), "y2025": val(b), **extra[code], "ilce": {}}
            out[c["slug"]] = cur
            cur_c = c
            continue
        dmap = {up(d["name"]): d["slug"] for d in cur_c["districts"]}
        n = name
        pre = up(cur_c["name"]) + " "
        if n not in dmap and n.startswith(pre):
            n = n[len(pre):]
        if n == "19 MAYIS":
            n = "19 MAYIS"
        slug = dmap.get(n)
        if not slug:
            unmatched.append(f"{cur_c['name']}: {name}")
            continue
        if code not in pop:
            unmatched.append(f"nüfus yok {cur_c['name']}: {name}")
            continue
        cur["ilce"][slug] = [val(a), val(b), *pop[code]]
    for c in cities:
        miss = [d["name"] for d in c["districts"] if d["slug"] not in out[c["slug"]]["ilce"]]
        if miss:
            unmatched.append(f"siteDA eşleşmeyen {c['name']}: {miss}")
    json.dump({"kaynak": "TÜİK Evlenme İstatistikleri (veriportali.tuik.gov.tr), il ve ilçe evlenme sayısı; ADNKS 2025 ilçe nüfusu (toplam, belde ve köy); il bazında aylara göre evlenmeler ve ortalama ilk evlenme yaşı, 2025", "turkiye": {"y2024": 569983, "y2025": 552237, **extra["TR"]}, "iller": out}, open(out_path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("eşleşmeyen:", len(unmatched))
    print("\n".join(unmatched))

if __name__ == "__main__":
    main(*sys.argv[1:])
