export type PressLogo = {
  src: string;
  alt: string;
  href: string;
  width: number;
  height: number;
};

/** Same press strip as the main Syndicate site. */
export const PRESS_FEATURED_LOGOS: readonly PressLogo[] = [
  {
    src: "/assets/press-forbes.webp",
    alt: "Forbes",
    href: "https://forbes.ge/en/how-the-syndicate-uses-mastery-and-empowerment-to-redefine-business/",
    width: 161,
    height: 56,
  },
  {
    src: "/assets/press-luxury.webp",
    alt: "Luxury Lifestyle Magazine",
    href: "https://www.luxurylifestylemag.co.uk/money/how-the-syndicate-empowers-individuals-to-master-power-money-and-influence-in-the-money-mastery-course/",
    width: 190,
    height: 83,
  },
  {
    src: "/assets/press-gq.webp",
    alt: "GQ South Africa",
    href: "https://gq.co.za/wealth/2025-02-10-how-the-syndicate-can-disrupt-the-traditional-model-of-influence-and-education-in-the-digital-age/",
    width: 190,
    height: 81,
  },
];
