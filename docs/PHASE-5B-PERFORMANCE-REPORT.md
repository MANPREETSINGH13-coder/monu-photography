# Phase 5B — Performance audit and safe optimisation

## Baseline and scope

Started from 51f03b1 on codex/phase-5b-performance. No media files were changed. No deployment was performed.

## Audit

- Images are JPEGs. The 24 portfolio files are 696 pixels wide, with varying heights. Posters are 640 × 360 or 854 × 480. Images occupy about 2 MB on disk. Responsive variants require approved originals.
- Hero sources previously depended on JavaScript. Gallery and service images used native lazy loading. The animated strip repeated 12 images and could request much of the set early.
- Four MP4s occupy about 7.3 MB on disk. The player uses preload=none and loads video on playback. Posters are separate JPEGs.
- CSS is about 21 KB and JavaScript about 27 KB uncompressed. Scripts are at the end of the document. CSS and external font styles can delay rendering. Existing font URLs use display=swap.
- Risks include large early image requests, font swaps, animation work and layout shifts from images without dimensions. The opening animation can delay perceived access to content.

## Changes

- Make hero images discoverable in HTML, prioritising the central image.
- Reserve image dimensions for the strip, gallery and service cards.
- Load strip frames near the visible area using IntersectionObserver, with a load-all fallback when unavailable.
- Request asynchronous decoding for gallery, service and poster images.
- Keep existing video playback, fonts, CSS animations and visual effects.

## Local measurements

Chrome headless, localhost, cache disabled, external HTTPS requests blocked. Two runs per width, sampled after 6.5 seconds. Values below are resource transfer bytes excluding the HTML document. Measurements are local lab observations.

| Width | Before bytes | After bytes | Change |
|---|---:|---:|---:|
| 390 | 1,039,051 average | 582,472 | −44% |
| 1440 | 1,038,671 | 961,793 | −7% |

| Width | Image bytes before | Image bytes after | Video bytes |
|---|---:|---:|---:|
| 390 | 989,940 | 532,686 | 0 |
| 1440 | 989,940 | 912,007 | 0 |

Observed LCP samples ranged from 40–72 ms before and 32–60 ms after. These local values do not establish a meaningful LCP improvement. CLS samples were 0 at 390 and 0–0.0082 at 1440 before, and 0 at 390 and 0.0082 at 1440 after. No field Core Web Vitals or INP data are available. Font loading, real network conditions, device speed and longer animation runs may change results.

## Regression results

Chrome checks passed at 360, 390, 768, 1024 and 1440 pixels for document width, initial gallery, services, film selectors and enquiry structure. Gallery expansion, filtering, lightbox open/close, video element selection, mobile menu and enquiry step/back navigation passed. No JavaScript runtime exceptions were observed. Real message delivery and full video playback were not tested.

## Remaining work

Request approved high-resolution originals before producing responsive image variants. Measure on representative devices and networks after a domain and deployment are approved. Review font delivery and animation cost with real performance traces. No external analytics were added.
