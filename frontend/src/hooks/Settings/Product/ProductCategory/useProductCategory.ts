import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../../store/AuthStore";
import { IProductCategory } from "../../../../interfaces/IProductCategory";
import { getAllProductCategories } from "../../../../services/productCategoryService";

const useProductCategory = () => {
  const { user } = useAuthStore();

  return useQuery<IProductCategory[], Error>({
    queryKey: [
      "productCategoryList",
      { isActive: true, companyId: user?.companyId },
    ],
    queryFn: getAllProductCategories,
  });
};

export default useProductCategory;
