import { Box } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../../services/authService";
import useAuthStore from "../../store/AuthStore";
import DemoCtaBand from "./branding/DemoCtaBand";
import FeaturesSection from "./branding/FeaturesSection";
import HeroSection from "./branding/HeroSection";
import AudiencesSection from "./branding/AudiencesSection";
import MarketingFooter from "./branding/MarketingFooter";
import MarketingNav from "./branding/MarketingNav";
import TestimonialsSection from "./branding/TestimonialsSection";
import Pricing from "./Pricing";
import { useHashScroll } from "./branding/scrollTo";

const HomePageMain = () => {
  const userStore = useAuthStore();
  const [isLoggedin, setIsLoggedin] = useState(false);

  /* Makes /#pricing (nav + footer) actually land on the pricing section. */
  useHashScroll();

  useEffect(() => {
    (async () => {
      // No session makes GetCurrentUser fail, so that is the logged-out case.
      try {
        const user = await getCurrentUser();
        if (user) userStore.setUser(user);
        setIsLoggedin(!!user);
      } catch {
        setIsLoggedin(false);
      }
    })();
  }, []);

  const handleAdminAccess = () => {
    window.location.href = "/dashboard";
  };

  return (
    <Box overflowX="hidden" bg="white">
      <MarketingNav
        isLoggedIn={isLoggedin}
        onAdminAccess={handleAdminAccess}
      />
      <HeroSection />
      <FeaturesSection />
      <Pricing />
      <AudiencesSection />
      <TestimonialsSection />
      <DemoCtaBand />
      <MarketingFooter />
    </Box>
  );
};

export default HomePageMain;
