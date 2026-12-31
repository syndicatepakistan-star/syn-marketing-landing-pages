import { useEffect, useRef, useState } from "react";
import { DemoWatchButton } from "@/components/DemoWatchButton";
import { LessonPreview } from "@/components/LessonPreview";
import { MarketingNav } from "@/components/MarketingNav";
import { StickyCheckoutBar } from "@/components/StickyCheckoutBar";
import { SuccessStories } from "@/components/SuccessStories";
import { UnlockLink } from "@/components/UnlockLink";
import { AI_CONTENT_PACK as pack } from "@/data/aiContentAutomation";
import {
  FOCUS_CLIP,
  FOCUS_PROJECTS,
  FOCUS_PROMISE,
  FOCUS_QUESTIONS,
  FOCUS_REFUND,
  FOCUS_STAGES,
} from "@/data/aiContentFocus";
import { resolveDemoChapters } from "@/data/demoLinks";
import type { LandingModule } from "@/data/packTypes";
import { PRESS_FEATURED_LOGOS } from "@/data/pressLogos";
import { schedulePrimaryCheckoutPrefetch } from "@/lib/prefetchCheckout";
import { storyForPack } from "@/data/packs";
import { usePackHead } from "@/lib/usePackHead";

const SHELL = "mx-auto w-[calc(100%-2rem)] max-w-[70rem]";
const HEADING =
  "font-thryon text-[clamp(1.4rem,1.1rem+1.6vw,2.1rem)] leading-tight tracking-tight text-white";
const BUY =
  "cta-glow inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-2xl border border-emerald-300/70 bg-[linear-gradient(135deg,rgba(52,211,153,0.45),rgba(4,47,28,0.98))] px-5 font-mono text-[15px] font-black text-emerald-50 motion-reduce:animate-none";
const SUMMARY =
  "flex min-h-[3.25rem] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-[15px] font-bold text-white [&::-webkit-details-marker]:hidden";
const PLUS =
  "shrink-0 text-xl leading-none text-emerald-300 transition-transform group-open:rotate-45 motion-reduce:transition-none";

const { socialProof } = storyForPack(pack);

function BuyButton() {
  return (
    <UnlockLink href={pack.checkoutUrl} itemName={pack.title} prefetchOnView className={BUY}>
      Get all 29 lessons · {pack.displayPrice}
    </UnlockLink>
  );
}

/** Numbered from `start`, so the opened half carries on from the first half. */
function ProjectList({
  projects,
  start,
  className = "",
}: {
  projects: readonly string[];
  start: number;
  className?: string;
}) {
  return (
    <ol
      start={start}
      className={`grid gap-x-8 gap-y-2 font-mono text-[15px] text-[#edf7f2] sm:grid-cols-2 ${className}`}
    >
      {projects.map((project, i) => (
        <li key={project} className="flex gap-2">
          <span className="w-8 shrink-0 text-right font-bold tabular-nums text-emerald-300">{start + i}.</span>
          <span>{project}</span>
        </li>
      ))}
    </ol>
  );
}

