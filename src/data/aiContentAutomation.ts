import { buildModules, syndicateUnlockUrl, type LandingPack } from "@/data/packTypes";
import { AI_CONTENT_ALL_PROJECTS } from "@/data/packProjects";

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

export const AI_CONTENT_PACK: LandingPack = {
  plan: "ai_content_automation",
  title: "AI Content Automation",
  titleLines: ["AI", "Content", "Automation"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/ai-content-automation-neon.webp",
  checkoutUrl: syndicateUnlockUrl("ai_content_automation", "150"),
  programsUrl: "https://the-syndicate.com/programs#syndicate-elite-offers",
  displayPrice: "$150",
  comparePrice: "$222",
  modulePrice: "$14",
  moduleCompare: "$22",
  billingLabel: "/lifetime",
  openLabel: "Unlock Full Pack",
  detailsLabel: "View All Videos",
  projectsHeading: "FACELESS PROJECTS YOU WILL BUILD",
  stats: [
    { value: "29", unit: "Videos", label: "No. of Videos", tone: "gold" },
    { value: "28", unit: "Projects", label: "Real Project Builds", tone: "green" },
    { value: "13", unit: "Hrs", label: "Watch Time", tone: "pink" },
    { value: "1", unit: "Payment", label: "Lifetime Access", tone: "violet" },
  ],
  includedLine: "28 real project builds included",
  teaser:
    "Launching a high-performing video channel no longer requires on-camera appearances, expensive studio hardware, or years of manual video-editing experience. The AI Content Automation Pack provides a complete, step-by-step production system for turning structured ideas into polished short-form videos, visual explainers, and long-form documentaries—entirely from your computer.",
  detailDescription:
    "Across 29 focused modules you master audience-retention scripting, neural voiceovers, AI visual generation, batch production, and platform compliance. Full pack $150 lifetime vault (limited time offer) $14 per module (29 modules · $406 if bought separately). Build 28 practical projects.",
  buildHighlights: AI_CONTENT_ALL_PROJECTS,
  modules: buildModules({
    seeds: MODULE_TITLES.map((title, i) => ({
      title,
      slug: `ai_content_c${String(i + 1).padStart(2, "0")}`,
      image: `/assets/modules/${title}.jpg`,
    })),
    unitPrice: "$14",
    comparePrice: "$22",
    teaserSuffix:
      "a focused AI Content Automation protocol. Unlock this module alone or take the full vault.",
  }),
};

export type { LandingModule, LandingPack } from "@/data/packTypes";
