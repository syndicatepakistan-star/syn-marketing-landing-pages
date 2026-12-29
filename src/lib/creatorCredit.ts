/** One creator per sale: our own affiliate link when there is one, otherwise the GRIN link. */
import { affiliateCacheKey, affiliateCheckoutFields, hasAffiliate, withAffiliate } from "@/lib/affiliate";
import { grinCacheKey, grinCheckoutFields, withGrinParams } from "@/lib/grin";

export const creatorCacheKey = () => (hasAffiliate() ? affiliateCacheKey() : grinCacheKey());

export const creatorCheckoutFields = () => (hasAffiliate() ? affiliateCheckoutFields() : grinCheckoutFields());

export const withCreator = (href: string) => (hasAffiliate() ? withAffiliate(href) : withGrinParams(href));
