import React, { useEffect, useState } from "react";
import {
  Box,
  Flex,
  VStack,
  Link as ChakraLink,
  Collapse,
  Button,
  useDisclosure,
  Text,
  HStack,
  Divider,
  Icon,
  Image,
  useMediaQuery,
  IconButton,
} from "@chakra-ui/react";
import { ChatIcon, ChevronDownIcon } from "@chakra-ui/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { Briefcase } from "../../assets/icons/clientportal/IconBriefcase";
import { LogoSVG } from "../../assets/icons/sidemenu/logoWhiteSVG";
import { IconDashboard } from "../../assets/icons/sidemenu/IconDashboard";
import { Calendar } from "../../assets/icons/clientportal/IconCalendar";
import { Setting } from "../../assets/icons/sidemenu/IconSetting";
import { ReportsIcon } from "../../assets/icons/sidemenu/IconReports";
import useAuthStore from "../../store/AuthStore";
import ArrowCollapseRight from "../../assets/icons/sidemenu/ArrowCollapseRight";
import ArrowCollapseLeft from "../../assets/icons/sidemenu/ArrowCollapseLeft";
import { SideBarStore } from "../../store/SideBarStore";
import LogoBackground from "../../assets/icons/sidemenu/LogoBackground";
import AfsgoLogo from "../../assets/img/branding/AfsgoLogo";
import { isAfsgoHost } from "../../statics/brand";
import { SUPPORT_TICKETS_ENABLED } from "../../statics/features";
import { EJoyrideClassNames } from "../../enums/EJoyrideClassNames";

const SideBar = () => {
  const { setIsSideBarCollapsed } = SideBarStore();

  const [isLargerThan800] = useMediaQuery("(min-width: 800px)");
  const [isOpen, setIsOpen] = useState(isLargerThan800);

  useEffect(() => {
    setIsOpen(isLargerThan800);
  }, [isLargerThan800]);
  const { user } = useAuthStore();
  const navigate = useNavigate();
  console.log("", user?.company?.logoUrl);
  return (
    <Box
      borderRight="1px solid"
      h="100vh"
      borderColor="gray.200"
      bgColor={"#292a2a"}
      // bgColor={"white"}
      as="nav"
      style={{
        transition: "transform 0.7s ease-in-out",
      }}
      pt={4}
      position={"relative"}
    >
      <Flex alignItems="flex-start" justifyContent={"center"} h="100%">
        {isOpen ? (
          <Flex
            h="100%"
            direction="column"
            alignItems="center"
            pt={user?.company?.logoUrl ? 0 : 20}
          >
            {user?.company?.logoUrl ? (
              <Box mb={5}>
                <Image
                  src={user.company.logoUrl}
                  h={20}
                  maxW={{
                    base: "auto",
                    md: "28",
                    lg: "36",
                    xl: "44",
                    "2xl": "56",
                    "3xl": "72",
                  }}
                  objectFit="contain"
                  cursor="pointer"
                  onClick={() => navigate("/dashboard")}
                  alt="Company Logo"
                />
              </Box>
            ) : (
              <Box
                position="absolute"
                top={6}
                left="35%"
                transform="translateX(-35%)"
              >
                <IconButton
                  w={{
                    base: "auto",
                    md: "28",
                    lg: "36",
                    xl: "56",
                  }}
                  _hover={{ bg: "none" }}
                  bg="none"
                  icon={
                    isAfsgoHost ? <AfsgoLogo height={28} onDark /> : <LogoSVG />
                  }
                  onClick={() => navigate("/dashboard")}
                  cursor="pointer"
                  aria-label="Navigate to dashboard"
                />
              </Box>
            )}

            <Box position={"absolute"} top={5} right={0}>
              <IconButton
                onClick={() => {
                  setIsOpen(!isOpen);

                  setIsSideBarCollapsed(true);
                }}
                aria-label="arrow-collapse"
                icon={<ArrowCollapseLeft />}
                variant="ghost"
                fontSize="xl"
                pl={6}
                title=""
                color={"Primary.700"}
                _hover={{ bg: "none", color: "Primary.700" }}
              />
            </Box>
            <VStack
              h="100%"
              spacing={4}
              w={{
                base: "auto",
                md: "32",
                lg: "40",
                xl: "56",
                "3xl": "72",
              }}
              align="start"
            >
              <SideBarItem
                icon={<IconDashboard />}
                text="Dashboard"
                url="/dashboard"
                className={EJoyrideClassNames.JOYRIDE_DASHBOARD}
              />
              <SideBarItem
                icon={<Briefcase />}
                text="Jobs"
                url="/jobs"
                className={EJoyrideClassNames.JOYRIDE_JOBS_TAB}
              />

              <SideBarItem
                icon={<Calendar />}
                text="Scheduler"
                url="/scheduler"
              />

              <SideBarItem
                icon={<ReportsIcon />}
                text="Reports"
                url="/"
                subItems={[
                  {
                    text: "Job Query Report",
                    url: "/reports/jobQuery",
                  },
                  {
                    text: "Time Sheet Report",
                    url: "/reports/timeSheet",
                  },
                ]}
              />

              {SUPPORT_TICKETS_ENABLED && (
                <SideBarItem
                  icon={<ChatIcon boxSize="18px" />}
                  text="Support"
                  url="/support"
                />
              )}

              <Divider></Divider>

              <SideBarItem
                icon={<Setting />}
                text="Global Settings"
                url={`/globalSettings/userInfo/${user?.id}`}
              />
            </VStack>
          </Flex>
        ) : (
          <VStack spacing={8} w={10} align="start" mt={20}>
            <Box
              position={"absolute"}
              top={7}
              left="50%"
              transform="translateX(-50%)"
              boxSize={10}
            >
              <Icon
                as={LogoBackground}
                onClick={() => navigate("/")}
                cursor={"pointer"}
              ></Icon>
            </Box>
            <Box
              position={"absolute"}
              top={5}
              right={-6}
              display={{
                base: "none",
                md: "flex",
              }}
              onClick={() => {
                setIsOpen(!isOpen);

                setIsSideBarCollapsed(false);
              }}
              zIndex={10000}
            >
              <IconButton
                aria-label="arrow-collapse"
                icon={<ArrowCollapseRight />}
                variant="ghost"
                fontSize="xl"
                pl={14}
                title=""
                color={"Primary.700"}
                _hover={{ bg: "none", color: "Primary.700" }}
              />
            </Box>

            <SideBarCollapsedItem icon={<IconDashboard />} url="/dashboard" />
            <SideBarCollapsedItem icon={<Briefcase />} url="/jobs" />
            <SideBarCollapsedItem icon={<Calendar />} url="/scheduler" />
            <Divider></Divider>
            <SideBarCollapsedItem
              icon={<ReportsIcon />}
              url="/reports/jobQuery"
            />
            {SUPPORT_TICKETS_ENABLED && (
              <SideBarCollapsedItem icon={<ChatIcon boxSize="18px" />} url="/support" />
            )}
            <Divider></Divider>
            <SideBarCollapsedItem
              icon={<Setting />}
              url={`/globalSettings/userInfo/${user?.id}`}
            />
          </VStack>
        )}
      </Flex>
    </Box>
  );
};

