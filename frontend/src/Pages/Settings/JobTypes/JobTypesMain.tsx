import {
  useDisclosure,
  Drawer,
  Heading,
  Card,
  Tabs,
  TabPanels,
  TabPanel,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

import DeleteJobType from "./DeleteJobType";
import useJobTypeStore from "../../../store/JobTypeStore";
import useCreateJobType from "../../../hooks/Settings/JobType/useCreateJobType";
import useJobType from "../../../hooks/Settings/JobType/useJobType";
import useJobTypeMutation from "../../../hooks/Settings/JobType/useJobTypeMutation";
import CreateJobType, { FormCreateValidation } from "./CreateJobType";
import UpdateJobType, { FormUpdateValidation } from "./UpdateJobType";
import JobTypeList from "./JobTypeList";
import usePageTitleStore from "../../../store/NavPageTitleStore";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import useAuthStore from "../../../store/AuthStore";
const JobTypesMain = () => {
  // get jobTypeList
  const { data: jobTypeList, isError, isLoading } = useJobType();
  const { updateJobTypeInput } = useJobTypeStore();

  const { user } = useAuthStore();
  const pageTitleStore = usePageTitleStore();

  useEffect(() => {
    pageTitleStore.setPageTitle("Job Types");
  }, []);

  //create
  const createModal = useDisclosure();

  const createJobTypeQuery = useCreateJobType(() => {
    createModal.onClose();
  });
  const handleCreateForm = (data: FormCreateValidation) => {
    createJobTypeQuery.mutateAsync({
      name: data.name,
      companyId: user?.companyId,
    });
  };

  //update
  const updateModal = useDisclosure();
  const updateJobType = useJobTypeMutation(() => {
    updateModal.onClose();
  }, true);
  const handleUpdateForm = (data: FormUpdateValidation) => {
    updateJobType.mutateAsync(data);
  };

  //delete
  const deleteModal = useDisclosure();
  const [deleteJobTypeId, setDeleteJobTypeId] = useState(0);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} ml={4} mb={4}>
        Job Types
      </Heading>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <JobTypeList
              jobTypeList={jobTypeList || []}
              setDeleteJobTypeId={setDeleteJobTypeId}
              updateModal={updateModal}
              deleteModal={deleteModal}
              createModal={createModal}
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
        <CreateJobType onSubmit={handleCreateForm} />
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
        <UpdateJobType
          onSubmit={handleUpdateForm}
          defaultValue={updateJobTypeInput}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteJobType
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        jobTypeId={deleteJobTypeId}
      />
    </Card>
  );
};

export default JobTypesMain;
