/**
 * Copy for the short AI Content page. Every figure comes from `aiContentAutomation.ts`.
 * No income claims, reviews or "was" prices here unless there is a record behind them.
 */

export const FOCUS_PROMISE = {
  headline: "Make faceless YouTube videos with AI",
  sub: "29 step-by-step lessons take you from picking a niche to a finished video. No camera and no editing experience needed.",
};

/** Lesson preview on the first screen. `startAt` is the second the clip opens on, after the logo intro. */
export const FOCUS_CLIP = {
  slug: "ai_content_c23",
  startAt: 9,
  label: "Watch a lesson preview",
};

/** All 29 lessons in the order a beginner needs them, by position in the pack (1 = first). */
export const FOCUS_STAGES = [
  { title: "Start your channel", lessons: [1, 3, 16, 22] },
  { title: "Stay within YouTube's rules", lessons: [2, 19] },
  { title: "Write scripts people finish", lessons: [20, 15, 18] },
  { title: "Produce faster with AI", lessons: [4, 17, 25, 29, 23] },
  { title: "Make 15 video styles", lessons: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 21, 24, 26, 27, 28] },
] as const;

/** Shown first in the projects list; the rest open on request. */
export const FOCUS_PROJECTS = [
  "First Automated Channel Foundation",
  "Bulk Short-Form Video Machine",
  "Cinematic AI Short Film",
  "Animated Motion-Graphics Explainer",
  "3D Investigative Documentary (FERN Style)",
  "Pre-Publish Channel Safety Audit Checklist",
] as const;

export const FOCUS_REFUND = [
  "Use the course and don't get results? You get a 100% refund, processed within 48 hours, or a free replacement programme. You choose.",
  "Claim within 30 days of buying.",
  "A free audit call with our founder if you claim the guarantee.",
  "One payment. No subscription and no hidden costs.",
] as const;

export const FOCUS_QUESTIONS = [
  {
    q: "Do I have to show my face?",
    a: "No. The lessons use AI visuals and AI voiceovers, so you never need to appear on camera.",
  },
  {
    q: "I have never edited a video. Is this for me?",
    a: "Yes. The first lesson is a three-hour beginner's guide that covers your niche, channel setup, script, voiceover, editing and upload.",
  },
  {
    q: "Is it a subscription?",
    a: "No. You pay $150 once and keep lifetime access to all 29 lessons.",
  },
  {
    q: "Do I need to pay for AI tools?",
    a: "The pack is the training. The tools belong to other companies, so any paid plan you choose with them is separate. Several lessons use free tools.",
  },
  {
    q: "Will I make money from this?",
    a: "We can't promise that. The pack teaches you to produce and publish videos. Results depend on your work, your niche and YouTube.",
  },
  {
    q: "Can I buy just one lesson?",
    a: "Yes. Each lesson is $14. Open any lesson in the list above to buy it by itself.",
  },
] as const;
