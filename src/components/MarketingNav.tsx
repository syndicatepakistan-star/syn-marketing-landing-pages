import { AI_CONTENT_PACK as pack } from "@/data/aiContentAutomation";
import { PressLogosStrip } from "@/components/PressLogosStrip";

const SITE = "https://the-syndicate.com";

/** Same labels/routes as Frontend-Dashboard RadialNav / marketing-nav-routes. */
const LEFT_NAV = [
  { label: "Syn Diagnosis", href: `${SITE}/quiz` },
  { label: "Programs", href: `${SITE}/programs` },
  { label: "Syn Guarantee", href: `${SITE}/syndicate-guarantee` },
] as const;

const RIGHT_NAV = [
  { label: "What You Get", href: `${SITE}/what-you-get` },
  { label: "Our Methods", href: `${SITE}/our-methods` },
  { label: "Affiliate", href: `${SITE}/affiliate` },
] as const;

export function MarketingNav() {
  return (
    <div id="top" className="relative z-40 w-full">
      <PressLogosStrip className="border-b border-white/10" />

      <header className="border-b border-white/10 bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex w-[min(96vw,70vw)] max-w-none items-center gap-3 py-3.5 sm:gap-4 sm:py-4">
          <nav className="flex min-w-0 flex-1 items-center justify-end gap-5 sm:gap-7 lg:gap-8" aria-label="Primary left">
            {LEFT_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 transition duration-200 hover:text-emerald-200 sm:text-[12px] lg:text-[13px]"
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.75)] transition-all duration-200 group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          <a
            href={`${SITE}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-6 inline-flex shrink-0 items-center transition duration-200 hover:opacity-90 hover:drop-shadow-[0_0_14px_rgba(245,200,20,0.35)] sm:mx-10 lg:mx-14"
          >
            <img
              src="/assets/logo-nav.webp"
              alt="The Syndicate"
              className="h-8 w-auto object-contain sm:h-10"
              width={148}
              height={40}
            />
          </a>

          <nav className="flex min-w-0 flex-1 items-center justify-start gap-5 sm:gap-7 lg:gap-8" aria-label="Primary right">
            {RIGHT_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative shrink-0 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/75 transition duration-200 hover:text-emerald-200 sm:text-[12px] lg:text-[13px]"
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-0 bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.75)] transition-all duration-200 group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          <a
            href={pack.checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 shrink-0 rounded-xl border border-emerald-300/55 bg-[linear-gradient(135deg,rgba(52,211,153,0.22),rgba(4,47,28,0.95))] px-3 py-2.5 font-mono text-[10px] font-black uppercase tracking-[0.14em] text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.3)] transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200/80 hover:text-white hover:shadow-[0_0_32px_rgba(52,211,153,0.6)] sm:ml-3 sm:px-4 sm:text-[11px]"
          >
            Unlock Full Pack
          </a>
        </div>
      </header>
    </div>
  );
}
