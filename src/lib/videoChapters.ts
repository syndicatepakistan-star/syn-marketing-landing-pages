/**
 * YouTube-style chapter primitives shared by public demos, private Stream
 * playlists, and (mirrored) the marketing landing.
 * Mirror of Frontend-Dashboard/src/lib/videoChapters.ts — keep in sync.
 */

export type VideoChapter = {
  /** Seconds from start of the video. */
  at: number;
  /** Topic heading shown in the chapter list. */
  title: string;
};

export type VideoChapterTrack = {
  /**
   * Length these `at` values were written against.
   * When the real file duration is known, chapters are scaled to fit.
   */
  designDurationSeconds: number;
  chapters: readonly VideoChapter[];
};

export function formatChapterTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  return `${m}:${String(r).padStart(2, "0")}`;
}

function usableDuration(durationSeconds: number | undefined): number | undefined {
  return typeof durationSeconds === "number" && Number.isFinite(durationSeconds) && durationSeconds > 1
    ? durationSeconds
    : undefined;
}

/**
 * Scale a track from its design length to the real file duration.
 * Drops markers that would land past the end and de-dupes collapsed marks.
 */
export function scaleChapterTrack(
  track: VideoChapterTrack | undefined,
  durationSeconds?: number,
): VideoChapter[] {
  if (!track?.chapters.length) return [];

  const design = Math.max(1, track.designDurationSeconds);
  const actual = usableDuration(durationSeconds) ?? design;
  const ratio = actual / design;

  const scaled = track.chapters.map((chapter) => ({
    at: Math.max(0, Math.round(chapter.at * ratio)),
    title: chapter.title,
  }));

  const usable = scaled.filter((chapter, index) => index === 0 || chapter.at < actual - 0.75);
  const seen = new Set<number>();
  return usable.filter((chapter) => {
    if (seen.has(chapter.at)) return false;
    seen.add(chapter.at);
    return true;
  });
}

/**
 * Evenly space titles across a duration (first chapter at 0).
 * Keeps ≥10s gaps when length allows, and leaves a short buffer before the end.
 * Used for code-mapped tracks where only topic order is known.
 */
export function spreadChapterTitles(
  durationSeconds: number,
  titles: readonly string[],
): VideoChapterTrack {
  const design = Math.max(1, Math.round(durationSeconds));
  if (!titles.length) {
    return { designDurationSeconds: design, chapters: [] };
  }
  if (titles.length === 1) {
    return { designDurationSeconds: design, chapters: [{ at: 0, title: titles[0]! }] };
  }
  const usable = Math.max(titles.length * 10, Math.floor(design * 0.94));
  const step = usable / (titles.length - 1);
  const seen = new Set<number>();
  const cleaned: VideoChapter[] = [];
  for (let index = 0; index < titles.length; index++) {
    let at = index === 0 ? 0 : Math.min(design - 1, Math.round(index * step));
    while (seen.has(at) && at < design - 1) at += 1;
    if (seen.has(at)) continue;
    seen.add(at);
    cleaned.push({ at, title: titles[index]! });
  }
  return { designDurationSeconds: design, chapters: cleaned };
}

/** `at` of the chapter containing `seconds` (0 when there are no chapters). */
export function activeChapterAtTime(chapters: readonly VideoChapter[], seconds: number): number {
  if (chapters.length === 0) return 0;
  let current = chapters[0]!;
  for (const chapter of chapters) {
    if (chapter.at <= seconds + 0.35) current = chapter;
    else break;
  }
  return current.at;
}
