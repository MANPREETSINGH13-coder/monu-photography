# Phase 7D — WhatsApp Cloud API preparation

## Status

Planning and technical preparation only. The sole business number is +91 97935 18065. The Phase 7E modules are offline groundwork. No Meta account, number, credentials or live messaging has been connected. The website Booking & Slot form remains independent and unchanged.

## Verified platform requirements

Meta's [getting-started guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started) describes a Meta developer account, app with the WhatsApp use case, Business Portfolio and WhatsApp Business Account (WABA). The app is associated with the messaging account. The registered business phone has a separate phone-number ID. Account-specific verification, display-name review, permissions, billing and app review depend on the onboarding route.

- Confirm ownership of the specified number and access to its verification method. Meta documents phone verification by supported code delivery and registration for Cloud API.
- Check the number's current app/provider registration with the owner. Business App coexistence is an available platform capability, subject to account and onboarding eligibility. Confirm the route in Meta's dashboard before changing an existing registration. Do not migrate or deregister without owner approval.
- Arrange an approved business application identity and access token with the applicable WhatsApp messaging and management permissions. The token is for the backend. The phone-number ID and WABA ID are identifiers, not the displayed phone number.
- Obtain a supported Graph API version and confirm the account's billing setup. Do not assume a test token is suitable for ongoing use.

## Webhook and environment

Meta's [webhook documentation](https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks/) requires a public HTTPS endpoint with a valid certificate for verification and event notifications. The host must complete the provider's verification process and subscribe the app to the WABA's message events. Incoming message and status notifications are distinct.

The current `webhook-events.mjs` handles accepted event payloads, filters by configured business ID and routes messages to the conversation engine. It does not implement the public HTTP listener or provider verification. Those require an approved hosting integration before activation. The static site cannot receive webhooks.

Backend environment names are listed in `whatsapp-assistant/.env.example`. They cover the fixed business number, phone-number ID, WABA ID, Graph version, access token, database path and explicit sending enablement. No credentials are supplied. Provider verification material must be managed by the hosting implementer outside the website. Keep production values out of source files and browser code.

## Conversation and storage

The engine asks for name, event type, date, location, services, package preference, budget, contact number and additional requirements. It validates inputs and presents a summary for confirmation. Event selection uses a Cloud API interactive list, with numbered text replies as an alternative. Customers can edit, restart, cancel or request a human. The assistant never invents prices or confirms availability.

The SQLite store records conversation state, recent messages, confirmed enquiries, handoffs and an outbox. Message IDs prevent repeated events from creating duplicate replies or leads. A single worker sends queued messages and marks uncertain or expired sends for staff review. The local staff tool supports handoff review and replies. Agree on retention and staff responsibilities before collecting real customer data.

## Pricing and messaging windows

Meta's [pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) states that non-template messages are limited to the 24-hour customer-service window, refreshed by a user message or call. Outside it, an appropriate approved template is required. The current worker holds expired free-form replies for review and does not send templates.

Meta's published pricing effective October 1, 2026 includes a monthly free tier of 1,000 delivered service messages per business phone number, with charges thereafter for standard eligible accounts. Rates vary by category and recipient market. Marketing, utility and authentication templates have their own rules and rates. Confirm the current rate card, account eligibility, payment method and any provider fees before activation. The business has not approved outbound campaigns or reminders.

## Owner activation checklist

1. Confirm ownership, current number registration, coexistence eligibility and continuity requirements.
2. Approve the Meta portfolio, WABA, app, display name, billing and any applicable review. Register only +91 97935 18065 through the approved route.
3. Record the actual phone-number ID and WABA ID. Arrange backend access and the supported API version with the approved implementer.
4. Approve hosting, the provider-verified HTTP listener, persistent database, single outbox worker, staff handoff process and retention policy.
5. Connect the listener to the accepted-event handler and subscribe to message events. Keep sending disabled until a controlled test is approved.
6. Test inbound and outbound delivery, duplicate events, edits, cancellation, human handoff, expired windows and staff review with approved participants.
7. Obtain owner acceptance before enabling routine operation. Monitor delivery and resolve failed sends.

## Blockers

Account access, number eligibility, onboarding, provider credentials, hosted HTTP integration, worker hosting, billing, staff ownership and live acceptance remain unconfirmed. No live test has been performed.

## Additional references

- [Platform overview and coexistence entry point](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview)
- [Phone-number registration reference](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/register)
- [Interactive messages](https://developers.facebook.com/docs/whatsapp/guides/interactive-messages)
