import {
  useDisclosure,
  Drawer,
  Tabs,
  TabPanels,
  TabPanel,
  Heading,
  Card,
  TabList,
  Tab,
} from "@chakra-ui/react";
import { useState } from "react";

import useAIReport from "../../../hooks/Settings/AIReport/useAIReport";
import useCreateAIReport from "../../../hooks/Settings/AIReport/useCreateAIReport";
import IAIReport from "../../../interfaces/IAIReport";
import CreateAIReport, { CreateAIReportValidation } from "./CreateAIReport";
import { EReportStatus } from "../../../enums/EReportStatus";
import useAuthStore from "../../../store/AuthStore";
import useAIReportMutation from "../../../hooks/Settings/AIReport/useAIReportMutation";
import UpdateAIReport, { UpdateAIReportValidation } from "./UpdateAIReport";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import AIReportList from "./AIReportList";
import DeleteAIReport from "./DeleteAIReport";
import InactiveAIReportList from "./InactiveAIReportList";
import RestoreAIReport from "./RestoreAIReport";

const AIReportMain = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };
  const [activeTab, setActiveTab] = useState("Active");
  const { data, isError, isLoading } = useAIReport(true);
  const { data: inActiveReports } = useAIReport(false);
  const { user } = useAuthStore();

  //create
  const createModal = useDisclosure();
  const createAIReport = useCreateAIReport(() => {
    createModal.onClose();
  });

  const handleCreateForm = (data: CreateAIReportValidation) => {
    const newAIReport: IAIReport = {
      title: data.title,
      description: data.description,
      goal: data.goal,
      status: EReportStatus.PENDING,
      companyId: user?.companyId || 0,
      requestedByCompanyId: user?.companyId,
      createdByUserId: user?.id,
    };
    createAIReport.mutateAsync(newAIReport);
  };

  //update
  const updateModal = useDisclosure();
  const [updateAIReport, setUpdateAIReport] = useState<IAIReport>();
  const aiReportMutation = useAIReportMutation(() => {
    updateModal.onClose();
  }, true);
  const handleUpdateForm = (data: UpdateAIReportValidation) => {
    const aiReport: IAIReport = {
      id: updateAIReport?.id || 0,
      goal: updateAIReport.goal,
      status: updateAIReport?.status,
      title: data.title,
      description: data.description,
      companyId: user?.companyId || 0,
      requestedByCompanyId: user?.companyId,
    };
    aiReportMutation.mutate(aiReport);
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteAIReportId, setDeleteAIReportId] = useState(0);

  //retore
  const restoreModal = useDisclosure();
  const [restoreAIReportId, setRestoreAIReportId] = useState(0);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;
  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} mb={4} ml={4}>
        AI Reports
      </Heading>
      <Tabs
        ml={1}
        orientation="horizontal"
        variant="line"
        index={selectedTab}
        onChange={handleTabChange}
      >
        <TabList>
          <Tab
            color={activeTab === "Active" ? "Primary.700" : "gray.500"}
            onClick={() => setActiveTab("Active")}
          >
            Active
          </Tab>
          <Tab
            color={activeTab === "InActive" ? "Primary.700" : "gray.500"}
            onClick={() => setActiveTab("InActive")}
          >
            Inactive
          </Tab>
        </TabList>
      </Tabs>
      <Tabs w="full" index={selectedTab} onChange={handleTabChange}>
        <TabPanels>
          <TabPanel>
            <AIReportList
              aiReportList={data || []}
              setDeleteAIReportId={setDeleteAIReportId}
              deleteModal={deleteModal}
              setUpdateAIReport={setUpdateAIReport}
              updateModal={updateModal}
              createModal={createModal}
            />
          </TabPanel>
          <TabPanel>
            <InactiveAIReportList
              data={inActiveReports ?? []}
              setRestoreAIReportId={setRestoreAIReportId}
              restoreModal={restoreModal}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Create Modal */}
      <Drawer
        onClose={() => {
          createModal.onClose();
        }}
        isOpen={createModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <CreateAIReport onSubmit={handleCreateForm} />
      </Drawer>

      {/* Update modal  */}

      <Drawer
        onClose={updateModal.onClose}
        isOpen={updateModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <UpdateAIReport
          onSubmit={handleUpdateForm}
          defaultValue={updateAIReport}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteAIReport
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        aiReportId={deleteAIReportId}
      />

      {/* Restore Modal  */}
      <RestoreAIReport
        isOpen={restoreModal.isOpen}
        onClose={restoreModal.onClose}
        aiReportId={restoreAIReportId}
      />
    </Card>
  );
};

export default AIReportMain;
