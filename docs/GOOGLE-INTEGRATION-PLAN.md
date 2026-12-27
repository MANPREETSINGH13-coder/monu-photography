# Phase 4A — Google integration preparation

## Scope

Planning only. Phase 2C remains unchanged. No Google account, credentials, external services or deployment have been created.

## Current enquiry flow

The four-step form in public/index.html and public/assets/js/form.js collects

- Your details — full name, email and phone/WhatsApp, all required.
- Wedding details — required date and city/venue, optional functions and event days.
- Service requirements — at least one service.
- Budget and notes — estimated budget, additional requirements, preferred contact and required contact consent.

The form validates each step locally. Review creates a summary and a date-plus-random reference. Visitors can edit, open WhatsApp, email the enquiry, or share/download an image. The site does not currently save leads to a server or Google Sheets. Opening a sharing action does not confirm delivery or booking.

## Proposed Sheets schema

Use one row per accepted enquiry in a Leads sheet.

| Column | Meaning |
|---|---|
| enquiry_id | Unique server-assigned reference |
| name | Visitor's full name |
| phone | Phone as text, retaining country code or leading zero |
| event_type | Selected functions or event type |
| event_date | Calendar date, YYYY-MM-DD |
| location | City and venue |
| message | Additional requirements |
| submission_date | Server-recorded timestamp with timezone |
| lead_status | New, Contacted, Quoted, Booked, Closed |

Optional columns after client approval include email, services, event days, budget and preferred contact. Keep consent and its wording/version available for the agreed enquiry process.

## Future flow

After approval, a backend or serverless endpoint can accept the enquiry, validate the submitted fields, assign a reference and write a row to the designated spreadsheet. Return the reference and success only after the write completes. Keep the existing review and sharing options available. Google Forms is optional and can be evaluated separately if staff need a form-based intake route.

## Duplicate prevention and errors

- Use a stable submission identifier for each attempted submission. A retry with the same identifier should return the existing reference.
- Flag possible repeat enquiries with matching phone, date and event type for staff review. A legitimate second enquiry must remain possible.
- Check required fields, date, contact format, selected services and consent on the receiving side. Return field-specific messages for invalid entries.
- On a temporary write failure, retain the visitor's entered details and offer retry or the existing sharing options. Avoid reporting success before the row is saved.
- Test duplicate retries, invalid entries, unavailable Sheets and successful submissions before release.

## Drive layout

Create only after client approval. Suggested folders

- Monu Photography & Event
  - Approved Website Media
    - Photography
      - Weddings
      - Pre-Weddings
      - Bridal and Candid
    - Videos
      - Originals
      - Website Exports
      - Posters
    - Logos and Brand
    - Approved Documents
  - Pending Client Review

Keep an approval register with filename, approver, approval date, permitted uses and restrictions. Only approved exports are candidates for website use.

## Setup prerequisites and later steps

1. Confirm the client-owned Google account, spreadsheet owner, Drive owner and staff responsible for leads.
2. Agree on required columns, status names, retention period and whether Google Forms is needed.
3. After authorization, arrange the Google Sheets and Drive API access needed by the chosen backend. The setup will require an appropriate Google Cloud project and an approved application identity or consent arrangement. No credentials are created in this phase.
4. Create the spreadsheet and folders, record their identifiers in the future backend configuration, and verify access using test data.
5. Implement the endpoint and form connection only after separate approval, then test with fictional enquiries before accepting real ones.

## Privacy decisions

Tell visitors what information is collected, why it is used and who receives it. Collect only agreed fields. Agree on staff access, retention and deletion procedures with the client. Keep real enquiry data out of test documents and avoid recording full messages in routine operational logs. Obtain permission before publishing identifiable client media.
