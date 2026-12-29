import { resolveModuleCardStats } from "@/data/videoDurations";
import {
  resolveModuleDetailDescription,
  resolveModuleTeaser,
} from "@/data/resolveModuleDescription";

export type LandingModule = {
  title: string;
  slug: string;
  image: string;
  unitPrice: string;
  comparePrice: string;
  unlockUrl: string;
  /** Short card summary (programme introduction teaser). */
  teaser: string;
  /** Full structured details copy (same as the-syndicate.com module Details). */
  detailDescription: string;
  /** Single-lesson modules — rounded length (e.g. "~48 min", "3h"). */
  videoLength?: string;
  /** Multi-lesson modules / Level 1 — video count. */
  lessonCount?: number;
  /** Multi-lesson total watch time (rounded when in between). */
  watchTime?: string;
};

export type LandingStat = {
  value: string;
  unit: string;
  label: string;
  label2?: string;
  tone: "gold" | "green" | "pink" | "violet" | "cyan";
};

export type LandingPack = {
  plan: string;
  title: string;
  titleLines: readonly string[];
  brand: string;
  heroImage: string;
  checkoutUrl: string;
  programsUrl: string;
  /** What the buyer will be able to do. Shown first on the page. No income claims. */
  promise?: { line: string; detail: string };
  /** What the purchase box says is included. Each pack's own count, never another pack's. */
  includedLine: string;
  displayPrice: string;
  comparePrice: string;
  modulePrice: string;
  moduleCompare: string;
  billingLabel: string;
  openLabel: string;
  detailsLabel: string;
  projectsHeading: string;
  stats: readonly LandingStat[];
  teaser: string;
  detailDescription: string;
  buildHighlights: readonly string[];
  modules: LandingModule[];
};

export type PackStory = {
  socialProof: { rating: string; reviewsLabel: string; servingsLabel: string };
  credibility: { eyebrow: string; line: string };
  benefitPills: readonly string[];
  trustCards: readonly { title: string; body: string }[];
  reassurance: readonly string[];
};

const SYNDICATE_SITE = "https://the-syndicate.com";

/** Strip $ / copy → numeric amount for Stripe create-session. */
export function priceToAmount(price: string): string {
  return String(price || "").replace(/[^0-9.]/g, "").trim();
}

/**
 * Direct Stripe checkout on the main site (guest pay-first).
 * Skips /programs details — opens `/checkout/buy` which creates the session and redirects to Stripe.
 */
export function syndicateUnlockUrl(plan: string, amount: string): string {
  let planKey = (plan || "").trim().toLowerCase().replace(/-/g, "_");
  if (planKey === "money_mastery" || planKey === "moneymastery") planKey = "bundle";
  if (planKey === "trading") planKey = "trading_technical_analysis";
  if (planKey === "ai_content") planKey = "ai_content_automation";

  const amountValue = priceToAmount(amount);
  const search = new URLSearchParams({
    plan: planKey,
    amount: amountValue || "0",
    buy: "1",
  });
  return `${SYNDICATE_SITE}/checkout/buy?${search.toString()}`;
}

export type ModuleSeed = {
  title: string;
  /** Checkout / deep-link slug on the-syndicate.com */
  slug: string;
  /** Public path under landing `/public` */
  image: string;
  unitPrice?: string;
  comparePrice?: string;
};

export function buildModules(opts: {
  seeds: readonly ModuleSeed[];
  unitPrice: string;
  comparePrice: string;
  teaserSuffix: string;
}): LandingModule[] {
  return opts.seeds.map((seed) => {
    const stats = resolveModuleCardStats(seed.slug);
    const fallbackTeaser = `${seed.title} — ${opts.teaserSuffix}`;
    const detailDescription =
      resolveModuleDetailDescription(seed.slug, seed.title) ?? fallbackTeaser;
    return {
      title: seed.title,
      slug: seed.slug,
      image: seed.image,
      unitPrice: seed.unitPrice ?? opts.unitPrice,
      comparePrice: seed.comparePrice ?? opts.comparePrice,
      unlockUrl: syndicateUnlockUrl(seed.slug, seed.unitPrice ?? opts.unitPrice),
      teaser: resolveModuleTeaser(seed.slug, seed.title, fallbackTeaser),
      detailDescription,
      ...stats,
    };
  });
}

/** Real saving between a pack's two shown prices, rounded down so it is never overstated. */
export function packSaving(pack: Pick<LandingPack, "displayPrice" | "comparePrice">) {
  const now = Number(pack.displayPrice.replace(/[^0-9.]/g, ""));
  const before = Number(pack.comparePrice.replace(/[^0-9.]/g, ""));
  if (!(now > 0 && before > now)) return null;
  return {
    percent: Math.floor(((before - now) / before) * 100),
    amount: `$${(before - now).toLocaleString("en-US")}`,
  };
}
