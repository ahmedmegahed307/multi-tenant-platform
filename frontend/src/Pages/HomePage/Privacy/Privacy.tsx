import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import { Flex, Heading, Text, VStack } from "@chakra-ui/react";
import {
  brandName,
  brandShortName,
  brandWebsite,
  isAfsgoHost,
  supportEmail,
} from "../../../statics/brand";

function Privacy() {
  return (
    <MarketingPageShell>
      <PageHero
        title="Privacy policy"
        subtitle="How we collect, use, and protect your data."
      />

      <Flex
        as="section"
        backgroundColor="#F8F9FA"
        paddingBottom="120px"
        flexDir={{ base: "column", md: "column" }}
        paddingTop={{ base: "20px", md: "20px" }}
      >
        <VStack w={"90%"} mx={"auto"} p={4} spacing={6} align="start">
          <Text fontSize="sm" color="gray.500">
            Effective Date: June 10, 2025
          </Text>

          <Heading as="h2" size="md">
            1. Introduction
          </Heading>
          <Text>
            At {brandName} ({brandShortName}), we are committed to safeguarding
            your privacy and ensuring transparency in how we collect, use, and
            protect your personal information. This Privacy Policy outlines our
            practices regarding the collection and use of personal data, with a
            particular focus on the geolocation tracking of engineers during
            service operations.
          </Text>

          <Heading as="h2" size="md">
            2. Information We Collect
          </Heading>
          <Text>
            We collect the following types of information:
            <br />
            <strong>Personal Identification Information:</strong> Name, email
            address, phone number, job title, and company details.
            <br />
            <strong>Geolocation Data:</strong> Real-time GPS coordinates of
            engineers' devices during service appointments.
            <br />
            <strong>Device Information:</strong> IP address, browser type,
            operating system, and device identifiers.
            <br />
            <strong>Usage Data:</strong> Interaction details with our website
            and services, including pages visited and time spent.
          </Text>

          <Heading as="h2" size="md">
            3. Use of Information
          </Heading>
          <Text>
            We utilize the collected information for:
            <br />
            <strong>Service Delivery:</strong> To assign and monitor engineers'
            locations for efficient service provision.
            <br />
            <strong>Operational Efficiency:</strong> To optimize routes and
            reduce service times.
            <br />
            <strong>Communication:</strong> To contact you regarding service
            updates, confirmations, and feedback requests.
            <br />
            <strong>Compliance:</strong> To adhere to legal obligations and
            resolve disputes.
          </Text>

          <Heading as="h2" size="md">
            4. Geolocation Tracking
          </Heading>
          <Text>
            Engineers' devices are equipped with GPS technology to enable
            real-time location tracking during service appointments. This data
            is used solely for operational purposes and is not shared with third
            parties without your consent, unless required by law.
          </Text>

          <Heading as="h2" size="md">
            5. Data Sharing
          </Heading>
          <Text>
            We do not sell or rent your personal information. However, we may
            share your data with:
            <br />
            <strong>Service Providers:</strong> Third-party vendors who assist
            in service delivery, subject to strict data protection agreements.
            <br />
            <strong>Legal Authorities:</strong> When required to comply with
            legal obligations or protect our rights.
          </Text>

          <Heading as="h2" size="md">
            6. Data Retention
          </Heading>
          <Text>
            We retain personal data for as long as necessary to fulfill the
            purposes outlined in this policy, after which it will be securely
            deleted or anonymized.
          </Text>

          <Heading as="h2" size="md">
            7. Your Rights
          </Heading>
          <Text>
            Under {isAfsgoHost ? "applicable" : "UK"} data protection laws, you
            have the right to:
            <br />
            <strong>Access:</strong> Request copies of your personal data.
            <br />
            <strong>Rectification:</strong> Correct inaccuracies in your data.
            <br />
            <strong>Erasure:</strong> Request deletion of your data under
            certain conditions.
            <br />
            <strong>Restriction:</strong> Limit the processing of your data.
            <br />
            <strong>Objection:</strong> Object to the processing of your data.
            <br />
            <strong>Data Portability:</strong> Receive your data in a
            structured, commonly used format.
            <br />
            To exercise these rights, please contact us at {supportEmail}
          </Text>

          <Heading as="h2" size="md">
            8. Security Measures
          </Heading>
          <Text>
            We implement appropriate technical and organizational measures to
            protect your personal data from unauthorized access, disclosure,
            alteration, and destruction.
          </Text>

          <Heading as="h2" size="md">
            9. Changes to This Policy
          </Heading>
          <Text>
            We may update this Privacy Policy periodically. Any changes will be
            posted on our website with an updated effective date.
          </Text>

          <Heading as="h2" size="md">
            10. Contact Us
          </Heading>
          <Text>
            For any questions or concerns regarding this Privacy Policy or our
            data practices, please contact us at:
            <br />
            {brandName}
            <br />
            Email:{" "}
            <a href={`mailto:${supportEmail}`} style={{ color: "#3182ce" }}>
              {supportEmail}
            </a>
            <br />
            Website:{" "}
            <a
              href={brandWebsite}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#3182ce" }}
            >
              {brandWebsite}
            </a>
          </Text>
        </VStack>
      </Flex>
    </MarketingPageShell>
  );
}

export default Privacy;
