// components/DeleteAttachmentModal.tsx
import React, { useRef } from "react";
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
import useJobAttachmentMutation from "../../../../../hooks/Jobs/useJobAttachmentMutation";

interface DeleteAttachmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  attachmentId: number | null;
}

const DeleteAttachment = ({
  isOpen,
  onClose,
  attachmentId,
}: DeleteAttachmentModalProps) => {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const deleteAttachment = useJobAttachmentMutation();

  const handleDelete = () => {
    if (attachmentId) {
      deleteAttachment.mutate(attachmentId);
      onClose();
    }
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
        <AlertDialogHeader color="red.500">Delete Attachment</AlertDialogHeader>
        <AlertDialogCloseButton />
        <AlertDialogBody>
          Are you sure you want to delete this attachment?
        </AlertDialogBody>
        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            Cancel
          </Button>
          <Button colorScheme="red" onClick={handleDelete} ml={3}>
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteAttachment;
