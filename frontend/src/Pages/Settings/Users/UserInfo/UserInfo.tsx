import { useRef, useState } from "react";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Avatar,
  Button,
  HStack,
  VStack,
  Flex,
  useDisclosure,
  Card,
  CardBody,
  Heading,
  Text,
  Input,
  useToast,
  IconButton,
} from "@chakra-ui/react";
import UserDetails from "./UserDetails/UserDetails";
import { useParams } from "react-router-dom";
import useAuthStore from "../../../../store/AuthStore";
import useGetUserById from "../../../../hooks/Settings/User/useGetUserById";
import IsLoading from "../../../GeneralComponents/IsLoading";
import IsError from "../../../GeneralComponents/IsError";
import UpdatePassword from "./UserDetails/UpdatePassword";
import useUserPhotoMutation from "../../../../hooks/Settings/User/UserPhoto/useUserPhotoMutation";
import { FiUpload, FiTrash2 } from "react-icons/fi";
import DeleteUserPhoto from "./UserProfilePhoto/DeleteUserPhoto";
import DeleteUserPhotoModal from "./UserProfilePhoto/DeleteUserPhoto";

const UserInfo = () => {
  const { id } = useParams();
  const { data: user, isLoading, isError } = useGetUserById(parseInt(id));
  const { user: currentUser, setUser } = useAuthStore();
  const [selectedTab, setSelectedTab] = useState(0);

  const fileInputRef = useRef(null);
  const [photo, setPhoto] = useState<File | null>(null);

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };

  const [activeTab, setActiveTab] = useState("Profile Details");

  const editModal = useDisclosure();
  const updateUserPhotoMutation = useUserPhotoMutation();
  const handleUpdateForm = async (data: File) => {
    await updateUserPhotoMutation.mutateAsync({
      userPhoto: data,
      userId: user?.id ?? 0,
      action: "upload",
    });
    editModal.onClose();
  };

  const handleSubmit = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    setPhoto(file);

    if (file) {
      try {
        await handleUpdateForm(file);
        setPhoto(null);
      } catch (error) {
        console.error("errorrs::", error);
      }
    }
  };

  const handleFileButtonClick = () => {
    fileInputRef.current.click();
  };

  const toast = useToast();
  //delete
  const deleteModal = useDisclosure();

  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;

  return (
    <>
      <>
        <Card mr={12} mb={5} px={10} borderRadius={8} boxShadow={"none"}>
          <CardBody>
            <Flex
              w={"full"}
              flexDir={"column"}
              p={4}
              backgroundColor={"#FFFFFF"}
            >
              <VStack
                mb={8}
                w={"full"}
                justifyContent={"center"}
                alignItems={"start"}
              >
                <Heading size={"md"} mb={10}>
                  Profile Setting
                </Heading>

                <HStack>
                  <Avatar
                    backgroundColor={"#CCEEF0"}
                    // name={`${user.firstName} ${user.lastName}`}
                    src={user?.profilePhotoUrl || ""}
                    size={"lg"}
                    color={"black"}
                    m={4}
                  />
                  {user?.userRoleId === 1 && user?.id === currentUser?.id && (
                    <>
                      <IconButton
                        aria-label="Upload photo"
                        icon={<FiUpload />}
                        borderRadius="10px"
                        variant="outline"
                        onClick={handleFileButtonClick}
                      />

                      <IconButton
                        aria-label="Delete photo"
                        icon={<FiTrash2 />}
                        borderRadius="10px"
                        variant={"outline"}
                        size={"md"}
                        m={1}
                        onClick={deleteModal.onOpen}
                      />
                    </>
                  )}
                </HStack>
              </VStack>

              <VStack w={"full"} mb={8}>
                <Tabs
                  orientation="horizontal"
                  variant="line"
                  index={selectedTab}
                  onChange={handleTabChange}
                  w={"full"}
                >
                  <TabList>
                    <Tab
                      color={
                        activeTab === "Profile Details"
                          ? "Primary.700"
                          : "gray.500"
                      }
                      onClick={() => setActiveTab("Profile Details")}
                    >
                      {" "}
                      User Details
                    </Tab>
                    {user?.userRoleId === 1 && user?.id === currentUser?.id && (
                      <Tab
                        color={
                          activeTab === "Password" ? "Primary.700" : "gray.500"
                        }
                        onClick={() => setActiveTab("Password")}
                      >
                        Password
                      </Tab>
                    )}
                  </TabList>
                </Tabs>

                <Tabs w="full" index={selectedTab} onChange={handleTabChange}>
                  <TabPanels>
                    <TabPanel>
                      <UserDetails user={user} />
                    </TabPanel>
                    <TabPanel>
                      <UpdatePassword user={user} />
                    </TabPanel>
                  </TabPanels>
                </Tabs>
              </VStack>
            </Flex>
          </CardBody>
        </Card>

        <Input
          display={"none"}
          type="file"
          accept="image/*"
          ref={fileInputRef}
          w={270}
          onChange={handleSubmit}
        />
      </>

      <DeleteUserPhotoModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        userId={user?.id ?? 0}
      />
    </>
  );
};

export default UserInfo;
