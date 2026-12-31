import { AI_CONTENT_PACK } from "@/data/aiContentAutomation";
import { MONEY_MASTERY_PACK, MONEY_MASTERY_VIDEO_COUNT } from "@/data/moneyMastery";
import { AGENTIC_AI_PACK } from "@/data/agenticAi";
import { TRADING_PACK } from "@/data/trading";
import { BUSINESS_BEHAVIOURAL_PSYCHOLOGY_PACK } from "@/data/businessBehaviouralPsychology";
import { BUSINESS_MODELS_PACK } from "@/data/businessModels";
import type { LandingPack, PackStory } from "@/data/packTypes";

export const ALL_PACKS = [
  AI_CONTENT_PACK,
  MONEY_MASTERY_PACK,
  AGENTIC_AI_PACK,
  TRADING_PACK,
  BUSINESS_BEHAVIOURAL_PSYCHOLOGY_PACK,
  BUSINESS_MODELS_PACK,
] as const;

export const PACK_BY_PLAN: Record<string, LandingPack> = Object.fromEntries(
  ALL_PACKS.map((p) => [p.plan, p]),
);

/** Default story chrome — override per pack when needed. */
export function storyForPack(pack: LandingPack): PackStory {
  const videoStat = pack.stats[0];
  const isBundle = pack.plan === "bundle";
  const isLevel1 =
    pack.plan === "level1_business_psychology" || pack.plan === "level1_business_models";

  return {
    socialProof: {
      rating: "4.9",
      reviewsLabel: "operator reviews",
      servingsLabel: isBundle
        ? `${MONEY_MASTERY_VIDEO_COUNT} Videos · lifetime vault`
        : `${videoStat?.value ?? ""}${videoStat?.unit ? ` ${videoStat.unit}` : ""} · lifetime vault`,
    },
    credibility: {
      eyebrow: "Operators' Choice",
      line: `Built for Syndicate operators who want ${pack.title} systems — not motivation fluff.`,
    },
    benefitPills: isBundle
      ? [
          `${MONEY_MASTERY_VIDEO_COUNT} lessons across 5 vaults`,
          "Lifetime unlock · one checkout",
          "Dashboard + affiliate + certification",
          "Matched to real operator execution — not guru theater",
        ]
      : [
          `${pack.modules.length} ${isLevel1 ? "programmes" : "protocols"} in one vault`,
          "Lifetime unlock · one checkout",
          isLevel1
            ? "Unlock all or buy a single programme"
            : "Unlock individual modules when you only need one",
          "Matched to real operator execution — not guru theater",
        ],
    trustCards: [
      {
        title: "Bulletproof guarantee posture",
        body: "Founder audit path, refund or replacement if you use it and get no results, claimed within 30 days — same Syndicate honor stack.",
      },
      {
        title: "Real builds, not theory",
        body: pack.detailDescription.slice(0, 160) + (pack.detailDescription.length > 160 ? "…" : ""),
      },
      {
        title: "Own what you unlock",
        body: "Your income stays yours even if The Syndicate disappeared tomorrow — you own the operating system.",
      },
    ],
    reassurance: isBundle
      ? [
          "Lifetime access to every included vault",
          "One price — no recurring fees",
          "Own every protocol you unlock",
        ]
      : [
          "Lifetime access on full pack",
          isLevel1 ? "Programmes available individually" : "Modules available individually",
          "Own every protocol you unlock",
        ],
  };
}

export {
  AI_CONTENT_PACK,
  MONEY_MASTERY_PACK,
  AGENTIC_AI_PACK,
  TRADING_PACK,
  BUSINESS_BEHAVIOURAL_PSYCHOLOGY_PACK,
  BUSINESS_MODELS_PACK,
};
