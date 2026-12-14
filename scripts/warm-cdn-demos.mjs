/**
 * Warm Cloudflare/origin cache for all configured demo URLs.
 *
 * Usage:
 *   node scripts/warm-cdn-demos.mjs
 *
 * Run after deploying new demos, or on a schedule, so first visitors
 * are less likely to hit a cold ERR_CONNECTION_RESET.
 */

const DEMO_CDN_BASE = "https://cdn.the-syndicate.com";

const DIRS = {
  agentic: "Programs Demos/Ai Automation Trailer",
  aiContent: "Programs Demos/Ai Content Automation",
  trading: "Programs Demos/Trading Trailer",
  models: "Programs Demos/11 Business Models Trailer",
  psych: "Programs Demos/11 Business Behaviour Psychology",
};

/** Keep in sync with src/data/demoLinks.ts object keys. */
const OBJECT_KEYS = [
  `${DIRS.agentic}/Build a blog writing agent with n8n_converted.mp4`,
  `${DIRS.agentic}/Build Watsapp Agent In N8N_converted.mp4`,
  `${DIRS.agentic}/Build Apps With secret Claude Code Skill_converted.mp4`,
  `${DIRS.agentic}/Claude Code + Consensus = INSANE $50k+ App Ideas_converted.mp4`,
  `${DIRS.agentic}/Claude and N8N Comparison/index.m3u8`,
  `${DIRS.agentic}/Claude Memory Change/index.m3u8`,
  `${DIRS.agentic}/10 Insane Claude Cowork Automations Nobody Is Talking About-_converted.mp4`,
  `${DIRS.agentic}/Scrap Any Website with N8N_converted.mp4`,
  `${DIRS.agentic}/Set up Google Credentials in n8n in 5 minutes (2025)_converted.mp4`,
  `${DIRS.agentic}/Google Antigravity FULL COURSE 2 HOURS_converted.mp4`,
  `${DIRS.agentic}/37 N8N Tips/index.m3u8`,
  `${DIRS.agentic}/CLAUDE CODE ADVANCED COURSE — 3 HOURS_converted.mp4`,
  `${DIRS.agentic}/CLAUDE CODE FULL COURSE 4 HOURS Build & Sell (2026)_converted.mp4`,
  `${DIRS.agentic}/4 Claude Code Hacks_converted.mp4`,
  `${DIRS.agentic}/12 Ways to Fix Context in Claude Code_converted.mp4`,
  `${DIRS.agentic}/27 Claude Code TIPS_converted.mp4`,
  `${DIRS.agentic}/Automated Faceless (n8n)_converted.mp4`,
  `${DIRS.agentic}/Claude Cowork just changed Marketing Forever_converted.mp4`,
  `${DIRS.agentic}/From Zero to RAG Agent_converted.mp4`,
  `${DIRS.agentic}/Insane Youtube Automation!_converted.mp4`,
  `${DIRS.agentic}/n8n Blogging Automation_ Generate SEO Blogs in Minutes_converted.mp4`,
  `${DIRS.agentic}/n8n Tutorial Build ANYTHING with MCP Servers in n8n (Beginner to Pro)_converted.mp4`,
  `${DIRS.agentic}/Never label gmail emails again_converted.mp4`,
  `${DIRS.agentic}/Stop Learning n8n in 2026.._converted.mp4`,
  `${DIRS.agentic}/VIBE CODING FULL COURSE_ Gemini 3_converted.mp4`,
  `${DIRS.agentic}/Agentic WorkFlow For Buisnesses-2_converted.mp4`,
  `${DIRS.aiContent}/Beginners Guide to Faceless YouTube in 2026 (3 hours)_converted.mp4`,
  `${DIRS.aiContent}/New YouTube Policy ENDS Those Faceless YouTube Channels_converted.mp4`,
  `${DIRS.aiContent}/How to Start YouTube Automation in 2026 (Step By Step) NO FACE _ FREE COURSE_converted.mp4`,
  `${DIRS.aiContent}/How I Build Faceless YouTube Channels Using Just ONE AI Tool (Genspark AI)_converted.mp4`,
  `${DIRS.aiContent}/How I Built a VIRAL AI Movie Channel Using Only AI Tools_converted.mp4`,
  `${DIRS.aiContent}/How I Create Viral High RPM Finance Videos Using AI (Full Blueprint)_converted.mp4`,
  `${DIRS.aiContent}/How I Make VIRAL 3D Animated Videos Using FREE AI Tools (FULL COURSE)_converted.mp4`,
  `${DIRS.aiContent}/How I Built a Viral AI Influencer Like Aitana Lope_converted.mp4`,
  `${DIRS.aiContent}/How I Made a VIRAL AI Documentary Channel Using FREE Tools (FULL COURSE)_converted.mp4`,
  `${DIRS.aiContent}/This Is How I Built a VIRAL Philosophy Channel Using FREE AI Tools (FULL COURSE)_converted.mp4`,
  `${DIRS.aiContent}/How I Used AI to Build a VIRAL Prehistoric Faceless Channel (Full Course)_converted.mp4`,
  `${DIRS.aiContent}/I Cloned a VIRAL 3D Documentary Channel Using AI (Full Course)_converted.mp4`,
  `${DIRS.aiContent}/How I Make VIRAL Geography Shorts Using Only AI (FULL GUIDE)_converted.mp4`,
  `${DIRS.aiContent}/How I Built a Viral Universe Documentary Channel Using Only AI (Step by Step!)_converted.mp4`,
  `${DIRS.aiContent}/I Studied 5,000 Faceless YouTube Videos - Here's How To ACTUALLY Go Viral_converted.mp4`,
  `${DIRS.aiContent}/50 Easy Faceless Niches Explained in 19 Minutes_converted.mp4`,
  `${DIRS.aiContent}/Create 1,000 YouTube Shorts in 13 Minutes Using FREE AI - Free Auto Shorts in Bulk_converted.mp4`,
  `${DIRS.aiContent}/I Studied 70+ Faceless Channels To Crack The NEW Algorithm_converted.mp4`,
  `${DIRS.aiContent}/WARNING- These Faceless YouTube Niches Are Now BANNED_converted.mp4`,
  `${DIRS.aiContent}/How I Write Faceless YouTube Scripts That Get 100s Of Millions Of Views_converted.mp4`,
  `${DIRS.aiContent}/The Smart Way to Build a Faceless Finance Channel (Nick Invests EXPOSED!)_converted.mp4`,
  `${DIRS.aiContent}/I Found a New YouTube Shorts Niche That No One Is Doing Yet (And It's Exploding)_converted.mp4`,
  `${DIRS.aiContent}/How I create Motion Graphics videos in MINUTES wit_converted.mp4`,
  `${DIRS.aiContent}/This Viral Faceless Stickman POV Niche Is Dominating Youtube (Full Guide)_converted.mp4`,
  `${DIRS.aiContent}/The Secret NotebookLM Workflow Every YouTuber Needs!_converted.mp4`,
  `${DIRS.aiContent}/How to create viral 3D documentary  videos using ai(FERN 3D STYLE)_converted.mp4`,
  `${DIRS.aiContent}/How I Make VIRAL Life Advice Videos Using Only FREE AI Tools (FULL COURSE)_converted.mp4`,
  `${DIRS.aiContent}/Create Viral inspirational finance Videos with Fre_converted.mp4`,
  `${DIRS.aiContent}/Clone ANY YouTube Channel With AI (NotebookLM Hack_converted.mp4`,
  `${DIRS.trading}/The Scalpel Protocol Architecting Wealth on the 1-Minute Chart_converted.mp4`,
  `${DIRS.trading}/Starategies_converted.mp4`,
  `${DIRS.trading}/Setups_converted.mp4`,
  `${DIRS.trading}/Secrets_converted.mp4`,
  `${DIRS.models}/N8N AI Automation_converted.mp4`,
  `${DIRS.models}/Youtube AI Automation_converted.mp4`,
  `${DIRS.models}/App Building using Flutter_converted.mp4`,
  `${DIRS.models}/Build a real react app_converted.mp4`,
  `${DIRS.models}/Amazon KDP_converted.mp4`,
  `${DIRS.models}/Building Games Using Unreal Engine_converted.mp4`,
  `${DIRS.models}/Framer Crash Course_converted.mp4`,
  `${DIRS.models}/Canva for Begineers_converted.mp4`,
  `${DIRS.models}/Print On Demand_converted.mp4`,
  `${DIRS.models}/Python Full Course_converted.mp4`,
  `${DIRS.models}/WordPress Blog_converted.mp4`,
  `${DIRS.psych}/5.2 - 9 to 5 Exit_converted.mp4`,
  `${DIRS.psych}/0 to 1M/index.m3u8`,
  `${DIRS.psych}/4.4 - Hustle Hard_converted.mp4`,
  `${DIRS.psych}/6.1 Mastering Consistency_converted.mp4`,
  `${DIRS.psych}/3.2 - Secret to Transformation_converted.mp4`,
  `${DIRS.psych}/4.1 - Compound effect_converted.mp4`,
  `${DIRS.psych}/Micro Business protocol_converted.mp4`,
  `${DIRS.psych}/4.1 Mastering Risk_converted.mp4`,
  `${DIRS.psych}/03  - Businesswar fare_converted.mp4`,
  `${DIRS.psych}/Business Rules_converted.mp4`,
  `${DIRS.psych}/Money Philosophy_converted.mp4`,
];

