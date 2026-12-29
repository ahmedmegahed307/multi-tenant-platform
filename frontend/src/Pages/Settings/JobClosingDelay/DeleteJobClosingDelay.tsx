import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
} from "@chakra-ui/react";
import { useRef } from "react";
import useJobClosingDelayMutation from "../../../hooks/Settings/JobClosingDelay/useJobClosingDelayMutation";
import { deleteJobClosingDelay } from "../../../services/jobClosingDelayService";

interface DeleteJobClosingDelayProps {
  isOpen: boolean;
  jobClosingDelayId: number;
  onClose: () => void;
}

const DeleteJobClosingDelay = ({
  onClose,
  isOpen,
  jobClosingDelayId,
}: DeleteJobClosingDelayProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteJobClosingDelay = useJobClosingDelayMutation(() => {
    onClose();
  }, false);
  return (
    <AlertDialog
      motionPreset="slideInBottom"
      leastDestructiveRef={cancelRef}
      onClose={onClose}
      isOpen={isOpen}
      isCentered
    >
      <AlertDialogOverlay />

      <AlertDialogContent>
        <AlertDialogHeader color={"darkred"}>Warning!</AlertDialogHeader>
        <AlertDialogBody>
          Are you sure you want to delete this Job Closing Delay?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>
          <Button
            colorScheme="red"
            onClick={() => {
              deleteJobClosingDelay.mutate(jobClosingDelayId);
            }}
            ml={3}
          >
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteJobClosingDelay;
