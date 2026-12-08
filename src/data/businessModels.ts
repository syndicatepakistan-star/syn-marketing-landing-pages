import { buildModules, syndicateUnlockUrl, type LandingPack } from "@/data/packTypes";
import { BUSINESS_MODEL_ALL_PROGRAMMES } from "@/data/packProjects";

const BUSINESS_MODEL_MODULES = [
  {
    title: "AI content Automation for Businesses",
    slug: "level1-model-01",
    image: "ai-content-automation-for-businesses.jpg",
  },
  {
    title: "Social Media Content Automation",
    slug: "level1-model-02",
    image: "social-media-content-automation.jpg",
  },
  {
    title: "App Building for Business (Vibe Coding)",
    slug: "level1-model-03",
    image: "app-building-vibe-coding.jpg",
  },
  {
    title: "The Custom App Blueprint for Business",
    slug: "level1-model-04",
    image: "custom-app-blueprint.jpg",
  },
  {
    title: "eBook Business Blueprint (Monetize Your Knowledge)",
    slug: "level1-model-05",
    image: "ebook-business-blueprint.jpg",
  },
  {
    title: "The Gaming Business Blueprint (Build, Launch, and Sell)",
    slug: "level1-model-06",
    image: "gaming-business-blueprint.png",
  },
  {
    title: "Rapid Web Building For Business (Vibe Coding)",
    slug: "level1-model-07",
    image: "rapid-noncode-web-building.png",
  },
  {
    title: "Graphics Design for Business (Graphics That Convert to Sales)",
    slug: "level1-model-08",
    image: "graphics-design-for-business.png",
  },
  {
    title: "The Zero-Inventory Clothing Business Blueprint",
    slug: "level1-model-09",
    image: "zero-inventory-clothing-blueprint.png",
  },
  {
    title: "Basics Python for Small Business",
    slug: "level1-model-10",
    image: "basics-python-small-business.png",
  },
  {
    title: "The Profitable Blogging Blueprint",
    slug: "level1-model-11",
    image: "profitable-blogging-blueprint.png",
  },
] as const;

export const BUSINESS_MODELS_PACK: LandingPack = {
  plan: "level1_business_models",
  title: "11 Real World Business Models",
  titleLines: ["11 Business", "Models"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/business-models-neon.webp",
  checkoutUrl: syndicateUnlockUrl("level1_business_models"),
  programsUrl: "https://the-syndicate.com/programs",
  displayPrice: "$175",
  comparePrice: "$824",
  modulePrice: "$75",
  moduleCompare: "$99",
  billingLabel: "/lifetime",
  openLabel: "Unlock All Models",
  detailsLabel: "View All Models",
  projectsHeading: "BUSINESSES YOU CAN LAUNCH",
  stats: [
    { value: "11", unit: "Models", label: "Real Businesses", tone: "gold" },
    { value: "50", unit: "Projects", label: "Build Projects", tone: "green" },
    { value: "$175", unit: "", label: "Unlock All", tone: "pink" },
    { value: "$10k+", unit: "", label: "Earn Atleast", tone: "violet" },
  ],
  teaser:
    "Eleven real-world models with zero-inventory / low-cost starts — pick the lane that matches your edge and test safely for $75 instead of gambling thousands on a guru.",
  detailDescription:
    "These are independent businesses you own. Unlock all 11 Real World Business Models for $175 (was $824 if purchased separately) — or deploy a single model at $75: AI content, apps, web builds, eBooks, gaming, graphics, clothing, Python, blogging, and more.",
  buildHighlights: BUSINESS_MODEL_ALL_PROGRAMMES,
  modules: buildModules({
    seeds: BUSINESS_MODEL_MODULES.map((m) => ({
      title: m.title,
      slug: m.slug,
      image: `/assets/modules/business-models/${m.image}`,
    })),
    unitPrice: "$75",
    comparePrice: "$99",
    teaserSuffix:
      "a real-world Syndicate business model. Unlock this model alone or take the full stack.",
  }),
};
