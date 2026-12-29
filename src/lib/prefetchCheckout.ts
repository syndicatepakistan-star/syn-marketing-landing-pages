/**
 * Prefetch Stripe Checkout sessions for Unlock CTAs.
 *
 * Isolated from demo warm/play (`warmDemo.ts`) — never touches video/CDN.
 * Never loads stripe.js on the landing — only creates a session URL via API
 * and navigates to Stripe-hosted Checkout when ready.
 */

import { creatorCacheKey, creatorCheckoutFields } from "@/lib/creatorCredit";
import { emailCampaignCheckoutFields, getEmailCampaign } from "@/lib/emailCampaign";
import { stripeTestCheckoutFields } from "@/lib/stripeTestMode";

const SYNDICATE_SITE = "https://the-syndicate.com";
const PREFETCH_API = `${SYNDICATE_SITE}/api/landing/checkout-session`;
const SESSION_TTL_MS = 90_000;
/** Max wait on Unlock click for an in-flight session create before fallback. */
const CLICK_WAIT_MS = 2500;

type CacheEntry = { stripeUrl: string; expiresAt: number };

const sessionCache = new Map<string, CacheEntry>();
const inflight = new Map<string, Promise<string | null>>();
let connectionsWarmed = false;

export type CheckoutIntent = {
  plan: string;
  amount: string;
  /** Original `/checkout/buy?...` fallback href */
  buyUrl: string;
};

function cacheKey(plan: string, amount: string) {
  // Include test email so live vs test sessions never share a cache entry.
  const testEmail = stripeTestCheckoutFields().email || "";
  return `${plan}::${amount}::${testEmail}::${creatorCacheKey()}::${getEmailCampaign()}`;
}

/** DNS/TLS warm only — does not load stripe.js or create a session. */
export function warmCheckoutConnections() {
  if (connectionsWarmed || typeof document === "undefined") return;
  connectionsWarmed = true;

  const hosts = [SYNDICATE_SITE, "https://checkout.stripe.com"];
  for (const href of hosts) {
    const link = document.createElement("link");
    link.rel = "preconnect";
    link.href = href;
    link.crossOrigin = "anonymous";
    document.head.appendChild(link);
  }
}

/**
 * Parse a Syndicate unlock href into plan + amount.
 * Accepts `/checkout/buy?plan=&amount=` on the-syndicate.com.
 */
export function parseCheckoutBuyUrl(href: string): CheckoutIntent | null {
  if (!href || typeof href !== "string") return null;
  try {
    const url = new URL(href, typeof window !== "undefined" ? window.location.origin : SYNDICATE_SITE);
    if (!url.pathname.includes("/checkout/buy")) return null;
    const plan = (url.searchParams.get("plan") || "").trim();
    const amount = (url.searchParams.get("amount") || "").replace(/[^0-9.]/g, "").trim();
    if (!plan || !amount) return null;
    return { plan, amount, buyUrl: href };
  } catch {
    return null;
  }
}

export function getCachedStripeCheckoutUrl(buyHref: string): string | null {
  const intent = parseCheckoutBuyUrl(buyHref);
  if (!intent) return null;
  const hit = sessionCache.get(cacheKey(intent.plan, intent.amount));
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    sessionCache.delete(cacheKey(intent.plan, intent.amount));
    return null;
  }
  return hit.stripeUrl;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return new Promise((resolve) => {
    const t = window.setTimeout(() => resolve(null), ms);
    promise
      .then((v) => {
        window.clearTimeout(t);
        resolve(v);
      })
      .catch(() => {
        window.clearTimeout(t);
        resolve(null);
      });
  });
}

/**
 * Create (or reuse) a guest Stripe Checkout session for this Unlock href.
 * Failures are silent — caller keeps using `/checkout/buy`.
 */
export function prefetchCheckoutSession(buyHref: string): Promise<string | null> {
  const intent = parseCheckoutBuyUrl(buyHref);
  if (!intent) return Promise.resolve(null);

  warmCheckoutConnections();

  const key = cacheKey(intent.plan, intent.amount);
  const cached = getCachedStripeCheckoutUrl(buyHref);
  if (cached) return Promise.resolve(cached);

  const existing = inflight.get(key);
  if (existing) return existing;

  const task = (async () => {
    try {
      const res = await fetch(PREFETCH_API, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: intent.plan,
          amount: intent.amount,
          currency: "USD",
          ...stripeTestCheckoutFields(),
          ...creatorCheckoutFields(),
          ...emailCampaignCheckoutFields(),
        }),
        credentials: "omit",
        mode: "cors",
        keepalive: true,
      });
      if (!res.ok) return null;
      const data = (await res.json()) as { checkout_url?: string };
      const stripeUrl = typeof data.checkout_url === "string" ? data.checkout_url.trim() : "";
      if (!stripeUrl || !/^https:\/\/checkout\.stripe\.com\//i.test(stripeUrl)) {
        return null;
      }
      sessionCache.set(key, { stripeUrl, expiresAt: Date.now() + SESSION_TTL_MS });
      return stripeUrl;
    } catch {
      return null;
    } finally {
      inflight.delete(key);
    }
  })();

  inflight.set(key, task);
  return task;
}

/**
 * Resolve Stripe URL for Unlock click: cache → await in-flight (capped) → start create.
 * Keeps click path lean: no main-site SPA, no stripe.js on landing.
 */
export async function resolveCheckoutSessionForClick(
  buyHref: string,
  waitMs: number = CLICK_WAIT_MS,
): Promise<string | null> {
  const cached = getCachedStripeCheckoutUrl(buyHref);
  if (cached) return cached;
  return withTimeout(prefetchCheckoutSession(buyHref), waitMs);
}

/**
 * After first paint / idle: warm connections + prefetch primary pack Unlock only.
 * Never touches demos. Safe to call once per landing.
 */
export function schedulePrimaryCheckoutPrefetch(buyHref: string) {
  if (typeof window === "undefined") return;
  if (!parseCheckoutBuyUrl(buyHref)) return;

  const run = () => {
    warmCheckoutConnections();
    void prefetchCheckoutSession(buyHref);
  };

  const ric = (
    window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    }
  ).requestIdleCallback;

  if (typeof ric === "function") {
    ric(run, { timeout: 1800 });
  } else {
    window.setTimeout(run, 400);
  }
}
