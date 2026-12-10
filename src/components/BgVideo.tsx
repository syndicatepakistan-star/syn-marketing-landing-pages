import { useEffect, useRef, useState } from "react";

/** Looping ambient background video (same asset as main site `/assets/bg.mp4`). */
const MOBILE_QUERY = "(max-width: 767px)";
/** Wait for LCP / first paint on slow 4G before fetching ~560 KiB video. */
const MOBILE_DEFER_MS = 3500;

export function BgVideo({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const isMobile = window.matchMedia(MOBILE_QUERY).matches;
    if (!isMobile) {
      setShouldLoad(true);
      return;
    }

    const id = window.setTimeout(() => setShouldLoad(true), MOBILE_DEFER_MS);
    return () => window.clearTimeout(id);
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
