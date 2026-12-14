/** Success-story avatars in the sticky-hero purchase stack. */
export type SuccessStory = {
  id: string;
  name: string;
  role: string;
  program: string;
  price: string;
  src: string;
  alt: string;
  paragraphs: readonly string[];
};

export const SUCCESS_STORIES: readonly SuccessStory[] = [
  {
    id: "marcus",
    name: "Marcus",
    role: "Syndicate Member",
    program: "A.I Content Automation",
    price: "$75",
    src: "/assets/trusted/operator-01.webp",
    alt: "Marcus — Syndicate Member",
    paragraphs: [
      "Marcus worked the front desk at a gym, answering the exact same questions about closing times and membership fees all day long.",
      'His Diagnosis Report confirmed he\'s a "Systems Builder"—he naturally thinks about how to automate repetitive tasks.',
      "He grabbed our AI Automation program to replace himself with technology.",
      "On his first attempt, the AI bot hallucinated and promised a caller a free month.",
      "His boss threatened to fire him.",
      "Instead of panicking, Marcus used his system-building mindset to strictly lock down the AI’s instructions.",
      "The bot now handles 80% of the gym's inbound messages.",
      "His boss pays him $1,000 a month to maintain it, and Marcus just leased the exact same bot to a local chiropractor.",
    ],
  },
  {
    id: "simon",
    name: "Simon",
    role: "Syndicate Member",
    program: "eBook Business Blueprint (Monetize Your Knowledge)",
    price: "$75",
    src: "/assets/trusted/operator-02.webp",
    alt: "Simon — Syndicate Member",
    paragraphs: [
      "Simon hates social media, hates high-pressure sales, and refuses to show his face online.",
      "His Diagnosis Report revealed his strength is quiet research and digital publishing.",
      "He took the eBook Business Blueprint (Monetize Your Knowledge) programme and spent his first month throwing together generic lined notebooks and basic fitness logs.",
      "He uploaded 15 of them and got literally zero sales because that market is completely flooded.",
      "Realizing he couldn't just guess, he used our keyword modules to find exactly what functional tools people were actually searching for.",
      "He designed a highly specific tax and mileage tracker for freelance delivery drivers.",
      "When he tried to upload it, Amazon rejected his PDF twice because his page margins bled off the edge.",
      "He fixed the formatting errors, republished it, and now clears $1,500 a month passively because his book solves a specific, low-competition problem—all without him ever speaking to a single buyer.",
    ],
  },
  {
    id: "james",
    name: "James",
    role: "Syndicate Member",
    program: "App Building for Business (Vibe Coding)",
    price: "$75",
    src: "/assets/trusted/operator-03.webp",
    alt: "James — Syndicate Member",
    paragraphs: [
      "James naturally sees how mobile apps can solve everyday problems.",
      "He noticed his uncle's security firm was losing paper timesheets, but local agencies quoted $15,000 to build a basic clock-in app.",
      "Using his natural builder instincts, James took the App Building for Business (Vibe Coding) to make it himself.",
      "He hit a wall when Apple rejected his app from the App Store because he forgot to include a privacy policy URL.",
      "He spent three frustrating days figuring out how to host a basic text file online.",
      "He finally got it approved.",
      "He recently sold the source code to a competing security firm for a $25,000 flat fee.",
    ],
  },
  {
    id: "elias",
    name: "Elias",
    role: "Syndicate Member",
    program: "Rapid Non-code Web Building (For Business)",
    price: "$75",
    src: "/assets/trusted/operator-04.webp",
    alt: "Elias — Syndicate Member",
    paragraphs: [
      "Elias is a brilliant graphic designer, but he lacks the patience for typing out complex website HTML.",
      "He needs to see what he is building instantly.",
      "He pitched a local roofer to rebuild his broken 2000s website using our Rapid Non-code Web Building (For Business) programme to build it visually.",
      "He struggled for three days because the mobile version kept failing—every time he checked it on his phone, the text bled off the screen.",
      "He swallowed his pride, re-watched the formatting module, and fixed his visual grids.",
      "He charged a flat $800, completely bypassing the need to write raw code.",
    ],
  },
  {
    id: "ryan",
    name: "Ryan",
    role: "Syndicate Member",
    program: "The Zero-Inventory Clothing Business Blueprint",
    price: "$75",
    src: "/assets/trusted/operator-05.webp",
    alt: "Ryan — Syndicate Member",
    paragraphs: [
      "Ryan was a broke college student who loved fashion and spotting trends, but he was terrified of losing money on inventory.",
      "He picked the Zero-Inventory clothing business blueprint because it costs zero dollars to test clothing ideas.",
      "His first 20 shirt designs were generic hustle quotes.",
      "Nobody bought them.",
      "Leaning into his trend-spotting strength, he put a highly specific inside joke for night-shift ER nurses on a coffee mug and a hoodie.",
      "He sold 30 of them in a week and pocketed $300 profit.",
      "No garage full of unsold inventory, no ad spend, just pure margin.",
    ],
  },
] as const;

/** @deprecated Use SUCCESS_STORIES */
export type TrustedOperator = Pick<SuccessStory, "src" | "alt">;
export const TRUSTED_OPERATORS = SUCCESS_STORIES;
