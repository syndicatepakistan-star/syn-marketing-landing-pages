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
    id: "chris",
    name: "Chris",
    role: "Syndicate Member",
    program: "A.I Content Automation Pack",
    price: "$150",
    src: "/assets/success-stories/chris.webp",
    alt: "Chris — Syndicate Member",
    paragraphs: [
      'Chris loved the idea of building an audience and making YouTube ad revenue, but he has absolutely no desire to be an "influencer" or point a camera at his face.',
      "His Diagnosis confirmed he's a Content Creator who thrives behind the scenes but desperately needs leverage.",
      "He grabbed the A.I Content Automation Pack to build a faceless YouTube channel about the HipHop Music Industry.",
      "His first three videos were a complete disaster.",
      "He let the AI write the scripts with zero human direction, the voiceover sounded like a cheap robot, and viewers clicked off after just 8 seconds.",
      "Instead of quitting, he used our editing frameworks to fix his visual hooks and tweaked the AI prompts to make the scripts sound naturally conversational.",
      "It took three months of grinding out videos before a video about Drake finally caught the algorithm.",
      "He now pulls in $1,500 a month in YouTube ad revenue, owning a digital media asset that runs 24/7.",
    ],
  },
  {
    id: "dan",
    name: "Dan",
    role: "Syndicate Member",
    program: "A.I Automation for Businesses",
    price: "$75",
    src: "/assets/success-stories/dan.webp",
    alt: "Dan — Syndicate Member",
    paragraphs: [
      "Dan hangs drywall 50 hours a week.",
      "He doesn't have the time to sit at a keyboard for hours, but he loves figuring out how to make software do the work for him.",
      "He took our N8N programme to build a missed-call text-back system for a local plumber.",
      "During testing, he linked the software wrong.",
      "The system texted the plumber's leads the wrong information.",
      "It was an embarrassing failure.",
      "Dan sat down, fixed the broken links, and tested it again.",
      "The plumber now stops missing leads, and Dan collects a $300 monthly retainer for a workflow that runs quietly in the background while he is at his day job.",
    ],
  },
  {
    id: "micheal",
    name: "Micheal",
    role: "Syndicate Member",
    program: "Trading Advanced Technical Analysis",
    price: "$150",
    src: "/assets/success-stories/micheal.webp",
    alt: "Micheal — Syndicate Member",
    paragraphs: [
      "Micheal doesn't want to deal with clients or build websites; he wants to multiply his capital directly.",
      "His Diagnosis confirmed he is a Risk Taker who thrives under pressure.",
      "He grabbed our Technical Analysis Pack to master trading.",
      "At first, he ignored our rules, revenge-traded a 1-minute chart during a news event, and lost $400 in ten seconds.",
      "He stepped back, removed his emotions, and started strictly following our \"Confirmation & Failure\" strategies.",
      "By trading pure chart logic instead of his emotions, he built a disciplined daily system that returns profit.",
    ],
  },
  {
    id: "darren",
    name: "Darren",
    role: "Syndicate Member",
    program: "The Gaming Business Blueprint (Build, Launch, and Sell)",
    price: "$75",
    src: "/assets/success-stories/darren.webp",
    alt: "Darren — Syndicate Member",
    paragraphs: [
      "Darren is a gamer who wanted to make money from his passion.",
      "The reality check hit hard when he realized building a massive video game takes a 5-year commitment.",
      "His Diagnosis told him to focus on selling small tools to other gamers instead.",
      "Pivoting to our the Gaming Business Blueprint, he built a 3D flashlight tool with realistic shadows.",
      "The first version he uploaded crashed other people's projects because his code was sloppy.",
      "He read the angry reviews, cleaned up the code, and republished it.",
      "He now gets about 100 to 150 downloads a month from other game developers who just want to save time. It pays his utility bill passively.",
    ],
  },
  {
    id: "tom",
    name: "Tom",
    role: "Syndicate Member",
    program: "Basics Python for Small Business",
    price: "$75",
    src: "/assets/success-stories/tom.webp",
    alt: "Tom — Syndicate Member",
    paragraphs: [
      "Tom loves data, numbers, and hard tech skills.",
      "He took the basics Python for small business programme and tried to build a Python script to scrape housing data for a real estate wholesaler.",
      "His computer's IP address got banned by the website's firewalls in 20 minutes.",
      "He felt like an idiot.",
      "He had to go back to the program and learn how to rotate his internet proxies to bypass the security blocks.",
      "The final script he built just runs in a black terminal box—but it saves the wholesaler 10 hours of manual clicking every week.",
      "Tom rents that data script out for $300 a month.",
    ],
  },
] as const;

/** @deprecated Use SUCCESS_STORIES */
export type TrustedOperator = Pick<SuccessStory, "src" | "alt">;
export const TRUSTED_OPERATORS = SUCCESS_STORIES;
