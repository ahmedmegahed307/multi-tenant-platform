import type { ReactNode } from "react";
import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import { BRAND } from "./tokens";
import "./branding.css";

interface DotHeroProps {
  chip: string;
  title: string;
  titleLines?: string[];
  subtitle: string;
  /** Buttons or links shown under the subtitle */
  children?: ReactNode;
}

/** PM-style centered hero with soft dotted background */
export default function DotHero({
  chip,
  title,
  titleLines,
  subtitle,
  children,
}: DotHeroProps) {
  const lines = titleLines ?? title.split("\n");

  return (
    <Box
      as="section"
      className="branding-dot-hero"
      pt={{ base: 16, md: 24 }}
      pb={{ base: 14, md: 20 }}
      textAlign="center"
    >
      <VStack
        position="relative"
        maxW="1140px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        spacing={0}
      >
        <Box
          as="span"
          display="inline-block"
          px="14px"
          py="5px"
          borderRadius="full"
          bg="#eef2f7"
          color="#3f4a5a"
          fontSize="13px"
          fontWeight="500"
          fontFamily={BRAND.fontFamily}
        >
          {chip}
        </Box>

        <Heading
          as="h1"
          mt={{ base: 5, md: 7 }}
          mb={{ base: 4, md: 5 }}
          fontFamily={BRAND.fontFamily}
          fontSize={{ base: "38px", md: "58px", lg: "66px" }}
          fontWeight="500"
          letterSpacing="-0.032em"
          lineHeight="1.08"
          color="#141414"
        >
          {lines.map((line, i) => (
            <Box as="span" key={line} display="block">
              {line}
            </Box>
          ))}
        </Heading>

        <Text
          fontFamily={BRAND.fontFamily}
          fontSize={{ base: "16px", md: "17px" }}
          color="#6b7280"
          maxW="600px"
          lineHeight="1.62"
        >
          {subtitle}
        </Text>

        {children && (
          <Box w="full" mt={{ base: 7, md: 9 }}>
            {children}
          </Box>
        )}
      </VStack>
    </Box>
  );
}
