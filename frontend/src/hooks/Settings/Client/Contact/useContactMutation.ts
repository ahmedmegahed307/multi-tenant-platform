import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import {
  deleteContact,
  updateContact,
} from "../../../../services/contactService";
import { IContact } from "../../../../interfaces/IContact";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useContactMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IContact | number>(
    async (contact: IContact | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (contact as IContact).id;
        return await updateContact(id ?? 0, contact);
      } else {
        const id = contact as number;
        return await deleteContact(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["clientList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["clientById"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
            
              ? "Contact has been updated successfully!"
              : "Contact has been deleted successfully!",
           
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
        onUpdateOrDelete();
      },
      onError: (error: any) => {
       toast({
          title: "Error",
          description: error?.response?.data?.Message || error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      },
    }
  );
};

export default useContactMutation;
