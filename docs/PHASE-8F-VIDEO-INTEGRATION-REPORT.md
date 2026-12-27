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

## Curated Stories in Motion review

The local inbox contains only `lv_0_20261227211401.mp4`, already used in the studio selector. It was not reused as an event film. No event teaser was imported or published.

The shared Drive folder was accessible for listing. The event folders contained video files directly in the visible listings; no nested Teaser folder was shown in the folders checked. The following are candidates for review based on filenames and folder location only, not final selections.

| Drive folder | Visible filename | Size shown |
|---|---|---|
| [WEDDING](https://drive.google.com/drive/folders/1ozQovaFuyE4FseRZ2hnOhNB8E3CPYWQ7) | TEASER WEDDING.mp4 | 134.1 MB |
| [PRE WEDDING](https://drive.google.com/drive/folders/1IZI5jsFAv_ms1N16xPPqkNcMtE5WKTke) | Priyansh & Apoorva teaser.4k...mp4 | 501.6 MB |
| [ENGAGEMENT](https://drive.google.com/drive/folders/1hAfsRAOniCia8uUNS4Hcy_TRAokf4qha) | Anshay Engagement teaser.mp4 | 548.2 MB |
| [HALDI](https://drive.google.com/drive/folders/1429o4AgAkqg38SQ7oSUsKnuI93OtBkDJ) | haldi teaser (1).mp4 | 279.2 MB |
| [BIRTHDAY](https://drive.google.com/drive/folders/1gIPS3EKjYfh64Q06XTLaLELlBxkZTpXF) | birthday teaser final .mp4 | 303.6 MB |
| [ANNIVERSARRY](https://drive.google.com/drive/folders/13BIhrQg6XOqWrfFqQhwTVPmK1yRVkRlp) | Teaser (1).mp4 | 140.5 MB |

The pre-wedding preview displayed one still frame. Full footage quality, audio rights, exact filenames where truncated, durations and matching thumbnails remain unverified. No download or publication permission for these videos was established. Folder names are provisional category references.

The existing Stories in Motion player now supports a responsive, keyboard-operable selection of reviewed films, with lazy poster images, native controls and an error message. Its list remains empty until approved local files and matching posters are available. No candidate is presented as a verified selection.

The latest request placed the existing studio opening back before the hero. The Ajay Soni card returned to its static design. Only one studio player exists.

### Remaining work

Obtain explicit permission for the selected videos and any audio, and provide the approved originals in `media-inbox/`. Review the full clips, verify duration and category, create matching posters and web derivatives, and populate the film list with the strongest 4–6 distinct clips. Test real playback and switching after import.

### Verification for curated layout

- `node --check public/assets/js/main.js`, `git diff --check` and `node scripts/build.mjs` passed. The build contains 406 files, 63,249,683 bytes.
- Local Chrome at 360, 390, 768, 1024 and 1440 px showed no horizontal overflow or JavaScript exceptions. The opening studio player played and paused, the empty film state and portfolio link rendered, and the booking form remained present.
- Reduced-motion startup kept the studio video paused. Real event-film playback, poster matching, duration and switching remain untested because no approved event clips were available locally.

### Placement correction

The owner requested the studio video beside Ajay Soni again. The opening banner has been removed and the single studio player is now the background of the framed Our Story card. The original hero is first. The curated film layout remains unchanged.

The build passed with 406 files totaling 63,247,929 bytes. Local Chrome checks at 360, 390, 768, 1024 and 1440 px confirmed placement, playback, pause and clip switching, with no horizontal overflow or JavaScript exceptions. Reduced-motion startup stayed paused.

## Missing teaser diagnosis

The current film configuration is `const V=[]` in `public/assets/js/main.js`. No event video or poster URLs are configured. The section deliberately renders its empty state and portfolio link. There are no broken event URLs to repair because no event entries exist.

The project inbox contains only `lv_0_20261227211401.mp4`. The public video folder contains `team-studio.mp4` and `team-behind-camera.mp4`, both studio footage. Other local source copies are studio footage. A filename search in Downloads and Desktop found no matching event teasers. These studio clips were not substituted for event films.

Local HTTP HEAD checks returned 200 for both public MP4 files and their matching WebP posters. This confirms file delivery, not event playback. There are no configured event videos to test in the browser.

### Drive access and pending approvals

The shared folder and the following event folder listings were accessible. The visible files were directly in the event folders, with no nested Teaser subfolder shown. These are candidate filenames from the listings, not verified selections.

| Source folder | Filename | Duration | Playback |
|---|---|---|---|
| [WEDDING](https://drive.google.com/drive/folders/1ozQovaFuyE4FseRZ2hnOhNB8E3CPYWQ7) | TEASER WEDDING.mp4 | Unverified | Not tested |
| [PRE WEDDING](https://drive.google.com/drive/folders/1IZI5jsFAv_ms1N16xPPqkNcMtE5WKTke) | Teaser (2).mp4 | Unverified | Not tested |
| [ENGAGEMENT](https://drive.google.com/drive/folders/1hAfsRAOniCia8uUNS4Hcy_TRAokf4qha) | Anshay Engagement teaser.mp4 | Unverified | Not tested |
| [HALDI](https://drive.google.com/drive/folders/1429o4AgAkqg38SQ7oSUsKnuI93OtBkDJ) | haldi teaser (1).mp4 | Unverified | Not tested |
| [BIRTHDAY](https://drive.google.com/drive/folders/1gIPS3EKjYfh64Q06XTLaLELlBxkZTpXF) | birthday teaser final .mp4 | Unverified | Not tested |
| [ANNIVERSARRY](https://drive.google.com/drive/folders/13BIhrQg6XOqWrfFqQhwTVPmK1yRVkRlp) | Teaser (1).mp4 | Unverified | Not tested |

The listings do not establish permission to republish these videos or their audio. The existing approval record covers the selected photographs and does not establish rights for these specific teasers. Download controls were visible in the Drive preview; a download was not attempted because publication approval and audio rights were not established. No technical download denial was observed.

### Required to complete

Provide the approved original videos in `media-inbox/` with permission for website use and confirmation of audio rights, or provide approved silent versions. Review each full clip, measure duration and codec, extract a matching poster, prepare web derivatives and populate `V` with the verified entries. Test every actual clip and switching in the browser before marking integration complete.

The team player, engagement photographs and Booking & Slot form were left unchanged. No event videos were integrated in this diagnostic pass. No deployment or DNS changes were made.
