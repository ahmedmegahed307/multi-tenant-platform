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

type DeleteModalProps = {
  isOpen: boolean;
  onClose: () => void;
  notificationGroupId: number;
};

const DeleteNotificationGroup = ({
  isOpen,
  onClose,
  notificationGroupId,
}: DeleteModalProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  // const deleteNotificationGroup = useNotificationGroupMutation(() => {
  //   onClose();
  // }, false);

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
        <AlertDialogCloseButton />
        <AlertDialogBody>
          Are you sure you want to Delete this Notification Group?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>
          <Button
            colorScheme="red"
            onClick={() => {
              // deleteNotificationGroup.mutate(notificationGroupId);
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

export default DeleteNotificationGroup;
