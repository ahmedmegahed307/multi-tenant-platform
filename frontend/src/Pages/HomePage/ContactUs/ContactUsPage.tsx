import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  Input,
  Link as ChakraLink,
  Select,
  Text,
  Textarea,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import DotHero from "../branding/DotHero";
import MarketingFaq from "../branding/MarketingFaq";
import MarketingPageShell from "../branding/MarketingPageShell";
import {
  CONTACT_CARDS,
  CONTACT_FAQ,
  CONTACT_HEADCOUNT,
  CONTACT_HERO,
  CONTACT_ROLES,
} from "../branding/pmContent";
import { scrollToHash } from "../branding/scrollTo";
import { BRAND } from "../branding/tokens";
import EnquiryFormModal from "../EnquiryFormModal";
import useCreateContactUsMessage from "../../../hooks/Marketing/useCreateContactUsMessage";
import { IContactUsMessage } from "../../../interfaces/IContactUsMessage";

const contactSchema = z.object({
  fullName: z.string().min(1, "Name is required"),
  email: z.string().email("Valid email is required"),
  role: z.string().optional(),
  headcount: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

function ContactFormCard() {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const createContactUsQuery = useCreateContactUsMessage(
    setIsSubmitting,
    () => reset(),
    setError as Parameters<typeof useCreateContactUsMessage>[2],
  );

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    setIsSubmitting(true);
    clearErrors("root");
    const extras = [
      data.role ? `Role: ${data.role}` : null,
      data.headcount ? `Engineers on the road: ${data.headcount}` : null,
      data.message || null,
    ]
      .filter(Boolean)
      .join("\n");

    const payload: IContactUsMessage = {
      fullName: data.fullName,
      email: data.email,
      message: extras || undefined,
    };
    await createContactUsQuery.mutateAsync(payload);
  };

  const fieldStyles = {
    border: "1px solid",
    borderColor: "#e8e8e8",
    borderRadius: "9px",
    bg: "#fcfcfc",
    h: "46px",
    fontSize: "14.5px",
    fontFamily: BRAND.fontFamily,
    _placeholder: { color: "#adb1b7" },
  };

  return (
    <Box
      as="form"
      data-track-form="contact"
      onSubmit={handleSubmit(onSubmit)}
      bg="white"
      borderRadius="14px"
      p={{ base: 6, md: "34px 36px" }}
      w="full"
      maxW="620px"
      boxShadow="0 16px 48px rgba(0,0,0,0.13)"
    >
      <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={4} mb={1}>
        <FormControl isInvalid={!!errors.fullName} mb="19px">
          <FormLabel
            fontSize="13.5px"
            fontWeight="500"
            mb={2}
            fontFamily={BRAND.fontFamily}
          >
            Name
          </FormLabel>
          <Input
            {...register("fullName")}
            placeholder="Gary Whitfield"
            {...fieldStyles}
          />
        </FormControl>
        <FormControl isInvalid={!!errors.email} mb="19px">
          <FormLabel
            fontSize="13.5px"
            fontWeight="500"
            mb={2}
            fontFamily={BRAND.fontFamily}
          >
            Email
          </FormLabel>
          <Input
            {...register("email")}
            type="email"
            placeholder="gary@yourtenant.co.uk"
            {...fieldStyles}
          />
        </FormControl>
      </Grid>

      <FormControl mb="19px">
        <FormLabel
          fontSize="13.5px"
          fontWeight="500"
          mb={2}
          fontFamily={BRAND.fontFamily}
        >
          What best describes you?
        </FormLabel>
        <Select
          {...register("role")}
          placeholder="Select…"
          {...fieldStyles}
          color="#adb1b7"
        >
          {CONTACT_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </Select>
      </FormControl>

      <FormControl mb="19px">
        <FormLabel
          fontSize="13.5px"
          fontWeight="500"
          mb={2}
          fontFamily={BRAND.fontFamily}
        >
          How many engineers are on the road?
        </FormLabel>
        <Select
          {...register("headcount")}
          placeholder="Select…"
          {...fieldStyles}
          color="#adb1b7"
        >
          {CONTACT_HEADCOUNT.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
      </FormControl>

      <FormControl mb="19px">
        <FormLabel
          fontSize="13.5px"
          fontWeight="500"
          mb={2}
          fontFamily={BRAND.fontFamily}
        >
          What is costing you the most time on site?
        </FormLabel>
        <Textarea
          {...register("message")}
          placeholder="Certificates, chasing paperwork, repeat visits, engineers ringing the office for asset history…"
          minH="104px"
          border="1px solid"
          borderColor="#e8e8e8"
          borderRadius="9px"
          bg="#fcfcfc"
          fontSize="14.5px"
          fontFamily={BRAND.fontFamily}
          _placeholder={{ color: "#adb1b7" }}
        />
      </FormControl>

      <Button
        type="submit"
        isLoading={isSubmitting}
        bg="#111"
        color="white"
        borderRadius="999px"
        h="44px"
        px="22px"
        fontSize="14.5px"
        fontWeight="500"
        fontFamily={BRAND.fontFamily}
        mt="6px"
        _hover={{ opacity: 0.85 }}
      >
        Send it over
      </Button>
      <Text
        mt="14px"
        fontSize="12px"
        color="#a8acb3"
        lineHeight="1.55"
        fontFamily={BRAND.fontFamily}
      >
        We will come back within one working day.
      </Text>
      {errors.root && (
        <Text mt={3} color="red.500" fontSize="13px">
          {errors.root.message}
        </Text>
      )}
    </Box>
  );
}

const heroButtonStyles = {
  borderRadius: "999px",
  h: "44px",
  px: "22px",
  fontSize: "14.5px",
  fontWeight: "500",
  fontFamily: BRAND.fontFamily,
  _hover: { opacity: 0.85 },
};

const CARD_ICONS = {
  email: (
    <>
      <path d="M3 6h18v12H3z" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.4 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z" />
  ),
};

export default function ContactUs() {
  const enquiryModal = useDisclosure();

  return (
    <MarketingPageShell>
      <DotHero
        chip={CONTACT_HERO.chip}
        title={CONTACT_HERO.titleLines.join("\n")}
        titleLines={[...CONTACT_HERO.titleLines]}
        subtitle={CONTACT_HERO.subtitle}
      >
        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="center"
          gap="11px"
          maxW={{ base: "320px", sm: "none" }}
          mx="auto"
        >
          <Button
            {...heroButtonStyles}
            bg="#111"
            color="white"
            onClick={() => scrollToHash("#form")}
          >
            Book a demo
          </Button>
          <Button
            {...heroButtonStyles}
            bg="white"
            color="#111"
            border="1px solid"
            borderColor="#e8e8e8"
            onClick={enquiryModal.onOpen}
          >
            Start for free
          </Button>
        </Flex>
      </DotHero>

      <EnquiryFormModal
        isOpen={enquiryModal.isOpen}
        onClose={enquiryModal.onClose}
        plan="Professional"
        billingPeriod="monthly"
      />

      <Box as="section" id="form" pb={{ base: 14, md: 20 }}>
        <Box maxW="1140px" mx="auto" px={{ base: 4, md: 8 }}>
          <Flex
            borderRadius="16px"
            px={{ base: 4, md: 10 }}
            py={{ base: 7, md: 14 }}
            justify="center"
            bg="linear-gradient(165deg,#dfe7ec 0%,#e9e1d3 48%,#e0cdb2 100%)"
          >
            <ContactFormCard />
          </Flex>
        </Box>
      </Box>

      <Box as="section" pb={{ base: 14, md: 20 }}>
        <Box maxW="1140px" mx="auto" px={{ base: 4, md: 8 }}>
          <Grid
            templateColumns={{
              base: "1fr",
              md: `repeat(${CONTACT_CARDS.length}, 1fr)`,
            }}
            bg="#f6f6f6"
            borderRadius="14px"
            overflow="hidden"
          >
            {CONTACT_CARDS.map((card, index) => (
              <VStack
                key={card.title}
                align="start"
                spacing={0}
                p={{ base: 6, md: "32px 30px" }}
                borderRight={{
                  base: "none",
                  md:
                    index < CONTACT_CARDS.length - 1
                      ? "1px solid #ececec"
                      : "none",
                }}
                borderBottom={{
                  base:
                    index < CONTACT_CARDS.length - 1
                      ? "1px solid #ececec"
                      : "none",
                  md: "none",
                }}
              >
                <Box mb="22px" opacity={0.85}>
                  <svg
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    fill="none"
                    stroke="#111"
                    strokeWidth="1.7"
                  >
                    {CARD_ICONS[card.type]}
                  </svg>
                </Box>
                <Text
                  fontFamily={BRAND.fontFamily}
                  fontSize="18.5px"
                  fontWeight="500"
                  letterSpacing="-0.012em"
                  mb="12px"
                  color="#141414"
                >
                  {card.title}
                </Text>
                <Text
                  fontFamily={BRAND.fontFamily}
                  fontSize="14px"
                  color="#6b7280"
                  lineHeight="1.66"
                  mb="20px"
                  flex={1}
                >
                  {card.body}
                </Text>
                <ChakraLink
                  href={card.href}
                  overflowWrap="anywhere"
                  fontFamily={BRAND.fontFamily}
                  fontSize="14.5px"
                  fontWeight="500"
                  color="#141414"
                  _hover={{ textDecoration: "underline" }}
                >
                  {card.value}
                </ChakraLink>
              </VStack>
            ))}
          </Grid>
        </Box>
      </Box>

      <MarketingFaq
        titleLines={[...CONTACT_FAQ.titleLines]}
        subtitle={CONTACT_FAQ.subtitle}
        items={[...CONTACT_FAQ.items]}
      />
    </MarketingPageShell>
  );
}
