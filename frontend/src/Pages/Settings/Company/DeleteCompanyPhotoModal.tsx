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
import useCompanyLogoMutation from "../../../hooks/Settings/Company/CompanyLogo/useCompanyLogoMutation";

type DeleteCompanyPhoto = {
  isOpen: boolean;
  onClose: () => void;
  companyId: number;
};

const DeleteCompanyPhotoModal = ({
  isOpen,
  onClose,
  companyId,
}: DeleteCompanyPhoto) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  const deleteCompanyPhotoMutation = useCompanyLogoMutation();

  const handleDelete = async () => {
    await deleteCompanyPhotoMutation.mutateAsync({
      companyId,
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
          Are you sure you want to delete company logo?
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>

          <Button
            colorScheme="red"
            onClick={handleDelete}
            ml={3}
            isLoading={deleteCompanyPhotoMutation.isLoading}
          >
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteCompanyPhotoModal;
