import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
  Card,
  Drawer,
  Heading,
  Tabs,
  TabPanel,
  TabPanels,
  useDisclosure,
} from "@chakra-ui/react";

import { useEffect, useRef, useState } from "react";

import { IClientContract } from "../../../interfaces/IClientContract";
import useClientContract from "../../../hooks/Settings/ClientContract/useClientContract";
import useClientContractMutation from "../../../hooks/Settings/ClientContract/useClientContractMutation";
import usePageTitleStore from "../../../store/NavPageTitleStore";

import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";

import ClientContractList from "./ClientContractList";
import CreateClientContract from "./CreateClientContract";
import UpdateClientContract from "./UpdateClientContract";
import DeleteClientContract from "./DeleteClientContract";

const ClientContractMain = () => {
  const pageTitleStore = usePageTitleStore();

  const { data: clientContractList, isError, isLoading } = useClientContract();

  useEffect(() => {
    pageTitleStore.setPageTitle("Client Contracts");
  }, []);

  // Create
  const createModal = useDisclosure();

  const createMutation = useClientContractMutation(createModal.onClose);

  const handleCreateForm = (data: IClientContract) => {
    createMutation.mutate({
      type: "create",
      data,
    });
  };

  // Update
  const updateModal = useDisclosure();

  const [selectedContract, setSelectedContract] = useState<IClientContract>();

  const updateMutation = useClientContractMutation(updateModal.onClose);

  const handleUpdateForm = (data: IClientContract) => {
    if (!selectedContract?.id) return;

    updateMutation.mutate({
      type: "update",
      id: selectedContract.id,
      data,
    });
  };

  // Delete
  const deleteModal = useDisclosure();

  const [contractToDelete, setContractToDelete] = useState<IClientContract>();

  // Activate / Deactivate
  const statusModal = useDisclosure();

  const [contractToChangeStatus, setContractToChangeStatus] =
    useState<IClientContract>();

  const statusMutation = useClientContractMutation(statusModal.onClose);

  const statusCancelRef = useRef<HTMLButtonElement>(null);

  const handleStatusChange = () => {
    if (!contractToChangeStatus?.id) return;

    statusMutation.mutate({
      type: "status",
      id: contractToChangeStatus.id,
      isActive: !contractToChangeStatus.isActive,
    });
  };

  if (isLoading) {
    return <IsLoading />;
  }

  if (isError) {
    return <IsError />;
  }

  return (
    <Card
      mr={{
        base: 2,
        lg: 12,
      }}
      mb={5}
      p={{
        base: 3,
        md: 5,
        lg: 10,
      }}
      borderRadius={8}
      boxShadow="none"
    >
      <Heading size="md" ml={4} mb={4}>
        Client Contracts
      </Heading>

      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <ClientContractList
              clientContractList={clientContractList || []}
              onCreate={createModal.onOpen}
              onUpdate={(contract) => {
                setSelectedContract(contract);
                updateModal.onOpen();
              }}
              onDelete={(contract) => {
                setContractToDelete(contract);
                deleteModal.onOpen();
              }}
              onStatusChange={(contract) => {
                setContractToChangeStatus(contract);
                statusModal.onOpen();
              }}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Create Drawer */}

      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        onClose={createModal.onClose}
        isOpen={createModal.isOpen}
        closeOnOverlayClick={!createMutation.isLoading}
        closeOnEsc={!createMutation.isLoading}
      >
        {createModal.isOpen && (
          <CreateClientContract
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
        onClose={updateModal.onClose}
        isOpen={updateModal.isOpen}
        closeOnOverlayClick={!updateMutation.isLoading}
        closeOnEsc={!updateMutation.isLoading}
      >
        {updateModal.isOpen && selectedContract && (
          <UpdateClientContract
            defaultValue={selectedContract}
            onSubmit={handleUpdateForm}
            isSubmitting={updateMutation.isLoading}
          />
        )}
      </Drawer>

      {/* Delete Modal */}

      <DeleteClientContract
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        contractId={contractToDelete?.id ?? 0}
        contractRef={contractToDelete?.contractRef}
      />

      {/* Activate / Deactivate Confirmation */}

      <AlertDialog
        isOpen={statusModal.isOpen}
        leastDestructiveRef={statusCancelRef}
        onClose={() => {
          if (!statusMutation.isLoading) {
            statusModal.onClose();
          }
        }}
        isCentered
      >
        <AlertDialogOverlay />

        <AlertDialogContent>
          <AlertDialogHeader>
            {contractToChangeStatus?.isActive
              ? "Deactivate Contract"
              : "Activate Contract"}
          </AlertDialogHeader>

          <AlertDialogBody>
            {contractToChangeStatus?.isActive
              ? "Are you sure you want to deactivate this contract? Future PM Jobs will not be generated while the contract is inactive. Existing jobs will not be affected."
              : "Are you sure you want to activate this contract? Eligible planned visits will become available for generation again."}
          </AlertDialogBody>

          <AlertDialogFooter>
            <Button
              ref={statusCancelRef}
              onClick={statusModal.onClose}
              isDisabled={statusMutation.isLoading}
            >
              Cancel
            </Button>

            <Button
              ml={3}
              colorScheme={contractToChangeStatus?.isActive ? "red" : "teal"}
              isLoading={statusMutation.isLoading}
              onClick={handleStatusChange}
            >
              {contractToChangeStatus?.isActive ? "Deactivate" : "Activate"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default ClientContractMain;
