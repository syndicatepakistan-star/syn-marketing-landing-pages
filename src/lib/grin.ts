/**
 * GRIN Affiliate SDK for the marketing landings (same script and options as the main
 * site, Frontend-Dashboard grinAffiliate.ts).
 *
 * The SDK records the creator click on this domain. The sale is reported on
 * the-syndicate.com, which cannot read this domain's storage, so the attribution is
 * also sent along when an Unlock button creates its checkout session.
 */

const GRIN_SCRIPT_SRC = "https://sdks.grin.ai/affiliate.js";

export type GrinAttribution = {
  token?: string;
  affiliateLinkId?: string;
  creatorId?: string;
  hash?: string;
  clickId?: string;
  boostId?: string;
  attributionWindow?: number;
  clientId?: string;
};

declare global {
  interface Window {
    GrinOptions?: Record<string, unknown>;
    GrinAffiliate?: { getAttribution?: () => GrinAttribution | null };
  }
}

/** SDK query param (also its storage key) for each attribution field. */
const PARAMS = {
  token: "gtok",
  affiliateLinkId: "glnk",
  creatorId: "gcid",
  hash: "grin",
  clickId: "gclk",
  boostId: "gbst",
} as const;
const WINDOW_PARAM = "gwnd";

let landed: GrinAttribution | null = null;
let started = false;

function build(read: (key: string) => string | null): GrinAttribution | null {
  const out: GrinAttribution = {};
  for (const field of Object.keys(PARAMS) as (keyof typeof PARAMS)[]) {
    const value = (read(PARAMS[field]) || "").trim();
    if (value) out[field] = value;
  }
  if (!out.hash && !(out.token && out.affiliateLinkId && out.creatorId)) return null;
  const days = Number(read(WINDOW_PARAM));
  if (Number.isInteger(days) && days >= 1 && days <= 365) out.attributionWindow = days;
  return out;
}

/** Values the SDK saved on an earlier visit: plain text or `{ value, expires }`. */
function readSdkStorage(key: string): string | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as { value?: unknown; expires?: unknown } | null;
      if (parsed && typeof parsed === "object" && "value" in parsed) {
        if (typeof parsed.expires === "number" && Date.now() > parsed.expires) return null;
        return String(parsed.value ?? "");
      }
    } catch {
      // Plain string.
    }
    return raw;
  } catch {
    return null;
  }
}

/** Call once at startup, before the router can change the URL. */
export function initGrin() {
  if (typeof window === "undefined" || started) return;
  started = true;
  const params = new URLSearchParams(window.location.search);
  landed = build((key) => params.get(key));

  window.GrinOptions = {
    debug: false,
    attributionWindow: 90,
    trackOnLoad: true,
    useLocalStorage: true,
    useCookies: true,
  };
  const s = document.createElement("script");
  s.id = "grin-affiliate-sdk";
  s.async = true;
  s.src = GRIN_SCRIPT_SRC;
  document.head.appendChild(s);
}

/** True when this page view came from a GRIN creator link. */
export function landedFromGrinLink(): boolean {
  return landed !== null;
}

/** Creator attribution for this visitor: this visit's link first, then a saved one. */
export function getGrinAttribution(): GrinAttribution | null {
  if (typeof window === "undefined") return null;
  const found = landed ?? build(readSdkStorage);
  if (!found) return null;
  const clientId = readSdkStorage("clientId");
  return clientId ? { ...found, clientId } : found;
}

/** Identifies the creator link, so a checkout session is never reused across links. */
export function grinCacheKey(): string {
  const a = getGrinAttribution();
  return a ? [a.hash, a.token, a.affiliateLinkId, a.creatorId, a.clickId].join("|") : "";
}

/** Field merged into the `/api/landing/checkout-session` body. */
export function grinCheckoutFields(): { grin_attribution?: GrinAttribution } {
  const attribution = getGrinAttribution();
  return attribution ? { grin_attribution: attribution } : {};
}

/** Put the creator link's params on a the-syndicate.com URL so credit survives the domain change. */
export function withGrinParams(href: string): string {
  const attribution = getGrinAttribution();
  if (!attribution || !href) return href;
  try {
    const url = new URL(href);
    if (url.hostname !== "the-syndicate.com") return href;
    for (const field of Object.keys(PARAMS) as (keyof typeof PARAMS)[]) {
      const value = attribution[field];
      if (value) url.searchParams.set(PARAMS[field], value);
    }
    if (attribution.attributionWindow) {
      url.searchParams.set(WINDOW_PARAM, String(attribution.attributionWindow));
    }
    return url.toString();
  } catch {
    return href;
  }
}
