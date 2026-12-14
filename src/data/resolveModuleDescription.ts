/**
 * Resolve the same curated module details copy used on the-syndicate.com.
 * Vendored from Frontend-Dashboard into `src/data/vaultDescriptions` so
 * production builds do not depend on a sibling Frontend-Dashboard checkout.
 */
import { curatedAgenticAiDescription } from "@/data/vaultDescriptions/agenticAiVaultProgramDescriptions";
import { curatedAiContentDescription } from "@/data/vaultDescriptions/aiContentVaultProgramDescriptions";
import { curatedBusinessModelDescription } from "@/data/vaultDescriptions/businessModelProgramDescriptions";
import { curatedBusinessPsychologyDescription } from "@/data/vaultDescriptions/businessPsychologyProgramDescriptions";
import { curatedTradingScalpelDescription } from "@/data/vaultDescriptions/tradingScalpelProgramDescriptions";
import { curatedTradingSecretsDescription } from "@/data/vaultDescriptions/tradingSecretsProgramDescriptions";
import { curatedTradingSetupsDescription } from "@/data/vaultDescriptions/tradingSetupsProgramDescriptions";
import { curatedTradingStrategiesDescription } from "@/data/vaultDescriptions/tradingStrategiesProgramDescriptions";
import { extractProgrammeIntroductionTeaser } from "@/lib/structuredDescription";

function canonicalizeSlug(raw: string): string {
  const v = raw.trim().toLowerCase();
  const level1 = v.match(/^level1[_-](psych|model)[_-](\d{2})$/);
  if (level1) return `level1-${level1[1]}-${level1[2]}`;
  return v;
}

export function resolveModuleDetailDescription(slug: string, title: string): string | undefined {
  const key = canonicalizeSlug(slug);
  return (
    curatedBusinessModelDescription(key, title) ??
    curatedBusinessPsychologyDescription(key, title) ??
    curatedAiContentDescription(key, title) ??
    curatedAgenticAiDescription(key, title) ??
    curatedTradingScalpelDescription(key, title) ??
    curatedTradingStrategiesDescription(key, title) ??
    curatedTradingSetupsDescription(key, title) ??
    curatedTradingSecretsDescription(key, title)
  );
}

export function resolveModuleTeaser(slug: string, title: string, fallback: string): string {
  const detail = resolveModuleDetailDescription(slug, title);
  if (!detail) return fallback;
  return extractProgrammeIntroductionTeaser(detail) || fallback;
}
