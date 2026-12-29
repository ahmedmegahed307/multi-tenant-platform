import { useState } from "react";
import PartList from "./PartList";
import CreatePart, { CreatePartValidation } from "./CreatePart";
import {
  Button,
  Drawer,
  Flex,
  HStack,
  Spacer,
  useDisclosure,
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
import { IJobPart } from "../../../../../interfaces/IJobPart";
import useCreatePart from "../../../../../hooks/Settings/Part/useCreatePart";
import DeletePart from "./DeletePart";
import usePartMutation from "../../../../../hooks/Settings/Part/usePartMutation";
import UpdatePart, { UpdatePartValidation } from "./UpdatePart";
import useGetJobParts from "../../../../../hooks/Jobs/useGetJobParts";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import NoResultFound from "../../../../GeneralComponents/NoResultFound";

interface JobPartsProps {
  jobId: number;
}

const PartsMain = ({ jobId }: JobPartsProps) => {
  const { data: parts, isLoading, isError } = useGetJobParts(jobId);

  //create
  const createModal = useDisclosure();
  const createPartQuery = useCreatePart(() => {
    createModal.onClose();
  }, jobId);

  const handleCreateForm = (data: CreatePartValidation) => {
    createPartQuery.mutateAsync({
      productId: parseInt(data.productId),
      quantity: data.quantity,
      jobId: jobId,
      isActive: true,
    });
  };

  //update
  const updateModal = useDisclosure();
  const [updatePart, setUpdatePart] = useState<IJobPart>();
  const partMutation = usePartMutation(
    () => {
      updateModal.onClose();
    },
    true,
    jobId
  );
  const handleUpdateForm = (data: UpdatePartValidation) => {
    const updatedJobPart: IJobPart = {
      id: updatePart?.id,
      productId: parseInt(data.productId),
      quantity: data.quantity,
      jobId: jobId,
      isActive: true,
    };

    partMutation.mutate(updatedJobPart);
  };

  //delete
  const deleteModal = useDisclosure();

  const [deletePartId, setDeletePartId] = useState(0);

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  return (
    <>
      <Flex direction={"column"} alignItems="center">
        <Flex w={"full"} direction={"row"}>
          <Spacer />

          <Button
            leftIcon={<AddIcon />}
            my={4}
            variant="outline"
            size="md"
            onClick={() => {
              createModal.onOpen();
            }}
          >
            Add
          </Button>
        </Flex>
      </Flex>

      <PartList
        parts={parts}
        setDeletePartId={setDeletePartId}
        deleteModal={deleteModal}
        setUpdatePart={setUpdatePart}
        updateModal={updateModal}
      />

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
        <CreatePart onSubmit={handleCreateForm} />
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
        <UpdatePart onSubmit={handleUpdateForm} defaultValue={updatePart} />
      </Drawer>
      {/* Delete Modal  */}
      <DeletePart
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        partId={deletePartId}
        jobId={jobId}
      />
    </>
  );
};

export default PartsMain;
