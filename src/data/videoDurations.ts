/** Curated watch durations from Frontend-Dashboard programVideoDurations (seconds). */

const S = (hours: number, minutes: number, seconds: number): number =>
  hours * 3600 + minutes * 60 + seconds;

const LEVEL1_DURATION_SECONDS: Record<string, number> = {
  "level1-psych-01": S(1, 4, 19),
  "level1-psych-02": S(0, 59, 7),
  "level1-psych-03": S(1, 7, 15),
  "level1-psych-04": S(1, 10, 46),
  "level1-psych-05": S(0, 32, 29),
  "level1-psych-06": S(1, 31, 1),
  "level1-psych-07": S(1, 14, 29),
  "level1-psych-08": S(0, 54, 21),
  "level1-psych-09": S(1, 19, 10),
  "level1-psych-10": S(1, 48, 18),
  "level1-psych-11": S(0, 36, 20),
  "level1-model-01": S(11, 49, 4),
  "level1-model-02": S(8, 58, 59),
  "level1-model-03": S(9, 25, 11),
  "level1-model-04": S(6, 0, 43),
  "level1-model-05": S(3, 46, 16),
  "level1-model-06": S(3, 32, 10),
  "level1-model-07": S(1, 58, 49),
  "level1-model-08": S(1, 58, 33),
  "level1-model-09": S(2, 46, 29),
  "level1-model-10": S(1, 55, 44),
  "level1-model-11": S(1, 47, 1),
};

const AI_CONTENT_MODULE_SECONDS: Record<string, number> = {
  ai_content_c01: S(3, 4, 52),
  ai_content_c02: S(0, 27, 18),
  ai_content_c03: S(1, 14, 35),
  ai_content_c04: S(0, 19, 19),
  ai_content_c05: S(0, 14, 42),
  ai_content_c06: S(0, 19, 13),
  ai_content_c07: S(0, 35, 18),
  ai_content_c08: S(0, 21, 18),
  ai_content_c09: S(0, 25, 3),
  ai_content_c10: S(0, 33, 10),
  ai_content_c11: S(0, 32, 54),
  ai_content_c12: S(0, 27, 33),
  ai_content_c13: S(0, 18, 11),
  ai_content_c14: S(0, 16, 7),
  ai_content_c15: S(0, 15, 47),
  ai_content_c16: S(0, 18, 46),
  ai_content_c17: S(0, 13, 33),
  ai_content_c18: S(0, 9, 18),
  ai_content_c19: S(0, 14, 6),
  ai_content_c20: S(0, 31, 41),
  ai_content_c21: S(0, 7, 14),
  ai_content_c22: S(0, 7, 32),
  ai_content_c23: S(0, 20, 46),
  ai_content_c24: S(0, 17, 18),
  ai_content_c25: S(0, 14, 2),
  ai_content_c26: S(0, 9, 27),
  ai_content_c27: S(0, 19, 6),
  ai_content_c28: S(0, 7, 48),
  ai_content_c29: S(0, 13, 35),
};

const AGENTIC_MODULE_SECONDS: Record<string, number> = {
  agentic_ai_c01: S(0, 47, 35),
  agentic_ai_c02: S(0, 6, 45),
  agentic_ai_c03: S(0, 34, 14),
  agentic_ai_c04: S(0, 22, 33),
  agentic_ai_c05: S(0, 27, 3),
  agentic_ai_c06: S(0, 23, 4),
  agentic_ai_c07: S(0, 27, 6),
  agentic_ai_c08: S(0, 47, 21),
  agentic_ai_c09: S(0, 4, 55),
  agentic_ai_c10: S(1, 27, 54),
  agentic_ai_c11: S(1, 25, 8),
  agentic_ai_c12: S(2, 38, 35),
  agentic_ai_c13: S(3, 34, 14),
  agentic_ai_c14: S(0, 24, 37),
  agentic_ai_c15: S(0, 14, 25),
  agentic_ai_c16: S(0, 12, 14),
  agentic_ai_c17: S(0, 35, 28),
  agentic_ai_c18: S(0, 23, 6),
  agentic_ai_c19: S(0, 21, 49),
  agentic_ai_c20: S(0, 43, 55),
  agentic_ai_c21: S(0, 18, 9),
  agentic_ai_c22: S(0, 42, 40),
  agentic_ai_c23: S(0, 14, 3),
  agentic_ai_c24: S(0, 18, 21),
  agentic_ai_c25: S(6, 12, 38),
  agentic_ai_c26: S(5, 27, 58),
};

const TRADING_MODULE_TOTAL_SECONDS: Record<string, number> = {
  trading_technical_analysis: S(20, 46, 48),
  trading_scalpel_protocol: S(2, 19, 51),
  trading_master_secrets: S(7, 33, 44),
  trading_master_setups: S(6, 10, 10),
  trading_master_strategies: S(4, 43, 3),
};

/** Lesson counts inside each trading parent module (matches tradingVaultCatalog). */
export const TRADING_MODULE_LESSON_COUNTS: Record<string, number> = {
  trading_scalpel_protocol: 10,
  trading_master_secrets: 17,
  trading_master_setups: 18,
  trading_master_strategies: 8,
};

/** Display video counts for Level 1 programmes (reviewer sheet). */
export const LEVEL1_VIDEO_COUNTS: Record<string, number> = {
  "level1-psych-01": 6,
  "level1-psych-02": 7,
  "level1-psych-03": 6,
  "level1-psych-04": 10,
  "level1-psych-05": 6,
  "level1-psych-06": 7,
  "level1-psych-07": 7,
  "level1-psych-08": 11,
  "level1-psych-09": 9,
  "level1-psych-10": 13,
  "level1-psych-11": 11,
  "level1-model-01": 7,
  "level1-model-02": 13,
  "level1-model-03": 22,
  "level1-model-04": 1,
  "level1-model-05": 1,
  "level1-model-06": 1,
  "level1-model-07": 1,
  "level1-model-08": 1,
  "level1-model-09": 1,
  "level1-model-10": 1,
  "level1-model-11": 1,
};

