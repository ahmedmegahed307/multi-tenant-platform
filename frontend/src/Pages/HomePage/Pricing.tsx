import { useState, type ReactNode } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import EnquiryFormModal from "./EnquiryFormModal";
import { BRAND } from "./branding/tokens";
import { brandShortName, showPricing } from "../../statics/brand";

type BillingPeriod = "monthly" | "yearly";

const TEAL = BRAND.colors.teal;
const TEAL_INK = "#1f7a72";
const TEAL_DARK = "#14544e";
const TEAL_TINT = "#d6f2ee";
const TEAL_WASH = "#f2faf8";
const BODY = "#4b5563";
const SOFT = "#5f6672";

interface Plan {
  name: string;
  audience: string;
  icon: ReactNode;
  /** Per engineer per month, plus the yearly bill; null means quoted */
  price: { monthly: number; yearly: number; billedYearly: number } | null;
  quotedSub?: string;
  features: ReactNode[];
  cta: string;
  ctaNote: string;
  ctaVariant: "outline" | "fill" | "ghost";
  featured?: boolean;
}

function planIcon(stroke: string, children: ReactNode) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={26}
      height={26}
      fill="none"
      stroke={stroke}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Soft({ children }: { children: ReactNode }) {
  return (
    <Box as="span" color={SOFT}>
      {children}
    </Box>
  );
}

const PLANS: Plan[] = [
  {
    name: "Essential",
    audience: "For teams of 1 to 5 engineers",
    icon: planIcon(
      "#2f6fb0",
      <path d="M12 20s-7-4.6-7-9.4A3.9 3.9 0 0112 8a3.9 3.9 0 017 2.6c0 4.8-7 9.4-7 9.4z" />
    ),
    price: { monthly: 39, yearly: 31, billedYearly: 372 },
    features: [
      <><strong>AI Voice</strong> and <strong>AI Proximity</strong></>,
      <strong>AI call sheet complete</strong>,
      <>AI answer level provenance</>,
      <><strong>AI Assist</strong> <Soft>20 diagnoses per engineer per month</Soft></>,
      <><strong>AI Asset Assist</strong> <Soft>10 photo lookups per engineer per month</Soft></>,
      <>
        <strong>Certificate completion</strong>{" "}
        <Soft>10 per engineer per month, core certificates</Soft>
      </>,
      <>Jobs, scheduling, quotes and invoicing</>,
      <>Xero and QuickBooks</>,
    ],
    cta: "Start free trial",
    ctaNote: "Free for 30 days",
    ctaVariant: "outline",
  },
  {
    name: "Professional",
    audience: "For teams of 3 to 15 engineers",
    icon: planIcon("#d99a10", <path d="M13 2L4.5 13.5H11l-1 8.5 9-11.5h-6.5z" />),
    price: { monthly: 49, yearly: 39, billedYearly: 468 },
    features: [
      <><strong>Everything in Essential</strong>, with more AI usage</>,
      <><strong>AI Assist</strong> <Soft>100 diagnoses per engineer per month</Soft></>,
      <><strong>AI Asset Assist</strong> <Soft>100 photo lookups per engineer per month</Soft></>,
      <>
        <strong>Certificate completion</strong>{" "}
        <Soft>100 per engineer per month, full library</Soft>
      </>,
      <>Assets, PPM and service contracts</>,
      <>Customer portal</>,
      <>Reporting</>,
    ],
    cta: "Get started free",
    ctaNote: "No credit card required",
    ctaVariant: "fill",
    featured: true,
  },
  {
    name: "Enterprise",
    audience: "For 15+ engineers, multiple sites",
    icon: planIcon(
      "#6b7280",
      <>
        <path d="M3 21V7l7-4v18M10 21h11V11l-7-3" />
        <path d="M14 13h3M14 17h3M6 11h1M6 15h1" />
      </>
    ),
    price: null,
    quotedSub: "From £45 per engineer, per month, quoted. Office users are free.",
    features: [
      <strong>Everything in Professional</strong>,
      <>AI allowances agreed per contract</>,
      <>Certificates with your own custom forms</>,
      <>API and SSO</>,
      <>Dedicated support, your own success manager</>,
      <>Governance controls, data residency and compliance</>,
      <>SLA guarantee, 99.5% uptime</>,
    ],
    cta: "Book a demo",
    ctaNote: "Talk to our sales team",
    ctaVariant: "ghost",
  },
];

