# Phase 8F — Client media integration

## Status

The three engagement artworks and two silent team clips are integrated and locally tested. **Wedding film replacement remains incomplete.** The four demo entries and their public assets were removed. The section now offers the existing Drive portfolio link until verified wedding footage is supplied.

Branch `codex/phase-8f-real-client-media` continues from Phase 8E `e9395b9`. No deployment, domain or DNS changes were made.

## Engagement

The exact requested WebP filenames were not present in the available Desktop and Downloads files. The matching user-provided JPEG artworks were present and used directly, preserving their text and composition.

| Supplied JPEG | Integrated asset |
|---|---|
| WhatsApp Image 2026-12-27 at 9.09.31 PM (2).jpeg | eng-just-engaged |
| WhatsApp Image 2026-12-27 at 9.09.32 PM.jpeg | eng-vishal-suhasi |
| WhatsApp Image 2026-12-27 at 9.09.31 PM (1).jpeg | eng-king-groom |

Each has 480, 960 and 1279 px WebP variants with descriptive alt text. The three new images appear in Engagement. Existing gallery images were preserved. The original JPEGs are retained under the ignored local `client-source/engagement-input/` folder.

## Team banner

The locally available file named `monu photography & events.mp4` shows camera operators and the studio crew at a lit event. Its duplicate named `(1)` had the same file hash. The filename matches the requested Drive root candidate; the remote file identity was not independently hash-verified.

- Source duration 15.114549 seconds, portrait 1080 × 1920 at 30 fps.
- Web output `assets/video/team-studio.mp4` is 720 × 1280 at 30 fps, 15.114549 seconds, 4,815,572 bytes and has zero audio tracks.
- The poster is extracted from the output at 9.5 seconds.
- The wide banner keeps the portrait footage fully visible, with a blurred backdrop and burgundy/gold styling. It plays muted when visible, loops, pauses offscreen, and has a pause/play control.
- Reduced motion starts paused. A video-error fallback keeps the poster visible.
- The original source is retained locally in `client-source/team-source/`. The separately supplied `lv_0_20261227211401.mp4` also showed the team. The inbox follow-up integrated it as an optional second studio clip.

## Wedding films still needed

Public folder listings were inspected. WEDDING exposed seven entries, PRE WEDDING five, ENGAGEMENT eight and ANNIVERSARRY two. Candidate names include `WEDDING HIGHLIGHT 20 DEC.mp4`, `TEASER WEDDING.mp4` and `Pre Wedding In Rishikesh.mp4`. These are listing names only. Their footage, durations and soundtracks were not verified. Anniversary entries were not classified as wedding films.

No remote video or soundtrack was retrieved. Public listing access does not establish usable footage or soundtrack permissions. Please provide the selected original wedding/pre-wedding videos directly as local files, ideally silent or with audio cleared for website use. Then inspect each video, measure its duration, extract its matching poster and populate the `V` entries in `public/assets/js/main.js`. Each entry requires `title`, `durationLabel`, `video` and `poster`.

## Verification

- Production build passed with 404 files and 58,355,333 bytes, excluding local metadata.
- Chrome at 360, 390, 768, 1024 and 1440 px passed engagement image decoding, lightbox interaction, banner playback, pause/play, muted state and horizontal overflow checks.
- Reduced-motion startup, manual play and simulated banner error fallback passed.
- Player switching was exercised with temporary local team-video fixtures only. Real wedding-video switching and matching thumbnails remain unverified until source films are supplied.
- Booking validation and next/back passed. Booking markup and `form.js`, contact details and enquiry flow were unchanged.
- No local console errors or failed local requests were observed. Desktop and mobile banner screenshots were reviewed.
- No real enquiries were sent. Physical-device testing remains pending.

## Reproduction

The static build needs no media tools. To rebuild, run `node scripts/build.mjs`. The optional preparation scripts use Pillow for the provided JPEGs and macOS AVFoundation for the silent team video and poster. Their source files are retained locally outside the public build.

