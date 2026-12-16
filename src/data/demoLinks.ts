/**
 * PUBLIC demo CDN — mirrored from Frontend-Dashboard `packDemoLinks.ts`.
 *
 * Architecture (from Frontend-Dashboard):
 * - Public demos: R2 bucket `syn-demos` → https://cdn.the-syndicate.com  (direct URLs)
 * - Private Stream: R2 `syn-bucket` → Django signed playback → Next `/api/streaming/*`
 *
 * Private is stable because media is proxied/signed after auth.
 * Public can cold-reset on first hit — player warms TLS before attach.
 */
import {
  formatChapterTime,
  scaleChapterTrack,
  type VideoChapter,
  type VideoChapterTrack,
} from "@/lib/videoChapters";

export const DEMO_CDN_BASE = "https://cdn.the-syndicate.com";

const AGENTIC_TRAILER_DIR = "Programs Demos/Ai Automation Trailer";
const AI_CONTENT_TRAILER_DIR = "Programs Demos/Ai Content Automation";
const TRADING_TRAILER_DIR = "Programs Demos/Trading Trailer";
const BUSINESS_MODELS_TRAILER_DIR = "Programs Demos/11 Business Models Trailer";
const BUSINESS_PSYCHOLOGY_TRAILER_DIR = "Programs Demos/11 Business Behaviour Psychology";

