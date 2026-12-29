import { Drawer, Heading, VStack, useDisclosure } from "@chakra-ui/react";

import { useState } from "react";

import { IClientContract } from "../../../../../interfaces/IClientContract";
import { IPMLine } from "../../../../../interfaces/IPMLine";

import usePMLine from "../../../../../hooks/Settings/PMLine/usePMLine";
import usePMLineMutation from "../../../../../hooks/Settings/PMLine/usePMLineMutation";

import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";

import PMLineList from "./PMLineList";
import CreatePMLine from "./CreatePMLine";
import UpdatePMLine from "./UpdatePMLine";

import PMVisitMain from "../PMVisit/PMVisitMain";

interface PMLineMainProps {
  contract: IClientContract;
}

const PMLineMain = ({ contract }: PMLineMainProps) => {
  const { data: pmLines, isLoading, isError } = usePMLine(contract.id ?? 0);

  const [selectedPMLineId, setSelectedPMLineId] = useState<number>();

  const [lineToUpdate, setLineToUpdate] = useState<IPMLine>();

  const selectedPMLine = pmLines?.find((line) => line.id === selectedPMLineId);

  // Create

  const createModal = useDisclosure();

  const createMutation = usePMLineMutation(createModal.onClose);

  const handleCreateForm = (data: IPMLine) => {
    createMutation.mutate({
      type: "create",
      data,
    });
  };

  // Update

  const updateModal = useDisclosure();

  const updateMutation = usePMLineMutation(updateModal.onClose);

  const handleUpdateForm = (data: IPMLine) => {
    if (!lineToUpdate?.id) return;

    updateMutation.mutate({
      type: "update",
      id: lineToUpdate.id,
      data,
    });
  };

  if (isLoading) {
    return <IsLoading />;
  }

  if (isError) {
    return <IsError />;
  }

  return (
    <VStack align="stretch" spacing={4}>
      <Heading size="sm">PM Lines</Heading>

      <PMLineList
        pmLines={pmLines ?? []}
        selectedPMLineId={selectedPMLineId}
        onCreate={createModal.onOpen}
        onUpdate={(line) => {
          setLineToUpdate(line);
          updateModal.onOpen();
        }}
        onViewVisits={(line) => {
          setSelectedPMLineId(line.id);
        }}
      />

      {/* Selected PM Line's Planned Visits */}

      {selectedPMLine && (
        <PMVisitMain
          key={selectedPMLine.id}
          contract={contract}
          pmLine={selectedPMLine}
          onClose={() => setSelectedPMLineId(undefined)}
        />
      )}

      {/* Create Drawer */}

      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        isOpen={createModal.isOpen}
        onClose={createModal.onClose}
        closeOnOverlayClick={!createMutation.isLoading}
        closeOnEsc={!createMutation.isLoading}
      >
        {createModal.isOpen && (
          <CreatePMLine
            contract={contract}
            onSubmit={handleCreateForm}
            isSubmitting={createMutation.isLoading}
          />
        )}
      </Drawer>

      {/* Update Drawer */}

      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        isOpen={updateModal.isOpen}
        onClose={updateModal.onClose}
        closeOnOverlayClick={!updateMutation.isLoading}
        closeOnEsc={!updateMutation.isLoading}
      >
        {updateModal.isOpen && lineToUpdate && (
          <UpdatePMLine
            contract={contract}
            defaultValue={lineToUpdate}
            onSubmit={handleUpdateForm}
            isSubmitting={updateMutation.isLoading}
          />
        )}
      </Drawer>
    </VStack>
  );
};

export default PMLineMain;
