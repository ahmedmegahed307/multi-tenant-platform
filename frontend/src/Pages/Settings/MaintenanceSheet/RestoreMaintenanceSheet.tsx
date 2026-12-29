import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogCloseButton,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Button,
} from "@chakra-ui/react";
import { useRef } from "react";
import { tr } from "date-fns/locale";
import useUserMutation from "../../../hooks/Settings/User/useUserMutation";
import useMaintenanceSheetMutation from "../../../hooks/Settings/MaintenanceSheet/useMaintenanceSheetMutation";

type DeleteModalProps = {
  isOpen: boolean;
  onClose: () => void;
  maintenanceSheetId: number;
};

const RestoreMaintenanceSheet = ({
  isOpen,
  onClose,
  maintenanceSheetId,
}: DeleteModalProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const restoreMS = useMaintenanceSheetMutation(
    () => {
      onClose();
    },
    false,
    true
  );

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
        <AlertDialogHeader color={"red"}>Warning!</AlertDialogHeader>
        <AlertDialogCloseButton />
        <AlertDialogBody>
          Are you sure you want to restore this maintenance sheet?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>
          <Button
            colorScheme="red"
            onClick={() => {
              restoreMS.mutate(maintenanceSheetId);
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

export default RestoreMaintenanceSheet;
