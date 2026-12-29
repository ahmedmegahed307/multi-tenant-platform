import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@chakra-ui/react";
import ISLA from "../../../../interfaces/ISLA";
import ResponseData from "../../../../interfaces/IResponse";
import { createSLA } from "../../../../services/slaService";

const useCreateSLA = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, ISLA>(
    async (sla: ISLA): Promise<ResponseData> => {
      return await createSLA(sla);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["slaList"],
        });

        toast({
          title: "Success",
          description: "SLA has been created successfully!",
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
    },
  );
};

export default useCreateSLA;
