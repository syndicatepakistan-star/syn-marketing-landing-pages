import fs from "fs";

const s = fs.readFileSync(
  "f:/Subhan/The Syndicate Website/Landing Pages of Marketing/src/data/packFullDescriptions.ts",
  "utf8",
);
const plans = [
  "bundle",
  "agentic_ai",
  "ai_content_automation",
  "trading_technical_analysis",
  "level1_business_psychology",
  "level1_business_models",
];
for (const plan of plans) {
  const start = s.indexOf(`${plan}: \``);
  const end = s.indexOf("`,", start);
  const body = s.slice(start, end);
  const heads = [
    "Programme Introduction",
    "Programme Description",
    "Projects You Will Build",
    "What You Will Learn",
  ].filter((h) => body.includes(h));
  console.log(plan, "len", body.length, "heads", heads.length, heads.join("|"));
}
