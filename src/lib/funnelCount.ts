/**
 * Adds one to a daily count on the-syndicate.com (staff sales report, "funnel").
 * Sends the step name and the creator link only: nothing about the visitor.
 */
import { getGrinAttribution } from "@/lib/grin";
import { stripeTestCheckoutFields } from "@/lib/stripeTestMode";

const COUNT_API = "https://the-syndicate.com/api/landing/funnel-event";

export type FunnelStep = "landing_page_view" | "landing_engaged_10s" | "begin_checkout";

export function countFunnelStep(step: FunnelStep): void {
  if (typeof window === "undefined") return;
  // Local and preview copies, and browsers set up for test payments, must not change the numbers.
  if (!/(^|\.)thesyndicatecreators\.org$/.test(window.location.hostname)) return;
  if (stripeTestCheckoutFields().email) return;
  const creator = getGrinAttribution();
  try {
    // Plain text avoids an extra CORS request; keepalive lets it finish while Stripe opens.
    void fetch(COUNT_API, {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({
        event: step,
        creator_id: creator?.creatorId ?? "",
        creator_link_id: creator?.affiliateLinkId ?? "",
      }),
    }).catch(() => undefined);
  } catch {
    // A missed count must never affect the page.
  }
}
