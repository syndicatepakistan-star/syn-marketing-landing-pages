import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { VideoChaptersPanel } from "@/components/VideoChaptersPanel";
import type { FounderAuditClip } from "@/data/founderAuditClips";
import { activeChapterAtTime, scaleChapterTrack } from "@/lib/videoChapters";
import { clearAuditWarmMark, isAuditWarmed, warmAuditUrl } from "@/lib/warmAudit";

type Props = {
  clip: FounderAuditClip;
  /** Neon CSS variables for the `.founder-audit-clip` frame. */
  frameStyle?: CSSProperties;
};

type LoadPhase = "idle" | "warming" | "ready" | "playing" | "error";

/**
 * Vertical audit clip with CDN warm/retry (isolated from demo warm).
 * Play button until media is attached; chapters match Clip 1 panel styling.
 */
export function AuditClipPlayer({ clip, frameStyle }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const warmStarted = useRef(false);
  const [durationSeconds, setDurationSeconds] = useState<number | undefined>(undefined);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const [phase, setPhase] = useState<LoadPhase>("idle");
  const [attempt, setAttempt] = useState(0);
  const [srcAttached, setSrcAttached] = useState(false);

  const chapters = useMemo(
    () => scaleChapterTrack(clip.chapterTrack, durationSeconds),
    [clip.chapterTrack, durationSeconds],
  );

  const attachSrc = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.getAttribute("src") === clip.src) {
      setSrcAttached(true);
      setPhase((p) => (p === "playing" ? p : "ready"));
      return;
    }
    el.preload = "metadata";
    el.src = clip.src;
    try {
      el.load();
    } catch {
      /* ignore */
    }
    setSrcAttached(true);
    setPhase("ready");
  }, [clip.src]);

  const runWarm = useCallback(
    async (force = false) => {
      if (!clip.src) return false;
      if (!force && isAuditWarmed(clip.src)) {
        attachSrc();
        return true;
      }
      setPhase("warming");
      const ok = await warmAuditUrl(clip.src, 8000, 6);
      setAttempt((n) => n + 1);
      if (ok) {
        attachSrc();
        return true;
      }
      setPhase("error");
      return false;
    },
    [attachSrc, clip.src],
  );

  // Warm when the clip nears the viewport — not on every pack module idle.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !clip.src) return;

    const kick = () => {
      if (warmStarted.current) return;
      warmStarted.current = true;
      void runWarm();
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) kick();
        },
        { root: null, rootMargin: "180px 0px", threshold: 0.01 },
      );
      io.observe(root);
    } else {
      kick();
    }

    return () => io?.disconnect();
  }, [clip.src, runWarm]);

  const seekTo = useCallback(
    (seconds: number) => {
      const el = videoRef.current;
      if (!el) return;
      const go = () => {
        const max = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : seconds;
        const next = Math.min(Math.max(0, seconds), Math.max(0, max - 0.25));
        try {
          el.currentTime = next;
        } catch {
          /* ignore until metadata ready */
        }
        setPlaybackSeconds(next);
        setPhase("playing");
        void el.play().catch(() => undefined);
      };

      if (!srcAttached || !isAuditWarmed(clip.src)) {
        void runWarm(true).then((ok) => {
          if (ok) go();
        });
        return;
      }
      go();
    },
    [clip.src, runWarm, srcAttached],
  );

  const syncTime = useCallback(() => {
    setPlaybackSeconds(videoRef.current?.currentTime || 0);
  }, []);

  const handlePlayClick = useCallback(async () => {
    const el = videoRef.current;
    if (!el) return;

    if (!srcAttached || !isAuditWarmed(clip.src)) {
      const ok = await runWarm(true);
      if (!ok) return;
    }

    setPhase("playing");
    try {
      await el.play();
    } catch {
      // Autoplay may still block; controls remain for a second tap.
    }
  }, [clip.src, runWarm, srcAttached]);

  const handleRetry = useCallback(() => {
    clearAuditWarmMark(clip.src);
    warmStarted.current = false;
    setSrcAttached(false);
    const el = videoRef.current;
    if (el) {
      el.removeAttribute("src");
      try {
        el.load();
      } catch {
        /* ignore */
      }
    }
    warmStarted.current = true;
    void runWarm(true);
  }, [clip.src, runWarm]);

  const showPlayOverlay = phase !== "playing";

  return (
    <div ref={rootRef} className="flex flex-col gap-1.5">
      <div
        className="founder-audit-clip relative aspect-[9/16] overflow-hidden rounded-xl border bg-black/80"
        style={frameStyle}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          controls={phase === "playing" || srcAttached}
          playsInline
          preload="none"
          aria-label="Founder audit clip"
          onLoadedMetadata={(e) => {
            const d = e.currentTarget.duration;
            if (Number.isFinite(d) && d > 0) setDurationSeconds(d);
            setPhase((p) => (p === "playing" ? p : "ready"));
          }}
          onPlaying={() => setPhase("playing")}
          onPause={() => setPhase((p) => (p === "playing" ? "ready" : p))}
          onTimeUpdate={syncTime}
          onSeeked={syncTime}
          onError={() => {
            clearAuditWarmMark(clip.src);
            setSrcAttached(false);
            setPhase("error");
            void runWarm(true);
          }}
        />

        {showPlayOverlay ? (
          <button
            type="button"
            onClick={() => {
              if (phase === "error") {
                handleRetry();
                return;
              }
              void handlePlayClick();
            }}
            className="absolute inset-0 z-[2] flex flex-col items-center justify-center gap-2 bg-black/45 transition hover:bg-black/35"
            aria-label={phase === "error" ? "Retry audit clip" : "Play audit clip"}
          >
            {phase === "warming" ? (
              <>
                <span className="founder-audit-clip-play flex h-10 w-10 items-center justify-center rounded-full border font-mono text-[10px] uppercase">
                  …
                </span>
                <span className="founder-audit-clip-label font-mono text-[10px] tracking-[0.12em] uppercase">
                  Connecting{attempt > 0 ? ` · try ${attempt}` : ""}
                </span>
              </>
            ) : phase === "error" ? (
              <>
                <span className="founder-audit-clip-play flex h-10 w-10 items-center justify-center rounded-full border text-white">
                  ↻
                </span>
                <span className="founder-audit-clip-label font-mono text-[10px] tracking-[0.12em] uppercase">
                  Tap to retry
                </span>
              </>
            ) : (
              <span className="founder-audit-clip-play flex h-10 w-10 items-center justify-center rounded-full border text-white">
                ▶
              </span>
            )}
          </button>
        ) : null}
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
