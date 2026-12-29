import {
  Flex,
  Spacer,
  Button,
  useDisclosure,
  Drawer,
  Heading,
  Card,
  Tabs,
  TabPanels,
  TabPanel,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { AddIcon } from "@chakra-ui/icons";

import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import useJobTypeStore from "../../../store/JobTypeStore";
import useJobType from "../../../hooks/Settings/JobType/useJobType";

import usePageTitleStore from "../../../store/NavPageTitleStore";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import useAuthStore from "../../../store/AuthStore";
import JobSubTypeList from "./JobSubTypeList";
import useJobSubType from "../../../hooks/Settings/JobSubType/useJobSubType";
import useCreateJobSubType from "../../../hooks/Settings/JobSubType/useCreateJobSubType";
import CreateJobSubType, { FormCreateValidation } from "./CreateJobSubType";
import DeleteJobSubType from "./DeleteJobSubType";
import UpdateJobSubType, { FormUpdateValidation } from "./UpdateJobSubType";
import useJobSubTypeMutation from "../../../hooks/Settings/JobSubType/useJobSubTypeMutation";
import { IJobType } from "../../../interfaces/IJobType";
import { ExportJobType } from "../../../interfaces/IExportInterfaces";
import { IJobSubType } from "../../../interfaces/IJobSubType";
const JobSubTypesMain = () => {
  const { user } = useAuthStore();
  const pageTitleStore = usePageTitleStore();

  useEffect(() => {
    pageTitleStore.setPageTitle("Job SubTypes");
  }, []);

  const { data: jobSubtypeList, isError, isLoading } = useJobSubType();

  const { data: jobTypeList } = useJobType();
  // //create
  const createModal = useDisclosure();

  const createJobSubTypeQuery = useCreateJobSubType(() => {
    createModal.onClose();
  });
  const handleCreateForm = (data: FormCreateValidation) => {
    createJobSubTypeQuery.mutateAsync({
      name: data.name,
      jobTypeId: parseInt(data?.jobTypeId),
      companyId: user?.companyId,
    });
  };

  // //update
  const updateModal = useDisclosure();

  const [updateJobSubType, setUpdateJobSubType] = useState<IJobSubType>();
  const JobSubTypeMutation = useJobSubTypeMutation(() => {
    updateModal.onClose();
  }, true);
  const handleUpdateForm = (data: FormUpdateValidation) => {
    JobSubTypeMutation.mutateAsync({
      id: updateJobSubType?.id,
      name: data.name,
      jobTypeId: parseInt(data?.jobTypeId),
      companyId: updateJobSubType?.companyId,
      isActive: true,
    });
  };

  //delete
  const deleteModal = useDisclosure();
  const [deleteSubTypeId, setDeleteSubTypeId] = useState(0);

  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} ml={4} mb={4}>
        Job SubTypes
      </Heading>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <JobSubTypeList
              jobSubtypeList={jobSubtypeList || []}
              setDeleteSubTypeId={setDeleteSubTypeId}
              updateModal={updateModal}
              deleteModal={deleteModal}
              createModal={createModal}
              setUpdateJobSubType={setUpdateJobSubType}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* create */}
      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        onClose={createModal.onClose}
        isOpen={createModal.isOpen}
      >
        <CreateJobSubType
          jobTypeList={jobTypeList}
          onSubmit={handleCreateForm}
        />
      </Drawer>

      {/* Update modal  */}

      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        onClose={updateModal.onClose}
        isOpen={updateModal.isOpen}
      >
        <UpdateJobSubType
          jobTypeList={jobTypeList}
          onSubmit={handleUpdateForm}
          defaultValue={updateJobSubType}
        />
      </Drawer>
      {/* Delete Modal  */}
      <DeleteJobSubType
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        subTypeId={deleteSubTypeId}
      />
    </Card>
  );
};

export default JobSubTypesMain;
