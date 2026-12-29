import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

import { useToast } from "@chakra-ui/react";
import { IMSData } from "../../../../interfaces/IMaintenanceSheet";

import {
  batchUpdate,
  deleteMSData,
  updateMSData,
} from "../../../../services/msDataService";
import ResponseData from "../../../../interfaces/IResponse";

const useMSDataMutation = (isUpdate?: boolean, isBatchUpdate?: boolean) => {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation<ResponseData, Error, IMSData | IMSData[] | number>(
    async (msData: IMSData | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (msData as IMSData).id;
        return await updateMSData(id ?? 0, msData);
      } else if (isBatchUpdate) {
        const msDataList = msData as IMSData[];
        return await batchUpdate(msDataList);
      } else {
        const id = msData as number;
        return await deleteMSData(id);
      }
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
          description: isUpdate
            ? "Answer has been updated successfully!"
            : isBatchUpdate
            ? "Answers have been updated successfully!"
            : "nswers Sheet has been deleted successfully!",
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

export default useMSDataMutation;
