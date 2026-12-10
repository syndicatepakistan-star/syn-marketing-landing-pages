/** Looping ambient background video (same asset as main site `/assets/bg.mp4`). */
export function BgVideo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <video
        className="h-full w-full object-cover opacity-45"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/offers/ai-content-automation-neon-360w.webp"
      >
        <source src="/assets/bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#02050b] via-[#02050b]/75 to-[#02050b]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#02050b] via-transparent to-[#02050b]/50" />
    </div>
  );
}
