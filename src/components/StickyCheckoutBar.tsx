import { AI_CONTENT_PACK as pack } from "@/data/aiContentAutomation";

/** Pinned bottom buy bar — compact thumb + title + Unlock only. */
export function StickyCheckoutBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60]">
      <div className="pointer-events-auto flex w-screen max-w-none items-center gap-4 rounded-none border-t border-emerald-300/25 bg-gradient-to-r from-black via-[#06140f]/95 to-black px-4 py-3.5 shadow-[0_-10px_48px_rgba(0,0,0,0.75),0_0_28px_rgba(52,211,153,0.18)] backdrop-blur-md sm:gap-5 sm:px-8 sm:py-4">
        <img
          src={pack.heroImage}
          alt=""
          className="ml-8 h-16 w-[6.5rem] shrink-0 rounded-xl border border-white/20 object-cover shadow-[0_0_18px_rgba(52,211,153,0.2)] sm:ml-16 sm:h-[4.75rem] sm:w-[8.5rem] lg:ml-40"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-thryon text-[18px] leading-tight tracking-tight text-white sm:text-[22px] lg:text-[24px]">
            {pack.title}
          </p>
          <p className="mt-1.5 font-mono text-[12px] tracking-[0.08em] text-[#c8d5cf]/85 sm:text-[14px] lg:text-[15px]">
            <span className="mr-2 text-white/40 line-through">{pack.comparePrice}</span>
            <span className="font-bold text-[#f5c814]">{pack.displayPrice}</span>
            <span className="text-white/45"> {pack.billingLabel}</span>
          </p>
        </div>
        <a
          href={pack.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mr-8 shrink-0 rounded-xl border border-emerald-300/85 bg-[linear-gradient(135deg,rgba(52,211,153,0.42),rgba(4,47,28,0.98))] px-6 py-3.5 font-mono text-[12px] font-black uppercase tracking-[0.14em] text-emerald-50 shadow-[0_0_22px_rgba(52,211,153,0.45)] transition hover:shadow-[0_0_34px_rgba(52,211,153,0.7)] sm:mr-16 sm:px-8 sm:py-4 sm:text-[13px] lg:mr-40 lg:text-[14px]"
        >
          Unlock
        </a>
      </div>
    </div>
  );
}
