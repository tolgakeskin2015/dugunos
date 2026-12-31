"""Ayıklanan firmaları siteye gönderir. Yalnızca GitHub Actions içinde çalışır (.github/workflows/firma-rehberi.yml).

Kalıcı şifre yoktur: site, GitHub'ın çalışmaya verdiği kısa ömürlü kimliği doğrular. Günlükler herkese açık olduğu için
ekrana yalnızca sayılar yazılır, firma bilgisi yazılmaz.
"""
import json
import os
import sys
import time

import requests

SITE = "https://dugunos.com/api/v1/sistem/firma-rehberi"
PARCA = 100  # en çok src/server/directory.ts → DIRECTORY_BATCH
EN_AZ = 10
S = requests.Session()
kimlik = {"deger": "", "an": 0.0}


def basliklar():
    if time.time() - kimlik["an"] > 120:
        r = S.get(os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=dugunos-firma-rehberi", headers={"authorization": "bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]}, timeout=30)
        r.raise_for_status()
        kimlik.update(deger=r.json()["value"], an=time.time())
    return {"authorization": "Bearer " + kimlik["deger"]}


class SunucuHatasi(Exception):
    pass


def gonder(govde, deneme_sayisi=5):
    for deneme in range(deneme_sayisi):
        try:
            r = S.post(SITE, json=govde, headers=basliklar(), timeout=90)
            if r.ok:
                return r.json()
            # Biçim hatası yeniden denenince düzelmez
            if r.status_code in (400, 404):
                sys.exit(f"Site {r.status_code}: {r.text[:300] if r.status_code == 400 else 'kimlik kabul edilmedi'}")
            print("yeniden denenecek:", r.status_code, flush=True)
        except requests.RequestException as e:
            print("yeniden denenecek:", type(e).__name__, flush=True)
        time.sleep(3 * 2**deneme)
    raise SunucuHatasi


def parca_gonder(surum, satirlar):
    """Canlıdaki veritabanı havuzu büyük tek sorguda bağlantıyı kesiyor; hata sürerse parça ikiye bölünür."""
    kucuk = len(satirlar) <= EN_AZ
    try:
        s = gonder({"release": surum, "rows": satirlar}, 5 if kucuk else 2)
        return s["written"], s["skipped"]
    except SunucuHatasi:
        if kucuk:
            sys.exit("Site yanıt vermedi")
    print("parça bölünüyor:", len(satirlar), flush=True)
    orta = len(satirlar) // 2
    a, b = parca_gonder(surum, satirlar[:orta]), parca_gonder(surum, satirlar[orta:])
    return a[0] + b[0], a[1] + b[1]


if __name__ == "__main__":
    liste = json.load(open(sys.argv[1], encoding="utf-8"))
    surum = open(sys.argv[2], encoding="utf-8").read().strip()
    # Ayıklama bozulursa site boşalmasın
    if len(liste) < 30_000:
        sys.exit(f"Beklenenden az kayıt: {len(liste)}")
    yazilan = atlanan = 0
    for i in range(0, len(liste), PARCA):
        y, a = parca_gonder(surum, liste[i : i + PARCA])
        yazilan += y
        atlanan += a
        if i % 10_000 == 0:
            print("gönderilen", i, flush=True)
    print("yazılan", yazilan, "atlanan", atlanan)
    try:
        son = gonder({"finish": surum})
    except SunucuHatasi:
        sys.exit("Site yanıt vermedi")
    print("yayında", son["listed"], "silinen", son["deleted"])
    if not son["ok"]:
        sys.exit("Eski kayıtlar silinmedi: yeni sürüm çok az kayıt taşıyor")
