import { useQuery } from "@tanstack/react-query";
import { getAllContactsByClientId } from "../../../../services/contactService";
import { IContact } from "../../../../interfaces/IContact";

const useGetContactsByClientId = (clientId: number, enabled?: boolean) => {
  return useQuery<IContact[], Error>({
    queryKey: ["contactsByClientId", { clientId }],
    queryFn: () => getAllContactsByClientId(clientId),
    enabled: enabled ? enabled : true,
  });
};

export default useGetContactsByClientId;
