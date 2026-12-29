import { useEffect, useRef, useState, type CSSProperties } from "react";
import { STORY_LEFT_GUARANTEE_TILES } from "@/data/aiContentStory";
import { storyForPack } from "@/data/packs";
import { packSaving, type LandingPack } from "@/data/packTypes";
import type { NeonTone } from "@/content/syndicateEmailArchive";
import { FOUNDER_AUDIT_CLIPS } from "@/data/founderAuditClips";
import { AuditClipPlayer } from "@/components/AuditClipPlayer";
import { PRESS_FEATURED_LOGOS } from "@/data/pressLogos";
import { PackHeroDescription } from "@/components/PackHeroDescription";
import { SuccessStories } from "@/components/SuccessStories";
import { UnlockLink } from "@/components/UnlockLink";
import { WhatYouGetStats } from "@/components/WhatYouGetStats";
import { packFullDescription } from "@/data/packFullDescriptions";
import { cn } from "@/lib/cn";
import { heroImageSources } from "@/lib/heroImage";

const DOT: Record<NeonTone, string> = {
  green: "#34d399",
  pink: "#f472b6",
  blue: "#60a5fa",
  purple: "#c084fc",
  orange: "#fb923c",
  gold: "#f5c814",
  white: "#ffffff",
};

const TITLE_NEON = ["neon-word-cyan", "neon-word-pink", "neon-word-gold", "neon-word-green"] as const;

const FOUNDER_AUDIT_CLIP_SLOTS = FOUNDER_AUDIT_CLIPS.map((clip, i) => ({
  id: `founder-audit-clip-${i + 1}`,
  n: i + 1,
  clip,
}));

/** Neon palette for audit clip cards (mobile + desktop). */
const CLIP_NEONS = [
  { hex: "#22d3ee", rgb: "34,211,238" }, // cyan
  { hex: "#f472b6", rgb: "244,114,182" }, // pink
  { hex: "#f5c814", rgb: "245,200,20" }, // gold
  { hex: "#c084fc", rgb: "192,132,252" }, // purple
  { hex: "#fb923c", rgb: "251,146,60" }, // orange
  { hex: "#34d399", rgb: "52,211,153" }, // green
  { hex: "#60a5fa", rgb: "96,165,250" }, // blue
  { hex: "#f87171", rgb: "248,113,113" }, // red
  { hex: "#a3e635", rgb: "163,230,53" }, // lime
  { hex: "#e879f9", rgb: "232,121,249" }, // fuchsia
] as const;

/**
 * Sticky PDP hero:
 * - Left: slow parallax image → black neon content blocks
 * - Right: purchase stack (long email story lives in syndicateEmailArchive)
 */
