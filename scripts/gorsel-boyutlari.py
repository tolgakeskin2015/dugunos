"""public/images altındaki WebP görsellerin küçük genişlikli kopyalarını üretir (srcset için).

Kullanım: python3 scripts/gorsel-boyutlari.py
Çıktı: public/images/x.webp → x.w320.webp, x.w480.webp, x.w768.webp, x.w1024.webp (yalnızca asıldan küçük olanlar)
ve src/lib/responsive-images.generated.ts (hangi görselin hangi genişlikleri olduğu).
Yeni görsel eklediğinizde betiği yeniden çalıştırın.
"""
import glob, json, os
from PIL import Image

WIDTHS = [320, 480, 768, 1024]
manifest = {}
for path in sorted(glob.glob("public/images/**/*.webp", recursive=True)):
    if ".w" in os.path.basename(path).split(".webp")[0][-6:]:
        continue
    im = Image.open(path)
    w, h = im.size
    url = "/" + os.path.relpath(path, "public").replace(os.sep, "/")
    widths = []
    for tw in WIDTHS:
        if tw >= w:
            continue
        out = path[:-5] + f".w{tw}.webp"
        im.resize((tw, round(h * tw / w)), Image.LANCZOS).save(out, "WEBP", quality=80, method=6)
        widths.append(tw)
    manifest[url] = {"w": w, "variants": widths}

with open("src/lib/responsive-images.generated.ts", "w") as f:
    f.write("// scripts/gorsel-boyutlari.py tarafından üretilir — elle düzenlemeyin.\n")
    f.write("export const RESPONSIVE_IMAGES: Record<string, { w: number; variants: number[] }> = ")
    f.write(json.dumps(manifest, indent=2, ensure_ascii=False))
    f.write(";\n")
print(len(manifest), "görsel")
