import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";
import type { LandingModule } from "@/data/packTypes";
import { DemoWatchButton } from "@/components/DemoWatchButton";
import { DetailsModal } from "@/components/DetailsModal";
import { UnlockLink } from "@/components/UnlockLink";
import { hasDemo } from "@/data/demoLinks";
import { moduleImageSources } from "@/lib/moduleImage";

type Props = {
  module: LandingModule;
  index: number;
  /** Optional Details modal banner. Omit / null to hide header image. */
  detailsImageSrc?: string | null;
  /** Override Unlock label inside Details modal. */
  unlockLabel?: string;
  /** Money Mastery included vaults — hide Unlock on the card. */
  hideUnlock?: boolean;
  /** Money Mastery — big neon stats like What You Get / Plus You Get. */
  neonStats?: boolean;
  /** Link to that pack’s landing so visitors can browse all videos. */
  viewAllVideosHref?: string;
  detailsEyebrow?: string;
};

const NEON_STAT_TONES = [
  { figure: "text-yellow-300", glow: "drop-shadow-[0_0_10px_rgba(253,224,71,0.65)]" },
  { figure: "text-pink-400", glow: "drop-shadow-[0_0_10px_rgba(244,114,182,0.65)]" },
  { figure: "text-emerald-400", glow: "drop-shadow-[0_0_10px_rgba(52,211,153,0.65)]" },
  { figure: "text-purple-400", glow: "drop-shadow-[0_0_10px_rgba(192,132,252,0.65)]" },
  { figure: "text-sky-400", glow: "drop-shadow-[0_0_10px_rgba(56,189,248,0.65)]" },
] as const;

