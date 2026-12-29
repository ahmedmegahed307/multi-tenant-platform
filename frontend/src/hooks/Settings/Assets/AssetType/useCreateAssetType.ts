import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAssetType } from "../../../../interfaces/IAssetType";
import { createAssetType } from "../../../../services/assetTypeService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateAssetType = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();
  return useMutation<ResponseData, Error, IAssetType>(
    async (assetType: IAssetType): Promise<ResponseData> => {
      return await createAssetType(assetType);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["assetTypeList"],
        });
        // handle success
        toast({
          title: "Success",
          description:
            "AssetType has been Created successfully!",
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

export default useCreateAssetType;
