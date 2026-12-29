import {
  Flex,
  SimpleGrid,
  GridItem,
  Heading,
  Box,
  Text,
  Image,
  HStack,
  Stat,
  StatHelpText,
  StatNumber,
  Card,
  CardBody,
  Divider,
  Grid,
  VStack,
  Spacer,
} from "@chakra-ui/react";

import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import whoWeAreImage from "../../../assets/img/homepage/about-who-we-are.png";
import radar from "../../../assets/icons/homepage/radar-21.svg";
import shield from "../../../assets/icons/homepage/shield-tick-2.svg";
import activity from "../../../assets/icons/homepage/activity-1.svg";
import backgroupCus from "../../../assets/icons/industries/business-hand-writing-notes-car-seat-preparing-meeting.png";
import TestimonialCarousel from "../TestimonialCarousel";
import getInTouchBg from "../../../assets/img/homepage/marvin-meyer-SYTO3xs06fU-unsplash.png";
import headphone from "../../../assets/icons/homepage/headphone_aboutus.svg";
import calender from "../../../assets/icons/homepage/calendartick_contact.svg";
import email from "../../../assets/icons/homepage/email_contact.svg";
import chat from "../../../assets/icons/homepage/messages_contact.svg";
import { useEffect } from "react";
import { brandName, isAfsgoHost } from "../../../statics/brand";

