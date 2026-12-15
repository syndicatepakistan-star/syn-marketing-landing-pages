import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { SUCCESS_STORIES, type SuccessStory } from "@/data/trustedOperators";
import { cn } from "@/lib/cn";

const STORY_NEONS = [
  { hex: "#34d399", rgb: "52,211,153" }, // green — Marcus
  { hex: "#f472b6", rgb: "244,114,182" }, // pink — Simon
  { hex: "#60a5fa", rgb: "96,165,250" }, // blue — James
  { hex: "#f5c814", rgb: "245,200,20" }, // gold — Elias
  { hex: "#c084fc", rgb: "192,132,252" }, // purple — Ryan
  { hex: "#fb923c", rgb: "251,146,60" }, // orange — Chris
  { hex: "#22d3ee", rgb: "34,211,238" }, // cyan — Dan
  { hex: "#a3e635", rgb: "163,230,53" }, // lime — Micheal
  { hex: "#e879f9", rgb: "232,121,249" }, // fuchsia — Darren
  { hex: "#f87171", rgb: "248,113,113" }, // red — Tom
] as const;

function neonForIndex(i: number) {
  return STORY_NEONS[i % STORY_NEONS.length];
}

function StoryCard({
  story,
  neon,
  onClose,
  showClose,
  labelledBy,
}: {
  story: SuccessStory;
  neon: (typeof STORY_NEONS)[number];
  onClose: () => void;
  showClose: boolean;
  labelledBy: string;
}) {
  return (
    <div
      role="dialog"
      aria-modal={showClose ? true : undefined}
      aria-labelledby={labelledBy}
      className="relative mt-3 overflow-hidden rounded-xl border bg-black px-3.5 py-3.5 sm:px-4 sm:py-4"
      style={
        {
          borderColor: `color-mix(in srgb, ${neon.hex} 35%, transparent)`,
          boxShadow: `0 0 28px rgb(${neon.rgb} / 0.22)`,
        } as CSSProperties
      }
    >
      {showClose ? (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-black/60 font-mono text-sm text-white/80 transition hover:border-white/50 hover:text-white"
          aria-label="Close story"
          style={{
            borderColor: `color-mix(in srgb, ${neon.hex} 45%, transparent)`,
          }}
        >
          ×
        </button>
      ) : null}

      <div className={cn(showClose && "pr-9")}>
        <p id={labelledBy} className="font-thryon text-base leading-tight text-white sm:text-lg">
          {story.name}
          <span className="font-mono text-[11px] font-normal tracking-wide text-white/55">
            {" "}
            — {story.role}
          </span>
        </p>
        <p
          className="mt-1.5 font-mono text-[11px] leading-snug sm:text-[12px]"
          style={{
            color: neon.hex,
            textShadow: `0 0 10px rgb(${neon.rgb} / 0.45)`,
          }}
        >
          {story.program}{" "}
          <span className="text-white/55">({story.price})</span>
        </p>
      </div>

      <div className="mt-3 max-h-[min(42vh,22rem)] space-y-2.5 overflow-y-auto pr-1 [scrollbar-width:thin]">
        {story.paragraphs.map((p) => (
          <p key={p.slice(0, 48)} className="font-body text-[13px] leading-relaxed text-white/80 sm:text-sm">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

/**
 * Avatar row with success stories:
 * - Desktop (fine pointer + hover): hover an avatar to reveal the card below
 * - Mobile / touch: tap an avatar to open the card; close with ×
 * Each person uses a distinct neon accent.
 */
export function SuccessStories({ className }: { className?: string }) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoverCapable, setHoverCapable] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setHoverCapable(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (hoverCapable || !activeId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, hoverCapable]);

  const activeIndex = SUCCESS_STORIES.findIndex((s) => s.id === activeId);
  const active = activeIndex >= 0 ? SUCCESS_STORIES[activeIndex] : null;
  const activeNeon = activeIndex >= 0 ? neonForIndex(activeIndex) : null;

  const sectionStyle: CSSProperties | undefined = activeNeon
    ? {
        borderColor: `color-mix(in srgb, ${activeNeon.hex} 45%, transparent)`,
        boxShadow: `0 0 36px rgb(${activeNeon.rgb} / 0.28)`,
      }
    : undefined;

  return (
    <div
      ref={rootRef}
      className={cn(
        "rounded-2xl border border-white/15 bg-black px-3 py-3.5 transition-[box-shadow,border-color] duration-300 sm:px-4 sm:py-4",
        className,
      )}
      style={sectionStyle}
      onMouseLeave={() => {
        if (hoverCapable) setActiveId(null);
      }}
    >
      <p
        className="text-center font-mono text-[10px] font-bold tracking-[0.22em] uppercase"
        style={
          activeNeon
            ? {
                color: activeNeon.hex,
                textShadow: `0 0 12px rgb(${activeNeon.rgb} / 0.45)`,
              }
            : { color: "rgba(255,255,255,0.65)" }
        }
      >
        Success Stories
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-2" role="list">
        {SUCCESS_STORIES.map((person, i) => {
          const selected = activeId === person.id;
          const neon = neonForIndex(i);
          return (
            <button
              key={person.id}
              type="button"
              role="listitem"
              aria-expanded={selected}
              aria-controls={`${baseId}-card`}
              aria-label={`Success story: ${person.name}`}
              onMouseEnter={() => {
                if (hoverCapable) setActiveId(person.id);
              }}
              onFocus={() => {
                if (hoverCapable) setActiveId(person.id);
              }}
              onClick={() => {
                if (hoverCapable) {
                  setActiveId(person.id);
                  return;
                }
                setActiveId((prev) => (prev === person.id ? null : person.id));
              }}
              className={cn(
                "h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border bg-black ring-2 ring-black transition sm:h-[58px] sm:w-[58px]",
                selected ? "scale-[1.06]" : "hover:scale-[1.04]",
              )}
              style={
                {
                  borderColor: selected
                    ? `color-mix(in srgb, ${neon.hex} 85%, white)`
                    : `color-mix(in srgb, ${neon.hex} 40%, transparent)`,
                  boxShadow: selected
                    ? `0 0 22px rgb(${neon.rgb} / 0.5)`
                    : `0 0 14px rgb(${neon.rgb} / 0.22)`,
                } as CSSProperties
              }
            >
              <img
                src={person.src}
                alt={person.alt}
                width={128}
                height={128}
                className="pointer-events-none h-full w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </button>
          );
        })}
      </div>

      {active && activeNeon ? (
        <div id={`${baseId}-card`}>
          <StoryCard
            story={active}
            neon={activeNeon}
            labelledBy={`${baseId}-title`}
            showClose={!hoverCapable}
            onClose={() => setActiveId(null)}
          />
        </div>
      ) : (
        <p className="mt-3 text-center font-mono text-[10px] tracking-[0.14em] text-white/40 uppercase sm:hidden">
          Tap a member to read their story
        </p>
      )}

      {hoverCapable && !active ? (
        <p className="mt-3 hidden text-center font-mono text-[10px] tracking-[0.14em] text-white/35 uppercase sm:block">
          Hover a member to read their story
        </p>
      ) : null}
    </div>
  );
}
