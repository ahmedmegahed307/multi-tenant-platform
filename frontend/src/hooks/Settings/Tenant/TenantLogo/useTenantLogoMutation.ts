import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ITenantLogo } from "../../../../interfaces/ITenantLogo";
import {
  deleteTenantLogo,
  updateTenantLogo,
} from "../../../../services/tenantService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";
import useAuthStore from "../../../../store/AuthStore";
import { getCurrentUser } from "../../../../services/authService";

const useTenantLogoMutation = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { user, setUser } = useAuthStore();

  return useMutation<ResponseData, Error, ITenantLogo>(
    async (tenantLogo: ITenantLogo): Promise<ResponseData> => {
      if (tenantLogo.action === "delete") {
        return await deleteTenantLogo(tenantLogo.tenantId);
      }
      const id = (tenantLogo as ITenantLogo).tenantId;
      return await updateTenantLogo(id, tenantLogo.logo);
    },
    {
      onSuccess: (_response, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["tenantById"],
        });

        getCurrentUser().then((updatedUser) => {
          setUser(updatedUser);
        });
        toast({
          title: "Success",
          description:
            variables.action === "delete"
              ? "Logo has been deleted successfully!"
              : "Logo has been updated successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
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

export default useTenantLogoMutation;
