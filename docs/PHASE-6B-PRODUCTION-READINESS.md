# Phase 6B — Production readiness

## Readiness summary

The Phase 6A site is a static website with a local enquiry review and direct sharing links. Local functional checks passed at five widths. It is ready for client review and launch planning. Commercial launch remains pending the decisions below.

Baseline is 0a21cb1 on codex/phase-6a-functional-reliability. The phase2c rollback tag remains at 0b331ab. This audit makes no website changes.

## Ready now

- [x] Static HTML, CSS, JavaScript and local media are available under public/.
- [x] Page title, description, Open Graph text, viewport and basic semantic labels are present.
- [x] Local navigation, gallery, lightbox, enquiry review, video samples and reduced-motion checks passed in Chrome at 360, 390, 768, 1024 and 1440 widths.
- [x] Contact links can be constructed locally. Actual destination ownership and delivery still need confirmation.
- [x] Existing media and rollback baseline are retained. Previous content and integration plans are in docs/.

## Requires client information

- [ ] Confirm the business name, address, phone, WhatsApp, email, Instagram and exact Maps pin.
- [ ] Supply the preferred domain name and confirm who will own it.
- [ ] Approve studio story, service descriptions, packages, prices or quote-only wording, booking terms, delivery times and travel charges.
- [ ] Supply original photos, videos, posters and logo with permission for each use. Confirm captions, names, dates, music rights and any restrictions.
- [ ] Decide whether enquiry sharing alone is sufficient or a stored lead workflow is required.
- [ ] Agree on enquiry fields, consent wording, recipients, retention and deletion periods, and responsibility for responding to leads.
- [ ] Supply any approved privacy notice and applicable business or legal wording. Obtain appropriate local advice where needed.

## Requires external account or credentials

- [ ] Domain registrar and hosting account owned by the client or an agreed administrator.
- [ ] Hosting must serve the static public directory on the chosen domain and provide HTTPS with certificate issuance and renewal. Hosting configuration and technical security review remain for the hosting administrator before launch.
- [ ] Google integration, if approved, needs a client-owned spreadsheet and Drive folders, a Google Cloud project and an approved application identity or user consent arrangement. Confirm ownership, access, billing and API availability with the implementer. No account has been connected.
- [ ] Official WhatsApp Cloud API, if approved, needs a Meta business account, WhatsApp Business account, eligible business phone number, application setup and appropriate permissions. Confirm onboarding, messaging eligibility, consent and any template approvals with the provider. Existing WhatsApp links do not use the Cloud API.
- [ ] Decide who will manage future application credentials, renewals and access changes. Do not place credentials in website files or handover documents.

## Requires paid service or hosting

- [ ] Budget for domain registration and renewal.
- [ ] Select a hosting plan suitable for expected traffic, media transfer, support and availability. Paid hosting may be needed; confirm plan limits and total cost before purchase.
- [ ] Estimate storage, backup and video delivery costs for approved originals and public exports.
- [ ] If integrations are approved, estimate backend, Google storage or service usage and WhatsApp messaging charges. Confirm current provider pricing before committing.
- [ ] No purchase or subscription is authorized by this checklist.

## Requires final approval

### Domain, hosting and launch

- [ ] Approve the domain, hosting provider, budget and account ownership.
- [ ] Confirm HTTPS works on the final hostname and the hosting administrator has completed the required hosting review.
- [ ] Choose the preferred hostname and confirm the intended redirect behaviour.
- [ ] Approve the release candidate and launch window. No deployment has been performed.

### Enquiries and integrations

- [ ] Verify the current WhatsApp, phone, email and social destinations with the client.
- [ ] Decide how visitors receive confirmation. Current review and share actions do not save a lead or confirm delivery.
- [ ] If lead storage is required, approve a backend project, data fields, duplicate handling, failure messages, retention and staff workflow. Test with fictional data before accepting real enquiries.
- [ ] If Google or official WhatsApp integration is required, approve its scope and account ownership separately. Test the agreed workflow before enabling it.

### Search and sharing

- [ ] Approve final page title, description, headings and social sharing copy.
- [ ] After the domain is confirmed, prepare the canonical URL, sitemap with actual public URLs and robots.txt for the final site.
- [ ] Choose an approved social sharing image and add its final public URL.
- [ ] Consider business structured data only with confirmed details. Check final metadata and search indexing settings on the launch candidate.

### Media and backups

- [ ] Approve public exports and matching video posters. Retain originals separately with the client.
- [ ] Confirm hosting storage and transfer limits support expected photo and video viewing.
- [ ] Keep a versioned copy of the site, approved media and content records. Agree on backup ownership, frequency and restoration checks.

### Browser and device acceptance

- [ ] Test current Chrome, Safari, Firefox and Edge where available.
- [ ] Test real iPhone and Android devices and desktop screens. Check touch, keyboard, focus, zoom and reduced motion.
- [ ] Check navigation, gallery filters, lightbox, all videos, enquiry validation, back/next and contact links.
- [ ] Check slow connections, media loading and JavaScript-disabled fallback. Test any future submission flow with fictional entries.
- [ ] Record results and resolve launch-blocking issues before approval.

### Release, rollback and handover

- [ ] Record the approved commit and retain the phase2c tag and subsequent release history.
- [ ] Prepare a release copy and a known-good rollback copy. Agree who can restore the previous version.
- [ ] After authorized launch, verify the final URL, HTTPS, key interactions and approved contact destinations.
- [ ] If launch checks fail, use the agreed rollback process and record the outcome.
- [ ] Hand over the source, approved media inventory, account ownership, renewal dates, maintenance contacts and update instructions.
- [ ] Obtain client acceptance and record outstanding work.

## Blockers and limitations

The domain, hosting choice, final media permissions, complete business content and enquiry operating process remain unconfirmed. Integration accounts and approval are absent. Cross-browser and real-device acceptance and final-host checks remain outstanding. This document does not certify hosting configuration or external service readiness.
