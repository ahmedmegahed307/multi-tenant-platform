import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAssetManufacturer } from "../../../../interfaces/IAssetManufacturer";
import { createAssetManufacturer } from "../../../../services/assetManufacturerService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateAssetManufacturer = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAssetManufacturer>(
    async (assetManufacturer: IAssetManufacturer): Promise<ResponseData> => {
      return await createAssetManufacturer(assetManufacturer);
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
            "AssetManufacturer has been Created successfully!",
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

export default useCreateAssetManufacturer;
