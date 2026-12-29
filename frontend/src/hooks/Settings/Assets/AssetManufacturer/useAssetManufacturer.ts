import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { getAllAssetManufacturers } from "../../../../services/assetManufacturerService";
import { IAssetManufacturer } from "../../../../interfaces/IAssetManufacturer";

const useAssetManufacturer = () => {
  const { user } = useAuthStore();

  return useQuery<IAssetManufacturer[], Error>({
    queryKey: [
      "assetManufacturerList",
      { isActive: true, companyId: user?.companyId },
    ],
    queryFn: getAllAssetManufacturers,
  });
};

export default useAssetManufacturer;
