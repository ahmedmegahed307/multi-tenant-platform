import { useQuery } from "@tanstack/react-query";
import { getCompanyById } from "../../../services/companyService";
import { ICompany } from "../../../interfaces/ICompany";

const useGetCompanyById = (id: number) => {
  return useQuery<ICompany, Error>(["companyById", { id }], () =>
    getCompanyById(id)
  );
};

export default useGetCompanyById;
