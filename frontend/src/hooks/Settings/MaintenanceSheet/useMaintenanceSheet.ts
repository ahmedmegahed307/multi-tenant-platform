import { useQuery } from "@tanstack/react-query";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import { getAllMaintenanceSheets } from "../../../services/maintenanceSheetService";
interface Props {
  isActive?: boolean;
  companyId: number;
}
const useMaintenanceSheet = ({ isActive, companyId }: Props) => {
  return useQuery<IMaintenanceSheet[], Error>({
    queryKey: [
      "maintenanceSheetList",
      { isActive: isActive, companyId: companyId },
    ],
    queryFn: getAllMaintenanceSheets,
  });
};

export default useMaintenanceSheet;
