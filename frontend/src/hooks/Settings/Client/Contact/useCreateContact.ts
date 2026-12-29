import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IContact } from "../../../../interfaces/IContact";
import { createContact } from "../../../../services/contactService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateContact = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IContact>(
    async (contact: IContact): Promise<ResponseData> => {
      return await createContact(contact);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["contactssByClientId"],
        });
        queryClient.invalidateQueries({
          queryKey: ["clientById"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobCreationData"],
        });
        toast({
          title: "Success",
          description:  "Contact has been Created successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
        OnClose();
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

export default useCreateContact;
