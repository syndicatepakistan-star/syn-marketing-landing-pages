import { PRESS_FEATURED_LOGOS } from "@/data/pressLogos";

/** Infinite marquee of Forbes / LLM / GQ logos. */
export function PressLogosStrip({ className = "" }: { className?: string }) {
  const track = [...PRESS_FEATURED_LOGOS, ...PRESS_FEATURED_LOGOS, ...PRESS_FEATURED_LOGOS, ...PRESS_FEATURED_LOGOS];

  return (
    <aside
      className={`relative overflow-hidden border-y border-white/10 bg-black/55 py-4 backdrop-blur-sm ${className}`}
      aria-label="As featured in"
    >
      <p className="mb-3 text-center font-body text-[10px] font-semibold tracking-[0.28em] text-white/55 uppercase">
        As Featured In
      </p>
      <div className="press-marquee relative">
        <div className="press-marquee__fade press-marquee__fade--left" aria-hidden />
        <div className="press-marquee__fade press-marquee__fade--right" aria-hidden />
        <div className="press-marquee__track">
          {track.map((logo, i) => (
            <a
              key={`${logo.alt}-${i}`}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="press-marquee__item inline-flex shrink-0 items-center justify-center px-6 sm:px-10"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-7 w-auto object-contain opacity-90 brightness-110 contrast-110 sm:h-9"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
