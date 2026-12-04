/** Avatars for the sticky-hero “Trusted by” row — reusable across landings. */
export type TrustedOperator = {
  src: string;
  alt: string;
};

export const TRUSTED_OPERATORS: readonly TrustedOperator[] = [
  { src: "/assets/trusted/operator-01.png", alt: "Syndicate operator" },
  { src: "/assets/trusted/operator-02.png", alt: "Syndicate operator" },
  { src: "/assets/trusted/operator-03.png", alt: "Syndicate operator" },
  { src: "/assets/trusted/operator-04.png", alt: "Syndicate operator" },
  { src: "/assets/trusted/operator-05.png", alt: "Syndicate operator" },
] as const;
