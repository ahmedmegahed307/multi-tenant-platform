import {
  Flex,
  SimpleGrid,
  GridItem,
  Heading,
  Box,
  Text,
  Image,
  Card,
  CardBody,
  VStack,
  Divider,
  HStack,
  Spacer,
} from "@chakra-ui/react";
import JobPostings from "./JobPostingItem";
import getInTouchBg from "../../../assets/img/homepage/marvin-meyer-SYTO3xs06fU-unsplash.png";
import headphone from "../../../assets/icons/homepage/headphone_aboutus.svg";
import calender from "../../../assets/icons/homepage/calendartick_contact.svg";
import email from "../../../assets/icons/homepage/email_contact.svg";
import chat from "../../../assets/icons/homepage/messages_contact.svg";
import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import { useEffect } from "react";
import { isAfsgoHost } from "../../../statics/brand";

function Careers() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MarketingPageShell>
      <PageHero
        title="Careers"
        subtitle={`Join the team building AI-powered field service for ${isAfsgoHost ? "the" : "UK"} trades.`}
      />

      <Flex
        as="section"
        backgroundColor="#F8F9FA"
        paddingBottom="120px"
        flexDir={{ base: "column", md: "column" }}
        paddingTop={{ base: "20px", md: "100px" }}
      >
        <SimpleGrid
          columns={{ base: 1, md: 1, lg: 1, xl: 2 }}
          spacing={10}
          justifyItems={"center"}
          paddingLeft={{ base: "20px", md: "100px" }}
          paddingRight={{ base: "20px", md: "50px" }}
        >
          <GridItem>
            <Heading
              fontSize="40px"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
              color="#343A40"
              borderLeft="8px solid #00ABB6"
              paddingLeft={5}
            >
              Do what you love
            </Heading>

            <Text
              as="p"
              marginY="70px"
              color="#6C757D"
              fontSize="20px"
              fontFamily="Plus Jakarta Sans, sans-serif"
              textAlign="justify"
            >
              Lorem ipsum is placeholder text commonly used in the graphic,
              print, and publishing industries for previewing layouts and visual
              mockups. Lorem ipsum is placeholder text commonly used in the
              graphic, print, and publishing industries for previewing layouts
              and visual mockups. Lorem ipsum is placeholder text commonly used
              in the graphic, print, and publishing industries for previewing
              layouts and visual mockups.
            </Text>
          </GridItem>

          <GridItem>
            <Box display={{ base: "none", xl: "block" }}>
              <Image
                src={getInTouchBg}
                borderTopLeftRadius="100px"
                borderBottomLeftRadius="30px"
                borderBottomRadius="30px"
              />
            </Box>
          </GridItem>
        </SimpleGrid>
      </Flex>

      <Flex
        px={{ base: "20px", md: "20px", lg: "50px" }}
        style={{
          background:
            "linear-gradient(180deg, rgba(233, 236, 239, 0.9) 0.47%, #E9ECEF 95.7%)",
        }}
        paddingBottom="120px"
      >
        <Card w="full" borderRadius={8} boxShadow={"md"} mt={"-80px"}>
          <CardBody>
            <SimpleGrid
              columns={{
                base: 1,
                md: 1,
                lg: 4,
              }}
              alignItems="center"
              justifyContent="center"
              w="full"
            >
              <GridItem>
                <VStack
                  borderRight={{
                    base: "none",
                    lg: "2px dashed #CED4DA",
                  }}
                  borderBottom={{
                    base: "2px dashed #CED4DA",
                    lg: "none",
                  }}
                  w="full"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Heading
                    marginY="10px"
                    fontSize="40px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#00ABB6"
                  >
                    20+
                  </Heading>
                  <Text
                    color="#6C757D"
                    marginY={3}
                    fontSize="22px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Team Members
                  </Text>
                </VStack>
              </GridItem>

              <GridItem>
                <VStack
                  borderRight={{
                    base: "none",
                    lg: "2px dashed #CED4DA",
                  }}
                  borderBottom={{
                    base: "2px dashed #CED4DA",
                    lg: "none",
                  }}
                  w="full"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Heading
                    marginY="10px"
                    fontSize="40px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#00ABB6"
                  >
                    10K
                  </Heading>
                  <Text
                    color="#6C757D"
                    marginY={3}
                    fontSize="22px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Happy Customers
                  </Text>
                </VStack>
              </GridItem>

              <GridItem>
                <VStack
                  w="full"
                  borderRight={{
                    base: "none",
                    lg: "2px dashed #CED4DA",
                  }}
                  borderBottom={{
                    base: "2px dashed #CED4DA",
                    lg: "none",
                  }}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Heading
                    marginY="10px"
                    fontSize="40px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#00ABB6"
                  >
                    20+
                  </Heading>
                  <Text
                    color="#6C757D"
                    marginY={3}
                    fontSize="22px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Total Products
                  </Text>
                </VStack>
              </GridItem>

              <GridItem>
                <VStack w="full" alignItems="center" justifyContent="center">
                  <Heading
                    marginY="10px"
                    fontSize="40px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#00ABB6"
                  >
                    500+
                  </Heading>
                  <Text
                    color="#6C757D"
                    marginY={3}
                    fontSize="22px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Projects Completed
                  </Text>
                </VStack>
              </GridItem>
            </SimpleGrid>
          </CardBody>
        </Card>
      </Flex>

      <Flex
        w={"full"}
        flexDir={"column"}
        style={{
          background:
            "linear-gradient(180deg, rgba(233, 236, 239, 0.9) 0.47%, #E9ECEF 95.7%)",
        }}
      >
        <VStack w={"full"} pb={"50px"}>
          <Heading
            fontSize={"40px"}
            color={"#292A2B"}
            fontWeight={"700"}
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Open Job Positions
          </Heading>
          <Text fontFamily="Plus Jakarta Sans, sans-serif" color={"#6C757D"}>
            Are you ready to join the dream team?
          </Text>
          <Divider w={"100px"} border="4px solid #00ABB6" borderRadius="10px" />

          <JobPostings />
        </VStack>

        <HStack
          w={{ base: "92%", md: "80%" }}
          backgroundImage={getInTouchBg}
          borderRadius={"25px"}
          bgRepeat="no-repeat"
          bgSize="cover"
          bgPosition="center"
          mx={"auto"}
          my={"50px"}
        >
          {/* Stacks on phones; the fixed-height row only fits from md up */}
          <Flex
            flexDirection={{ base: "column", md: "row" }}
            style={{
              background:
                "linear-gradient(88.44deg, #004549 19.18%, rgba(1, 139, 148, 0.67) 97.65%)",
            }}
            w={"full"}
            h={{ base: "auto", md: "280px" }}
            py={{ base: 8, md: 0 }}
            gap={{ base: 4, md: 0 }}
            borderRadius={"25px"}
            justifyContent={"start"}
            alignItems={{ base: "start", md: "center" }}
            px={5}
          >
            <VStack
              display={{ base: "none", md: "flex" }}
              p={5}
              borderRadius={"20px"}
              backgroundColor={"#FFFFFF33"}
              mx={6}
            >
              <Image src={headphone} w={"80px"} h={"80px"} />
            </VStack>
            <VStack alignItems={"start"} justifyContent={"start"}>
              <Heading
                fontSize={{ base: "28px", md: "40px" }}
                color={"#FFFFFF"}
                fontWeight={"700"}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Get In Touch Now !
              </Heading>
              <Text
                color={"#FFFFFF"}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Contact Us for a Free Consultation
              </Text>
            </VStack>
            <Spacer />
            <VStack alignItems={{ base: "start", md: "center" }}>
              <HStack my={2} alignItems={"start"} justifyContent={"center"}>
                <Image src={calender} h={"32px"} w={"32px"} />
                <Text
                  px={4}
                  fontSize={"20px"}
                  color={"#FFFFFF"}
                  fontWeight={"500"}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Schedule
                </Text>
              </HStack>
              <HStack my={2} alignItems={"start"} justifyContent={"center"}>
                <Image src={email} h={"32px"} w={"32px"} />
                <Text
                  px={4}
                  fontSize={"20px"}
                  color={"#FFFFFF"}
                  fontWeight={"500"}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Get started
                </Text>
              </HStack>
              <HStack my={2} alignItems={"start"} justifyContent={"center"}>
                <Image src={chat} h={"32px"} w={"32px"} />
                <Text
                  px={4}
                  fontSize={"20px"}
                  color={"#FFFFFF"}
                  fontWeight={"500"}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Live Chat
                </Text>
              </HStack>
            </VStack>
          </Flex>
        </HStack>
      </Flex>
    </MarketingPageShell>
  );
}

export default Careers;
