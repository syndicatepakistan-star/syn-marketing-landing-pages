/**
 * Prefetch Stripe Checkout sessions for Unlock CTAs.
 *
 * Isolated from demo warm/play (`warmDemo.ts`) — never touches video/CDN.
 * Calls the main-site landing API (CORS) which creates a guest Stripe session
 * and returns `checkout_url`. On click we skip `/checkout/buy` when ready.
 */

const SYNDICATE_SITE = "https://the-syndicate.com";
const PREFETCH_API = `${SYNDICATE_SITE}/api/landing/checkout-session`;
const SESSION_TTL_MS = 90_000;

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
  return `${plan}::${amount}`;
}

/** DNS/TLS warm only — no Stripe session, no demo CDN. */
export function warmCheckoutConnections() {
  if (connectionsWarmed || typeof document === "undefined") return;
  connectionsWarmed = true;

  const hosts = [
    SYNDICATE_SITE,
    "https://checkout.stripe.com",
    "https://js.stripe.com",
  ];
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
        }),
        // Don't send cookies; guest checkout only. Avoids auth side-effects.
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
