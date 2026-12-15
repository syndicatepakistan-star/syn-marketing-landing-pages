import { useCallback, useMemo, useRef, useState, type CSSProperties } from "react";
import { VideoChaptersPanel } from "@/components/VideoChaptersPanel";
import type { FounderAuditClip } from "@/data/founderAuditClips";
import { activeChapterAtTime, scaleChapterTrack } from "@/lib/videoChapters";

type Props = {
  clip: FounderAuditClip;
  /** Neon CSS variables for the `.founder-audit-clip` frame. */
  frameStyle?: CSSProperties;
};

/** Vertical audit clip with a compact two-row chapter list under the frame. */
export function AuditClipPlayer({ clip, frameStyle }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [durationSeconds, setDurationSeconds] = useState<number | undefined>(undefined);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const chapters = useMemo(
    () => scaleChapterTrack(clip.chapterTrack, durationSeconds),
    [clip.chapterTrack, durationSeconds],
  );

  const seekTo = useCallback((seconds: number) => {
    const el = videoRef.current;
    if (!el) return;
    const max = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : seconds;
    const next = Math.min(Math.max(0, seconds), Math.max(0, max - 0.25));
    try {
      el.currentTime = next;
    } catch {
      // ignore until metadata ready
    }
    setPlaybackSeconds(next);
    void el.play().catch(() => undefined);
  }, []);

  const syncTime = useCallback(() => {
    setPlaybackSeconds(videoRef.current?.currentTime || 0);
  }, []);

  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="founder-audit-clip relative aspect-[9/16] overflow-hidden rounded-xl border bg-black/80"
        style={frameStyle}
      >
        <video
          ref={videoRef}
          src={clip.src}
          className="h-full w-full object-cover"
          controls
          playsInline
          preload="metadata"
          aria-label={clip.title}
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDurationSeconds(d);
          }}
          onTimeUpdate={syncTime}
          onSeeked={syncTime}
        />
      </div>
      {chapters.length > 0 ? (
        <VideoChaptersPanel
          className="rounded-xl border border-emerald-300/30"
          chapters={chapters}
          activeChapterAt={activeChapterAtTime(chapters, playbackSeconds)}
          playbackSeconds={playbackSeconds}
          durationSeconds={durationSeconds ?? clip.chapterTrack?.designDurationSeconds}
          onSeek={seekTo}
          accent="emerald"
          visibleChapterRows={2}
          dense
        />
      ) : null}
    </div>
  );
}