const TRIAL_STEPS = [
  { when: "On the drive in", feature: "AI Proximity", detail: "Get a job briefing on the way." },
  { when: "At the unit", feature: "AI Voice", detail: "Ask questions about the job by voice." },
  { when: "On the fault", feature: "AI Assist", detail: "Get fault finding help from the manual." },
  { when: "New kit on site", feature: "AI Asset Assist", detail: "Add equipment with a photo." },
  { when: "Before you leave", feature: "AI call sheet complete", detail: "Check all job sheets are complete." },
  { when: "Paperwork", feature: "Certificate completion", detail: "Fill in certificates ready to sign." },
];

const INCLUDED = "Included";
const NOT_INCLUDED = "Not included";
const PER_CONTRACT = "Per contract";

/** Essential, Professional, Enterprise; numbers are monthly per engineer allowances */
const COMPARE_ROWS: { feature: string; cells: [ReactNode, ReactNode, ReactNode] }[] = [
  { feature: "AI Voice", cells: [INCLUDED, INCLUDED, INCLUDED] },
  { feature: "AI Proximity", cells: [INCLUDED, INCLUDED, INCLUDED] },
  { feature: "AI call sheet complete", cells: [INCLUDED, INCLUDED, INCLUDED] },
  { feature: "AI answer level provenance", cells: [INCLUDED, INCLUDED, INCLUDED] },
  { feature: "AI Assist diagnoses", cells: [<strong>20</strong>, <strong>100</strong>, PER_CONTRACT] },
  { feature: "AI Asset Assist photo lookups", cells: [<strong>10</strong>, <strong>100</strong>, PER_CONTRACT] },
  {
    feature: "Certificate completion",
    cells: [
      <><strong>10</strong>, core certificates</>,
      <><strong>100</strong>, full library</>,
      "Per contract, plus custom forms",
    ],
  },
  { feature: "Jobs, scheduling, quotes, invoicing", cells: [INCLUDED, INCLUDED, INCLUDED] },
  { feature: "Xero and QuickBooks", cells: [INCLUDED, INCLUDED, INCLUDED] },
  { feature: "Assets, PPM and service contracts", cells: [NOT_INCLUDED, INCLUDED, INCLUDED] },
  { feature: "Customer portal", cells: [NOT_INCLUDED, INCLUDED, INCLUDED] },
  { feature: "Reporting", cells: [NOT_INCLUDED, INCLUDED, INCLUDED] },
  { feature: "API and SSO", cells: [NOT_INCLUDED, NOT_INCLUDED, INCLUDED] },
  { feature: "Office users", cells: ["Free", "Free", "Free"] },
];

