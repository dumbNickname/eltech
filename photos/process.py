"""Turn the owner's original photos (photos/originals/, not in git) into web copies.

Run: ~/own/simaxmeble/scraper/.venv/bin/python photos/process.py
Writes AVIF + JPEG at several widths to solid-site/public/images/realizacje/
and a size manifest to solid-site/src/data/photo-sizes.json.
"""
import json
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "photos" / "originals"
OUT = ROOT / "solid-site" / "public" / "images" / "realizacje"
MANIFEST = ROOT / "solid-site" / "src" / "data" / "photo-sizes.json"
WIDTHS = [480, 960, 1600]

PHOTOS = {
    "20240404_181746-m82zkfyx.jpeg": "poddasze-rozprowadzenie",
    "20240416_104713-m82zk8kc.jpeg": "rozdzielnica-mieszkaniowa",
    "20240522_141758-m82zk186.jpeg": "korytarz-trasy-kablowe",
    "20240908_145711-m82zjarw.jpeg": "rozdzielnica-duza",
    "20241012_175745-m82ziq0d.jpeg": "antresola-oswietlenie",
    "20241126_155830-m82zihwa.jpeg": "dom-wieczorem",
    "20241208_100802-m82zi96o.jpeg": "salon-antresola",
    "20241208_101126-m82zhki1.jpeg": "kuchnia-oswietlenie",
    "20250211_085941-m82zhalm.jpeg": "rozprowadzenie-ceramika",
    "20250303_143741-m82zh0m6.jpeg": "rozprowadzenie-silikaty",
    "20250307_112558-m82zgqic.jpeg": "wykop-kabel-ziemny",
}

# Boxes (in the EXIF-rotated original) to blur: the van's licence plate.
BLUR = {"dom-wieczorem": [(1440, 2500, 1690, 2615)]}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for name, slug in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(SRC / name)).convert("RGB")
        for box in BLUR.get(slug, []):
            region = im.crop(box)
            region = region.resize((8, 4)).resize(region.size, Image.BILINEAR)
            im.paste(region.filter(ImageFilter.GaussianBlur(6)), box)
        widths = []
        for w in WIDTHS:
            if w > im.width:
                continue
            h = round(im.height * w / im.width)
            small = im.resize((w, h), Image.LANCZOS)
            small.save(OUT / f"{slug}-{w}.avif", quality=55, speed=6)
            small.save(OUT / f"{slug}-{w}.jpg", quality=78, optimize=True, progressive=True)
            widths.append(w)
        manifest[slug] = {"width": im.width, "height": im.height, "widths": widths}
        print(slug, im.size, widths)
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    main()
