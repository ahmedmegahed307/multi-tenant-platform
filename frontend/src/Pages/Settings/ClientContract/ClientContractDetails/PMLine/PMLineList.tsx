import { AddIcon, CalendarIcon, EditIcon } from "@chakra-ui/icons";

import {
  Badge,
  Button,
  HStack,
  IconButton,
  Link,
  Text,
  Tooltip,
  VStack,
} from "@chakra-ui/react";

import { createColumnHelper } from "@tanstack/react-table";

import { useMemo } from "react";

import { IPMLine } from "../../../../../interfaces/IPMLine";

import PPMTable from "../../../PPMShared/PPMTable";

import ExportToExcel from "../../../../GeneralComponents/ExportToExcel";

import {
  formatPMDate,
  formatPMAmount,
  getPMFrequencyLabel,
} from "../../../PPMShared/ppmUtils";

const columnHelper = createColumnHelper<IPMLine>();

interface PMLineListProps {
  pmLines: IPMLine[];
  selectedPMLineId?: number;
  onCreate: () => void;
  onUpdate: (line: IPMLine) => void;
  onViewVisits: (line: IPMLine) => void;
}

const PMLineList = ({
  pmLines,
  selectedPMLineId,
  onCreate,
  onUpdate,
  onViewVisits,
}: PMLineListProps) => {
  const columns = useMemo(
    () => [
      columnHelper.accessor("externalId", {
        header: "Line No.",
        cell: (info) => info.getValue() ?? "-",
      }),

      columnHelper.accessor("description", {
        header: "Description",
        cell: (info) => (
          <Link
            as="button"
            textAlign="left"
            fontWeight="medium"
            whiteSpace="normal"
            color="Primary.700"
            onClick={() => onViewVisits(info.row.original)}
          >
            {info.getValue()}
          </Link>
        ),
      }),

      columnHelper.accessor("visitsPerYear", {
        header: "Frequency",
        cell: (info) => (
          <Text whiteSpace="normal">
            {getPMFrequencyLabel(info.getValue())}
          </Text>
        ),
      }),

      columnHelper.accessor("firstServiceDate", {
        header: "First Service",
        cell: (info) => formatPMDate(info.getValue()),
      }),

      columnHelper.accessor("estimatedDuration", {
        header: "Duration",
        cell: (info) => `${info.getValue()} min`,
      }),

      columnHelper.accessor("amountPerVisit", {
        header: "Amount / Visit",
        cell: (info) => formatPMAmount(info.getValue()),
      }),

      columnHelper.accessor(
        (line) =>
          (line.assets ?? [])
            .map(
              (asset) =>
                `${asset.assetTypeName || "-"} || ${asset.tagNo || "-"}`,
            )
            .join(", "),
        {
          id: "assets",
          header: "Assets",
          cell: (info) => {
            const assets = info.row.original.assets ?? [];

            if (!assets.length) {
              return <Text>-</Text>;
            }

            return (
              <VStack align="start" spacing={1} minW="150px">
                {assets.map((asset, index) => (
                  <Text
                    key={asset.id ?? index}
                    fontSize="sm"
                    whiteSpace="normal"
                  >
                    {asset.assetTypeName || "-"}
                    {" || "}
                    {asset.tagNo || "-"}
                  </Text>
                ))}
              </VStack>
            );
          },
        },
      ),

      columnHelper.accessor("isActive", {
        header: "Status",
        cell: (info) => (
          <Badge
            colorScheme={info.getValue() ? "green" : "gray"}
            textTransform="none"
          >
            {info.getValue() ? "Active" : "Inactive"}
          </Badge>
        ),
      }),

      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: (info) => {
          const line = info.row.original;

          return (
            <HStack spacing={1}>
              <Tooltip label="Planned Visits">
                <IconButton
                  aria-label="View planned visits"
                  icon={<CalendarIcon />}
                  variant={selectedPMLineId === line.id ? "solid" : "outline"}
                  colorScheme={
                    selectedPMLineId === line.id ? "teal" : undefined
                  }
                  size="sm"
                  onClick={() => onViewVisits(line)}
                />
              </Tooltip>

              <Tooltip label="Update PM Line">
                <IconButton
                  aria-label="Update PM Line"
                  icon={<EditIcon />}
                  variant="outline"
                  size="sm"
                  onClick={() => onUpdate(line)}
                />
              </Tooltip>
            </HStack>
          );
        },
      }),
    ],
    [selectedPMLineId, onUpdate, onViewVisits],
  );

  const dataToExport = pmLines.map((line) => ({
    lineNo: line.externalId ?? "",
    description: line.description,
    frequency: getPMFrequencyLabel(line.visitsPerYear),
    firstServiceDate: formatPMDate(line.firstServiceDate),
    duration: line.estimatedDuration,
    amountPerVisit: line.amountPerVisit,
    assets: (line.assets ?? [])
      .map((asset) => `${asset.assetTypeName || "-"} || ${asset.tagNo || "-"}`)
      .join(", "),
    status: line.isActive ? "Active" : "Inactive",
  }));

  return (
    <PPMTable
      data={pmLines}
      columns={columns}
      emptyMessage="No PM Lines found."
      actions={
        <>
          <ExportToExcel
            data={dataToExport}
            headers={[
              "Line No.",
              "Description",
              "Frequency",
              "First Service",
              "Duration (Minutes)",
              "Amount Per Visit",
              "Assets",
              "Status",
            ]}
            keys={[
              "lineNo",
              "description",
              "frequency",
              "firstServiceDate",
              "duration",
              "amountPerVisit",
              "assets",
              "status",
            ]}
            sheetName="PM_Lines"
          />

          <Button leftIcon={<AddIcon />} variant="outline" onClick={onCreate}>
            Add
          </Button>
        </>
      }
    />
  );
};

export default PMLineList;