function Lesson({ lesson }: { lesson: LandingModule }) {
  // Demo buttons contact the video host as soon as they mount, so add each one only when its lesson opens.
  const [opened, setOpened] = useState(false);
  return (
    <details
      className="group/lesson border-t border-white/10"
      onToggle={(e) => {
        e.stopPropagation();
        if (e.currentTarget.open) setOpened(true);
      }}
    >
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2.5 font-mono text-[14px] text-[#edf7f2] [&::-webkit-details-marker]:hidden">
        <span>{lesson.title}</span>
        <span className="shrink-0 text-[13px] text-[#c8d5cf]/80">{lesson.videoLength}</span>
      </summary>
      <div className="px-4 pb-4">
        <ul className="space-y-1.5 font-mono text-[14px] leading-relaxed text-[#c8d5cf]">
          {resolveDemoChapters(lesson.slug).map((chapter) => (
            <li key={chapter.at}>{chapter.title}</li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {opened ? <DemoWatchButton plan={lesson.slug} compact className="!text-[12px]" /> : null}
          <UnlockLink
            href={lesson.unlockUrl}
            itemName={lesson.title}
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/35 px-2 text-center font-mono text-[12px] font-bold text-white"
          >
            Buy this one · {lesson.unitPrice}
          </UnlockLink>
        </div>
      </div>
    </details>
  );
}

/** Short page for creator visitors: promise, proof, contents, refund terms, questions, buy. */
export function AiContentLanding() {
  usePackHead(pack);
  const heroBuyRef = useRef<HTMLDivElement>(null);
  const [heroBuyVisible, setHeroBuyVisible] = useState(true);

  useEffect(() => {
    schedulePrimaryCheckoutPrefetch(pack.checkoutUrl);
  }, []);

  // The bottom bar repeats the buy button, so it waits until the first one has scrolled away.
  useEffect(() => {
    const el = heroBuyRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setHeroBuyVisible(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const firstProjects: readonly string[] = FOCUS_PROJECTS;
  const otherProjects = pack.buildHighlights.filter((p) => !firstProjects.includes(p));

  return (
    <div className="relative min-h-dvh overflow-x-clip pb-[max(7.5rem,calc(5.5rem+env(safe-area-inset-bottom)))] text-[#edf7f2]">
      <MarketingNav checkoutUrl={pack.checkoutUrl} itemName={pack.title} compact />

      <main>
        <section
          id="pack-hero"
          className={`${SHELL} grid gap-4 pt-4 lg:grid-cols-2 lg:grid-rows-[auto_auto] lg:gap-x-12 lg:gap-y-6 lg:pt-14`}
        >
          <div className="lg:self-end">
            <h1 className="font-thryon text-[clamp(1.7rem,1.2rem+2.4vw,3.2rem)] leading-[1.05] tracking-tight text-white">
              {FOCUS_PROMISE.headline}
            </h1>
            <p className="mt-2.5 max-w-xl font-mono text-[14px] leading-relaxed text-[#c8d5cf] sm:text-base lg:mt-4">
              {FOCUS_PROMISE.sub}
            </p>
            <p className="mt-2.5 flex items-center gap-2 font-mono text-[14px] text-white/85">
              <span aria-hidden className="text-[#f5c814]">
                ★★★★★
              </span>
              {socialProof.rating} {socialProof.reviewsLabel}
            </p>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <LessonPreview {...FOCUS_CLIP} poster={pack.heroImage} />
          </div>

          <div ref={heroBuyRef} id="pricing" className="max-w-xl scroll-mt-28">
            <p className="flex flex-wrap items-baseline gap-x-3 font-mono text-[14px] text-[#c8d5cf]">
              <span className="font-thryon text-3xl leading-none text-[#f5c814]">{pack.displayPrice}</span>
              once, lifetime access
            </p>
            <div className="mt-3">
              <BuyButton />
            </div>
            <p className="mt-2.5 text-center font-mono text-[13px] leading-snug text-[#c8d5cf]">
              Refund or replacement if you use it and get no results. Claim within 30 days.
            </p>
          </div>
        </section>

        <section id="proof" className={`${SHELL} scroll-mt-28 pt-14 lg:pt-20`}>
          <h2 className={HEADING}>See it before you pay</h2>
          <p className="mt-2 max-w-2xl font-mono text-[15px] leading-relaxed text-[#c8d5cf]">
            Every lesson has a free preview. Open any lesson below and watch it.
          </p>
          <p className="mt-6 font-mono text-[13px] text-[#c8d5cf]/80">Read about The Syndicate in</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-3">
            {PRESS_FEATURED_LOGOS.map((logo) => (
              <a
                key={logo.alt}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="h-7 w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            ))}
          </div>
        </section>

        <section id="stories" aria-label="Success stories" className={`${SHELL} scroll-mt-28 pt-14 lg:pt-20`}>
          <SuccessStories />
        </section>

        <section id="modules" className={`${SHELL} scroll-mt-28 pt-14 lg:pt-20`}>
          <h2 className={HEADING}>What's inside</h2>
          <p className="mt-2 font-mono text-[15px] leading-relaxed text-[#c8d5cf]">
            29 lessons, about 13 hours of video, and 28 projects to build.
          </p>
          <div className="mt-5 space-y-3">
            {FOCUS_STAGES.map((stage) => (
              <details key={stage.title} className="group overflow-hidden rounded-2xl border border-white/20 bg-black/75">
                <summary className={SUMMARY}>
                  <span>
                    {stage.title}
                    <span className="mt-0.5 block text-[13px] font-normal text-[#c8d5cf]/80">
                      {stage.lessons.length} lessons
                    </span>
                  </span>
                  <span aria-hidden className={PLUS}>
                    +
                  </span>
                </summary>
                {stage.lessons.map((n) => (
                  <Lesson key={n} lesson={pack.modules[n - 1]!} />
                ))}
              </details>
            ))}
          </div>

          <h3 className="mt-10 font-thryon text-xl tracking-tight text-white">Projects you will build</h3>
          <ProjectList projects={firstProjects} start={1} className="mt-3" />
          <details className="group mt-2">
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center font-mono text-[14px] font-bold text-emerald-300 underline underline-offset-4 group-open:hidden [&::-webkit-details-marker]:hidden">
              See projects {firstProjects.length + 1} to {firstProjects.length + otherProjects.length}
            </summary>
            <ProjectList projects={otherProjects} start={firstProjects.length + 1} />
          </details>
        </section>

        <section id="guarantee" className={`${SHELL} scroll-mt-28 pt-14 lg:pt-20`}>
          <div className="rounded-2xl border border-[#f5c814]/50 bg-black/75 p-5 sm:p-7">
            <h2 className={HEADING}>If you don't get results</h2>
            <ul className="mt-3 space-y-2.5 font-mono text-[15px] leading-relaxed text-[#edf7f2]">
              {FOCUS_REFUND.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="questions" className={`${SHELL} scroll-mt-28 pt-14 lg:pt-20`}>
          <h2 className={HEADING}>Questions</h2>
          <div className="mt-4 divide-y divide-white/15 rounded-2xl border border-white/20 bg-black/75">
            {FOCUS_QUESTIONS.map((item) => (
              <details key={item.q} className="group">
                <summary className={SUMMARY}>
                  {item.q}
                  <span aria-hidden className={PLUS}>
                    +
                  </span>
                </summary>
                <p className="max-w-3xl px-4 pb-4 font-mono text-[15px] leading-relaxed text-[#c8d5cf]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${SHELL} pt-14 text-center lg:pt-20`}>
          <h2 className={HEADING}>Start with lesson one today</h2>
          <p className="mx-auto mt-2 max-w-xl font-mono text-[15px] leading-relaxed text-[#c8d5cf]">
            All 29 lessons for {pack.displayPrice}. Bought one by one, they come to $406.
          </p>
          <div className="mx-auto mt-5 max-w-xl">
            <BuyButton />
          </div>
        </section>

        <footer className="px-4 pb-8 pt-14 text-center">
          <p className="font-body text-[12px] text-white/60">
            © {new Date().getFullYear()} {pack.brand}
          </p>
        </footer>
      </main>

      {heroBuyVisible ? null : <StickyCheckoutBar pack={pack} showCompare={false} />}
    </div>
  );
}
