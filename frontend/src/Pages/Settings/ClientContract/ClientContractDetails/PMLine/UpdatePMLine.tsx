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

interface UpdatePMLineProps {
  contract: IClientContract;
  defaultValue: IPMLine;
  onSubmit: (data: IPMLine) => void;
  isSubmitting?: boolean;
}

const UpdatePMLine = ({
  contract,
  defaultValue,
  onSubmit,
  isSubmitting,
}: UpdatePMLineProps) => {
  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton isDisabled={isSubmitting} />

        <DrawerHeader color="teal">Update PM Line</DrawerHeader>

        <DrawerBody px={8} pb={5}>
          <PMLineForm
            key={defaultValue.id}
            contract={contract}
            defaultValue={defaultValue}
            onSubmit={onSubmit}
            isSubmitting={isSubmitting}
          />
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdatePMLine;
