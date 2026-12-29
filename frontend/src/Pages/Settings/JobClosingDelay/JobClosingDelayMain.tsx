import {
  useDisclosure,
  Drawer,
  Tabs,
  TabPanels,
  TabPanel,
  HStack,
  Heading,
  Card,
} from "@chakra-ui/react";
import { useState } from "react";
import useJobClosingDelay from "../../../hooks/Settings/JobClosingDelay/useJobClosingDelay";
import useCreateJobClosingDelay from "../../../hooks/Settings/JobClosingDelay/useCreateJobClosingDelay";
import UpdateJobClosingDelay, {
  FormUpdateValidation,
} from "./UpdateJobClosingDelay";
import useAuthStore from "../../../store/AuthStore";
import IJobClosingDelay from "../../../interfaces/IJobClosingDelay";
import CreateJobClosingDelay, {
  FormCreateValidation,
} from "./CreateJobClosingDelay";
import useJobClosingDelayMutation from "../../../hooks/Settings/JobClosingDelay/useJobClosingDelayMutation";
import DeleteJobClosingDelay from "./DeleteJobClosingDelay";
import JobClosingDelayList from "./JobClosingDelayList";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";

const JobClosingDelayMain = () => {
  const { data, isLoading, isError } = useJobClosingDelay();
  const { user } = useAuthStore();

  //create
  const createModal = useDisclosure();
  const createJobClosingDelayQuery = useCreateJobClosingDelay(() => {
    createModal.onClose();
  });

  const handleCreateForm = async (data: FormCreateValidation) => {
    const newJobClosingDelay: IJobClosingDelay = {
      reason: data.reason,
      companyId: user?.companyId,
    };
    await createJobClosingDelayQuery.mutateAsync(newJobClosingDelay);
  };

  //update
  const updateModal = useDisclosure();
  const [updateJobClosingDelay, setUpdateJobClosingDelay] =
    useState<IJobClosingDelay>();
  const updateJobClosingDelayMutation = useJobClosingDelayMutation(() => {
    updateModal.onClose();
  }, true);
  const handleUpdateForm = (data: FormUpdateValidation) => {
    const updatedJobClosingDelay: IJobClosingDelay = {
      id: updateJobClosingDelay?.id,
      reason: data.reason,
      companyId: user?.companyId,
    };
    updateJobClosingDelayMutation.mutateAsync(updatedJobClosingDelay);
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteJobClosingDelayId, setDeleteJobClosingDelayId] = useState(0);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;
  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} mb={4} ml={4}>
        Job Closing Delays
      </Heading>

      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <JobClosingDelayList
              createModal={createModal}
              data={data || []}
              setDeleteJobClosingDelayId={setDeleteJobClosingDelayId}
              deleteModal={deleteModal}
              setUpdateJobClosingDelay={setUpdateJobClosingDelay}
              updateModal={updateModal}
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
        <CreateJobClosingDelay onSubmit={handleCreateForm} />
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
        <UpdateJobClosingDelay
          onSubmit={handleUpdateForm}
          defaultValue={updateJobClosingDelay}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteJobClosingDelay
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        jobClosingDelayId={deleteJobClosingDelayId}
      />
    </Card>
  );
};

export default JobClosingDelayMain;
