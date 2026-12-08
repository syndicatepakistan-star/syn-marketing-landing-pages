import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type HlsType from "hls.js";
import { cn } from "@/lib/cn";
import { resolveDemoUrl } from "@/data/demoLinks";

type Props = {
  plan: string;
  compact?: boolean;
  className?: string;
};

const MAX_ATTEMPTS = 4;
const RETRY_DELAYS_MS = [800, 1600, 2800, 4000] as const;
const ATTEMPT_TIMEOUT_MS = 20000;

function isHlsUrl(url: string) {
  return /\.m3u8($|\?)/i.test(url);
}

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

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

export function DemoWatchButton({ plan, compact = false, className }: Props) {
  const titleId = useId();
  const demoUrl = resolveDemoUrl(plan);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<HlsType | null>(null);
  const loadGenRef = useRef(0);
  const label = compact ? "Watch Demo" : "Watch Demo Video";

  useEffect(() => setMounted(true), []);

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
    if (!open || !demoUrl) {
      loadGenRef.current += 1;
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      const el = videoRef.current;
      if (el) {
        el.pause();
        el.removeAttribute("src");
        try {
          el.load();
        } catch {
          /* ignore */
        }
      }
      setLoadError(false);
      setIsLoading(false);
      setAttempt(0);
      return;
    }

    const gen = ++loadGenRef.current;
    let cancelled = false;

    const destroyHls = () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };

    const clearMedia = (el: HTMLVideoElement) => {
      destroyHls();
      el.pause();
      el.removeAttribute("src");
      try {
        el.load();
      } catch {
        /* ignore */
      }
    };

    const attachSource = async (el: HTMLVideoElement, url: string) => {
      destroyHls();

      if (!isHlsUrl(url)) {
        el.src = url;
        el.load();
        return "mp4" as const;
      }

      if (canUseNativeHls(el)) {
        el.src = url;
        el.load();
        return "native-hls" as const;
      }

      const { default: Hls } = await import("hls.js");
      if (!Hls.isSupported()) {
        el.src = url;
        el.load();
        return "native-hls" as const;
      }

      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: false,
        maxBufferLength: 30,
        fragLoadingMaxRetry: 4,
        manifestLoadingMaxRetry: 4,
        levelLoadingMaxRetry: 3,
      });
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(el);
      return "hlsjs" as const;
    };

    const attemptLoad = async (el: HTMLVideoElement, url: string) => {
      let settled = false;

      return new Promise<boolean>((resolve) => {
        const finish = (success: boolean) => {
          if (settled || cancelled || loadGenRef.current !== gen) return;
          settled = true;
          window.clearTimeout(timer);
          el.removeEventListener("loadeddata", onReady);
          el.removeEventListener("canplay", onReady);
          el.removeEventListener("error", onMediaError);
          resolve(success);
        };

        const onReady = () => finish(true);
        const onMediaError = () => finish(false);

        const timer = window.setTimeout(() => finish(false), ATTEMPT_TIMEOUT_MS);

        el.addEventListener("loadeddata", onReady);
        el.addEventListener("canplay", onReady);
        el.addEventListener("error", onMediaError);

        void (async () => {
          try {
            const mode = await attachSource(el, url);
            if (cancelled || loadGenRef.current !== gen) {
              finish(false);
              return;
            }

            if (mode === "hlsjs" && hlsRef.current) {
              const { default: Hls } = await import("hls.js");
              const hls = hlsRef.current;
              // Media element error is noisy under hls.js — ignore it.
              el.removeEventListener("error", onMediaError);

              hls.on(Hls.Events.MANIFEST_PARSED, () => finish(true));
              hls.on(Hls.Events.FRAG_LOADED, () => finish(true));
              hls.on(Hls.Events.ERROR, (_evt, data) => {
                if (!data.fatal) return;
                if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
                  try {
                    hls.startLoad();
                    return;
                  } catch {
                    /* ignore */
                  }
                }
                if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
                  try {
                    hls.recoverMediaError();
                    return;
                  } catch {
                    /* ignore */
                  }
                }
                finish(false);
              });
            }
          } catch {
            finish(false);
          }
        })();
      });
    };

    const run = async () => {
      await new Promise<void>((r) => requestAnimationFrame(() => r()));
      if (cancelled || loadGenRef.current !== gen) return;

      const el = videoRef.current;
      if (!el) {
        setIsLoading(false);
        setLoadError(true);
        return;
      }

      setLoadError(false);
      setIsLoading(true);

      for (let i = 0; i < MAX_ATTEMPTS; i++) {
        if (cancelled || loadGenRef.current !== gen) return;
        setAttempt(i + 1);

        if (i > 0) clearMedia(el);

        const ok = await attemptLoad(el, demoUrl);
        if (cancelled || loadGenRef.current !== gen) return;

        if (ok) {
          setIsLoading(false);
          setLoadError(false);
          void el.play().catch(() => undefined);
          return;
        }

        if (i < MAX_ATTEMPTS - 1) {
          await wait(RETRY_DELAYS_MS[i] ?? 2000);
        }
      }

      if (cancelled || loadGenRef.current !== gen) return;
      setIsLoading(false);
      setLoadError(true);
    };

    void run();

    return () => {
      cancelled = true;
      // Intentionally do not abort the network here — aborting is what produced
      // "Provisional headers" failures on first open (StrictMode / remount).
      // Teardown happens when open becomes false.
    };
  }, [open, demoUrl]);

  useEffect(() => {
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, []);

  const retryManual = () => {
    setLoadError(false);
    setAttempt(0);
    setOpen(false);
    window.setTimeout(() => setOpen(true), 50);
  };

  if (!demoUrl) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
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

      {mounted && open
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
                    ref={videoRef}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full"
                  />
                  {isLoading && !loadError ? (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 px-4 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white/85">
                        Loading demo…
                      </p>
                      {attempt > 1 ? (
                        <p className="font-mono text-[10px] tracking-[0.08em] text-white/55">
                          Retry {attempt}/{MAX_ATTEMPTS}
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                  {loadError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 px-4 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white/80">
                        Demo failed to load
                      </p>
                      <p className="max-w-sm font-mono text-[10px] leading-relaxed tracking-[0.04em] text-white/50">
                        CDN may still be warming this file. Wait a moment, then try again.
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
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
