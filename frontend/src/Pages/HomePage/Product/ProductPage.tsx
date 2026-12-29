import type { ReactNode } from "react";
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import DotHero from "../branding/DotHero";
import MarketingFaq from "../branding/MarketingFaq";
import MarketingPageShell from "../branding/MarketingPageShell";
import RotatingPrompt from "../branding/RotatingPrompt";
import {
  PRODUCT_BLOCKS,
  PRODUCT_CLOSING,
  PRODUCT_FAQ,
  PRODUCT_HERO,
  PRODUCT_HOW,
  PRODUCT_JUMP_IDS,
  type FlowIcon,
  type ProductFeatureBlock,
} from "../branding/pmContent";
import { useSamePageNav } from "../branding/scrollTo";
import { BRAND } from "../branding/tokens";

const GRADIENTS = {
  peach: "linear-gradient(160deg,#fbd9c4 0%,#f4b391 45%,#e88b63 100%)",
  dusk: "linear-gradient(160deg,#f6d7c0 0%,#e9a77f 50%,#c9704f 100%)",
  slate: "linear-gradient(160deg,#dfe4ea 0%,#aeb8c6 50%,#7d8794 100%)",
  sand: "linear-gradient(160deg,#f8e3c9 0%,#eec190 50%,#d99a5e 100%)",
};

const DOT_COLORS = {
  green: "#7dd3a0",
  amber: "#f0b429",
  grey: "#9aa2ad",
};

const STEP_TONES = {
  lilac: "#efeaff",
  butter: "#fdf3d8",
  sky: "#e5f0fd",
};

/** Line icons for the "How it works" steps, one accent colour each */
const STEP_ICONS: Record<keyof typeof STEP_TONES, ReactNode> = {
  lilac: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#6b5bd2" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="10" rx="5" />
      <circle cx="16.5" cy="12" r="2.6" fill="#6b5bd2" stroke="none" />
    </svg>
  ),
  butter: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#b07d17" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 16.5V7a1 1 0 011-1h9v10.5" />
      <path d="M12.5 10h4.2l3.8 3.9v2.6" />
      <path d="M2.5 16.5h1.3m4.4 0h5.4m4.7 0h2.2" />
      <circle cx="6.2" cy="16.6" r="1.9" />
      <circle cx="16.1" cy="16.6" r="1.9" />
    </svg>
  ),
  sky: (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#2f6fb0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2.5" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0013 0" />
      <path d="M12 17.5V21" />
    </svg>
  ),
};

/** Small icons in the flow-card headers */
const FLOW_ICON_SHAPES: Record<FlowIcon, ReactNode> = {
  pin: (
    <>
      <circle cx="12" cy="10" r="3" />
      <path d="M12 2a8 8 0 00-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 00-8-8z" />
    </>
  ),
  pulse: <path d="M3 12h4l3-7 4 14 3-7h4" />,
  check: <path d="M20 6L9 17l-5-5" />,
  mic: (
    <>
      <path d="M12 2a3 3 0 013 3v6a3 3 0 01-6 0V5a3 3 0 013-3z" />
      <path d="M19 10a7 7 0 01-14 0M12 17v4" />
    </>
  ),
  sheet: (
    <>
      <path d="M5 3h11l4 4v14H5z" />
      <path d="M9 9h7M9 13h7M9 17h4" />
    </>
  ),
  sheetCheck: (
    <>
      <path d="M5 3h11l4 4v14H5z" />
      <path d="M9 13l2 2 4-4" />
    </>
  ),
  question: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 115 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01" />
    </>
  ),
  download: <path d="M12 3v12M8 11l4 4 4-4M4 21h16" />,
};

function FlowIconSvg({ icon }: { icon: FlowIcon }) {
  return (
    <Box as="span" flexShrink={0} opacity={0.75} display="inline-flex">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#111" strokeWidth="2">
        {FLOW_ICON_SHAPES[icon]}
      </svg>
    </Box>
  );
}

