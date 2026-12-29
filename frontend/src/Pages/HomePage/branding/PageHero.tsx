import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import { BRAND } from "./tokens";
import "./branding.css";

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <Box
      bg={BRAND.colors.bg}
      className="branding-page-hero-bg"
      pt={{ base: 12, md: 16 }}
      pb={{ base: 10, md: 14 }}
    >
      <VStack
        maxW={BRAND.containerMaxW}
        mx="auto"
        px={{ base: 4, md: 6 }}
        spacing={3}
        align="start"
      >
        <Heading
          as="h1"
          fontFamily={BRAND.fontFamily}
          fontSize={{ base: "32px", md: BRAND.typography.h2.size }}
          fontWeight={BRAND.typography.h2.weight}
          letterSpacing={BRAND.typography.h2.letterSpacing}
          color={BRAND.colors.text}
        >
          {title}
        </Heading>
        {subtitle && (
          <Text
            fontFamily={BRAND.fontFamily}
            fontSize={BRAND.typography.body.size}
            color={BRAND.colors.body}
            maxW="640px"
          >
            {subtitle}
          </Text>
        )}
      </VStack>
    </Box>
  );
}
