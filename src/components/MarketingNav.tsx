import { useEffect, useId, useState } from "react";
import { MobileGuaranteeStrip } from "@/components/MobileGuaranteeStrip";
import { PressLogosStrip } from "@/components/PressLogosStrip";
import { UnlockLink } from "@/components/UnlockLink";
import { withEmailCampaign } from "@/lib/emailCampaign";
import { withGrinParams } from "@/lib/grin";

const SITE = "https://the-syndicate.com";
const AFFILIATE_HREF = `${SITE}/affiliate`;

/** Same labels/routes as Frontend-Dashboard RadialNav / marketing-nav-routes. */
const LEFT_NAV = [
  { label: "Syn Diagnosis", href: `${SITE}/quiz` },
  { label: "Programs", href: `${SITE}/programs` },
  { label: "Syn Guarantee", href: `${SITE}/syndicate-guarantee` },
] as const;

const RIGHT_NAV = [
  { label: "What You Get", href: `${SITE}/what-you-get` },
  { label: "Our Methods", href: `${SITE}/our-methods` },
  { label: "Affiliate", href: AFFILIATE_HREF },
] as const;

const desktopLinkClass =
  "group relative inline-flex min-h-11 shrink-0 items-center px-1 font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-white/80 transition duration-200 hover:text-emerald-200 2xl:text-[13px]";

export function MarketingNav({
  checkoutUrl,
  itemName,
  hideAffiliate = false,
  compact = false,
}: {
  checkoutUrl: string;
  itemName: string;
  hideAffiliate?: boolean;
  /** Only the menu row: no guarantee strip or press logos above it. */
  compact?: boolean;
}) {
  const rightNav = RIGHT_NAV.filter((item) => !(hideAffiliate && item.href === AFFILIATE_HREF));
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 1280px)").matches) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div id="top" className="relative z-50 w-full">
      {/* Fixed to top on mobile (same pattern as bottom Unlock bar) */}
      {compact ? null : (
        <>
          <MobileGuaranteeStrip />
          <PressLogosStrip className="border-b border-white/10" />
        </>
      )}

      <div>
        <header className="relative z-50 border-b border-white/10 bg-black/70 backdrop-blur-md">
          <div className="landing-shell flex items-center gap-3 py-3 md:gap-4 md:py-3.5 xl:!w-[calc(100%-2.5rem)] xl:max-w-[1440px] xl:py-4">
            {/* Phone / tablet: menu + logo + CTA */}
            <div className="flex min-w-0 flex-1 items-center gap-2 xl:hidden">
              <button
                type="button"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-black/50 text-white transition hover:border-emerald-300/50 hover:text-emerald-200"
                aria-expanded={menuOpen}
                aria-controls={menuId}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
                <span aria-hidden className="flex w-5 flex-col gap-1.5">
                  <span
                    className={`h-0.5 w-full bg-current transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
                  />
                  <span
                    className={`h-0.5 w-full bg-current transition ${menuOpen ? "opacity-0" : ""}`}
                  />
                  <span
                    className={`h-0.5 w-full bg-current transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
                  />
                </span>
              </button>

              <a
                href={withEmailCampaign(withGrinParams(`${SITE}/`))}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto inline-flex shrink-0 items-center transition duration-200 hover:opacity-90"
              >
                <img
                  src="/assets/logo-nav.webp"
                  alt="The Syndicate"
                  className="h-8 w-auto object-contain md:h-9"
                  width={199}
                  height={80}
                  decoding="async"
                />
              </a>

              <UnlockLink
                href={checkoutUrl}
                itemName={itemName}
                prefetchOnView
                className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-emerald-300/55 bg-[linear-gradient(135deg,rgba(52,211,153,0.22),rgba(4,47,28,0.95))] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.3)] transition hover:border-emerald-200/80 hover:text-white md:px-3.5 md:text-[11px]"
              >
                Unlock
              </UnlockLink>
            </div>

            {/* Desktop: full nav row. Starts at 1280px: below that the links overlap the Unlock button. */}
            <div className="hidden min-w-0 flex-1 items-center gap-3 xl:flex 2xl:gap-4">
              <nav
                className="flex min-w-0 flex-1 items-center justify-end gap-4 2xl:gap-7"
                aria-label="Primary left"
              >
                {LEFT_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={withEmailCampaign(withGrinParams(item.href))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={desktopLinkClass}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-px w-0 bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.75)] transition-all duration-200 group-hover:w-full"
                    />
                  </a>
                ))}
              </nav>

              <a
                href={withEmailCampaign(withGrinParams(`${SITE}/`))}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-6 inline-flex shrink-0 items-center transition duration-200 hover:opacity-90 hover:drop-shadow-[0_0_14px_rgba(245,200,20,0.35)] 2xl:mx-10"
              >
                <img
                  src="/assets/logo-nav.webp"
                  alt="The Syndicate"
                  className="h-10 w-auto object-contain"
                  width={199}
                  height={80}
                  decoding="async"
                />
              </a>

              <nav
                className="flex min-w-0 flex-1 items-center justify-start gap-4 2xl:gap-7"
                aria-label="Primary right"
              >
                {rightNav.map((item) => (
                  <a
                    key={item.href}
                    href={withEmailCampaign(withGrinParams(item.href))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={desktopLinkClass}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-0 h-px w-0 bg-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.75)] transition-all duration-200 group-hover:w-full"
                    />
                  </a>
                ))}
              </nav>

              <UnlockLink
                href={checkoutUrl}
                itemName={itemName}
                prefetchOnView
                className="ml-2 inline-flex min-h-11 shrink-0 items-center rounded-xl border border-emerald-300/55 bg-[linear-gradient(135deg,rgba(52,211,153,0.22),rgba(4,47,28,0.95))] px-4 py-2.5 font-mono text-[11px] font-black uppercase tracking-[0.14em] text-emerald-100 shadow-[0_0_18px_rgba(52,211,153,0.3)] transition duration-200 hover:-translate-y-0.5 hover:border-emerald-200/80 hover:text-white hover:shadow-[0_0_32px_rgba(52,211,153,0.6)]"
              >
                Unlock Full Pack
              </UnlockLink>
            </div>
          </div>

          {menuOpen ? (
            <div
              id={menuId}
              className="border-t border-white/10 bg-black/95 xl:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <nav className="landing-shell flex flex-col gap-1 py-4" aria-label="Mobile">
                {[...LEFT_NAV, ...rightNav].map((item) => (
                  <a
                    key={item.href}
                    href={withEmailCampaign(withGrinParams(item.href))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center rounded-xl px-3 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-white/85 transition hover:bg-white/5 hover:text-emerald-200"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <UnlockLink
                  href={checkoutUrl}
                  itemName={itemName}
                  className="mt-2 inline-flex min-h-12 items-center justify-center rounded-xl border border-emerald-300/55 bg-[linear-gradient(135deg,rgba(52,211,153,0.22),rgba(4,47,28,0.95))] px-4 font-mono text-[12px] font-black uppercase tracking-[0.14em] text-emerald-100"
                  onClick={() => setMenuOpen(false)}
                >
                  Unlock Full Pack
                </UnlockLink>
              </nav>
            </div>
          ) : null}
        </header>
      </div>

      {menuOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/55 xl:hidden"
          aria-label="Close menu overlay"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}
    </div>
  );
}
