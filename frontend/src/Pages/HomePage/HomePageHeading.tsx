import { ChevronRightIcon } from "@chakra-ui/icons";
import {
  Flex,
  VStack,
  HStack,
  Heading,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Box,
  Image,
  Text,
  Spacer,
  Button,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import logo from "../../assets/icons/homepage/logo-1.svg";
import HomePageLogo from "../../assets/icons/homepage/HomePageLogo";

interface Props {
  heading: string;
  route: string;
  backgroundImageName?: string | "";
}

function HomePageHeading({ heading, route, backgroundImageName }: Props) {
  return (
    <>
      <Flex
        as="section"
        w="full"
        h="431.89px"
        backgroundImage={backgroundImageName}
        bgRepeat="no-repeat"
        bgSize="cover"
        bgPosition="center"
      >
        <VStack
          style={{
            background:
              "linear-gradient(88.44deg, #004549 19.18%, rgba(1, 139, 148, 0.67) 97.65%)",
          }}
          w={"full"}
        >
          <HStack p="84px" w="full">
            <Box display={"flex"} as={Link} to="/">
              <Box>
                <HomePageLogo />
              </Box>
            </Box>
            <Spacer />
            <Link to={"/signup"}>
              <Button
                _hover={{ bg: "Primary.700" }}
                color={"#59F5FF"}
                bg={"none"}
                variant={"outline"}
                borderRadius={5}
                border={"1px solid #B6FBFF"}
                size={{
                  base: "sm",
                  md: "md",
                }}
                mr={{
                  base: 2,
                  md: 5,
                }}
              >
                Free Trial
              </Button>
            </Link>
          </HStack>

          <HStack w="full">
            <VStack w="full" alignItems="start" paddingLeft="129px">
              <Box borderLeft="8px solid #00ABB6" padding="23px">
                <Heading
                  color="#FFFFFF"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="700"
                >
                  {heading}
                </Heading>
              </Box>
              <Breadcrumb
                spacing="8px"
                separator={<ChevronRightIcon color="gray.500" />}
                paddingLeft="5"
              >
                <BreadcrumbItem>
                  <BreadcrumbLink as={Link} to="/" color="#CED4DA">
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>

                <BreadcrumbItem>
                  {/* <BreadcrumbLink as={Link} to={`/${route}`} color="#FFFFFF"> */}
                  <BreadcrumbLink as={Link} to={"#"} color="#FFFFFF">
                    {heading}
                  </BreadcrumbLink>
                </BreadcrumbItem>
              </Breadcrumb>
            </VStack>
          </HStack>
        </VStack>
      </Flex>
      <Flex
        clipPath="polygon(67% 15%, 100% 83%, 100% 100%, 0% 100%)"
        as="section"
        w="full"
        h="135px"
        marginTop="-100px"
        zIndex={0}
        position="relative"
      >
        <Box backgroundColor="#F8F9FA" w="full" h="135px"></Box>
      </Flex>
    </>
  );
}

export default HomePageHeading;
