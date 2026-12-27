# Phase 8C — Deployment preparation

## Status

Local production build verified. **Not deployed or approved for publication.** Branch `codex/phase-8c-deployment-prep` starts at Phase 8A `effa8d3`. The `phase2c` rollback tag remains at `0b331ab`. Existing untracked client documents were preserved.

## Project and build

- `public/` is the static website. HTML, CSS, JavaScript, images and videos use relative paths. The favicon uses the existing logo. The page has a title, description, Open Graph text and a mobile viewport.
- `original-demo/` is reference material. `docs/` contains phase reports and client records. Neither is included in the static build.
- `whatsapp-assistant/` is separate offline backend groundwork. It is excluded from the static build and is not active. Its runtime needs a separate hosting decision.
- Run `node scripts/build.mjs` from the project root. Node 22.13+ is recommended. The script checks literal local asset references in HTML and JavaScript, copies `public/` to `dist/` and writes a SHA-256 file manifest. No dependency installation is needed. The generated marker allows repeat builds.
- Preview with `python3 -m http.server 8001 --bind 127.0.0.1 -d dist`. Publish only the approved static output after authorization, never the whole repository. The build includes existing media and does not establish permission to publish it.
- Booking & Slot markup and scripts are unchanged. The local form provides a review flow. Confirm the intended production enquiry handling with the owner before launch. No live submission service is added by this build.

## Local verification

| Check | Result |
|---|---|
| Build and repeat build | Passed, 39 source files, 9,671,712 bytes |
| Source/output comparison | All 39 source files byte-identical |
| Literal asset references | Passed build checks |
| JavaScript syntax | Passed for website scripts and build script |
| Offline WhatsApp tests | 7 passed, no live messages |
| Chrome at 360, 390, 768, 1024, 1440 px | Navigation, filters, Show All and lightbox passed; no horizontal overflow |
| Booking & Slot | Required fields, next/back, consent, review and edit passed |
| Videos | Four posters loaded and playback advanced in short samples |
| Motion and no-JavaScript fallback | Normal animation advanced; reduced-motion and fallback checks passed |
| Browser requests | No local console errors or failed local requests observed |

Chrome emulation is not physical-device testing. External destinations were not contacted in this run. The Drive URL and contact destinations were checked in earlier QA, which cannot establish access for every visitor.

## Hosting options

- Cloudflare Pages is a candidate for static hosting. Its documented free limits include 20,000 files and 25 MiB per asset. Check current limits and commercial terms before selection. Configure the build command as `node scripts/build.mjs` and output directory as `dist` if the owner chooses it.
- Netlify is another candidate. Its free plan has metered credits and sites can pause at the limit. Check expected video traffic and current plan terms. The same build command and output directory apply.

Official references checked 2026-12-27

- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://www.netlify.com/pricing/

No account, plan or domain was purchased or connected.

## Release requirements

1. Obtain written client sign-off on business details, wording, services, FAQs, booking experience, contact destinations and responsive appearance.
2. Record permission for each photo, video, logo, music track, identifiable name and any testimonial. Confirm Drive folder access for intended visitors. Keep unapproved assets out of any public release.
3. Confirm package prices and inclusions, travel charges, remaining payment terms, delivery timelines, cancellation/date-change and revision policies. Do not publish unconfirmed details.
4. Confirm the enquiry destination, retention and consent wording with the owner. The existing local review form has no new server-side submission integration. Arrange a separate qualified privacy and security review before release. No credential discovery or security assessment was performed here.
5. Obtain domain ownership and hosting approval. Choose the canonical hostname, arrange DNS and HTTPS through the selected host, and confirm certificate availability. Add canonical and sitemap URLs only after the domain is confirmed.
6. Test the approved release on the chosen host after authorization, including contact links, media playback and real mobile browsers. Keep a dated copy of the approved build and its commit.
7. Roll back by selecting the prior approved host deployment or rebuilding the recorded Git commit. Retain the phase2c tag and release artifacts. No rollback deployment was performed.

## WhatsApp dependencies

Automation remains inactive. The target is +91 97935 18065 only. The owner must confirm number eligibility and Business App coexistence, complete Meta Business Portfolio and WhatsApp Business Account onboarding, approve billing and permissions, and arrange backend credentials and phone-number ID. A separately hosted webhook adapter, persistent storage, single worker, staff handoff process and retention policy are still needed. Complete owner-approved end-to-end testing before activation. See the Phase 7D plan and README. No credentials or accounts were connected.

## Remaining approval

Final client sign-off, individual media permissions, production enquiry handling, hosting/domain selection and Meta activation are pending. No deployment was performed.
