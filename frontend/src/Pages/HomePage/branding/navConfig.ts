/** Shared marketing navigation — aligned with ukfstests.framer.website */

export const PRIMARY_NAV = [
  { label: "Product", to: "/product" },
  { label: "Pricing", to: "/#pricing" },
  { label: "Contact", to: "/contactUs" },
  { label: "Solutions", to: "/solutions" },
] as const;

export const FOOTER_PLATFORM = [
  { label: "Home", to: "/" },
  { label: "Product", to: "/product" },
  { label: "Pricing", to: "/#pricing" },
] as const;

export const FOOTER_RESOURCES = [
  { label: "Contact", to: "/contactUs" },
  { label: "Solutions", to: "/solutions" },
] as const;

export const FOOTER_LEGAL = [
  { label: "Terms of service", to: "/terms" },
  { label: "Privacy policy", to: "/privacy" },
] as const;

export const MOBILE_EXTRA_NAV = [
  { label: "Login", to: "/login" },
] as const;
