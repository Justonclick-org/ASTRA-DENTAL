# Analytics Setup (GA4 + Meta Pixel, no GTM)

GA4 (`G-HHF14WMV6B`) is loaded directly with gtag.js in `index.html`. Google Tag Manager is **not** installed.
Events are sent with `gtag('event', ...)` from `src/analytics/gtm.js` (`trackEvent`).
Page views are automatic: the first from the gtag config, later SPA route changes from GA4 Enhanced Measurement
("Page changes based on browser history events" must stay ON in the GA4 web stream settings).

If GTM is added later, move the GA4 tag into GTM and remove the gtag snippet from `index.html`, or events will be counted twice.

## Events Emitted by the Website

| Event | Trigger | Parameters |
| --- | --- | --- |
| `page_view` | Automatic (GA4) | — |
| `service_page_view` | Visit to a treatment page | `service_name`, `page_path` |
| `phone_call_click` | Click on a `tel:` link | `link_url` |
| `whatsapp_click` | Click on a WhatsApp link, or appointment form handoff | `link_url`, `source` |
| `google_maps_click` | Click on a Google Maps link | `link_url` |
| `form_start` | First focus in appointment, contact, or smile consultation form | `form_name` |
| `generate_lead` | Valid submit of appointment, contact, or smile consultation form | `form_name`, `booking_method` |
| `appointment_form_submit` | Valid appointment form submit | `booking_method` |
| `appointment_booked` | Appointment request handed to WhatsApp | `booking_method`, `booking_status` |
| `contact_form_submit` | Valid contact form starts an email draft | `form_name` |

Recommended GA4 key events: `generate_lead`, `phone_call_click`, `whatsapp_click`.

## Meta Pixel (`1427057339619200`)

Base code is in `index.html` (first `PageView`). `AnalyticsTracker` sends `PageView` on each in-app route change.
`trackEvent` also sends these Meta standard events: `generate_lead` → `Lead`, `phone_call_click` / `whatsapp_click` → `Contact`,
`google_maps_click` → `FindLocation`. Only the form name is sent — never patient details.

`appointment_booked` currently means a request was prepared and handed to WhatsApp, not that the clinic confirmed a slot. The contact form opens an email draft and cannot verify that the email was sent. Do not use either as a confirmed-booking conversion until a backend or clinic confirmation callback exists. No patient name, phone, email, message, or treatment selection is sent to analytics.

## Still Required Before Production

- Supply the GTM container ID, GA4 measurement ID, Google Ads conversion ID/labels, and Meta Pixel ID.
- Decide and implement consent handling before firing advertising/marketing tags. The current website has no consent manager or Consent Mode integration.
- Add a server-side or form-provider submission path if contact inquiries need reliable delivery and measurable successful submissions.
- After deployment, verify the domain/property in Search Console, submit `/sitemap.xml`, and inspect canonical/indexing reports.
- Configure the domain's DNS and GitHub Pages custom-domain setting for `astradental.co.in`, then verify HTTPS works before submitting Search Console data.
- Run PageSpeed Insights/Lighthouse on production mobile and desktop. The production build includes several PNG assets above 2 MB, so image conversion/resizing and LCP review remain necessary for Core Web Vitals.