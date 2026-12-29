import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { IAssetType } from "../../../../interfaces/IAssetType";
import { getAllAssetTypes } from "../../../../services/assetTypeService";

const useAssetType = () => {
  const { user } = useAuthStore();

  return useQuery<IAssetType[], Error>({
    queryKey: ["assetTypeList", { isActive: true, companyId: user?.companyId }],
    queryFn: getAllAssetTypes,
  });
};

export default useAssetType;
