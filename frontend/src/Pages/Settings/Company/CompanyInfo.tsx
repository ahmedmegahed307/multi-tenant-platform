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
import CompanyDetails from "./CompanyDetails/CompanyDetails";
import useAuthStore from "../../../store/AuthStore";
import useGetCompanyById from "../../../hooks/Settings/Company/useGetCompanyById";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import usePageTitleStore from "../../../store/NavPageTitleStore";
import FinancialDetails from "./FinancialDetails/FinancialDetails";
import CompanyAddress from "./CompanyAddress/CompanyAddress";
import useCompanyLogoMutation from "../../../hooks/Settings/Company/CompanyLogo/useCompanyLogoMutation";
import { getCurrentUser } from "../../../services/authService";
import CompanyTerms from "./CompanyTerms/CompanyTerms";
import { FiTrash2, FiUpload } from "react-icons/fi";
import DeleteCompanyPhotoModal from "./DeleteCompanyPhotoModal";
import SLAMain from "./CompanySLA/SLAMain";

const CompanyInfo = () => {
  const pageTitleStore = usePageTitleStore();
  const updateCompanyMutation = useCompanyLogoMutation();
  const editModal = useDisclosure();
  const deleteModal = useDisclosure();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedTab, setSelectedTab] = useState(0);
  const { user, setUser } = useAuthStore();
  const {
    data: company,
    isError,
    isLoading,
  } = useGetCompanyById(user?.companyId || 0);

  useEffect(() => {
    pageTitleStore.setPageTitle("Company Info");
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    updateCompanyMutation
      .mutateAsync({ companyId: company?.id || 0, logo: file })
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
                  Company Info
                </Heading>

                <HStack>
                  <Avatar
                    backgroundColor="#CCEEF0"
                    name={company?.name || ""}
                    src={company?.logoUrl || ""}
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
                      Company Details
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
                      <CompanyDetails company={company} />
                    </TabPanel>
                    <TabPanel>
                      <CompanyAddress company={company} />
                    </TabPanel>
                    <TabPanel>
                      <CompanyTerms company={company} />
                    </TabPanel>
                    <TabPanel>
                      <SLAMain company={company} />
                    </TabPanel>
                    {/* <TabPanel>
                    <FinancialDetails company={company} />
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
      <DeleteCompanyPhotoModal
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        companyId={company?.id ?? 0}
      />
    </>
  );
};

export default CompanyInfo;
