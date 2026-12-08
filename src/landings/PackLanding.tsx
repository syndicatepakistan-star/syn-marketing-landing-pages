import type { LandingPack } from "@/data/packTypes";
import { ModuleOfferCard } from "@/components/ModuleOfferCard";
import { StickyPackHero } from "@/components/StickyPackHero";
import { MarketingNav } from "@/components/MarketingNav";
import { StickyCheckoutBar } from "@/components/StickyCheckoutBar";

/** Shared marketing landing shell — pass any pack catalog. */
export function PackLanding({ pack }: { pack: LandingPack }) {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-transparent pb-[max(7.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] text-[#edf7f2]">
      <MarketingNav checkoutUrl={pack.checkoutUrl} />

      <main>
        <StickyPackHero pack={pack} />

        <section
          id="projects"
          className="relative z-10 overflow-x-clip border-y border-white/10 bg-transparent py-12 sm:py-14 md:py-16"
        >
          <div className="landing-shell relative">
            <h2 className="neon-heading-gold font-thryon text-center text-[clamp(1.5rem,1rem+2.5vw,2.75rem)] uppercase tracking-tight">
              {pack.projectsHeading}
            </h2>
            <ol className="projects-neon-list mt-8 columns-1 gap-x-6 md:mt-10 md:columns-2 md:gap-x-8 lg:columns-3">
              {pack.buildHighlights.map((item, i) => {
                const tones = ["green", "pink", "blue", "purple", "orange", "gold", "white"] as const;
                const tone = tones[i % tones.length];
                const numColor = {
                  green: "#34d399",
                  pink: "#f472b6",
                  blue: "#60a5fa",
                  purple: "#c084fc",
                  orange: "#fb923c",
                  gold: "#f5c814",
                  white: "#ffffff",
                }[tone];
                return (
                  <li key={item} className={`neon-pill neon-pill--${tone}`}>
                    <span
                      className="neon-pill__num font-mono font-black tabular-nums"
                      style={{ color: numColor, textShadow: `0 0 10px ${numColor}` }}
                    >
                      {i + 1}.
                    </span>
                    {item}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section
          id="modules"
          data-modules-grid
          className="landing-shell relative z-10 scroll-mt-28 py-12 sm:py-14 md:py-16"
        >
          <div className="mb-7 text-center sm:mb-8 md:mb-10">
            <h2 className="font-thryon text-[clamp(1.35rem,1rem+1.8vw,1.875rem)] uppercase tracking-tight text-white">
              {pack.plan === "bundle"
                ? "Everything included in Money Mastery"
                : pack.plan === "level1_business_psychology"
                  ? `All ${pack.modules.length} programmes`
                  : pack.plan === "level1_business_models"
                    ? `All ${pack.modules.length} business models`
                    : pack.plan === "trading_technical_analysis"
                      ? `All ${pack.modules.length} trading protocols`
                      : `All ${pack.modules.length} modules`}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-mono text-[0.9rem] leading-relaxed text-[#c8d5cf]/90 sm:text-base">
              {pack.detailDescription}
            </p>
          </div>
          <div className="grid w-full grid-cols-1 items-stretch gap-5 overflow-visible sm:grid-cols-2 sm:gap-6 md:gap-8 lg:grid-cols-3 lg:gap-10">
            {pack.modules.map((mod, i) => (
              <div key={mod.slug} className="min-h-0">
                <ModuleOfferCard module={mod} index={i} />
              </div>
            ))}
          </div>
        </section>

        <section className="relative z-10 pb-10">
          <div className="landing-shell max-w-4xl overflow-hidden rounded-[1.5rem] border-2 border-white/20 bg-black/55 px-5 py-10 text-center sm:rounded-[2rem] sm:px-8 sm:py-12 md:px-10">
            <h2 className="text-[clamp(1.5rem,1.1rem+1.8vw,2.25rem)] tracking-tight text-white">
              One checkout. Lifetime access.
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-body text-[0.95rem] leading-relaxed text-[#c8d5cf] sm:text-base">
              Unlock the full vault on The Syndicate — or strike a single module when you only need
              one protocol.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={pack.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-xl border border-emerald-300/90 bg-[linear-gradient(135deg,rgba(52,211,153,0.35),rgba(4,47,28,0.98))] px-6 py-3.5 font-mono text-xs font-black uppercase tracking-[0.16em] text-emerald-100 shadow-[0_0_28px_rgba(52,211,153,0.55)] transition hover:shadow-[0_0_42px_rgba(52,211,153,0.75)] sm:px-7"
              >
                {pack.openLabel} · {pack.displayPrice}
              </a>
              <a
                href="#modules"
                className="inline-flex min-h-11 items-center rounded-xl border border-white/35 bg-black/50 px-6 py-3.5 font-mono text-xs font-black uppercase tracking-[0.14em] text-white/90 transition hover:border-[#f5c814]/55 hover:text-[#ffe9a3]"
              >
                Browse Modules
              </a>
            </div>
          </div>
        </section>

        <footer className="relative z-10 border-t border-white/10 px-4 py-8 text-center sm:px-6">
          <p className="font-body text-[0.65rem] tracking-[0.25em] text-white/60 uppercase">
            © {new Date().getFullYear()} {pack.brand} · Marketing landing
          </p>
        </footer>
      </main>

      <StickyCheckoutBar pack={pack} />
    </div>
  );
}
