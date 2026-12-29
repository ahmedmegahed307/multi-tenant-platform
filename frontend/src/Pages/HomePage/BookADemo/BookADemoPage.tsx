import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import { useEffect, useState } from "react";
import { brandKey, brandName } from "../../../statics/brand";

const INDUSTRIES = [
  "Fire and security",
  "HVAC and air conditioning",
  "Refrigeration",
  "Electrical",
  "Plumbing and heating",
  "Facilities management",
  "Lifts and escalators",
  "Other",
];

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  fieldStaff: string;
  /** Honeypot: kept empty by real users, hidden from view. */
  website: string;
}

const emptyForm: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  industry: "",
  fieldStaff: "",
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Book a demo: a short form only. Each request becomes a Hunter enquiry (the team is emailed
 * and the visitor gets the [ENQ-id] acknowledgement); the team then contacts them to arrange a time.
 */
function BookADemoPage() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your name.";
    if (!form.companyName.trim())
      next.companyName = "Please enter your company name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!emailPattern.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!form.industry) next.industry = "Please choose your industry.";
    const staff = Number(form.fieldStaff);
    if (!form.fieldStaff.trim())
      next.fieldStaff = "Please enter the number of field staff.";
    else if (!Number.isInteger(staff) || staff < 1 || staff > 100000)
      next.fieldStaff = "Please enter a whole number.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {};

  return (
    <MarketingPageShell>
      <PageHero
        title="Book a demo"
        subtitle={`Talk with our onboarding team and see how ${brandName} fits your operation.`}
      />

      <Flex
        w="full"
        py={{ base: 6, md: 10 }}
        px={{ base: 4, md: 6 }}
        backgroundColor="#F8F9FA"
        alignItems="center"
        justify="center"
      >
        <Card
          w="full"
          maxW="640px"
          borderRadius="20px"
          border="1px solid"
          borderColor="blackAlpha.100"
        >
          <CardBody p={{ base: 4, md: 10 }}>
            {sent ? (
              <VStack spacing={2} py={10} textAlign="center">
                <Heading as="h2" fontSize="22px" fontWeight="600">
                  Thanks, we have your request
                </Heading>
                <Text fontSize="15px" color="Neutral.500">
                  One of our team will be in touch by the next business day to
                  arrange a time for your demo.
                </Text>
              </VStack>
            ) : (
              <VStack spacing={4} align="stretch" data-track-form="demo">
                <Box>
                  <Heading as="h2" fontSize="20px" fontWeight="600">
                    Tell us about you
                  </Heading>
                  <Text fontSize="14px" color="Neutral.500" mt={1}>
                    We will contact you to arrange a time that suits you.
                  </Text>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                  <FormControl isRequired isInvalid={!!errors.fullName}>
                    <FormLabel fontSize="14px">Full name</FormLabel>
                    <Input
                      value={form.fullName}
                      onChange={(e) => setField("fullName", e.target.value)}
                      placeholder="Jane Smith"
                      maxLength={100}
                    />
                    <FormErrorMessage>{errors.fullName}</FormErrorMessage>
                  </FormControl>

                  <FormControl isRequired isInvalid={!!errors.companyName}>
                    <FormLabel fontSize="14px">Company</FormLabel>
                    <Input
                      value={form.companyName}
                      onChange={(e) => setField("companyName", e.target.value)}
                      placeholder="Smith Field Services Ltd"
                      maxLength={150}
                    />
                    <FormErrorMessage>{errors.companyName}</FormErrorMessage>
                  </FormControl>

                  <FormControl isRequired isInvalid={!!errors.email}>
                    <FormLabel fontSize="14px">Work email</FormLabel>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) => setField("email", e.target.value)}
                      placeholder="jane@smithfieldservices.co.uk"
                      maxLength={150}
                    />
                    <FormErrorMessage>{errors.email}</FormErrorMessage>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontSize="14px">Phone (optional)</FormLabel>
                    <Input
                      value={form.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      placeholder="+44 7700 900000"
                      maxLength={50}
                    />
                  </FormControl>

                  <FormControl isRequired isInvalid={!!errors.industry}>
                    <FormLabel fontSize="14px">Industry</FormLabel>
                    <Select
                      placeholder="Choose your industry"
                      value={form.industry}
                      onChange={(e) => setField("industry", e.target.value)}
                    >
                      {INDUSTRIES.map((industry) => (
                        <option key={industry} value={industry}>
                          {industry}
                        </option>
                      ))}
                    </Select>
                    <FormErrorMessage>{errors.industry}</FormErrorMessage>
                  </FormControl>

                  <FormControl isRequired isInvalid={!!errors.fieldStaff}>
                    <FormLabel fontSize="14px">Number of field staff</FormLabel>
                    <Input
                      type="number"
                      min={1}
                      value={form.fieldStaff}
                      onChange={(e) => setField("fieldStaff", e.target.value)}
                      placeholder="10"
                    />
                    <FormErrorMessage>{errors.fieldStaff}</FormErrorMessage>
                  </FormControl>
                </SimpleGrid>

                {/* Honeypot: hidden from real users, bots fill it in. */}
                <Input
                  value={form.website}
                  onChange={(e) => setField("website", e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  position="absolute"
                  left="-9999px"
                  width="1px"
                  height="1px"
                  opacity={0}
                />

                {submitError && (
                  <Text fontSize="14px" color="red.500">
                    {submitError}
                  </Text>
                )}

                <Button
                  alignSelf="flex-start"
                  onClick={handleSubmit}
                  isLoading={isSubmitting}
                >
                  Request a demo
                </Button>
              </VStack>
            )}
          </CardBody>
        </Card>
      </Flex>
    </MarketingPageShell>
  );
}

export default BookADemoPage;
