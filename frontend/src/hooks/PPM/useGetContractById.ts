import { useQuery } from "@tanstack/react-query";
import { getContractById } from "../../services/PPMService";
import { IContract } from "../../interfaces/IContract";

const useGetContractById = (contractId: number) => {
  return useQuery<IContract, Error>(["contractById", { contractId }], () =>
    getContractById(contractId)
  );
};

export default useGetContractById;
