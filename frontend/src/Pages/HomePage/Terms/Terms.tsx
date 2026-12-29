import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import { Flex, Heading, Text, VStack } from "@chakra-ui/react";
import { useEffect } from "react";

function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MarketingPageShell>
      <PageHero
        title="Terms of service"
        subtitle={`The terms governing use of UK Field Service — placeholder pending legal review.`}
      />

      <Flex
        as="section"
        backgroundColor="#F8F9FA"
        paddingBottom="120px"
        flexDir="column"
        paddingTop={{ base: "20px", md: "60px" }}
      >
        <VStack w="90%" maxW="800px" mx="auto" p={4} spacing={6} align="start">
          <Text fontSize="sm" color="gray.500">
            Draft placeholder — effective date to be confirmed
          </Text>

          <Heading as="h2" size="md" fontFamily="'Inter', sans-serif">
            1. Acceptance of terms
          </Heading>
          <Text
            fontFamily="'Inter', sans-serif"
            color="gray.600"
            lineHeight="1.7"
          >
            By accessing or using UK Field Service (&quot;UK Field
            Service&quot;), you agree to these terms of service. This section
            will be replaced with final legal copy from your team.
          </Text>

          <Heading as="h2" size="md" fontFamily="'Inter', sans-serif">
            2. Service description
          </Heading>
          <Text
            fontFamily="'Inter', sans-serif"
            color="gray.600"
            lineHeight="1.7"
          >
            UK Field Service provides field service management software
            including scheduling, job management, AI-assisted workflows, and
            integrations. Feature availability may vary by subscription plan.
          </Text>

          <Heading as="h2" size="md" fontFamily="'Inter', sans-serif">
            3. Accounts and billing
          </Heading>
          <Text
            fontFamily="'Inter', sans-serif"
            color="gray.600"
            lineHeight="1.7"
          >
            You are responsible for maintaining accurate account information and
            for all activity under your organisation&apos;s login. Billing
            terms, trials, and cancellation policies will be documented here.
          </Text>

          <Heading as="h2" size="md" fontFamily="'Inter', sans-serif">
            4. Acceptable use
          </Heading>
          <Text
            fontFamily="'Inter', sans-serif"
            color="gray.600"
            lineHeight="1.7"
          >
            You agree not to misuse the platform, attempt unauthorised access,
            or use UK Field Service in violation of applicable law. Detailed
            acceptable-use language to follow.
          </Text>

          <Heading as="h2" size="md" fontFamily="'Inter', sans-serif">
            5. Contact
          </Heading>
          <Text
            fontFamily="'Inter', sans-serif"
            color="gray.600"
            lineHeight="1.7"
          >
            Questions about these terms: support@ukfieldservice.com
          </Text>
        </VStack>
      </Flex>
    </MarketingPageShell>
  );
}

export default Terms;
