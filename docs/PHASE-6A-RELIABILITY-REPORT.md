# Phase 6A — Functional reliability report

## Scope

Local functional testing from Phase 5B commit e617ac2 on codex/phase-6a-functional-reliability. The phase2c tag remains at 0b331ab. External requests were blocked in the test browser. No deployment or external service connection occurred.

## Reproducible fix

Chrome requested /favicon.ico and received a 404. Added an icon link in public/index.html pointing to the existing logo.jpg. No media, design, animation or form logic changed. The rerun produced no local console errors or failed requests.

## Results

Chrome headless was tested at 360, 390, 768, 1024 and 1440 pixels. All five widths showed no horizontal document overflow.

- Navigation — all four links reached their expected hash targets. Mobile menu opening and closing worked.
- Enquiry — required name, service and consent messages appeared. Valid test entries advanced through the steps, Back returned to the earlier step, and review and edit worked. No real enquiry was sent.
- Gallery — all six filters returned items. Show All displayed 24 images. The lightbox opened, advanced and closed.
- Videos — all four local MP4s loaded with their corresponding posters. Each advanced playback during a short sample. Reported durations were approximately 24 seconds.
- Contact links — inspected WhatsApp, telephone, email, Instagram and map link construction. External destinations were not opened or verified.
- Motion — the normal strip animation advanced over a 500 ms sample. With reduced motion enabled, strip animation was disabled and the hero remained visible.
- No JavaScript — the hero and fallback section were visible and the opening gate was hidden.
- Local resources — after the icon fix, no local console errors or failed requests were observed.

## Limitations and unresolved checks

Full-length video playback, actual message delivery, external destination ownership and real-device behaviour were not verified. The no-JavaScript fallback provides contact links and a small portfolio. It does not provide the interactive enquiry form or full gallery. Partial script-load failure was not exercised in this pass.
