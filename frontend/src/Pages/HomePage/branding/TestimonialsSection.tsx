import { Box, Heading, Text, VStack } from "@chakra-ui/react";
import TestimonialCarousel from "../TestimonialCarousel";
import { HOME_TESTIMONIALS_COPY } from "./homeContent";
import { BRAND } from "./tokens";

export default function TestimonialsSection() {
  return (
    <Box as="section" bg="white" py={{ base: 16, md: 24 }}>
      <VStack
        spacing={3}
        textAlign="center"
        maxW={BRAND.containerMaxW}
        mx="auto"
        px={{ base: 4, md: 6 }}
        mb={{ base: 10, md: 12 }}
      >
        <Heading
          as="h2"
          fontFamily={BRAND.fontFamily}
          fontSize={{ base: "32px", md: "40px" }}
          fontWeight="500"
          letterSpacing="-1.6px"
          color="#141414"
        >
          {HOME_TESTIMONIALS_COPY.title}
        </Heading>
        {HOME_TESTIMONIALS_COPY.subtitle && (
          <Text
            fontFamily={BRAND.fontFamily}
            fontSize="17px"
            color="#6b7280"
            maxW="560px"
            lineHeight="1.6"
          >
            {HOME_TESTIMONIALS_COPY.subtitle}
          </Text>
        )}
      </VStack>

      <Box maxW={BRAND.containerMaxW} mx="auto" px={{ base: 4, md: 6 }}>
        <TestimonialCarousel />
      </Box>
    </Box>
  );
}
