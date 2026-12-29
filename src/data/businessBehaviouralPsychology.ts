import { buildModules, syndicateUnlockUrl, type LandingPack } from "@/data/packTypes";
import { PSYCHOLOGY_ALL_PROGRAMMES } from "@/data/packProjects";

/** Public /programs psychology column order. */
const PSYCHOLOGY_MODULES = [
  { title: "Hustle Hard", slug: "level1-psych-03", image: "hustle.jpg" },
  { title: "Mastering Consistency", slug: "level1-psych-04", image: "consistency.jpg" },
  { title: "Mastering Risk and Uncertainty", slug: "level1-psych-08", image: "uncertainty.jpg" },
  { title: "Micro Business Protocols", slug: "level1-psych-07", image: "micro business.jpg" },
  { title: "Business Warfare", slug: "level1-psych-09", image: "warfare.jpg" },
  { title: "Syndicate 13 Business Rules", slug: "level1-psych-10", image: "13rules.jpg" },
  { title: "Syndicate Money Philosophy", slug: "level1-psych-11", image: "money-philosophy.jpg" },
  { title: "The 9 to 5 Exit Strategy", slug: "level1-psych-01", image: "9-5.jpg" },
  { title: "The Compound Effect", slug: "level1-psych-06", image: "compound effect.jpg" },
  { title: "Zero to One Million", slug: "level1-psych-02", image: "0 to 1M.jpg" },
  { title: "The Secret To Transformation", slug: "level1-psych-05", image: "secret.jpg" },
] as const;

export const BUSINESS_BEHAVIOURAL_PSYCHOLOGY_PACK: LandingPack = {
  plan: "level1_business_psychology",
  title: "Business Behavioural Psychology",
  titleLines: ["Business", "Behavioural", "Psychology"],
  brand: "The Syndicate",
  heroImage: "/assets/offers/business-behavioural-psychology-neon.webp",
  checkoutUrl: syndicateUnlockUrl("level1_business_psychology", "199"),
  programsUrl: "https://the-syndicate.com/programs",
  displayPrice: "$199",
  comparePrice: "$1,089",
  modulePrice: "$99",
  moduleCompare: "$134",
  billingLabel: "/lifetime",
  openLabel: "Unlock All Psychology",
  detailsLabel: "View All Programmes",
  projectsHeading: "OPERATOR MINDSETS YOU WILL INSTALL",
  stats: [
    { value: "11", unit: "Programmes", label: "Behaviour Stack", tone: "gold" },
    { value: "93", unit: "Videos", label: "No. of Videos", tone: "green" },
    { value: "$199", unit: "", label: "Unlock All", tone: "pink" },
    { value: "1", unit: "Payment", label: "Lifetime Access", tone: "violet" },
  ],
  includedLine: "11 programmes included",
  promise: {
    line: "Build the discipline to start, stay consistent and handle risk",
    detail: "11 programmes in 93 video lessons on habits, money and decisions.",
  },
  teaser:
    "Business fails when behaviour fails. These 11 programmes install the operator psychology elite operators use under pressure — discipline, risk doctrine, consistency, and capital philosophy matched to real execution.",
  detailDescription:
    "Eleven Business Behavioural Psychology programmes built for Syndicate operators — discipline, risk doctrine, consistency, and capital philosophy matched to real execution.",
  buildHighlights: PSYCHOLOGY_ALL_PROGRAMMES,
  modules: buildModules({
    seeds: PSYCHOLOGY_MODULES.map((m) => ({
      title: m.title,
      slug: m.slug,
      image: `/assets/modules/business-behavioural-psychology/${m.image}`,
    })),
    unitPrice: "$99",
    comparePrice: "$134",
    teaserSuffix:
      "a Business Behavioural Psychology programme. Unlock alone or take the full stack.",
  }),
};
