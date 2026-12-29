import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { ICompany } from "../../../interfaces/ICompany";
import { deleteCompany, updateCompany } from "../../../services/companyService";
import ResponseData from "../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCompanyMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, ICompany | number>(
    async (company: ICompany | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (company as ICompany).id;
        return await updateCompany(id ?? 0, company);
      } else {
        const id = company as number;
        return await deleteCompany(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["companyById"],
        });

        toast({
          title: "Success",
          description: isUpdate
              ? "Company has been updated successfully!"
              : "Company has been deleted successfully!",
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

export default useCompanyMutation;