const FAQS = [
  {
    q: "What is included in the free trial?",
    a: (
      <>
        You get the complete Professional plan for 30 days: every AI feature,
        unlimited Assist, full voice write back, everything. No credit card
        required. After day 30 we step you down to Essential,{" "}
        <strong>15 Assist diagnoses a month</strong>, for 60 days at no charge.
        That gives you time to test and decide whether an upgrade makes sense
        for your team.
      </>
    ),
  },
  {
    q: "Can I upgrade from Essential to Professional mid month?",
    a: "Yes. Upgrade anytime and we pro rate your billing. When you hit your Essential allowance limits, the app shows an upgrade prompt with your current usage and the value it has generated. One click upgrades you immediately.",
  },
  {
    q: "What happens if I exceed my Assist allowance on Essential?",
    quotesPrices: true,
    a: (
      <>
        You will not be blocked. We alert your office at 80% of the allowance,
        and engineers can always finish the job they are on. Upgrading to
        Professional, <strong>£10 more per engineer per month</strong>, raises
        you to <strong>100 diagnoses per engineer per month</strong>.
      </>
    ),
  },
  {
    q: "What is AI Boost and when should we use it?",
    quotesPrices: true,
    a: (
      <>
        AI Boost adds <strong>50 Assist answers and 30 photo validations</strong>{" "}
        per company per month. It is a stepping stone before committing to a
        full Professional upgrade: use it if a small team is hitting limits but
        is not ready to upgrade everyone yet. It is <strong>£25 a month</strong>,
        credited against Professional if you upgrade within 90 days.
      </>
    ),
  },
  {
    q: "How does per engineer pricing work for a 5 engineer team?",
    quotesPrices: true,
    a: (
      <>
        Each engineer on your team uses their own account. Essential is £39 per
        engineer per month, so five engineers is <strong>£195 a month</strong>.
        Professional is £49 per engineer, so five engineers is{" "}
        <strong>£245 a month</strong>. Office users are free, so you only pay
        for your engineers.
      </>
    ),
  },
  {
    q: "Do you offer annual billing discounts?",
    quotesPrices: true,
    a: (
      <>
        Yes. Switch to yearly billing for <strong>20% off</strong>: Essential
        drops to <strong>£31 per engineer per month</strong>, billed yearly at
        £372, and Professional drops to <strong>£39</strong>, billed yearly at
        £468.
        Annual plans renew automatically, and you can cancel anytime.
      </>
    ),
  },
  {
    q: "What is different between Essential and Professional voice write back?",
    a: "Essential lets you write notes by voice, 8 times a month. Professional unlocks voice write back to status fields, parts lists and labour hours, everything you would normally type. Unlimited, no meter.",
  },
  {
    q: "Is there a contract or lock in period?",
    a: "No contract for Essential or Professional. Cancel anytime. Enterprise plans involve a contract, so we will talk the details through when you are ready to scale.",
  },
];

// FAQs that quote prices only make sense where prices are shown
const VISIBLE_FAQS = showPricing ? FAQS : FAQS.filter((faq) => !faq.quotesPrices);

function Tick() {
  return (
    <Box as="span" color={TEAL} flexShrink={0} fontSize="13px" lineHeight="1.5">
      ✓
    </Box>
  );
}

const CTA_STYLES = {
  outline: { bg: "white", color: TEAL_INK, border: `1.5px solid ${TEAL_INK}` },
  fill: { bg: TEAL_INK, color: "white", border: `1px solid ${TEAL_INK}` },
  ghost: { bg: "white", color: "#111", border: `1px solid ${BRAND.colors.line}` },
} as const;

function priceSub(plan: Plan, period: BillingPeriod) {
  if (!showPricing) return "Contact us for pricing in your region";
  if (!plan.price) return plan.quotedSub;
  return period === "yearly"
    ? `Per engineer, per month, billed yearly at £${plan.price.billedYearly} ex VAT. Office users are free.`
    : "Per engineer, per month, ex VAT. Office users are free.";
}

