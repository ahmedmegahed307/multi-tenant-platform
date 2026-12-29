import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { IAssetModel } from "../../../../interfaces/IAssetModel";
import { getAllAssetModels } from "../../../../services/assetModelService";

const useAssetModel = () => {
  const { user } = useAuthStore();

  return useQuery<IAssetModel[], Error>({
    queryKey: [
      "assetModelList",
      { isActive: true, companyId: user?.companyId },
    ],
    queryFn: getAllAssetModels,
  });
};

export default useAssetModel;
