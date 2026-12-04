import { useState } from "react";
import { cn } from "@/lib/cn";
import type { LandingModule } from "@/data/aiContentAutomation";
import { DemoWatchButton } from "@/components/DemoWatchButton";
import { DetailsModal } from "@/components/DetailsModal";
import { hasDemo } from "@/data/demoLinks";

type Props = {
  module: LandingModule;
  index: number;
};

const NEON_TONES = [
  {
    key: "green",
    border: "border-emerald-300/85",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(74,222,128,0.45),0_0_48px_rgba(52,211,153,0.4)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(74,222,128,0.7),0_0_72px_rgba(52,211,153,0.6)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(52,211,153,0.4)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-emerald-300/55 text-emerald-100 shadow-[0_0_16px_rgba(52,211,153,0.28)]",
    price: "border-emerald-300/55 text-emerald-100 shadow-[0_0_16px_rgba(52,211,153,0.4)]",
    panel: "border-emerald-300/45 bg-emerald-950/30",
    unlock:
      "border-emerald-300/90 bg-[linear-gradient(135deg,rgba(52,211,153,0.32),rgba(4,47,28,0.98))] text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.45)] hover:shadow-[0_0_28px_rgba(52,211,153,0.7)]",
  },
  {
    key: "pink",
    border: "border-pink-400/85",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(244,114,182,0.45),0_0_48px_rgba(236,72,153,0.4)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(244,114,182,0.7),0_0_72px_rgba(236,72,153,0.6)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.4)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-pink-400/55 text-pink-100 shadow-[0_0_16px_rgba(236,72,153,0.28)]",
    price: "border-pink-400/55 text-pink-100 shadow-[0_0_16px_rgba(236,72,153,0.4)]",
    panel: "border-pink-400/45 bg-pink-950/30",
    unlock:
      "border-pink-400/90 bg-[linear-gradient(135deg,rgba(236,72,153,0.32),rgba(76,5,50,0.98))] text-pink-100 shadow-[0_0_18px_rgba(236,72,153,0.45)] hover:shadow-[0_0_28px_rgba(236,72,153,0.7)]",
  },
  {
    key: "blue",
    border: "border-sky-400/85",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(96,165,250,0.45),0_0_48px_rgba(59,130,246,0.4)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(96,165,250,0.7),0_0_72px_rgba(59,130,246,0.6)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.4)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-sky-400/55 text-sky-100 shadow-[0_0_16px_rgba(59,130,246,0.28)]",
    price: "border-sky-400/55 text-sky-100 shadow-[0_0_16px_rgba(59,130,246,0.4)]",
    panel: "border-sky-400/45 bg-sky-950/30",
    unlock:
      "border-sky-400/90 bg-[linear-gradient(135deg,rgba(59,130,246,0.32),rgba(8,28,62,0.98))] text-sky-100 shadow-[0_0_18px_rgba(59,130,246,0.45)] hover:shadow-[0_0_28px_rgba(59,130,246,0.7)]",
  },
  {
    key: "purple",
    border: "border-violet-400/85",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(192,132,252,0.45),0_0_48px_rgba(168,85,247,0.4)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(192,132,252,0.7),0_0_72px_rgba(168,85,247,0.6)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.4)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-violet-400/55 text-violet-100 shadow-[0_0_16px_rgba(168,85,247,0.28)]",
    price: "border-violet-400/55 text-violet-100 shadow-[0_0_16px_rgba(168,85,247,0.4)]",
    panel: "border-violet-400/45 bg-violet-950/30",
    unlock:
      "border-violet-400/90 bg-[linear-gradient(135deg,rgba(168,85,247,0.32),rgba(46,8,62,0.98))] text-violet-100 shadow-[0_0_18px_rgba(168,85,247,0.45)] hover:shadow-[0_0_28px_rgba(168,85,247,0.7)]",
  },
  {
    key: "orange",
    border: "border-orange-400/85",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(251,146,60,0.45),0_0_48px_rgba(249,115,22,0.4)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(251,146,60,0.7),0_0_72px_rgba(249,115,22,0.6)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.4)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-orange-400/55 text-orange-100 shadow-[0_0_16px_rgba(249,115,22,0.28)]",
    price: "border-orange-400/55 text-orange-100 shadow-[0_0_16px_rgba(249,115,22,0.4)]",
    panel: "border-orange-400/45 bg-orange-950/30",
    unlock:
      "border-orange-400/90 bg-[linear-gradient(135deg,rgba(249,115,22,0.32),rgba(62,28,8,0.98))] text-orange-100 shadow-[0_0_18px_rgba(249,115,22,0.45)] hover:shadow-[0_0_28px_rgba(249,115,22,0.7)]",
  },
  {
    key: "gold",
    border: "border-yellow-300/85",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(245,200,20,0.5),0_0_48px_rgba(245,158,11,0.4)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(245,200,20,0.75),0_0_72px_rgba(245,158,11,0.6)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(245,200,20,0.35)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-yellow-300/55 text-yellow-100 shadow-[0_0_16px_rgba(245,158,11,0.28)]",
    price: "border-yellow-300/55 text-yellow-100 shadow-[0_0_16px_rgba(245,158,11,0.4)]",
    panel: "border-yellow-300/45 bg-yellow-950/25",
    unlock:
      "border-yellow-300/90 bg-[linear-gradient(135deg,rgba(245,200,20,0.28),rgba(62,45,8,0.98))] text-yellow-100 shadow-[0_0_18px_rgba(245,158,11,0.45)] hover:shadow-[0_0_28px_rgba(245,158,11,0.7)]",
  },
  {
    key: "white",
    border: "border-white/70",
    glow: "shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(255,255,255,0.35),0_0_48px_rgba(255,255,255,0.22)]",
    hover:
      "group-hover/card:shadow-[0_14px_38px_rgba(0,0,0,0.58),0_0_0_1px_rgba(255,255,255,0.55),0_0_72px_rgba(255,255,255,0.35)]",
    aura: "bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22)_0%,rgba(0,0,0,0)_70%)]",
    badge: "border-white/45 text-white shadow-[0_0_16px_rgba(255,255,255,0.2)]",
    price: "border-white/45 text-white shadow-[0_0_16px_rgba(255,255,255,0.28)]",
    panel: "border-white/35 bg-white/5",
    unlock:
      "border-white/70 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(12,12,16,0.98))] text-white shadow-[0_0_18px_rgba(255,255,255,0.25)] hover:shadow-[0_0_28px_rgba(255,255,255,0.4)]",
  },
] as const;

