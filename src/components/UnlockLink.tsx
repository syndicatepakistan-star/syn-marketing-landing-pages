import {
  useCallback,
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  getCachedStripeCheckoutUrl,
  prefetchCheckoutSession,
  warmCheckoutConnections,
} from "@/lib/prefetchCheckout";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
  /**
   * When true, also prefetch when the link enters the viewport.
   * Use for primary Unlock (nav / sticky bar) only — avoids creating
   * Stripe sessions for every module card on the page.
   */
  prefetchOnView?: boolean;
};

/**
 * Unlock CTA that prefetches a Stripe Checkout session on hover/focus/(optional) view.
 * Demo warm/play is never touched. Falls back to `/checkout/buy` if prefetch fails.
 */
export function UnlockLink({
  href,
  children,
  className,
  prefetchOnView = false,
  onClick,
  onPointerEnter,
  onFocus,
  target,
  rel,
  ...rest
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const startedViewPrefetch = useRef(false);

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
      { root: null, rootMargin: "80px 0px", threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefetchOnView, kickPrefetch]);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const stripeUrl = getCachedStripeCheckoutUrl(href);
    if (!stripeUrl) {
      // Session still warming — keep default navigation to /checkout/buy.
      void prefetchCheckoutSession(href);
      return;
    }

    e.preventDefault();
    if (target === "_blank") {
      window.open(stripeUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.assign(stripeUrl);
    }
  };

  return (
    <a
      {...rest}
      ref={ref}
      href={href}
      className={className}
      target={target}
      rel={rel}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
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
