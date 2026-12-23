import { LANDING_ORIGIN, PACK_PATHS } from "@/data/packPaths";
import type { LandingPack } from "@/data/packTypes";
import { heroImageSources } from "@/lib/heroImage";

const MAX_DESCRIPTION = 160;

/** Cuts at a word boundary, so search results never end in half a word. */
function shorten(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const cut = text.slice(0, MAX_DESCRIPTION - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:—-]+$/, "")}…`;
}

/** Search and link-preview tags of a pack page: used at build time and in the browser. */
export function packSeo(pack: LandingPack) {
  const hero = heroImageSources(pack.heroImage);
  return {
    title: `${pack.title} — The Syndicate`,
    description: shorten(pack.teaser),
    url: `${LANDING_ORIGIN}${PACK_PATHS[pack.plan] ?? "/"}`,
    image: `${LANDING_ORIGIN}${hero.jpg}`,
    heroPreload: hero.thumb,
  };
}
