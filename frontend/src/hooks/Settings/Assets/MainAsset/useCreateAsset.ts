import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAsset } from "../../../../interfaces/IAsset";
import { createAsset } from "../../../../services/mainAssetService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateAsset = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAsset>(
    async (asset: IAsset): Promise<ResponseData> => {
      return await createAsset(asset);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["assetList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["assetsBySiteId"],
        });
        queryClient.invalidateQueries({
          queryKey: ["clientById"],
        });

        // handle success
        toast({
          title: "Success",
          description:
            "Asset has been Created successfully!",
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

export default useCreateAsset;
