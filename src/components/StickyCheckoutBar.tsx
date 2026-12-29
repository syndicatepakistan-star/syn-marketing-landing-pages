import type { LandingPack } from "@/data/packTypes";
import { UnlockLink } from "@/components/UnlockLink";
import { heroImageSources } from "@/lib/heroImage";

/** Pinned bottom buy bar — compact thumb + title + Unlock only. */
export function StickyCheckoutBar({
  pack,
  showCompare = true,
}: {
  pack: LandingPack;
  /** Set false on pages that do not show a crossed-out price. */
  showCompare?: boolean;
}) {
  const hero = heroImageSources(pack.heroImage);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60]">
      <div className="pointer-events-auto flex w-full max-w-none items-center gap-3 border-t border-emerald-300/25 bg-gradient-to-r from-black via-[#06140f]/95 to-black px-3 py-3 shadow-[0_-10px_48px_rgba(0,0,0,0.75),0_0_28px_rgba(52,211,153,0.18)] backdrop-blur-md sm:gap-4 sm:px-6 sm:py-3.5 md:px-8 lg:px-10 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <img
          src={hero.thumb}
          alt=""
          width={136}
          height={76}
          className="h-12 w-[4.5rem] shrink-0 rounded-lg border border-white/20 object-cover shadow-[0_0_18px_rgba(52,211,153,0.2)] sm:h-14 sm:w-[6rem] sm:rounded-xl md:h-[4.75rem] md:w-[8.5rem]"
          decoding="async"
          loading="lazy"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-thryon text-[15px] leading-tight tracking-tight text-white sm:text-[18px] md:text-[22px] lg:text-[24px]">
            {pack.title}
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-[#c8d5cf]/85 sm:mt-1.5 sm:text-[13px] md:text-[14px] lg:text-[15px]">
            {showCompare ? (
              <span className="mr-2 text-white/60 line-through">{pack.comparePrice}</span>
            ) : null}
            <span className="font-bold text-[#f5c814]">{pack.displayPrice}</span>
            <span className="text-white/65"> {pack.billingLabel}</span>
          </p>
        </div>
        <UnlockLink
          href={pack.checkoutUrl}
          itemName={pack.title}
          prefetchOnView
          className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-emerald-300/85 bg-[linear-gradient(135deg,rgba(52,211,153,0.42),rgba(4,47,28,0.98))] px-4 py-2.5 font-mono text-[11px] font-black uppercase tracking-[0.14em] text-emerald-50 shadow-[0_0_22px_rgba(52,211,153,0.45)] transition hover:shadow-[0_0_34px_rgba(52,211,153,0.7)] sm:min-h-12 sm:px-6 sm:py-3.5 sm:text-[12px] md:px-8 md:text-[13px] lg:text-[14px]"
        >
          Unlock
        </UnlockLink>
      </div>
    </div>
  );
}
