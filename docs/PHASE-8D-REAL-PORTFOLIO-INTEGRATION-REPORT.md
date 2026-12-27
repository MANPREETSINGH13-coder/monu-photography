# Phase 8D — Real client portfolio integration

## Result

Integrated 128 visually reviewed client photographs into the local website. No deployment or public publication was performed. The existing Booking & Slot form, videos, logo and overall design remain in place. The original demo files remain recoverable through Git history.

Branch `codex/phase-8d-real-portfolio` was created from Phase 8C commit `728b6f2`. Existing untracked client documents and rollback tags were preserved.

## Source collection

The supplied [Drive folder](https://drive.google.com/drive/folders/112d2AtACsruPyGeYzdEdHu_uSQlOpNFK?usp=sharing) was accessible. The embedded public folder listings exposed the following JPEG entries. The initial standard listings returned only 50 entries in two folders, so the embedded listings were also inspected. Counts describe what the public listings exposed, and do not prove no other files exist.

| Source folder | Discovered | Downloaded | Selected |
|---|---:|---:|---:|
| PHOTO | 141 | 141 | 69 |
| PHOTO/PRE WEDDING | 118 | 118 | 37 |
| PHOTO/WEDDING PHOTO | 36 | 36 | 22 |
| Total | 295 | 295 | 128 |

All downloaded JPEGs passed image verification. Contact sheets covering all 295 were visually reviewed. Five pairs were byte-identical across the source collection. The selected set excludes exact duplicates, repetitive poses, text-heavy collages and less suitable frames. A perceptual comparison of the selected thumbnails found no pairs within four difference-hash bits. No video folders were downloaded or treated as photos.

Originals, listing records, contact sheets and the source index are retained locally under `client-source/`. This directory is ignored by Git and excluded from the production build. Back it up separately if the originals must survive a machine change. The selected IDs correspond to `client-source/index.json`. No inaccessible JPEGs were recorded.

## Gallery

| Filter | Images |
|---|---:|
| Wedding | 25 |
| Bridal | 18 |
| Pre-Wedding | 37 |
| Engagement | 27 |
| Black & White | 6 |
| Portraits & Candid | 15 |
| All | 128 |

Each image belongs to one filter. All displays the complete selection with lazy loading. Show fewer and Show all remain available. The lightbox supports next, previous and close. The original sample photo references and files were removed from the live site. Home, no-JavaScript fallback, service cards and the decorative strip also use the new images. The existing video posters and films were retained. The Drive CTA remains linked to the supplied folder.

## Image preparation and size

Three WebP widths were generated per image, with EXIF orientation applied and quality 84. Gallery images use responsive sources, explicit dimensions, descriptive alt text and lazy loading. The lightbox also uses responsive sources. Missing gallery images show a readable fallback.

| Measure | Size |
|---|---:|
| Downloaded originals | Approximately 4.2 GiB |
| 480 px variants | 5,105,144 bytes |
| 960 px variants | 14,860,712 bytes |
| 1600 px variants | 32,498,180 bytes |
| All 384 WebP variants | 52,464,036 bytes |
| Phase 8C static source build | 9,671,712 bytes |
| Phase 8D static source build | 60,280,697 bytes |

Build totals exclude the generated manifest and marker. The larger library increases the total deployment size by 50,608,985 bytes. Browsers request selected responsive variants as needed, rather than downloading the originals or all variants. No field performance measurements were collected.

## Verification

- Static build and JavaScript syntax checks passed. All 128 gallery images decoded in Chrome.
- Chrome at 360, 390, 768, 1024 and 1440 px showed no horizontal overflow. All seven navigation targets and seven filter counts were checked at every width.
- Show fewer and Show all, lightbox open/next/previous/close and a simulated missing-image fallback passed.
- Booking validation, next/back, review and edit passed. The Booking & Slot markup and form script were unchanged.
- All four existing videos loaded and advanced during short playback samples. Phone and WhatsApp targets remained the confirmed number.
- Normal and reduced-motion behaviour and the no-JavaScript fallback passed. No local browser console errors or failed local requests were observed.
- The public Drive folder listing was accessible. Individual visitor permissions and real-device playback were not tested.

## Files and local preview

Website changes are in `public/index.html`, `public/assets/css/styles.css`, `public/assets/js/data.js`, `public/assets/js/main.js`, new `public/assets/js/portfolio-data.js` and `public/assets/images/portfolio/`. Old `public/assets/images/q*.jpg` files were removed. The build excludes originals.

`scripts/portfolio-selection.txt` records the selection and captions. `scripts/prepare-portfolio.py` regenerates derivatives from the locally retained source index and originals using Pillow. `.gitignore` excludes the local source folder.

Run from the project root

```sh
node scripts/build.mjs
python3 -m http.server 8001 --bind 127.0.0.1 -d dist
```

Open http://127.0.0.1:8001 on the same computer. If the preview is already running, use the existing URL.

Phase 8E update — The project owner reports client approval of the website and its portfolio content, covering the selected Drive photographs. Individual photographer/model releases and other asset rights were not supplied and remain unverified. See the Phase 8B approval record. No hosting, publishing or external account changes were made.
