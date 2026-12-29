import {
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
} from "@chakra-ui/react";

import { IClientContract } from "../../../../../interfaces/IClientContract";
import { IPMLine } from "../../../../../interfaces/IPMLine";
import PMLineForm from "./PMLineForm";

interface CreatePMLineProps {
  contract: IClientContract;
  onSubmit: (data: IPMLine) => void;
  isSubmitting?: boolean;
}

const CreatePMLine = ({
  contract,
  onSubmit,
  isSubmitting,
}: CreatePMLineProps) => {
  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton isDisabled={isSubmitting} />

        <DrawerHeader color="teal">Create PM Line</DrawerHeader>

        <DrawerBody px={8} pb={5}>
          <PMLineForm
            contract={contract}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
          />
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default CreatePMLine;
