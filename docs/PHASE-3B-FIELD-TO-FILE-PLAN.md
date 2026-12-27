# Phase 3B — Provisional field-to-file replacement plan

## Status

Planning only. Phase 7A records the client-provided profile details and flags unresolved items. Proposed website changes remain pending approval. No website changes, media replacements, publication or deployment are authorized at this stage. Baseline remains Phase 2C (0b331ab).

## Field mapping

| Client field | Provisional value | Existing file and element | Planned action |
|---|---|---|---|
| Business | Monu Photography & Event | public/index.html title, logo wordmark, footer and noscript contact context | Review title and wordmark naming with the client. Footer already uses the full name. |
| Business | Monu Photography & Event | public/assets/js/main.js, #info Studio label and default WhatsApp message in data.js | Keep the full name in studio details. Decide whether short branding in messages should remain. |
| Business | Monu Photography & Event | public/assets/js/form.js, shareImg footer, enquiry heading and text | Align share output with approved business naming. |
| Address | Near Durga Bakery, Basement, Ghanta Ghar, Shahjahanpur, Uttar Pradesh 242001 | public/assets/js/main.js, #info Studio | Use the supplied wording after approval. |
| Address | Same as above | public/assets/js/main.js, MAP destination | Request or confirm the precise map pin. The supplied address alone does not verify the existing link. |
| Phone | 09793518065 | public/index.html, call button and noscript call link; public/assets/js/main.js, #info Call; public/assets/js/form.js, shareImg footer | Existing displayed number matches. Keep tel:+919793518065 consistent. |
| WhatsApp | +91 97935 18065 | public/assets/js/data.js, WA and wa(); public/index.html, noscript link; public/assets/js/main.js, #info and data-wa links; public/assets/js/form.js, enquiry sharing | Existing number matches. Preserve direct WhatsApp links and prefilled enquiry behavior. No API integration. |
| Email | NEEDS CLIENT CONFIRMATION — monuphotographyup27@gmail.com or monuphotography27@gmail.com | public/assets/js/data.js, MAIL; public/index.html, noscript mail link; public/assets/js/main.js, #info; public/assets/js/form.js, email action | Hold all email references until the client confirms the correct address. |
| Instagram | @monuphotography7311140111 | public/index.html, footer and noscript links; public/assets/js/main.js, #info Instagram | Existing handle matches. Keep profile URL and displayed handle aligned. |
| Tagline | We Make Memories | public/index.html, hero h1 “We make memories.” and opening gate “WE MAKE MEMORIES” | Align wording and capitalization after approval while retaining the hero line break and visual treatment. |
| Specialities | Cinematic Wedding & Pre Wedding Films, Candid Wedding Photography | public/index.html, hero eyebrow, introduction and service labels; title and description text | Use approved speciality wording in the hero and page title. Confirm whether other existing service labels remain. |
| Specialities | Same as above | public/assets/js/main.js, SV service cards; public/assets/js/form.js, SVCS options | Review descriptions and option labels against confirmed scope. Preserve existing form values and service functionality until approved. |
| Owner/signature | Ajay Soni | public/index.html, #about; potential enquiry share signature in public/assets/js/form.js | Confirm where the signature should appear before adding it. |
| Experience | 13 years | public/index.html, #about | Include supplied experience after approval. Studio story and team details remain pending. |
| Working hours | 10:00 AM to 8:30 PM | public/assets/js/main.js, #info | Plan a studio hours entry after approval. Days of operation are not supplied. |
| Owner/contact number | 7311140111 — NEEDS CLIENT CONFIRMATION | No current verified contact placement | Confirm purpose and display permission. Do not change phone or WhatsApp. |
| Services | Wedding Photography & Cinematography, Modeling & Portfolio, Baby, Maternity, Product, Pre-Wedding, Birthday & Events, Portrait & Family, Commercial Photography & Videography, Photo & Video Editing | public/assets/js/main.js, SV; public/assets/js/form.js, SVCS | Plan service cards and enquiry options with the client. Inclusions and availability remain pending. |
| Additional wedding services | Bridal & Candid Portraits, Engagement, Ring Ceremony, Haldi, Mehendi, Sangeet, Destination Weddings, Drone Photography | public/assets/js/main.js, SV; public/assets/js/form.js, FUNC and SVCS | Review grouping and form options before changing them. |
| Travel charges | Travel charges apply | public/index.html, #packages FAQ and policy placeholder | Amount and calculation NEEDS CLIENT CONFIRMATION. |
| Delivery | Delivery timeline depends on client data | public/index.html, #packages policy placeholder | Preserve supplied wording. Specific timelines remain pending. |
| Advance payment | 80% before wedding | public/index.html, #packages policy placeholder | Remaining payment terms NEED CLIENT CONFIRMATION. |
| Date change/cancellation | Notice 1 month before | public/index.html, #packages policy placeholder | Confirm any further terms before publishing. |
| Revisions | 2 rounds | public/index.html, #packages policy placeholder | Include after approval. |
| Ownership | Ownership transfers after full payment | public/index.html, #packages policy placeholder | Confirm scope of ownership transfer before publishing. |
| Facebook and YouTube | NEEDS CLIENT CONFIRMATION | No current social link placement | Obtain exact links before planning additions. |

## Pending inputs

- Correct email address and intended use of 7311140111 — NEEDS CLIENT CONFIRMATION.
- Exact Facebook, YouTube and Google Maps links — NEEDS CLIENT CONFIRMATION.
- Package names, inclusions and prices; travel charge amount and calculation — NEEDS CLIENT CONFIRMATION.
- Remaining payment terms, cancellation details, ownership scope, specific delivery times and service inclusions.
- Studio story and team details, booking confirmation process, enquiry wording, budget bands and consent wording.
- Original approved photographs, videos, posters and logo with publication permissions.

## Implementation gate

Wait for remaining client details and explicit approval to implement. Keep existing photos, videos, pricing placeholders and unconfirmed content unchanged. Preserve the Phase 2C baseline and all later commits. No deployment or publishing is included.
