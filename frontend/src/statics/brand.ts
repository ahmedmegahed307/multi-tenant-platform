const hostname =
  typeof window !== "undefined" ? window.location.hostname.toLowerCase() : "";

/** Visitors outside the UK reach the app through ai.afsgo.com and see the AFSGO brand. */
export const isAfsgoHost = hostname === "ai.afsgo.com";

export const brandName = isAfsgoHost ? "Advanced Field Solutions" : "UK Field Service";
export const brandShortName = isAfsgoHost ? "AFSGO" : "UKFS";
/** Machine-readable brand sent to Hunter with leads, so sales can tell the two sites apart. */
export const brandKey = isAfsgoHost ? "afsgo" : "ukfs";
/** For tight spots (report footers, PDFs) where the full AFS name does not fit. */
export const brandCompactName = isAfsgoHost ? "AFSGO" : "UK Field Service";
export const supportEmail = isAfsgoHost ? "support@afsgo.com" : "support@ukfieldservice.com";
export const brandWebsite = isAfsgoHost ? "https://ai.afsgo.com" : "https://ukfieldservice.com";

/** Prices are UK-only; every other host gets a contact button instead. */
export const showPricing =
  hostname === "ukfieldservice.com" ||
  hostname.endsWith(".ukfieldservice.com") ||
  hostname === "localhost" ||
  hostname === "127.0.0.1";
