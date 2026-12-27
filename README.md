# Monu Photography & Event

The existing static website is in `public/`. Its burgundy, ivory and gold design, gallery, films and Booking & Slot form remain in place.

## Local preview

From the project directory, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1 -d public
```

Open http://127.0.0.1:8000. No frontend installation is required.

## Local production build

Use Node.js 22.13 or newer. No package installation is required.

```sh
node scripts/build.mjs
python3 -m http.server 8001 --bind 127.0.0.1 -d dist
```

Open http://127.0.0.1:8001. The generated `dist/` contains only the static website. Only `public/` is copied. The build manifest is stored locally in `.monu-build/manifest.json`, outside the deployment output. The build does not deploy or start the WhatsApp backend. Rebuilding checks the previous generated files before replacing them. Review the client approval checklist before any publication.

See `docs/PHASE-8C-DEPLOYMENT-PREPARATION.md` for hosting options and release prerequisites.

## Portfolio and contact

The Home and Our Work buttons open the client-supplied Drive folder in a new tab. The site does not embed the folder. Selected client photographs are served locally as responsive WebP files. Original JPEGs remain outside the build in the ignored `client-source/` directory. Phone and WhatsApp use +91 97935 18065. The confirmed Instagram link is in the studio contact area.

## WhatsApp assistant groundwork

`whatsapp-assistant/` contains the conversation engine, Cloud API message adapter, webhook event processing, SQLite store, single-worker outbox, server-side sender and local staff tool. It is separate from the static website. Node 22.13 or newer with `node:sqlite` is required.

Run offline tests

```sh
node --test whatsapp-assistant/test/*.test.mjs
```

The sender is inactive by default. The example environment file lists configuration names without credentials. No public webhook listener, hosted worker, Meta account connection or live activation is included. The event handler accepts already-verified provider deliveries from a future hosting adapter. The outbox supports one worker per database. Failed or expired sends are marked for staff review.

### Before activation

1. Obtain the owner's approval and confirm eligibility and existing app coexistence for +91 97935 18065. Do not migrate or deregister the number without approval.
2. Complete Meta Business Portfolio, app and WhatsApp Business Account onboarding for that number. Confirm display name, billing, permissions and any applicable review requirements.
3. Have the approved implementer provision the business phone-number ID, WABA ID, supported Graph API version and access token in the hosted backend environment. Never put credentials in `public/`.
4. Supply a hosted HTTPS webhook listener that completes Meta's provider verification and forwards accepted events to `handleAcceptedWebhook`. Subscribe the app to the WABA's message events. The static preview cannot receive webhooks.
5. Connect the handler to `openStore` on a persistent volume and run a single outbox worker using `flushOutbox` and `sendCloudMessage`. The worker entry point is `node whatsapp-assistant/worker.mjs` after activation approval. Agree on retention, staff access and review of failed sends.
6. Test inbound messages, outbound delivery, handoff, duplicate events and the full enquiry flow with the owner. Only then enable live sending and declare activation.

The local staff tool can list, inspect, reply to and close handoffs against the configured database. It is intended for an authorised operator on the backend host. Replies enter the outbox. For example, with `WHATSAPP_DATABASE_PATH` set in the operator's environment

```sh
node whatsapp-assistant/staff.mjs list
node whatsapp-assistant/staff.mjs show CUSTOMER_ID
node whatsapp-assistant/staff.mjs reply CUSTOMER_ID
node whatsapp-assistant/staff.mjs close CUSTOMER_ID
```

The reply command reads text from standard input. Staff should review delivery failures and expired messages before taking further action.

## Handover

See `FINAL-DELIVERY-REPORT.md` for test results and outstanding activation work. The `phase2c` tag and all earlier commits remain available for rollback. No deployment is included.
