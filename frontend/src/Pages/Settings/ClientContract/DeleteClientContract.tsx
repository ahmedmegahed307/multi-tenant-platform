import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
  Text,
} from "@chakra-ui/react";
import { useRef } from "react";
import useClientContractMutation from "../../../hooks/Settings/ClientContract/useClientContractMutation";

interface DeleteClientContractProps {
  isOpen: boolean;
  onClose: () => void;
  contractId: number;
  contractRef?: string;
}

const DeleteClientContract = ({
  isOpen,
  onClose,
  contractId,
  contractRef,
}: DeleteClientContractProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  const deleteContract = useClientContractMutation(onClose);

  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={() => {
        if (!deleteContract.isLoading) {
          onClose();
        }
      }}
      isOpen={isOpen}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent>
        <AlertDialogHeader color="darkred">Warning!</AlertDialogHeader>

        <AlertDialogBody>
          <Text>
            Are you sure you want to delete contract{" "}
            <strong>{contractRef}</strong>?
          </Text>

          <Text mt={3} color="gray.500" fontSize="sm">
            Contracts containing PM Lines cannot be deleted. You can deactivate
            them instead.
          </Text>
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button
            ref={cancelRef}
            onClick={onClose}
            isDisabled={deleteContract.isLoading}
          >
            No
          </Button>

          <Button
            colorScheme="red"
            ml={3}
            isLoading={deleteContract.isLoading}
            isDisabled={contractId <= 0}
            onClick={() =>
              deleteContract.mutate({
                type: "delete",
                id: contractId,
              })
            }
          >
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteClientContract;
