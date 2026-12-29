import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAssetType } from "../../../../interfaces/IAssetType";
import {
  deleteAssetType,
  updateAssetType,
} from "../../../../services/assetTypeService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useAssetTypeMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAssetType | number>(
    async (assetType: IAssetType | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (assetType as IAssetType).id;
        return await updateAssetType(id ?? 0, assetType);
      } else {
        const id = assetType as number;
        return await deleteAssetType(id);
      }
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
            isUpdate
              ? "AssetType has been updated successfully!"
              : "AssetType has been deleted successfully!",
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

export default useAssetTypeMutation;
