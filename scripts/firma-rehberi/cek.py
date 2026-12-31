"""Overture Maps açık verisinden Türkiye'deki iş yerlerini ve ilçe sınırlarını indirir (bölgeye denk gelen parçalar).

Kullanım: python3 cek.py <sürüm> <klasör>   ör. python3 cek.py 2026-12-16.0 /tmp/rehber
Sürüm "son" verilirse yayındaki en yeni sürüm bulunur. Kullanılan sürüm <klasör>/surum.txt dosyasına yazılır.
"""
import io
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pyarrow as pa
import pyarrow.compute as pc
import pyarrow.parquet as pq
import requests

KAYNAK = "https://overturemaps-us-west-2.s3.amazonaws.com/"
KUTU = (25.5, 35.7, 45.0, 42.3)  # batı, güney, doğu, kuzey
ALANLAR = ["id", "names", "taxonomy", "confidence", "websites", "emails", "phones", "addresses", "bbox", "sources", "operating_status"]
S = requests.Session()
S.mount("https://", requests.adapters.HTTPAdapter(pool_maxsize=32, max_retries=4))


class Uzak(io.RawIOBase):
    """Uzaktaki dosyanın yalnızca istenen bölümünü okur."""

    def __init__(self, url, boyut):
        self.url, self.boyut, self.yer = url, boyut, 0

    def seekable(self):
        return True

    def readable(self):
        return True

    def tell(self):
        return self.yer

    def seek(self, n, nereden=0):
        self.yer = n if nereden == 0 else self.yer + n if nereden == 1 else self.boyut + n
        return self.yer

    def read(self, n=-1):
        n = self.boyut - self.yer if n < 0 else n
        if n == 0:
            return b""
        r = S.get(self.url, headers={"Range": f"bytes={self.yer}-{self.yer + n - 1}"}, timeout=120)
        r.raise_for_status()
        self.yer += len(r.content)
        return r.content


def son_surum():
    t = S.get(KAYNAK, params={"list-type": "2", "prefix": "release/", "delimiter": "/"}, timeout=60).text
    return sorted(re.findall(r"<Prefix>release/(\d{4}-\d{2}-\d{2}\.\d+)/</Prefix>", t))[-1]


def dosyalar(on_ek):
    t = S.get(KAYNAK, params={"list-type": "2", "prefix": on_ek}, timeout=60).text
    return [(k, int(n)) for k, n in re.findall(r"<Key>([^<]+)</Key>.*?<Size>(\d+)</Size>", t, re.S) if k.endswith(".parquet")]


def parcalar(dosya):
    k, n = dosya
    m = pq.ParquetFile(Uzak(KAYNAK + k, n)).metadata
    ix = {m.schema.column(i).path: i for i in range(m.num_columns)}

    def uygun(g):
        st = lambda c: m.row_group(g).column(ix[c]).statistics
        return st("bbox.xmin").min <= KUTU[2] and st("bbox.xmax").max >= KUTU[0] and st("bbox.ymin").min <= KUTU[3] and st("bbox.ymax").max >= KUTU[1]

    return [(k, n, g) for g in range(m.num_row_groups) if uygun(g)]


def indir(on_ek, alanlar, suz, hedef):
    with ThreadPoolExecutor(12) as ex:
        isler = [p for ps in ex.map(parcalar, dosyalar(on_ek)) for p in ps]
    with ThreadPoolExecutor(8) as ex:
        t = pa.concat_tables(x for x in ex.map(lambda j: suz(pq.ParquetFile(Uzak(KAYNAK + j[0], j[1])).read_row_group(j[2], columns=alanlar)), isler) if x.num_rows)
    pq.write_table(t, hedef)
    print(Path(hedef).name, t.num_rows, "kayıt", flush=True)


def kutuda(t):
    b = t["bbox"].combine_chunks()
    x, y = b.field("xmin"), b.field("ymin")
    return t.filter(pc.and_(pc.and_(pc.greater(x, KUTU[0]), pc.less(x, KUTU[2])), pc.and_(pc.greater(y, KUTU[1]), pc.less(y, KUTU[3]))))


if __name__ == "__main__":
    surum, klasor = sys.argv[1], Path(sys.argv[2])
    surum = son_surum() if surum == "son" else surum
    klasor.mkdir(parents=True, exist_ok=True)
    (klasor / "surum.txt").write_text(surum)
    print("Overture sürümü", surum, flush=True)
    indir(f"release/{surum}/theme=divisions/type=division_area/", ["names", "subtype", "country", "region", "geometry"], lambda t: t.filter(pc.equal(t["country"], "TR")), klasor / "bolge.parquet")
    indir(f"release/{surum}/theme=places/type=place/", ALANLAR, kutuda, klasor / "yer.parquet")