export const VAULT_PACK_TOTAL_SECONDS: Record<string, number> = {
  ai_content_automation: S(12, 49, 32),
  agentic_ai: S(29, 15, 50),
  trading_technical_analysis: TRADING_MODULE_TOTAL_SECONDS.trading_technical_analysis!,
};

const CURATED_DURATION_SECONDS: Record<string, number> = {
  ...LEVEL1_DURATION_SECONDS,
  ...AI_CONTENT_MODULE_SECONDS,
  ...AGENTIC_MODULE_SECONDS,
  ...TRADING_MODULE_TOTAL_SECONDS,
};

/**
 * Display watch time with round-off when the value is “in between”.
 * ≥1h → nearest hour (`29h` exact, `~29h` when rounded)
 * <1h → nearest minute (`47 min` exact, `~48 min` when rounded)
 */
export function formatDurationSeconds(totalSeconds: number): string {
  if (totalSeconds <= 0) return "0s";

  if (totalSeconds >= 3600) {
    const exactHour = totalSeconds % 3600 === 0;
    const hours = Math.max(1, Math.round(totalSeconds / 3600));
    return exactHour ? `${hours}h` : `~${hours}h`;
  }

  if (totalSeconds >= 60) {
    const exactMinute = totalSeconds % 60 === 0;
    const minutes = Math.max(1, Math.round(totalSeconds / 60));
    return exactMinute ? `${minutes} min` : `~${minutes} min`;
  }

  return `${totalSeconds}s`;
}

/** Pack What You Get digit — rounded hours (matches main-site mid-ticket stats). */
export function roundedWatchHours(totalSeconds: number): { value: string; unit: string } {
  const hours = Math.max(1, Math.round(totalSeconds / 3600));
  return { value: String(hours), unit: "Hrs" };
}

export function lookupCuratedDurationSeconds(planOrSlug: string): number | undefined {
  return CURATED_DURATION_SECONDS[planOrSlug];
}

export function packWatchTimeLabel(packPlan: string): string | undefined {
  const seconds = VAULT_PACK_TOTAL_SECONDS[packPlan];
  if (seconds === undefined) return undefined;
  return formatDurationSeconds(seconds);
}

export type ModuleCardStats = {
  /** Single-lesson vault modules (Agentic / AI Content). */
  videoLength?: string;
  /** Multi-lesson modules (Trading parents / Level 1). */
  lessonCount?: number;
  watchTime?: string;
};

const PACK_ALIAS_STATS: Record<string, { lessonCount: number; packKey: string }> = {
  "agentic-ai": { lessonCount: 26, packKey: "agentic_ai" },
  agentic_ai: { lessonCount: 26, packKey: "agentic_ai" },
  "ai-content-automation": { lessonCount: 29, packKey: "ai_content_automation" },
  ai_content_automation: { lessonCount: 29, packKey: "ai_content_automation" },
  trading: { lessonCount: 53, packKey: "trading_technical_analysis" },
  trading_technical_analysis: { lessonCount: 53, packKey: "trading_technical_analysis" },
  level1_business_psychology: { lessonCount: 11, packKey: "level1_business_psychology" },
  level1_business_models: { lessonCount: 11, packKey: "level1_business_models" },
};

function sumLevel1CategorySeconds(prefix: "level1-psych" | "level1-model"): number {
  return Object.entries(LEVEL1_DURATION_SECONDS)
    .filter(([key]) => key.startsWith(prefix))
    .reduce((acc, [, seconds]) => acc + seconds, 0);
}

export function resolveModuleCardStats(slug: string): ModuleCardStats {
  const packAlias = PACK_ALIAS_STATS[slug];
  if (packAlias) {
    if (packAlias.packKey === "level1_business_psychology") {
      return {
        lessonCount: packAlias.lessonCount,
        watchTime: formatDurationSeconds(sumLevel1CategorySeconds("level1-psych")),
      };
    }
    if (packAlias.packKey === "level1_business_models") {
      return {
        lessonCount: packAlias.lessonCount,
        watchTime: formatDurationSeconds(sumLevel1CategorySeconds("level1-model")),
      };
    }
    const packSeconds = VAULT_PACK_TOTAL_SECONDS[packAlias.packKey];
    return {
      lessonCount: packAlias.lessonCount,
      watchTime: packSeconds !== undefined ? formatDurationSeconds(packSeconds) : undefined,
    };
  }

  const tradingLessons = TRADING_MODULE_LESSON_COUNTS[slug];
  if (tradingLessons != null) {
    const seconds = lookupCuratedDurationSeconds(slug);
    return {
      lessonCount: tradingLessons,
      watchTime: seconds !== undefined ? formatDurationSeconds(seconds) : undefined,
    };
  }

  const level1Videos = LEVEL1_VIDEO_COUNTS[slug];
  if (level1Videos != null) {
    const seconds = lookupCuratedDurationSeconds(slug);
    return {
      lessonCount: level1Videos,
      watchTime: seconds !== undefined ? formatDurationSeconds(seconds) : undefined,
    };
  }

  const seconds = lookupCuratedDurationSeconds(slug);
  if (seconds !== undefined) {
    return { videoLength: formatDurationSeconds(seconds) };
  }

  return {};
}
