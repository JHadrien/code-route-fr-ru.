"""Signal visually similar questions for manual review without publishing.

Run after `node editorial/catalogue.mjs --preview`. Exact source and byte
duplicates are checked by catalogue.mjs; this scan also finds likely resizes
and re-encodings. It cannot certify that two photographs are different.
"""
import argparse
import itertools
import json
from pathlib import Path

from PIL import Image, ImageOps

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--threshold", type=int, default=13, choices=range(65),
                    help="Maximum differing bits in a 128-bit signature (default: 13)")
args = parser.parse_args()
editorial = Path(__file__).resolve().parent
root = editorial.parent

def signature(path):
    with Image.open(path) as raw:
        image = ImageOps.exif_transpose(raw).convert("L")
        horizontal = image.resize((9, 8), Image.Resampling.LANCZOS)
        vertical = image.resize((8, 9), Image.Resampling.LANCZOS)
        value = 0
        for y in range(8):
            for x in range(8):
                value = (value << 1) | (horizontal.getpixel((x, y)) > horizontal.getpixel((x+1, y)))
                value = (value << 1) | (vertical.getpixel((x, y)) > vertical.getpixel((x, y+1)))
        return value

catalogue = json.loads((editorial / "aperçu.json").read_text())
photos = [(key, signature(root / photo["src"])) for key, photo in catalogue["media"].items()]
pairs = []
for (left, lh), (right, rh) in itertools.combinations(photos, 2):
    distance = (lh ^ rh).bit_count()
    if distance <= args.threshold:
        pairs.append((distance, left, right))
print(json.dumps({
    "photos_examinées": len(photos), "seuil": args.threshold,
    "paires_à_vérifier": [
        {"distance": dist, "première": left, "seconde": right}
        for dist, left, right in sorted(pairs)
    ],
}, ensure_ascii=False, indent=2))
