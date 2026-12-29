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
import useUserPhotoMutation from "../../../../../hooks/Settings/User/UserPhoto/useUserPhotoMutation";

type DeleteUserPhoto = {
  isOpen: boolean;
  onClose: () => void;
  userId: number;
};

const DeleteUserPhotoModal = ({ isOpen, onClose, userId }: DeleteUserPhoto) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  const deleteUserPhotoMutation = useUserPhotoMutation();

  const handleDelete = async () => {
    await deleteUserPhotoMutation.mutateAsync({
      userId,
      action: "delete",
    });

    onClose();
  };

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
        <AlertDialogHeader color="darkred">Warning!</AlertDialogHeader>
        <AlertDialogCloseButton />

        <AlertDialogBody>
          Are you sure you want to delete profile photo?
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>

          <Button
            colorScheme="red"
            onClick={handleDelete}
            ml={3}
            isLoading={deleteUserPhotoMutation.isLoading}
          >
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteUserPhotoModal;
