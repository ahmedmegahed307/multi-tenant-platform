import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  Heading,
  Icon,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import EnquiryFormModal from "../EnquiryFormModal";
import { fadeIn, fadeUp, staggerContainer } from "./animations";
import { BRAND, HERO_PROMPTS } from "./tokens";
import useHeroAnchor, { useElementHeight } from "./useHeroAnchor";
import "./branding.css";
import { brandShortName, isAfsgoHost } from "../../../statics/brand";

const MotionBox = motion(Box);
const MotionFlex = motion(Flex);

function TypewriterPrompt() {
  const [promptIndex, setPromptIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = HERO_PROMPTS[promptIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = fullText.slice(0, displayed.length + 1);
          setDisplayed(next);
          if (next === fullText) {
            setTimeout(() => setIsDeleting(true), 1800);
          }
        } else {
          const next = fullText.slice(0, displayed.length - 1);
          setDisplayed(next);
          if (next === "") {
            setIsDeleting(false);
            setPromptIndex((i) => (i + 1) % HERO_PROMPTS.length);
          }
        }
      },
      isDeleting ? 28 : 42
    );
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, promptIndex]);

  return (
    <Text
      fontFamily={BRAND.fontFamily}
      fontSize={{ base: "16px", md: "18px" }}
      color={BRAND.colors.text}
      fontWeight="400"
      noOfLines={2}
    >
      {displayed}
      <Box as="span" className="branding-typewriter-cursor" ml="1px">
        |
      </Box>
    </Text>
  );
}

