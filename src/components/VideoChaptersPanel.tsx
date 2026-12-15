import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { formatChapterTime, type VideoChapter } from "@/lib/videoChapters";

// Mirror of Frontend-Dashboard/src/components/programs/VideoChaptersPanel.tsx (landing defaults to emerald).

type Accent = "cyan" | "emerald";

const ACCENTS: Record<
  Accent,
  { title: string; label: string; fill: string; activeRow: string; activeTime: string }
> = {
  cyan: {
    title: "text-cyan-100/95",
    label: "text-cyan-200/90",
    fill: "bg-cyan-300/90",
    activeRow: "border-cyan-300/55 bg-cyan-950/40 text-white",
    activeTime: "text-cyan-200",
  },
  emerald: {
    title: "text-emerald-100/95",
    label: "text-emerald-200/90",
    fill: "bg-emerald-300/90",
    activeRow: "border-emerald-300/55 bg-emerald-950/40 text-white",
    activeTime: "text-emerald-200",
  },
};

/** Row heights (rem) used to cap the list at `visibleChapterRows`. */
const ROW_REM = { regular: 2.5, dense: 2.25 } as const;
const GAP_REM = { regular: 0.375, dense: 0.25 } as const;

export type VideoChaptersPanelProps = {
  chapters: readonly VideoChapter[];
  activeChapterAt: number;
  playbackSeconds: number;
  durationSeconds?: number;
  /** Parent owns the media element — seek through its existing path. */
  onSeek: (seconds: number) => void;
  accent?: Accent;
  /** Rows visible before the list scrolls. */
  visibleChapterRows?: number;
  /** Smaller type + fixed-height rows for narrow cards. */
  dense?: boolean;
  className?: string;
};

export function VideoChaptersPanel({
  chapters,
  activeChapterAt,
  playbackSeconds,
  durationSeconds,
  onSeek,
  accent = "emerald",
  visibleChapterRows = 5,
  dense = false,
  className,
}: VideoChaptersPanelProps) {
  const listRef = useRef<HTMLUListElement | null>(null);
  const tone = ACCENTS[accent];
  const density = dense ? "dense" : "regular";
  const rows = Math.max(1, Math.floor(visibleChapterRows));
  const timelineSeconds = Math.max(
    1,
    durationSeconds || (chapters.length ? chapters[chapters.length - 1]!.at + 20 : 1),
  );
  const activeTitle =
    chapters.find((c) => c.at === activeChapterAt)?.title || chapters[0]?.title || "";
  const progressPct = Math.min(100, Math.max(0, (playbackSeconds / timelineSeconds) * 100));

  // Keep the active row visible inside the list only — never scroll the page.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const row = list.querySelector<HTMLElement>(`[data-chapter-at="${activeChapterAt}"]`);
    if (!row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
  }, [activeChapterAt]);

  if (chapters.length === 0) return null;

  const listStyle: CSSProperties = {
    maxHeight: `${rows * ROW_REM[density] + (rows - 1) * GAP_REM[density]}rem`,
  };

  return (
    <div
      className={cn(
        "border-white/10 bg-[#070b12]",
        dense ? "px-2 py-2" : "px-3 py-3 sm:px-4",
        className,
      )}
    >
      <div className={cn(dense ? "mb-2 space-y-1" : "mb-3 space-y-1.5")}>
        <div className="flex items-center justify-between gap-2">
          <p
            className={cn(
              "min-w-0 truncate font-mono font-semibold",
              dense ? "text-[10px]" : "text-[11px]",
              tone.title,
            )}
            title={activeTitle}
          >
            {activeTitle}
          </p>
          {!dense ? (
            <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
              Chapters
            </p>
          ) : null}
        </div>
        <div
          className={cn(
            "relative cursor-pointer overflow-hidden rounded-full bg-white/15",
            dense ? "h-2" : "h-2.5",
          )}
          role="slider"
          tabIndex={0}
          aria-label="Chapter timeline"
          aria-valuemin={0}
          aria-valuemax={Math.floor(timelineSeconds)}
          aria-valuenow={Math.floor(playbackSeconds)}
          aria-valuetext={`${formatChapterTime(playbackSeconds)} · ${activeTitle}`}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const ratio = rect.width > 0 ? (event.clientX - rect.left) / rect.width : 0;
            onSeek(Math.min(Math.max(0, ratio * timelineSeconds), Math.max(0, timelineSeconds - 0.25)));
          }}
          onKeyDown={(event) => {
            const idx = chapters.findIndex((c) => c.at === activeChapterAt);
            if (event.key === "ArrowRight" && idx < chapters.length - 1) {
              event.preventDefault();
              onSeek(chapters[idx + 1]!.at);
            } else if (event.key === "ArrowLeft" && idx > 0) {
              event.preventDefault();
              onSeek(chapters[idx - 1]!.at);
            }
          }}
        >
          <span className={cn("absolute inset-y-0 left-0", tone.fill)} style={{ width: `${progressPct}%` }} />
          {chapters.slice(1).map((chapter) => (
            <span
              key={`tick-${chapter.at}`}
              title={`${formatChapterTime(chapter.at)} · ${chapter.title}`}
              className="absolute top-0 z-[1] h-full w-0.5 -translate-x-1/2 bg-black/80"
              style={{ left: `${(chapter.at / timelineSeconds) * 100}%` }}
            />
          ))}
        </div>
      </div>

      {!dense ? (
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className={cn("font-mono text-[10px] font-black uppercase tracking-[0.14em]", tone.label)}>
            Chapter list
          </p>
          {durationSeconds ? (
            <p className="font-mono text-[10px] text-white/45">Length {formatChapterTime(durationSeconds)}</p>
          ) : null}
        </div>
      ) : null}

      <ul
        ref={listRef}
        className={cn(
          "relative flex flex-col overflow-y-auto overscroll-contain [scrollbar-width:thin]",
          dense ? "gap-1" : "gap-1.5",
        )}
        style={listStyle}
        role="list"
      >
        {chapters.map((chapter) => {
          const active = chapter.at === activeChapterAt;
          return (
            <li key={`${chapter.at}-${chapter.title}`} data-chapter-at={chapter.at}>
              <button
                type="button"
                onClick={() => onSeek(chapter.at)}
                title={chapter.title}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex w-full items-center border text-left transition",
                  dense ? "h-9 gap-1.5 rounded-lg px-1.5" : "gap-3 rounded-xl px-3 py-2",
                  active
                    ? tone.activeRow
                    : "border-white/15 bg-white/[0.03] text-white/85 hover:border-white/35 hover:bg-white/[0.06]",
                )}
              >
                <span
                  className={cn(
                    "shrink-0 font-mono tabular-nums",
                    dense ? "text-[9px]" : "text-[11px]",
                    active ? tone.activeTime : "text-white/50",
                  )}
                >
                  {formatChapterTime(chapter.at)}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 font-medium",
                    dense
                      ? "line-clamp-2 text-[10px] leading-tight"
                      : "text-[12px] leading-snug sm:text-[13px]",
                  )}
                >
                  {chapter.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