export default SideBar;

interface SubItemProps {
  text: string;
  url: string;
}

interface SideBarItemProps {
  text?: string;
  url?: string;
  icon: React.ReactElement;
  subItems?: SubItemProps[];
  className?: string;
}
const SideBarItem = ({
  text,
  url,
  icon,
  subItems,
  className,
}: SideBarItemProps) => {
  const isDropdown = subItems && subItems.length > 0;

  const { isOpen, onToggle } = useDisclosure();

  return (
    <>
      {isDropdown ? (
        <>
          <Button
            onClick={onToggle}
            variant="ghost"
            w="full"
            fontWeight="normal"
            fontSize={"sm"}
            color="#F1F1F1"
            _hover={{ bg: "#4e4e4e", color: "Primary.700" }}
            px={{
              base: 1,
              md: 2,
              lg: 2,
              xl: 5,
            }}
            py={2}
            justifyContent="space-between"
          >
            <Flex alignItems="center" justify="space-between" w="full">
              <Flex alignItems="center">
                <HStack>
                  <Box>{icon}</Box>
                  <Text fontWeight={"semibold"}>{text}</Text>
                </HStack>
              </Flex>
              <ChevronDownIcon
                boxSize={6}
                transform={isOpen ? "rotate(180deg)" : ""}
              />
            </Flex>
          </Button>
          <Collapse in={isOpen} animateOpacity>
            <VStack spacing={2} align="start" ml={5}>
              {subItems?.map((subItem) => (
                <ChakraLink
                  key={subItem.url}
                  as={NavLink}
                  to={subItem.url}
                  fontWeight="semibold"
                  display="flex"
                  alignItems="center"
                  fontSize={"sm"}
                  color="#F1F1F1"
                  _hover={{
                    color: "#1396ab",
                  }}
                  _activeLink={{
                    color: "Primary.700",
                  }}
                >
                  {subItem.text}
                </ChakraLink>
              ))}
            </VStack>
          </Collapse>
        </>
      ) : (
        <ChakraLink
          className={
            className === EJoyrideClassNames.JOYRIDE_JOBS_TAB
              ? EJoyrideClassNames.JOYRIDE_JOBS_TAB
              : className === EJoyrideClassNames.JOYRIDE_DASHBOARD
                ? EJoyrideClassNames.JOYRIDE_DASHBOARD
                : ""
          }
          w="full"
          as={NavLink}
          fontWeight="normal"
          fontSize={"sm"}
          color={"#F1F1F1"}
          _hover={{
            bg: "#4e4e4e",
            color: "Primary.700",
          }}
          _activeLink={{
            bg: "#4e4e4e",
            color: "#00D2DF",
            borderRadius: "8",
            borderRight: "2px solid",
          }}
          to={url}
          px={{
            base: 1,
            md: 2,
            lg: 2,
            xl: 5,
          }}
          pr={{ xl: 1 }}
          py={2}
          borderRadius="8"
          display="flex"
          alignItems="center"
        >
          <HStack
            w={"full"}
            _activeLink={{
              borderRight: {
                base: "none",
                xl: "2px solid",
              },
              borderColor: "Primary.700",
            }}
          >
            <Box>{icon}</Box>
            <Text fontWeight={"semibold"}>{text}</Text>
          </HStack>
        </ChakraLink>
      )}
    </>
  );
};

const SideBarCollapsedItem = ({ url, icon }: SideBarItemProps) => {
  return (
    <>
      <ChakraLink
        w="auto"
        as={NavLink}
        fontWeight="normal"
        fontSize={"sm"}
        color="#F1F1F1"
        padding={2}
        borderRadius={8}
        _hover={{
          bg: "#4e4e4e",
          color: "Primary.700",
        }}
        _activeLink={{
          bg: "#4e4e4e",
          color: "#00D2DF",
          borderColor: "#00D2DF",
        }}
        to={url}
        display="flex"
      >
        <HStack
          w={"full"}
          _activeLink={{
            borderColor: "#00D2DF",
          }}
        >
          <Box>{icon}</Box>
        </HStack>
      </ChakraLink>
    </>
  );
};
