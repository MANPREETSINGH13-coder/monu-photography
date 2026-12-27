"""Prepare the three supplied engagement images without changing their artwork."""
from pathlib import Path
from PIL import Image, ImageOps
import json

root = Path(__file__).resolve().parent.parent
source = root / 'client-source/engagement-input'
output = root / 'public/assets/images/portfolio'
items = [
    ('eng-just-engaged', 'WhatsApp Image 2026-12-27 at 9.09.31 PM (2).jpeg',
     'Just Engaged portrait of a woman in a gold outfit'),
    ('eng-vishal-suhasi', 'WhatsApp Image 2026-12-27 at 9.09.32 PM.jpeg',
     'Vishal and Suhasi facing each other in a portrait design'),
    ('eng-king-groom', 'WhatsApp Image 2026-12-27 at 9.09.31 PM (1).jpeg',
     'KING portrait of a seated groom in a formal outfit'),
]
photos = {}
for key, filename, caption in items:
    with Image.open(source / filename) as original:
        image = ImageOps.exif_transpose(original).convert('RGB')
        variants = []
        for width in (480, 960, image.width):
            width = min(width, image.width)
            height = round(image.height * width / image.width)
            name = f'{key}-{width}.webp'
            image.resize((width, height), Image.Resampling.LANCZOS).save(
                output / name, 'WEBP', quality=88, method=6)
            variants.append([width, height, 'assets/images/portfolio/' + name])
        photos[key] = [variants[1][2], caption, 'Engagement', variants]
js = 'const newEngagement=' + json.dumps(photos, ensure_ascii=False, separators=(',', ':')) + ';\n'
js += 'Object.assign(P,newEngagement); ALL.unshift(...Object.keys(newEngagement));\n'
(root / 'public/assets/js/engagement-data.js').write_text(js)
print('Prepared', len(photos), 'engagement images')