export default function HeroSection() {
  const enquiryModal = useDisclosure();
  const { ref: canvasRef, anchor } = useHeroAnchor<HTMLDivElement>();
  const { ref: copyRef, height: copyHeight } = useElementHeight<HTMLDivElement>();

  /*
   * The strapline rests just above the hard hat and the buttons flank the face
   * below it. On short viewports the strapline would run off the top of the
   * canvas, so the stack is clamped to stay inside it.
   */
  const aboveHat = anchor.height - anchor.helmetTop;
  const clampedToCanvas = anchor.height - copyHeight - 20;
  const copyBottom =
    anchor.height && copyHeight
      ? `${Math.max(Math.min(aboveHat, clampedToCanvas), 0)}px`
      : "70%";
  const buttonsTop = anchor.height
    ? { base: `${anchor.chin + 8}px`, md: `${anchor.helmetBottom + 10}px` }
    : { base: "46%", md: "34%" };

  return (
    <>
      <Box as="section" bg="white" overflow="hidden" pb={{ base: 4, md: 6 }}>
        {/* Hero canvas — photo nearly fills viewport; copy sits on the image */}
        <Box
          position="relative"
          w="full"
          px={{ base: 5, sm: 6, md: 8, lg: 10 }}
          pt={{ base: 2, md: 3 }}
          pb={{ base: 2, md: 3 }}
        >
          <MotionBox
            ref={canvasRef}
            position="relative"
            w="full"
            h={{ base: "calc(100svh - 72px)", md: "calc(100svh - 76px)" }}
            minH={{ base: "540px", md: "600px" }}
            mx="auto"
            borderRadius={{ base: "14px", md: "20px" }}
            overflow="hidden"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            custom={0.4}
          >
            <Box
              as="img"
              src={BRAND.assets.heroImage}
              alt={`Field service engineer using ${brandShortName}`}
              position="absolute"
              inset={0}
              w="full"
              h="full"
              objectFit="cover"
              objectPosition="center 32%"
              display="block"
              pointerEvents="none"
              userSelect="none"
            />

            {/* Copy stack — bottom-aligned so it rests just above the hard hat */}
            <MotionFlex
              ref={copyRef}
              position="absolute"
              bottom={copyBottom}
              left={0}
              right={0}
              zIndex={2}
              direction="column"
              align="center"
              textAlign="center"
              px={{ base: 3, md: 6 }}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <MotionBox
                mb={{ base: 3, md: 5 }}
                maxW={{ base: "100%", md: "900px" }}
                px={{ base: 1, md: 0 }}
                variants={fadeUp}
                custom={0.5}
              >
                <Heading
                  as="h1"
                  fontFamily={BRAND.fontFamily}
                  fontSize={{ base: "19px", md: "22px", lg: "26px" }}
                  fontWeight="400"
                  letterSpacing="-0.4px"
                  lineHeight="1.35"
                  color={BRAND.colors.body}
                  whiteSpace={{ base: "normal", lg: "nowrap" }}
                >
                  The{" "}
                  <Box as="span" fontWeight="700" color={BRAND.colors.text}>
                    AI-Powered Field Service Software
                  </Box>{" "}
                  built for {isAfsgoHost ? "the" : "UK"} trades.
                </Heading>
                <Text
                  mt="10px"
                  fontFamily={BRAND.fontFamily}
                  fontSize={{ base: "17px", md: "19px", lg: "22px" }}
                  fontWeight="400"
                  letterSpacing={BRAND.typography.body.letterSpacing}
                  lineHeight="1.4"
                  color={BRAND.colors.body}
                  whiteSpace={{ base: "normal", lg: "nowrap" }}
                >
                  Less guessing in the van. Less chasing in the office.
                </Text>
              </MotionBox>


            </MotionFlex>

            {/* CTAs sit either side of the engineer so his face stays clear */}
            <MotionFlex
              position="absolute"
              top={buttonsTop}
              left={0}
              right={0}
              mx="auto"
              w="full"
              maxW={{ base: "320px", sm: "460px", md: "640px", lg: "720px" }}
              px={{ base: 3, md: 0 }}
              zIndex={2}
              align="center"
              justify="space-between"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.8}
            >
              <Button
                onClick={enquiryModal.onOpen}
                bg="black"
                color="white"
                borderRadius={BRAND.button.radius}
                h={{ base: "40px", sm: BRAND.button.height }}
                px={{ base: "16px", sm: BRAND.button.px }}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight="500"
                fontFamily={BRAND.fontFamily}
                flexShrink={0}
                _hover={{ bg: "gray.800" }}
              >
                Start for free
              </Button>
              <Link to="/quick-demo">
                <Button
                  bg="white"
                  color="black"
                  border="1px solid"
                  borderColor="blackAlpha.300"
                  borderRadius={BRAND.button.radius}
                  h={{ base: "40px", sm: BRAND.button.height }}
                  px={{ base: "16px", sm: BRAND.button.px }}
                  fontSize={{ base: "14px", sm: "16px" }}
                  fontWeight="500"
                  fontFamily={BRAND.fontFamily}
                  flexShrink={0}
                  _hover={{ bg: "gray.50" }}
                >
                  Talk to sales
                </Button>
              </Link>
            </MotionFlex>


            <MotionBox
              position="absolute"
              bottom={{ base: "11%", md: "13%" }}
              left="50%"
              transform="translateX(-50%)"
              w={{ base: "94%", md: "72%", lg: "64%" }}
              maxW="720px"
              zIndex={3}
              bg="white"
              borderRadius="20px"
              p={{ base: 4, md: 5 }}
              boxShadow="0 20px 60px rgba(0,0,0,0.12)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: [0.6, 0, 0.4, 1] }}
            >
              <Flex align="center" justify="space-between" gap={3}>
                <TypewriterPrompt />
                <Flex
                  align="center"
                  justify="center"
                  bg="black"
                  color="white"
                  borderRadius="full"
                  w="36px"
                  h="36px"
                  flexShrink={0}
                >
                  <Icon as={ArrowForwardIcon} boxSize={4} />
                </Flex>
              </Flex>
            </MotionBox>
          </MotionBox>
        </Box>
      </Box>

      <EnquiryFormModal
        isOpen={enquiryModal.isOpen}
        onClose={enquiryModal.onClose}
        plan="Professional"
        billingPeriod="monthly"
      />
    </>
  );
}
