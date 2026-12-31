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
PARCA = 400  # src/server/directory.ts → DIRECTORY_BATCH
S = requests.Session()
kimlik = {"deger": "", "an": 0.0}


def basliklar():
    if time.time() - kimlik["an"] > 120:
        r = S.get(os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"] + "&audience=dugunos-firma-rehberi", headers={"authorization": "bearer " + os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"]}, timeout=30)
        r.raise_for_status()
        kimlik.update(deger=r.json()["value"], an=time.time())
    return {"authorization": "Bearer " + kimlik["deger"]}


def gonder(govde):
    for deneme in range(5):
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
    sys.exit("Site yanıt vermedi")


if __name__ == "__main__":
    liste = json.load(open(sys.argv[1], encoding="utf-8"))
    surum = open(sys.argv[2], encoding="utf-8").read().strip()
    # Ayıklama bozulursa site boşalmasın
    if len(liste) < 30_000:
        sys.exit(f"Beklenenden az kayıt: {len(liste)}")
    yazilan = atlanan = 0
    for i in range(0, len(liste), PARCA):
        s = gonder({"release": surum, "rows": liste[i : i + PARCA]})
        yazilan += s["written"]
        atlanan += s["skipped"]
    print("yazılan", yazilan, "atlanan", atlanan)
    son = gonder({"finish": surum})
    print("yayında", son["listed"], "silinen", son["deleted"])
    if not son["ok"]:
        sys.exit("Eski kayıtlar silinmedi: yeni sürüm çok az kayıt taşıyor")
