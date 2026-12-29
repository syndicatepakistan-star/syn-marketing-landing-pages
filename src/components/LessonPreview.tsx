import { useRef, useState } from "react";
import { resolveDemoUrl } from "@/data/demoLinks";
import { heroImageSources } from "@/lib/heroImage";
import { warmDemoUrl } from "@/lib/warmDemo";

type Props = { slug: string; startAt: number; label: string; poster: string };

/** Lesson preview that downloads nothing until the visitor presses play. */
export function LessonPreview({ slug, startAt, label, poster }: Props) {
  const url = resolveDemoUrl(slug);
  const art = heroImageSources(poster);
  const videoRef = useRef<HTMLVideoElement>(null);
  const retried = useRef(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "playing" | "error">("idle");

  const load = () => {
    const el = videoRef.current;
    if (!el || !url) return;
    el.src = startAt > 0 ? `${url}#t=${startAt}` : url;
    el.load();
    void el.play().catch(() => undefined);
  };

  const start = () => {
    retried.current = false;
    setPhase("loading");
    load();
  };

  // The video host often drops a browser's first connection, so try once more before giving up.
  const onError = () => {
    const el = videoRef.current;
    if (!el?.getAttribute("src") || !url) return;
    if (retried.current) {
      setPhase("error");
      return;
    }
    retried.current = true;
    void warmDemoUrl(url, 3000).then(load);
  };

  if (!url) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-emerald-300/40 bg-black shadow-[0_0_28px_rgba(52,211,153,0.2)]">
      <video
        ref={videoRef}
        className="h-full w-full"
        controls={phase === "playing"}
        playsInline
        preload="none"
        aria-label={label}
        onPlaying={() => setPhase("playing")}
        onError={onError}
      />
      {phase === "playing" ? null : (
        <button
          type="button"
          onClick={start}
          disabled={phase === "loading"}
          className="absolute inset-0 flex flex-col items-center justify-end pb-3"
        >
          <picture>
            {art.avifSrcSet ? <source type="image/avif" srcSet={art.avifSrcSet} sizes="(min-width: 1024px) 40vw, 92vw" /> : null}
            {art.webpSrcSet ? <source type="image/webp" srcSet={art.webpSrcSet} sizes="(min-width: 1024px) 40vw, 92vw" /> : null}
            <img
              src={art.jpg}
              alt=""
              width={571}
              height={1024}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
            />
          </picture>
          <span className="relative inline-flex min-h-11 items-center gap-2 rounded-full border border-white/50 bg-black/80 px-5 font-mono text-[13px] font-bold text-white">
            <span aria-hidden>▶</span>
            {phase === "loading" ? "Loading…" : phase === "error" ? "Didn't load. Tap to try again" : label}
          </span>
        </button>
      )}
    </div>
  );
}
