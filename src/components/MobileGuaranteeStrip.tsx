import { STORY_LEFT_GUARANTEE_TILES } from "@/data/aiContentStory";

const ITEMS = [
  {
    id: "guarantee",
    label: "Bulletproof Guarantee",
    icon: null as string | null,
    color: "#f5c814",
    glow: "rgba(245,200,20,0.45)",
  },
  {
    id: "audit",
    label: "Free Audit",
    icon: STORY_LEFT_GUARANTEE_TILES[0].icon,
    color: "#f472b6",
    glow: "rgba(244,114,182,0.45)",
  },
  {
    id: "refund",
    label: "48 Hour Refund",
    icon: STORY_LEFT_GUARANTEE_TILES[1].icon,
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.45)",
  },
  {
    id: "costs",
    label: "No Hidden Costs",
    icon: STORY_LEFT_GUARANTEE_TILES[2].icon,
    color: "#fb923c",
    glow: "rgba(251,146,60,0.45)",
  },
] as const;

/**
 * Mobile-only trust strip — pinned to the top of the viewport
 * the same way StickyCheckoutBar is pinned to the bottom.
 */
export function MobileGuaranteeStrip() {
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] lg:hidden">
        <aside
          className="pointer-events-auto border-b border-white/15 bg-black/95 shadow-[0_10px_48px_rgba(0,0,0,0.75),0_0_28px_rgba(52,211,153,0.12)] backdrop-blur-md pt-[env(safe-area-inset-top)]"
          aria-label="Syndicate guarantee highlights"
        >
          <ul className="flex items-stretch divide-x divide-white/10">
            {ITEMS.map((item) => (
              <li
                key={item.id}
                className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 px-1 py-2 text-center sm:gap-1.5 sm:px-1.5 sm:py-2.5"
              >
                {item.icon ? (
                  <img
                    src={item.icon}
                    alt=""
                    aria-hidden
                    width={40}
                    height={40}
                    className="h-7 w-7 object-contain sm:h-8 sm:w-8"
                    style={{ filter: `drop-shadow(0 0 10px ${item.glow})` }}
                    decoding="async"
                  />
                ) : null}
                <span
                  className="font-mono text-[10px] font-bold leading-[1.15] tracking-[0.03em] uppercase sm:text-[11px]"
                  style={{
                    color: item.color,
                    textShadow: `0 0 8px ${item.glow}, 0 0 16px ${item.glow}`,
                  }}
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Reserves vertical space so page content isn't hidden under the fixed bar */}
      <div
        className="lg:hidden pt-[env(safe-area-inset-top)]"
        aria-hidden
      >
        <div className="h-[3.75rem] sm:h-[4.5rem]" />
      </div>
    </>
  );
}
