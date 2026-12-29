import { Button } from "@chakra-ui/react";
import * as XLSX from "xlsx";
import { IconDownload } from "../../assets/icons/shared/IconDownload";
import {
  ExportJob,
  ExportJobType,
  ITimeSheet,
} from "../../interfaces/IExportInterfaces";
import { IClient } from "../../interfaces/IClient";
import { IUser } from "../../interfaces/IUser";
import { IContract } from "../../interfaces/IContract";
import { IReminder } from "../../interfaces/IReminder";
import { IVisit } from "../../interfaces/IVisit";
import { IJobSession } from "../../interfaces/IJobSession";
import { IAsset } from "../../interfaces/IAsset";
import { IJobType } from "../../interfaces/IJobType";
import { IMaintenanceSheet } from "../../interfaces/IMaintenanceSheet";
import { IProduct } from "../../interfaces/IProduct";
import { IProductCategory } from "../../interfaces/IProductCategory";
import AssetModel from "../../interfaces/IAssetModel";
import AssetType from "../../interfaces/IAssetType";

export interface ExportToExcelProps {
  data:
    | ExportJob[]
    | IClient[]
    | IUser[]
    | IContract[]
    | IReminder[]
    | IVisit[]
    | IJobSession[]
    | IAsset[]
    | AssetModel[]
    | AssetType[]
    | ITimeSheet[]
    | IJobType[]
    | ExportJobType[]
    | IMaintenanceSheet[]
    | IProduct[]
    | IProductCategory[];

  headers: string[];
  keys: string[];
  sheetName: string;
  onFetchData?: () => Promise<ExportJob[]>;
  isLoading?: boolean;
}

const ExportAll = ({
  data,
  headers,
  keys,
  sheetName,
  onFetchData,
  isLoading,
}: ExportToExcelProps) => {
  const handleOnExport = async () => {
    try {
      const exportData = onFetchData ? await onFetchData() : data;

      const wb = XLSX.utils.book_new();

      const wsData = [
        headers,
        ...exportData.map((item) =>
          keys.map((key) => (item as any)[key] ?? "-"),
        ),
      ];

      const ws = XLSX.utils.aoa_to_sheet(wsData);

      XLSX.utils.book_append_sheet(wb, ws, sheetName);
      XLSX.writeFile(wb, `${sheetName}.xlsx`);
    } catch (error) {
      console.error("Export failed:", error);
    }
  };
  return (
    <Button
      leftIcon={<IconDownload />}
      my={4}
      mx={2}
      variant="unstyled"
      size="sm"
      color="Neutral.500"
      onClick={handleOnExport}
      isLoading={isLoading}
      isDisabled={isLoading}
      _hover={{ color: "Primary.700" }}
    />
  );
};

export default ExportAll;
