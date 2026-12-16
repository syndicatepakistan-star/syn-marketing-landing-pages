/** Stripe test-mode for landing Unlock CTAs (allowlisted email → test Checkout). */

export const STRIPE_TEST_EMAIL_STORAGE_KEY = "syndicate_stripe_test_email";

export function normalizeStripeTestEmail(raw: string | null | undefined): string {
  return String(raw || "")
    .trim()
    .toLowerCase();
}

/** Call once on landing boot: `?stripe_test_email=qa@…` arms this browser for test Checkout. */
export function armStripeTestEmailFromLocation(): string {
  if (typeof window === "undefined") return "";
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeStripeTestEmail(
      params.get("stripe_test_email") || params.get("email"),
    );
    if (fromQuery.includes("@")) {
      window.sessionStorage.setItem(STRIPE_TEST_EMAIL_STORAGE_KEY, fromQuery);
      window.localStorage.setItem(STRIPE_TEST_EMAIL_STORAGE_KEY, fromQuery);
      return fromQuery;
    }
  } catch {
    // ignore
  }
  return readStripeTestEmail();
}

export function readStripeTestEmail(): string {
  if (typeof window === "undefined") return "";
  try {
    const fromSession = normalizeStripeTestEmail(
      window.sessionStorage.getItem(STRIPE_TEST_EMAIL_STORAGE_KEY),
    );
    if (fromSession.includes("@")) return fromSession;
    const fromLocal = normalizeStripeTestEmail(
      window.localStorage.getItem(STRIPE_TEST_EMAIL_STORAGE_KEY),
    );
    if (fromLocal.includes("@")) return fromLocal;
  } catch {
    // ignore
  }
  return "";
}

/** Fields merged into `/api/landing/checkout-session` body. */
export function stripeTestCheckoutFields(): { email?: string; stripe_test_email?: string } {
  const email = readStripeTestEmail();
  if (!email) return {};
  return { email, stripe_test_email: email };
}

/** Append test email onto `/checkout/buy` fallback links. */
export function withStripeTestEmailOnBuyUrl(href: string): string {
  const email = readStripeTestEmail();
  if (!email || !href) return href;
  try {
    const url = new URL(href, window.location.origin);
    if (!url.pathname.includes("/checkout/buy")) return href;
    url.searchParams.set("stripe_test_email", email);
    return url.toString();
  } catch {
    return href;
  }
}
