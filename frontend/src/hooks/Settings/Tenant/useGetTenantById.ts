import { useQuery } from "@tanstack/react-query";
import { getTenantById } from "../../../services/tenantService";
import { ITenant } from "../../../interfaces/ITenant";

const useGetTenantById = (id: number) => {
  return useQuery<ITenant, Error>(["tenantById", { id }], () =>
    getTenantById(id),
  );
};

export default useGetTenantById;
