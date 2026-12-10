import fs from "fs";

function extract(path, startMark, endMark) {
  const s = fs.readFileSync(path, "utf8");
  const a = s.indexOf(startMark);
  const b = s.indexOf(endMark, a);
  if (a < 0 || b < 0) throw new Error(`fail ${path}`);
  let block = s.slice(a + startMark.length, b);
  block = block.replace(/`;\s*$/, "").replace(/^\s*\n/, "");
  return block;
}

const root = "f:/Subhan/The Syndicate Website";
const agentic = extract(
  `${root}/Frontend-Dashboard/src/data/agenticAiVaultProgramDescriptions.ts`,
  "export const AGENTIC_VAULT_PACK_STRUCTURED_DESCRIPTION = `",
  "export const AGENTIC_AI_PROGRAM_DESCRIPTIONS",
);
const ai = extract(
  `${root}/Frontend-Dashboard/src/data/aiContentVaultProgramDescriptions.ts`,
  "export const AI_CONTENT_VAULT_PACK_STRUCTURED_DESCRIPTION = `",
  "export const AI_CONTENT_PROGRAM_DESCRIPTIONS",
);
const trading = extract(
  `${root}/Frontend-Dashboard/src/data/tradingVaultPackProgramDescriptions.ts`,
  "export const TRADING_VAULT_PACK_STRUCTURED_DESCRIPTION = `",
  "const PACK_DESCRIPTIONS",
);

const money = `Programme Introduction
Money Mastery is The Syndicate's flagship, all-access educational vault—engineered to equip aspiring builders, operators, and independent traders with practical command over modern wealth creation, scalable digital systems, and disciplined execution. Rather than offering fragmented theory, a single enrollment unlocks permanent, unrestricted access to five complete technical and strategic curricula under one roof.

Programme Description
Vault Curriculum Breakdown — one lifetime checkout at $333 (compare $555) unlocks every track below with zero recurring fees, hidden tiers, or ongoing obligations.

Projects You Will Build
Full Agentic AI Pack: 26 structured modules (29 hrs 15 min 50 s) covering end-to-end architecture and deployment of 30 autonomous AI projects ($364 if purchased separately).
Full AI Content Automation Pack: 29 structured modules (12 hrs 49 min 32 s) for automated faceless media production, multi-format scripting, and platform compliance ($406 if purchased separately).
Full Real World Business Models Pack: 11 complete execution blueprints across high-demand digital business models ($825 if purchased separately).
Full Business Behavioural Psychology Programmes Pack: 11 intensive frameworks on founder psychology, operational discipline, risk calibration, and strategic decision-making ($1,089 if purchased separately).
Full Advanced Technical Trading Pack: 53 comprehensive lessons (20 hrs 46 min 48 s) across four specialized modules ($396 if purchased separately).
Platform & Ecosystem Access: Full access to The Syndicate Dashboard, Syndicate Affiliate Programmes, and official Syndicate Certification.

What You Will Learn
130+ Individual Video Lessons across technical automation, content systems, financial markets, and venture building.
11 Business Behavioural Psychology Programmes.
11 Real-World Digital Business Model Blueprints.
26 Core Modules — Agentic AI Engineering & Automation Pack.
29 Core Modules — AI Content Automation & Faceless Media Pack.
53 Lessons — Advanced Candlestick Technical Analysis Pack (4 specialized sub-packs).
Full Access to The Syndicate Learning Dashboard.
Eligibility for Syndicate Affiliate Partner Opportunities.
Official Syndicate Programme Certification.`;

const psych = `Programme Introduction
Business fails when behaviour fails. These 11 programmes install the operator psychology elite operators use under pressure — discipline, risk doctrine, consistency, and capital philosophy matched to real execution.

Programme Description
Eleven Business Behavioural Psychology programmes built for Syndicate operators. Unlock the full psychology stack for $199 (was $1,089 if purchased separately) — or strike a single programme at $99 when you only need one doctrine.

Projects You Will Build
Hustle Hard
Mastering Consistency
Mastering Risk and Uncertainty
Micro Business Protocols
Business Warfare
Syndicate 13 Business Rules
Syndicate Money Philosophy
The 9 to 5 Exit Strategy
The Compound Effect
Zero to One Million
The Secret To Transformation

What You Will Learn
Operator mindset under pressure.
Consistency systems that compound.
Risk, uncertainty, and business warfare framing.
Syndicate money philosophy and business rules.`;

const models = `Programme Introduction
Eleven real-world business model blueprints for building and monetising digital businesses — practical operator systems, not theory lectures.

Programme Description
Unlock the full Real World Business Models vault for $175 (was $824 if purchased separately), or buy individual blueprints at $75 each. Each programme is a complete execution lane you can run from the Syndicate dashboard.

Projects You Will Build
AI content Automation for Businesses
Social Media Content Automation
App Building for Business (Vibe Coding)
The Custom App Blueprint for Business
eBook Business Blueprint (Monetize Your Knowledge)
The Gaming Business Blueprint (Build, Launch, and Sell)
Rapid Web Building For Business (Vibe Coding)
Graphics Design for Business (Graphics That Convert to Sales)
The Zero-Inventory Clothing Business Blueprint
Basics Python for Small Business
The Profitable Blogging Blueprint

What You Will Learn
AI and social content automation for businesses.
App and web building with vibe-coding workflows.
eBook, gaming, graphics, clothing, Python, and blogging models.`;

function escapeTemplate(t) {
  return t.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

const out = `${root}/Landing Pages of Marketing/src/data/packFullDescriptions.ts`;
const content = `/** Full pack structured descriptions for hero See more / See less. */
export const PACK_FULL_DESCRIPTIONS: Record<string, string> = {
  bundle: \`${escapeTemplate(money)}\`,
  agentic_ai: \`${escapeTemplate(agentic)}\`,
  ai_content_automation: \`${escapeTemplate(ai)}\`,
  trading_technical_analysis: \`${escapeTemplate(trading)}\`,
  level1_business_psychology: \`${escapeTemplate(psych)}\`,
  level1_business_models: \`${escapeTemplate(models)}\`,
};

export function packFullDescription(plan: string, fallback: string): string {
  return PACK_FULL_DESCRIPTIONS[plan] || fallback;
}
`;

fs.writeFileSync(out, content);
console.log("wrote", out, "bytes", fs.statSync(out).size);
