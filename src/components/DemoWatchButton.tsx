import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type HlsType from "hls.js";
import { cn } from "@/lib/cn";
import { resolveDemoSources, resolveDemoUrl } from "@/data/demoLinks";
import { clearWarmMark, isHlsUrl, probeDemoUrl, warmDemoUrl } from "@/lib/warmDemo";

type Props = {
  plan: string;
  compact?: boolean;
  className?: string;
};

/** Cold CDN MP4s often need 5–20s before first bytes — be patient on attempt 1. */
const MAX_ATTEMPTS = 3;
const RETRY_DELAYS_MS = [2500, 5000] as const;
const FIRST_ATTEMPT_TIMEOUT_MS = 60000;
const RETRY_ATTEMPT_TIMEOUT_MS = 35000;
/** If bytes are still arriving, keep waiting instead of failing early. */
const STALL_TIMEOUT_MS = 25000;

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

async function pickBestDemoUrl(candidates: string[]): Promise<string | null> {
  if (!candidates.length) return null;
  if (candidates.length === 1) return candidates[0]!;

  // Prefer a working HLS sibling when present on the CDN.
  for (const url of candidates) {
    if (!isHlsUrl(url)) continue;
    if (await probeDemoUrl(url)) return url;
  }

  return candidates.find((u) => !isHlsUrl(u)) ?? candidates[0] ?? null;
}

