import "regenerator-runtime";

import {
  Box,
  IconButton,
  Spacer,
  Menu,
  Heading,
  VStack,
  MenuItem,
  MenuButton,
  Stack,
  Avatar,
  Text,
  MenuList,
  HStack,
  MenuGroup,
  MenuDivider,
  Spinner,
  InputGroup,
  Input,
  InputRightElement,
  Divider,
  Popover,
  PopoverTrigger,
  Portal,
  PopoverContent,
  PopoverArrow,
  PopoverHeader,
  PopoverBody,
  Center,
  useMediaQuery,
  useDisclosure,
  InputLeftElement,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";

import { ChevronDownIcon } from "@chakra-ui/icons";
import { FaCircle } from "react-icons/fa";
import useAuthStore from "../../store/AuthStore";
import NotificationPopover from "./Notification/NotificationPopover";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { useEffect, useState } from "react";
import { IconChatSend } from "../../assets/icons/chatgpt/IconChatSend";
import Microphone from "../../assets/icons/jobs/Microphone";
import useAITextProcessingRequest from "../../hooks/AI/useAITextProcessingRequest";
import MicrophoneActive from "../../assets/icons/navbar/MicrophoneActive";
import IconInfo from "../../assets/icons/navbar/IconInfo";
import { SideBarStore } from "../../store/SideBarStore";
import IconUser from "../../assets/icons/clientportal/IconUser";
import HelpIcon from "../../assets/icons/shared/HelpIcon";
import LogOutIcon from "../../assets/icons/authentication/LogOutIcon";
import { IAITextProcessingRequest } from "../../interfaces/IAITextProcessingRequest";
import gptIcon from "../../assets/icons/navbar/gptIcon.svg";
import { EJoyrideClassNames } from "../../enums/EJoyrideClassNames";

function TopNav() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const userStore = useAuthStore();
  const jobLocationsMap = useDisclosure();
  const handleLogout = () => {
    localStorage.removeItem("token");
    userStore.logout();
    navigate("/login");
  };

  const [userInput, setUserInput] = useState("");
  const [isAIProcessing, setIsAIProcessing] = useState(false);

  const {
    transcript,
    listening,
    browserSupportsSpeechRecognition,
    resetTranscript,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setUserInput(transcript);
    }
  }, [transcript]);
  useEffect(() => {
    // Only submit if we stopped listening and have final text
    if (!listening && transcript.trim()) {
      const finalText = transcript.trim();
      setUserInput(finalText);
      handleTextSubmit(finalText);
      resetTranscript(); // Ready for the next command
    }
  }, [listening]); // 🚨 Only trigger when listening stops

  const [isMediumScreen] = useMediaQuery("(min-width: 48em)");

  const textProcessingRequest = useAITextProcessingRequest();
  const handleTextSubmit = async (userInput) => {
    if (!userInput) return;
    setIsAIProcessing(true);
    const logJobModel: IAITextProcessingRequest = {
      companyId: user?.companyId,
      userId: user?.id,
      text: userInput,
    };
    try {
      await textProcessingRequest.mutateAsync(logJobModel);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsAIProcessing(false);
    }
  };

  const { isSideBarCollapsed } = SideBarStore();

  // speech recognition

  const handleSpeechRecognition = () => {
    if (!listening) {
      SpeechRecognition.startListening();
    } else {
      SpeechRecognition.stopListening();
    }
  };

  return (
    <>
      <Box w={"full"} as="nav" pt={5} mb={3}>
        <HStack w={"full"}>
          <Box w={"75%"} position="relative">
            {isAIProcessing && (
              <Spinner
                position="absolute"
                top="30%"
                left="50%"
                transform="translate(-50%, -50%)"
                zIndex="999"
                thickness="4px"
                speed="0.65s"
                emptyColor="Neutral.300"
                color="Primary.700"
              />
            )}
            <InputGroup
              border={userInput !== "" ? "1px none #66CDD3" : "transparent"}
              alignItems={"center"}
              position={"relative"}
            >
              <InputLeftElement
                position={"absolute"}
                top={1}
                left={8}
                alignItems={"center"}
                onClick={() => handleTextSubmit(userInput)}
              >
                <img
                  src={gptIcon}
                  alt="GPT"
                  style={{ width: "35px", height: "35px" }}
                />
              </InputLeftElement>

              <Input
                pl={16}
                size={"lg"}
                borderRadius={10}
                alignItems={"center"}
                focusBorderColor="Primary.500"
                borderWidth={0}
                bg={"white"}
                className={EJoyrideClassNames.JOYRIDE_AITAB}
                placeholder={
                  isMediumScreen
                    ? browserSupportsSpeechRecognition
                      ? "Speak or type your request; let AI do the rest"
                      : "Type your request; let AI do the rest"
                    : ""
                }
                _placeholder={{
                  color: "Neutral.500",
                  opacity: "0.7",
                }}
                ml={isSideBarCollapsed || isMediumScreen ? 5 : 0}
                onChange={(e) => setUserInput(e.target.value!)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleTextSubmit(userInput);
                  }
                }}
                value={userInput}
              />

              {userInput !== "" && (
                <InputRightElement
                  position={"absolute"}
                  right={24}
                  top={1}
                  alignItems={"center"}
                  onClick={() => handleTextSubmit(userInput)}
                >
                  <IconChatSend />
                </InputRightElement>
              )}

              {browserSupportsSpeechRecognition && (
                <InputRightElement
                  position={"absolute"}
                  right={14}
                  top={1}
                  alignItems={"center"}
                  onClick={() => handleSpeechRecognition()}
                >
                  {!listening ? <Microphone /> : <MicrophoneActive />}
                </InputRightElement>
              )}

              <InputRightElement position={"absolute"} right={8}>
                <Center height="40px" mt={2}>
                  <Divider
                    orientation="vertical"
                    style={{ borderColor: "#E2E2E2" }}
                  />
                </Center>
              </InputRightElement>

              <InputRightElement position={"absolute"} right={2}>
                <Menu>
                  <Popover>
                    <PopoverTrigger>
                      <IconButton
                        mt={1}
                        aria-label="AI Keywords"
                        icon={<IconInfo />}
                        variant="ghost"
                        fontSize="xl"
                        mx={5}
                        title="AI Keywords"
                        color={"Neutral.500"}
                        _hover={{ bg: "none", color: "Primary.700" }}
                      />
                    </PopoverTrigger>
                    <Portal>
                      <PopoverContent
                        bg={"#292a2a"}
                        w={{
                          base: "300px",
                          md: "500px",
                        }}
                        border={"none"}
                        mr={12}
                        color="#F5F8FC"
                        borderRadius={5}
                        p={3}
                      >
                        <PopoverArrow ml={6} bg={"#292a2a"} />
                        <PopoverHeader border={"hidden"}>
                          <HStack my={2}>
                            <Heading size={"sm"} fontWeight="bold">
                              AI Keywords for accurate results
                            </Heading>
                          </HStack>
                        </PopoverHeader>
                        <PopoverBody>
                          <VStack align={"start"} spacing={2}>
                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Log Job - Log a job for [CLIENTNAME] against
                                [SITENAME]
                              </Text>
                            </HStack>
                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Do System Analysis - Analyze the system for any
                                issues
                              </Text>
                            </HStack>

                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Travel Vs Work - Compare travel time with work
                              </Text>
                            </HStack>
                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Most used MS - Generate maintenance report
                              </Text>
                            </HStack>
                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Show Engineer Performance - Get engineer
                                performance report
                              </Text>
                            </HStack>
                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Job Performance Report - Get job performance
                              </Text>
                            </HStack>

                            <HStack>
                              <FaCircle size={7} />
                              <Text>
                                Most used Site - Get Job Locations report
                              </Text>
                            </HStack>
                          </VStack>
                        </PopoverBody>
                      </PopoverContent>
                    </Portal>
                  </Popover>
                </Menu>
              </InputRightElement>
            </InputGroup>
          </Box>
          <Spacer />

          {/* <SearchInput /> */}
          <HStack spacing={0} mr={4}>
            <Menu>
              <NotificationPopover />
            </Menu>

            <Box pr={5}>
              <Menu>
                <MenuButton>
                  <Stack direction="row" align={"center"} spacing={1}>
                    <Avatar
                      size={"sm"}
                      bg={"Primary.500"}
                      textColor={"white"}
                      name={user?.firstName + " " + user?.lastName}
                      // src="https://bit.ly/broken-lisdsdsdnk"
                      src={user?.profilePhotoUrl}
                    />
                    <ChevronDownIcon />
                  </Stack>
                </MenuButton>
                <MenuList borderRadius={10} p={5} w={"300"} shadow={"sm"}>
                  <HStack
                    mb={2}
                    pl={1}
                    align={"center"}
                    alignContent={"center"}
                    height={"7vh"}
                    spacing={4}
                  >
                    <Avatar
                      size={"sm"}
                      bg={"Primary.500"}
                      h={"30px"}
                      w={"30px"}
                      fontWeight={"bold"}
                      name={user?.firstName + " " + user?.lastName}
                      src={user?.profilePhotoUrl}
                      // src="https://bit.ly/broken-lisdsdsdnk"
                    />
                    <VStack align={"start"} spacing={0} wrap={"wrap"} ml={-2}>
                      <Heading fontWeight={"lg"} fontSize={"md"}>
                        {user?.firstName + " " + user?.lastName}
                      </Heading>
                      <Text color={"rgba(134, 134, 135, 1)"}>
                        {user?.email}
                      </Text>
                    </VStack>
                  </HStack>

                  <MenuGroup>
                    <Link to={`/globalSettings/userInfo/${user?.id}`}>
                      <MenuItem
                        _hover={{ bg: "#EDEDED" }}
                        borderRadius={10}
                        h={12}
                        icon={<IconUser />}
                      >
                        {" "}
                        Profile
                      </MenuItem>
                    </Link>
                    <Link to={`/globalSettings/company/info`}>
                      <MenuItem
                        _hover={{ bg: "#EDEDED" }}
                        my={1}
                        borderRadius={10}
                        h={12}
                        icon={<HelpIcon />}
                      >
                        Company Info
                      </MenuItem>
                    </Link>
                  </MenuGroup>
                  <MenuDivider
                    w={"247px"}
                    ml={-5}
                    border={"1px solid rgba(0, 0, 0, 0.1)"}
                  />

                  <MenuItem
                    borderRadius={10}
                    h={12}
                    _hover={{ bg: "#EDEDED" }}
                    icon={<LogOutIcon />}
                    onClick={() => handleLogout()}
                  >
                    {" "}
                    Logout
                  </MenuItem>
                </MenuList>
              </Menu>
            </Box>
          </HStack>
        </HStack>
      </Box>
    </>
  );
}

export default TopNav;
