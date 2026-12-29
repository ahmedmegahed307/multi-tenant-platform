import {
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { HOME_INTEGRATIONS } from "./homeContent";
import { BRAND } from "./tokens";
import { brandShortName } from "../../../statics/brand";

function PlayIcon() {
  return (
    <Box
      as="svg"
      viewBox="0 0 24 24"
      w="22px"
      h="22px"
      fill="white"
      ml="2px"
    >
      <path d="M8 5v14l11-7z" />
    </Box>
  );
}

export default function IntegrationsSection() {
  return (
    <Box as="section" id="integration" position="relative" overflow="hidden" py={{ base: 10, md: 16 }}>
      <Box maxW={BRAND.containerMaxW} mx="auto" px={{ base: 4, md: 6 }}>
        <Box
          position="relative"
          borderRadius="24px"
          overflow="hidden"
          minH={{ base: "auto", lg: "560px" }}
        >
          <Box
            position="absolute"
            inset={0}
            bgImage={`url(${HOME_INTEGRATIONS.landscapeImage})`}
            bgSize="cover"
            bgPosition="center"
          />
          <Box
            position="absolute"
            inset={0}
            bg="linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.35) 70%, rgba(255,255,255,0.15) 100%)"
          />

          <Flex
            position="relative"
            direction={{ base: "column", lg: "row" }}
            align="center"
            gap={{ base: 10, lg: 12 }}
            p={{ base: 6, md: 10, lg: 12 }}
            minH={{ lg: "560px" }}
          >
            <VStack align="start" spacing={0} flex="1" maxW={{ lg: "420px" }}>
              <Heading
                as="h2"
                fontFamily={BRAND.fontFamily}
                fontSize={{ base: "32px", md: "40px" }}
                fontWeight="500"
                letterSpacing="-1.6px"
                lineHeight="1.15"
                color="#141414"
              >
                {HOME_INTEGRATIONS.titleLines.map((line) => (
                  <Box as="span" key={line} display="block">
                    {line}
                  </Box>
                ))}
              </Heading>
              <Text
                mt={4}
                fontFamily={BRAND.fontFamily}
                fontSize="16.5px"
                color="#6b7280"
                lineHeight="1.62"
              >
                {HOME_INTEGRATIONS.subtitle}
              </Text>

              <Box
                w="full"
                borderTop="1px dashed"
                borderColor="#d8d8d8"
                mt={8}
                pt={7}
              >
                <VStack align="stretch" spacing={5}>
                  {HOME_INTEGRATIONS.steps.map((step, index) => (
                    <HStack key={step} spacing={4} align="center">
                      <Flex
                        w="28px"
                        h="28px"
                        borderRadius="full"
                        bg="#8ecfff"
                        color="white"
                        align="center"
                        justify="center"
                        fontSize="13px"
                        fontWeight="600"
                        flexShrink={0}
                        fontFamily={BRAND.fontFamily}
                      >
                        {index + 1}
                      </Flex>
                      <Text
                        fontFamily={BRAND.fontFamily}
                        fontSize="15.5px"
                        color="#4b5563"
                        fontWeight="500"
                      >
                        {step}
                      </Text>
                    </HStack>
                  ))}
                </VStack>
              </Box>

              <Link to={HOME_INTEGRATIONS.ctaTo}>
                <Button
                  mt={8}
                  bg="black"
                  color="white"
                  borderRadius={BRAND.button.radius}
                  h={BRAND.button.height}
                  px={BRAND.button.px}
                  fontFamily={BRAND.fontFamily}
                  fontWeight="500"
                  _hover={{ bg: "gray.800" }}
                >
                  {HOME_INTEGRATIONS.cta}
                </Button>
              </Link>
            </VStack>

            <Box flex="1.2" w="full" position="relative">
              <Box
                borderRadius="18px"
                overflow="hidden"
                boxShadow="0 24px 60px rgba(0,0,0,0.18)"
                bg="white"
              >
                <Box
                  as="img"
                  src={HOME_INTEGRATIONS.dashboardImage}
                  alt={`${brandShortName} dashboard`}
                  w="full"
                  h="auto"
                  display="block"
                />
              </Box>
              <Flex
                position="absolute"
                top="50%"
                left="50%"
                transform="translate(-50%, -50%)"
                w="64px"
                h="64px"
                borderRadius="full"
                bg="blackAlpha.700"
                align="center"
                justify="center"
                backdropFilter="blur(4px)"
                pointerEvents="none"
              >
                <PlayIcon />
              </Flex>
            </Box>
          </Flex>
        </Box>
      </Box>
    </Box>
  );
}
