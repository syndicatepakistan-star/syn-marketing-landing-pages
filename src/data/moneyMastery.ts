import { buildModules, syndicateUnlockUrl, type LandingPack } from "@/data/packTypes";
import { MONEY_MASTERY_ALL_INCLUSIONS } from "@/data/packProjects";

/** Included vaults inside Money Mastery lifetime access. */
const INCLUDED_VAULTS = [
  {
    title: "Full Agentic AI Pack",
    slug: "agentic-ai",
    image: "Agentic Ai.jpeg",
    unitPrice: "Included",
    comparePrice: "$364",
  },
  {
    title: "Full AI Content Automation Pack",
    slug: "ai-content-automation",
    image: "Ai Content Automation.jpeg",
    unitPrice: "Included",
    comparePrice: "$406",
  },
  {
    title: "Full Real World Business Models Pack",
    slug: "level1_business_models",
    image: "models.png",
    unitPrice: "Included",
    comparePrice: "$825",
  },
  {
    title: "Full Business Behavioural Psychology Pack",
    slug: "level1_business_psychology",
    image: "psychology.png",
    unitPrice: "Included",
    comparePrice: "$1,089",
  },
  {
    title: "Full Advanced Technical Trading Pack",
    slug: "trading",
    image: "trading.jpg",
    unitPrice: "Included",
    comparePrice: "$396",
  },
] as const;

/**
 * Videos in the bundle: 26 Agentic AI + 29 AI Content + 53 Trading + 50 Business Models
 * + 93 Psychology. Counted from the live public-playlists API on 29 December 2026.
 */
export const MONEY_MASTERY_VIDEO_COUNT = 251;

/** Shared Money Mastery Stripe checkout — hero, sticky bar, and included-vault Unlock CTAs. */
const MONEY_MASTERY_CHECKOUT = syndicateUnlockUrl("bundle", "333");

export const MONEY_MASTERY_PACK: LandingPack = {
  plan: "bundle",
  title: "Money Mastery",
  titleLines: ["Money", "Mastery"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/money-mastery-v2.jpg",
  checkoutUrl: MONEY_MASTERY_CHECKOUT,
  programsUrl: "https://the-syndicate.com/programs#syndicate-elite-offers",
  displayPrice: "$333",
  comparePrice: "$555",
  modulePrice: "Included",
  moduleCompare: "—",
  billingLabel: "/lifetime",
  openLabel: "Unlock Money Mastery",
  detailsLabel: "View Everything Included",
  projectsHeading: "LIFETIME ACCESS YOU UNLOCK",
  stats: [
    {
      value: "50",
      unit: "Videos",
      label: "Business Models Programmes",
      label2: "11 Real Business Models",
      tone: "gold",
    },
    {
      value: "26",
      unit: "Videos",
      label: "A.I Agentic Pack",
      label2: "Build 30 AI Projects",
      tone: "green",
    },
    {
      value: "29",
      unit: "Videos",
      label: "A.I Content Automation Pack",
      label2: "Build 28 Real Projects",
      tone: "pink",
    },
    {
      value: "93",
      unit: "Videos",
      label: "Business Behaviour Psychology",
      label2: "11 Programmes",
      tone: "violet",
    },
  ],
  includedLine: "251 video lessons included",
  promise: {
    line: "Get every Syndicate course with one payment",
    detail: "251 video lessons on AI, online business, trading and discipline. No subscription.",
  },
  teaser:
    "Money Mastery is The Syndicate's flagship, all-access educational vault—engineered to equip aspiring builders, operators, and independent traders with practical command over modern wealth creation, scalable digital systems, and disciplined execution. Rather than offering fragmented theory, a single enrollment unlocks permanent, unrestricted access to five complete technical and strategic curricula under one roof.",
  detailDescription:
    "One checkout at $333 (compare $555) unlocks Full Agentic AI, AI Content Automation, Real World Business Models, Business Behavioural Psychology, Advanced Technical Trading, Syndicate Dashboard, Affiliate Programmes, and Certification. All-Inclusive Lifetime Access: 251 total video lessons across 5 core tracks · One single lifetime payment with zero recurring fees, hidden tiers, or ongoing obligations.",
  buildHighlights: MONEY_MASTERY_ALL_INCLUSIONS,
  modules: buildModules({
    seeds: INCLUDED_VAULTS.map((m) => ({
      title: m.title,
      slug: m.slug,
      image: `/assets/modules/money-mastery/${m.image}`,
      unitPrice: m.unitPrice,
      comparePrice: m.comparePrice,
    })),
    unitPrice: "Included",
    comparePrice: "—",
    teaserSuffix:
      "included inside Money Mastery lifetime access. One checkout unlocks the full vault.",
  }).map((mod) => ({
    ...mod,
    // Included vaults are not sold alone — Unlock always opens Money Mastery checkout.
    unlockUrl: MONEY_MASTERY_CHECKOUT,
  })),
};
