import { useEffect } from "react";
import {
  Box,
  Flex,
  Grid,
  Heading,
  HStack,
  Tag,
  Text,
  VStack,
} from "@chakra-ui/react";
import MarketingPageShell from "../branding/MarketingPageShell";
import MarketingPageCta from "../branding/MarketingPageCta";
import PageHero from "../branding/PageHero";
import LogoStrip from "../branding/LogoStrip";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATION_STEPS,
} from "../branding/marketingContent";
import { BRAND } from "../branding/tokens";
import { brandShortName } from "../../../statics/brand";

export default function IntegrationPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MarketingPageShell>
      <PageHero
        title="Integration"
        subtitle={`${brandShortName} plugs into the tools your office already uses — no rip-and-replace migration required.`}
      />

      <Box as="section" bg="white" py={{ base: 12, md: 20 }}>
        <Flex
          maxW={BRAND.containerMaxW}
          mx="auto"
          px={{ base: 4, md: 6 }}
          direction={{ base: "column", lg: "row" }}
          gap={{ base: 10, lg: 16 }}
          align="center"
        >
          <VStack align="start" flex={1} spacing={6}>
            <Heading
              as="h2"
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "28px", md: BRAND.typography.h2.size }}
              fontWeight={BRAND.typography.h2.weight}
              color={BRAND.colors.text}
            >
              Get connected in three steps
            </Heading>

            <VStack align="stretch" spacing={5} w="full">
              {INTEGRATION_STEPS.map((step) => (
                <HStack key={step.number} align="start" spacing={4}>
                  <Flex
                    w="32px"
                    h="32px"
                    borderRadius="full"
                    bg="black"
                    color="white"
                    align="center"
                    justify="center"
                    fontSize="14px"
                    fontWeight="600"
                    flexShrink={0}
                    fontFamily={BRAND.fontFamily}
                  >
                    {step.number}
                  </Flex>
                  <Box>
                    <Text
                      fontFamily={BRAND.fontFamily}
                      fontSize="16px"
                      fontWeight="600"
                      color={BRAND.colors.text}
                      mb={1}
                    >
                      {step.title}
                    </Text>
                    <Text
                      fontFamily={BRAND.fontFamily}
                      fontSize={BRAND.typography.bodySm.size}
                      color={BRAND.colors.body}
                    >
                      {step.detail}
                    </Text>
                  </Box>
                </HStack>
              ))}
            </VStack>
          </VStack>

          <Box
            flex={1}
            w="full"
            borderRadius="20px"
            overflow="hidden"
            boxShadow="0 20px 60px rgba(0,0,0,0.08)"
          >
            <Box
              as="img"
              src="https://framerusercontent.com/images/RpPzk7y869q0E3wAV5v25QFy64.png?width=2880&height=1920"
              alt={`${brandShortName} dashboard preview`}
              w="full"
              h="auto"
              display="block"
            />
          </Box>
        </Flex>
      </Box>

      <Box as="section" bg={BRAND.colors.bg} py={{ base: 12, md: 20 }}>
        <Box maxW={BRAND.containerMaxW} mx="auto" px={{ base: 4, md: 6 }}>
          <Heading
            as="h2"
            fontFamily={BRAND.fontFamily}
            fontSize={{ base: "28px", md: BRAND.typography.h2.size }}
            fontWeight={BRAND.typography.h2.weight}
            color={BRAND.colors.text}
            mb={{ base: 8, md: 10 }}
            textAlign="center"
          >
            Supported categories
          </Heading>

          <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={6}>
            {INTEGRATION_CATEGORIES.map((category) => (
              <VStack
                key={category.title}
                align="start"
                spacing={4}
                p={6}
                bg="white"
                borderRadius="16px"
                border="1px solid"
                borderColor="blackAlpha.50"
                h="full"
              >
                <Heading
                  as="h3"
                  fontFamily={BRAND.fontFamily}
                  fontSize={BRAND.typography.h6.size}
                  fontWeight={BRAND.typography.h6.weight}
                  color={BRAND.colors.text}
                >
                  {category.title}
                </Heading>
                <Text
                  fontFamily={BRAND.fontFamily}
                  fontSize={BRAND.typography.bodySm.size}
                  color={BRAND.colors.body}
                  lineHeight="1.6"
                >
                  {category.description}
                </Text>
                <HStack flexWrap="wrap" gap={2}>
                  {category.tools.map((tool) => (
                    <Tag
                      key={tool}
                      size="sm"
                      borderRadius="full"
                      bg="blackAlpha.50"
                      color={BRAND.colors.text}
                      fontFamily={BRAND.fontFamily}
                    >
                      {tool}
                    </Tag>
                  ))}
                </HStack>
              </VStack>
            ))}
          </Grid>
        </Box>
      </Box>

      <Box py={{ base: 8, md: 12 }}>
        <LogoStrip />
      </Box>

      <MarketingPageCta />
    </MarketingPageShell>
  );
}
