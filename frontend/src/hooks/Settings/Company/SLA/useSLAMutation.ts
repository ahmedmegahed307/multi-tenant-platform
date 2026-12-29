import { useMutation, useQueryClient } from "@tanstack/react-query";
import ResponseData from "../../../../interfaces/IResponse";
import { updateSLA, deleteSLA } from "../../../../services/slaService";
import { useToast } from "@chakra-ui/react";
import ISLA from "../../../../interfaces/ISLA";

const useSLAMutation = (onUpdateOrDelete: () => void, isUpdate: boolean) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, ISLA | number>(
    async (sla: ISLA | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (sla as ISLA).id;
        return await updateSLA(id ?? 0, sla);
      } else {
        const id = sla as number;
        return await deleteSLA(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["slaList"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
            ? "SLA  has been updated successfully!"
            : "SLA has been deleted successfully!",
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
    },
  );
};

export default useSLAMutation;
