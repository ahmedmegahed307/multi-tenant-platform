import { useQuery } from "@tanstack/react-query";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import { getAllMaintenanceSheets } from "../../../services/maintenanceSheetService";
interface Props {
  isActive?: boolean;
  tenantId: number;
}
const useMaintenanceSheet = ({ isActive, tenantId }: Props) => {
  return useQuery<IMaintenanceSheet[], Error>({
    queryKey: [
      "maintenanceSheetList",
      { isActive: isActive, tenantId: tenantId },
    ],
    queryFn: getAllMaintenanceSheets,
  });
};

export default useMaintenanceSheet;
