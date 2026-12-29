import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAsset } from "../../../../interfaces/IAsset";
import {
  deleteAsset,
  updateAsset,
} from "../../../../services/mainAssetService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useAssetMutation = (onUpdateOrDelete: () => void, isUpdate: boolean) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAsset | number>(
    async (asset: IAsset | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (asset as IAsset).id;
        return await updateAsset(id ?? 0, asset);
      } else {
        const id = asset as number;
        return await deleteAsset(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["assetList"],
        });
        queryClient.invalidateQueries({
          queryKey: ["clientById"],
        });
        queryClient.invalidateQueries({
          queryKey: ["assetsBySiteId"],
        });
        // handle success
        toast({
          title: "Success",
          description: isUpdate
              ? "Asset has been updated successfully!"
              : "Asset has been deleted successfully!",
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

export default useAssetMutation;
