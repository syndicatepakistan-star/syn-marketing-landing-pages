import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { moduleImageSources } from "@/lib/moduleImage";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  features?: readonly string[];
  imageSrc?: string;
  price?: string;
  comparePrice?: string;
  unlockHref: string;
  unlockLabel?: string;
};

export function DetailsModal({
  open,
  onClose,
  title,
  description,
  features,
  imageSrc,
  price,
  comparePrice,
  unlockHref,
  unlockLabel = "Unlock",
}: Props) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const thumb = imageSrc ? moduleImageSources(imageSrc) : null;

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-black/80 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-emerald-300/55 bg-[#04060d] shadow-[0_0_72px_rgba(52,211,153,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {thumb ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10">
            <picture>
              {thumb.webp ? <source type="image/webp" srcSet={thumb.webp} /> : null}
              <img
                src={thumb.src}
                alt=""
                width={720}
                height={405}
                className="h-full w-full object-cover"
                decoding="async"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-[#04060d] via-transparent to-black/30" />
          </div>
        ) : null}
        <div className="space-y-4 p-5 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <h2
              id={titleId}
              className="text-xl uppercase tracking-[0.06em] text-[#f5c814] sm:text-2xl"
            >
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg border border-emerald-300/35 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-100 hover:border-emerald-300/60"
            >
              Close
            </button>
          </div>
          {(price || comparePrice) && (
            <p className="font-mono text-sm text-emerald-100">
              {comparePrice ? (
                <span className="mr-2 text-white/45 line-through">{comparePrice}</span>
              ) : null}
              <span className="text-lg font-black text-white">{price}</span>
              <span className="ml-2 text-white/55">/lifetime</span>
            </p>
          )}
          <p className="font-body text-sm leading-relaxed text-white/75 sm:text-[15px]">{description}</p>
          {features && features.length > 0 ? (
            <ul className="grid gap-2 sm:grid-cols-2">
              {features.map((f) => (
                <li
                  key={f}
                  className="rounded-lg border border-emerald-300/25 bg-emerald-950/25 px-3 py-2 font-body text-[12px] text-white/85"
                >
                  {f}
                </li>
              ))}
            </ul>
          ) : null}
          <a
            href={unlockHref}
            className={cn(
              "inline-flex w-full items-center justify-center rounded-xl border border-emerald-300/90 px-4 py-3 font-black uppercase tracking-[0.14em]",
              "bg-[linear-gradient(135deg,rgba(52,211,153,0.32),rgba(4,47,28,0.98))] text-emerald-100",
              "shadow-[0_0_24px_rgba(52,211,153,0.65),0_0_48px_rgba(16,185,129,0.35)] transition hover:shadow-[0_0_36px_rgba(52,211,153,0.85)]",
            )}
          >
            {unlockLabel}
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
