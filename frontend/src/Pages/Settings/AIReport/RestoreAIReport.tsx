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
import useUserMutation from "../../../hooks/Settings/User/useUserMutation";
import useAIReportMutation from "../../../hooks/Settings/AIReport/useAIReportMutation";

type DeleteModalProps = {
  isOpen: boolean;
  onClose: () => void;
  aiReportId: number;
};

const RestoreAIReport = ({ isOpen, onClose, aiReportId }: DeleteModalProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const restoreReport = useAIReportMutation(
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
          Are you sure you want to activate this report?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>
          <Button
            colorScheme="red"
            onClick={() => {
              restoreReport.mutate(aiReportId);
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

export default RestoreAIReport;