function HeroJumpNav() {
  const handleNavClick = useSamePageNav();
  const blocks = PRODUCT_BLOCKS.filter((block) =>
    (PRODUCT_JUMP_IDS as readonly string[]).includes(block.id)
  );

  return (
    <Grid
      as="nav"
      aria-label="AI features"
      templateColumns={{ base: "repeat(2, minmax(0, 1fr))", lg: "repeat(5, minmax(0, 1fr))" }}
      gap={{ base: "10px", lg: "11px" }}
      maxW="1000px"
      mx="auto"
    >
      {blocks.map((block, index) => (
        <Flex
          key={block.id}
          as={Link}
          to={`/product#${block.id}`}
          onClick={() => handleNavClick(`/product#${block.id}`)}
          gridColumn={{
            base: index === blocks.length - 1 ? "1 / -1" : "auto",
            lg: "auto",
          }}
          align="center"
          justify="center"
          gap="8px"
          minH="56px"
          px="12px"
          py="9px"
          border="1px solid"
          borderColor="#e8e8e8"
          borderRadius="14px"
          bg="white"
          color="#141414"
          fontFamily={BRAND.fontFamily}
          fontSize="14px"
          fontWeight="500"
          textAlign="center"
          lineHeight="1.25"
          boxShadow="0 1px 2px rgba(0,0,0,0.03)"
          transition="border-color .15s, box-shadow .15s, transform .15s"
          _hover={{
            borderColor: "#c9c9c9",
            boxShadow: "0 5px 16px rgba(0,0,0,0.07)",
            transform: "translateY(-1px)",
            textDecoration: "none",
          }}
        >
          <Box w="6px" h="6px" borderRadius="full" bg={DOT_COLORS[block.chipDot]} flexShrink={0} />
          {block.chip}
        </Flex>
      ))}
    </Grid>
  );
}

