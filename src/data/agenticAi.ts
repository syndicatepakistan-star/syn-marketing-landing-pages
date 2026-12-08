import { buildModules, syndicateUnlockUrl, type LandingPack } from "@/data/packTypes";
import { AGENTIC_ALL_PROJECTS } from "@/data/packProjects";

const AGENTIC_MODULES = [
  { title: "N8N Blog Writing Agent", image: "N8N Blog Writing Agent.jpg" },
  { title: "N8N Whatsapp Agent", image: "N8N Whatsapp Agent.jpg" },
  { title: "Hidden Claude Code Skills", image: "Hidden Claude Code Skills.jpg" },
  { title: "$50k+ App Ideas", image: "50k-App-Ideas.jpg" },
  { title: "Claude and N8N Comparison", image: "Claude and N8N Comparison.jpg" },
  { title: "Claude Memory Change", image: "Claude Memory Change.jpg" },
  { title: "Claude Cowork Automations", image: "Claude Cowork Automations.jpg" },
  { title: "N8N Web Scraping", image: "N8N Web Scraping.jpg" },
  { title: "Google Credentials Setup", image: "Google Credentials Setup.jpg" },
  { title: "Antigravity Complete Course", image: "Antigravity Complete Course.jpg" },
  { title: "37 N8N Tips", image: "37 N8N Tips.jpg" },
  { title: "Claude Code Advanced Course", image: "Claude Code Advanced Course.jpg" },
  { title: "Build and Sell with Claude", image: "Build and Sell with Claude.jpg" },
  { title: "Claude Website Hacks", image: "Claude Website Hacks.jpg" },
  { title: "Fixing Claude Context", image: "Fixing Claude Context.jpg" },
  { title: "27 Claude Tips", image: "27 Claude Tips.jpg" },
  { title: "Automated Facless Shorts", image: "Automated Facless Shorts.jpg" },
  { title: "Claude Marketing", image: "Claude-Marketing.jpg" },
  { title: "Build a Rag Agent", image: "Build a Rag Agent.jpg" },
  { title: "Youtube Automations", image: "Youtube Automations.jpg" },
  { title: "N8N Blogging Automation", image: "N8N Blogging Automation.jpg" },
  { title: "N8N MCP Servers", image: "N8N MCP Servers.jpg" },
  { title: "Gmail Automation", image: "Gmail Automation.jpg" },
  { title: "N8N Alternatives", image: "N8N Alternatives.jpg" },
  { title: "Vibe Coding Masterclass", image: "Vibe Coding Masterclass.jpg" },
  { title: "Agentic Workflow for Businesses", image: "Agentic Workflow for Businesses.jpg" },
] as const;

export const AGENTIC_AI_PACK: LandingPack = {
  plan: "agentic_ai",
  title: "Agentic AI",
  titleLines: ["Agentic", "AI"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/agentic-ai-neon.webp",
  checkoutUrl: syndicateUnlockUrl("agentic-ai"),
  programsUrl: "https://the-syndicate.com/programs#syndicate-elite-offers",
  displayPrice: "$150",
  comparePrice: "$222",
  modulePrice: "$14",
  moduleCompare: "$22",
  billingLabel: "/lifetime",
  openLabel: "Unlock Full Pack",
  detailsLabel: "View All Videos",
  projectsHeading: "AGENTIC PROJECTS YOU WILL BUILD",
  stats: [
    { value: "26", unit: "Videos", label: "No. of Videos", tone: "gold" },
    { value: "30", unit: "Projects", label: "Real Project Builds", tone: "green" },
    { value: "29", unit: "Hrs", label: "Watch Time", tone: "pink" },
    { value: "$10k+", unit: "", label: "Earn Atleast", tone: "violet" },
  ],
  teaser:
    "Manual workflows are wage labour disguised as entrepreneurship — stop babysitting tasks agents should execute. Agentic AI installs autonomous n8n pipelines, Claude Code systems, MCP servers, and RAG stacks that compound leverage while you architect the empire.",
  detailDescription:
    "Agentic AI is not a single course — it is a vault of autonomous systems. Buy once for $150 and unlock every module below: n8n agents, Claude Code doctrine, MCP workflows, RAG pipelines, and business automations built for operators who refuse manual execution. Deploy à la carte across the vault at $14 per module if you prefer surgical strikes over total vault capture.",
  buildHighlights: AGENTIC_ALL_PROJECTS,
  modules: buildModules({
    seeds: AGENTIC_MODULES.map((m, i) => ({
      title: m.title,
      slug: `agentic_ai_c${String(i + 1).padStart(2, "0")}`,
      image: `/assets/modules/agentic-ai/${m.image}`,
    })),
    unitPrice: "$14",
    comparePrice: "$22",
    teaserSuffix:
      "an Agentic AI protocol. Unlock this module alone or take the full vault.",
  }),
};
