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
  checkoutUrl: syndicateUnlockUrl("trading"),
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
    { value: "$10k+", unit: "", label: "Earn Atleast", tone: "violet" },
  ],
  teaser:
    "The financial markets are a battlefield engineered to transfer wealth from the emotional to the disciplined. This protocol is your definitive strategic weapon — master-level technical analysis, high-leverage indicators, and cold, mathematical execution across stocks and crypto.",
  detailDescription:
    "The financial markets are a battlefield engineered to transfer wealth from the emotional to the disciplined. If you are trading based on hype, hope, or uncalculated intuition, you are not an investor—you are liquidity. Unlock the full stack for $150 — Scalpel Protocol, Master Trader strategies, setups, and classified execution secrets — or buy individual modules at $99 each ($129 compare).",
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