function PlanCard({
  plan,
  period,
  onSelect,
}: {
  plan: Plan;
  period: BillingPeriod;
  onSelect: () => void;
}) {
  return (
    <Flex
      position="relative"
      direction="column"
      bg="white"
      borderRadius="20px"
      p="26px 26px 28px"
      border={plan.featured ? `1.5px solid ${TEAL}` : `1px solid ${BRAND.colors.line}`}
      boxShadow={plan.featured ? "0 10px 34px rgba(58,169,160,.10)" : undefined}
      color={BRAND.colors.ink}
    >
      {plan.featured && (
        <Box
          position="absolute"
          top="-13px"
          left="50%"
          transform="translateX(-50%)"
          bg={TEAL_TINT}
          color={TEAL_DARK}
          fontSize="12px"
          fontWeight="600"
          px="14px"
          py="5px"
          borderRadius="999px"
          whiteSpace="nowrap"
        >
          Most popular
        </Box>
      )}

      <Flex w="30px" h="30px" mt="4px" mb="12px" align="center">
        {plan.icon}
      </Flex>
      <Text fontSize="23px" fontWeight="600" letterSpacing="-0.018em">
        {plan.name}
      </Text>
      <Text fontSize="14px" color={SOFT} mt="7px">
        {plan.audience}
      </Text>

      <Flex direction="column" justify="flex-end" minH={{ base: 0, lg: "104px" }} pt="22px" pb="6px">
        {plan.price && showPricing ? (
          <Text fontSize="42px" fontWeight="600" letterSpacing="-0.03em" lineHeight="1.05">
            £{plan.price[period]}
            <Box as="span" fontSize="16px" fontWeight="500" color={SOFT} letterSpacing={0}>
              /engineer
            </Box>
          </Text>
        ) : (
          <Text fontSize="36px" fontWeight="600" letterSpacing="-0.03em" lineHeight="1.225">
            {plan.price ? "Get a quote" : "Custom"}
          </Text>
        )}
        <Text fontSize="13.5px" color={SOFT} mt="13px" minH="42px">
          {priceSub(plan, period)}
        </Text>
      </Flex>

      <Flex
        as="ul"
        listStyleType="none"
        direction="column"
        gap="11px"
        flex="1 1 auto"
        mt="20px"
        pt="20px"
        borderTop="1px solid"
        borderColor={BRAND.colors.line}
        sx={{ strong: { fontWeight: 600 } }}
      >
        {plan.features.map((feature, index) => (
          <Flex as="li" key={index} gap="10px" align="flex-start" fontSize="14px" lineHeight="1.5">
            <Tick />
            <Box as="span">{feature}</Box>
          </Flex>
        ))}
      </Flex>

      <Box mt="28px">
        <Button
          onClick={onSelect}
          w="full"
          h="auto"
          py="13px"
          borderRadius="999px"
          fontSize="15px"
          fontWeight="500"
          fontFamily={BRAND.fontFamily}
          {...CTA_STYLES[plan.ctaVariant]}
          _hover={{ opacity: 0.85 }}
        >
          {showPricing ? plan.cta : "Contact us"}
        </Button>
        <Text fontSize="12.5px" color={SOFT} textAlign="center" mt="10px">
          {showPricing ? plan.ctaNote : "Talk to our sales team"}
        </Text>
      </Box>
    </Flex>
  );
}

function TrialJourney() {
  return (
    <Box
      bg="white"
      border={`1.5px solid ${TEAL}`}
      borderRadius="20px"
      p={{ base: "22px 18px", md: "24px 26px" }}
    >
      <Flex justify="space-between" align="center" gap="12px" wrap="wrap">
        <Heading
          as="h3"
          fontFamily={BRAND.fontFamily}
          fontSize="21px"
          fontWeight="600"
          letterSpacing="-0.018em"
        >
          Try every feature free for 30 days
        </Heading>
        <Box
          bg={TEAL_TINT}
          color={TEAL_DARK}
          fontSize="13px"
          fontWeight="600"
          px="13px"
          py="6px"
          borderRadius="999px"
          whiteSpace="nowrap"
        >
          No credit card required
        </Box>
      </Flex>
      <Text fontSize="14.5px" color={BODY} mt="6px">
        Use them on real jobs with your own engineers, then choose a plan.
      </Text>
      <Grid
        templateColumns={{ base: "repeat(2, minmax(0, 1fr))", sm: "repeat(3, minmax(0, 1fr))" }}
        gap="16px 14px"
        mt="18px"
      >
        {TRIAL_STEPS.map((step) => (
          <Flex
            key={step.feature}
            direction="column"
            gap="4px"
            borderTop={`3px solid ${TEAL}`}
            pt="10px"
          >
            <Text fontSize="12px" fontWeight="600" color={SOFT}>
              {step.when}
            </Text>
            <Text fontSize="14px" fontWeight="600">
              {step.feature}
            </Text>
            <Text fontSize="13px" color={BODY} lineHeight="1.45">
              {step.detail}
            </Text>
          </Flex>
        ))}
      </Grid>
    </Box>
  );
}

