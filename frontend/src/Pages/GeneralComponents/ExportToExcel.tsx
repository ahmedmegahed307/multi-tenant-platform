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
}

const ExportToExcel = ({
  data,
  headers,
  keys,
  sheetName,
}: ExportToExcelProps) => {
  const handleOnExport = () => {
    const wb = XLSX.utils.book_new();
    const wsData = [];

    if (data) {
      wsData.push(headers); // Header row

      data.forEach((item) => {
        const rowData = keys.map((key) => item[key]);
        wsData.push(rowData === null || rowData === undefined ? "-" : rowData);
      });
    }

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    XLSX.utils.book_append_sheet(wb, ws, sheetName);
    XLSX.writeFile(wb, `${sheetName}.xlsx`);
  };

  return (
    <Button
      leftIcon={<IconDownload />}
      my={4}
      mx={2}
      variant="unstyled"
      size="sm"
      color={"Neutral.500"}
      onClick={handleOnExport}
      _hover={{
        color: "Primary.700",
      }}
    />
  );
};

export default ExportToExcel;