function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <MarketingPageShell>
      <PageHero
        title="About us"
        subtitle={`We're building the operating system for ${isAfsgoHost ? "" : "UK "}field service — one job, one engineer, one Assist at a time.`}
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
              Who are we?
            </Heading>

            <Text
              as="p"
              marginY="70px"
              color="#6C757D"
              fontSize="20px"
              fontFamily="Plus Jakarta Sans, sans-serif"
              textAlign="justify"
            >
              {brandName} is led by Field Service Management solution
              experts with over 15 years of success delivering solutions for
              some of Europe’s largest Service Companies.
            </Text>

            <HStack mt={20}>
              <Stat>
                <StatNumber fontSize={"30px"}>2012</StatNumber>
                <StatHelpText>Established</StatHelpText>
              </Stat>

              <Stat>
                <StatNumber fontSize={"30px"}>1500+</StatNumber>
                <StatHelpText>Projects done</StatHelpText>
              </Stat>

              <Stat>
                <StatNumber fontSize={"30px"}>150</StatNumber>
                <StatHelpText>Awards</StatHelpText>
              </Stat>
            </HStack>
          </GridItem>

          <GridItem>
            <Box display={{ base: "none", xl: "block" }}>
              <Image
                src={whoWeAreImage}
                borderTopLeftRadius="100px"
                borderBottomLeftRadius="30px"
                borderBottomRadius="30px"
              />
            </Box>
          </GridItem>
        </SimpleGrid>
      </Flex>

      <Flex
        as="section"
        px={{ base: "20px", md: "20px", lg: "100px" }}
        py="100px"
        backgroundColor="#F8F9FA"
        flexDir={"column"}
        gap={10}
      >
        <Card w={"full"} h="450px" backgroundColor="#00ABB6">
          <CardBody>
            <VStack
              w="full"
              alignItems="center"
              justifyContent="center"
              paddingTop="60px"
            >
              <Heading
                color="#FFFFFF"
                marginY="10px"
                fontSize="40px"
                fontWeight="400"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {isAfsgoHost ? brandName : "UK Field Service Solutions"}
              </Heading>

              <Text
                color="#FFFFFF"
                marginY="10px"
                fontSize="18px"
                fontWeight="400"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Take a look at some of the solutions that we offer!
              </Text>
              <Divider
                marginTop={5}
                w="100px"
                border="4px solid white"
                borderRadius="10px"
              />
            </VStack>
          </CardBody>
        </Card>
        <Grid
          // templateColumns={"repeat(auto-fill, minmax(360px, 2fr))"}
          templateColumns={[
            "repeat(1, 1fr)",
            "repeat(1, 1fr)",
            "repeat(3, 1fr)",
          ]}
          px={{
            base: "10px",
            md: "5px",
            lg: "40px",
          }}
          gridColumnGap={"5"}
          backgroundColor="#F8F9FA"
          mt={-60}
        >
          <GridItem
            mb={{
              base: "10px",
              md: "none",
            }}
          >
            <Card h="100%" boxShadow={"sm"}>
              <CardBody>
                <VStack
                  w="full"
                  p="19px"
                  h="full"
                  alignItems={{
                    base: "center",
                    md: "start",
                  }}
                  justifyContent={{
                    base: "center",
                    md: "start",
                  }}
                  position={"relative"}
                >
                  <Box
                    padding="16px"
                    backgroundColor="#E9ECEFBF"
                    borderRadius="25px"
                  >
                    <Image src={radar} boxSize="48px" />
                  </Box>

                  <Heading
                    color="#495057"
                    marginY="20px"
                    fontSize="22px"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Managed Detection and Response
                  </Heading>

                  <Text
                    fontSize="16px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#6C757D"
                    marginTop="20px"
                  >
                    Quick detect, respond, and recover from advanced threats.
                  </Text>
                </VStack>
              </CardBody>
            </Card>
          </GridItem>
          <GridItem
            mb={{
              base: "10px",
              md: "none",
            }}
          >
            <Card h="100%" boxShadow={"sm"}>
              <CardBody>
                <VStack
                  w="full"
                  p="19px"
                  h="full"
                  alignItems={{
                    base: "center",
                    md: "start",
                  }}
                  justifyContent={{
                    base: "center",
                    md: "start",
                  }}
                  position={"relative"}
                >
                  <Box
                    padding="16px"
                    backgroundColor="#E9ECEFBF"
                    borderRadius="25px"
                  >
                    <Image src={shield} boxSize="48px" />
                  </Box>

                  <Heading
                    color="#495057"
                    marginY="20px"
                    fontSize="22px"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Managed Security Awareness
                  </Heading>

                  <Text
                    fontSize="16px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#6C757D"
                    marginTop="20px"
                  >
                    Engage and prepare employees to recognise and neutralise
                    social engineering attacks.
                  </Text>
                </VStack>
              </CardBody>
            </Card>
          </GridItem>

          <GridItem
            mb={{
              base: "10px",
              md: "none",
            }}
          >
            <Card h="100%">
              <CardBody>
                <VStack
                  w="full"
                  p="19px"
                  h="full"
                  alignItems={{
                    base: "center",
                    md: "start",
                  }}
                  justifyContent={{
                    base: "center",
                    md: "start",
                  }}
                  position={"relative"}
                >
                  <Box
                    padding="16px"
                    backgroundColor="#E9ECEFBF"
                    borderRadius="25px"
                  >
                    <Image src={activity} boxSize="48px" />
                  </Box>

                  <Heading
                    color="#495057"
                    marginY="20px"
                    fontSize="22px"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    Managed Risk
                  </Heading>

                  <Text
                    fontSize="16px"
                    fontWeight="400"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    color="#6C757D"
                    marginTop="20px"
                    mb={10}
                  >
                    Discover, benchmark, and harden your environment against
                    vulnerabilities.
                  </Text>
                </VStack>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </Flex>

      <Flex w={"full"} flexDir={"column"} backgroundColor="#F8F9FA">
        <Flex
          mt={60}
          as="section"
          w={"full"}
          h="1070px"
          clipPath="polygon(41% 0, 100% 21%, 100% 100%, 0 100%, 0 10%);"
          backgroundImage={backgroupCus}
          bgRepeat="no-repeat"
          bgSize="cover"
          bgPosition="center"
        >
          <VStack
            w={"full"}
            h={"full"}
            style={{
              background:
                "linear-gradient(180deg, rgba(233, 236, 239, 0.9) 0.47%, #E9ECEF 95.7%)",
            }}
            pt={"200px"}
          >
            <Heading
              fontSize={"40px"}
              color={"#292A2B"}
              fontWeight={"700"}
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              OPINIONS
            </Heading>
            <Divider
              w={"100px"}
              border="4px solid #00ABB6"
              borderRadius="10px"
            />

            <Box w={"80%"} mx={"auto"} mt={40}>
              <TestimonialCarousel />
            </Box>
          </VStack>
        </Flex>

        <HStack
          w={"80%"}
          backgroundImage={getInTouchBg}
          borderRadius={"25px"}
          bgRepeat="no-repeat"
          bgSize="cover"
          bgPosition="center"
          mx={"auto"}
          mt={{ base: 10, md: "-140px" }}
          mb={"50px"}
          zIndex={"99999"}
        >
          <Flex
            direction={{ base: "column", md: "row" }}
            style={{
              background:
                "linear-gradient(88.44deg, #004549 19.18%, rgba(1, 139, 148, 0.67) 97.65%)",
            }}
            w={"full"}
            minH={"280px"}
            borderRadius={"25px"}
            justifyContent={"start"}
            alignItems={"center"}
            px={5}
            py={{ base: 6, md: 0 }}
          >
            <VStack
              p={5}
              borderRadius={"20px"}
              backgroundColor={"#FFFFFF33"}
              mx={6}
            >
              <Image src={headphone} w={"80px"} h={"80px"} />
            </VStack>
            <VStack alignItems={"start"} justifyContent={"start"}>
              <Heading
                fontSize={"40px"}
                color={"#FFFFFF"}
                fontWeight={"700"}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Get In Touch Now!
              </Heading>
              <Text
                color={"#FFFFFF"}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Contact Us Today for a Free Consultation
              </Text>
            </VStack>
            <Spacer />
            <VStack align="start" spacing={3} mt={{ base: 6, md: 0 }}>
              <HStack align="center">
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
              <HStack align="center">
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
              <HStack align="center">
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

export default AboutUs;
