import { cn } from "@/lib/cn";
import type { LandingStat } from "@/data/packTypes";

const TONE_NEON: Record<
  LandingStat["tone"],
  { figure: string; glow: string }
> = {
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

function StatCell({ block }: { block: LandingStat }) {
  const neon = TONE_NEON[block.tone] ?? TONE_NEON.gold;
  return (
    <div className="flex h-full min-h-0 flex-col items-center justify-center px-1.5 py-2.5 text-center sm:px-2 sm:py-3">
      <div className="flex min-h-[1.85rem] w-full shrink-0 items-end justify-center">
        <div
          className={cn(
            "programs-stat-neon font-black tabular-nums leading-none tracking-tight",
            neon.figure,
            neon.glow,
            "text-[clamp(1.45rem,4.5vw,2.15rem)]",
          )}
        >
          {block.value}
        </div>
      </div>
      <div
        className="mt-0.5 flex min-h-[0.75rem] w-full shrink-0 items-start justify-center"
        aria-hidden={!block.unit}
      >
        {block.unit ? (
          <div
            className={cn(
              "font-mono text-[clamp(9px,2.2vw,11px)] font-extrabold uppercase leading-none tracking-[0.08em]",
              neon.figure,
            )}
          >
            {block.unit}
          </div>
        ) : (
          <span className="invisible font-mono text-[11px] leading-none">Hrs</span>
        )}
      </div>
      <div className="mt-1 max-w-[11rem] font-mono text-[clamp(9px,2.2vw,11px)] font-medium leading-tight text-white/90">
        {block.label}
      </div>
      {block.label2 ? (
        <div className="mt-0.5 max-w-[11rem] font-mono text-[clamp(8px,2vw,10px)] font-medium leading-snug text-white/65">
          {block.label2}
        </div>
      ) : null}
    </div>
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <p className="programs-stat-heading mx-auto block w-full text-center text-[clamp(1.05rem,0.85rem+1.4vw,1.625rem)] uppercase tracking-[0.16em] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.55)]">
      {children}
    </p>
  );
}

function FreeAuditPlusCell() {
  return (
    <div className="flex w-full flex-col items-center justify-center px-2 py-2.5 text-center sm:px-3 sm:py-3">
      <div className="flex items-baseline justify-center gap-1.5">
        <span className="programs-stat-neon text-[clamp(1.45rem,4.5vw,2.15rem)] font-black tabular-nums leading-none tracking-tight text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.65)]">
          $5k
        </span>
        <span className="font-mono text-[clamp(9px,2.2vw,11px)] font-semibold tracking-[0.04em] text-sky-300/90">
          (Worth)
        </span>
      </div>
      <div className="mt-1.5 font-mono text-[clamp(12px,2.8vw,15px)] font-black uppercase leading-none tracking-[0.12em] text-[#f5c814]">
        FREE Audit
      </div>
      <div className="mt-1.5 max-w-[16rem] font-mono text-[clamp(9px,2.2vw,11px)] font-medium leading-snug text-white/85">
        Free Founder Audit if you claim our Guarantee
      </div>
    </div>
  );
}

type Props = {
  stats: readonly LandingStat[];
  className?: string;
  /** Custom Plus You Get body — defaults to Free Founder Audit. */
  plusContent?: React.ReactNode;
};

/** WHAT YOU GET 2×2 + PLUS YOU GET — below pack title, above teaser. */
export function WhatYouGetStats({ stats, className, plusContent }: Props) {
  if (!stats.length) return null;

  return (
    <div className={cn("mx-auto mt-5 w-full max-w-full text-center", className)}>
      <SectionHeading>What You Get</SectionHeading>

      <div className="mx-auto mt-2 grid w-full grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-lg border border-white/10">
        {stats.slice(0, 4).map((block) => (
          <StatCell key={`${block.value}-${block.unit}-${block.label}`} block={block} />
        ))}
      </div>

      <div className="mt-3 w-full">
        <SectionHeading>Plus You Get</SectionHeading>
      </div>

      <div className="mx-auto mt-2 flex w-full justify-center overflow-hidden rounded-lg border border-white/10">
        {plusContent ?? <FreeAuditPlusCell />}
      </div>
    </div>
  );
}
