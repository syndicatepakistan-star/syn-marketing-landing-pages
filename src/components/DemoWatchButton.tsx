import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type HlsType from "hls.js";
import { cn } from "@/lib/cn";
import {
  formatDemoChapterTime,
  resolveDemoChapters,
  resolveDemoSources,
  resolveDemoUrl,
  type DemoChapter,
} from "@/data/demoLinks";
import { isDemoWarmed, isHlsUrl, prewarmDemoUrl, warmDemoUrl } from "@/lib/warmDemo";

type Props = {
  plan: string;
  compact?: boolean;
  className?: string;
};

/**
 * Public demo player — aligned with Frontend-Dashboard PackDemoWatchButton.
 *
 * Private Stream videos are stable because they go through Django signed
 * playback + Next `/api/streaming` proxy (syn-bucket). Public demos hit
 * R2 `syn-demos` → cdn.the-syndicate.com directly, which often resets the
 * first connection. We warm TLS with a disposable <video>, then attach,
 * then auto-retry once (same pattern as the main site).
 */

/** Real Apple Safari/iOS only — Chrome device-mode UA often fakes HLS support. */
function canUseNativeHls(video: HTMLVideoElement) {
  const native = video.canPlayType("application/vnd.apple.mpegurl");
  if (!native) return false;
  const ua = navigator.userAgent;
  const isApple =
    /iPad|iPhone|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && "ontouchend" in document) ||
    (/^((?!chrome|android).)*safari/i.test(ua) && !/CriOS|FxiOS/i.test(ua));
  return isApple;
}