/** Matches Frontend-Dashboard `VAULT_SUB_COURSE_NEON_ACCENTS` + PlanOfferCard themes. */
const MODULE_THEMES = [
  {
    key: "amber",
    border: "rgba(251,191,36,0.85)",
    glow: "rgba(245,158,11,0.55)",
    panelBorder: "border-amber-300/35",
    panelBg: "bg-amber-950/28",
    badge: "border-amber-300/50 bg-[#1a1204]/95 text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.28)]",
    price: "border-amber-300/50 bg-[#1a1204]/95 text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.28)]",
    details:
      "border-[#caa724]/55 bg-black/55 text-[#ffe9a3]/95 hover:border-[#caa724]/85 hover:text-[#ffe9a3]",
    unlock:
      "border-[#caa724]/90 bg-[linear-gradient(135deg,rgba(202,167,36,0.28),rgba(98,73,11,0.98))] text-[#ffe9a3] shadow-[0_0_20px_rgba(202,167,36,0.6),inset_0_0_0_1px_rgba(202,167,36,0.35)] hover:shadow-[0_0_30px_rgba(202,167,36,0.9),0_0_52px_rgba(202,167,36,0.5),inset_0_0_0_1px_rgba(202,167,36,0.55)]",
  },
  {
    key: "pink",
    border: "rgba(244,114,182,0.85)",
    glow: "rgba(236,72,153,0.55)",
    panelBorder: "border-fuchsia-300/40",
    panelBg: "bg-fuchsia-950/30",
    badge: "border-fuchsia-300/55 bg-[#180818]/95 text-fuchsia-100 shadow-[0_0_22px_rgba(236,72,153,0.45)]",
    price: "border-fuchsia-300/55 bg-[#180818]/95 text-fuchsia-100 shadow-[0_0_22px_rgba(236,72,153,0.45)]",
    details:
      "border-fuchsia-300/55 bg-black/55 text-fuchsia-100 hover:border-fuchsia-300/85 hover:text-pink-50",
    unlock:
      "border-fuchsia-300/90 bg-[linear-gradient(135deg,rgba(236,72,153,0.32),rgba(76,5,50,0.98))] text-pink-100 shadow-[0_0_24px_rgba(236,72,153,0.65),0_0_48px_rgba(217,70,239,0.35),inset_0_0_0_1px_rgba(244,114,182,0.45)] hover:shadow-[0_0_36px_rgba(236,72,153,0.85),0_0_72px_rgba(217,70,239,0.55),inset_0_0_0_1px_rgba(244,114,182,0.65)]",
  },
  {
    key: "green",
    border: "rgba(74,222,128,0.85)",
    glow: "rgba(52,211,153,0.55)",
    panelBorder: "border-emerald-300/40",
    panelBg: "bg-emerald-950/30",
    badge: "border-emerald-300/55 bg-[#041208]/95 text-emerald-100 shadow-[0_0_22px_rgba(52,211,153,0.45)]",
    price: "border-emerald-300/55 bg-[#041208]/95 text-emerald-100 shadow-[0_0_22px_rgba(52,211,153,0.45)]",
    details:
      "border-emerald-300/55 bg-black/55 text-emerald-100 hover:border-emerald-300/85 hover:text-emerald-50",
    unlock:
      "border-emerald-300/90 bg-[linear-gradient(135deg,rgba(52,211,153,0.32),rgba(4,47,28,0.98))] text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.65),0_0_48px_rgba(16,185,129,0.35),inset_0_0_0_1px_rgba(74,222,128,0.45)] hover:shadow-[0_0_36px_rgba(52,211,153,0.85),0_0_72px_rgba(16,185,129,0.55),inset_0_0_0_1px_rgba(74,222,128,0.65)]",
  },
  {
    key: "purple",
    border: "rgba(192,132,252,0.85)",
    glow: "rgba(168,85,247,0.55)",
    panelBorder: "border-violet-300/40",
    panelBg: "bg-violet-950/30",
    badge: "border-violet-300/55 bg-[#120818]/95 text-violet-100 shadow-[0_0_22px_rgba(168,85,247,0.45)]",
    price: "border-violet-300/55 bg-[#120818]/95 text-violet-100 shadow-[0_0_22px_rgba(168,85,247,0.45)]",
    details:
      "border-violet-300/55 bg-black/55 text-violet-100 hover:border-violet-300/85 hover:text-violet-50",
    unlock:
      "border-violet-300/90 bg-[linear-gradient(135deg,rgba(168,85,247,0.32),rgba(46,8,62,0.98))] text-violet-100 shadow-[0_0_24px_rgba(168,85,247,0.65),0_0_48px_rgba(139,92,246,0.35),inset_0_0_0_1px_rgba(192,132,252,0.45)] hover:shadow-[0_0_36px_rgba(168,85,247,0.85),0_0_72px_rgba(139,92,246,0.55),inset_0_0_0_1px_rgba(192,132,252,0.65)]",
  },
  {
    key: "cyan",
    border: "rgba(103,232,249,0.85)",
    glow: "rgba(34,211,238,0.55)",
    panelBorder: "border-cyan-300/35",
    panelBg: "bg-cyan-950/28",
    badge: "border-cyan-300/50 bg-[#031018]/95 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.28)]",
    price: "border-cyan-300/50 bg-[#031018]/95 text-cyan-100 shadow-[0_0_16px_rgba(34,211,238,0.28)]",
    details:
      "border-cyan-300/50 bg-black/55 text-cyan-100 hover:border-cyan-300/85 hover:text-cyan-50",
    unlock:
      "border-cyan-300/85 bg-[linear-gradient(135deg,rgba(34,211,238,0.22),rgba(6,26,42,0.98))] text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.45),inset_0_0_0_1px_rgba(103,232,249,0.35)] hover:shadow-[0_0_30px_rgba(34,211,238,0.65),0_0_52px_rgba(14,165,233,0.35),inset_0_0_0_1px_rgba(103,232,249,0.5)]",
  },
  {
    key: "red",
    border: "rgba(248,113,113,0.85)",
    glow: "rgba(239,68,68,0.55)",
    panelBorder: "border-red-400/40",
    panelBg: "bg-red-950/30",
    badge: "border-red-400/55 bg-[#180808]/95 text-red-100 shadow-[0_0_22px_rgba(239,68,68,0.45)]",
    price: "border-red-400/55 bg-[#180808]/95 text-red-100 shadow-[0_0_22px_rgba(239,68,68,0.45)]",
    details:
      "border-red-400/55 bg-black/55 text-red-100 hover:border-red-400/85 hover:text-red-50",
    unlock:
      "border-red-400/90 bg-[linear-gradient(135deg,rgba(239,68,68,0.32),rgba(62,8,8,0.98))] text-red-100 shadow-[0_0_24px_rgba(239,68,68,0.65),inset_0_0_0_1px_rgba(248,113,113,0.45)] hover:shadow-[0_0_36px_rgba(239,68,68,0.85),inset_0_0_0_1px_rgba(248,113,113,0.65)]",
  },
  {
    key: "orange",
    border: "rgba(251,146,60,0.85)",
    glow: "rgba(249,115,22,0.55)",
    panelBorder: "border-orange-400/40",
    panelBg: "bg-orange-950/28",
    badge: "border-orange-400/55 bg-[#180e04]/95 text-orange-100 shadow-[0_0_22px_rgba(249,115,22,0.45)]",
    price: "border-orange-400/55 bg-[#180e04]/95 text-orange-100 shadow-[0_0_22px_rgba(249,115,22,0.45)]",
    details:
      "border-orange-400/55 bg-black/55 text-orange-100 hover:border-orange-400/85 hover:text-orange-50",
    unlock:
      "border-orange-400/90 bg-[linear-gradient(135deg,rgba(249,115,22,0.32),rgba(62,28,8,0.98))] text-orange-100 shadow-[0_0_24px_rgba(249,115,22,0.65),inset_0_0_0_1px_rgba(251,146,60,0.45)] hover:shadow-[0_0_36px_rgba(249,115,22,0.85),inset_0_0_0_1px_rgba(251,146,60,0.65)]",
  },
  {
    key: "blue",
    border: "rgba(96,165,250,0.85)",
    glow: "rgba(59,130,246,0.55)",
    panelBorder: "border-blue-400/40",
    panelBg: "bg-blue-950/30",
    badge: "border-blue-400/55 bg-[#081018]/95 text-blue-100 shadow-[0_0_22px_rgba(59,130,246,0.45)]",
    price: "border-blue-400/55 bg-[#081018]/95 text-blue-100 shadow-[0_0_22px_rgba(59,130,246,0.45)]",
    details:
      "border-blue-400/55 bg-black/55 text-blue-100 hover:border-blue-400/85 hover:text-blue-50",
    unlock:
      "border-blue-400/90 bg-[linear-gradient(135deg,rgba(59,130,246,0.32),rgba(8,22,62,0.98))] text-blue-100 shadow-[0_0_24px_rgba(59,130,246,0.65),inset_0_0_0_1px_rgba(96,165,250,0.45)] hover:shadow-[0_0_36px_rgba(59,130,246,0.85),inset_0_0_0_1px_rgba(96,165,250,0.65)]",
  },
] as const;

