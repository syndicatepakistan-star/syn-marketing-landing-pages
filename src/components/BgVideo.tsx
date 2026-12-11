import { useEffect, useRef, useState } from "react";

/** Looping ambient background video (same asset as main site `/assets/bg.mp4`). */
const MOBILE_QUERY = "(max-width: 767px)";
/** Wait for LCP / first paint on slow 4G before fetching ~560 KiB video. */
const MOBILE_DEFER_MS = 3500;
const DESKTOP_DEFER_MS = 2500;

function isSlowConnection() {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const c = nav.connection;
  if (!c) return false;
  if (c.saveData) return true;
  return c.effectiveType === "2g" || c.effectiveType === "slow-2g" || c.effectiveType === "3g";
}

export function BgVideo({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let loaded = false;

    const load = () => {
      if (cancelled || loaded) return;
      loaded = true;
      setShouldLoad(true);
    };

    const isMobile = window.matchMedia(MOBILE_QUERY).matches;
    const deferMs = isMobile || isSlowConnection() ? MOBILE_DEFER_MS : DESKTOP_DEFER_MS;

    const timeoutId = window.setTimeout(load, deferMs);

    let idleId: number | undefined;
    const ric = window.requestIdleCallback?.bind(window);
    if (ric) {
      idleId = ric(load, { timeout: deferMs });
    }

    const onInteract = () => load();
    window.addEventListener("scroll", onInteract, { once: true, passive: true });
    window.addEventListener("pointerdown", onInteract, { once: true });
    window.addEventListener("touchstart", onInteract, { once: true, passive: true });
    window.addEventListener("keydown", onInteract, { once: true });

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      if (idleId != null) window.cancelIdleCallback?.(idleId);
      window.removeEventListener("scroll", onInteract);
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("touchstart", onInteract);
      window.removeEventListener("keydown", onInteract);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    const el = videoRef.current;
    if (!el) return;
    void el.play().catch(() => {
      /* Autoplay can be blocked; poster still shows. */
    });
  }, [shouldLoad]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <video
        ref={videoRef}
        className="h-full w-full object-cover opacity-45"
        autoPlay
        muted
        loop
        playsInline
        preload={shouldLoad ? "metadata" : "none"}
        poster="/assets/offers/ai-content-automation-neon-360w.webp"
      >
        {shouldLoad ? <source src="/assets/bg.mp4" type="video/mp4" /> : null}
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#02050b] via-[#02050b]/75 to-[#02050b]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#02050b] via-transparent to-[#02050b]/50" />
    </div>
  );
}
