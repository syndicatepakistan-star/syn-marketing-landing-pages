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

export const MONEY_MASTERY_PACK: LandingPack = {
  plan: "bundle",
  title: "Money Mastery",
  titleLines: ["Money", "Mastery"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/money-mastery-v2.jpg",
  checkoutUrl: syndicateUnlockUrl("money-mastery"),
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
    { value: "11", unit: "Videos", label: "Business Models Programmes", tone: "gold" },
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
    { value: "11", unit: "Videos", label: "Business Behaviour Psychology", tone: "violet" },
  ],
  teaser:
    "Money Mastery is the complete foundation — a lifetime vault built to sharpen your understanding of wealth creation, financial systems, and strategic execution. One commitment unlocks permanent access to the knowledge, frameworks, and tools required to build your financial advantage.",
  detailDescription:
    "Money Mastery is the complete foundation — a lifetime vault built to sharpen your understanding of wealth creation, financial systems, and strategic execution. One checkout at $333 (was $555) unlocks Agentic AI, AI Content Automation, 11 Business Models, 11 Behavioural Psychology programmes, Advanced Technical Trading, Syndicate Dashboard, Affiliate Opportunities, and Certification. 133 videos in total · One lifetime price — no hidden fees, no strings attached, no hidden obligation.",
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
  }),
};
