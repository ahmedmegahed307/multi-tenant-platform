import { brandShortName, isAfsgoHost } from "../../../statics/brand";
/** Placeholder marketing copy — content to be updated by stakeholders */

export const PRODUCT_FEATURES = [
  {
    title: "Dave Voice & Assist",
    description:
      "Ask questions on site, get diagnoses backed by your job history. Hands-free when you're up a ladder.",
    image:
      "https://framerusercontent.com/images/UrzwvkPpSTpOIPa5mNZ2mo1sm8.png?width=1600&height=1200",
  },
  {
    title: "Smart job tracking",
    description:
      "See open jobs, engineer locations, and SLA risk in real time. Spot bottlenecks before the customer calls.",
    image:
      "https://framerusercontent.com/images/NfQrIsCutEAH3iZwj70LwiEmzeg.png?width=1600&height=1200",
  },
  {
    title: "Unified dashboard",
    description:
      "Jobs, assets, PPM contracts, and invoices in one view. No more switching between five different tools.",
    image:
      "https://framerusercontent.com/images/rcbS900U2RweGjqs8cnK5jzvMoI.png?width=1600&height=1200",
  },
  {
    title: "Certificates & compliance",
    description:
      "CP12s, service reports, and audit trails generated automatically. Stay Gas Safe without the paperwork pile.",
    image:
      "https://framerusercontent.com/images/IU2MAD171grgP6AXuwfO667eOP8.png?width=1600&height=1200",
  },
] as const;

export const INTEGRATION_STEPS = [
  {
    number: "1",
    title: "Connect your accounts",
    detail: "Link Xero, Sage, or your existing CRM in minutes.",
  },
  {
    number: "2",
    title: "Import your data",
    detail: "Customers, assets, and job history sync automatically.",
  },
  {
    number: "3",
    title: "Dispatch with Assist",
    detail: "Engineers get AI on every job from day one.",
  },
] as const;

export const INTEGRATION_CATEGORIES = [
  {
    title: "Accounting",
    tools: ["Xero", "Sage", "QuickBooks"],
    description: "Sync invoices, payments, and customer records without double entry.",
  },
  {
    title: "Communication",
    tools: ["Microsoft Teams", "Email", "SMS"],
    description: "Keep office and field teams aligned with automated job updates.",
  },
  {
    title: "Operations",
    tools: ["CRM", "Asset registers", "PPM schedules"],
    description: "Bring contracts, assets, and recurring work into one workflow.",
  },
] as const;

export const SOLUTIONS = [
  {
    title: "Gas & heating",
    description:
      "CP12s, boiler services, and Gas Safe compliance — Assist drafts certificates and flags missing checks before you leave site.",
    tag: "Compliance-first",
  },
  {
    title: "Electrical",
    description:
      "EICRs, fault finding, and multi-visit jobs tracked end to end. Photo validation helps prove work before sign-off.",
    tag: "Multi-trade",
  },
  {
    title: "Plumbing & facilities",
    description:
      "Reactive call-outs and planned maintenance in one schedule. See engineer proximity and SLA risk at a glance.",
    tag: "High volume",
  },
  {
    title: "Growing contractors",
    description:
      "From solo engineer to small fleet — scale dispatch, reporting, and AI usage without ripping out your stack.",
    tag: "Scale up",
  },
] as const;

export const BLOG_POSTS = [
  {
    title: "How Assist speeds up CP12 completion on site",
    excerpt:
      "A practical look at voice-led workflows for gas engineers — placeholder content pending editorial review.",
    date: "Coming soon",
    category: "Product",
  },
  {
    title: "Dispatch smarter: proximity and SLA in one view",
    excerpt:
      `Why real-time job boards matter for ${isAfsgoHost ? "" : "UK "}trades teams managing mixed reactive and PPM work.`,
    date: "Coming soon",
    category: "Operations",
  },
  {
    title: `Integrating ${brandShortName} with Xero and Sage`,
    excerpt:
      "What syncs out of the box and what your office team should configure on day one.",
    date: "Coming soon",
    category: "Integrations",
  },
  {
    title: "AI pricing that scales with your team",
    excerpt:
      "Essential vs Professional — how to choose the right plan as your engineer count grows.",
    date: "Coming soon",
    category: "Pricing",
  },
  {
    title: "Field service compliance without the paperwork pile",
    excerpt:
      `Audit trails, certificates, and photo validation — built for ${isAfsgoHost ? "" : "UK "}regulatory expectations.`,
    date: "Coming soon",
    category: "Compliance",
  },
  {
    title: "Onboarding your first five engineers",
    excerpt:
      `A starter checklist for office managers rolling out ${brandShortName} to a small crew.`,
    date: "Coming soon",
    category: "Getting started",
  },
] as const;

export const PRODUCT_WORKFLOW = [
  {
    step: "01",
    title: "Capture the job",
    detail: "Create from the office or client portal — assets and history travel with the work order.",
  },
  {
    step: "02",
    title: "Assist on site",
    detail: "Engineers use voice and photos; Assist suggests next steps and drafts notes.",
  },
  {
    step: "03",
    title: "Close with confidence",
    detail: "Certificates, invoices, and audit trail export without chasing paperwork.",
  },
] as const;
