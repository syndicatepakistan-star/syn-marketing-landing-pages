/**
 * AI Content Automation landing story — composes pack facts + shared email archive.
 */
import {
  AI_CONTENT_CHAPTERS,
  AI_CONTENT_LONG_STORY,
} from "@/content/syndicateEmailArchive";

/** @deprecated Prefer AI_CONTENT_CHAPTERS / AI_CONTENT_LONG_STORY from syndicateEmailArchive */
export const STORY_CHAPTERS = AI_CONTENT_CHAPTERS;

/** @deprecated Prefer AI_CONTENT_LONG_STORY from syndicateEmailArchive */
export const STORY_FROM_EMAILS = AI_CONTENT_LONG_STORY;

export const STORY_SOCIAL_PROOF = {
  rating: "4.9",
  reviewsLabel: "operator reviews",
  servingsLabel: "29 protocols · 13+ hrs of war-room training",
};

export const STORY_CREDIBILITY = {
  eyebrow: "Operators' Choice",
  line: "Built for faceless creators who want pipelines — not another motivation video.",
};

export const STORY_BENEFIT_PILLS = [
  "Complete daily publishing system — Shorts today, documentaries tomorrow",
  "No-face YouTube automation that survives policy shifts",
  "Replaces scattered $1,000+ course stacks with one vault",
  "Lifetime unlock · own every protocol",
] as const;

export const STORY_FOCUS_LANES = [
  {
    id: "automation",
    title: "YouTube Automation",
    blurb: "Channel setup, policy-safe niches, bulk Shorts machines.",
    modules: ["Guide to Faceless Youtube", "Step by Step Youtube Automation", "Creating Bulk Shorts"],
  },
  {
    id: "viral",
    title: "Viral Formats",
    blurb: "AI movies, 3D stories, stickman POV, motion graphics.",
    modules: ["Viral AI Movie Videos", "Viral 3D Animated Videos", "Viral Stickman Videos"],
  },
  {
    id: "finance",
    title: "High-RPM Finance",
    blurb: "Finance channels, scripts, and inspirational money content.",
    modules: ["High RPM Finance Videos", "Faceless Finance Content", "Viral Inspirational Videos"],
  },
  {
    id: "docs",
    title: "Documentary Engines",
    blurb: "Philosophy, prehistoric, geography, FERN 3D documentaries.",
    modules: ["Viral AI Documentary Videos", "Viral Philosophy Videos", "Viral 3D FERN Videos"],
  },
] as const;

export const STORY_TRUST_CARDS = [
  {
    title: "Policy-aware playbooks",
    body: "Includes the new YouTube policy reality check — so your faceless stack does not get nuked overnight.",
  },
  {
    title: "Real project builds",
    body: "28 projects you actually ship: bulk Shorts, AI movies, finance videos, stickman, maps, and more.",
  },
  {
    title: "One checkout, lifetime",
    body: "Unlock the full vault once — or strike a single module à la carte when you only need one protocol.",
  },
] as const;

/**
 * 2×2 sticky-left tiles.
 * Tile 1 = vault stats (price / videos / projects / training).
 * Tiles 2–4 = guarantee icons + copy.
 */
export const STORY_LEFT_GUARANTEE_TILES = [
  {
    id: "founder-audit",
    icon: "/assets/icons/founder-audit.png",
    title: "Founder's Audit",
    body: "A private call directly with our Founder to examine exactly what went wrong.",
  },
  {
    id: "full-refund",
    icon: "/assets/icons/full-refund.png",
    title: "Full Refund or Replacement",
    body: "A 100% refund processed within 48 hours, OR a free replacement program of your choice.",
  },
  {
    id: "no-hidden",
    icon: "/assets/icons/no-hidden-cost.png",
    title: "No Hidden Cost, No Hidden Obligations",
    body: "No strings attached. What you unlock is what you own.",
  },
] as const;

export const STORY_REASSURANCE = [
  "Lifetime access on full pack",
  "Modules available à la carte",
  "Own every protocol you unlock",
] as const;
