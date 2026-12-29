import {
  Flex,
  Spacer,
  Button,
  useDisclosure,
  Heading,
  Card,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TableContainer,
  Drawer,
} from "@chakra-ui/react";
import { useState } from "react";
import { AddIcon } from "@chakra-ui/icons";

import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import useCreateJobType from "../../../hooks/Settings/JobType/useCreateJobType";
import useJobType from "../../../hooks/Settings/JobType/useJobType";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import useAuthStore from "../../../store/AuthStore";
import MaintenanceSheetList from "./MaintenanceSheetList";
import ArchivedMaintenanceSheetList from "./ArchivedMaintenanceSheetList";
import CreateMaintenanceSheet, {
  CreateMaintenanceSheetValidation,
} from "./CreateMaintenanceSheet";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import useMaintenanceSheet from "../../../hooks/Settings/MaintenanceSheet/useMaintenanceSheet";
import useCreateMaintenanceSheet from "../../../hooks/Settings/MaintenanceSheet/useCreateMaintenanceSheet";
import DeleteMaintenanceSheet from "./DeleteMaintenanceSheet";
import RestoreMaintenanceSheet from "./RestoreMaintenanceSheet";

const MaintenanceSheetMain = () => {
  const handleTabChange = (index: number) => {
    setSelectedTab(index);
  };
  const [activeTab, setActiveTab] = useState("Active");
  const { user } = useAuthStore();

  // get MaintenanceSheet

  const {
    data: maintenancesheets,
    isLoading,
    isError,
  } = useMaintenanceSheet({
    isActive: true,
    companyId: user?.companyId || 0,
  });

  const { data: archivedMaintenancesheets } = useMaintenanceSheet({
    isActive: false,
    companyId: user?.companyId || 0,
  });

  //create
  const createModal = useDisclosure();

  const createMaintenanceSheetQuery = useCreateMaintenanceSheet(() => {
    createModal.onClose();
  });
  const handleCreateForm = (data: CreateMaintenanceSheetValidation) => {
    const MaintenanceSheet: IMaintenanceSheet = {
      name: data.name,
      description: data.description,
      visibleOn: data.visibleOn,
      jobSubTypesId: data.jobSubtypesId,
      isMandatory: data.isMandatory,
      companyId: user?.companyId || 0,
      createdByUserId: user?.id || 0,
    };
    createMaintenanceSheetQuery.mutateAsync(MaintenanceSheet);
  };

  //update
  const updateModal = useDisclosure();

  //delete
  const deleteModal = useDisclosure();
  const [deleteMaintenanceSheetId, setDeleteMaintenanceSheetId] = useState(0);
  const [selectedTab, setSelectedTab] = useState(0);

  //restore
  const restoreModal = useDisclosure();
  const [restoreMaintenanceSheetId, setRestoreMaintenanceSheetId] = useState(0);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading ml={1} size={"md"} mb={2}>
        Maintenance Sheets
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
            color={activeTab === "Archived" ? "Primary.700" : "gray.500"}
            onClick={() => setActiveTab("Archived")}
          >
            Archived
          </Tab>
        </TabList>
      </Tabs>
      <Tabs w="full" index={selectedTab} onChange={handleTabChange}>
        <TabPanels>
          <TabPanel>
            <MaintenanceSheetList
              maintenanceSheetList={maintenancesheets}
              setDeleteMaintenanceSheetId={setDeleteMaintenanceSheetId}
              createModal={createModal}
              updateModal={updateModal}
              deleteModal={deleteModal}
            />
          </TabPanel>

          <TabPanel>
            <ArchivedMaintenanceSheetList
              archivedMaintenancesheetsList={archivedMaintenancesheets}
              setRestoreMaintenanceSheetId={setRestoreMaintenanceSheetId}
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
        <CreateMaintenanceSheet onSubmit={handleCreateForm} />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteMaintenanceSheet
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        maintenanceSheetId={deleteMaintenanceSheetId}
      />

      {/* Restore Modal  */}
      <RestoreMaintenanceSheet
        isOpen={restoreModal.isOpen}
        onClose={restoreModal.onClose}
        maintenanceSheetId={restoreMaintenanceSheetId}
      />
    </Card>
  );
};

export default MaintenanceSheetMain;
