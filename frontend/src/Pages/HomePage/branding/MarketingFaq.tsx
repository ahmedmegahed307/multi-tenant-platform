import { useState, type ReactNode } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { BRAND } from "./tokens";

type FaqItem = { q: string; a: ReactNode };

export default function MarketingFaq({
  titleLines,
  subtitle,
  items,
  cta,
}: {
  titleLines: string[];
  subtitle: string;
  items: FaqItem[];
  cta?: ReactNode;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Box as="section" py={{ base: 16, md: 24 }} borderTop="1px solid" borderColor="#e8e8e8">
      <Flex
        maxW="1140px"
        mx="auto"
        px={{ base: 4, md: 8 }}
        direction={{ base: "column", lg: "row" }}
        gap={{ base: 10, lg: "70px" }}
        align="start"
      >
        <Box flex="0.85" maxW={{ lg: "420px" }}>
          <Text
            as="h2"
            fontFamily={BRAND.fontFamily}
            fontSize={{ base: "32px", md: "43px" }}
            fontWeight="500"
            letterSpacing="-0.028em"
            lineHeight="1.14"
            color="#141414"
          >
            {titleLines.map((line) => (
              <Box as="span" key={line} display="block">
                {line}
              </Box>
            ))}
          </Text>
          <Text
            mt={5}
            fontFamily={BRAND.fontFamily}
            fontSize="15.5px"
            color="#6b7280"
            lineHeight="1.66"
            maxW="280px"
          >
            {subtitle}
          </Text>
          {cta && <Box mt={7}>{cta}</Box>}
        </Box>

        <Box flex="1.15" w="full" bg="#f6f6f6" borderRadius="20px" p="12px">
          {items.map((item, index) => {
            const open = openIndex === index;
            return (
              <Box
                key={item.q}
                bg="white"
                borderRadius="13px"
                mb={index === items.length - 1 ? 0 : "9px"}
                overflow="hidden"
              >
                <Button
                  variant="unstyled"
                  w="full"
                  h="auto"
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                  gap={5}
                  px="22px"
                  py="19px"
                  fontFamily={BRAND.fontFamily}
                  fontSize="15px"
                  fontWeight="500"
                  color="#141414"
                  textAlign="left"
                  whiteSpace="normal"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <Text as="span" flex={1}>
                    {item.q}
                  </Text>
                  <Text
                    as="span"
                    fontSize="17px"
                    color="#9ca3af"
                    flexShrink={0}
                    transform={open ? "rotate(45deg)" : undefined}
                    transition="transform 0.2s"
                  >
                    +
                  </Text>
                </Button>
                {open && (
                  <Text
                    as="div"
                    px="22px"
                    pb="21px"
                    fontFamily={BRAND.fontFamily}
                    fontSize="14px"
                    color="#6b7280"
                    lineHeight="1.68"
                    sx={{ strong: { color: "#141414", fontWeight: 600 } }}
                  >
                    {item.a}
                  </Text>
                )}
              </Box>
            );
          })}
        </Box>
      </Flex>
    </Box>
  );
}
