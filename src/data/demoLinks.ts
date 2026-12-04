/** Public demo CDN (same as Frontend-Dashboard packDemoLinks). */
export const DEMO_CDN_BASE = "https://cdn.the-syndicate.com";
export const AI_CONTENT_TRAILER_DIR = "Programs Demos/Ai Content Automation";

const MODULE_DEMO_OBJECT_KEYS: Record<string, string> = {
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

export function resolveDemoUrl(plan: string): string | null {
  const key = MODULE_DEMO_OBJECT_KEYS[plan];
  if (!key) return null;
  return publicDemoObjectUrl(key) || null;
}

export function hasDemo(plan: string): boolean {
  return Boolean(resolveDemoUrl(plan));
}
