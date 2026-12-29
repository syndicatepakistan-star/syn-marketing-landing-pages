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

import { countFunnelStep } from "@/lib/funnelCount";
import { getGrinAttribution } from "@/lib/grin";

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

/** Which creator link brought this visitor. Empty strings when there is none. */
function creatorFields() {
  const a = getGrinAttribution();
  return { creator_id: a?.creatorId ?? "", creator_link_id: a?.affiliateLinkId ?? "" };
}

/**
 * `begin_checkout` in the same shape as the main site (Frontend-Dashboard gtmCommerce.ts),
 * so the existing "CE - begin_checkout" GA4 / Google Ads / Meta tags and the
 * `DLV - checkout_*` variables get the pack and its price.
 */
export function trackBeginCheckout(input: {
  plan: string;
  itemName: string;
  amount: string;
  currency?: string;
}) {
  const value = Number.parseFloat(input.amount);
  const price = Number.isFinite(value) ? value : 0;
  const currency = (input.currency || "USD").toUpperCase();
  const item = { item_id: input.plan, item_name: input.itemName || input.plan, price, quantity: 1 };
  countFunnelStep("begin_checkout");
  if (typeof window === "undefined" || !consentAllowsGtm()) return;
  dataLayer().push({ ecommerce: null });
  trackEvent("begin_checkout", {
    ecommerce: { currency, value: price, items: [item] },
    checkout_item_id: item.item_id,
    checkout_item_name: item.item_name,
    checkout_value: price,
    checkout_currency: currency,
    page_path: window.location.pathname,
    ...creatorFields(),
  });
}

/** SPA page view (configure a GTM Custom Event trigger on `landing_page_view`). */
export function trackPageView(path: string) {
  countFunnelStep("landing_page_view");
  trackEvent("landing_page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    page_referrer: document.referrer || undefined,
    ...creatorFields(),
  });
}

/** The visitor kept the page visible for 10 seconds (`landing_engaged_10s`). */
export function trackEngaged(path: string) {
  countFunnelStep("landing_engaged_10s");
  trackEvent("landing_engaged_10s", { page_path: path, ...creatorFields() });
}
