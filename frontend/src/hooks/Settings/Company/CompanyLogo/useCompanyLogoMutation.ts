import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ICompanyLogo } from "../../../../interfaces/ICompanyLogo";
import {
  deleteCompanyLogo,
  updateCompanyLogo,
} from "../../../../services/companyService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";
import useAuthStore from "../../../../store/AuthStore";
import { getCurrentUser } from "../../../../services/authService";

const useCompanyLogoMutation = () => {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { user, setUser } = useAuthStore();

  return useMutation<ResponseData, Error, ICompanyLogo>(
    async (companyLogo: ICompanyLogo): Promise<ResponseData> => {
      if (companyLogo.action === "delete") {
        return await deleteCompanyLogo(companyLogo.companyId);
      }
      const id = (companyLogo as ICompanyLogo).companyId;
      return await updateCompanyLogo(id, companyLogo.logo);
    },
    {
      onSuccess: (_response, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["companyById"],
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

export default useCompanyLogoMutation;