function FeatureVisual({ block }: { block: ProductFeatureBlock }) {
  return (
    <Box
      borderRadius="16px"
      p="30px"
      minH="396px"
      display="flex"
      flexDirection="column"
      justifyContent="center"
      gap="14px"
      bg={GRADIENTS[block.gradient]}
    >
      {block.visual === "chat" ? (
        <>
          <Box
            alignSelf="flex-end"
            bg="#111"
            color="white"
            fontSize="13.5px"
            fontWeight="500"
            px="17px"
            py="12px"
            borderRadius="14px"
            maxW="83%"
            lineHeight="1.45"
            fontFamily={BRAND.fontFamily}
          >
            {block.bubble}
          </Box>
          <Box
            bg="white"
            borderRadius="14px"
            px="17px"
            py="15px"
            fontSize="13px"
            color="#4b5563"
            lineHeight="1.6"
            boxShadow="0 1px 3px rgba(0,0,0,0.06)"
            fontFamily={BRAND.fontFamily}
          >
            {block.answer}
            {block.answerSource && (
              <Box
                as="span"
                display="inline-flex"
                mt="11px"
                px="10px"
                py="4px"
                borderRadius="full"
                bg="#eef7f0"
                color="#2f7a4d"
                fontSize="11.5px"
                fontWeight="500"
              >
                ● {block.answerSource}
              </Box>
            )}
          </Box>
          <HStack spacing="9px">
            {(block.icons ?? ["🎙", "📋", "↺"]).map((icon) => (
              <Flex
                key={icon}
                w="29px"
                h="29px"
                borderRadius="full"
                bg="#111"
                color="white"
                align="center"
                justify="center"
                fontSize="12px"
              >
                {icon}
              </Flex>
            ))}
          </HStack>
          <Flex
            bg="white"
            borderRadius="14px"
            px="17px"
            py="15px"
            align="center"
            justify="space-between"
            gap="14px"
            minH="84px"
            boxShadow="0 1px 3px rgba(0,0,0,0.06)"
          >
            <Box flex={1} minW={0}>
              {block.prompts?.length ? (
                <RotatingPrompt prompts={block.prompts} />
              ) : (
                <Text fontSize="13.5px" color="#6b7280" fontFamily={BRAND.fontFamily}>
                  Ask Dave anything about this job…
                </Text>
              )}
            </Box>
            <Flex
              w="31px"
              h="31px"
              borderRadius="full"
              bg="#111"
              color="white"
              align="center"
              justify="center"
              fontSize="14px"
              flexShrink={0}
            >
              →
            </Flex>
          </Flex>
        </>
      ) : (
        <VStack align="stretch" spacing="13px">
          {block.flowSteps?.map((step, i) => (
            <Box
              key={step.title}
              bg="white"
              borderRadius="13px"
              px="16px"
              py="14px"
              ml={i === 1 ? "52px" : i === 2 ? "6px" : 0}
              boxShadow="0 2px 8px rgba(0,0,0,0.07)"
            >
              <Flex align="center" justify="space-between" gap={3}>
                <Flex
                  align="center"
                  gap="8px"
                  fontSize="13.5px"
                  fontWeight="600"
                  fontFamily={BRAND.fontFamily}
                  color="#141414"
                >
                  <FlowIconSvg icon={step.icon} />
                  {step.title}
                </Flex>
                <Box
                  as="span"
                  fontSize="10.5px"
                  color="#6b7280"
                  bg="#f1f2f4"
                  px="9px"
                  py="3px"
                  borderRadius="6px"
                  fontWeight="500"
                  flexShrink={0}
                >
                  {step.tag}
                </Box>
              </Flex>
              <Text
                mt="7px"
                fontSize="12px"
                color="#6b7280"
                lineHeight="1.55"
                fontFamily={BRAND.fontFamily}
              >
                {step.body}
              </Text>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
}

function FeatureBlock({ block }: { block: ProductFeatureBlock }) {
  return (
    <Box as="section" id={block.id} py={{ base: 10, md: 14 }}>
      <Grid
        maxW="1140px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        templateColumns={{ base: "1fr", lg: "1fr 1fr" }}
        gap={{ base: 10, lg: "76px" }}
        alignItems="center"
      >
        <Box order={{ base: 1, lg: block.reverse ? 2 : 1 }}>
          <FeatureVisual block={block} />
        </Box>
        <Box order={{ base: 2, lg: block.reverse ? 1 : 2 }}>
          <Flex
            display="inline-flex"
            align="center"
            gap="7px"
            px="14px"
            py="6px"
            borderRadius="full"
            bg="#111"
            color="white"
            fontSize="12.5px"
            fontWeight="500"
            fontFamily={BRAND.fontFamily}
          >
            <Box
              w="6px"
              h="6px"
              borderRadius="full"
              bg={DOT_COLORS[block.chipDot]}
              flexShrink={0}
            />
            {block.chip}
          </Flex>
          <Heading
            as="h3"
            mt="22px"
            mb="18px"
            fontFamily={BRAND.fontFamily}
            fontSize={{ base: "28px", md: "35px" }}
            fontWeight="500"
            letterSpacing="-0.024em"
            lineHeight="1.16"
            color="#141414"
          >
            {block.titleLines.map((line) => (
              <Box as="span" key={line} display="block">
                {line}
              </Box>
            ))}
          </Heading>
          <Text
            fontFamily={BRAND.fontFamily}
            fontSize="15.5px"
            color="#6b7280"
            lineHeight="1.72"
            maxW="430px"
          >
            {block.body}
          </Text>
          <Flex
            gap={{ base: 10, md: "70px" }}
            mt="34px"
            pt="30px"
            borderTop="1px solid"
            borderColor="#e8e8e8"
          >
            {block.stats.map((stat) => (
              <Box key={stat.label}>
                <Text
                  fontSize="38px"
                  fontWeight="500"
                  letterSpacing="-0.03em"
                  lineHeight="1.1"
                  fontFamily={BRAND.fontFamily}
                  color="#141414"
                >
                  {stat.num}
                </Text>
                <Text
                  mt="7px"
                  fontSize="13.5px"
                  color="#6b7280"
                  fontFamily={BRAND.fontFamily}
                >
                  {stat.label}
                </Text>
              </Box>
            ))}
          </Flex>
        </Box>
      </Grid>
    </Box>
  );
}

export default function ProductPage() {
  return (
    <MarketingPageShell>
      <DotHero
        chip={PRODUCT_HERO.chip}
        title={PRODUCT_HERO.titleLines.join("\n")}
        titleLines={[...PRODUCT_HERO.titleLines]}
        subtitle={PRODUCT_HERO.subtitle}
      >
        <HeroJumpNav />
      </DotHero>

      {PRODUCT_BLOCKS.map((block) => (
        <FeatureBlock key={block.id} block={block} />
      ))}

      <Box
        as="section"
        py={{ base: 16, md: 24 }}
        borderTop="1px solid"
        borderColor="#e8e8e8"
        mt={{ base: 8, md: 14 }}
      >
        <Box maxW="1140px" mx="auto" px={{ base: 4, md: 8 }}>
          <VStack textAlign="center" mb={{ base: 12, md: 16 }} spacing={4}>
            <Heading
              as="h2"
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "32px", md: "43px" }}
              fontWeight="500"
              letterSpacing="-0.028em"
              lineHeight="1.14"
              color="#141414"
            >
              {PRODUCT_HOW.title}
            </Heading>
            <Text
              fontFamily={BRAND.fontFamily}
              fontSize="16px"
              color="#6b7280"
              maxW="440px"
              lineHeight="1.6"
            >
              {PRODUCT_HOW.subtitle}
            </Text>
          </VStack>
          <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={{ base: 10, md: "46px" }}>
            {PRODUCT_HOW.steps.map((step) => (
              <Box key={step.title}>
                <Flex
                  w="46px"
                  h="46px"
                  borderRadius="13px"
                  align="center"
                  justify="center"
                  mb="22px"
                  bg={STEP_TONES[step.tone]}
                >
                  {STEP_ICONS[step.tone]}
                </Flex>
                <Heading
                  as="h4"
                  fontFamily={BRAND.fontFamily}
                  fontSize="19.5px"
                  fontWeight="500"
                  letterSpacing="-0.01em"
                  mb="11px"
                  color="#141414"
                >
                  {step.title}
                </Heading>
                <Text
                  fontFamily={BRAND.fontFamily}
                  fontSize="14.5px"
                  color="#6b7280"
                  lineHeight="1.66"
                >
                  {step.body}
                </Text>
              </Box>
            ))}
          </Grid>
        </Box>
      </Box>

      <MarketingFaq
        titleLines={[...PRODUCT_FAQ.titleLines]}
        subtitle={PRODUCT_FAQ.subtitle}
        items={[...PRODUCT_FAQ.items]}
        cta={
          <Link to="/contactUs">
            <Button
              bg="#111"
              color="white"
              borderRadius="999px"
              h="44px"
              px="22px"
              fontSize="14.5px"
              fontWeight="500"
              fontFamily={BRAND.fontFamily}
              _hover={{ opacity: 0.85 }}
            >
              Contact us
            </Button>
          </Link>
        }
      />

      <Box as="section" pt={6} pb={{ base: 16, md: 24 }}>
        <Box maxW="1140px" mx="auto" px={{ base: 4, md: 8 }}>
          <Box
            position="relative"
            overflow="hidden"
            borderRadius="22px"
            px={{ base: 6, md: "60px" }}
            py={{ base: 12, md: "74px" }}
            minH="300px"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            bg="linear-gradient(105deg,#ffffff 0%,#ffffff 46%,#f7ede2 68%,#eccfb4 100%)"
            border="1px solid"
            borderColor="#e8e8e8"
          >
            <Heading
              as="h2"
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "32px", md: "46px" }}
              fontWeight="500"
              letterSpacing="-0.03em"
              lineHeight="1.12"
              color="#141414"
              maxW="400px"
            >
              {PRODUCT_CLOSING.titleLines.map((line) => (
                <Box as="span" key={line} display="block">
                  {line}
                </Box>
              ))}
            </Heading>
            <Text
              mt="18px"
              mb="30px"
              fontFamily={BRAND.fontFamily}
              fontSize="16px"
              color="#6b7280"
            >
              {PRODUCT_CLOSING.subtitle}
            </Text>
            <Flex gap="11px" flexWrap="wrap">
              <Link to="/quick-demo">
                <Button
                  bg="#111"
                  color="white"
                  borderRadius="999px"
                  h="44px"
                  px={{ base: "18px", sm: "22px" }}
                  fontSize={{ base: "14px", sm: "14.5px" }}
                  fontWeight="500"
                  fontFamily={BRAND.fontFamily}
                  _hover={{ opacity: 0.85 }}
                >
                  {PRODUCT_CLOSING.primary}
                </Button>
              </Link>
              <Link to="/contactUs">
                <Button
                  bg="white"
                  color="#111"
                  border="1px solid"
                  borderColor="#e8e8e8"
                  borderRadius="999px"
                  h="44px"
                  px={{ base: "18px", sm: "22px" }}
                  fontSize={{ base: "14px", sm: "14.5px" }}
                  fontWeight="500"
                  fontFamily={BRAND.fontFamily}
                  _hover={{ opacity: 0.85 }}
                >
                  {PRODUCT_CLOSING.secondary}
                </Button>
              </Link>
            </Flex>
          </Box>
        </Box>
      </Box>
    </MarketingPageShell>
  );
}
