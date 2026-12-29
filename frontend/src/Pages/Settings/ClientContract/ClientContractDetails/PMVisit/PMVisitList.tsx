import { EditIcon, LockIcon } from "@chakra-ui/icons";

import {
  Badge,
  HStack,
  IconButton,
  Link as ChakraLink,
  Text,
  Tooltip,
} from "@chakra-ui/react";

import { createColumnHelper } from "@tanstack/react-table";

import { useMemo } from "react";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";

import { IPMVisit } from "../../../../../interfaces/IPMVisit";
import { IPMLine } from "../../../../../interfaces/IPMLine";
import { IClientContract } from "../../../../../interfaces/IClientContract";

import PPMTable from "../../../PPMShared/PPMTable";

import ExportToExcel from "../../../../GeneralComponents/ExportToExcel";

import { formatPMDate, formatPMDateTime } from "../../../PPMShared/ppmUtils";

const columnHelper = createColumnHelper<IPMVisit>();

export const isVisitGenerated = (visit: IPMVisit): boolean => {
  return !!visit.isGenerated || !!visit.jobId || !!visit.generatedAt;
};

export const canGenerateVisit = (
  visit: IPMVisit,
  line: IPMLine,
  contract: IClientContract,
): boolean => {
  return (
    !isVisitGenerated(visit) &&
    visit.isActive === true &&
    !visit.isDeleted &&
    line.isActive === true &&
    !line.isDeleted &&
    contract.isActive === true &&
    !contract.isDeleted &&
    visit.plannedDate >= contract.startDate &&
    (!contract.expiryDate || visit.plannedDate <= contract.expiryDate)
  );
};

interface PMVisitListProps {
  visits: IPMVisit[];
  contract: IClientContract;
  pmLine: IPMLine;
  isBusy?: boolean;
  onUpdate: (visit: IPMVisit) => void;
  onGenerate: (visit: IPMVisit) => void;
}

const PMVisitList = ({
  visits,
  contract,
  pmLine,
  isBusy,
  onUpdate,
  onGenerate,
}: PMVisitListProps) => {
  const getStatus = (visit: IPMVisit) => {
    if (isVisitGenerated(visit)) {
      return "Generated";
    }

    return canGenerateVisit(visit, pmLine, contract)
      ? "Not Generated"
      : "Ineligible";
  };

  const columns = useMemo(
    () => [
      columnHelper.accessor("externalId", {
        header: "Visit No.",
        cell: (info) => info.getValue() ?? "-",
      }),

      columnHelper.accessor("occurrenceDate", {
        header: "Occurrence Date",
        cell: (info) => formatPMDate(info.getValue()),
      }),

      columnHelper.accessor("plannedDate", {
        header: "Planned Date",
        cell: (info) => (
          <Text fontWeight="medium">{formatPMDate(info.getValue())}</Text>
        ),
      }),

      columnHelper.accessor("estimatedDuration", {
        header: "Duration",
        cell: (info) => `${info.getValue()} min`,
      }),

      columnHelper.accessor(
        (visit) => {
          if (isVisitGenerated(visit)) {
            return "Generated";
          }

          return canGenerateVisit(visit, pmLine, contract)
            ? "Not Generated"
            : "Ineligible";
        },
        {
          id: "status",
          header: "Status",
          cell: (info) => (
            <Badge
              colorScheme={
                info.getValue() === "Generated"
                  ? "green"
                  : info.getValue() === "Ineligible"
                    ? "orange"
                    : "gray"
              }
              textTransform="none"
            >
              {info.getValue()}
            </Badge>
          ),
        },
      ),

      columnHelper.accessor("generatedAt", {
        header: "Generated On",
        cell: (info) => formatPMDateTime(info.getValue()),
      }),

      columnHelper.accessor("jobExternalId", {
        header: "Job No.",
        cell: (info) => {
          const visit = info.row.original;

          return visit.jobId ? (
            <ChakraLink
              as={Link}
              to={`/jobs/${visit.jobId}`}
              color="Primary.700"
              fontWeight="medium"
            >
              {visit.jobExternalId ?? "Open Job"}
            </ChakraLink>
          ) : (
            "-"
          );
        },
      }),

      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: (info) => {
          const visit = info.row.original;

          if (isVisitGenerated(visit)) {
            return (
              <Tooltip label="Generated visits cannot be edited or regenerated">
                <LockIcon color="gray.400" />
              </Tooltip>
            );
          }

          return (
            <HStack spacing={1}>
              <Tooltip label="Update Visit">
                <IconButton
                  aria-label="Update planned visit"
                  icon={<EditIcon />}
                  variant="outline"
                  size="sm"
                  isDisabled={
                    isBusy ||
                    !!visit.isDeleted ||
                    !!pmLine.isDeleted ||
                    !!contract.isDeleted
                  }
                  onClick={() => onUpdate(visit)}
                />
              </Tooltip>

              <Tooltip label="Generate Job">
                <IconButton
                  aria-label="Generate job from visit"
                  icon={<FaPlay />}
                  colorScheme="teal"
                  variant="outline"
                  size="sm"
                  isDisabled={
                    isBusy || !canGenerateVisit(visit, pmLine, contract)
                  }
                  onClick={() => onGenerate(visit)}
                />
              </Tooltip>
            </HStack>
          );
        },
      }),
    ],
    [contract, pmLine, isBusy, onUpdate, onGenerate],
  );

  const dataToExport = visits.map((visit) => ({
    visitNo: visit.externalId ?? "",
    occurrenceDate: formatPMDate(visit.occurrenceDate),
    plannedDate: formatPMDate(visit.plannedDate),
    duration: visit.estimatedDuration,
    status: getStatus(visit),
    generatedAt: formatPMDateTime(visit.generatedAt),
    jobNo: visit.jobExternalId ?? "",
  }));

  return (
    <PPMTable
      data={visits}
      columns={columns}
      emptyMessage="No planned visits found."
      actions={
        <ExportToExcel
          data={dataToExport as any}
          headers={[
            "Visit No.",
            "Occurrence Date",
            "Planned Date",
            "Duration (Minutes)",
            "Status",
            "Generated On",
            "Job No.",
          ]}
          keys={[
            "visitNo",
            "occurrenceDate",
            "plannedDate",
            "duration",
            "status",
            "generatedAt",
            "jobNo",
          ]}
          sheetName="Planned_Visits"
        />
      }
    />
  );
};

export default PMVisitList;
