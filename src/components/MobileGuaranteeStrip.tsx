import { STORY_LEFT_GUARANTEE_TILES } from "@/data/aiContentStory";

const ITEMS = [
  {
    id: "guarantee",
    label: "Bulletproof Guarantee",
    lines: [] as readonly string[],
    icon: null as string | null,
    color: "#f5c814",
    glow: "rgba(245,200,20,0.45)",
  },
  {
    id: "audit",
    label: "Free Audit",
    lines: ["with our Founder", "to find out what went wrong"] as const,
    icon: STORY_LEFT_GUARANTEE_TILES[0].icon,
    color: "#f472b6",
    glow: "rgba(244,114,182,0.45)",
  },
  {
    id: "refund",
    label: "48 Hour Refund",
    lines: ["or Replacement"] as const,
    icon: STORY_LEFT_GUARANTEE_TILES[1].icon,
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.45)",
  },
  {
    id: "costs",
    label: "No Hidden Costs",
    lines: ["No Hidden Obligations", "No Strings Attached"] as const,
    icon: STORY_LEFT_GUARANTEE_TILES[2].icon,
    color: "#fb923c",
    glow: "rgba(251,146,60,0.45)",
  },
] as const;

/**
 * Mobile-only trust strip — pinned to the top of the viewport
 * the same way StickyCheckoutBar is pinned to the bottom.
 * Secondary copy is ultra-compact so strip height only grows ~4px.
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
                className="flex min-w-0 flex-1 flex-col items-center justify-start gap-0.5 px-0.5 py-[9px] text-center sm:px-1 sm:py-2"
              >
                {/* Fixed icon row so all 4 columns share the same top baseline */}
                <span className="flex h-5 w-5 shrink-0 items-center justify-center sm:h-6 sm:w-6" aria-hidden>
                  {item.icon ? (
                    <img
                      src={item.icon}
                      alt=""
                      width={28}
                      height={28}
                      className="h-5 w-5 object-contain sm:h-6 sm:w-6"
                      style={{ filter: `drop-shadow(0 0 8px ${item.glow})` }}
                      decoding="async"
                    />
                  ) : null}
                </span>
                <span
                  className={
                    item.id === "guarantee"
                      ? "font-mono text-[11px] font-black leading-none tracking-[0.02em] uppercase sm:text-[10px]"
                      : "font-mono text-[11px] font-black leading-none tracking-[0.02em] normal-case sm:text-[10px]"
                  }
                  style={{
                    color: item.color,
                    fontWeight: 800,
                    textShadow: `0 0 8px ${item.glow}, 0 0 14px ${item.glow}`,
                  }}
                >
                  {item.label}
                </span>
                {item.lines.length > 0 ? (
                  <span className="flex flex-col gap-0 font-mono text-[7.5px] leading-[1.05] tracking-[0.01em] text-white/70 normal-case sm:text-[7px]">
                    {item.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Spacer: previous 3.75rem / 4.5rem + 8px (two +4px bumps) */}
      <div className="lg:hidden pt-[env(safe-area-inset-top)]" aria-hidden>
        <div className="h-[calc(3.75rem+8px)] sm:h-[calc(4.5rem+8px)]" />
      </div>
    </>
  );
}
