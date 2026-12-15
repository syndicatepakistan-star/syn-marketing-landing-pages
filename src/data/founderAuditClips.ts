import type { VideoChapterTrack } from "@/lib/videoChapters";

/** Founder audit clips — public CDN (syn-demos → cdn.the-syndicate.com). */
export type FounderAuditClip = {
  src: string;
  title: string;
  chapterTrack?: VideoChapterTrack;
};

/**
 * Amy audit (41:53). Content chapters from Matt Gray EP 175 (31:24 source),
 * scaled ×2512.9/1884 to this file with ad breaks skipped.
 */
const AMY_AUDIT_CHAPTERS: VideoChapterTrack = {
  designDurationSeconds: 2513,
  chapters: [
    { at: 0, title: "Intro" },
    { at: 41, title: "Amy’s Vision for The Rise Room" },
    { at: 184, title: "Too many plates create founder burnout" },
    { at: 380, title: "Crawl before you run" },
    { at: 509, title: "Building around one core offer" },
    { at: 736, title: "The offer waterfall" },
    { at: 807, title: "Three pillars make the club clear" },
    { at: 1016, title: "Closing begins with objections" },
    { at: 1184, title: "Delivery validates the offer" },
    { at: 1332, title: "Positioning health as a valuable investment" },
    { at: 1475, title: "Choosing a niche without getting stuck" },
    { at: 1610, title: "Testing messaging angles systematically" },
    { at: 2163, title: "Free workshops and organic audience growth" },
    { at: 2354, title: "Amy’s simplified next steps" },
    { at: 2426, title: "Close" },
  ],
};

/** Ten hero slots; `null` renders a "Clip N" placeholder. */
export const FOUNDER_AUDIT_CLIPS: readonly (FounderAuditClip | null)[] = [
  {
    src: "https://cdn.the-syndicate.com/Founder%20Audit/Amy%20Audit%20-%20Vertical%20Format_converted.mp4",
    title: "Amy audit",
    chapterTrack: AMY_AUDIT_CHAPTERS,
  },
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];
