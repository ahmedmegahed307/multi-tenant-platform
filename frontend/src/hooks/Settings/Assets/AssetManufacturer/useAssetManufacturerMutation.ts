import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAssetManufacturer } from "../../../../interfaces/IAssetManufacturer";
import {
  deleteAssetManufacturer,
  updateAssetManufacturer,
} from "../../../../services/assetManufacturerService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useAssetManufacturerMutation = (
  onUpdateOrDelete: () => void,
  isUpdate: boolean
) => {
  const queryClient = useQueryClient();
  const toast = useToast();


  return useMutation<ResponseData, Error, IAssetManufacturer | number>(
    async (
      assetManufacturer: IAssetManufacturer | number
    ): Promise<ResponseData> => {
      if (isUpdate) {
        const id = (assetManufacturer as IAssetManufacturer).id;
        return await updateAssetManufacturer(id ?? 0, assetManufacturer);
      } else {
        const id = assetManufacturer as number;
        return await deleteAssetManufacturer(id);
      }
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["assetManufacturerList"],
        });
        // handle success
        toast({
          title: "Success",
          description:
            isUpdate
              ? "AssetManufacturer has been updated successfully!"
              : "AssetManufacturer has been deleted successfully!",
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

export default useAssetManufacturerMutation;
