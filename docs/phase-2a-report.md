# Phase 2A: split with no visual or behaviour change

- CSS moved to one file, JS to four files, 33 media files written to public/assets.
- Reassembled CSS and JS match the original byte for byte (media paths reversed).
- Full-page screenshots (reduced motion) at 360, 768, 1024, 1440 px: 0 differing pixels.
- Gate, petals, filters, lightbox, deck, video loading, quote buttons, WhatsApp link,
  image download: same results as the original, via file and local server.
- The logo also stays inline in data.js so "Share as image" works when opened as a file.
- Known bugs, watermark and demo branding are intentionally unchanged (Phase 2B).
- Not tested: real phones, Safari, real WhatsApp/email delivery, Google Fonts loading.
