import { Flex, Image } from "@chakra-ui/react";
import { BRAND } from "./tokens";

export default function LogoStrip() {
  return (
    <Flex
      maxW={BRAND.containerMaxW}
      mx="auto"
      px={{ base: 4, md: 6 }}
      py={{ base: 8, md: 10 }}
      gap={{ base: 6, md: 10 }}
      align="center"
      justify="center"
      flexWrap="wrap"
      opacity={0.55}
      filter="grayscale(1)"
    >
      {BRAND.assets.partnerLogos.map((logo) => (
        <Image
          key={logo.alt}
          src={logo.src}
          alt={logo.alt}
          h={{ base: "24px", md: "32px" }}
          w="auto"
          objectFit="contain"
        />
      ))}
    </Flex>
  );
}
