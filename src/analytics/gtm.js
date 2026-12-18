/**
 * Analytics: GA4 (gtag.js) + Meta Pixel — both loaded in index.html.
 *   GA4 measurement ID: G-HHF14WMV6B
 *   Meta Pixel ID:      1427057339619200
 *
 * Events must be sent with gtag('event', ...). A plain dataLayer.push({ event })
 * is only understood by Google Tag Manager, which this site does not use.
 *
 * GA4 page views are automatic (config call + Enhanced Measurement history
 * events). Meta PageView for in-app navigation is sent by AnalyticsTracker.
 *
 * Never pass patient details (name, phone, treatment) as parameters.
 */

// Website events that also count as a Meta standard event.
const META_EVENTS = {
  generate_lead: 'Lead',
  phone_call_click: 'Contact',
  whatsapp_click: 'Contact',
  google_maps_click: 'FindLocation',
}

export function trackEvent(eventName, parameters = {}) {
  if (typeof globalThis.gtag === 'function') {
    globalThis.gtag('event', eventName, parameters)
  }
  const metaEvent = META_EVENTS[eventName]
  if (metaEvent && typeof globalThis.fbq === 'function') {
    globalThis.fbq('track', metaEvent, parameters.form_name ? { content_name: parameters.form_name } : {})
  }
}

/** Meta PageView for client-side route changes (the first one is sent by index.html). */
export function trackMetaPageView() {
  if (typeof globalThis.fbq === 'function') {
    globalThis.fbq('track', 'PageView')
  }
}

/**
 * @deprecated GTM removed — GA4 gtag is loaded directly in index.html.
 * Kept as no-op so existing imports don't break.
 */
export function initializeGtm() {
  // No-op: GA4 gtag.js is loaded in index.html <head>
}