function CompareTable() {
  const [open, setOpen] = useState(false);

  return (
    <Box
      mt="18px"
      bg="white"
      border="1px solid"
      borderColor={BRAND.colors.line}
      borderRadius="20px"
      px={{ base: "18px", md: "32px" }}
      pt="20px"
      pb={open ? "26px" : "20px"}
    >
      <Button
        variant="unstyled"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        w="full"
        h="auto"
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        gap="12px"
        fontFamily={BRAND.fontFamily}
      >
        <Text as="span" fontSize="21px" fontWeight="600" letterSpacing="-0.015em" color={BRAND.colors.ink}>
          Compare all features
        </Text>
        <Text
          as="span"
          fontSize="22px"
          lineHeight="1"
          color={SOFT}
          transform={open ? "rotate(45deg)" : undefined}
          transition="transform 0.2s"
        >
          +
        </Text>
      </Button>

      {open && (
        <>
          <Text fontSize="14px" color={BODY} mt="14px">
            AI allowances are per engineer, per month, and shared across your team. Five
            engineers on Essential share 100 AI Assist diagnoses.
          </Text>
          <Box overflowX="auto" mt="16px">
            <Box
              as="table"
              w="full"
              minW="680px"
              sx={{
                borderCollapse: "collapse",
                "th, td": {
                  textAlign: "left",
                  padding: "11px 14px",
                  borderBottom: "1px solid #eeeeee",
                  fontSize: "14px",
                  verticalAlign: "top",
                },
                "thead th": { fontSize: "12.5px", fontWeight: 600, color: SOFT },
                "tbody th": { fontWeight: 500 },
                strong: { fontWeight: 600 },
              }}
            >
              <thead>
                <tr>
                  <th scope="col" />
                  <th scope="col">Essential</th>
                  <Box as="th" scope="col" bg={TEAL_WASH}>
                    Professional
                  </Box>
                  <th scope="col">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row">{row.feature}</th>
                    {row.cells.map((cell, index) => (
                      <Box
                        as="td"
                        key={index}
                        bg={index === 1 ? TEAL_WASH : undefined}
                        color={cell === NOT_INCLUDED ? "#9aa1ab" : undefined}
                      >
                        {cell}
                      </Box>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
}

export default function ThreeTierPricing() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");

  // Every pricing CTA captures a lead instead of going straight to Stripe:
  // the enquiry lands in Hunter's Enquiries pipeline for sales to pick up.
  const enquiryModal = useDisclosure();
  const [selectedPlan, setSelectedPlan] = useState("Essential");

  const openEnquiry = (plan: string) => {
    setSelectedPlan(plan);
    enquiryModal.onOpen();
  };

  return (
    <>
      <Box
        as="section"
        id="pricing"
        bg={BRAND.colors.bgSoft}
        borderTop="1px solid"
        borderColor={BRAND.colors.line}
        pt={{ base: "48px", md: "56px" }}
        pb={{ base: "64px", md: "72px" }}
        fontFamily={BRAND.fontFamily}
        color={BRAND.colors.ink}
      >
        <Box maxW={BRAND.contentMaxW} mx="auto" px={{ base: "18px", md: 8 }}>
          <Grid
            templateColumns={{ base: "1fr", lg: "minmax(0, .85fr) minmax(0, 1.15fr)" }}
            gap={{ base: "24px", lg: "36px" }}
            alignItems="center"
            mb="40px"
          >
            <Flex direction="column" align="flex-start" gap="14px">
              <Heading
                as="h2"
                fontFamily={BRAND.fontFamily}
                fontSize={{ base: "32px", md: "40px" }}
                fontWeight="500"
                letterSpacing="-0.028em"
                lineHeight="1.14"
                color={BRAND.colors.ink}
              >
                AI pricing that scales with you.
              </Heading>
              <Text fontSize="16.5px" color={BODY} maxW="440px">
                All plans include all AI features. Higher plans give your team more usage each
                month.
              </Text>

              {showPricing && (
                <Flex
                  role="group"
                  aria-label="Billing period"
                  display="inline-flex"
                  mt="6px"
                  p="4px"
                  bg="white"
                  border="1px solid"
                  borderColor={BRAND.colors.line}
                  borderRadius="999px"
                >
                  {(["monthly", "yearly"] as BillingPeriod[]).map((period) => {
                    const isActive = billingPeriod === period;
                    return (
                      <Button
                        key={period}
                        onClick={() => setBillingPeriod(period)}
                        aria-pressed={isActive}
                        h="auto"
                        minH="38px"
                        px="20px"
                        py="8px"
                        borderRadius="999px"
                        fontSize="14px"
                        fontWeight="500"
                        fontFamily={BRAND.fontFamily}
                        bg={isActive ? "#111" : "transparent"}
                        color={isActive ? "white" : BODY}
                        _hover={{ bg: isActive ? "#111" : "transparent" }}
                        _active={{ bg: isActive ? "#111" : "transparent" }}
                      >
                        {period === "monthly" ? "Monthly" : "Yearly"}
                        {period === "yearly" && (
                          <Box
                            as="span"
                            ml="8px"
                            px="8px"
                            py="3px"
                            borderRadius="999px"
                            fontSize="11.5px"
                            fontWeight="600"
                            bg={isActive ? "#2b2b2b" : TEAL_TINT}
                            color={isActive ? "#8fded5" : TEAL_DARK}
                          >
                            Save 20%
                          </Box>
                        )}
                      </Button>
                    );
                  })}
                </Flex>
              )}
            </Flex>

            <TrialJourney />
          </Grid>

          <Grid
            templateColumns={{ base: "1fr", lg: "repeat(3, minmax(0, 1fr))" }}
            gap={{ base: "28px", lg: "22px" }}
            alignItems="stretch"
          >
            {PLANS.map((plan) => (
              <PlanCard
                key={plan.name}
                plan={plan}
                period={billingPeriod}
                onSelect={() => openEnquiry(plan.name)}
              />
            ))}
          </Grid>

          <Box
            mt="22px"
            bg={BRAND.colors.bgSoft}
            borderRadius="12px"
            p="14px 16px"
            fontSize="13.5px"
            color={BODY}
            lineHeight="1.6"
          >
            <Box as="b" color={BRAND.colors.ink}>
              Reaching a limit won't stop work.
            </Box>{" "}
            We alert your office at 80% of the allowance, and engineers can always finish the job
            they're on.
          </Box>

          <CompareTable />

          {showPricing && (
            <Text fontSize="13px" color={SOFT} textAlign="center" mt="18px">
              Prices exclude VAT. UK VAT at 20% is added at checkout.
            </Text>
          )}
        </Box>
      </Box>

      {/* Every answer stays open, so the whole pricing FAQ reads at a glance */}
      <Box
        as="section"
        py={{ base: 16, md: 24 }}
        borderTop="1px solid"
        borderColor={BRAND.colors.line}
        fontFamily={BRAND.fontFamily}
      >
        <Box maxW={BRAND.contentMaxW} mx="auto" px={{ base: 4, md: 8 }}>
          <Box textAlign="center" mb={{ base: 10, md: 14 }}>
            <Heading
              as="h2"
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "32px", md: "43px" }}
              fontWeight="500"
              letterSpacing="-0.028em"
              lineHeight="1.14"
              color={BRAND.colors.ink}
            >
              Questions?
            </Heading>
            <Text fontSize="16px" color={BRAND.colors.inkSoft} mt="16px" lineHeight="1.6">
              Everything you need to know about {brandShortName} AI pricing.
            </Text>
          </Box>

          <Grid
            templateColumns={{ base: "1fr", lg: "repeat(2, 1fr)" }}
            gap={{ base: "14px", lg: "20px" }}
          >
            {VISIBLE_FAQS.map((faq) => (
              <Box
                key={faq.q}
                bg={BRAND.colors.bgSoft}
                border="1px solid"
                borderColor={BRAND.colors.line}
                borderRadius="20px"
                p={{ base: "22px", md: "26px 28px" }}
              >
                <Heading
                  as="h3"
                  fontFamily={BRAND.fontFamily}
                  fontSize="16px"
                  fontWeight="600"
                  lineHeight="1.4"
                  color={BRAND.colors.ink}
                >
                  {faq.q}
                </Heading>
                <Text
                  as="div"
                  mt="10px"
                  fontSize="14px"
                  color={BRAND.colors.inkSoft}
                  lineHeight="1.68"
                  sx={{ strong: { color: BRAND.colors.ink, fontWeight: 600 } }}
                >
                  {faq.a}
                </Text>
              </Box>
            ))}
          </Grid>
        </Box>
      </Box>

      <EnquiryFormModal
        isOpen={enquiryModal.isOpen}
        onClose={enquiryModal.onClose}
        plan={selectedPlan}
        billingPeriod={billingPeriod}
      />
    </>
  );
}
