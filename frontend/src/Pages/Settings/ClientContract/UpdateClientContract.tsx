import {
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
} from "@chakra-ui/react";
import { IClientContract } from "../../../interfaces/IClientContract";
import ClientContractForm from "./ClientContractForm";

interface UpdateClientContractProps {
  defaultValue: IClientContract;
  onSubmit: (data: IClientContract) => void;
  isSubmitting?: boolean;
}

const UpdateClientContract = ({
  defaultValue,
  onSubmit,
  isSubmitting,
}: UpdateClientContractProps) => {
  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerHeader color="teal">Update Client Contract</DrawerHeader>

        <DrawerBody px={8} pb={5}>
          <ClientContractForm
            key={defaultValue.id}
            defaultValue={defaultValue}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
          />
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateClientContract;
