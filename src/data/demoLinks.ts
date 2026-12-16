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

export type DemoChapter = {
  at: number;
  title: string;
};

type DemoChapterTrack = {
  designDurationSeconds: number;
  chapters: readonly DemoChapter[];
};

/** Topic chapters for public demos — mirrored from Frontend-Dashboard packDemoLinks. */
const DEMO_CHAPTER_TRACKS: Readonly<Record<string, DemoChapterTrack>> = {
  "level1-psych-03": {
    designDurationSeconds: 10 * 60,
    chapters: [
      { at: 0, title: "Hook — why blind hustle fails" },
      { at: 90, title: "The real cost of grinding" },
      { at: 210, title: "Systems over raw effort" },
      { at: 330, title: "Energy, focus, and consistency" },
      { at: 450, title: "Building leverage" },
      { at: 540, title: "Close — what unlocking gives you" },
    ],
  },
};

export function formatDemoChapterTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function resolveDemoChapters(plan: string, durationSeconds?: number): DemoChapter[] {
  const track = DEMO_CHAPTER_TRACKS[plan.trim()];
  if (!track?.chapters.length) return [];
  const design = Math.max(1, track.designDurationSeconds);
  const actual =
    typeof durationSeconds === "number" && Number.isFinite(durationSeconds) && durationSeconds > 1
      ? durationSeconds
      : design;
  const ratio = actual / design;
  const scaled = track.chapters.map((chapter) => ({
    at: Math.max(0, Math.floor(chapter.at * ratio)),
    title: chapter.title,
  }));
  const usable = scaled.filter((chapter, index) => index === 0 || chapter.at < actual - 0.75);
  const seen = new Set<number>();
  return usable.filter((chapter) => {
    if (seen.has(chapter.at)) return false;
    seen.add(chapter.at);
    return true;
  });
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