export function StickyPackHero({ pack }: { pack: LandingPack }) {
  const story = storyForPack(pack);
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [plan, setPlan] = useState<"full" | "modules">("full");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const stickyRange = Math.max(rect.height - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), stickyRange);
      setProgress(scrolled / stickyRange);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const leftDrift = progress * -42;
  const imageDrift = progress * 56;
  // Whole 2×2 grid rises together — longer scroll span = slower in/out.
  const gridT = clamp01((progress - 0.06) / 0.62);
  const imageOpacity = 1 - gridT * 0.72;
  const hero = heroImageSources(pack.heroImage);
  const isMoneyMastery = pack.plan === "bundle";
  const saving = packSaving(pack);

  return (
    <>
      <section
        id="pack-hero"
        ref={sectionRef}
        className="landing-shell relative z-10 scroll-mt-28 pt-4 lg:pt-6"
      >
        {pack.promise ? <PackPromise promise={pack.promise} className="mb-4 lg:hidden" /> : null}
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-2 lg:items-start lg:gap-0">
          {/* LEFT — image + guarantee tiles; sticky split only from lg */}
          <div className="relative min-w-0 lg:sticky lg:top-[7.5rem] lg:h-[calc(100dvh-9.5rem)] lg:self-start">
            <div
              className={cn(
                "hero-stage relative overflow-hidden rounded-[1.25rem] border border-white/10 bg-black will-change-transform sm:rounded-[1.5rem] lg:aspect-auto lg:h-full lg:max-h-none lg:rounded-r-none",
                isMoneyMastery
                  ? "aspect-[16/10] max-h-[min(58dvh,30rem)] md:max-h-[min(56dvh,34rem)]"
                  : "aspect-[4/5] max-h-[min(72dvh,34rem)] md:max-h-[min(70dvh,38rem)]",
              )}
              style={{ transform: `translate3d(0, ${leftDrift}px, 0)` }}
            >
              <div
                className="absolute inset-[-12%] will-change-transform"
                style={{
                  transform: `translate3d(0, ${imageDrift}px, 0) scale(1.08)`,
                  opacity: imageOpacity,
                }}
              >
                <picture>
                  {hero.avifSrcSet ? (
                    <source type="image/avif" srcSet={hero.avifSrcSet} sizes={hero.sizes} />
                  ) : null}
                  {hero.webpSrcSet ? (
                    <source type="image/webp" srcSet={hero.webpSrcSet} sizes={hero.sizes} />
                  ) : hero.webp ? (
                    <source type="image/webp" srcSet={hero.webp} />
                  ) : null}
                  <img
                    src={hero.jpg}
                    alt=""
                    aria-hidden
                    width={isMoneyMastery ? 1280 : 571}
                    height={isMoneyMastery ? 800 : 1024}
                    fetchPriority="high"
                    decoding="async"
                    sizes={hero.sizes}
                    className="h-full w-full object-cover object-center"
                  />
                </picture>
              </div>

              {/* 2×2 tiles — Bulletproof Guarantee + 3 promise cards */}
              <div
                className="absolute inset-0 z-10 grid grid-cols-2 grid-rows-2 gap-2 overflow-hidden p-2 will-change-transform sm:gap-3 sm:p-3 md:gap-3.5 md:p-4"
                style={{
                  opacity: gridT,
                  transform: `translate3d(0, ${(1 - gridT) * 110}%, 0)`,
                  pointerEvents: gridT < 0.08 ? "none" : "auto",
                }}
              >
                {/* Square 1 — BULLETPROOF GUARANTEE */}
                <article className="neon-pill neon-pill--gold neon-pill--dark-neon !mb-0 flex min-h-0 flex-col items-center justify-center overflow-hidden !rounded-xl !bg-black p-2 text-center sm:!rounded-2xl sm:p-3 md:p-4">
                  <p
                    className="hero-guarantee-title font-thryon flex flex-col gap-0.5 uppercase leading-[0.92] tracking-[0.02em]"
                    style={{
                      color: DOT.gold,
                      textShadow: `0 0 12px ${DOT.gold}, 0 0 28px ${DOT.gold}66`,
                    }}
                  >
                    <span>Bulletproof Refund</span>
                    <span>Guarantee</span>
                  </p>
                </article>

                {/* Squares 2–4 — Free Audit / 48hr Refund / No Hidden… */}
                {STORY_LEFT_GUARANTEE_TILES.map((tile, i) => {
                  const tone = (["pink", "blue", "orange"] as const)[i] ?? "pink";
                  return (
                    <article
                      key={tile.id}
                      className={cn(
                        "neon-pill neon-pill--" + tone,
                        "neon-pill--dark-neon",
                        "!mb-0 flex min-h-0 flex-col items-center justify-center overflow-hidden !rounded-xl !bg-black p-1.5 text-center sm:!rounded-2xl sm:p-2.5 md:p-3.5",
                      )}
                    >
                      <img
                        src={tile.icon}
                        alt=""
                        aria-hidden
                        width={130}
                        height={130}
                        className="hero-guarantee-icon object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.35)]"
                        decoding="async"
                        loading="lazy"
                      />
                      <div className="mt-1.5 flex flex-col gap-0.5 sm:mt-2 md:mt-2.5">
                        {tile.lines.map((line) =>
                          line.emphasis === "primary" ? (
                            <p
                              key={line.text}
                              className="hero-guarantee-primary font-thryon leading-tight tracking-tight"
                              style={{
                                color: DOT[tone],
                                textShadow: `0 0 10px ${DOT[tone]}, 0 0 22px ${DOT[tone]}66`,
                              }}
                            >
                              {line.text}
                            </p>
                          ) : (
                            <p
                              key={line.text}
                              className="hero-guarantee-secondary font-mono leading-snug text-[#edf7f2]/92"
                            >
                              {line.text}
                            </p>
                          ),
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT — purchase / story column */}
          <div className="flex min-w-0 flex-col gap-8 border-white/10 pb-12 lg:gap-10 lg:border-l lg:pb-20 lg:pl-8">
            <div>
              <div
                id="proof"
                className="flex scroll-mt-28 flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[13px] tracking-[0.08em] text-[#c8d5cf]/90 sm:text-[15px] lg:text-[16px]"
              >
                <span className="text-[15px] text-[#f5c814] sm:text-[17px] lg:text-[18px]">★★★★★</span>
                <span>
                  {story.socialProof.rating} {story.socialProof.reviewsLabel}
                </span>
                <span className="text-white/50" aria-hidden>
                  |
                </span>
                <span>{story.socialProof.servingsLabel}</span>
              </div>

              <p className="mt-5 font-mono text-[12px] font-bold tracking-[0.22em] text-emerald-300 uppercase sm:text-[14px] lg:text-[15px]">
                Full pack · Elite offer
              </p>
              <h1 className="mt-2 flex flex-col gap-1.5 text-[clamp(1.75rem,1.2rem+2.8vw,3.1rem)] leading-[0.95] tracking-tight">
                {pack.titleLines.length <= 2 ? (
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {pack.titleLines.map((line, i) => (
                      <span
                        key={line}
                        className={cn("font-thryon uppercase", TITLE_NEON[i % TITLE_NEON.length])}
                      >
                        {line}
                      </span>
                    ))}
                  </span>
                ) : (
                  <>
                    <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      {pack.titleLines.slice(0, -1).map((line, i) => (
                        <span
                          key={line}
                          className={cn("font-thryon uppercase", TITLE_NEON[i % TITLE_NEON.length])}
                        >
                          {line}
                        </span>
                      ))}
                    </span>
                    <span
                      className={cn(
                        "font-thryon uppercase",
                        TITLE_NEON[(pack.titleLines.length - 1) % TITLE_NEON.length],
                      )}
                    >
                      {pack.titleLines[pack.titleLines.length - 1]}
                    </span>
                  </>
                )}
              </h1>
              {pack.promise ? <PackPromise promise={pack.promise} className="mt-5 hidden lg:block" /> : null}

              <WhatYouGetStats
                stats={pack.stats}
                plusContent={
                  pack.plan === "bundle" ? (
                    <div className="flex w-full flex-col items-center justify-center px-2 py-2.5 text-center sm:px-3 sm:py-3">
                      <div className="programs-stat-neon text-[clamp(1.45rem,4.5vw,2.15rem)] font-black tabular-nums leading-none tracking-tight text-sky-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.65)]">
                        53
                      </div>
                      <div className="mt-0.5 font-mono text-[clamp(9px,2.2vw,11px)] font-extrabold uppercase leading-none tracking-[0.08em] text-sky-400">
                        Videos
                      </div>
                      <div className="mt-1 max-w-[14rem] font-mono text-[clamp(9px,2.2vw,11px)] font-medium leading-tight text-white/90">
                        Technical Trading Pack
                      </div>
                      <div className="mt-0.5 max-w-[14rem] font-mono text-[clamp(8px,2vw,10px)] font-medium leading-snug text-white/65">
                        Learn 23 Advanced Trading Strategies
                      </div>
                    </div>
                  ) : undefined
                }
              />

              <PackHeroDescription
                teaser={pack.teaser}
                fullDescription={packFullDescription(pack.plan, pack.detailDescription)}
                projects={pack.buildHighlights}
                projectsHeading={pack.projectsHeading}
              />

              <div className="mx-auto mt-6 w-full max-w-xl">
                <div className="rounded-2xl border border-white/15 bg-black/70 px-4 py-4 sm:px-6 sm:py-5">
                  <p className="text-center font-mono text-[10px] font-bold tracking-[0.18em] text-white/65 uppercase">
                    As featured in
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
                    {PRESS_FEATURED_LOGOS.map((logo) => (
                      <a
                        key={logo.alt}
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="opacity-80 transition hover:opacity-100"
                      >
                        <img
                          src={logo.src}
                          alt={logo.alt}
                          width={logo.width}
                          height={logo.height}
                          className="h-10 w-auto object-contain sm:h-12"
                          loading="lazy"
                          decoding="async"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Purchase — premium neon PDP (IM8-style layout) */}
            <div id="pricing" className="scroll-mt-28 space-y-3">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-emerald-300/85 uppercase">
                Purchase options:
              </p>

              <button
                type="button"
                onClick={() => setPlan("full")}
                className={cn(
                  "relative w-full rounded-2xl border-2 bg-black/90 p-4 text-left transition sm:p-5",
                  plan === "full"
                    ? "border-emerald-300/80 shadow-[0_0_32px_rgba(52,211,153,0.28)]"
                    : "border-white/20 opacity-90 hover:border-white/35",
                )}
              >
                <span className="absolute -top-2.5 right-4 rounded-md border border-[#f5c814]/50 bg-[#1a1400] px-2.5 py-1 font-mono text-[9px] font-black tracking-[0.14em] text-[#f5c814] uppercase shadow-[0_0_16px_rgba(245,200,20,0.35)]">
                  Special offer
                </span>
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                      plan === "full" ? "border-emerald-300 bg-emerald-400/30" : "border-white/35",
                    )}
                    aria-hidden
                  >
                    {plan === "full" ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                    ) : null}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-thryon text-lg tracking-tight text-white sm:text-xl">
                        Full vault · {pack.modules.length} modules
                      </p>
                      {saving ? (
                        <span className="rounded-full bg-[#f5c814]/20 px-2 py-0.5 font-mono text-[9px] font-black tracking-[0.12em] text-[#f5c814] uppercase">
                          {saving.percent}% off
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-3 flex flex-wrap items-end gap-2">
                      <span className="font-mono text-sm text-white/60 line-through">{pack.comparePrice}</span>
                      <span className="font-thryon text-3xl leading-none text-[#f5c814] sm:text-4xl">
                        {pack.displayPrice}
                      </span>
                      <span className="pb-1 font-mono text-[11px] text-[#c8d5cf]/75">{pack.billingLabel}</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-pink-400/35 bg-pink-500/10 px-2.5 py-1.5">
                      <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-pink-200 uppercase">
                        Final price {pack.displayPrice}
                      </span>
                      {saving ? (
                        <span className="font-mono text-[10px] font-black text-[#f5c814]">
                          Save {saving.amount}
                        </span>
                      ) : null}
                    </div>
                    <ul className="mt-4 space-y-2">
                      {[
                        "Lifetime access — every protocol unlocked",
                        isMoneyMastery ? "251 video lessons included" : "28 real project builds included",
                        "Free Founder Audit if you claim our Guarantee ($7k worth)",
                      ].map((line) => (
                        <li key={line} className="flex items-start gap-2 font-body text-[13px] text-[#edf7f2]/92">
                          <span className="mt-0.5 text-emerald-300" aria-hidden>
                            ✓
                          </span>
                          {line}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#f5c814] uppercase">
                        Bonus · Operator kit
                      </p>
                      <p className="mt-1 font-body text-[12px] text-[#c8d5cf]/90">
                        Pack demos + module trailers + dashboard entitlement after checkout.
                      </p>
                    </div>
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPlan("modules");
                  document.getElementById("modules")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-2xl border-2 bg-black/70 px-4 py-3.5 text-left transition",
                  plan === "modules"
                    ? "border-[#f5c814]/70 shadow-[0_0_24px_rgba(245,200,20,0.22)]"
                    : "border-white/18 opacity-90 hover:border-white/30",
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2",
                      plan === "modules" ? "border-[#f5c814] bg-[#f5c814]/25" : "border-white/35",
                    )}
                    aria-hidden
                  >
                    {plan === "modules" ? (
                      <span className="h-2.5 w-2.5 rounded-full bg-[#f5c814]" />
                    ) : null}
                  </span>
                  <p className="font-body text-sm font-semibold text-white">Buy only one Module</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-white/60 line-through">{pack.moduleCompare}</p>
                  <p className="font-thryon text-xl leading-none text-white">{pack.modulePrice}</p>
                </div>
              </button>

              <SuccessStories />

              {plan === "full" ? (
                <UnlockLink
                  href={pack.checkoutUrl}
                  itemName={pack.title}
                  prefetchOnView
                  className="cta-glow inline-flex w-full items-center justify-center rounded-2xl border border-emerald-300/70 bg-[linear-gradient(135deg,rgba(52,211,153,0.45),rgba(4,47,28,0.98))] px-5 py-4 font-mono text-xs font-black tracking-[0.16em] text-emerald-50 uppercase shadow-[0_0_34px_rgba(52,211,153,0.45)] transition hover:shadow-[0_0_46px_rgba(52,211,153,0.65)]"
                >
                  {`Unlock full pack · ${pack.displayPrice}`}
                </UnlockLink>
              ) : (
                <a
                  href="#modules"
                  className="cta-glow inline-flex w-full items-center justify-center rounded-2xl border border-emerald-300/70 bg-[linear-gradient(135deg,rgba(52,211,153,0.45),rgba(4,47,28,0.98))] px-5 py-4 font-mono text-xs font-black tracking-[0.16em] text-emerald-50 uppercase shadow-[0_0_34px_rgba(52,211,153,0.45)] transition hover:shadow-[0_0_46px_rgba(52,211,153,0.65)]"
                >
                  {`Browse modules · ${pack.modulePrice}`}
                </a>
              )}

              <div className="pt-2">
                <h2 className="font-thryon text-center text-[clamp(1.05rem,2.4vw,1.35rem)] tracking-tight text-white">
                  1 on 1 Audit Clips with Founder
                </h2>
                <div
                  className="mt-4 flex w-full gap-3 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory [scrollbar-width:thin]"
                  role="list"
                  aria-label="1 on 1 audit clips with founder"
                >
                  {FOUNDER_AUDIT_CLIP_SLOTS.map((slot, i) => {
                    const neon = CLIP_NEONS[i % CLIP_NEONS.length];
                    const neonStyle = {
                      "--clip-neon": neon.hex,
                      "--clip-neon-rgb": neon.rgb,
                    } as CSSProperties;
                    return (
                      <div
                        key={slot.id}
                        role="listitem"
                        className="snap-start w-[calc(50%-0.375rem)] shrink-0 basis-[calc(50%-0.375rem)] self-start sm:w-[10.5rem] sm:basis-[10.5rem] lg:w-[11.25rem] lg:basis-[11.25rem]"
                      >
                        {slot.clip ? (
                          <AuditClipPlayer clip={slot.clip} frameStyle={neonStyle} />
                        ) : (
                          <div
                            className="founder-audit-clip relative aspect-[9/16] overflow-hidden rounded-xl border bg-black/80"
                            style={neonStyle}
                          >
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-3 text-center">
                              <span className="founder-audit-clip-play flex h-10 w-10 items-center justify-center rounded-full border text-white">
                                ▶
                              </span>
                              <span className="founder-audit-clip-label font-mono text-[10px] tracking-[0.12em] uppercase">
                                Clip {slot.n}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

/** What the buyer will be able to do: above the artwork on phones, under the title on desktop. */
function PackPromise({
  promise,
  className,
}: {
  promise: NonNullable<LandingPack["promise"]>;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="font-thryon text-[clamp(1.4rem,1.1rem+1.4vw,1.9rem)] leading-[1.12] tracking-tight text-white">
        {promise.line}
      </p>
      <p className="mt-2 font-mono text-[14px] leading-relaxed text-[#edf7f2]/90 sm:text-[15px]">{promise.detail}</p>
    </div>
  );
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}
