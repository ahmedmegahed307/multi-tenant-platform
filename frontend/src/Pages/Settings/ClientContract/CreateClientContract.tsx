import {
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
} from "@chakra-ui/react";
import { IClientContract } from "../../../interfaces/IClientContract";
import ClientContractForm from "./ClientContractForm";

interface CreateClientContractProps {
  onSubmit: (data: IClientContract) => void;
  isSubmitting?: boolean;
}

const CreateClientContract = ({
  onSubmit,
  isSubmitting,
}: CreateClientContractProps) => {
  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerHeader color="teal">Create Client Contract</DrawerHeader>

        <DrawerBody px={8} pb={5}>
          <ClientContractForm onSubmit={onSubmit} isSubmitting={isSubmitting} />
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default CreateClientContract;
