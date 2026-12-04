import { useEffect, useRef, useState } from "react";
import { AI_CONTENT_PACK as pack } from "@/data/aiContentAutomation";
import {
  STORY_BENEFIT_PILLS,
  STORY_CREDIBILITY,
  STORY_LEFT_GUARANTEE_TILES,
  STORY_REASSURANCE,
  STORY_SOCIAL_PROOF,
  STORY_TRUST_CARDS,
} from "@/data/aiContentStory";
import { NEON_TONES, type NeonTone } from "@/content/syndicateEmailArchive";
import { PRESS_FEATURED_LOGOS } from "@/data/pressLogos";
import { TRUSTED_OPERATORS } from "@/data/trustedOperators";
import { DetailsModal } from "@/components/DetailsModal";
import { cn } from "@/lib/cn";

const DOT: Record<NeonTone, string> = {
  green: "#34d399",
  pink: "#f472b6",
  blue: "#60a5fa",
  purple: "#c084fc",
  orange: "#fb923c",
  gold: "#f5c814",
  white: "#ffffff",
};

/**
 * Sticky PDP hero:
 * - Left: slow parallax image → black neon content blocks
 * - Right: purchase stack (long email story lives in syndicateEmailArchive)
 */
export function StickyPackHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [plan, setPlan] = useState<"full" | "modules">("full");
  const [detailsOpen, setDetailsOpen] = useState(false);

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

  return (
    <>
      <section
        ref={sectionRef}
        className="relative z-10 mx-auto w-[70vw] pt-4 lg:pt-6"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start lg:gap-0">
          {/* LEFT — half of 70vw (= 35vw) */}
          <div className="relative min-w-0 lg:sticky lg:top-[7.5rem] lg:h-[calc(100dvh-9.5rem)] lg:self-start">
            <div
              className="relative h-[min(78vw,26rem)] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black sm:h-[30rem] lg:h-full lg:rounded-r-none will-change-transform"
              style={{ transform: `translate3d(0, ${leftDrift}px, 0)` }}
            >
              <div
                className="absolute inset-[-12%] will-change-transform"
                style={{
                  transform: `translate3d(0, ${imageDrift}px, 0) scale(1.08)`,
                  opacity: imageOpacity,
                }}
              >
                <img
                  src={pack.heroImage}
                  alt=""
                  aria-hidden
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* 2×2 tiles — stats + guarantee icons; entire grid flies in together */}
              <div
                className="absolute inset-0 z-10 grid grid-cols-2 grid-rows-2 gap-3 overflow-hidden p-3 will-change-transform sm:gap-3.5 sm:p-4"
                style={{
                  opacity: gridT,
                  transform: `translate3d(0, ${(1 - gridT) * 110}%, 0)`,
                  pointerEvents: gridT < 0.08 ? "none" : "auto",
                }}
              >
                {/* Square 1 — price, videos, projects, training */}
                <article className="neon-pill neon-pill--gold !mb-0 flex min-h-0 flex-col justify-center overflow-hidden !rounded-2xl !bg-black p-2.5 sm:p-3.5">
                  <p
                    className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#f5c814] uppercase sm:text-[12px]"
                    style={{ textShadow: "0 0 10px rgba(245,200,20,0.65)" }}
                  >
                    Vault stats
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:gap-2.5">
                    {[
                      { value: pack.displayPrice, label: "Price", tone: "gold" as const },
                      {
                        value: pack.stats[0]?.value ?? "29",
                        label: pack.stats[0]?.unit ?? "Videos",
                        tone: "green" as const,
                      },
                      {
                        value: pack.stats[1]?.value ?? "28",
                        label: pack.stats[1]?.unit ?? "Projects",
                        tone: "pink" as const,
                      },
                      {
                        value: pack.stats[2]?.value ?? "13",
                        label: pack.stats[2]?.unit ?? "Hrs",
                        tone: "blue" as const,
                      },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className={cn(
                          "rounded-lg border bg-black/80 px-1.5 py-2 text-center sm:px-2 sm:py-2.5",
                          "neon-pill neon-pill--" + stat.tone,
                          "!mb-0 !rounded-lg !p-1.5 sm:!p-2",
                        )}
                      >
                        <p
                          className="font-thryon text-[clamp(1.35rem,3.2vw,1.85rem)] leading-none"
                          style={{
                            color: DOT[stat.tone],
                            textShadow: `0 0 12px ${DOT[stat.tone]}, 0 0 24px ${DOT[stat.tone]}88`,
                          }}
                        >
                          {stat.value}
                        </p>
                        <p
                          className="mt-1.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase sm:text-[11px]"
                          style={{ color: DOT[stat.tone] }}
                        >
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>

                {/* Squares 2–4 — Founder audit / refund / no hidden cost */}
                {STORY_LEFT_GUARANTEE_TILES.map((tile, i) => {
                  const tone = NEON_TONES[(i + 1) % NEON_TONES.length];
                  return (
                    <article
                      key={tile.id}
                      className={cn(
                        "neon-pill neon-pill--" + tone,
                        "!mb-0 flex min-h-0 flex-col items-center justify-center overflow-hidden !rounded-2xl !bg-black p-2.5 text-center sm:p-3.5",
                      )}
                    >
                      <img
                        src={tile.icon}
                        alt=""
                        aria-hidden
                        className="h-14 w-14 object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.35)] sm:h-16 sm:w-16"
                      />
                      <h3
                        className="mt-2.5 font-thryon text-[clamp(1.05rem,2.3vw,1.35rem)] leading-tight tracking-tight"
                        style={{
                          color: DOT[tone],
                          textShadow: `0 0 10px ${DOT[tone]}, 0 0 22px ${DOT[tone]}66`,
                        }}
                      >
                        {tile.title}
                      </h3>
                      <p className="mt-2 line-clamp-4 font-body text-[12px] leading-snug text-[#edf7f2]/92 sm:text-[13px]">
                        {tile.body}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT — half of 70vw (= 35vw) */}
          <div className="flex min-w-0 flex-col gap-8 border-white/10 pb-12 lg:gap-10 lg:border-l lg:pb-20 lg:pl-8">
            <div>
              <div
                id="proof"
                className="flex scroll-mt-28 flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.06em] text-[#c8d5cf]/85"
              >
                <span className="text-[#f5c814]">★★★★★</span>
                <span>
                  {STORY_SOCIAL_PROOF.rating} {STORY_SOCIAL_PROOF.reviewsLabel}
                </span>
                <span className="text-white/25">|</span>
                <span>{STORY_SOCIAL_PROOF.servingsLabel}</span>
              </div>

              <div className="neon-pill neon-pill--gold mt-5 !mb-0 text-center">
                <p className="font-mono text-[10px] font-black tracking-[0.18em] text-[#f5c814] uppercase">
                  {STORY_CREDIBILITY.eyebrow}
                </p>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-[#c8d5cf]">
                  {STORY_CREDIBILITY.line}
                </p>
              </div>

              <p className="mt-6 font-mono text-[10px] font-bold tracking-[0.2em] text-emerald-300/90 uppercase">
                Full pack · Elite offer
              </p>
              <h1 className="mt-2 flex flex-col gap-1.5 text-[clamp(2rem,5vw,3.1rem)] leading-[0.95] tracking-tight">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-thryon neon-word-cyan uppercase">AI</span>
                  <span className="font-thryon neon-word-pink uppercase">Content</span>
                </span>
                <span className="font-thryon neon-word-gold uppercase">Automation</span>
              </h1>
              <p className="mt-4 font-body text-base leading-relaxed text-[#c8d5cf]">{pack.teaser}</p>

              <ul className="mt-6 flex flex-col gap-2">
                {STORY_BENEFIT_PILLS.map((item, i) => {
                  const tone = NEON_TONES[i % NEON_TONES.length];
                  return (
                    <li key={item} className={cn("neon-pill neon-pill--" + tone, "!mb-0 flex items-start gap-2.5")}>
                      <span
                        className="neon-pill__dot mt-1.5"
                        style={{ background: DOT[tone], color: DOT[tone] }}
                      />
                      <span className="font-body text-[13px] text-[#edf7f2]/95">{item}</span>
                    </li>
                  );
                })}
              </ul>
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
                      <span className="rounded-full bg-[#f5c814]/20 px-2 py-0.5 font-mono text-[9px] font-black tracking-[0.12em] text-[#f5c814] uppercase">
                        32% off
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap items-end gap-2">
                      <span className="font-mono text-sm text-white/40 line-through">{pack.comparePrice}</span>
                      <span className="font-thryon text-3xl leading-none text-[#f5c814] sm:text-4xl">
                        {pack.displayPrice}
                      </span>
                      <span className="pb-1 font-mono text-[11px] text-[#c8d5cf]/75">{pack.billingLabel}</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-pink-400/35 bg-pink-500/10 px-2.5 py-1.5">
                      <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-pink-200 uppercase">
                        Final price {pack.displayPrice}
                      </span>
                      <span className="font-mono text-[10px] font-black text-[#f5c814]">
                        Save $72
                      </span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {[
                        "Lifetime access — every protocol unlocked",
                        "28 real project builds included",
                        "Free Founder Audit opportunity ($5k worth)",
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
                onClick={() => setPlan("modules")}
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
                  <p className="font-body text-sm font-semibold text-white">One-time module</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-white/40 line-through">{pack.moduleCompare}</p>
                  <p className="font-thryon text-xl leading-none text-white">{pack.modulePrice}</p>
                </div>
              </button>

              <a
                href={plan === "full" ? pack.checkoutUrl : "#modules"}
                target={plan === "full" ? "_blank" : undefined}
                rel={plan === "full" ? "noopener noreferrer" : undefined}
                className="cta-glow inline-flex w-full items-center justify-center rounded-2xl border border-emerald-300/70 bg-[linear-gradient(135deg,rgba(52,211,153,0.45),rgba(4,47,28,0.98))] px-5 py-4 font-mono text-xs font-black tracking-[0.16em] text-emerald-50 uppercase shadow-[0_0_36px_rgba(52,211,153,0.45)] transition hover:shadow-[0_0_48px_rgba(52,211,153,0.65)]"
              >
                {plan === "full" ? `Unlock full pack · ${pack.displayPrice}` : `Browse modules · ${pack.modulePrice}`}
              </a>
              <button
                type="button"
                onClick={() => setDetailsOpen(true)}
                className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 bg-black/50 px-5 py-3 font-mono text-[11px] font-black tracking-[0.12em] text-white/90 uppercase transition hover:border-[#f5c814]/55 hover:text-[#ffe9a3]"
              >
                {pack.detailsLabel}
              </button>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.1em] text-[#c8d5cf]/65 uppercase">
                {STORY_REASSURANCE.map((item) => (
                  <span key={item}>✓ {item}</span>
                ))}
              </div>
            </div>

            {/* Trusted by — operator portraits */}
            <div>
              <p className="text-center font-mono text-[10px] font-bold tracking-[0.22em] text-white/50 uppercase">
                Trusted by
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                {TRUSTED_OPERATORS.map((person) => (
                  <div
                    key={person.src}
                    className="h-[68px] w-[68px] overflow-hidden rounded-full border border-emerald-300/35 bg-black shadow-[0_0_16px_rgba(52,211,153,0.2)] ring-2 ring-black sm:h-[76px] sm:w-[76px]"
                  >
                    <img
                      src={person.src}
                      alt={person.alt}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* As featured in — Forbes / GQ / LLM (replaces lab-verified row) */}
            <div className="rounded-2xl border border-white/15 bg-black/70 px-4 py-4 shadow-[0_0_28px_rgba(0,0,0,0.45)]">
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-white/55 uppercase">
                As featured in
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                  {PRESS_FEATURED_LOGOS.map((logo) => (
                    <a
                      key={logo.alt}
                      href={logo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-80 transition hover:opacity-100"
                    >
                      <img src={logo.src} alt={logo.alt} className="h-6 w-auto object-contain sm:h-7" />
                    </a>
                  ))}
                </div>
                <a
                  href={PRESS_FEATURED_LOGOS[0]?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] font-bold tracking-[0.12em] text-emerald-300/90 uppercase transition hover:text-emerald-200"
                >
                  See the feature →
                </a>
              </div>
            </div>

            {/* Trust cards */}
            <div className="space-y-2.5">
              {STORY_TRUST_CARDS.map((card, i) => {
                const tone = NEON_TONES[(i + 2) % NEON_TONES.length];
                return (
                  <div key={card.title} className={cn("neon-pill neon-pill--" + tone, "!mb-0")}>
                    <p className="font-body text-sm font-semibold text-white">{card.title}</p>
                    <p className="mt-1 font-body text-[13px] leading-relaxed text-[#c8d5cf]/88">
                      {card.body}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Closing CTA — long email story kept in syndicateEmailArchive */}
            <section className="neon-pill neon-pill--gold !mb-0">
              <h2 className="font-thryon text-2xl tracking-tight text-white">
                One checkout. Lifetime access.
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-[#c8d5cf]/90">
                {pack.detailDescription}
              </p>
              <a
                href={pack.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex rounded-xl border border-emerald-300/80 bg-emerald-400 px-6 py-3 font-body text-sm font-bold tracking-wide text-[#041208] uppercase transition hover:bg-emerald-300"
              >
                Unlock Full Pack · {pack.displayPrice}
              </a>
            </section>
          </div>
        </div>
      </section>

      <DetailsModal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        title={pack.title}
        description={pack.detailDescription}
        features={pack.modules.map((m) => m.title)}
        imageSrc={pack.heroImage}
        price={pack.displayPrice}
        comparePrice={pack.comparePrice}
        unlockHref={pack.checkoutUrl}
        unlockLabel={pack.openLabel}
      />
    </>
  );
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}
