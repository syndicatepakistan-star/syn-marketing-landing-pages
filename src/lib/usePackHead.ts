import { useEffect } from "react";
import type { LandingPack } from "@/data/packTypes";
import { packSeo } from "@/lib/packSeo";

function setMeta(selector: string, attr: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Browser tab + share tags. Each landing used to inherit the AI Content title from index.html. */
export function usePackHead(pack: LandingPack) {
  useEffect(() => {
    const seo = packSeo(pack);
    document.title = seo.title;
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[name="twitter:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", seo.url);
    setMeta('link[rel="canonical"]', "href", seo.url);
  }, [pack]);
}
