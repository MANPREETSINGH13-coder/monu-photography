# Phase 8E — Production readiness and deployment audit

## Decision

**NO-GO for public deployment today.** The local static build and functional QA passed. The project owner reports client approval of the website and portfolio content. Public launch still needs explicit release authorization, confirmation of applicable media rights and restrictions, and acceptance of the enquiry delivery process. Domain and hosting ownership are not yet confirmed. No deployment, account connection, purchase or DNS change was made.

The audit continued from `codex/phase-8d-real-portfolio` at `2895594` on branch `codex/phase-8e-production-readiness`. Existing commits, tags and untracked client documents remain intact.

## Portfolio verification

- Reviewed contact sheets of all 128 selected WebP photographs. This was a visual review at thumbnail scale, not a full-resolution retouching review.
- Decoded and checked dimensions of all 384 WebP variants. Each variant has a unique referenced path, and every referenced file exists in the build. No unreferenced portfolio variants were found.
- The gallery contains Wedding 25, Bridal 18, Pre-Wedding 37, Engagement 27, Black & White 6, and Portraits & Candid 15. All contains 128.
- The former `q*.jpg` sample files and references are absent from the live gallery and public assets. The remaining JPEGs are the logo and four existing film posters. The posters are video stills, not gallery photographs. Independent provenance and rights for the retained videos and posters were not established by this audit.
- All 128 default images decoded in Chrome. The local build matches the source bytes for all 400 files.

## Build size

All sizes below are decimal bytes unless stated otherwise. Build sizes exclude local build metadata.

| Change since Phase 8C | Bytes |
|---|---:|
| Phase 8C public files | 9,671,712 |
| Added 384 WebP variants | +52,464,036 |
| Added portfolio data JavaScript | +37,071 |
| Removed 24 old gallery JPEGs | −1,892,421 |
| Net size change in existing files | +299 |
| Phase 8E static files | 60,280,697 |

The three responsive sets are 5,105,144 bytes at 480 px, 14,860,712 at 960 px and 32,498,180 at 1600 px. Each is referenced in the responsive image data and is retained. The 4.2 GiB original JPEG collection, contact sheets, source scripts, documentation and backend are outside `dist/`. No original client assets were deleted.

The previous build also included a 67,606-byte manifest and 40-byte marker inside `dist/`. The build now stores its manifest in ignored `.monu-build/manifest.json`, leaving only the 400 website files in the output. Repeat builds passed.

### Observed initial transfer

Chrome local cold-cache samples, 900 px viewport height, device scale factor 1, captured after 6.5 seconds without scrolling. External HTTPS requests were blocked for repeatability. Transfer sizes include browser-reported response overhead. These are local observations, not CDN or field measurements.

| Width | Image bytes | Local resource bytes | Document bytes |
|---|---:|---:|---:|
| 360 | 326,787 | 414,758 | 15,375 |
| 390 | 368,057 | 456,028 | 15,375 |
| 768 | 400,155 | 488,126 | 15,375 |
| 1024 | 438,729 | 526,700 | 15,375 |
| 1440 | 469,535 | 557,506 | 15,375 |

The resource column includes images, scripts and styles. Video files load on playback. Scrolling, opening the lightbox, higher pixel density, external fonts and cache behaviour change actual transfers. Total output size is not the initial page download.

## Approval record

The Phase 8B record previously showed pending sign-off. In Phase 8E the project owner reported that the client approved the website and portfolio content. This includes the selected Drive photographs as reported. The Phase 8B and 8D records now reflect that report. The client approver and approval date were not supplied.

No individual photographer or model releases, music rights or separate asset-level permission records were supplied. Confirm applicable permissions and restrictions for public use, including retained films, audio, logo and identifiable people. Do not treat the reported blanket approval as evidence of individual releases.

## Production configuration

| Setting | Value |
|---|---|
| Platform | Cloudflare Pages, static site |
| Repository root | Monu Photography repository root |
| Framework preset | None |
| Build command | `node scripts/build.mjs` |
| Build output directory | `dist` |
| Runtime | Node.js 22.13 or newer for the project; Pages build image documents Node 22.23.4 as its default |
| Build environment variables | None required; optionally set `NODE_VERSION` to a supported 22.x version |
| Frontend runtime variables | None |
| Production branch | Select the owner-approved release branch only after authorization |
| Custom domain | Pending owner selection |

The build requires no package installation. The output contains `index.html`, CSS, JavaScript, WebP images, logo, film posters and MP4 files. The largest file is 3,381,466 bytes, below the documented Pages 25 MiB per-file limit. 400 files are below the documented Free plan limit of 20,000. Recheck limits before launch.

The separate WhatsApp backend is excluded. Static Pages hosting does not activate it or supply its persistent database and worker. The existing form prepares a summary and opens WhatsApp on the visitor's action. No server-side lead storage is active.

### SEO and domain

Title, description, Open Graph text, favicon and viewport are present. No canonical URL, sitemap or project robots.txt is provided. Once the owner confirms the final hostname, prepare the canonical URL and sitemap for that hostname and decide whether a robots.txt is needed. No fake domain was added.

Cloudflare documents separate requirements for apex domains and subdomains. An apex domain requires a Cloudflare zone and nameserver setup; a subdomain can use a CNAME to the Pages hostname. The owner must approve any future domain and DNS work. Confirm HTTPS and the preferred hostname after an authorized release.

Official references

- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/build-image/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/custom-domains/

## Local QA

| Check | Result |
|---|---|
| Build and repeat build | Passed, 400 files and 60,280,697 bytes |
| JavaScript syntax | Passed |
| Chrome 360, 390, 768, 1024, 1440 px | All seven navigation targets and six category filters plus All passed; no horizontal overflow |
| Gallery | Show fewer, Show all, lightbox next/previous/close and simulated missing-image fallback passed |
| Videos | Four posters loaded and playback advanced in short samples |
| Booking & Slot | Validation, next/back, consent, review and editing passed |
| FAQs | Four details controls opened and closed |
| Contact and Drive | Phone and WhatsApp targets use +91 97935 18065. Both Drive CTAs have the supplied URL and new-tab attributes |
| Console and local requests | No errors or failed local requests observed |
| Motion and no-JavaScript | Reduced-motion and fallback checks passed |
| Offline backend tests | 7 passed, no live messages sent |

Browser tests used local Chrome emulation. Physical devices, other browsers, full-length playback, live message delivery and individual Drive visitor access remain unverified. No real enquiry was sent.

## Remaining release steps

1. Record the client's release authorization and confirm applicable media rights and restrictions. Website and portfolio approval has been reported; individual releases remain unverified.
2. Confirm the owner accepts the existing WhatsApp-based enquiry flow and its privacy wording. Agree on any production lead handling before launch.
3. Choose the domain, hosting owner and approved release branch. Complete canonical and sitemap work once the hostname is known.
4. After authorization, configure Pages with the settings above, verify HTTPS and test the approved release on real devices. Keep a known-good commit and build for rollback.
5. If WhatsApp automation is wanted, complete the separate Meta onboarding, backend hosting and end-to-end acceptance process. It remains inactive.

For local review, run `node scripts/build.mjs` and `python3 -m http.server 8001 --bind 127.0.0.1 -d dist`, then open http://127.0.0.1:8001.
