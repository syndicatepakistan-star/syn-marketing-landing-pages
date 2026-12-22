import { useState } from "react";
import { cn } from "@/lib/cn";
import { AI_CONTENT_PACK as pack } from "@/data/aiContentAutomation";
import { DetailsModal } from "@/components/DetailsModal";
import { InclusionsGrid } from "@/components/InclusionsGrid";
import { UnlockLink } from "@/components/UnlockLink";

/** Premium mid-ticket pack card — mirrors Programs PlanOfferCard green accent. */
export function PackOfferCard() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <article className="group/card relative z-[1] mx-auto w-full max-w-md scroll-mt-24 hover:z-[10] focus-within:z-[10] sm:max-w-lg">
        <div
          className={cn(
            "relative flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border-2 border-emerald-300/85 transition-shadow duration-500",
            "shadow-[0_16px_42px_rgba(0,0,0,0.62),0_0_0_1px_rgba(74,222,128,0.55),0_0_72px_rgba(52,211,153,0.62),0_0_130px_rgba(16,185,129,0.38)]",
            "group-hover/card:shadow-[0_16px_42px_rgba(0,0,0,0.62),0_0_0_1px_rgba(74,222,128,0.68),0_0_88px_rgba(52,211,153,0.82),0_0_160px_rgba(16,185,129,0.48)]",
          )}
        >
          <div className="pointer-events-none absolute inset-[-22%] z-0 rounded-[2.2rem] bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.52)_0%,rgba(16,185,129,0.32)_38%,rgba(0,0,0,0)_76%)] opacity-80 blur-[38px] transition group-hover/card:opacity-100" />
          <span className="pointer-events-none absolute left-[-40%] top-[8%] z-[1] h-[24%] w-[180%] -rotate-[28deg] bg-gradient-to-r from-lime-200/0 via-emerald-200/95 to-white/0 opacity-85 mix-blend-screen blur-[10px]" />
          <span className="pointer-events-none absolute right-[-28%] top-[58%] z-[1] h-[17%] w-[130%] -rotate-[24deg] bg-gradient-to-r from-lime-200/0 via-emerald-200/95 to-white/0 opacity-70 mix-blend-screen blur-[12px]" />

          <span className="relative z-[2] m-[1px] flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.45rem] bg-[#04060d] ring-1 ring-black/70">
            <div className="relative aspect-[4/3] min-h-[16.5rem] w-full shrink-0 overflow-hidden rounded-t-[1.35rem] sm:min-h-[18.5rem]">
              <img
                src={pack.heroImage}
                alt={pack.title}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/45" />
              <span className="absolute left-3 top-3 z-[5] inline-flex w-fit items-center rounded-full border border-white/35 bg-black/55 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_18px_rgba(255,255,255,0.12)] sm:text-[10px]">
                Full pack
              </span>
              <span className="absolute right-3 top-3 z-[5] inline-flex items-center gap-1.5 rounded-lg border border-emerald-300/55 bg-[#041208]/95 px-2.5 py-1 font-mono text-[11px] font-black tabular-nums text-emerald-100 shadow-[0_0_22px_rgba(52,211,153,0.45)] sm:text-xs">
                <span className="text-white/45 line-through">{pack.comparePrice}</span>
                <span>{pack.displayPrice}</span>
              </span>
            </div>

            <div className="mx-2 mb-2 mt-2 flex min-h-0 flex-1 flex-col rounded-2xl border-2 border-emerald-300/40 bg-emerald-950/30 px-2 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:mx-3 sm:mb-3 sm:mt-2.5 sm:px-2.5 sm:py-2">
              <h2 className="w-full shrink-0 text-center uppercase leading-snug tracking-[0.04em] text-[#f5c814] text-[clamp(20px,5.2vw,28px)] sm:tracking-[0.07em]">
                {pack.title}
              </h2>
              <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                {pack.billingLabel}
              </p>

              <InclusionsGrid stats={pack.stats} className="mt-1 min-h-0 flex-1" />

              <div className="relative z-10 mt-auto flex shrink-0 flex-col gap-1.5 pt-2">
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setDetailsOpen(true)}
                    className="min-w-0 rounded-xl border border-white/40 bg-black/55 px-2 py-1.5 text-[clamp(10px,2vw,12px)] font-black uppercase tracking-[0.09em] text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:border-[#f5c814]/55 hover:text-[#ffe9a3] sm:py-2 sm:tracking-[0.14em]"
                  >
                    {pack.detailsLabel}
                  </button>
                  <UnlockLink
                    href={pack.checkoutUrl}
                    itemName={pack.title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-w-0 rounded-xl border border-emerald-300/90 bg-[linear-gradient(135deg,rgba(52,211,153,0.32),rgba(4,47,28,0.98))] px-2 py-1.5 text-center text-[clamp(10px,2vw,12px)] font-black uppercase tracking-[0.09em] text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.65),0_0_48px_rgba(16,185,129,0.35),inset_0_0_0_1px_rgba(74,222,128,0.45)] transition hover:shadow-[0_0_36px_rgba(52,211,153,0.85)] sm:py-2 sm:tracking-[0.15em]"
                  >
                    {pack.openLabel}
                  </UnlockLink>
                </div>
              </div>
            </div>
          </span>
        </div>
      </article>

      <DetailsModal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title={pack.title}
        description={pack.detailDescription}
        features={pack.modules.map((m) => m.title)}
        price={pack.displayPrice}
        comparePrice={pack.comparePrice}
        unlockHref={pack.checkoutUrl}
        unlockLabel={pack.openLabel}
      />
    </>
  );
}
