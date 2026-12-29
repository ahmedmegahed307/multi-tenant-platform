import { useEffect } from "react";
import { Box, Button, Grid, Heading, Tag, Text, VStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import MarketingPageShell from "../branding/MarketingPageShell";
import MarketingPageCta from "../branding/MarketingPageCta";
import PageHero from "../branding/PageHero";
import { SOLUTIONS } from "../branding/marketingContent";
import { BRAND } from "../branding/tokens";
import { brandShortName, isAfsgoHost } from "../../../statics/brand";

export default function SolutionsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MarketingPageShell>
      <PageHero
        title="Solutions"
        subtitle={`Whether you're a solo gas engineer or a multi-trade contractor, ${brandShortName} adapts to how ${isAfsgoHost ? "field teams" : "UK field teams"} actually work.`}
      />

      <Box as="section" bg="white" py={{ base: 12, md: 20 }}>
        <Box maxW={BRAND.containerMaxW} mx="auto" px={{ base: 4, md: 6 }}>
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }} gap={6}>
            {SOLUTIONS.map((solution) => (
              <VStack
                key={solution.title}
                align="start"
                spacing={4}
                p={{ base: 6, md: 8 }}
                bg={BRAND.colors.bg}
                borderRadius="20px"
                border="1px solid"
                borderColor="blackAlpha.50"
                h="full"
              >
                <Tag
                  size="sm"
                  borderRadius="full"
                  bg="black"
                  color="white"
                  fontFamily={BRAND.fontFamily}
                >
                  {solution.tag}
                </Tag>
                <Heading
                  as="h3"
                  fontFamily={BRAND.fontFamily}
                  fontSize={{ base: "22px", md: "24px" }}
                  fontWeight={BRAND.typography.h6.weight}
                  color={BRAND.colors.text}
                >
                  {solution.title}
                </Heading>
                <Text
                  fontFamily={BRAND.fontFamily}
                  fontSize={BRAND.typography.body.size}
                  color={BRAND.colors.body}
                  lineHeight={BRAND.typography.body.lineHeight}
                >
                  {solution.description}
                </Text>
              </VStack>
            ))}
          </Grid>

          <VStack mt={{ base: 10, md: 14 }} spacing={4} textAlign="center">
            <Text
              fontFamily={BRAND.fontFamily}
              fontSize={BRAND.typography.body.size}
              color={BRAND.colors.body}
              maxW="560px"
            >
              Need industry-specific detail? Our industries page covers trade
              workflows in more depth — content to be expanded with your team.
            </Text>
            <Link to="/industries">
              <Button
                bg="black"
                color="white"
                borderRadius={BRAND.button.radius}
                h={BRAND.button.height}
                px={BRAND.button.px}
                fontFamily={BRAND.fontFamily}
                fontWeight="500"
                _hover={{ bg: "gray.800" }}
              >
                View industries
              </Button>
            </Link>
          </VStack>
        </Box>
      </Box>

      <MarketingPageCta />
    </MarketingPageShell>
  );
}
