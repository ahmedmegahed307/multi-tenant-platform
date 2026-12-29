import { useQuery } from "@tanstack/react-query";
import { getClientById } from "../../../services/clientService";
import { IClient } from "../../../interfaces/IClient";

const useGetClientById = (id: number) => {
  return useQuery<IClient, Error>(["clientById", { id }], () =>
    getClientById(id)
  );
};

export default useGetClientById;
