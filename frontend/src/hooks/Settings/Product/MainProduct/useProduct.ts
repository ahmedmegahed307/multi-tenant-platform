import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { IProduct } from "../../../../interfaces/IProduct";
import { getAllProducts } from "../../../../services/mainProductService";

const useProduct = () => {
  const { user } = useAuthStore();

  return useQuery<IProduct[], Error>({
    queryKey: ["productList", { isActive: true, companyId: user?.companyId }],
    queryFn: getAllProducts,
  });
};

export default useProduct;
