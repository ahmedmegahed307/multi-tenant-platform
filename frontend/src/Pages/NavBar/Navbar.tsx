import "regenerator-runtime";

import {
  Box,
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
  useMediaQuery,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";

import { ChevronDownIcon } from "@chakra-ui/icons";
import useAuthStore from "../../store/AuthStore";
import NotificationPopover from "./Notification/NotificationPopover";
import { useSpeechRecognition } from "react-speech-recognition";
import { useState } from "react";
import { SideBarStore } from "../../store/SideBarStore";
import IconUser from "../../assets/icons/clientportal/IconUser";
import HelpIcon from "../../assets/icons/shared/HelpIcon";
import LogOutIcon from "../../assets/icons/authentication/LogOutIcon";

function Navbar() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const userStore = useAuthStore();

  const handleLogout = () => {
    localStorage.removeItem("token");
    userStore.logout();
    navigate("/login");
  };

  return (
    <>
      <Box w={"full"} as="nav" pt={5} mb={3}>
        <HStack w={"full"}>
          <Spacer />
          //test
          {/* <SearchInput /> */}
          <HStack spacing={0} mr={4}>
            <Menu>
              <NotificationPopover />
            </Menu>

            <Box pr={5} pt={1}>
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

export default Navbar;
