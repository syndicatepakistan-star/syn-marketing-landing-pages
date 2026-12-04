export type PressLogo = {
  src: string;
  alt: string;
  href: string;
};

/** Same press strip as the main Syndicate site. */
export const PRESS_FEATURED_LOGOS: readonly PressLogo[] = [
  {
    src: "/assets/press-forbes.png",
    alt: "Forbes",
    href: "https://forbes.ge/en/how-the-syndicate-uses-mastery-and-empowerment-to-redefine-business/",
  },
  {
    src: "/assets/press-luxury.png",
    alt: "Luxury Lifestyle Magazine",
    href: "https://www.luxurylifestylemag.co.uk/money/how-the-syndicate-empowers-individuals-to-master-power-money-and-influence-in-the-money-mastery-course/",
  },
  {
    src: "/assets/press-gq.png",
    alt: "GQ South Africa",
    href: "https://gq.co.za/wealth/2025-02-10-how-the-syndicate-can-disrupt-the-traditional-model-of-influence-and-education-in-the-digital-age/",
  },
];
