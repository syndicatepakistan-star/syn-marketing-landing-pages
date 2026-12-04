import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { resolveDemoUrl } from "@/data/demoLinks";

type Props = {
  plan: string;
  compact?: boolean;
  className?: string;
};

export function DemoWatchButton({ plan, compact = false, className }: Props) {
  const titleId = useId();
  const demoUrl = resolveDemoUrl(plan);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const label = compact ? "Watch Demo" : "Watch Demo Video";

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) setLoadError(false);
  }, [open]);

  const warmDemoUrl = useCallback(async (url: string) => {
    await new Promise<void>((resolve) => {
      const probe = document.createElement("video");
      probe.preload = "auto";
      probe.muted = true;
      probe.playsInline = true;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        probe.removeAttribute("src");
        try {
          probe.load();
        } catch {
          /* ignore */
        }
        resolve();
      };
      probe.addEventListener("loadeddata", done, { once: true });
      probe.addEventListener("error", done, { once: true });
      window.setTimeout(done, 1800);
      probe.src = url;
    });
  }, []);

  const bindVideoEl = useCallback(
    (el: HTMLVideoElement | null) => {
      videoRef.current = el;
      if (!el || !demoUrl || !open) return;
      void warmDemoUrl(demoUrl).finally(() => {
        if (videoRef.current !== el) return;
        el.src = demoUrl;
        el.load();
        void el.play().catch(() => undefined);
      });
    },
    [demoUrl, open, warmDemoUrl],
  );

  if (!demoUrl) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-white/35 bg-white/5 font-mono font-black uppercase text-white transition hover:border-white/55 hover:bg-white/10",
          compact
            ? "gap-1.5 px-1.5 py-1.5 text-[9px] tracking-[0.09em] sm:text-[10px]"
            : "px-4 py-2.5 text-[11px] tracking-[0.14em] sm:text-[12px]",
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 text-white/80 hover:border-white/45 hover:text-white"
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
                    onError={() => setLoadError(true)}
                  />
                  {loadError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/85 px-4 text-center">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-white/80">
                        Demo failed to load
                      </p>
                      <a
                        href={demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-3 py-2 font-mono text-[11px] font-black uppercase tracking-[0.12em] text-white hover:border-white/55"
                      >
                        Open demo video ↗
                      </a>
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
