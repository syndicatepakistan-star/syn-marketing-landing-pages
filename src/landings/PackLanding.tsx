import { useEffect } from "react";
import type { LandingPack } from "@/data/packTypes";
import { ModuleOfferCard } from "@/components/ModuleOfferCard";
import { StickyPackHero } from "@/components/StickyPackHero";
import { MarketingNav } from "@/components/MarketingNav";
import { StickyCheckoutBar } from "@/components/StickyCheckoutBar";
import { packSeo } from "@/lib/packSeo";
import { schedulePrimaryCheckoutPrefetch } from "@/lib/prefetchCheckout";

/** Money Mastery included vault → its own landing (browse all videos). */
const BUNDLE_VIEW_ALL_HREF: Record<string, string> = {
  "agentic-ai": "/agentic-ai",
  "ai-content-automation": "/ai-content-automation",
  level1_business_models: "/business-models",
  level1_business_psychology: "/business-behavioural-psychology",
  trading: "/trading",
};

function setMeta(selector: string, attr: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Shared marketing landing shell — pass any pack catalog. */
export function PackLanding({ pack }: { pack: LandingPack }) {
  // Browser tab + share tags — each landing used to inherit the AI Content title from index.html.
  useEffect(() => {
    const seo = packSeo(pack);
    document.title = seo.title;
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[name="twitter:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", seo.url);
    setMeta('link[rel="canonical"]', "href", seo.url);
  }, [pack]);

  // Idle prefetch primary pack Unlock only — never demos / module cards.
  useEffect(() => {
    schedulePrimaryCheckoutPrefetch(pack.checkoutUrl);
  }, [pack.checkoutUrl]);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-transparent pb-[max(7.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] text-[#edf7f2]">
      <MarketingNav
        checkoutUrl={pack.checkoutUrl}
        itemName={pack.title}
        // Creators are sold this pack by email before they are offered the affiliate program.
        hideAffiliate={pack.plan === "bundle"}
      />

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
            {pack.modules.map((mod, i) => {
              const isBundle = pack.plan === "bundle";
              return (
                <div key={mod.slug} className="min-h-0">
                  <ModuleOfferCard
                    module={mod}
                    index={i}
                    detailsImageSrc={isBundle ? null : undefined}
                    hideUnlock={isBundle}
                    neonStats={isBundle}
                    viewAllVideosHref={isBundle ? BUNDLE_VIEW_ALL_HREF[mod.slug] : undefined}
                    detailsEyebrow={isBundle ? "Included vault" : undefined}
                  />
                </div>
              );
            })}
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
