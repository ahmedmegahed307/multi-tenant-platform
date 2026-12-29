import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { IAssetModel } from "../../../../interfaces/IAssetModel";
import { createAssetModel } from "../../../../services/assetModelService";
import ResponseData from "../../../../interfaces/IResponse";
import { useToast } from "@chakra-ui/react";

const useCreateAssetModel = (OnClose: () => void) => {
  const queryClient = useQueryClient();
  const toast = useToast();

  return useMutation<ResponseData, Error, IAssetModel>(
    async (assetModel: IAssetModel): Promise<ResponseData> => {
      return await createAssetModel(assetModel);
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
            "AssetModel has been Created successfully!",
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

export default useCreateAssetModel;
