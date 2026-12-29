import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import EnquiryFormModal from "../EnquiryFormModal";
import { HOME_CLOSING } from "./homeContent";
import { BRAND } from "./tokens";

export default function DemoCtaBand() {
  const enquiryModal = useDisclosure();

  return (
    <>
      <Box as="section" py={{ base: 10, md: 16 }} px={{ base: 4, md: 6 }}>
        <Box
          maxW={BRAND.containerMaxW}
          mx="auto"
          borderRadius="22px"
          px={{ base: 6, md: 16 }}
          py={{ base: 12, md: 16 }}
          textAlign="center"
          bg="linear-gradient(105deg,#ffffff 0%,#ffffff 40%,#f7ede2 70%,#eccfb4 100%)"
          border="1px solid"
          borderColor="#e8e8e8"
        >
            <Heading
              as="h2"
              fontFamily={BRAND.fontFamily}
              fontSize={{ base: "32px", md: "40px" }}
              fontWeight="500"
              letterSpacing="-1.6px"
              color={BRAND.colors.text}
              maxW="640px"
              mx="auto"
            >
              {HOME_CLOSING.titleLines.map((line) => (
                <Box as="span" key={line} display="block">
                  {line}
                </Box>
              ))}
            </Heading>
          <Text
            mt={4}
            mb={8}
            fontFamily={BRAND.fontFamily}
            fontSize="17px"
            color={BRAND.colors.body}
          >
            {HOME_CLOSING.subtitle}
          </Text>
          <Flex gap={3} flexWrap="wrap" justify="center">
            <Button
              onClick={enquiryModal.onOpen}
              bg="black"
              color="white"
              borderRadius={BRAND.button.radius}
              h={BRAND.button.height}
              px={BRAND.button.px}
              fontFamily={BRAND.fontFamily}
              fontWeight="500"
              _hover={{ bg: "gray.800" }}
            >
              {HOME_CLOSING.primary}
            </Button>
            <Link to="/quick-demo">
              <Button
                bg="white"
                color="black"
                border="1px solid"
                borderColor="blackAlpha.300"
                borderRadius={BRAND.button.radius}
                h={BRAND.button.height}
                px={BRAND.button.px}
                fontFamily={BRAND.fontFamily}
                fontWeight="500"
                _hover={{ bg: "gray.50" }}
              >
                {HOME_CLOSING.secondary}
              </Button>
            </Link>
          </Flex>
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
