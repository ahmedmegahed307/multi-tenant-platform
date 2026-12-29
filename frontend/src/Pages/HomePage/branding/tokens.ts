/** Framer design tokens — sourced from ukfstests.framer.website appear config */
export const BRAND = {
  fontFamily: "'Inter', sans-serif",
  containerMaxW: "1250px",
  /** Content width of the PM home preview */
  contentMaxW: "1140px",
  heroMinH: { base: "auto", lg: "900px" },
  colors: {
    text: "#000000",
    body: "rgb(96, 95, 95)",
    bg: "#f5f5f5",
    white: "#ffffff",
    primary: "#00ABB6",
    ink: "#141414",
    inkSoft: "#6b7280",
    line: "#e8e8e8",
    bgSoft: "#f6f6f6",
    chip: "#eef2f7",
    teal: "#3aa9a0",
  },
  typography: {
    h1: { size: "38px", weight: 700, letterSpacing: "-1.2px", lineHeight: "38px" },
    h2: { size: "40px", weight: 500, letterSpacing: "-1.6px", lineHeight: "1.2" },
    h6: { size: "16px", weight: 600, letterSpacing: "-0.32px", lineHeight: "1.4" },
    body: { size: "18px", weight: 400, letterSpacing: "-0.54px", lineHeight: "25.2px" },
    bodySm: { size: "15px", weight: 400, letterSpacing: "-0.3px", lineHeight: "1.6" },
    nav: { size: "16px", weight: 600, letterSpacing: "-0.3px" },
  },
  button: {
    radius: "40px",
    height: "44px",
    px: "24px",
  },
  assets: {
    dotPattern:
      "https://framerusercontent.com/images/9c47fOR3CNoSsEtr6IEYJoKM.svg?width=126&height=126",
    heroImage:
      "https://framerusercontent.com/images/WqoKygoYDUGIlakxlDZkQU2TVU.png?width=1537&height=1023",
    partnerLogos: [
      {
        src: "https://framerusercontent.com/images/eqWNA50RYTZRxX8VlyviRhjcfk.png?width=303&height=72",
        alt: "Codecraft",
      },
      {
        src: "https://framerusercontent.com/images/TtIAcMiuWByaqbtbPir4GdWRvyA.png?width=218&height=72",
        alt: "CoreOS",
      },
      {
        src: "https://framerusercontent.com/images/kE0qxww2i4n5ytO4KLR6N5BWgUo.png?width=276&height=72",
        alt: "Mastermail",
      },
      {
        src: "https://framerusercontent.com/images/9umOG0l9fS8BdjCBhz0tha7STrY.png?width=246&height=72",
        alt: "PictelAI",
      },
    ],
  },
} as const;

export const HERO_PROMPTS = [
  "Show me how many jobs are open today.",
  "What did we do to this boiler last time?",
  "Read me the tech comments on this job.",
];
