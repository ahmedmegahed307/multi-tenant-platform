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
import useTenantLogoMutation from "../../../hooks/Settings/Tenant/TenantLogo/useTenantLogoMutation";

type DeleteTenantPhoto = {
  isOpen: boolean;
  onClose: () => void;
  tenantId: number;
};

const DeleteTenantPhotoModal = ({
  isOpen,
  onClose,
  tenantId,
}: DeleteTenantPhoto) => {
  const cancelRef = useRef<HTMLButtonElement>(null);

  const deleteTenantPhotoMutation = useTenantLogoMutation();

  const handleDelete = async () => {
    await deleteTenantPhotoMutation.mutateAsync({
      tenantId,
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
          Are you sure you want to delete tenant logo?
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button ref={cancelRef} onClick={onClose}>
            No
          </Button>

          <Button
            colorScheme="red"
            onClick={handleDelete}
            ml={3}
            isLoading={deleteTenantPhotoMutation.isLoading}
          >
            Yes
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteTenantPhotoModal;
