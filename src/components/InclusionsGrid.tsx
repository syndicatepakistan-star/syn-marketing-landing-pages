import { cn } from "@/lib/cn";

type StatTone = "gold" | "green" | "pink" | "violet" | "cyan";

export type InclusionStat = {
  value: string;
  unit: string;
  label: string;
  tone: StatTone;
};

const TONE: Record<StatTone, { figure: string; glow: string }> = {
  gold: {
    figure: "text-yellow-300",
    glow: "drop-shadow-[0_0_10px_rgba(253,224,71,0.65)]",
  },
  green: {
    figure: "text-emerald-400",
    glow: "drop-shadow-[0_0_10px_rgba(52,211,153,0.65)]",
  },
  pink: {
    figure: "text-pink-400",
    glow: "drop-shadow-[0_0_10px_rgba(244,114,182,0.65)]",
  },
  violet: {
    figure: "text-purple-400",
    glow: "drop-shadow-[0_0_10px_rgba(192,132,252,0.65)]",
  },
  cyan: {
    figure: "text-sky-400",
    glow: "drop-shadow-[0_0_10px_rgba(56,189,248,0.65)]",
  },
};

function StatCell({ block, compact }: { block: InclusionStat; compact?: boolean }) {
  const neon = TONE[block.tone];
  return (
    <div className="flex flex-col items-center justify-center px-2 py-2.5 text-center sm:px-3 sm:py-3">
      <div className="flex items-baseline justify-center gap-1">
        <span
          className={cn(
            "font-black tabular-nums leading-none tracking-tight",
            neon.figure,
            neon.glow,
            compact ? "text-[1.45rem]" : "text-[1.75rem] sm:text-[2rem]",
          )}
        >
          {block.value}
        </span>
        {block.unit ? (
          <span
            className={cn(
              "font-semibold uppercase tracking-[0.06em] text-white/70",
              compact ? "text-[9px]" : "text-[10px] sm:text-[11px]",
            )}
          >
            {block.unit}
          </span>
        ) : null}
      </div>
      <p
        className={cn(
          "mt-1.5 max-w-[10rem] font-medium leading-snug text-white/75",
          compact ? "text-[9px]" : "text-[10px] sm:text-[11px]",
        )}
      >
        {block.label}
      </p>
    </div>
  );
}

export function InclusionsGrid({
  stats,
  compact = false,
  className,
}: {
  stats: readonly InclusionStat[];
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto mt-1 w-full max-w-full text-center", className)}>
      <p
        className={cn(
          "font-thryon mx-auto block w-full text-center uppercase tracking-[0.16em] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.55)]",
          compact ? "text-[17px] sm:text-[19px]" : "text-[22px] sm:text-[26px]",
        )}
      >
        What You Get
      </p>
      <div className="mx-auto mt-2 grid w-full grid-cols-2 overflow-hidden rounded-lg border border-white/10 divide-x divide-y divide-white/10">
        {stats.map((block) => (
          <StatCell key={`${block.value}-${block.label}`} block={block} compact={compact} />
        ))}
      </div>
      <p
        className={cn(
          "font-thryon mx-auto mt-3 block w-full text-center uppercase tracking-[0.16em] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.55)]",
          compact ? "text-[17px] sm:text-[19px]" : "text-[22px] sm:text-[26px]",
        )}
      >
        Plus You Get
      </p>
      <div className="mx-auto mt-2 flex w-full justify-center overflow-hidden rounded-lg border border-white/10">
        <div className="flex w-full flex-col items-center justify-center px-2 py-2.5 text-center sm:px-3 sm:py-3">
          <div className="flex items-baseline justify-center gap-1.5">
            <span
              className={cn(
                "font-black tabular-nums leading-none tracking-tight text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.65)]",
                compact ? "text-[1.55rem]" : "text-[1.85rem] sm:text-[2.15rem]",
              )}
            >
              $5k
            </span>
            <span
              className={cn(
                "font-semibold tracking-[0.04em] text-sky-300/90",
                compact ? "text-[9px]" : "text-[10px] sm:text-[11px]",
              )}
            >
              (Worth)
            </span>
          </div>
          <div
            className={cn(
              "mt-1.5 font-black uppercase leading-none tracking-[0.12em] text-[#f5c814]",
              compact ? "text-[12px]" : "text-[13px] sm:text-[15px]",
            )}
          >
            FREE Audit
          </div>
          <div
            className={cn(
              "mt-1.5 max-w-[16rem] font-medium leading-snug text-white/85",
              compact ? "text-[9px]" : "text-[10px] sm:text-[11px]",
            )}
          >
            Free Founder Audit if you claim our Guarantee
          </div>
        </div>
      </div>
    </div>
  );
}
