import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  getCachedStripeCheckoutUrl,
  parseCheckoutBuyUrl,
  prefetchCheckoutSession,
  resolveCheckoutSessionForClick,
  warmCheckoutConnections,
} from "@/lib/prefetchCheckout";
import { withStripeTestEmailOnBuyUrl } from "@/lib/stripeTestMode";
import { trackBeginCheckout } from "@/lib/analytics";
import { withEmailCampaign } from "@/lib/emailCampaign";
import { withGrinParams } from "@/lib/grin";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  /** Pack or module name sent with the `begin_checkout` event. */
  itemName: string;
  children: ReactNode;
  /**
   * When true, also prefetch when the link enters the viewport.
   * Use for primary Unlock (nav / sticky bar) only — avoids creating
   * Stripe sessions for every module card on the page.
   */
  prefetchOnView?: boolean;
};

function goToCheckout(stripeUrl: string, target?: string) {
  if (target === "_blank") {
    window.open(stripeUrl, "_blank", "noopener,noreferrer");
  } else {
    window.location.assign(stripeUrl);
  }
}

/**
 * Unlock CTA that prefetches a Stripe Checkout session on hover/focus/(optional) view.
 * Demo warm/play is never touched. Falls back to `/checkout/buy` if prefetch fails.
 */
export function UnlockLink({
  href,
  itemName,
  children,
  className,
  prefetchOnView = false,
  onClick,
  onPointerEnter,
  onPointerDown,
  onFocus,
  target,
  rel,
  ...rest
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const startedViewPrefetch = useRef(false);
  const [busy, setBusy] = useState(false);

  const kickPrefetch = useCallback(() => {
    warmCheckoutConnections();
    void prefetchCheckoutSession(href);
  }, [href]);

  useEffect(() => {
    if (!prefetchOnView || typeof IntersectionObserver === "undefined") return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (startedViewPrefetch.current) return;
        if (!entries.some((e) => e.isIntersecting)) return;
        startedViewPrefetch.current = true;
        kickPrefetch();
        io.disconnect();
      },
      { root: null, rootMargin: "120px 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefetchOnView, kickPrefetch]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Always take over navigation so we never race to /checkout/buy while a
    // lean session create is already in flight (~1s).
    e.preventDefault();
    if (busy) return;

    const intent = parseCheckoutBuyUrl(href);
    trackBeginCheckout({
      plan: intent?.plan || "unknown",
      itemName,
      amount: intent?.amount || "0",
    });

    const ready = getCachedStripeCheckoutUrl(href);
    if (ready) {
      goToCheckout(ready, target);
      return;
    }

    setBusy(true);
    void resolveCheckoutSessionForClick(href).then((stripeUrl) => {
      setBusy(false);
      if (stripeUrl) {
        goToCheckout(stripeUrl, target);
        return;
      }
      // Prefetch failed / timed out — same destination as the original href
      // (with stripe_test_email when this browser is armed for QA).
      const fallback = withEmailCampaign(withGrinParams(withStripeTestEmailOnBuyUrl(href)));
      if (target === "_blank") {
        window.open(fallback, "_blank", "noopener,noreferrer");
      } else {
        window.location.assign(fallback);
      }
    });
  };

  const displayHref = withEmailCampaign(withGrinParams(withStripeTestEmailOnBuyUrl(href)));

  return (
    <a
      {...rest}
      ref={ref}
      href={displayHref}
      className={className}
      target={target}
      rel={rel}
      aria-busy={busy || undefined}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        kickPrefetch();
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        // Mobile: start session create before click fires.
        kickPrefetch();
      }}
      onFocus={(e) => {
        onFocus?.(e);
        kickPrefetch();
      }}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