## Media inbox follow-up

The project initially had no `media-inbox/` directory. It was created and the explicitly supplied local `lv_0_20261227211401.mp4` was copied into it. Recursive inspection found one video. The inbox is ignored by Git and excluded from the public build.

| File | Content | Duration | Resolution | Orientation | Original bytes |
|---|---|---:|---|---|---:|
| lv_0_20261227211401.mp4 | Camera operators and studio crew at a lit event | 22.870549 s | 1080 × 1920, 30 fps | Portrait | 28,088,958 |

Eight frames were reviewed in a local contact sheet. The footage supports the studio category. It does not establish a wedding, pre-wedding or engagement highlight, so no such category was assigned. The original remained byte-identical after processing, with SHA-256 `a9e6d34067625f69be1aeb1c044f6c7b9c3184e89950068cb5d76bab4ed8f75a`.

The second silent web clip is `assets/video/team-behind-camera.mp4`, 720 × 1280, 30 fps, 22.866666 seconds and 4,814,947 bytes. Its matching poster was extracted from the output at 9.5 seconds. The original had one audio track. The web derivative has none. The existing team clip remains the default. The new Next studio clip control switches between them.

### Follow-up verification

- Both studio clips played and switched in local Chrome at 360, 390, 768, 1024 and 1440 px. Pause/play, reduced motion, poster/error fallback and no horizontal overflow passed.
- All three engagement additions decoded and opened in the lightbox. Booking validation and navigation passed.
- No console exceptions were observed. Switching canceled in-flight video requests with `net::ERR_ABORTED`; these were expected cancellations. Both clips subsequently played.
- The production build passed with 406 files and 63,245,170 bytes. Source originals remain outside the build.

### Still pending

No wedding, pre-wedding, engagement or reel footage was present in the inbox. Place the corresponding original files in `media-inbox/` for a further visual review. Unclear clips will need owner confirmation before categorization. No wedding film cards were populated with the team footage.

No deployment or DNS changes were made.

## Cinematic opening update

The existing studio section now sits directly below the fixed navigation and before the original hero. The old section position was removed. Both existing studio clips and their matching posters remain available through the clip selector. The opening uses a full-width poster backdrop, a burgundy overlay and a gentle horizontal drift. Wide screens retain the portrait footage's aspect ratio over the softened backdrop. Mobile uses a full-width crop.

Playback remains muted, looping and inline. The existing visibility-based player starts playback when visible, pauses off screen, and offers an accessible pause/play button. Reduced-motion visitors see the poster until they choose to play. The video remains preload="none" and the poster provides a fallback.

### Verification

- Local Chrome at 360, 390, 768, 1024 and 1440 px confirmed the opening precedes the hero, only one studio player exists, playback advances, pause/play works, and no horizontal overflow occurs.
- Reduced-motion startup stayed paused with animation disabled and a poster available. No JavaScript exceptions were observed.
- Desktop and mobile screenshots were reviewed. The Booking & Slot form remains present and its markup and logic were unchanged.
- `node --check public/assets/js/main.js`, `git diff --check` and `node scripts/build.mjs` passed. The build contained 406 files totaling 63,247,178 bytes.
- No new media was added. No deployment, DNS changes or merge occurred.

### Our Story placement correction

The full-width opening has been removed. The original hero is first again. The existing studio player now forms the background of the Ajay Soni card in Our Story, with a burgundy gradient, gold frame, signature and compact playback controls. Both existing clips remain selectable. No additional video element or media was added.

Local Chrome checks passed at 360, 390, 768, 1024 and 1440 px for hero order, single player placement, playback, pause, clip switching and horizontal overflow. Reduced-motion startup remained paused and no JavaScript exceptions were observed. Desktop and mobile layouts were reviewed. The production build passed with 406 files and 63,245,425 bytes.