export function DemoWatchButton({ plan, compact = false, className }: Props) {
  const titleId = useId();
  const fallbackUrl = resolveDemoUrl(plan);
  const candidates = useMemo(() => resolveDemoSources(plan), [plan]);
  const demoUrl = candidates[0] ?? fallbackUrl;
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isWarming, setIsWarming] = useState(false);
  const [durationSeconds, setDurationSeconds] = useState<number | undefined>(undefined);
  const [activeChapterAt, setActiveChapterAt] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<HlsType | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const label = compact ? "Watch Demo" : "Watch Demo Video";
  const chapters = resolveDemoChapters(plan, durationSeconds);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) {
      setDurationSeconds(undefined);
      setActiveChapterAt(0);
    }
  }, [open]);

  const seekToChapter = useCallback((chapter: DemoChapter) => {
    const el = videoRef.current;
    if (!el) return;
    const max = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : chapter.at;
    const next = Math.min(Math.max(0, chapter.at), Math.max(0, max - 0.25));
    try {
      el.currentTime = next;
    } catch {
      // ignore until metadata ready
    }
    setActiveChapterAt(chapter.at);
    const playAttempt = el.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(() => {});
    }
  }, []);

  const syncChapterFromTime = useCallback(() => {
    const el = videoRef.current;
    if (!el || chapters.length === 0) return;
    const t = el.currentTime || 0;
    let current = chapters[0]!;
    for (const chapter of chapters) {
      if (chapter.at <= t + 0.35) current = chapter;
      else break;
    }
    setActiveChapterAt(current.at);
  }, [chapters]);

  /**
   * Pre-warm BEFORE click: when the Watch Demo control is on-screen / idle,
   * probe the CDN from this browser so the first open is already “reload 2”.
   * Backend checks cannot warm the visitor’s connection to R2/CDN.
   */
  useEffect(() => {
    if (!demoUrl) return;

    let cancelled = false;
    let idleId = 0;
    let timerId = 0;

    const kick = () => {
      if (cancelled || isDemoWarmed(demoUrl)) return;
      prewarmDemoUrl(demoUrl);
    };

    const el = buttonRef.current;
    let io: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) kick();
        },
        { rootMargin: "200px 0px", threshold: 0.01 },
      );
      io.observe(el);
    }

    const ric = window.requestIdleCallback ?? ((cb: IdleRequestCallback) => window.setTimeout(() => cb({} as IdleDeadline), 900));
    const cic = window.cancelIdleCallback ?? ((id: number) => window.clearTimeout(id));
    idleId = ric(() => kick(), { timeout: 2500 }) as number;
    // Second pass: many CDN resets clear on the next attempt a second later.
    timerId = window.setTimeout(kick, 3200);

    return () => {
      cancelled = true;
      io?.disconnect();
      cic(idleId);
      window.clearTimeout(timerId);
    };
  }, [demoUrl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setLoadError(false);
      setIsWarming(false);
    }
  }, [open]);

  const destroyHls = useCallback(() => {
    const hls = hlsRef.current;
    hlsRef.current = null;
    if (!hls) return;
    try {
      hls.destroy();
    } catch {
      /* ignore */
    }
  }, []);

  const attachMp4 = useCallback((el: HTMLVideoElement, url: string) => {
    el.preload = "auto";
    if (el.getAttribute("src") !== url) {
      el.src = url;
    }
    el.load();
    void el.play().catch(() => undefined);
  }, []);

  const attachHls = useCallback(
    async (el: HTMLVideoElement, url: string) => {
      destroyHls();

      if (canUseNativeHls(el)) {
        el.src = url;
        el.load();
        void el.play().catch(() => undefined);
        return;
      }

      const { default: Hls } = await import("hls.js");
      if (!Hls.isSupported()) {
        el.src = url;
        el.load();
        return;
      }

      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        maxBufferLength: 30,
        fragLoadingMaxRetry: 6,
        manifestLoadingMaxRetry: 6,
        levelLoadingMaxRetry: 4,
        fragLoadingRetryDelay: 1000,
        manifestLoadingRetryDelay: 1000,
      });
      hlsRef.current = hls;
      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (!data?.fatal) return;
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          try {
            hls.startLoad();
            return;
          } catch {
            /* fall through */
          }
        }
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          try {
            hls.recoverMediaError();
            return;
          } catch {
            /* fall through */
          }
        }
        setLoadError(true);
      });
      hls.loadSource(url);
      hls.attachMedia(el);
    },
    [destroyHls],
  );

  /** Attach media after CDN warm — mirrors Frontend-Dashboard bindVideoEl. */
  const bindVideoEl = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      destroyHls();
      if (!el || !demoUrl || !open) return;

      setLoadError(false);
      setIsWarming(true);
      el.dataset.demoRetries = "0";

      void (async () => {
        // Prefer cached pre-warm; otherwise warm+retry before attaching player.
        if (!isDemoWarmed(demoUrl)) {
          await warmDemoUrl(demoUrl, 2800, 4);
        }
        if (videoRef.current !== el) return;
        setIsWarming(false);

        if (isHlsUrl(demoUrl)) {
          try {
            await attachHls(el, demoUrl);
          } catch {
            setLoadError(true);
          }
          return;
        }

        attachMp4(el, demoUrl);
      })();
    },
    [attachHls, attachMp4, demoUrl, destroyHls, open],
  );

  useEffect(() => () => destroyHls(), [destroyHls]);

  const onOpen = useCallback(() => {
    if (!demoUrl) return;
    setLoadError(false);
    // If idle pre-warm already succeeded, open is instant; else keep warming.
    if (!isDemoWarmed(demoUrl)) void warmDemoUrl(demoUrl, 2800, 4);
    setOpen(true);
  }, [demoUrl]);

  const onVideoError = useCallback(() => {
    const el = videoRef.current;
    if (!el || !demoUrl) {
      setLoadError(true);
      return;
    }

    const retries = Number(el.dataset.demoRetries || "0");
    // Public CDN often needs 1–2 retries after a connection reset (m3u8 or mp4).
    if (retries >= 2) {
      setLoadError(true);
      return;
    }

    el.dataset.demoRetries = String(retries + 1);
    setIsWarming(true);
    window.setTimeout(() => {
      if (videoRef.current !== el) return;
      void warmDemoUrl(demoUrl, 3000).finally(() => {
        if (videoRef.current !== el) return;
        setIsWarming(false);
        if (isHlsUrl(demoUrl)) {
          void attachHls(el, demoUrl).catch(() => setLoadError(true));
        } else {
          attachMp4(el, demoUrl);
        }
      });
    }, 500 + retries * 700);
  }, [attachHls, attachMp4, demoUrl]);

  const retryManual = () => {
    setLoadError(false);
    setOpen(false);
    if (demoUrl) void warmDemoUrl(demoUrl, 3000);
    window.setTimeout(() => setOpen(true), 100);
  };

  if (!demoUrl) return null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        onPointerEnter={() => {
          if (demoUrl) prewarmDemoUrl(demoUrl);
        }}
        onFocus={() => {
          if (demoUrl) prewarmDemoUrl(demoUrl);
        }}
        onTouchStart={() => {
          if (demoUrl) prewarmDemoUrl(demoUrl);
        }}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white/35 bg-white/5 font-mono font-black uppercase text-white transition hover:border-white/55 hover:bg-white/10",
          compact
            ? "min-h-11 gap-1.5 px-2 py-2 text-[10px] tracking-[0.09em] sm:text-[11px]"
            : "min-h-11 px-4 py-2.5 text-[11px] tracking-[0.14em] sm:text-[12px]",
          className,
        )}
      >
        {label}
        <span aria-hidden className="opacity-80">
          ↗
        </span>
      </button>

      {mounted && open && demoUrl
        ? createPortal(
            <div
              className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-[2px]"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={() => setOpen(false)}
            >
              <div
                className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-emerald-300/35 bg-black shadow-[0_0_48px_rgba(16,185,129,0.25)]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <p
                    id={titleId}
                    className="font-mono text-[11px] font-black uppercase tracking-[0.14em] text-white/85"
                  >
                    {label}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 text-white/80 hover:border-white/45 hover:text-white"
                    aria-label="Close demo video"
                  >
                    ✕
                  </button>
                </div>
                <div className="relative aspect-video w-full bg-black">
                  <video
                    ref={bindVideoEl}
                    key={demoUrl}
                    controls
                    playsInline
                    preload="auto"
                    className="h-full w-full"
                    onError={onVideoError}
                    onLoadedMetadata={(e) => {
                      const d = e.currentTarget.duration;
                      if (Number.isFinite(d) && d > 0) setDurationSeconds(d);
                    }}
                    onTimeUpdate={syncChapterFromTime}
                    onSeeked={syncChapterFromTime}
                  />
                  {isWarming && !loadError ? (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 px-4 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white/85">
                        Connecting to demo CDN…
                      </p>
                      <p className="max-w-sm font-mono text-[10px] leading-relaxed text-white/50">
                        First open can take a few seconds while the public CDN handshake completes.
                      </p>
                    </div>
                  ) : null}
                  {loadError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 px-4 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white/80">
                        Demo failed to load
                      </p>
                      <p className="max-w-sm font-mono text-[10px] leading-relaxed text-white/50">
                        Public demo CDN reset the first connection. Wait a moment and try again — same
                        behavior as opening the file in a new tab.
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={retryManual}
                          className="inline-flex min-h-11 items-center rounded-lg border border-emerald-300/45 bg-emerald-950/40 px-3 py-2 font-mono text-[11px] font-black uppercase tracking-[0.12em] text-emerald-100 hover:border-emerald-200/70"
                        >
                          Try again
                        </button>
                        <a
                          href={demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-3 py-2 font-mono text-[11px] font-black uppercase tracking-[0.12em] text-white hover:border-white/55"
                        >
                          Open demo video ↗
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>
                {chapters.length > 0 ? (
                  <div className="max-h-[min(40vh,18rem)] overflow-y-auto border-t border-white/10 bg-[#070b12] px-3 py-3 sm:px-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-black uppercase tracking-[0.14em] text-emerald-200/90">
                        Chapters
                      </p>
                      {durationSeconds ? (
                        <p className="font-mono text-[10px] text-white/45">
                          Length {formatDemoChapterTime(durationSeconds)}
                        </p>
                      ) : null}
                    </div>
                    <ul className="flex flex-col gap-1.5" role="list">
                      {chapters.map((chapter) => {
                        const active = chapter.at === activeChapterAt;
                        return (
                          <li key={`${chapter.at}-${chapter.title}`}>
                            <button
                              type="button"
                              onClick={() => seekToChapter(chapter)}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition",
                                active
                                  ? "border-emerald-300/55 bg-emerald-950/40 text-white"
                                  : "border-white/15 bg-white/[0.03] text-white/85 hover:border-white/35 hover:bg-white/[0.06]",
                              )}
                            >
                              <span
                                className={cn(
                                  "shrink-0 font-mono text-[11px] tabular-nums",
                                  active ? "text-emerald-200" : "text-white/50",
                                )}
                              >
                                {formatDemoChapterTime(chapter.at)}
                              </span>
                              <span className="min-w-0 flex-1 text-[12px] font-medium leading-snug sm:text-[13px]">
                                {chapter.title}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
