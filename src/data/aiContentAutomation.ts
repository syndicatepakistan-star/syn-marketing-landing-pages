/**
 * Ported from Frontend-Dashboard vault / plan offer catalogs.
 */

const MODULE_TITLES = [
  "Guide to Faceless Youtube",
  "Understanding Youtube Policy",
  "Step by Step Youtube Automation",
  "Faceless Youtube Content",
  "Viral AI Movie Videos",
  "High RPM Finance Videos",
  "Viral 3D Animated Videos",
  "Create AI Influencer",
  "Viral AI Documentary Videos",
  "Viral Philosophy Videos",
  "Viral Prehistoric Videos",
  "Viral AI 3D Documentary Videos",
  "Viral Geography Videos",
  "Viral Physics Videos",
  "How to go Viral",
  "50 Faceless Niches",
  "Creating Bulk Shorts",
  "The Youtube Algorithm",
  "Banned Youtube Niches",
  "AI Youtube Scripts",
  "Faceless Finance Content",
  "New Shorts Niche",
  "AI Motion Graphics",
  "Viral Stickman Videos",
  "AI Workflow for Youtube",
  "Viral 3D FERN Videos",
  "Viral Life Advice Videos",
  "Viral Inspirational Videos",
  "Clone Any Content",
] as const;

function moduleSlug(index: number): string {
  return `ai_content_c${String(index).padStart(2, "0")}`;
}

function syndicateUnlockUrl(slug: string): string {
  return `https://the-syndicate.com/programs?slug=${encodeURIComponent(slug)}#syndicate-elite-offers`;
}

export type LandingModule = {
  title: string;
  slug: string;
  image: string;
  unitPrice: string;
  comparePrice: string;
  unlockUrl: string;
  teaser: string;
};

export const AI_CONTENT_PACK = {
  plan: "ai_content_automation",
  title: "AI Content Automation",
  brand: "The Syndicate",
  // Real Thryon.otf multi-neon title (AI cyan · CONTENT pink · AUTOMATION gold)
  heroImage: "/assets/offers/ai-content-automation-neon.jpg",
  checkoutUrl: syndicateUnlockUrl("ai-content-automation"),
  programsUrl: "https://the-syndicate.com/programs#syndicate-elite-offers",
  displayPrice: "$150",
  comparePrice: "$222",
  modulePrice: "$14",
  moduleCompare: "$22",
  billingLabel: "/lifetime",
  openLabel: "Unlock Full Pack",
  detailsLabel: "View All Videos",
  stats: [
    { value: "29", unit: "Videos", label: "No. of Videos", tone: "gold" as const },
    { value: "28", unit: "Projects", label: "Real Project Builds", tone: "green" as const },
    { value: "13", unit: "Hrs", label: "Watch Time", tone: "pink" as const },
    { value: "$10k+", unit: "", label: "Earn Atleast", tone: "violet" as const },
  ],
  teaser:
    "Publishing without a machine behind you is invisible labour — this vault wires faceless YouTube, viral Shorts, documentary channels, and finance niches into AI pipelines that scale while you stay off camera. One checkout. Total content warfare capability.",
  detailDescription:
    "AI Content Automation is the faceless operator's arsenal. Buy the full vault for $150 and unlock every module below — YouTube automation, Shorts at scale, viral documentaries, finance niches, NotebookLM clones, and bulk publishing blueprints. Prefer precision? Deploy individual protocols à la carte at $14 each.",
  buildHighlights: [
    "Complete Automation System",
    "Your Perfect Topic Plan",
    "First Automated Channel Setup",
    "Bulk Short Video Machine",
    "Viral Script Template",
    "High-Earning Finance Video",
    "Short AI Movie",
    "3D Animated Story",
    "Wisdom and Advice Video",
    "3D Style Documentary",
    "Space Documentary",
    "Animated Map Video",
    "Deep Thoughts Video",
    "Stickman Animation Video",
    "Moving Graphics Video",
    "Travel Documentary",
  ] as const,
  modules: MODULE_TITLES.map((title, i): LandingModule => {
    const slug = moduleSlug(i + 1);
    return {
      title,
      slug,
      image: `/assets/modules/${title}.jpg`,
      unitPrice: "$14",
      comparePrice: "$22",
      unlockUrl: syndicateUnlockUrl(slug),
      teaser: `${title} — a focused AI Content Automation protocol. Unlock this module alone or take the full vault.`,
    };
  }),
};

export type LandingPack = typeof AI_CONTENT_PACK;
