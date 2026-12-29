import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Box,
  Flex,
  Grid,
  Heading,
  Text,
  VStack,
  useBreakpointValue,
} from "@chakra-ui/react";
import { HOME_AUDIENCES } from "./homeContent";
import { BRAND } from "./tokens";

const TABS = HOME_AUDIENCES.tabs;
/**
 * Framer "Built for every marketing team" keeps a pinned stage while
 * the track is ~2 viewports tall and swaps the active panel in place.
 * @see https://ukfstests.framer.website/
 */
/* Ten trades now, so each gets a shorter slice of scroll than the old three. */
const VH_PER_TAB = 40;

type AudienceTab = (typeof TABS)[number];

function AudienceCopy({ tab }: { tab: AudienceTab }) {
  return (
    <Box>
      <Heading
        as="h3"
        fontFamily={BRAND.fontFamily}
        fontSize={{ base: "26px", md: "31px" }}
        fontWeight="500"
        letterSpacing="-0.024em"
        lineHeight="1.18"
        color="#141414"
      >
        {tab.heading}
      </Heading>
      <Text
        fontFamily={BRAND.fontFamily}
        fontSize="15px"
        color="#6b7280"
        lineHeight="1.7"
        mt={4}
      >
        {tab.body}
      </Text>
    </Box>
  );
}

function AudienceCards({ tab }: { tab: AudienceTab }) {
  return (
    <Flex
      direction="column"
      gap="11px"
      bg="#f6f6f6"
      borderRadius="16px"
      p="20px"
      minH="300px"
    >
      {tab.bullets.map((item) => (
        <Flex
          key={item.title}
          align="center"
          gap="12px"
          bg="white"
          borderRadius="10px"
          px="15px"
          py="13px"
          boxShadow="0 2px 8px rgba(0,0,0,0.05)"
        >
          <Flex
            w="32px"
            h="32px"
            borderRadius="8px"
            bg="#f0f2f4"
            align="center"
            justify="center"
            flexShrink={0}
            fontSize={item.icon.length > 2 ? "11px" : "14px"}
            fontWeight={item.icon.length > 2 ? "700" : "500"}
            fontFamily={BRAND.fontFamily}
            color="#141414"
            lineHeight="1"
          >
            {item.icon}
          </Flex>
          <Box>
            <Text
              fontFamily={BRAND.fontFamily}
              fontSize="13px"
              fontWeight="600"
              color="#141414"
              lineHeight="1.3"
            >
              {item.title}
            </Text>
            <Text
              fontFamily={BRAND.fontFamily}
              fontSize="11.5px"
              color="#9ca3af"
              mt="2px"
            >
              {item.detail}
            </Text>
          </Box>
        </Flex>
      ))}
    </Flex>
  );
}

function StackedPanels({
  activeIndex,
  render,
}: {
  activeIndex: number;
  render: (tab: AudienceTab) => ReactNode;
}) {
  return (
    <Box display="grid">
      {TABS.map((tab, index) => {
        const isActive = index === activeIndex;
        return (
          <Box
            key={tab.id}
            gridArea="1 / 1"
            opacity={isActive ? 1 : 0}
            visibility={isActive ? "visible" : "hidden"}
            transform={isActive ? "translateY(0)" : "translateY(10px)"}
            transition="opacity 0.28s ease, transform 0.28s ease, visibility 0.28s ease"
            pointerEvents={isActive ? "auto" : "none"}
          >
            {render(tab)}
          </Box>
        );
      })}
    </Box>
  );
}

type PinMode = "before" | "pin" | "after";

