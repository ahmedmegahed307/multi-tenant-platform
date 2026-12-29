import { Box, Flex, Grid, Heading, Text } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { HOME_FEATURES } from "./homeContent";
import { BRAND } from "./tokens";

type Feature = (typeof HOME_FEATURES.items)[number];

function SendDot({ size }: { size: string }) {
  return (
    <Flex
      align="center"
      justify="center"
      w={size}
      h={size}
      borderRadius="full"
      bg="#111"
      color="white"
      fontSize="14px"
      flexShrink={0}
      aria-hidden
    >
      →
    </Flex>
  );
}

function FeatureCard({
  feature,
  index,
  wide,
}: {
  feature: Feature;
  index: number;
  wide: boolean;
}) {
  return (
    <Flex
      as={Link}
      /* Lands on the matching block on the product page. */
      to={`/product#${feature.id}`}
      gridColumn={{ base: "auto", lg: wide ? "span 3" : "span 2" }}
      direction="column"
      bg="white"
      border="1px solid"
      borderColor={BRAND.colors.line}
      borderRadius="16px"
      p="26px 26px 22px"
      color={BRAND.colors.ink}
      boxShadow="0 1px 2px rgba(0,0,0,0.03)"
      transition="border-color .15s, box-shadow .15s, transform .15s"
      _hover={{
        borderColor: "#c9c9c9",
        boxShadow: "0 8px 22px rgba(0,0,0,0.07)",
        transform: "translateY(-2px)",
        textDecoration: "none",
      }}
    >
      <Flex align="center" justify="space-between" mb="26px">
        <Text
          fontFamily={BRAND.fontFamily}
          fontSize="34px"
          fontWeight="500"
          letterSpacing="-0.03em"
          color="#c4c8ce"
          lineHeight="1"
        >
          {index + 1}
        </Text>
        <Flex
          align="center"
          gap="7px"
          px="14px"
          py="6px"
          borderRadius="999px"
          bg="#111"
          color="white"
          fontFamily={BRAND.fontFamily}
          fontSize="12.5px"
          fontWeight="500"
        >
          <Box w="6px" h="6px" borderRadius="full" bg="#7dd3a0" flexShrink={0} />
          {feature.chip}
        </Flex>
      </Flex>

      <Heading
        as="h3"
        fontFamily={BRAND.fontFamily}
        fontSize="24px"
        fontWeight="500"
        letterSpacing="-0.018em"
        lineHeight="1.3"
        mt="16px"
        mb="12px"
      >
        {feature.titleLines.map((line) => (
          <Box as="span" key={line} display="block">
            {line}
          </Box>
        ))}
      </Heading>
      <Text
        fontFamily={BRAND.fontFamily}
        fontSize="14.5px"
        color={BRAND.colors.inkSoft}
        lineHeight="1.65"
        flex="1 1 auto"
      >
        {feature.body}
      </Text>

      <Flex
        align="center"
        justify="space-between"
        gap={3}
        mt="26px"
        pt="18px"
        borderTop="1px solid"
        borderColor={BRAND.colors.line}
        fontFamily={BRAND.fontFamily}
        fontSize="14px"
        fontWeight="500"
      >
        {HOME_FEATURES.cta}
        <SendDot size="31px" />
      </Flex>
    </Flex>
  );
}

export default function FeaturesSection() {
  return (
    <Box as="section" id="features" bg="white">
      <Box
        maxW={BRAND.contentMaxW}
        mx="auto"
        px={{ base: 4, md: 8 }}
        pt={{ base: 20, md: "120px" }}
        textAlign="center"
      >
        <Heading
          as="h2"
          fontFamily={BRAND.fontFamily}
          fontSize={{ base: "33px", lg: "46px" }}
          fontWeight="500"
          letterSpacing="-0.03em"
          lineHeight="1.16"
          maxW="900px"
          mx="auto"
          color={BRAND.colors.ink}
        >
          <Box as="span" color="#a6abb3">
            {HOME_FEATURES.headlineMuted}
          </Box>{" "}
          {HOME_FEATURES.headlineDark}
        </Heading>
        <Text
          fontFamily={BRAND.fontFamily}
          fontSize="16.5px"
          color={BRAND.colors.inkSoft}
          maxW="520px"
          mx="auto"
          mt="22px"
          lineHeight="1.65"
        >
          {HOME_FEATURES.lede}
        </Text>
      </Box>

      {/* 3 cards on top, 2 wider cards below */}
      <Grid
        maxW={BRAND.contentMaxW}
        mx="auto"
        px={{ base: 4, md: 8 }}
        pt="54px"
        pb={{ base: 16, md: "96px" }}
        templateColumns={{ base: "1fr", lg: "repeat(6, 1fr)" }}
        gap={{ base: "18px", lg: "22px" }}
      >
        {HOME_FEATURES.items.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            index={index}
            wide={index >= 3}
          />
        ))}
      </Grid>
    </Box>
  );
}