export function DemoWatchButton({ plan, compact = false, className }: Props) {
  const titleId = useId();
  const fallbackUrl = resolveDemoUrl(plan);
  const candidates = useMemo(() => resolveDemoSources(plan), [plan]);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [statusHint, setStatusHint] = useState("Connecting to CDN…");
  const [activeUrl, setActiveUrl] = useState<string | null>(fallbackUrl);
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
    if (!open || !candidates.length) {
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
      setStatusHint("Connecting to CDN…");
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
        el.preload = "auto";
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
        fragLoadingMaxRetry: 6,
        manifestLoadingMaxRetry: 6,
        levelLoadingMaxRetry: 4,
        fragLoadingRetryDelay: 1200,
        manifestLoadingRetryDelay: 1200,
      });
      hlsRef.current = hls;
      hls.loadSource(url);
      hls.attachMedia(el);
      return "hlsjs" as const;
    };

    const attemptLoad = async (el: HTMLVideoElement, url: string, attemptIndex: number) => {
      let settled = false;
      const hardTimeout =
        attemptIndex === 0 ? FIRST_ATTEMPT_TIMEOUT_MS : RETRY_ATTEMPT_TIMEOUT_MS;

      return new Promise<boolean>((resolve) => {
        let lastProgressAt = Date.now();
        let hardTimer = 0;
        let stallTimer = 0;

        const cleanup = () => {
          window.clearTimeout(hardTimer);
          window.clearTimeout(stallTimer);
          el.removeEventListener("loadedmetadata", onMetadata);
          el.removeEventListener("loadeddata", onReady);
          el.removeEventListener("canplay", onReady);
          el.removeEventListener("progress", onProgress);
          el.removeEventListener("error", onMediaError);
        };

        const finish = (success: boolean) => {
          if (settled || cancelled || loadGenRef.current !== gen) return;
          settled = true;
          cleanup();
          resolve(success);
        };

        const armStallWatch = () => {
          window.clearTimeout(stallTimer);
          stallTimer = window.setTimeout(() => {
            if (Date.now() - lastProgressAt < STALL_TIMEOUT_MS - 500) {
              armStallWatch();
              return;
            }
            finish(false);
          }, STALL_TIMEOUT_MS);
        };

        const onProgress = () => {
          lastProgressAt = Date.now();
          setStatusHint("Downloading demo from CDN… first play can be slow");
          armStallWatch();
        };

        const onMetadata = () => {
          lastProgressAt = Date.now();
          setStatusHint("Buffering… almost ready");
          armStallWatch();
        };

        const onReady = () => finish(true);
        const onMediaError = () => finish(false);

        hardTimer = window.setTimeout(() => finish(false), hardTimeout);
        armStallWatch();

        el.addEventListener("loadedmetadata", onMetadata);
        el.addEventListener("loadeddata", onReady);
        el.addEventListener("canplay", onReady);
        el.addEventListener("progress", onProgress);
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
              el.removeEventListener("error", onMediaError);

              hls.on(Hls.Events.MANIFEST_PARSED, () => {
                lastProgressAt = Date.now();
                setStatusHint("Playlist ready — buffering…");
                armStallWatch();
              });
              hls.on(Hls.Events.FRAG_LOADED, () => finish(true));
              hls.on(Hls.Events.ERROR, (_evt, data) => {
                if (!data.fatal) {
                  lastProgressAt = Date.now();
                  return;
                }
                if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
                  try {
                    setStatusHint("CDN glitch — retrying stream…");
                    hls.startLoad();
                    lastProgressAt = Date.now();
                    armStallWatch();
                    return;
                  } catch {
                    /* ignore */
                  }
                }
                if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
                  try {
                    hls.recoverMediaError();
                    lastProgressAt = Date.now();
                    armStallWatch();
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
      setStatusHint("Checking CDN for fastest stream…");

      const demoUrl = await pickBestDemoUrl(candidates);
      if (cancelled || loadGenRef.current !== gen) return;

      if (!demoUrl) {
        setIsLoading(false);
        setLoadError(true);
        return;
      }

      setActiveUrl(demoUrl);
      warmDemoUrl(demoUrl);
      setStatusHint(
        isHlsUrl(demoUrl)
          ? "Loading HLS stream…"
          : "Warming CDN… first play can take 10–30 seconds",
      );

      for (let i = 0; i < MAX_ATTEMPTS; i++) {
        if (cancelled || loadGenRef.current !== gen) return;
        setAttempt(i + 1);

        if (i > 0) {
          clearMedia(el);
          setStatusHint(`Retrying CDN connection (${i + 1}/${MAX_ATTEMPTS})…`);
        }

        const ok = await attemptLoad(el, demoUrl, i);
        if (cancelled || loadGenRef.current !== gen) return;

        if (ok) {
          setIsLoading(false);
          setLoadError(false);
          void el.play().catch(() => undefined);
          return;
        }

        // If HLS failed, fall back to MP4 once.
        if (i === 0 && isHlsUrl(demoUrl)) {
          const mp4 = candidates.find((u) => !isHlsUrl(u));
          if (mp4 && mp4 !== demoUrl) {
            setActiveUrl(mp4);
            warmDemoUrl(mp4);
            clearMedia(el);
            setStatusHint("HLS unavailable — falling back to MP4…");
            const okMp4 = await attemptLoad(el, mp4, 0);
            if (cancelled || loadGenRef.current !== gen) return;
            if (okMp4) {
              setIsLoading(false);
              setLoadError(false);
              void el.play().catch(() => undefined);
              return;
            }
          }
        }

        if (i < MAX_ATTEMPTS - 1) {
          await wait(RETRY_DELAYS_MS[i] ?? 3000);
        }
      }

      if (cancelled || loadGenRef.current !== gen) return;
      setIsLoading(false);
      setLoadError(true);
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [open, candidates]);

  useEffect(() => {
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, []);

  const warmAll = () => {
    for (const url of candidates) warmDemoUrl(url);
  };

  const retryManual = () => {
    setLoadError(false);
    setAttempt(0);
    setOpen(false);
    for (const url of candidates) clearWarmMark(url);
    warmAll();
    window.setTimeout(() => setOpen(true), 80);
  };

  if (!fallbackUrl && !candidates.length) return null;

  const openUrl = activeUrl ?? fallbackUrl ?? candidates[0] ?? "#";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        onPointerEnter={warmAll}
        onFocus={warmAll}
        onTouchStart={warmAll}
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
                    preload="auto"
                    className="h-full w-full"
                  />
                  {isLoading && !loadError ? (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/55 px-4 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white/85">
                        {statusHint}
                      </p>
                      <p className="max-w-sm font-mono text-[10px] leading-relaxed tracking-[0.04em] text-white/50">
                        Large demos can take 10–30s on first open while Cloudflare warms the file.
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
                        CDN connection reset while warming a large file. Wait a few seconds, then try
                        again — or open the file directly.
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
                          href={openUrl}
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