/**
 * Module card chrome matching Frontend-Dashboard PlanOfferCard (`size="module"`).
 * Neon title art lives inside the thumbnail image (same as main site).
 */
export function ModuleOfferCard({
  module,
  index,
  detailsImageSrc,
  unlockLabel,
  hideUnlock = false,
  neonStats = false,
  viewAllVideosHref,
  detailsEyebrow,
}: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const showDemo = hasDemo(module.slug);
  const theme = MODULE_THEMES[index % MODULE_THEMES.length]!;
  const showCompare = Boolean(module.comparePrice && module.comparePrice !== "—");
  const thumb = moduleImageSources(module.image);
  const hasPackStats = module.lessonCount != null || Boolean(module.watchTime);
  const showUnlock = !hideUnlock;
  const toneA = NEON_STAT_TONES[index % NEON_STAT_TONES.length]!;
  const toneB = NEON_STAT_TONES[(index + 1) % NEON_STAT_TONES.length]!;

  const shellStyle = {
    "--poc-border": theme.border,
    "--poc-glow": theme.glow,
    borderColor: theme.border,
    boxShadow: `0 6px 16px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06), 0 0 12px ${theme.glow}`,
  } as CSSProperties;

  return (
    <>
      <article
        className="group/card relative z-[1] mx-auto flex h-full w-full min-h-0 flex-col hover:z-[10] focus-within:z-[10]"
      >
        <div
          className={cn(
            "relative flex h-full min-h-0 flex-col rounded-3xl border-2 transition-shadow duration-500 group-hover/card:shadow-[0_8px_22px_rgba(0,0,0,0.58),0_0_0_1px_rgba(255,255,255,0.07),0_0_26px_var(--poc-glow)]",
            module.lessonCount != null || module.watchTime || module.videoLength
              ? "overflow-visible"
              : "overflow-hidden",
          )}
          style={shellStyle}
        >
          <span
            className={cn(
              "relative z-[2] m-[1px] flex min-h-0 flex-1 flex-col rounded-[1.45rem] bg-[#04060d] ring-1 ring-black/70",
              module.lessonCount != null || module.watchTime || module.videoLength
                ? "overflow-visible"
                : "overflow-hidden",
            )}
          >
            <div
              className={cn(
                "relative z-[5] mx-3 mt-3 inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] sm:text-[10px]",
                "bg-black/70",
                theme.badge,
              )}
            >
              Module
            </div>

            <div className="relative z-[3] flex h-full min-h-0 flex-col gap-2 p-2 sm:p-2.5">
              <div className="relative aspect-[16/10] min-h-[7rem] w-full shrink-0 overflow-hidden rounded-2xl border-2 border-white/20 sm:min-h-[8.5rem]">
                <picture>
                  {thumb.webp ? (
                    <source type="image/webp" srcSet={thumb.webp} sizes={thumb.sizes} />
                  ) : null}
                  <img
                    src={thumb.src}
                    alt={module.title}
                    width={720}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    sizes={thumb.sizes}
                    className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover/card:scale-[1.03]"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/45" />

                <div className="absolute right-0 top-0 z-[8] sm:right-0.5 sm:top-0.5">
                  <span
                    className={cn(
                      "plan-offer-card__vault-price-badge inline-flex flex-col items-center justify-center rounded-md border font-mono font-black tabular-nums leading-none tracking-normal",
                      theme.price,
                      showCompare
                        ? "min-h-[4.25rem] min-w-[4.75rem] gap-1 px-2.5 py-2 text-[14px] sm:min-h-[5.5rem] sm:min-w-[6.75rem] sm:gap-2 sm:px-4 sm:py-3.5 sm:text-[18px]"
                        : "h-9 w-[4.5rem] text-[13px] sm:h-10 sm:w-20 sm:text-[16px]",
                    )}
                    style={{ fontFeatureSettings: '"tnum" 1, "lnum" 1' }}
                  >
                    {showCompare ? (
                      <>
                        <span className="relative inline-block text-[13px] font-bold leading-[1.2] tracking-[0.02em] text-[rgba(255,245,220,0.55)] sm:text-[18px]">
                          {module.comparePrice}
                          <span
                            aria-hidden
                            className="pointer-events-none absolute left-[-6%] top-1/2 h-px w-[112%] -translate-y-1/2 bg-[rgba(156,163,175,0.7)]"
                          />
                        </span>
                        <span className="text-[16px] font-black leading-[1.15] tracking-[0.01em] text-[#fff5dc] sm:text-[22px]">
                          {module.unitPrice}
                        </span>
                      </>
                    ) : (
                      module.unitPrice
                    )}
                  </span>
                </div>
              </div>

              <div
                className={cn(
                  "flex flex-1 flex-col rounded-2xl border-2 px-2.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md",
                  "bg-black/60",
                  neonStats && hasPackStats
                    ? "min-h-[13.5rem] overflow-visible sm:min-h-[14.25rem]"
                    : module.lessonCount != null || module.watchTime || module.videoLength
                      ? "min-h-[11.5rem] overflow-visible sm:min-h-[12.25rem]"
                      : "min-h-[8.25rem] overflow-hidden sm:min-h-[8.75rem]",
                  theme.panelBorder,
                  theme.panelBg,
                )}
              >
                <h3 className="plan-offer-card__title program-card-title min-h-[2.75em] shrink-0 text-left text-[10px] uppercase leading-snug tracking-[0.04em] text-white sm:text-[11px] sm:tracking-[0.07em]">
                  {module.title}
                </h3>

                {neonStats && hasPackStats ? (
                  <div className="mt-1.5 grid w-full shrink-0 grid-cols-2 divide-x divide-white/10 overflow-hidden rounded-lg border border-white/10">
                    {module.lessonCount != null ? (
                      <div className="flex flex-col items-center justify-center px-1.5 py-2 text-center sm:px-2 sm:py-2.5">
                        <div
                          className={cn(
                            "programs-stat-neon text-[clamp(1.25rem,4vw,1.75rem)] font-black tabular-nums leading-none tracking-tight",
                            toneA.figure,
                            toneA.glow,
                          )}
                        >
                          {module.lessonCount}
                        </div>
                        <div
                          className={cn(
                            "mt-0.5 font-mono text-[clamp(8px,2vw,10px)] font-extrabold uppercase leading-none tracking-[0.08em]",
                            toneA.figure,
                          )}
                        >
                          Videos
                        </div>
                        <div className="mt-1 font-mono text-[clamp(8px,1.8vw,10px)] font-medium leading-tight text-white/85">
                          No. of Videos
                        </div>
                      </div>
                    ) : null}
                    {module.watchTime ? (
                      <div className="flex flex-col items-center justify-center px-1.5 py-2 text-center sm:px-2 sm:py-2.5">
                        <div
                          className={cn(
                            "programs-stat-neon text-[clamp(1.25rem,4vw,1.75rem)] font-black tabular-nums leading-none tracking-tight",
                            toneB.figure,
                            toneB.glow,
                          )}
                        >
                          {module.watchTime.replace(/^~/, "")}
                        </div>
                        <div
                          className={cn(
                            "mt-0.5 font-mono text-[clamp(8px,2vw,10px)] font-extrabold uppercase leading-none tracking-[0.08em]",
                            toneB.figure,
                          )}
                        >
                          Watch
                        </div>
                        <div className="mt-1 font-mono text-[clamp(8px,1.8vw,10px)] font-medium leading-tight text-white/85">
                          Watch Time
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : hasPackStats || module.videoLength ? (
                  <div
                    className={cn(
                      "program-card-stats-lines mt-1 shrink-0 font-mono uppercase tracking-[0.08em] text-cyan-200/88",
                      hasPackStats
                        ? "program-card-stats-lines--inline-mobile space-y-0.5 max-xl:flex max-xl:flex-wrap max-xl:items-baseline max-xl:gap-x-2 max-xl:gap-y-0 max-xl:space-y-0"
                        : "space-y-0.5",
                    )}
                  >
                    {module.lessonCount != null ? (
                      <p className="text-[10px] max-xl:contents max-xl:text-[8px] max-xl:leading-tight sm:text-[11px]">
                        No. of Videos:{" "}
                        <span className="text-[11px] font-bold tabular-nums text-white/95 max-xl:text-[9px] sm:text-[12px]">
                          {module.lessonCount}
                        </span>
                      </p>
                    ) : null}
                    {hasPackStats && module.watchTime ? (
                      <span
                        aria-hidden
                        className="program-card-stats-lines__sep hidden text-white/30 max-xl:inline"
                      >
                        ·
                      </span>
                    ) : null}
                    {module.watchTime ? (
                      <p className="text-[9px] max-xl:contents max-xl:text-[8px] max-xl:leading-tight sm:text-[10px]">
                        Watch time:{" "}
                        <span className="text-[10px] font-bold tabular-nums text-white/95 max-xl:text-[8px] sm:text-[11px]">
                          {module.watchTime}
                        </span>
                      </p>
                    ) : null}
                    {module.videoLength && !hasPackStats ? (
                      <p className="text-[8px] sm:text-[9px]">
                        Video length:{" "}
                        <span className="font-bold tabular-nums text-white/95">
                          {module.videoLength}
                        </span>
                      </p>
                    ) : null}
                  </div>
                ) : null}

                <div className="relative z-10 mt-auto flex shrink-0 flex-col gap-1.5">
                  {showDemo ? <DemoWatchButton plan={module.slug} compact /> : null}
                  <div
                    className={cn(
                      "grid gap-1.5",
                      showUnlock || viewAllVideosHref ? "grid-cols-2" : "grid-cols-1",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setDetailsOpen(true)}
                      className={cn(
                        "inline-flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-2 py-2 text-[10px] font-black uppercase tracking-[0.09em] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition sm:text-[11px]",
                        theme.details,
                      )}
                    >
                      Details
                    </button>
                    {viewAllVideosHref ? (
                      <Link
                        to={viewAllVideosHref}
                        className={cn(
                          "inline-flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-1.5 py-2 text-center text-[9px] font-black uppercase tracking-[0.07em] transition sm:px-2 sm:text-[10px]",
                          theme.unlock,
                        )}
                      >
                        View All Videos
                      </Link>
                    ) : null}
                    {showUnlock ? (
                      <UnlockLink
                        href={module.unlockUrl}
                        itemName={module.title}
                        className={cn(
                          "inline-flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-2 py-2 text-center text-[10px] font-black uppercase tracking-[0.09em] transition sm:text-[11px]",
                          theme.unlock,
                        )}
                      >
                        Unlock
                      </UnlockLink>
                    ) : null}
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
        description={module.detailDescription || module.teaser}
        imageSrc={detailsImageSrc === null ? undefined : (detailsImageSrc ?? module.image)}
        price={module.unitPrice}
        comparePrice={module.comparePrice}
        unlockHref={showUnlock ? module.unlockUrl : undefined}
        unlockLabel={unlockLabel ?? "Unlock Module"}
        viewAllVideosHref={viewAllVideosHref}
        eyebrow={detailsEyebrow}
      />
    </>
  );
}
