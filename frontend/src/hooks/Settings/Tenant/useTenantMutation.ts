import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ITenant } from "../../../interfaces/ITenant";
import { deleteTenant, updateTenant } from "../../../services/tenantService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useTenantMutation = (onUpdateOrDelete: () => void, isUpdate: boolean) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, ITenant | number>(
    async (tenant: ITenant | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (tenant as ITenant).id;
        return await updateTenant(id ?? 0, tenant);
      } else {
        const id = tenant as number;
        return await deleteTenant(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["tenantById"],
        });

        toast({
          title: "Success",
          description: isUpdate
            ? "Tenant has been updated successfully!"
            : "Tenant has been deleted successfully!",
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

export default useTenantMutation;