export function ModuleOfferCard({ module, index }: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const showDemo = hasDemo(module.slug);
  const tone = NEON_TONES[index % NEON_TONES.length]!;

  return (
    <>
      <article className="group/card relative z-[1] flex h-full w-full flex-col hover:z-[10] focus-within:z-[10]">
        <div
          className={cn(
            "relative flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border-2 transition-shadow duration-500",
            tone.border,
            tone.glow,
            tone.hover,
          )}
        >
          <span
            className={cn(
              "pointer-events-none absolute inset-[-18%] z-0 rounded-[2rem] opacity-70 blur-[28px] transition group-hover/card:opacity-100",
              tone.aura,
            )}
          />

          <span className="relative z-[2] m-[1px] flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.35rem] bg-[#04060d] ring-1 ring-black/70">
            <div
              className={cn(
                "relative z-[5] mx-3 mt-3 inline-flex w-fit items-center rounded-full border bg-black/70 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] sm:text-[10px]",
                tone.badge,
              )}
            >
              Module
            </div>

            <div className="relative flex h-full min-h-0 flex-col gap-2 p-2 sm:p-2.5">
              <div className="relative aspect-[16/10] min-h-[7rem] w-full shrink-0 overflow-hidden rounded-2xl border-2 border-white/20 sm:min-h-[8.5rem]">
                <img
                  src={module.image}
                  alt={module.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover/card:scale-[1.03]"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/50" />
                <span
                  className={cn(
                    "absolute right-2 top-2 z-[5] inline-flex items-center gap-1 rounded-lg border bg-[#041208]/95 px-2 py-0.5 font-mono text-[10px] font-black tabular-nums",
                    tone.price,
                  )}
                >
                  <span className="text-white/40 line-through">{module.comparePrice}</span>
                  {module.unitPrice}
                </span>
                <span className="absolute bottom-2 left-2 z-[5] font-mono text-[10px] font-bold tracking-widest text-white/70">
                  #{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div
                className={cn(
                  "flex min-h-[7.5rem] flex-1 flex-col rounded-2xl border-2 px-2.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:min-h-[8rem]",
                  tone.panel,
                )}
              >
                <h3 className="min-h-[2.75em] shrink-0 text-left text-[10px] uppercase leading-snug tracking-[0.04em] text-white sm:text-[11px] sm:tracking-[0.07em]">
                  {module.title}
                </h3>

                <div className="relative z-10 mt-auto flex shrink-0 flex-col gap-1.5">
                  {showDemo ? <DemoWatchButton plan={module.slug} compact /> : null}
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => setDetailsOpen(true)}
                      className="min-w-0 rounded-xl border border-white/40 bg-black/55 px-1.5 py-1.5 text-[9px] font-black uppercase tracking-[0.09em] text-white/95 transition hover:border-[#f5c814]/55 hover:text-[#ffe9a3] sm:text-[10px]"
                    >
                      Details
                    </button>
                    <a
                      href={module.unlockUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "min-w-0 rounded-xl border px-1.5 py-1.5 text-center text-[9px] font-black uppercase tracking-[0.09em] transition sm:text-[10px]",
                        tone.unlock,
                      )}
                    >
                      Unlock
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </span>
        </div>
      </article>

      <DetailsModal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title={module.title}
        description={module.teaser}
        imageSrc={module.image}
        price={module.unitPrice}
        comparePrice={module.comparePrice}
        unlockHref={module.unlockUrl}
        unlockLabel="Unlock Module"
      />
    </>
  );
}
