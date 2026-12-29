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
import useSLA from "../../../../hooks/Settings/Company/SLA/useSLA";
import useAuthStore from "../../../../store/AuthStore";
import useCreateSLA from "../../../../hooks/Settings/Company/SLA/useCreateSLA";
import CreateSLA, { FormCreateValidation } from "./CreateSLA";
import ISLA from "../../../../interfaces/ISLA";
import useSLAMutation from "../../../../hooks/Settings/Company/SLA/useSLAMutation";
import UpdateSLA, { FormUpdateValidation } from "./UpdateSLA";
import IsLoading from "../../../GeneralComponents/IsLoading";
import IsError from "../../../GeneralComponents/IsError";
import SLAList from "./SLAList";
import DeleteSLA from "./DeleteSLA";
interface SLAMainProps {
  company: any;
}
const SLAMain = ({ company }: SLAMainProps) => {
  const { data, isLoading, isError } = useSLA();
  const { user } = useAuthStore();

  //create
  const createModal = useDisclosure();
  const createSLAQuery = useCreateSLA(() => {
    createModal.onClose();
  });

  const handleCreateForm = async (data: FormCreateValidation) => {
    const newSLA: ISLA = {
      priority: data.priority,
      completionTimeTarget:
        data.priority === "None" ? 0 : Math.round(data.hours * 60),
      companyId: user?.companyId,
    };
    await createSLAQuery.mutateAsync(newSLA);
  };

  //update
  const updateModal = useDisclosure();
  const [updateSLA, setUpdateSLA] = useState<ISLA>();
  const updateSlamutation = useSLAMutation(() => {
    updateModal.onClose();
  }, true);
  const handleUpdateForm = async (data: FormUpdateValidation) => {
    if (!updateSLA) return;

    const updatedSLA: ISLA = {
      ...updateSLA,
      priority: data.priority,
      completionTimeTarget:
        data.priority === "None" ? 0 : Math.round(data.hours * 60),
      companyId: user?.companyId,
    };

    await updateSlamutation.mutateAsync(updatedSLA);
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteSLAId, setDeleteSLAId] = useState(0);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;
  return (
    <Card mb={5} borderRadius={8} boxShadow={"none"}>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <SLAList
              createModal={createModal}
              data={data || []}
              setDeleteSLAId={setDeleteSLAId}
              setUpdateSLA={setUpdateSLA}
              deleteModal={deleteModal}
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
        <CreateSLA onSubmit={handleCreateForm} existingSLAs={data || []} />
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
        <UpdateSLA
          onSubmit={handleUpdateForm}
          defaultValue={updateSLA}
          existingSLAs={data || []}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteSLA
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        slaId={deleteSLAId}
      />
    </Card>
  );
};

export default SLAMain;
