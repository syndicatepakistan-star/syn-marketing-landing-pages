/**
 * Which email offer brought this visitor (the-syndicate.com has the same file for its own links).
 *
 * Email links end in `?utm_source=email&utm_campaign=<offer>`, e.g. `m1-offer-a`. The offer is
 * kept for 30 days and handed to the-syndicate.com, which saves it with the sale.
 */

const STORAGE_KEY = "syndicate_email_campaign";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 30;
const OFFER = /^[a-z0-9][a-z0-9_-]{0,63}$/;

let landed = "";

/** Call once at startup, before the router can change the URL. The latest email link wins. */
export function initEmailCampaign(): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  if ((params.get("utm_source") || "").trim().toLowerCase() !== "email") return;
  const offer = (params.get("utm_campaign") || "").trim().toLowerCase();
  if (!OFFER.test(offer)) return;
  landed = offer;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ offer, savedAt: Date.now() }));
  } catch {
    // Storage blocked: the offer still counts for this visit.
  }
}

/** Offer name, or empty when this visitor did not come from an email link. */
export function getEmailCampaign(): string {
  if (landed || typeof window === "undefined") return landed;
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null") as {
      offer?: unknown;
      savedAt?: unknown;
    } | null;
    if (typeof saved?.offer !== "string" || typeof saved.savedAt !== "number") return "";
    if (Date.now() - saved.savedAt > MAX_AGE_MS) return "";
    return OFFER.test(saved.offer) ? saved.offer : "";
  } catch {
    return "";
  }
}

/** Field merged into the `/api/landing/checkout-session` body. */
export function emailCampaignCheckoutFields(): { email_campaign?: string } {
  const offer = getEmailCampaign();
  return offer ? { email_campaign: offer } : {};
}

/** Put the offer on a the-syndicate.com URL so it survives the domain change. */
export function withEmailCampaign(href: string): string {
  const offer = getEmailCampaign();
  if (!offer || !href) return href;
  try {
    const url = new URL(href);
    if (url.hostname !== "the-syndicate.com") return href;
    url.searchParams.set("utm_source", "email");
    url.searchParams.set("utm_campaign", offer);
    return url.toString();
  } catch {
    return href;
  }
}