const MODULE_DEMO_OBJECT_KEYS: Record<string, string> = {
  // ——— Agentic AI ———
  agentic_ai_c01: `${AGENTIC_TRAILER_DIR}/Build a blog writing agent with n8n_converted.mp4`,
  agentic_ai_c02: `${AGENTIC_TRAILER_DIR}/Build Watsapp Agent In N8N_converted.mp4`,
  agentic_ai_c03: `${AGENTIC_TRAILER_DIR}/Build Apps With secret Claude Code Skill_converted.mp4`,
  agentic_ai_c04: `${AGENTIC_TRAILER_DIR}/Claude Code + Consensus = INSANE $50k+ App Ideas_converted.mp4`,
  agentic_ai_c05: `${AGENTIC_TRAILER_DIR}/Claude and N8N Comparison_converted.mp4`,
  agentic_ai_c06: `${AGENTIC_TRAILER_DIR}/Claude Memory Change_converted.mp4`,
  agentic_ai_c07: `${AGENTIC_TRAILER_DIR}/10 Insane Claude Cowork Automations Nobody Is Talking About-_converted.mp4`,
  agentic_ai_c08: `${AGENTIC_TRAILER_DIR}/Scrap Any Website with N8N_converted.mp4`,
  agentic_ai_c09: `${AGENTIC_TRAILER_DIR}/Set up Google Credentials in n8n in 5 minutes (2025)_converted.mp4`,
  agentic_ai_c10: `${AGENTIC_TRAILER_DIR}/Google Antigravity FULL COURSE 2 HOURS_converted.mp4`,
  agentic_ai_c11: `${AGENTIC_TRAILER_DIR}/37 N8N Tips_converted.mp4`,
  agentic_ai_c12: `${AGENTIC_TRAILER_DIR}/CLAUDE CODE ADVANCED COURSE — 3 HOURS_converted.mp4`,
  agentic_ai_c13: `${AGENTIC_TRAILER_DIR}/CLAUDE CODE FULL COURSE 4 HOURS Build & Sell (2026)_converted.mp4`,
  agentic_ai_c14: `${AGENTIC_TRAILER_DIR}/4 Claude Code Hacks_converted.mp4`,
  agentic_ai_c15: `${AGENTIC_TRAILER_DIR}/12 Ways to Fix Context in Claude Code_converted.mp4`,
  agentic_ai_c16: `${AGENTIC_TRAILER_DIR}/27 Claude Code TIPS_converted.mp4`,
  agentic_ai_c17: `${AGENTIC_TRAILER_DIR}/Automated Faceless (n8n)_converted.mp4`,
  agentic_ai_c18: `${AGENTIC_TRAILER_DIR}/Claude Cowork just changed Marketing Forever_converted.mp4`,
  agentic_ai_c19: `${AGENTIC_TRAILER_DIR}/From Zero to RAG Agent_converted.mp4`,
  agentic_ai_c20: `${AGENTIC_TRAILER_DIR}/Insane Youtube Automation!_converted.mp4`,
  agentic_ai_c21: `${AGENTIC_TRAILER_DIR}/n8n Blogging Automation_ Generate SEO Blogs in Minutes_converted.mp4`,
  agentic_ai_c22: `${AGENTIC_TRAILER_DIR}/n8n Tutorial Build ANYTHING with MCP Servers in n8n (Beginner to Pro)_converted.mp4`,
  agentic_ai_c23: `${AGENTIC_TRAILER_DIR}/Never label gmail emails again_converted.mp4`,
  agentic_ai_c24: `${AGENTIC_TRAILER_DIR}/Stop Learning n8n in 2026.._converted.mp4`,
  agentic_ai_c25: `${AGENTIC_TRAILER_DIR}/VIBE CODING FULL COURSE_ Gemini 3_converted.mp4`,
  agentic_ai_c26: `${AGENTIC_TRAILER_DIR}/Agentic WorkFlow For Buisnesses-2_converted.mp4`,

  // ——— AI Content Automation ———
  ai_content_c01: `${AI_CONTENT_TRAILER_DIR}/Beginners Guide to Faceless YouTube in 2026 (3 hours)_converted.mp4`,
  ai_content_c02: `${AI_CONTENT_TRAILER_DIR}/New YouTube Policy ENDS Those Faceless YouTube Channels_converted.mp4`,
  ai_content_c03: `${AI_CONTENT_TRAILER_DIR}/How to Start YouTube Automation in 2026 (Step By Step) NO FACE _ FREE COURSE_converted.mp4`,
  ai_content_c04: `${AI_CONTENT_TRAILER_DIR}/How I Build Faceless YouTube Channels Using Just ONE AI Tool (Genspark AI)_converted.mp4`,
  ai_content_c05: `${AI_CONTENT_TRAILER_DIR}/How I Built a VIRAL AI Movie Channel Using Only AI Tools_converted.mp4`,
  ai_content_c06: `${AI_CONTENT_TRAILER_DIR}/How I Create Viral High RPM Finance Videos Using AI (Full Blueprint)_converted.mp4`,
  ai_content_c07: `${AI_CONTENT_TRAILER_DIR}/How I Make VIRAL 3D Animated Videos Using FREE AI Tools (FULL COURSE)_converted.mp4`,
  ai_content_c08: `${AI_CONTENT_TRAILER_DIR}/How I Built a Viral AI Influencer Like Aitana Lope_converted.mp4`,
  ai_content_c09: `${AI_CONTENT_TRAILER_DIR}/How I Made a VIRAL AI Documentary Channel Using FREE Tools (FULL COURSE)_converted.mp4`,
  ai_content_c10: `${AI_CONTENT_TRAILER_DIR}/This Is How I Built a VIRAL Philosophy Channel Using FREE AI Tools (FULL COURSE)_converted.mp4`,
  ai_content_c11: `${AI_CONTENT_TRAILER_DIR}/How I Used AI to Build a VIRAL Prehistoric Faceless Channel (Full Course)_converted.mp4`,
  ai_content_c12: `${AI_CONTENT_TRAILER_DIR}/I Cloned a VIRAL 3D Documentary Channel Using AI (Full Course)_converted.mp4`,
  ai_content_c13: `${AI_CONTENT_TRAILER_DIR}/How I Make VIRAL Geography Shorts Using Only AI (FULL GUIDE)_converted.mp4`,
  ai_content_c14: `${AI_CONTENT_TRAILER_DIR}/How I Built a Viral Universe Documentary Channel Using Only AI (Step by Step!)_converted.mp4`,
  ai_content_c15: `${AI_CONTENT_TRAILER_DIR}/I Studied 5,000 Faceless YouTube Videos - Here's How To ACTUALLY Go Viral_converted.mp4`,
  ai_content_c16: `${AI_CONTENT_TRAILER_DIR}/50 Easy Faceless Niches Explained in 19 Minutes_converted.mp4`,
  ai_content_c17: `${AI_CONTENT_TRAILER_DIR}/Create 1,000 YouTube Shorts in 13 Minutes Using FREE AI - Free Auto Shorts in Bulk_converted.mp4`,
  ai_content_c18: `${AI_CONTENT_TRAILER_DIR}/I Studied 70+ Faceless Channels To Crack The NEW Algorithm_converted.mp4`,
  ai_content_c19: `${AI_CONTENT_TRAILER_DIR}/WARNING- These Faceless YouTube Niches Are Now BANNED_converted.mp4`,
  ai_content_c20: `${AI_CONTENT_TRAILER_DIR}/How I Write Faceless YouTube Scripts That Get 100s Of Millions Of Views_converted.mp4`,
  ai_content_c21: `${AI_CONTENT_TRAILER_DIR}/The Smart Way to Build a Faceless Finance Channel (Nick Invests EXPOSED!)_converted.mp4`,
  ai_content_c22: `${AI_CONTENT_TRAILER_DIR}/I Found a New YouTube Shorts Niche That No One Is Doing Yet (And It's Exploding)_converted.mp4`,
  ai_content_c23: `${AI_CONTENT_TRAILER_DIR}/How I create Motion Graphics videos in MINUTES wit_converted.mp4`,
  ai_content_c24: `${AI_CONTENT_TRAILER_DIR}/This Viral Faceless Stickman POV Niche Is Dominating Youtube (Full Guide)_converted.mp4`,
  ai_content_c25: `${AI_CONTENT_TRAILER_DIR}/The Secret NotebookLM Workflow Every YouTuber Needs!_converted.mp4`,
  ai_content_c26: `${AI_CONTENT_TRAILER_DIR}/How to create viral 3D documentary  videos using ai(FERN 3D STYLE)_converted.mp4`,
  ai_content_c27: `${AI_CONTENT_TRAILER_DIR}/How I Make VIRAL Life Advice Videos Using Only FREE AI Tools (FULL COURSE)_converted.mp4`,
  ai_content_c28: `${AI_CONTENT_TRAILER_DIR}/Create Viral inspirational finance Videos with Fre_converted.mp4`,
  ai_content_c29: `${AI_CONTENT_TRAILER_DIR}/Clone ANY YouTube Channel With AI (NotebookLM Hack_converted.mp4`,

  // ——— Trading ———
  trading_scalpel_protocol: `${TRADING_TRAILER_DIR}/The Scalpel Protocol Architecting Wealth on the 1-Minute Chart_converted.mp4`,
  trading_master_strategies: `${TRADING_TRAILER_DIR}/Starategies_converted.mp4`,
  trading_master_setups: `${TRADING_TRAILER_DIR}/Setups_converted.mp4`,
  trading_master_secrets: `${TRADING_TRAILER_DIR}/Secrets_converted.mp4`,

  // ——— Business Models ———
  "level1-model-01": `${BUSINESS_MODELS_TRAILER_DIR}/N8N AI Automation_converted.mp4`,
  "level1-model-02": `${BUSINESS_MODELS_TRAILER_DIR}/Youtube AI Automation_converted.mp4`,
  "level1-model-03": `${BUSINESS_MODELS_TRAILER_DIR}/App Building using Flutter_converted.mp4`,
  "level1-model-04": `${BUSINESS_MODELS_TRAILER_DIR}/Build a real react app_converted.mp4`,
  "level1-model-05": `${BUSINESS_MODELS_TRAILER_DIR}/Amazon KDP_converted.mp4`,
  "level1-model-06": `${BUSINESS_MODELS_TRAILER_DIR}/Building Games Using Unreal Engine_converted.mp4`,
  "level1-model-07": `${BUSINESS_MODELS_TRAILER_DIR}/Framer Crash Course_converted.mp4`,
  "level1-model-08": `${BUSINESS_MODELS_TRAILER_DIR}/Canva for Begineers_converted.mp4`,
  "level1-model-09": `${BUSINESS_MODELS_TRAILER_DIR}/Print On Demand_converted.mp4`,
  "level1-model-10": `${BUSINESS_MODELS_TRAILER_DIR}/Python Full Course_converted.mp4`,
  "level1-model-11": `${BUSINESS_MODELS_TRAILER_DIR}/WordPress Blog_converted.mp4`,

  // ——— Business Behaviour Psychology ———
  "level1-psych-01": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/5.2 - 9 to 5 Exit_converted.mp4`,
  "level1-psych-02": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/Zero to 01 Million_converted.mp4`,
  "level1-psych-03": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/4.4 - Hustle Hard_converted.mp4`,
  "level1-psych-04": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/6.1 Mastering Consistency_converted.mp4`,
  "level1-psych-05": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/3.2 - Secret to Transformation_converted.mp4`,
  "level1-psych-06": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/4.1 - Compound effect_converted.mp4`,
  "level1-psych-07": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/Micro Business protocol_converted.mp4`,
  "level1-psych-08": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/4.1 Mastering Risk_converted.mp4.mp4`,
  "level1-psych-09": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/03  - Businesswar fare_converted.mp4`,
  "level1-psych-10": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/Business Rules_converted.mp4`,
  "level1-psych-11": `${BUSINESS_PSYCHOLOGY_TRAILER_DIR}/Money Philosophy_converted.mp4`,
};

