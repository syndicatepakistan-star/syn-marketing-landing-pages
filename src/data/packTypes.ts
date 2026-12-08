import { resolveModuleCardStats } from "@/data/videoDurations";

export type LandingModule = {
  title: string;
  slug: string;
  image: string;
  unitPrice: string;
  comparePrice: string;
  unlockUrl: string;
  teaser: string;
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

export function syndicateUnlockUrl(slug: string): string {
  return `https://the-syndicate.com/programs?slug=${encodeURIComponent(slug)}#syndicate-elite-offers`;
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
    return {
      title: seed.title,
      slug: seed.slug,
      image: seed.image,
      unitPrice: seed.unitPrice ?? opts.unitPrice,
      comparePrice: seed.comparePrice ?? opts.comparePrice,
      unlockUrl: syndicateUnlockUrl(seed.slug),
      teaser: `${seed.title} — ${opts.teaserSuffix}`,
      ...stats,
    };
  });
}
