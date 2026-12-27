
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches,FINE=matchMedia("(hover:hover) and (pointer:fine)").matches;
const WA="919793518065";
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t||"Hello Monu Photography & Event, I saw your website and would like to enquire about my wedding.")}`;

// Pending client-provided Google Form responder URL. Empty uses the local enquiry form.
const BOOKING_FORM_URL="";
