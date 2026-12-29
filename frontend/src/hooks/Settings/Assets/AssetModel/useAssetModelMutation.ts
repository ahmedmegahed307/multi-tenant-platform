import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAssetModel } from "../../../../interfaces/IAssetModel";
import {
  deleteAssetModel,
  updateAssetModel,
} from "../../../../services/assetModelService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useAssetModelMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAssetModel | number>(
    async (assetModel: IAssetModel | number): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (assetModel as IAssetModel).id;
        return await updateAssetModel(id ?? 0, assetModel);
      } else {
        const id = assetModel as number;
        return await deleteAssetModel(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["assetModelList"],
        });
        // handle success
        toast({
          title: "Success",
          description:
            isUpdate
              ? "AssetModel has been updated successfully!"
              : "AssetModel has been deleted successfully!",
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

export default useAssetModelMutation;
