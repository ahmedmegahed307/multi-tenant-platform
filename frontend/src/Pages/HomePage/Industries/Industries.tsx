import { ChevronRightIcon } from "@chakra-ui/icons";
import {
  Flex,
  VStack,
  HStack,
  Stack,
  Divider,
  Heading,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Box,
  Text,
  Image,
  Card,
  CardBody,
  Grid,
  GridItem,
  Spacer,
  ButtonGroup,
  Button,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";

import bgImg from "../../../assets/img/homepage/photographer-plater-1.png";
import logo from "../../../assets/icons/homepage/logo-1.svg";
import backgroupCus from "../../../assets/icons/industries/business-hand-writing-notes-car-seat-preparing-meeting.png";
import MarketingPageShell from "../branding/MarketingPageShell";
import PageHero from "../branding/PageHero";
import IndustryItem from "./IndustryItem";
import electricalLogo from "../../../assets/icons/industries/electricity.svg";
import buildingLogo from "../../../assets/icons/industries/BuildingConst.svg";
import hvac from "../../../assets/icons/industries/HVAC.svg";
import plumbing from "../../../assets/icons/industries/Plumbing.svg";
import propertyM from "../../../assets/icons/industries/PropertyMain.svg";
import applianceR from "../../../assets/icons/industries/ApplianceRep.svg";
import actionIcon from "../../../assets/icons/industries/action_icon.png";
import ArrowRight from "../../../assets/icons/sidemenu/ArrowRight";
import Event from "../../../assets/icons/industries/Event.svg";
import RightArrow from "../../../assets/icons/industries/icon-arrow-right.svg";
import Blog from "../../../assets/icons/industries/Blog.svg";
import Careers from "../../../assets/icons/industries/Careers.svg";
import FAQ from "../../../assets/icons/industries/FAQ.svg";
import TestimonialCarousel from "../TestimonialCarousel";
import { useEffect } from "react";
import { brandName, brandShortName } from "../../../statics/brand";

function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <MarketingPageShell>
      <PageHero
        title="Industries"
        subtitle={`From gas and plumbing to facilities management — ${brandShortName} adapts to how your trade works.`}
      />

      <Flex
        w="full"
        h="full"
        p="84px"
        backgroundColor="#F8F9FA"
        alignItems="center"
      >
        <Card w="full" marginTop="-200px" borderRadius="20px 20px 0px 0px">
          <CardBody p={10}>
            <Grid
              templateColumns={{
                base: "repeat(1, 1fr)",
                xl: "repeat(2, 1fr)",
                "2xl": "repeat(3, 1fr)",
              }}
              gap={100}
              mt={10}
            >
              <GridItem w="100%">
                <IndustryItem
                  logo={electricalLogo}
                  title="Electrical"
                  description={`Allow ${brandName} to deal with scheduling and despatching, workflow management, risk assessments, checklists and invoicing while you focus on the job.`}
                />
              </GridItem>
              <GridItem w="100%">
                <IndustryItem
                  logo={buildingLogo}
                  title="Building & Construction"
                  description="Manage and maintain assets on site with our built in asset management feature."
                />
              </GridItem>
              <GridItem w="100%">
                <IndustryItem
                  logo={hvac}
                  title="HVAC"
                  description="Our software helps you with scheduling & completing jobs with industry compliance checklist and forms."
                />
              </GridItem>
              <GridItem w="100%">
                <IndustryItem
                  logo={plumbing}
                  title="Plumbing"
                  description="We know how hard and busy your work is. We are here to help you reduce your heavy work process and utilize our online booking feature."
                />
              </GridItem>
              <GridItem w="100%">
                <IndustryItem
                  logo={propertyM}
                  title="Property Maintenance"
                  description="Optimise your property maintenance operations by easily turning a client request into a job and completing all the necessary forms in our mobile app."
                />
              </GridItem>
              <GridItem w="100%">
                <IndustryItem
                  logo={applianceR}
                  title="Appliance Repair"
                  description="Save your working time by reducing scheduling errors, and enable remote consultation and diagnostic with customers with our in-app text/video chat."
                />
              </GridItem>
            </Grid>
          </CardBody>
        </Card>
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

        <Card
          w={"80%"}
          backgroundColor={"#FFFFFF"}
          mx={"auto"}
          mt={"-50px"}
          mb={"50px"}
        >
          <CardBody py={10} px={10}>
            <Stack
              w={"full"}
              direction={{ base: "column", md: "row" }} // column on mobile, row on desktop
              align="center"
              spacing={4}
            >
              <Image src={actionIcon} h={"72px"} w={"72px"} />
              <VStack alignItems={"start"}>
                <Heading>
                  See {brandName} in Action at Your Organization
                </Heading>
                <Text>Get in touch with us!</Text>
              </VStack>
              <Spacer />
              <ButtonGroup
                isAttached
                as={Link}
                to={"/quick-demo"}
                mt={{ base: 4, md: 0 }}
              >
                <Button
                  borderRadius={5}
                  boxShadow="3px 12px 35px 0px rgba(35, 190, 123, 0.30)"
                  h="40px"
                  w="180px"
                  color="white"
                  borderRightRadius="none"
                  border="none"
                  _hover={{ bgColor: "none" }}
                  rightIcon={<ArrowRight />}
                  bg="#33BCC5"
                  cursor="pointer"
                >
                  Book a demo
                </Button>
              </ButtonGroup>
            </Stack>
          </CardBody>
        </Card>
      </Flex>

      <Flex w={"full"} flexDir={"column"} backgroundColor="#F8F9FA">
        <HStack
          w="80%"
          mx={"auto"}
          alignItems="start"
          justifyContent="start"
          mt={10}
        >
          <Divider
            h="80px"
            border="6px solid #00ABB6"
            borderRadius="10px"
            marginRight={5}
            orientation="vertical"
          />
          <VStack
            h={"80px"}
            w="full"
            alignItems="start"
            justifyContent="center"
          >
            <Heading
              color="#292A2B"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontWeight="700"
            >
              Explore {brandName}
            </Heading>
          </VStack>
        </HStack>

        <Grid
          w="80%"
          mx={"auto"}
          mt={20}
          templateColumns={{
            base: "repeat(1, 1fr)",
            lg: "repeat(2, 1fr)",
          }}
          gap={20}
        >
          <GridItem w={"100%"} cursor={"pointer"} as={"a"}>
            <Card w={"full"} h={"120px"}>
              <CardBody>
                <HStack w={"full"}>
                  <Image src={Event} h="48px" w="48px" />

                  <VStack alignItems={"start"} justifyContent={"start"}>
                    <Heading>Events</Heading>
                    <Text color={"#878787"}>Find upcoming events near you</Text>
                  </VStack>
                  <Spacer />
                  <Image src={RightArrow} h="48px" />
                </HStack>
              </CardBody>
            </Card>
          </GridItem>

          <GridItem w={"100%"} cursor={"pointer"} as={"a"}>
            <Card w={"full"} h={"120px"}>
              <CardBody>
                <HStack w={"full"}>
                  <Image src={Blog} h="48px" w="48px" />
                  <VStack alignItems={"start"} justifyContent={"start"}>
                    <Heading>Blog</Heading>
                    <Text color={"#878787"}>
                      The latest news, product updates, and industry insight
                    </Text>
                  </VStack>
                  <Spacer />
                  <Image src={RightArrow} h="48px" />
                </HStack>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>

        <Grid
          w="80%"
          mx={"auto"}
          mt={10}
          mb={40}
          templateColumns={{
            base: "repeat(1, 1fr)",
            lg: "repeat(2, 1fr)",
          }}
          gap={20}
        >
          <GridItem w={"100%"} cursor={"pointer"} as={"a"}>
            <Card w={"full"} h={"120px"}>
              <CardBody>
                <HStack w={"full"}>
                  <Image src={Careers} h="48px" w="48px" />
                  <VStack alignItems={"start"} justifyContent={"start"}>
                    <Heading>Careers</Heading>
                    <Text color={"#878787"}>
                      Want to work with the best minds in the business?
                    </Text>
                  </VStack>
                  <Spacer />
                  <Image src={RightArrow} h="48px" />
                </HStack>
              </CardBody>
            </Card>
          </GridItem>

          <GridItem w={"100%"} cursor={"pointer"} as={"a"}>
            <Card w={"full"}>
              <CardBody>
                <HStack w={"full"}>
                  <Image src={FAQ} h="48px" w="48px" />
                  <VStack alignItems={"start"} justifyContent={"start"}>
                    <Heading>FAQ</Heading>
                    <Text color={"#878787"}>
                      Find quick answers to common questions about our services,
                      and how we operate.
                    </Text>
                  </VStack>
                  <Spacer />
                  <Image src={RightArrow} h="48px" />
                </HStack>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </Flex>
    </MarketingPageShell>
  );
}

export default Industries;
