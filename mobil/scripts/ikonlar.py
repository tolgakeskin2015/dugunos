"""Mağaza ve açılış görsellerini onaylı marka dosyalarından üretir (public/brand). Logo çizilmez, yalnızca boyutlanır.

Kullanım: python3 scripts/ikonlar.py   (Pillow gerekir)
"""
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT.parent / "public" / "brand"
RES = ROOT / "android/app/src/main/res"
ASSETS = ROOT / "ios/App/App/Assets.xcassets"
DENSITY = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}


def fit(img, box):
    k = min(box[0] / img.width, box[1] / img.height)
    return img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS)


def centered(img, size, color=(0, 0, 0, 0)):
    out = Image.new("RGBA", size, color)
    out.alpha_composite(img, ((size[0] - img.width) // 2, (size[1] - img.height) // 2))
    return out


def save(img, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path)


foreground = Image.open(BRAND / "android-adaptive-foreground.png").convert("RGBA")
symbol = Image.open(BRAND / "brand-symbol.png").convert("RGBA")
logo = Image.open(BRAND / "logo-primary.png").convert("RGBA")
white = foreground.crop(foreground.getbbox())

for name, k in DENSITY.items():
    save(foreground.resize((round(108 * k),) * 2, Image.LANCZOS), RES / f"mipmap-{name}/ic_launcher_foreground.png")
    # Durum çubuğu simgesi: yalnızca beyaz ve saydam
    save(centered(fit(white, (22 * k, 22 * k)), (round(24 * k),) * 2), RES / f"drawable-{name}/ic_bildirim.png")
    # Android 12+ açılış simgesi: 288 dp tuval, ortadaki 192 dp'lik daire görünür
    save(centered(fit(symbol, (118 * k, 118 * k)), (round(288 * k),) * 2), RES / f"drawable-{name}/acilis_simgesi.png")

save(Image.open(BRAND / "app-icon-ios-1024.png").convert("RGB"), ASSETS / "AppIcon.appiconset/AppIcon-512@2x.png")
splash = centered(fit(logo, (610, 610)), (2732, 2732), (255, 255, 255, 255)).convert("RGB")
for f in json.loads((ASSETS / "Splash.imageset/Contents.json").read_text())["images"]:
    save(splash, ASSETS / "Splash.imageset" / f["filename"])
print("Görseller hazır")
