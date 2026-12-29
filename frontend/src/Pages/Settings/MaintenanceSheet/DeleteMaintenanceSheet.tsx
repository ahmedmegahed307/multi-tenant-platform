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
import useJobTypeMutation from "../../../hooks/Settings/JobType/useJobTypeMutation";
import useMaintenanceSheetMutation from "../../../hooks/Settings/MaintenanceSheet/useMaintenanceSheetMutation";

interface Props {
  isOpen: boolean;
  maintenanceSheetId: number;
  onClose: () => void;
}

const DeleteMaintenanceSheet = ({
  onClose,
  isOpen,
  maintenanceSheetId,
}: Props) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteMaintenanceSheet = useMaintenanceSheetMutation(() => {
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
          Are you sure you want to archive this maintenance sheet?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>
          <Button
            colorScheme="red"
            onClick={() => {
              deleteMaintenanceSheet.mutate(maintenanceSheetId);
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

export default DeleteMaintenanceSheet;
