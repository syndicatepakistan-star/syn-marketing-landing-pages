import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";
import { moduleImageSources } from "@/lib/moduleImage";
import { StructuredDescriptionBody } from "@/components/programs/StructuredDescriptionBody";
import { UnlockLink } from "@/components/UnlockLink";
import { prefetchCheckoutSession } from "@/lib/prefetchCheckout";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  features?: readonly string[];
  imageSrc?: string;
  price?: string;
  comparePrice?: string;
  unlockHref?: string;
  unlockLabel?: string;
  /** Internal landing path for browsing that pack’s videos (Money Mastery). */
  viewAllVideosHref?: string;
  eyebrow?: string;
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
  viewAllVideosHref,
  eyebrow,
}: Props) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    if (unlockHref) void prefetchCheckoutSession(unlockHref);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, unlockHref]);

  if (!open) return null;

  const thumb = imageSrc ? moduleImageSources(imageSrc) : null;
  const structured = /Programme Introduction|Projects You Will Build|What You Will Learn/i.test(
    description,
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-end justify-center bg-black/88 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="relative max-h-[95dvh] w-full max-w-[min(96vw,80rem)] overflow-hidden rounded-3xl border-2 border-emerald-300/45 bg-[#04060d] shadow-[0_0_72px_rgba(52,211,153,0.28),inset_0_0_80px_rgba(52,211,153,0.06)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-h-[95dvh] overflow-y-auto">
          {thumb ? (
            <div className="relative aspect-[16/9] w-full max-h-[14rem] overflow-hidden border-b border-white/10 sm:max-h-[18rem]">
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

          <div className="space-y-6 px-5 py-6 sm:px-10 sm:py-10">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-3">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300/80">
                  {eyebrow ?? (imageSrc?.includes("money-mastery") ? "Full pack" : "Module")}
                </p>
                <h2
                  id={titleId}
                  className="text-[clamp(1.35rem,4.5vw,2.75rem)] font-black uppercase leading-[1.05] tracking-[0.04em] text-[#f5c814]"
                >
                  {title}
                </h2>
                {(price || comparePrice) && (
                  <p className="font-mono text-sm text-emerald-100">
                    {comparePrice ? (
                      <span className="mr-2 text-white/45 line-through">{comparePrice}</span>
                    ) : null}
                    <span className="text-lg font-black text-white sm:text-xl">{price}</span>
                    <span className="ml-2 text-white/55">/lifetime</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-lg border border-emerald-300/35 px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-100 hover:border-emerald-300/60"
              >
                Close
              </button>
            </div>

            {structured ? (
              <StructuredDescriptionBody text={description} prominent />
            ) : (
              <p className="font-body text-sm leading-relaxed text-white/75 sm:text-[15px]">
                {description}
              </p>
            )}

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

            <div className={cn("grid gap-2", viewAllVideosHref && unlockHref ? "sm:grid-cols-2" : "grid-cols-1")}>
              {viewAllVideosHref ? (
                <Link
                  to={viewAllVideosHref}
                  onClick={onClose}
                  className={cn(
                    "inline-flex w-full items-center justify-center rounded-xl border border-cyan-300/70 px-4 py-3.5 font-black uppercase tracking-[0.14em]",
                    "bg-[linear-gradient(135deg,rgba(34,211,238,0.22),rgba(6,26,42,0.98))] text-cyan-100",
                    "shadow-[0_0_22px_rgba(34,211,238,0.4)] transition hover:shadow-[0_0_34px_rgba(34,211,238,0.6)]",
                  )}
                >
                  View All Videos
                </Link>
              ) : null}
              {unlockHref ? (
                <UnlockLink
                  href={unlockHref}
                  itemName={title}
                  prefetchOnView
                  className={cn(
                    "inline-flex w-full items-center justify-center rounded-xl border border-emerald-300/90 px-4 py-3.5 font-black uppercase tracking-[0.14em]",
                    "bg-[linear-gradient(135deg,rgba(52,211,153,0.32),rgba(4,47,28,0.98))] text-emerald-100",
                    "shadow-[0_0_24px_rgba(52,211,153,0.65),0_0_48px_rgba(16,185,129,0.35)] transition hover:shadow-[0_0_36px_rgba(52,211,153,0.85)]",
                  )}
                >
                  {unlockLabel}
                </UnlockLink>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
