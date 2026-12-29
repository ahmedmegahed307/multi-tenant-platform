import { Select } from "chakra-react-select";
import IsLoading from "./IsLoading";
import IsError from "./IsError";
import useMaintenanceSheet from "../../hooks/Settings/MaintenanceSheet/useMaintenanceSheet";
import useAuthStore from "../../store/AuthStore";
interface Props {
  onSelectedMaintenanceSheets: (msIds: number[] | undefined) => void;
  register: any;
  errors: any;
  defaultMaintenanceSheetsId?: number[];
}

const MultiMaintenanceSheetSelect = ({
  onSelectedMaintenanceSheets,
  register,
  defaultMaintenanceSheetsId,
}: Props) => {
  const { user } = useAuthStore();

  const {
    data: maintenanceSheets,
    isLoading,
    isError,
  } = useMaintenanceSheet({
    isActive: true,
    companyId: user?.companyId || 0,
  });
  const maintenanceSheetsOptions = maintenanceSheets?.map((subtype) => ({
    value: subtype.id,
    label: subtype.name,
  }));

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  const handleMSChange = (selectedMaintenanceSheets) => {
    const msId = selectedMaintenanceSheets.map((ms) => ms.value);
    onSelectedMaintenanceSheets(msId);
  };
  return (
    <Select
      defaultValue={maintenanceSheetsOptions.filter((option) =>
        defaultMaintenanceSheetsId?.includes(option.value)
      )}
      useBasicStyles
      placeholder="Select Maintenance Sheet(s)"
      isMulti
      {...register("maintenanceSheetsId")}
      colorScheme="Primary"
      options={maintenanceSheetsOptions}
      onChange={handleMSChange}
    />
  );
};

export default MultiMaintenanceSheetSelect;