export function publicDemoObjectUrl(objectKey: string): string {
  const key = objectKey.replace(/^\/+/, "").trim();
  if (!key) return "";
  const encoded = key
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `${DEMO_CDN_BASE}/${encoded}`;
}

/** If an MP4 later gets an HLS folder upload, prefer `Name/index.m3u8`. */
export function hlsObjectKeyFromMp4(objectKey: string): string | null {
  const key = objectKey.replace(/^\/+/, "").trim();
  if (!key || /\.m3u8$/i.test(key)) return null;
  if (!/\.mp4$/i.test(key)) return null;
  const withoutExt = key.replace(/_converted\.mp4$/i, "").replace(/\.mp4$/i, "");
  if (!withoutExt || withoutExt === key) return null;
  return `${withoutExt}/index.m3u8`;
}

export type DemoChapter = VideoChapter;

/**
 * Topic chapters for public demos — mirrored from Frontend-Dashboard
 * packDemoLinks.ts (keep both DEMO_CHAPTER_TRACKS identical).
 */
const DEMO_CHAPTER_TRACKS: Readonly<Record<string, VideoChapterTrack>> = {
  // ——— Business Behaviour Psychology ———
  // The 9 to 5 Exit Strategy (2:50)
  "level1-psych-01": {
    designDurationSeconds: 170,
    chapters: [
      { at: 0, title: "Your monthly survival number" },
      { at: 34, title: "From renting time to building assets" },
      { at: 68, title: "Test demand before you build" },
      { at: 102, title: "Sell results and price with confidence" },
      { at: 136, title: "Safety net and a safe resignation" },
    ],
  },
  // Zero to One Million (3:24)
  "level1-psych-02": {
    designDurationSeconds: 204,
    chapters: [
      { at: 0, title: "Copying vs creating unique value" },
      { at: 41, title: "Escape price wars and own a small market" },
      { at: 82, title: "The power law: one big opportunity" },
      { at: 122, title: "Storytelling that sells without pushing" },
      { at: 163, title: "Seven questions on the path to $1M" },
    ],
  },
  // Hustle Hard (3:01) — hand-timed against the real file.
  "level1-psych-03": {
    designDurationSeconds: 181,
    chapters: [
      { at: 0, title: "Hook — why blind hustle fails" },
      { at: 27, title: "The real cost of grinding" },
      { at: 63, title: "Systems over raw effort" },
      { at: 99, title: "Energy, focus, and consistency" },
      { at: 136, title: "Building leverage" },
      { at: 163, title: "Close — what unlocking gives you" },
    ],
  },
  // Mastering Consistency (3:52)
  "level1-psych-04": {
    designDurationSeconds: 232,
    chapters: [
      { at: 0, title: "Find your deep emotional reason" },
      { at: 46, title: "Motivation vs lasting consistency" },
      { at: 93, title: "The five-second rule against excuses" },
      { at: 139, title: "Daily systems over stressful goals" },
      { at: 186, title: "Neutral emotions and delayed gratification" },
    ],
  },
  // The Secret to Transformation (2:33)
  "level1-psych-05": {
    designDurationSeconds: 153,
    chapters: [
      { at: 0, title: "Step back from outside pressure" },
      { at: 31, title: "Self-approval over validation" },
      { at: 61, title: "Protect your goals in silence" },
      { at: 92, title: "Habits, environment, and inner circle" },
      { at: 122, title: "When to reveal your transformation" },
    ],
  },
  // The Compound Effect (3:04)
  "level1-psych-06": {
    designDurationSeconds: 184,
    chapters: [
      { at: 0, title: "How small actions compound" },
      { at: 37, title: "Take full responsibility" },
      { at: 74, title: "Fix tiny leaks and bad habits" },
      { at: 110, title: "Routines and a distraction-free space" },
      { at: 147, title: "Momentum and the 30-day challenge" },
    ],
  },
  // The Micro Business Protocol (2:34)
  "level1-psych-07": {
    designDurationSeconds: 154,
    chapters: [
      { at: 0, title: "Why a low-cost micro business" },
      { at: 31, title: "Match skills to real customer problems" },
      { at: 62, title: "Solution stacks at premium prices" },
      { at: 92, title: "Templates, SOPs, and automation" },
      { at: 123, title: "Delegate and build a self-running asset" },
    ],
  },
  // Mastering Risk and Uncertainty (2:14)
  "level1-psych-08": {
    designDurationSeconds: 134,
    chapters: [
      { at: 0, title: "Gambling vs calculated risk" },
      { at: 27, title: "Know your personal risk style" },
      { at: 54, title: "Fear as a signal for more data" },
      { at: 80, title: "Break big decisions into small tests" },
      { at: 107, title: "Systems, setbacks, and failure autopsies" },
    ],
  },
  // Business Warfare (3:28)
  "level1-psych-09": {
    designDurationSeconds: 208,
    chapters: [
      { at: 0, title: "Concentrate on one clear goal" },
      { at: 42, title: "Simplify into one clear offer" },
      { at: 83, title: "Take the offensive" },
      { at: 125, title: "Outflank bigger rivals" },
      { at: 166, title: "Secrecy, surprise, and cash reserves" },
    ],
  },
  // Syndicate 13 Business Rules (6:33)
  "level1-psych-10": {
    designDurationSeconds: 393,
    chapters: [
      { at: 0, title: "Build systems, not a salary" },
      { at: 66, title: "Master your cash flow" },
      { at: 131, title: "Start lean and test with real buyers" },
      { at: 197, title: "Speed beats overthinking" },
      { at: 262, title: "Compete on value and guard your reputation" },
      { at: 328, title: "Study rivals, take smart risks, stay hungry" },
    ],
  },
  // Syndicate Money Philosophy (6:06)
  "level1-psych-11": {
    designDurationSeconds: 366,
    chapters: [
      { at: 0, title: "Break limiting money beliefs" },
      { at: 61, title: "School trains workers, not creators" },
      { at: 122, title: "Drop the guilt about wanting wealth" },
      { at: 183, title: "Money as resistance to exploitation" },
      { at: 244, title: "Lead and protect with wealth" },
      { at: 305, title: "Build wealth with honor and integrity" },
    ],
  },
  // ——— Business Models ———
  // N8N AI Automation (10:08)
  "level1-model-01": {
    designDurationSeconds: 608,
    chapters: [
      { at: 0, title: "What n8n automation does for a business" },
      { at: 101, title: "Setting up your n8n workspace" },
      { at: 203, title: "Triggers, nodes, and data flow" },
      { at: 304, title: "Adding AI agents to the workflow" },
      { at: 405, title: "Connecting business apps and APIs" },
      { at: 507, title: "Turning automations into client offers" },
    ],
  },
  // YouTube AI Automation (10:13)
  "level1-model-02": {
    designDurationSeconds: 613,
    chapters: [
      { at: 0, title: "Why AI-powered YouTube channels work" },
      { at: 102, title: "Finding a profitable niche" },
      { at: 204, title: "AI scripting and voiceover" },
      { at: 307, title: "Generating visuals and editing" },
      { at: 409, title: "Thumbnails, titles, and SEO" },
      { at: 511, title: "Scaling and monetizing the channel" },
    ],
  },
  // App Building using Flutter (9:59)
  "level1-model-03": {
    designDurationSeconds: 599,
    chapters: [
      { at: 0, title: "Why Flutter for business apps" },
      { at: 100, title: "Project setup and tooling" },
      { at: 200, title: "Building screens with widgets" },
      { at: 300, title: "Navigation and app state" },
      { at: 399, title: "Connecting data and APIs" },
      { at: 499, title: "Testing and shipping to the stores" },
    ],
  },
  // Build a real React app (10:23)
  "level1-model-04": {
    designDurationSeconds: 623,
    chapters: [
      { at: 0, title: "Planning a real React app" },
      { at: 104, title: "Components and project structure" },
      { at: 208, title: "State, props, and hooks" },
      { at: 312, title: "Routing between pages" },
      { at: 415, title: "Fetching data from an API" },
      { at: 519, title: "Polishing and deploying" },
    ],
  },
  // Amazon KDP (10:26)
  "level1-model-05": {
    designDurationSeconds: 626,
    chapters: [
      { at: 0, title: "How Amazon KDP pays" },
      { at: 104, title: "Picking a profitable book niche" },
      { at: 209, title: "Outlining and writing with AI" },
      { at: 313, title: "Cover design and formatting" },
      { at: 417, title: "Publishing and pricing on KDP" },
      { at: 522, title: "Ads, reviews, and growing a catalog" },
    ],
  },
  // Building Games using Unreal Engine (9:28)
  "level1-model-06": {
    designDurationSeconds: 568,
    chapters: [
      { at: 0, title: "The business of indie games" },
      { at: 95, title: "Unreal Engine interface tour" },
      { at: 189, title: "Building your first level" },
      { at: 284, title: "Blueprints and game logic" },
      { at: 379, title: "Lighting, assets, and polish" },
      { at: 473, title: "Packaging and selling your game" },
    ],
  },
  // Framer Crash Course (9:06)
  "level1-model-07": {
    designDurationSeconds: 546,
    chapters: [
      { at: 0, title: "Why Framer for fast websites" },
      { at: 91, title: "Framer workspace basics" },
      { at: 182, title: "Layouts and responsive design" },
      { at: 273, title: "Components and interactions" },
      { at: 364, title: "CMS and content pages" },
      { at: 455, title: "Publishing and selling sites" },
    ],
  },
  // Canva for Beginners (9:32)
  "level1-model-08": {
    designDurationSeconds: 572,
    chapters: [
      { at: 0, title: "Canva for business design" },
      { at: 95, title: "Workspace and templates" },
      { at: 191, title: "Typography, color, and layout" },
      { at: 286, title: "Social posts that convert" },
      { at: 381, title: "Brand kits and consistency" },
      { at: 477, title: "Exporting and selling designs" },
    ],
  },
  // Print on Demand (10:28)
  "level1-model-09": {
    designDurationSeconds: 628,
    chapters: [
      { at: 0, title: "How print on demand works" },
      { at: 105, title: "Finding designs that sell" },
      { at: 209, title: "Creating artwork for products" },
      { at: 314, title: "Setting up your store" },
      { at: 419, title: "Product listings and pricing" },
      { at: 523, title: "Marketing with zero inventory" },
    ],
  },
  // Python Full Course (10:10)
  "level1-model-10": {
    designDurationSeconds: 610,
    chapters: [
      { at: 0, title: "Why Python for small business" },
      { at: 102, title: "Setup and your first script" },
      { at: 203, title: "Variables, data types, and logic" },
      { at: 305, title: "Loops and functions" },
      { at: 407, title: "Working with files and data" },
      { at: 508, title: "Automating everyday business tasks" },
    ],
  },
  // WordPress Blog (9:02)
  "level1-model-11": {
    designDurationSeconds: 542,
    chapters: [
      { at: 0, title: "Why a profitable blog" },
      { at: 90, title: "Domain, hosting, and WordPress install" },
      { at: 181, title: "Themes and site setup" },
      { at: 271, title: "Writing SEO-friendly posts" },
      { at: 361, title: "Essential plugins" },
      { at: 452, title: "Monetizing the blog" },
    ],
  },
  // ——— Trading ———
  // The Scalpel Protocol (9:45)
  trading_scalpel_protocol: {
    designDurationSeconds: 585,
    chapters: [
      { at: 0, title: "The 1-minute scalping edge" },
      { at: 98, title: "Bull and bear flags" },
      { at: 195, title: "Rising and falling wedges" },
      { at: 293, title: "Moving average strategies" },
      { at: 390, title: "Channels and the scene-of-crime retrace" },
      { at: 488, title: "Risk management and final execution" },
    ],
  },
  // Strategies of a Master Trader (8:16)
  trading_master_strategies: {
    designDurationSeconds: 496,
    chapters: [
      { at: 0, title: "Discipline over chart knowledge" },
      { at: 83, title: "The keys to building wealth" },
      { at: 165, title: "Favorite trading indicators" },
      { at: 248, title: "Support and resistance strategies" },
      { at: 331, title: "Candlestick strategies" },
      { at: 413, title: "Risk vs reward and rules to trade" },
    ],
  },
  // Setups of a Master Trader (16:42)
  trading_master_setups: {
    designDurationSeconds: 1002,
    chapters: [
      { at: 0, title: "Overview of master setups" },
      { at: 143, title: "Head and shoulders" },
      { at: 286, title: "Bull and bear flags, cup and handle" },
      { at: 429, title: "Channels, double and triple tops" },
      { at: 573, title: "M-A and W-V patterns" },
      { at: 716, title: "Gaps and golden/death crosses" },
      { at: 859, title: "Doji, tail, and engulfing candles" },
    ],
  },
  // Secrets of a Master Trader (14:24)
  trading_master_secrets: {
    designDurationSeconds: 864,
    chapters: [
      { at: 0, title: "The confirmation signal" },
      { at: 123, title: "Drawing proper trendlines" },
      { at: 247, title: "Scene of the crime retrace" },
      { at: 370, title: "Measured moves and three tail theory" },
      { at: 494, title: "Major vs minor support and resistance" },
      { at: 617, title: "RSI divergences and time counts" },
      { at: 741, title: "Failed moves and fine-tuned entries" },
    ],
  },
  // ——— Agentic AI ———
  // N8N Blog Writing Agent (7:09)
  agentic_ai_c01: {
    designDurationSeconds: 429,
    chapters: [
      { at: 0, title: "Why automate blog writing" },
      { at: 72, title: "Planning the n8n workflow" },
      { at: 143, title: "Research and outline with AI" },
      { at: 215, title: "Writing the article with an agent" },
      { at: 286, title: "Formatting, images, and SEO" },
      { at: 358, title: "Publishing automatically" },
    ],
  },
  // N8N WhatsApp Agent (1:27)
  agentic_ai_c02: {
    designDurationSeconds: 87,
    chapters: [
      { at: 0, title: "What the WhatsApp agent does" },
      { at: 29, title: "Building the agent in n8n" },
      { at: 58, title: "Testing live replies" },
    ],
  },
  // Hidden Claude Code Skills (3:54)
  agentic_ai_c03: {
    designDurationSeconds: 234,
    chapters: [
      { at: 0, title: "The hidden Claude Code skill" },
      { at: 47, title: "Setting up the skill" },
      { at: 94, title: "Building an app from a prompt" },
      { at: 140, title: "Iterating on features" },
      { at: 187, title: "Shipping the result" },
    ],
  },
  // $50k+ App Ideas (3:51)
  agentic_ai_c04: {
    designDurationSeconds: 231,
    chapters: [
      { at: 0, title: "Finding $50k+ app ideas" },
      { at: 46, title: "Researching with Consensus" },
      { at: 92, title: "Validating demand with evidence" },
      { at: 139, title: "Turning research into a spec" },
      { at: 185, title: "Building it with Claude Code" },
    ],
  },
  // Claude and N8N Comparison (3:42)
  agentic_ai_c05: {
    designDurationSeconds: 222,
    chapters: [
      { at: 0, title: "Claude vs n8n: the core difference" },
      { at: 44, title: "Where n8n shines" },
      { at: 89, title: "Where Claude shines" },
      { at: 133, title: "Side-by-side build" },
      { at: 178, title: "Which to use and when" },
    ],
  },
  // Claude Memory Change (2:40)
  agentic_ai_c06: {
    designDurationSeconds: 160,
    chapters: [
      { at: 0, title: "What changed in Claude memory" },
      { at: 40, title: "How memory works now" },
      { at: 80, title: "Setting it up for your work" },
      { at: 120, title: "Practical examples" },
    ],
  },
  // Claude Cowork Automations (3:39)
  agentic_ai_c07: {
    designDurationSeconds: 219,
    chapters: [
      { at: 0, title: "What Claude Cowork is" },
      { at: 44, title: "File and document automations" },
      { at: 88, title: "Research and reporting automations" },
      { at: 131, title: "Daily workflow automations" },
      { at: 175, title: "Getting started" },
    ],
  },
  // N8N Web Scraping (4:46)
  agentic_ai_c08: {
    designDurationSeconds: 286,
    chapters: [
      { at: 0, title: "Why scrape with n8n" },
      { at: 57, title: "Setting up the scraper workflow" },
      { at: 114, title: "Extracting and cleaning data" },
      { at: 172, title: "Sending results to Google Sheets" },
      { at: 229, title: "Scheduling and scaling" },
    ],
  },
  // Google Credentials Setup (1:22)
  agentic_ai_c09: {
    designDurationSeconds: 82,
    chapters: [
      { at: 0, title: "Why n8n needs Google credentials" },
      { at: 27, title: "Creating the Google Cloud project" },
      { at: 55, title: "Connecting credentials in n8n" },
    ],
  },
  // Antigravity Complete Course (4:16)
  agentic_ai_c10: {
    designDurationSeconds: 256,
    chapters: [
      { at: 0, title: "What Google Antigravity is" },
      { at: 51, title: "Workspace tour" },
      { at: 102, title: "Building with agents" },
      { at: 154, title: "Debugging and testing" },
      { at: 205, title: "Deploying your app" },
    ],
  },
  // 37 N8N Tips (5:26)
  agentic_ai_c11: {
    designDurationSeconds: 326,
    chapters: [
      { at: 0, title: "Workflow-building tips" },
      { at: 65, title: "Data and expression tips" },
      { at: 130, title: "Debugging tips" },
      { at: 196, title: "Reliability tips" },
      { at: 261, title: "Production tips" },
    ],
  },
  // Claude Code Advanced Course (9:08)
  agentic_ai_c12: {
    designDurationSeconds: 548,
    chapters: [
      { at: 0, title: "Advanced Claude Code setup" },
      { at: 91, title: "CLAUDE.md and project context" },
      { at: 183, title: "Custom commands and skills" },
      { at: 274, title: "Subagents and parallel work" },
      { at: 365, title: "Hooks and MCP integrations" },
      { at: 457, title: "Shipping production code" },
    ],
  },
  // Build and Sell with Claude (9:23)
  agentic_ai_c13: {
    designDurationSeconds: 563,
    chapters: [
      { at: 0, title: "Claude Code from zero" },
      { at: 94, title: "Planning a sellable product" },
      { at: 188, title: "Building the app with prompts" },
      { at: 282, title: "Database and authentication" },
      { at: 375, title: "Payments and deployment" },
      { at: 469, title: "Selling what you build" },
    ],
  },
  // Claude Website Hacks (5:18)
  agentic_ai_c14: {
    designDurationSeconds: 318,
    chapters: [
      { at: 0, title: "Why these hacks matter" },
      { at: 64, title: "Planning the website build" },
      { at: 127, title: "Design and UI hacks" },
      { at: 191, title: "Faster iteration hacks" },
      { at: 254, title: "Putting the hacks together" },
    ],
  },
  // Fixing Claude Context (4:18)
  agentic_ai_c15: {
    designDurationSeconds: 258,
    chapters: [
      { at: 0, title: "Why Claude Code loses context" },
      { at: 52, title: "Structuring CLAUDE.md" },
      { at: 103, title: "Scoping files and references" },
      { at: 155, title: "Clearing and compacting context" },
      { at: 206, title: "Keeping long sessions sharp" },
    ],
  },
  // 27 Claude Tips (4:04)
  agentic_ai_c16: {
    designDurationSeconds: 244,
    chapters: [
      { at: 0, title: "Setup and configuration tips" },
      { at: 49, title: "Prompting tips" },
      { at: 98, title: "Workflow tips" },
      { at: 146, title: "Debugging tips" },
      { at: 195, title: "Power-user tips" },
    ],
  },
  // Automated Faceless Shorts (5:05)
  agentic_ai_c17: {
    designDurationSeconds: 305,
    chapters: [
      { at: 0, title: "The automated faceless shorts idea" },
      { at: 61, title: "Topics from a spreadsheet" },
      { at: 122, title: "AI scripts and voiceover" },
      { at: 183, title: "Visuals and assembly in n8n" },
      { at: 244, title: "Auto-uploading the short" },
    ],
  },
  // Claude Marketing (3:45)
  agentic_ai_c18: {
    designDurationSeconds: 225,
    chapters: [
      { at: 0, title: "Claude Cowork for marketing" },
      { at: 45, title: "Market and competitor research" },
      { at: 90, title: "Content creation workflows" },
      { at: 135, title: "Campaign reporting" },
      { at: 180, title: "What this changes for marketers" },
    ],
  },
  // Build a RAG Agent (3:37)
  agentic_ai_c19: {
    designDurationSeconds: 217,
    chapters: [
      { at: 0, title: "What a RAG agent is" },
      { at: 43, title: "Preparing your documents" },
      { at: 87, title: "Embeddings and the vector store" },
      { at: 130, title: "Building the agent" },
      { at: 174, title: "Answers grounded in your docs" },
    ],
  },
  // YouTube Automations (5:02)
  agentic_ai_c20: {
    designDurationSeconds: 302,
    chapters: [
      { at: 0, title: "The YouTube automation pipeline" },
      { at: 60, title: "Idea and script generation" },
      { at: 121, title: "Voice and visuals" },
      { at: 181, title: "Editing and assembly" },
      { at: 242, title: "Publishing on autopilot" },
    ],
  },
  // N8N Blogging Automation (4:05)
  agentic_ai_c21: {
    designDurationSeconds: 245,
    chapters: [
      { at: 0, title: "Automating SEO blogs with n8n" },
      { at: 49, title: "Keyword research step" },
      { at: 98, title: "Drafting the article" },
      { at: 147, title: "Images and formatting" },
      { at: 196, title: "Publishing to WordPress" },
    ],
  },
  // N8N MCP Servers (5:16)
  agentic_ai_c22: {
    designDurationSeconds: 316,
    chapters: [
      { at: 0, title: "What MCP servers are" },
      { at: 63, title: "MCP in n8n basics" },
      { at: 126, title: "Connecting your first MCP server" },
      { at: 190, title: "Building an agent with MCP tools" },
      { at: 253, title: "Beginner to pro tips" },
    ],
  },
  // Gmail Automation (2:30)
  agentic_ai_c23: {
    designDurationSeconds: 150,
    chapters: [
      { at: 0, title: "The Gmail labeling problem" },
      { at: 38, title: "Building the classifier workflow" },
      { at: 75, title: "Auto-applying labels" },
      { at: 113, title: "Testing on your inbox" },
    ],
  },
  // N8N Alternatives (3:47)
  agentic_ai_c24: {
    designDurationSeconds: 227,
    chapters: [
      { at: 0, title: "Why rethink n8n in 2026" },
      { at: 45, title: "The shift to text-driven workflows" },
      { at: 91, title: "Alternatives compared" },
      { at: 136, title: "Building the same flow differently" },
      { at: 182, title: "What to learn instead" },
    ],
  },
  // Vibe Coding Masterclass (9:50)
  agentic_ai_c25: {
    designDurationSeconds: 590,
    chapters: [
      { at: 0, title: "Vibe coding with Gemini 3" },
      { at: 98, title: "Setting up the environment" },
      { at: 197, title: "Writing the spec in plain English" },
      { at: 295, title: "Generating the app" },
      { at: 393, title: "Debugging with AI" },
      { at: 492, title: "Deploying the project" },
    ],
  },
  // Agentic Workflow for Businesses (10:16)
  agentic_ai_c26: {
    designDurationSeconds: 616,
    chapters: [
      { at: 0, title: "What agentic workflows are" },
      { at: 103, title: "Mapping business processes" },
      { at: 205, title: "Designing the agents" },
      { at: 308, title: "Connecting tools and data" },
      { at: 411, title: "Human review and guardrails" },
      { at: 513, title: "Rolling out across the business" },
    ],
  },
  // ——— AI Content Automation ———
  // Guide to Faceless YouTube (10:26)
  ai_content_c01: {
    designDurationSeconds: 626,
    chapters: [
      { at: 0, title: "Faceless YouTube in 2026" },
      { at: 104, title: "Choosing your niche" },
      { at: 209, title: "Channel setup and branding" },
      { at: 313, title: "Scripts and AI voiceover" },
      { at: 417, title: "Editing and thumbnails" },
      { at: 522, title: "Uploading, growth, and monetization" },
    ],
  },
  // Understanding YouTube Policy (4:19)
  ai_content_c02: {
    designDurationSeconds: 259,
    chapters: [
      { at: 0, title: "What the new YouTube policy says" },
      { at: 52, title: "Which faceless channels are at risk" },
      { at: 104, title: "Reused and inauthentic content explained" },
      { at: 155, title: "How to stay monetized" },
      { at: 207, title: "Adapting your channel" },
    ],
  },
  // Step by Step YouTube Automation (9:06)
  ai_content_c03: {
    designDurationSeconds: 546,
    chapters: [
      { at: 0, title: "Starting YouTube automation in 2026" },
      { at: 91, title: "Picking a niche" },
      { at: 182, title: "Researching winning videos" },
      { at: 273, title: "Scripting and voiceover" },
      { at: 364, title: "Editing without showing your face" },
      { at: 455, title: "Publishing and growing" },
    ],
  },
  // Faceless YouTube Content (2:54)
  ai_content_c04: {
    designDurationSeconds: 174,
    chapters: [
      { at: 0, title: "One-tool workflow with Genspark AI" },
      { at: 44, title: "Generating the script" },
      { at: 87, title: "Creating the video" },
      { at: 131, title: "Finishing and uploading" },
    ],
  },
  // Viral AI Movie Videos (4:22)
  ai_content_c05: {
    designDurationSeconds: 262,
    chapters: [
      { at: 0, title: "The AI movie channel concept" },
      { at: 52, title: "Writing the story" },
      { at: 105, title: "Generating characters and scenes" },
      { at: 157, title: "Animating and voicing" },
      { at: 210, title: "Editing for virality" },
    ],
  },
  // High RPM Finance Videos (3:49)
  ai_content_c06: {
    designDurationSeconds: 229,
    chapters: [
      { at: 0, title: "Why finance is high RPM" },
      { at: 46, title: "Topic research" },
      { at: 92, title: "Writing the script" },
      { at: 137, title: "Visuals and voiceover" },
      { at: 183, title: "Editing and publishing" },
    ],
  },
  // Viral 3D Animated Videos (5:09)
  ai_content_c07: {
    designDurationSeconds: 309,
    chapters: [
      { at: 0, title: "The viral 3D animation style" },
      { at: 62, title: "Free AI tools you need" },
      { at: 124, title: "Creating 3D characters and scenes" },
      { at: 185, title: "Animating and voicing" },
      { at: 247, title: "Final edit" },
    ],
  },
  // Create AI Influencer (4:14)
  ai_content_c08: {
    designDurationSeconds: 254,
    chapters: [
      { at: 0, title: "The AI influencer opportunity" },
      { at: 51, title: "Designing a consistent character" },
      { at: 102, title: "Generating photos and videos" },
      { at: 152, title: "Building the social presence" },
      { at: 203, title: "Monetizing the influencer" },
    ],
  },
  // Viral AI Documentary Videos (4:31)
  ai_content_c09: {
    designDurationSeconds: 271,
    chapters: [
      { at: 0, title: "The AI documentary format" },
      { at: 54, title: "Research and scripting" },
      { at: 108, title: "Visuals with free tools" },
      { at: 163, title: "Narration and music" },
      { at: 217, title: "Editing the documentary" },
    ],
  },
  // Viral Philosophy Videos (5:16)
  ai_content_c10: {
    designDurationSeconds: 316,
    chapters: [
      { at: 0, title: "The philosophy channel niche" },
      { at: 63, title: "Scripting deep topics" },
      { at: 126, title: "Generating visuals" },
      { at: 190, title: "Voiceover and pacing" },
      { at: 253, title: "Editing and publishing" },
    ],
  },
  // Viral Prehistoric Videos (5:58)
  ai_content_c11: {
    designDurationSeconds: 358,
    chapters: [
      { at: 0, title: "The prehistoric niche" },
      { at: 72, title: "Research and script" },
      { at: 143, title: "Generating creatures and scenes" },
      { at: 215, title: "Animation and narration" },
      { at: 286, title: "Editing for retention" },
    ],
  },
  // Viral AI 3D Documentary Videos (5:21)
  ai_content_c12: {
    designDurationSeconds: 321,
    chapters: [
      { at: 0, title: "Breaking down the 3D documentary channel" },
      { at: 64, title: "Cloning the script style" },
      { at: 128, title: "Creating 3D visuals with AI" },
      { at: 193, title: "Voice and sound design" },
      { at: 257, title: "Assembling the final video" },
    ],
  },
  // Viral Geography Videos (3:45)
  ai_content_c13: {
    designDurationSeconds: 225,
    chapters: [
      { at: 0, title: "Why geography shorts go viral" },
      { at: 45, title: "Finding topics" },
      { at: 90, title: "Maps and visuals with AI" },
      { at: 135, title: "Script and voiceover" },
      { at: 180, title: "Editing the short" },
    ],
  },
  // Universe Documentary Videos (3:47)
  ai_content_c14: {
    designDurationSeconds: 227,
    chapters: [
      { at: 0, title: "The universe documentary niche" },
      { at: 45, title: "Research and scripting" },
      { at: 91, title: "Space visuals with AI" },
      { at: 136, title: "Narration and music" },
      { at: 182, title: "Editing step by step" },
    ],
  },
  // Going Viral (5,000 Videos Studied) (2:46)
  ai_content_c15: {
    designDurationSeconds: 166,
    chapters: [
      { at: 0, title: "What 5,000 faceless videos revealed" },
      { at: 42, title: "Hooks that hold viewers" },
      { at: 83, title: "Packaging: titles and thumbnails" },
      { at: 125, title: "Applying it to your channel" },
    ],
  },
  // 50 Faceless Niches (3:08)
  ai_content_c16: {
    designDurationSeconds: 188,
    chapters: [
      { at: 0, title: "How to judge a faceless niche" },
      { at: 47, title: "Easy niches to start" },
      { at: 94, title: "Niches with high RPM" },
      { at: 141, title: "Picking yours" },
    ],
  },
  // Bulk Shorts with Free AI (2:13)
  ai_content_c17: {
    designDurationSeconds: 133,
    chapters: [
      { at: 0, title: "Bulk shorts with free AI" },
      { at: 33, title: "Setting up the tool" },
      { at: 67, title: "Generating shorts in bulk" },
      { at: 100, title: "Reviewing and uploading" },
    ],
  },
  // Cracking the New Algorithm (2:02)
  ai_content_c18: {
    designDurationSeconds: 122,
    chapters: [
      { at: 0, title: "What 70+ channels revealed" },
      { at: 31, title: "How the new algorithm ranks videos" },
      { at: 61, title: "Patterns that win" },
      { at: 92, title: "Applying the findings" },
    ],
  },
  // Banned Faceless Niches (3:30)
  ai_content_c19: {
    designDurationSeconds: 210,
    chapters: [
      { at: 0, title: "Why niches get banned" },
      { at: 42, title: "Reused content risks" },
      { at: 84, title: "Niches now at risk" },
      { at: 126, title: "Safe alternatives" },
      { at: 168, title: "Protecting your channel" },
    ],
  },
  // Faceless Scripts That Get Views (5:15)
  ai_content_c20: {
    designDurationSeconds: 315,
    chapters: [
      { at: 0, title: "Why scripts drive views" },
      { at: 63, title: "Hooks that grab attention" },
      { at: 126, title: "Story structure and pacing" },
      { at: 189, title: "Retention techniques" },
      { at: 252, title: "Writing your first script" },
    ],
  },
  // Faceless Finance Channel (2:24)
  ai_content_c21: {
    designDurationSeconds: 144,
    chapters: [
      { at: 0, title: "Breaking down Nick Invests" },
      { at: 36, title: "Why the format works" },
      { at: 72, title: "Building your own version" },
      { at: 108, title: "Making it smarter" },
    ],
  },
  // New Shorts Niche (1:56)
  ai_content_c22: {
    designDurationSeconds: 116,
    chapters: [
      { at: 0, title: "The untapped shorts niche" },
      { at: 39, title: "Why it is exploding" },
      { at: 77, title: "How to make these shorts" },
    ],
  },
  // Motion Graphics in Minutes (3:58)
  ai_content_c23: {
    designDurationSeconds: 238,
    chapters: [
      { at: 0, title: "Motion graphics in minutes" },
      { at: 48, title: "Tools you need" },
      { at: 95, title: "Building the animations" },
      { at: 143, title: "Text and transitions" },
      { at: 190, title: "Exporting for YouTube" },
    ],
  },
  // Stickman POV Niche (5:04)
  ai_content_c24: {
    designDurationSeconds: 304,
    chapters: [
      { at: 0, title: "The stickman POV niche" },
      { at: 61, title: "Why it dominates" },
      { at: 122, title: "Writing POV scripts" },
      { at: 182, title: "Creating stickman visuals" },
      { at: 243, title: "Editing and publishing" },
    ],
  },
  // NotebookLM Workflow (3:03)
  ai_content_c25: {
    designDurationSeconds: 183,
    chapters: [
      { at: 0, title: "What NotebookLM does for YouTubers" },
      { at: 46, title: "Loading your sources" },
      { at: 92, title: "Research and script outlines" },
      { at: 137, title: "Turning notes into videos" },
    ],
  },
  // Fern-Style 3D Documentary (2:08)
  ai_content_c26: {
    designDurationSeconds: 128,
    chapters: [
      { at: 0, title: "The Fern 3D documentary style" },
      { at: 32, title: "Research and script" },
      { at: 64, title: "Creating 3D scenes with AI" },
      { at: 96, title: "Final assembly" },
    ],
  },
  // Viral Life Advice Videos (4:32)
  ai_content_c27: {
    designDurationSeconds: 272,
    chapters: [
      { at: 0, title: "The life advice niche" },
      { at: 54, title: "Writing relatable scripts" },
      { at: 109, title: "Visuals with free AI" },
      { at: 163, title: "Voiceover and music" },
      { at: 218, title: "Editing for shares" },
    ],
  },
  // Inspirational Finance Videos (1:30)
  ai_content_c28: {
    designDurationSeconds: 90,
    chapters: [
      { at: 0, title: "Inspirational finance videos" },
      { at: 30, title: "Script and visuals with free AI" },
      { at: 60, title: "Editing and publishing" },
    ],
  },
  // Clone Any Channel (NotebookLM) (2:11)
  ai_content_c29: {
    designDurationSeconds: 131,
    chapters: [
      { at: 0, title: "Clone any channel with NotebookLM" },
      { at: 33, title: "Analyzing the target channel" },
      { at: 66, title: "Recreating the format" },
      { at: 98, title: "Producing your version" },
    ],
  },
};

export const formatDemoChapterTime = formatChapterTime;

export function resolveDemoChapters(plan: string, durationSeconds?: number): DemoChapter[] {
  return scaleChapterTrack(DEMO_CHAPTER_TRACKS[plan.trim()], durationSeconds);
}

export function resolveDemoUrl(plan: string): string | null {
  const key = MODULE_DEMO_OBJECT_KEYS[plan];
  if (!key) return null;
  return publicDemoObjectUrl(key) || null;
}

/**
 * Candidate URLs for a module demo.
 * Only returns real configured paths (no speculative HLS probes — those
 * hammer Cloudflare with failing HEAD requests and worsen connection resets).
 */
export function resolveDemoSources(plan: string): string[] {
  const key = MODULE_DEMO_OBJECT_KEYS[plan];
  if (!key) return [];
  const primary = publicDemoObjectUrl(key);
  return primary ? [primary] : [];
}

export function hasDemo(plan: string): boolean {
  return Boolean(resolveDemoUrl(plan));
}

/** All configured demo object keys (for warm scripts / ops). */
export function allDemoObjectKeys(): string[] {
  return Object.values(MODULE_DEMO_OBJECT_KEYS);
}
