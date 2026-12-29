import { useState, type ReactNode } from "react";
import {
  Box,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  Link as ChakraLink,
  VStack,
} from "@chakra-ui/react";
import { HamburgerIcon } from "@chakra-ui/icons";
import { Link } from "react-router-dom";
import HomePageLogo from "../../../assets/icons/homepage/HomePageLogo";
import { MOBILE_EXTRA_NAV, PRIMARY_NAV } from "./navConfig";
import { useSamePageNav } from "./scrollTo";
import { BRAND } from "./tokens";

interface MarketingNavProps {
  isLoggedIn: boolean;
  onAdminAccess: () => void;
}

function NavLink({
  to,
  children,
  onClick,
}: {
  to: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <ChakraLink
      as={Link}
      to={to}
      onClick={onClick}
      fontFamily={BRAND.fontFamily}
      fontSize={BRAND.typography.nav.size}
      fontWeight="600"
      letterSpacing={BRAND.typography.nav.letterSpacing}
      color={BRAND.colors.text}
      _hover={{ color: BRAND.colors.primary, textDecoration: "none" }}
    >
      {children}
    </ChakraLink>
  );
}

export default function MarketingNav({
  isLoggedIn,
  onAdminAccess,
}: MarketingNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNavClick = useSamePageNav();

  /* Signed-in users get Go to admin, everyone else Login, next to Book a demo. */
  const navButtons = (
    <>
      <Button
        {...(isLoggedIn
          ? { onClick: onAdminAccess }
          : { as: Link, to: "/login" })}
        display={{ base: "none", sm: "inline-flex" }}
        bg="white"
        color="black"
        border="1px solid"
        borderColor="blackAlpha.300"
        borderRadius={BRAND.button.radius}
        h={BRAND.button.height}
        px={BRAND.button.px}
        fontSize="16px"
        fontWeight="500"
        fontFamily={BRAND.fontFamily}
        _hover={{ bg: "gray.50" }}
      >
        {isLoggedIn ? "Go to admin" : "Login"}
      </Button>
      <Link to="/quick-demo">
        <Button
          bg="black"
          color="white"
          borderRadius={BRAND.button.radius}
          h={{ base: "38px", sm: BRAND.button.height }}
          px={{ base: "16px", sm: BRAND.button.px }}
          fontSize={{ base: "14px", sm: "16px" }}
          fontWeight="500"
          fontFamily={BRAND.fontFamily}
          _hover={{ bg: "gray.800" }}
        >
          Book a demo
        </Button>
      </Link>
    </>
  );

  return (
    <>
      <Box
        as="header"
        position="fixed"
        top={0}
        left={0}
        right={0}
        w="full"
        zIndex={1000}
        bg="rgba(255,255,255,0.92)"
        backdropFilter="blur(10px)"
        borderBottom="1px solid"
        borderColor="blackAlpha.100"
      >
      <Flex
        maxW={BRAND.containerMaxW}
        mx="auto"
        px={{ base: 4, md: 6 }}
        h={{ base: "64px", md: "84px" }}
        align="center"
        justify="space-between"
        gap={4}
      >
        <Box
          as={Link}
          to="/"
          onClick={() => handleNavClick("/")}
          display="flex"
          alignItems="center"
          flexShrink={0}
        >
          {/*
           * Smaller on phones so the demo button and menu still fit; below
           * 360px there is only room for the mark.
           */}
          <Box
            display={{ base: "block", md: "none" }}
            sx={{ "@media (max-width: 359px)": { display: "none" } }}
          >
            <HomePageLogo variant="dark" height={22} />
          </Box>
          <Box
            display="none"
            sx={{ "@media (max-width: 359px)": { display: "block" } }}
          >
            <HomePageLogo variant="dark" height={29} markOnly />
          </Box>
          <Box display={{ base: "none", md: "block" }}>
            <HomePageLogo variant="dark" height={36} />
          </Box>
        </Box>

        <HStack spacing={9} display={{ base: "none", lg: "flex" }} flex={1} justify="center">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              onClick={() => handleNavClick(item.to)}
            >
              {item.label}
            </NavLink>
          ))}
        </HStack>

        <HStack spacing={3} flexShrink={0}>
          {navButtons}
          <IconButton
            display={{ base: "inline-flex", lg: "none" }}
            aria-label="Open menu"
            icon={<HamburgerIcon />}
            variant="ghost"
            onClick={() => setMenuOpen(true)}
          />
        </HStack>
      </Flex>

      <Drawer isOpen={menuOpen} placement="right" onClose={() => setMenuOpen(false)}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody pt={12}>
            <VStack align="stretch" spacing={4}>
              {PRIMARY_NAV.map((item) => (
                <ChakraLink
                  key={item.label}
                  as={Link}
                  to={item.to}
                  fontFamily={BRAND.fontFamily}
                  fontSize="16px"
                  fontWeight="500"
                  onClick={() => {
                    setMenuOpen(false);
                    handleNavClick(item.to);
                  }}
                >
                  {item.label}
                </ChakraLink>
              ))}

              {!isLoggedIn &&
                MOBILE_EXTRA_NAV.map((item) => (
                  <ChakraLink
                    key={item.label}
                    as={Link}
                    to={item.to}
                    fontFamily={BRAND.fontFamily}
                    fontSize="16px"
                    fontWeight="500"
                    pt={4}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </ChakraLink>
                ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      </Box>
      {/* Reserve space so page content isn't hidden under the fixed nav */}
      <Box h={{ base: "64px", md: "84px" }} flexShrink={0} aria-hidden />
    </>
  );
}
