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
import useSLAMutation from "../../../../hooks/Settings/Company/SLA/useSLAMutation";

interface DeleteSLAProps {
  isOpen: boolean;
  slaId: number;
  onClose: () => void;
}

const DeleteSLA = ({ onClose, isOpen, slaId }: DeleteSLAProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteSLA = useSLAMutation(() => {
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
          Are you sure you want to delete this SLA?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>
          <Button
            colorScheme="red"
            onClick={() => {
              deleteSLA.mutate(slaId);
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

export default DeleteSLA;
