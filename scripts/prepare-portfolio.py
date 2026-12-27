"""Regenerate web images from the locally retained client-source originals.

Requires Pillow with WebP support and client-source/index.json from the source
collection. Only selected derivatives are written to the public website.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps
import json

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'client-source'
OUT = ROOT / 'public/assets/images/portfolio'
OUT.mkdir(parents=True, exist_ok=True)
index = {r['key'][1:]: r for r in json.loads((SOURCE / 'index.json').read_text())}
rows = [line.split('|', 2) for line in (ROOT / 'scripts/portfolio-selection.txt').read_text().splitlines() if line]

def prepare(row):
    key, category, description = row
    source = ROOT / index[key]['path']
    with Image.open(source) as original:
        original.draft('RGB', (2200, 2200))
        image = ImageOps.exif_transpose(original).convert('RGB')
        variants = []
        for width in (480, 960, 1600):
            w = min(width, image.width)
            h = round(image.height * w / image.width)
            name = f'client-{key}-{w}.webp'
            resized = image.resize((w, h), Image.Resampling.LANCZOS)
            resized.save(OUT / name, 'WEBP', quality=84, method=4)
            variants.append([w, h, 'assets/images/portfolio/' + name])
        return key, [variants[1][2], description, category, variants]

with ThreadPoolExecutor(max_workers=3) as pool:
    photos = dict(pool.map(prepare, rows))

data = 'const P=' + json.dumps({'p' + k: v for k, v in photos.items()}, ensure_ascii=False, separators=(',', ':')) + ';\n'
data += """const ALL=Object.keys(P),src=k=>P[k][0];
const imageSize=k=>`width="${P[k][3][1][0]}" height="${P[k][3][1][1]}"`;
const photoAttrs=(k,sizes)=>`${imageSize(k)} srcset="${P[k][3].map(v=>v[2]+' '+v[0]+'w').join(', ')}" sizes="${sizes}"`;
"""
(ROOT / 'public/assets/js/portfolio-data.js').write_text(data)
print(f'Prepared {len(photos)} photographs')