function toUrl(objectKey) {
  const encoded = objectKey
    .replace(/^\/+/, "")
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
  return `${DEMO_CDN_BASE}/${encoded}`;
}

async function warmOne(url) {
  const started = Date.now();
  try {
    const isHls = /\.m3u8($|\?)/i.test(url);
    const res = await fetch(url, {
      method: "GET",
      headers: isHls ? undefined : { Range: "bytes=0-1048575" },
      redirect: "follow",
    });
    // Drain a little so Cloudflare actually serves/caches.
    if (res.body) {
      const reader = res.body.getReader();
      let bytes = 0;
      while (bytes < 256_000) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value?.byteLength ?? 0;
      }
      try {
        await reader.cancel();
      } catch {
        /* ignore */
      }
    }
    const ms = Date.now() - started;
    const ok = res.ok || res.status === 206;
    console.log(`${ok ? "OK " : "ERR"} ${res.status} ${ms}ms  ${url}`);
    return ok;
  } catch (err) {
    const ms = Date.now() - started;
    console.log(`FAIL ${ms}ms  ${url}  (${err?.message ?? err})`);
    return false;
  }
}

async function main() {
  const urls = OBJECT_KEYS.map(toUrl);
  console.log(`Warming ${urls.length} demo URLs on ${DEMO_CDN_BASE}…\n`);

  let ok = 0;
  // Keep concurrency low so we don't hammer origin.
  const concurrency = 3;
  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const results = await Promise.all(batch.map(warmOne));
    ok += results.filter(Boolean).length;
  }

  console.log(`\nDone: ${ok}/${urls.length} warmed successfully.`);
  if (ok < urls.length) process.exitCode = 1;
}

main();
