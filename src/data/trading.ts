import { buildModules, syndicateUnlockUrl, type LandingPack } from "@/data/packTypes";
import { TRADING_ALL_STRATEGIES } from "@/data/packProjects";

const TRADING_MODULES = [
  {
    title: "The Scalpel Protocol: Architecting Wealth on the 1-Minute Chart",
    slug: "trading_scalpel_protocol",
    image: "1- min.jpg",
  },
  {
    title: "Strategies of a Master Trader",
    slug: "trading_master_strategies",
    image: "strategies.jpg",
  },
  {
    title: "Setups of a Master Trader",
    slug: "trading_master_setups",
    image: "setup.jpg",
  },
  {
    title: "Secrets of a Master Trader",
    slug: "trading_master_secrets",
    image: "secrets.jpg",
  },
] as const;

export const TRADING_PACK: LandingPack = {
  plan: "trading_technical_analysis",
  title: "Trading Advanced Technical Analysis",
  titleLines: ["Trading", "Technical", "Analysis"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/trading-neon.webp",
  checkoutUrl: syndicateUnlockUrl("trading_technical_analysis", "150"),
  programsUrl: "https://the-syndicate.com/programs#syndicate-elite-offers",
  displayPrice: "$150",
  comparePrice: "$222",
  modulePrice: "$99",
  moduleCompare: "$129",
  billingLabel: "/lifetime",
  openLabel: "Unlock Full Pack",
  detailsLabel: "View All Videos",
  projectsHeading: "STRATEGIES YOU WILL MASTER",
  stats: [
    { value: "53", unit: "Videos", label: "No. of Videos", tone: "gold" },
    {
      value: "23",
      unit: "Strategies",
      label: "Learn 23 Advanced Trading Strategies",
      tone: "green",
    },
    { value: "21", unit: "Hrs", label: "Watch Time", tone: "pink" },
    { value: "1", unit: "Payment", label: "Lifetime Access", tone: "violet" },
  ],
  includedLine: "23 trading strategies included",
  promise: {
    line: "Learn to read price charts and plan trades with clear rules",
    detail: "53 lessons and 23 strategies for stocks, forex and crypto. Trading is risky and you can lose money.",
  },
  teaser:
    "Reading live price charts without a structured framework often leads to emotional entries, premature exits, and avoidable capital loss. The Trading Advanced Technical Analysis Pack distills 53 progressive lessons into a cohesive, rule-based market methodology designed to take beginners from chart confusion to disciplined, objective execution.",
  detailDescription:
    "Master candlestick price action, structural setups, and strict risk-to-reward across equities, forex, and crypto. 23 strategies across patterns, setups, and execution.",
  buildHighlights: TRADING_ALL_STRATEGIES,
  modules: buildModules({
    seeds: TRADING_MODULES.map((m) => ({
      title: m.title,
      slug: m.slug,
      image: `/assets/modules/trading/${m.image}`,
    })),
    unitPrice: "$99",
    comparePrice: "$129",
    teaserSuffix:
      "a Trading Advanced Technical Analysis protocol. Unlock alone or take the full vault.",
  }),
};
