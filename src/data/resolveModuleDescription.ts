/**
 * Resolve the same curated module details copy used on the-syndicate.com.
 * Imports Frontend-Dashboard description modules via the `@dashboard` alias.
 */
import { curatedAgenticAiDescription } from "@dashboard/data/agenticAiVaultProgramDescriptions";
import { curatedAiContentDescription } from "@dashboard/data/aiContentVaultProgramDescriptions";
import { curatedBusinessModelDescription } from "@dashboard/data/businessModelProgramDescriptions";
import { curatedBusinessPsychologyDescription } from "@dashboard/data/businessPsychologyProgramDescriptions";
import { curatedTradingScalpelDescription } from "@dashboard/data/tradingScalpelProgramDescriptions";
import { curatedTradingSecretsDescription } from "@dashboard/data/tradingSecretsProgramDescriptions";
import { curatedTradingSetupsDescription } from "@dashboard/data/tradingSetupsProgramDescriptions";
import { curatedTradingStrategiesDescription } from "@dashboard/data/tradingStrategiesProgramDescriptions";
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
