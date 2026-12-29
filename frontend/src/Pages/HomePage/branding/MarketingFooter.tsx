import {
  Box,
  Divider,
  Flex,
  Grid,
  Heading,
  Link as ChakraLink,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import HomePageLogo from "../../../assets/icons/homepage/HomePageLogo";
import { useSamePageNav } from "./scrollTo";
import { BRAND } from "./tokens";

import { FOOTER_LEGAL, FOOTER_PLATFORM, FOOTER_RESOURCES } from "./navConfig";
import { brandName, supportEmail, isAfsgoHost } from "../../../statics/brand";

const OFFICES = [
  {
    country: "United Kingdom",
    lines: [
      "Innovation Centre, Gallows Hill",
      "Warwick, CV34 6UW",
      "United Kingdom",
    ],
  },
  {
    country: "Ireland",
    lines: [
      "Unit 5, Leopardstown Office Park",
      "Sandyford, Dublin 18",
      "Ireland",
    ],
  },
];

const VISIBLE_OFFICES = isAfsgoHost
  ? OFFICES.filter((office) => office.country !== "United Kingdom")
  : OFFICES;

export default function MarketingFooter() {
  const handleNavClick = useSamePageNav();

  return (
    <Box as="footer" bg="#0a0a0a" color="white" pt={{ base: 12, md: 16 }} pb={8}>
      <Box maxW={BRAND.containerMaxW} mx="auto" px={{ base: 4, md: 6 }}>
        <Grid
          templateColumns={{
            base: "1fr",
            md: "1.4fr repeat(3, 1fr)",
          }}
          gap={{ base: 10, md: 8 }}
          mb={12}
        >
          <VStack align="start" spacing={4}>
            <Box as={Link} to="/" onClick={() => handleNavClick("/")}>
              <HomePageLogo height={36} />
            </Box>
            <Text
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "26px", md: "31px" }}
              fontWeight="500"
              letterSpacing="-0.02em"
              lineHeight="1.3"
              color="white"
              maxW="380px"
            >
              AI for the engineer standing at the unit.
            </Text>
            <Text pt={2} fontSize="17px" color="#f5f5f5" overflowWrap="anywhere">
              {supportEmail}
            </Text>
          </VStack>

          <FooterColumn title="Platform" links={[...FOOTER_PLATFORM]} />
          <FooterColumn title="Resources" links={[...FOOTER_RESOURCES]} />
          <FooterColumn title="Legal" links={[...FOOTER_LEGAL]} />
        </Grid>

        <Divider borderColor="whiteAlpha.200" mb={8} />

        <Grid
          templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
          gap={6}
          mb={8}
        >
          {VISIBLE_OFFICES.map((office) => (
            <Box key={office.country}>
              <Text
                fontFamily={BRAND.fontFamily}
                fontSize="16.5px"
                fontWeight="600"
                color="white"
                mb="12px"
              >
                {office.country}
              </Text>
              {office.lines.map((line) => (
                <Text
                  key={line}
                  fontSize="15.5px"
                  color="#cfcfcf"
                  lineHeight="1.7"
                >
                  {line}
                </Text>
              ))}
            </Box>
          ))}
        </Grid>

        <Divider borderColor="whiteAlpha.200" mb={6} />

        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="center"
          gap={3}
        >
          <Text fontSize="15px" color="#b5b5b5">
            © {brandName} {new Date().getFullYear()} — All rights reserved
          </Text>
        </Flex>
      </Box>
    </Box>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  const handleNavClick = useSamePageNav();

  return (
    <VStack align="start" spacing="14px">
      <Text
        fontFamily={BRAND.fontFamily}
        fontSize="15.5px"
        fontWeight="600"
        letterSpacing="0.01em"
        color="#c2c2c2"
        mb="6px"
      >
        {title}
      </Text>
      {links.map((link) => (
        <ChakraLink
          key={link.label}
          as={Link}
          to={link.to}
          onClick={() => handleNavClick(link.to)}
          fontFamily={BRAND.fontFamily}
          fontSize="17px"
          color="#f5f5f5"
          _hover={{ opacity: 0.7, textDecoration: "none" }}
        >
          {link.label}
        </ChakraLink>
      ))}
    </VStack>
  );
}