export default function AudiencesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pinMode, setPinMode] = useState<PinMode>("before");
  const isDesktop = useBreakpointValue({ base: false, lg: true }) ?? false;

  useEffect(() => {
    if (!isDesktop) {
      setPinMode("before");
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = track.offsetHeight - vh;

      if (rect.top > 0) {
        setPinMode("before");
        setActiveIndex(0);
        return;
      }

      if (rect.bottom <= vh) {
        setPinMode("after");
        setActiveIndex(TABS.length - 1);
        return;
      }

      setPinMode("pin");

      if (scrollable <= 0) {
        setActiveIndex(0);
        return;
      }

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const next =
        progress >= 0.999
          ? TABS.length - 1
          : Math.min(TABS.length - 1, Math.floor(progress * TABS.length));
      setActiveIndex((prev) => (prev === next ? prev : next));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isDesktop]);

  const selectIndex = (index: number) => {
    if (!isDesktop) {
      setActiveIndex(index);
      return;
    }

    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    const startY = track.getBoundingClientRect().top + window.scrollY;
    const slice = scrollable / TABS.length;
    window.scrollTo({
      top: startY + slice * index + slice * 0.35,
      behavior: "smooth",
    });
  };

  const stagePosition =
    !isDesktop || pinMode === "before"
      ? "relative"
      : pinMode === "pin"
        ? "fixed"
        : "absolute";

  const stageStyle =
    isDesktop && pinMode === "after"
      ? { top: "auto", bottom: 0, left: 0, right: 0 }
      : isDesktop && pinMode === "pin"
        ? { top: 0, left: 0, right: 0 }
        : undefined;

  return (
    <Box
      as="section"
      ref={trackRef}
      bg="white"
      position="relative"
      h={{ base: "auto", lg: `${100 + (TABS.length - 1) * VH_PER_TAB}vh` }}
    >
      <Box
        position={stagePosition}
        style={stageStyle}
        h={{ base: "auto", lg: "100vh" }}
        w="full"
        bg="white"
        zIndex={2}
        display="flex"
        alignItems="center"
        py={{ base: 16, lg: 0 }}
      >
        <Box
          maxW={BRAND.containerMaxW}
          mx="auto"
          px={{ base: 4, md: 6 }}
          w="full"
        >
          <VStack spacing={4} textAlign="center" mb={{ base: 10, md: 14 }}>
            <Heading
              as="h2"
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "32px", md: "40px" }}
              fontWeight="500"
              letterSpacing="-1.6px"
              lineHeight="1.15"
              color="#141414"
            >
              {HOME_AUDIENCES.title}
            </Heading>
            <Text
              fontFamily={BRAND.fontFamily}
              fontSize="16px"
              color="#6b7280"
              maxW="560px"
              lineHeight="1.6"
            >
              {HOME_AUDIENCES.subtitle}
            </Text>
          </VStack>

          <Grid
            templateColumns={{ base: "1fr", lg: "0.62fr 1.28fr 1.5fr" }}
            gap={{ base: 8, lg: "44px" }}
            alignItems="start"
          >
            <Flex
              direction={{ base: "row", lg: "column" }}
              align="stretch"
              gap={{ base: 2, lg: "19px" }}
              pt={1}
              overflowX={{ base: "auto", lg: "visible" }}
            >
              {TABS.map((tab, index) => {
                const isActive = index === activeIndex;
                return (
                  <Box
                    key={tab.id}
                    as="button"
                    textAlign="left"
                    py={{ base: 3, lg: 0 }}
                    px={{ base: 3, lg: 0 }}
                    flexShrink={0}
                    bg="transparent"
                    cursor="pointer"
                    onClick={() => selectIndex(index)}
                    border="none"
                  >
                    <Text
                      fontFamily={BRAND.fontFamily}
                      fontSize="15px"
                      fontWeight={isActive ? "600" : "500"}
                      color={isActive ? "#141414" : "#a8acb3"}
                      textDecoration={isActive ? "underline" : "none"}
                      textUnderlineOffset="5px"
                      whiteSpace="nowrap"
                      transition="color 0.2s ease"
                    >
                      {tab.label}
                    </Text>
                  </Box>
                );
              })}
            </Flex>

            <StackedPanels
              activeIndex={activeIndex}
              render={(tab) => <AudienceCopy tab={tab} />}
            />
            <StackedPanels
              activeIndex={activeIndex}
              render={(tab) => <AudienceCards tab={tab} />}
            />
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
