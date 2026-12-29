import { useQuery } from "@tanstack/react-query";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import { getMSById } from "../../../services/maintenanceSheetService";

const useGetMSById = (id: number) => {
  return useQuery<IMaintenanceSheet, Error>(["msById", { id }], () =>
    getMSById(id)
  );
};

export default useGetMSById;
