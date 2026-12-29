import { Badge, Link as ChakraLink, Text } from "@chakra-ui/react";

import { createColumnHelper } from "@tanstack/react-table";

import { Link } from "react-router-dom";

import {
  IPMGenerationRunItem,
  PMGenerationOutcome,
} from "../../../interfaces/IPMGenerationRun";

import PPMTable from "../PPMShared/PPMTable";

import ExportToExcel from "../../GeneralComponents/ExportToExcel";

import { formatPMDate } from "../PPMShared/ppmUtils";

const getOutcomeColor = (outcome: PMGenerationOutcome) => {
  switch (outcome) {
    case "Ready":
      return "teal";

    case "Created":
    case "AlreadyGenerated":
      return "green";

    case "Failed":
      return "red";

    case "Skipped":
      return "orange";

    default:
      return "gray";
  }
};

const getOutcomeLabel = (outcome: PMGenerationOutcome) => {
  return outcome === "AlreadyGenerated" ? "Already Generated" : outcome;
};

const columnHelper = createColumnHelper<IPMGenerationRunItem>();

const columns = [
  columnHelper.accessor("contractRef", {
    header: "Contract",
    cell: (info) => (
      <ChakraLink
        as={Link}
        to={`/globalSettings/clientContracts/${info.row.original.clientContractId}`}
        color="Primary.700"
      >
        {info.getValue()}
      </ChakraLink>
    ),
  }),

  columnHelper.accessor("clientName", {
    header: "Client",
    cell: (info) => info.getValue() || "-",
  }),

  columnHelper.accessor("pmLineExternalId", {
    header: "Line No.",
  }),

  columnHelper.accessor("description", {
    header: "Description",
    cell: (info) => (
      <Text whiteSpace="normal" minW="140px">
        {info.getValue()}
      </Text>
    ),
  }),

  columnHelper.accessor("visitExternalId", {
    header: "Visit No.",
  }),

  columnHelper.accessor("plannedDate", {
    header: "Planned Date",
    cell: (info) => formatPMDate(info.getValue()),
  }),

  columnHelper.accessor("estimatedDuration", {
    header: "Duration",
    cell: (info) => `${info.getValue()} min`,
  }),

  columnHelper.accessor("outcome", {
    header: "Status",
    cell: (info) => (
      <Badge
        colorScheme={getOutcomeColor(info.getValue())}
        textTransform="none"
        whiteSpace="normal"
      >
        {getOutcomeLabel(info.getValue())}
      </Badge>
    ),
  }),

  columnHelper.accessor("jobExternalId", {
    header: "Job No.",
    cell: (info) => {
      const item = info.row.original;

      return item.jobId ? (
        <ChakraLink
          as={Link}
          to={`/jobs/${item.jobId}`}
          color="Primary.700"
          fontWeight="medium"
        >
          {item.jobExternalId ?? "Open Job"}
        </ChakraLink>
      ) : (
        "-"
      );
    },
  }),

  columnHelper.accessor("message", {
    header: "Message",
    cell: (info) => (
      <Text
        fontSize="sm"
        minW="120px"
        maxW="260px"
        whiteSpace="normal"
        color={info.row.original.outcome === "Failed" ? "red.500" : "gray.600"}
      >
        {info.getValue() || "-"}
      </Text>
    ),
  }),
];

interface PMGeneratorPreviewProps {
  items: IPMGenerationRunItem[];
}

const PMGeneratorPreview = ({ items }: PMGeneratorPreviewProps) => {
  const exportData = items.map((item) => ({
    contract: item.contractRef,
    client: item.clientName || "",
    lineNo: item.pmLineExternalId,
    description: item.description,
    visitNo: item.visitExternalId,
    plannedDate: formatPMDate(item.plannedDate),
    duration: item.estimatedDuration,
    status: getOutcomeLabel(item.outcome),
    jobNo: item.jobExternalId ?? "",
    message: item.message || "",
  }));

  return (
    <PPMTable
      data={items}
      columns={columns}
      emptyMessage="No planned visits found for this period."
      actions={
        <ExportToExcel
          data={exportData}
          headers={[
            "Contract",
            "Client",
            "Line No.",
            "Description",
            "Visit No.",
            "Planned Date",
            "Duration",
            "Status",
            "Job No.",
            "Message",
          ]}
          keys={[
            "contract",
            "client",
            "lineNo",
            "description",
            "visitNo",
            "plannedDate",
            "duration",
            "status",
            "jobNo",
            "message",
          ]}
          sheetName="PM_Generation"
        />
      }
    />
  );
};

export default PMGeneratorPreview;
