import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { useToast } from "@chakra-ui/react";
import { IMSData } from "../../../../interfaces/IMaintenanceSheet";
import { createMSData } from "../../../../services/msDataService";
import ResponseData from "../../../../interfaces/IResponse";

const useCreateMSData = () => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IMSData[]>(
    async (msData: IMSData[]): Promise<ResponseData> => {
      return await createMSData(msData);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["jobMS"],
        });
        queryClient.invalidateQueries({
          queryKey: ["jobMSById"],
        });

        toast({
          title: "Success",
          description: "Answer has been added successfully!",
          status: "success",
          duration: 1000,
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
    }
  );
};

export default useCreateMSData;
