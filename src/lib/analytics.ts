/**
 * Google Tag Manager for the marketing landings.
 *
 * Same container as the main site (Frontend-Dashboard DeferredGtm.tsx), so GA4 / Meta /
 * Ads tags configured there also cover the landings. gtm.js is deferred until the first
 * user interaction or a 12s floor (whichever comes first) to keep mobile TBT low; events
 * pushed earlier wait in `dataLayer` and are processed when GTM loads.
 *
 * Consent follows the main site: the `syndicate_cookie_consent` key ("accepted" or
 * "essential") is honoured if present; an unknown value disables GTM.
 */

export const GTM_ID = "GTM-WBW2KZV6";
const CONSENT_KEY = "syndicate_cookie_consent";
const GTM_LOAD_FLOOR_MS = 12000;

type DataLayerEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[];
  }
}

let loadScheduled = false;
let loaded = false;

function consentAllowsGtm(): boolean {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === null || v === "accepted" || v === "essential";
  } catch {
    return true;
  }
}

function dataLayer(): DataLayerEvent[] {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

function injectGtm() {
  if (loaded) return;
  loaded = true;
  dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

/** Call once at startup. Schedules gtm.js on first interaction or after the floor. */
export function initAnalytics() {
  if (typeof window === "undefined" || loadScheduled) return;
  if (!consentAllowsGtm()) return;
  loadScheduled = true;

  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
  const trigger = () => {
    events.forEach((e) => window.removeEventListener(e, trigger));
    window.clearTimeout(timer);
    injectGtm();
  };
  const timer = window.setTimeout(trigger, GTM_LOAD_FLOOR_MS);
  events.forEach((e) => window.addEventListener(e, trigger, { once: true, passive: true }));
}

export function trackEvent(event: string, params: DataLayerEvent = {}) {
  if (typeof window === "undefined" || !consentAllowsGtm()) return;
  dataLayer().push({ event, ...params });
}

/** SPA page view (configure a GTM Custom Event trigger on `landing_page_view`). */
export function trackPageView(path: string) {
  trackEvent("landing_page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    page_referrer: document.referrer || undefined,
  });
}
