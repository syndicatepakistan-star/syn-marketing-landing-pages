import { AI_CONTENT_PACK as pack } from "@/data/aiContentAutomation";
import { ModuleOfferCard } from "@/components/ModuleOfferCard";
import { StickyPackHero } from "@/components/StickyPackHero";
import { MarketingNav } from "@/components/MarketingNav";
import { StickyCheckoutBar } from "@/components/StickyCheckoutBar";

export function AiContentLanding() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-transparent pb-28 text-[#edf7f2]">
      <MarketingNav />

      {/* Sticky 2-col hero — left 2×2 proof tiles + right buy story */}
      <StickyPackHero />

      {/* Projects — neon pills + animated syndicate key */}
      <section
        id="projects"
        className="relative z-10 overflow-hidden border-y border-white/10 bg-transparent py-14 sm:py-16"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <img
            src="/assets/icons/syndicate-key.png"
            alt=""
            className="syndicate-key-float h-[min(70vw,28rem)] w-auto max-w-[42vw] object-contain opacity-35 mix-blend-screen"
          />
        </div>
        <div className="relative mx-auto w-[70vw]">
          <h2 className="neon-heading-gold text-center text-[clamp(1.6rem,4vw,2.4rem)] tracking-tight">
            FACELESS PROJECTS YOU WILL BUILD
          </h2>
          <ul className="mt-10 columns-1 gap-x-8 sm:columns-2 lg:columns-3">
            {pack.buildHighlights.map((item, i) => {
              const tones = ["green", "pink", "blue", "purple", "orange", "gold", "white"] as const;
              const tone = tones[i % tones.length];
              const dotColor = {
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
                  <span className="neon-pill__dot" style={{ background: dotColor, color: dotColor }} />
                  {item}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Module vault grid */}
      <section
        id="modules"
        data-modules-grid
        className="relative z-10 mx-auto w-[70vw] scroll-mt-28 py-14 sm:py-16"
      >
        <div className="mb-8 text-center sm:mb-10">
          <h2 className="text-2xl tracking-tight text-white sm:text-3xl">
            All {pack.modules.length} modules
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-body text-[#c8d5cf]/90">
            {pack.detailDescription}
          </p>
        </div>
        <div className="grid w-full grid-cols-1 items-stretch gap-5 overflow-visible sm:grid-cols-2 sm:gap-8 lg:grid-cols-3 lg:gap-10">
          {pack.modules.map((mod, i) => (
            <div key={mod.slug} className="min-h-[16.5rem] sm:min-h-[18.5rem]">
              <ModuleOfferCard module={mod} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA band */}
      <section className="relative z-10 pb-10">
        <div className="mx-auto w-[70vw] max-w-4xl overflow-hidden rounded-[2rem] border-2 border-white/20 bg-black/55 px-6 py-12 text-center sm:px-10">
          <h2 className="text-3xl tracking-tight text-white sm:text-4xl">
            One checkout. Lifetime access.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-[#c8d5cf]">
            Unlock the full vault on The Syndicate — or strike a single module when you only need
            one protocol.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={pack.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-xl border border-emerald-300/90 bg-[linear-gradient(135deg,rgba(52,211,153,0.35),rgba(4,47,28,0.98))] px-7 py-3.5 font-mono text-xs font-black uppercase tracking-[0.16em] text-emerald-100 shadow-[0_0_28px_rgba(52,211,153,0.55)] transition hover:shadow-[0_0_42px_rgba(52,211,153,0.75)]"
            >
              Unlock Full Pack · {pack.displayPrice}
            </a>
            <a
              href="#modules"
              className="inline-flex rounded-xl border border-white/35 bg-black/50 px-6 py-3.5 font-mono text-xs font-black uppercase tracking-[0.14em] text-white/90 transition hover:border-[#f5c814]/55 hover:text-[#ffe9a3]"
            >
              Browse Modules
            </a>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 px-4 py-8 text-center sm:px-6">
        <p className="font-body text-[0.65rem] tracking-[0.25em] text-white/40 uppercase">
          © {new Date().getFullYear()} {pack.brand} · Marketing landing
        </p>
      </footer>

      <StickyCheckoutBar />
    </div>
  );
}
