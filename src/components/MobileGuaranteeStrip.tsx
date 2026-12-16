type StripItem = {
  id: string;
  label: string;
  /** When set, title renders as stacked rows (exact casing preserved). */
  labelLines?: readonly string[];
  lines: readonly string[];
  color: string;
  glow: string;
};

const ITEMS: readonly StripItem[] = [
  {
    id: "guarantee",
    label: "BULLETPROOF GUARANTEE",
    labelLines: ["BULLETPROOF", "GUARANTEE"],
    lines: [],
    color: "#f5c814",
    glow: "rgba(255, 209, 24, 0.45)",
  },
  {
    id: "audit",
    label: "Free Audit",
    labelLines: ["Free Audit"],
    lines: ["with our Founder", "to find out what went wrong"],
    color: "#f472b6",
    glow: "rgba(243, 70, 159, 0.45)",
  },
  {
    id: "refund",
    label: "48 Hour Refund",
    lines: ["or Replacement"],
    color: "#60a5fa",
    glow: "rgba(112, 177, 255, 0.45)",
  },
  {
    id: "costs",
    label: "No Hidden Costs",
    lines: ["No Strings Attached"],
    color: "#fb923c",
    glow: "rgba(215, 127, 55, 0.45)",
  },
];

/**
 * Mobile-only trust strip — pinned to the top of the viewport
 * the same way StickyCheckoutBar is pinned to the bottom.
 * Copy uses exact casing (no CSS uppercase).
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
                {item.labelLines && item.labelLines.length > 0 ? (
                  <span
                    className="flex flex-col font-mono text-[11px] font-bold leading-[1.05] tracking-[0.02em] sm:text-[10px]"
                    style={{
                      color: item.color,
                      textShadow: `0 0 8px ${item.glow}, 0 0 14px ${item.glow}`,
                      ...(item.id === "guarantee" ? { marginTop: 5 } : null),
                    }}
                  >
                    {item.labelLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </span>
                ) : (
                  <span
                    className="font-mono text-[11px] font-bold leading-[1.05] tracking-[0.02em] sm:text-[10px]"
                    style={{
                      color: item.color,
                      textShadow: `0 0 8px ${item.glow}, 0 0 14px ${item.glow}`,
                    }}
                  >
                    {item.label}
                  </span>
                )}
                {item.lines.length > 0 ? (
                  <span className="flex flex-col gap-0 font-mono text-[7.5px] leading-[1.05] tracking-[0.01em] text-white/70 sm:text-[7px]">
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

      {/* Spacer matches fixed strip height (no icons) so PressLogos sits flush */}
      <div className="lg:hidden pt-[env(safe-area-inset-top)]" aria-hidden>
        <div className="h-[3.15rem] sm:h-[3.4rem]" />
      </div>
    </>
  );
}
