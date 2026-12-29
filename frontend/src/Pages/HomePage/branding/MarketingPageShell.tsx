import { Box } from "@chakra-ui/react";
import { ReactNode, useEffect, useState } from "react";
import { getCurrentUser } from "../../../services/authService";
import useAuthStore from "../../../store/AuthStore";
import MarketingNav from "./MarketingNav";
import MarketingFooter from "./MarketingFooter";
import { useHashScroll } from "./scrollTo";

interface MarketingPageShellProps {
  children: ReactNode;
}

/** Shared nav + footer wrapper for all public marketing pages */
export default function MarketingPageShell({ children }: MarketingPageShellProps) {
  const userStore = useAuthStore();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* Lands links such as /product#ai-voice on their section. */
  useHashScroll();

  useEffect(() => {
    (async () => {
      // No session makes GetCurrentUser fail, so that is the logged-out case.
      try {
        const user = await getCurrentUser();
        if (user) userStore.setUser(user);
        setIsLoggedIn(!!user);
      } catch {
        setIsLoggedIn(false);
      }
    })();
  }, []);

  const handleAdminAccess = () => {
    window.location.href = "/dashboard";
  };

  return (
    <Box overflowX="hidden" bg="white" minH="100vh">
      <MarketingNav isLoggedIn={isLoggedIn} onAdminAccess={handleAdminAccess} />
      {children}
      <MarketingFooter />
    </Box>
  );
}
