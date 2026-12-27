# Phase 8A — QA report

## Environment and scope

Local preview http://127.0.0.1:8000, checkout based on dc3d1a0, branch codex/phase-8a-qa. Review date 2026-12-27. The phase2c tag remains at 0b331ab. No deployment or real enquiry submission occurred.

The website-qa skill's TinyFish automation was unavailable. Local Chrome was used for the functional and responsive checks. Widths are browser emulation, not physical device tests.

## Results

| Check | Result | Observation |
|---|---|---|
| 360, 390, 768, 1024, 1440 px | Passed | No document horizontal overflow in local checks. Home and About captures reviewed at each width. |
| Navigation and mobile menu | Passed after fix | All seven links reached their section targets. Menu opened and closed. |
| Gallery and lightbox | Passed | All six filters returned items, Show All displayed 24, and the viewer opened, advanced and closed. |
| Videos | Passed sample | Four posters loaded and each video advanced during a short playback sample. Full-length playback not tested. |
| Services and FAQs | Passed | Service quote buttons selected the corresponding form option. FAQ details opened and closed. |
| Booking & Slot | Passed | Required-field messages, next/back, review and edit worked with fictional inputs. Form markup and form.js remain unchanged. |
| Drive and contact links | Passed construction | Both Drive buttons used the supplied URL and opened in a new tab by design. HEAD returned HTTP 200. Phone and WhatsApp targets use the confirmed number. No calls or messages were sent. |
| JavaScript and assets | Passed | No local console errors or failed requests in the functional run. All 38 literal local asset references existed. |
| Reduced motion and no JavaScript | Passed | Strip motion was disabled under reduced motion. The no-JavaScript hero and contact fallback were visible. |
| HTML and SEO basics | Passed basic checks | Structural parser found no unmatched tags or duplicate IDs. One h1, viewport, description and Open Graph text were present. Static images had alt attributes. |
| Build and lint | Partial | Static site has no build step or configured linter. Node syntax checks, git diff --check and seven offline backend tests passed. |

## Issues

### QA-01 — Mobile menu accessible label remained “Open menu”

- Severity: Low
- Reproduction: At 390 px, open the menu and inspect the button's accessible label. Its expanded state was true while the label still read “Open menu”.
- Expected: The label describes the close action while open.
- Status: Fixed in public/assets/js/effects.js. Rechecked with browser cache disabled and confirmed “Close menu” when expanded.

## Unverified and blocked

- Physical iOS/Android devices, Safari and Firefox were not tested.
- Image cropping was sampled in Home and About captures. Every gallery crop and every device orientation were not visually reviewed.
- Drive HEAD does not establish access to individual files or permissions for all visitors. Instagram ownership and actual phone/WhatsApp delivery were not verified.
- No security testing, credential discovery or professional security audit was performed. The requested security/privacy assessment remains unverified and needs a separately qualified review. No real credentials or customer data were used for QA.
- Live Meta onboarding, webhook hosting and message delivery remain untested. See the Phase 7D plan.
