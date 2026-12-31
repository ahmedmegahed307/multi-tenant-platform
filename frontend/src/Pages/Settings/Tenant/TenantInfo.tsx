import { useEffect, useRef, useState } from "react";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Avatar,
  Button,
  Flex,
  HStack,
  VStack,
  Card,
  CardBody,
  Heading,
  Input,
  IconButton,
  useDisclosure,
} from "@chakra-ui/react";
import TenantDetails from "./TenantDetails/TenantDetails";
import useAuthStore from "../../../store/AuthStore";
import useGetTenantById from "../../../hooks/Settings/Tenant/useGetTenantById";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import usePageTitleStore from "../../../store/NavPageTitleStore";
import FinancialDetails from "./FinancialDetails/FinancialDetails";
import TenantAddress from "./TenantAddress/TenantAddress";
import useTenantLogoMutation from "../../../hooks/Settings/Tenant/TenantLogo/useTenantLogoMutation";
import { getCurrentUser } from "../../../services/authService";
import TenantTerms from "./TenantTerms/TenantTerms";
import { FiTrash2, FiUpload } from "react-icons/fi";
import DeleteTenantPhotoModal from "./DeleteTenantPhotoModal";
import SLAMain from "./TenantSLA/SLAMain";

const TenantInfo = () => {
  const pageTitleStore = usePageTitleStore();
  const updateTenantMutation = useTenantLogoMutation();
  const editModal = useDisclosure();
  const deleteModal = useDisclosure();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const { user, setUser } = useAuthStore();
  const {
    data: tenant,
    isError,
    isLoading,
  } = useGetTenantById(user?.tenantId || 0);

  useEffect(() => {
    pageTitleStore.setPageTitle("Tenant Info");
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    updateTenantMutation
      .mutateAsync({ tenantId: tenant?.id || 0, logo: file })
      .then((response) => {
        getCurrentUser().then((updatedUser) => {
          setUser(updatedUser);
        });
      })
      .catch((error) => console.error("Logo upload error:", error));
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };

  const [activeTab, setActiveTab] = useState("Details");

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  return (
    <>
      <>
        <Card mr={12} mb={5} px={10} borderRadius={8} boxShadow={"none"}>
          <CardBody>
            <Flex w="full" flexDir="column" p={4} backgroundColor="#FFFFFF">
              <VStack w="full" justifyContent="center" alignItems="start">
                <Heading size="md" mb={10}>
                  Tenant Info
                </Heading>

                <HStack>
                  <Avatar
                    backgroundColor="#CCEEF0"
                    name={tenant?.name || ""}
                    src={tenant?.logoUrl || ""}
                    size="lg"
                    color="black"
                    m={4}
                  />

                  <IconButton
                    aria-label="Upload photo"
                    icon={<FiUpload />}
                    borderRadius="10px"
                    variant="outline"
                    onClick={handleButtonClick}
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
                </HStack>
              </VStack>

              <VStack w="full" mb={5}>
                <Tabs
                  orientation="horizontal"
                  variant="line"
                  index={selectedTab}
                  onChange={handleTabChange}
                  w="full"
                >
                  <TabList>
                    <Tab
                      color={
                        activeTab === "Details" ? "Primary.700" : "gray.500"
                      }
                      onClick={() => setActiveTab("Details")}
                    >
                      Tenant Details
                    </Tab>

                    <Tab
                      color={
                        activeTab === "Address" ? "Primary.700" : "gray.500"
                      }
                      onClick={() => setActiveTab("Address")}
                    >
                      Address
                    </Tab>
                    <Tab
                      color={activeTab === "Terms" ? "Primary.700" : "gray.500"}
                      onClick={() => setActiveTab("Terms")}
                    >
                      Terms And Conditions
                    </Tab>
                    <Tab
                      color={activeTab === "SLA" ? "Primary.700" : "gray.500"}
                      onClick={() => setActiveTab("SLA")}
                    >
                      Service Level Agreements (SLA)
                    </Tab>

                    {/* <Tab
                    color={
                      activeTab === "Financial" ? "Primary.700" : "gray.500"
                    }
                    onClick={() => setActiveTab("Financial")}
                  >
                    Financial Details
                  </Tab> */}
                  </TabList>
                </Tabs>

                <Tabs w="full" index={selectedTab} onChange={handleTabChange}>
                  <TabPanels>
                    <TabPanel>
                      <TenantDetails tenant={tenant} />
                    </TabPanel>
                    <TabPanel>
                      <TenantAddress tenant={tenant} />
                    </TabPanel>
                    <TabPanel>
                      <TenantTerms tenant={tenant} />
                    </TabPanel>
                    <TabPanel>
                      <SLAMain tenant={tenant} />
                    </TabPanel>
                    {/* <TabPanel>
                    <FinancialDetails tenant={tenant} />
                  </TabPanel> */}
                  </TabPanels>
                </Tabs>
              </VStack>
            </Flex>
          </CardBody>
        </Card>

        <Input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          display="none"
          onChange={handleFileChange}
        />
      </>
      <DeleteTenantPhotoModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        tenantId={tenant?.id ?? 0}
      />
    </>
  );
};

export default TenantInfo;
