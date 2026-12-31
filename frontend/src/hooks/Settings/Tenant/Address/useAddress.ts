import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { getAllAddresses } from "../../../../services/addressService";
import IAddress from "../../../../interfaces/IAddress";

const useAddress = () => {
  const { user } = useAuthStore();

  return useQuery<IAddress[], Error>({
    queryKey: ["addressList", { isActive: true, tenantId: user?.tenantId }],
    queryFn: getAllAddresses,
  });
};

export default useAddress;
