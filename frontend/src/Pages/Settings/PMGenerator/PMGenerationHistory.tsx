import {
  Badge,
  Box,
  Button,
  CloseButton,
  Divider,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";

import { createColumnHelper } from "@tanstack/react-table";

import { useMemo, useState } from "react";

import { IPMGenerationRun } from "../../../interfaces/IPMGenerationRun";

import {
  usePMGenerationHistory,
  usePMGenerationHistoryById,
} from "../../../hooks/Settings/PMGenerator/usePMGenerator";

import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";

import PPMTable from "../PPMShared/PPMTable";
import PMGeneratorResult from "./PMGeneratorResult";

import { PM_MONTHS, formatPMDateTime } from "../PPMShared/ppmUtils";

const columnHelper = createColumnHelper<IPMGenerationRun>();

const PMGenerationHistory = () => {
  const [year, setYear] = useState("");

  const [month, setMonth] = useState("");

  const [filters, setFilters] = useState<{
    year?: number;
    month?: number;
  }>({});

  const [selectedRunId, setSelectedRunId] = useState<number>();

  const {
    data: history,
    isLoading,
    isError,
  } = usePMGenerationHistory(filters.year, filters.month);

  const runDetails = usePMGenerationHistoryById(selectedRunId ?? 0);

  const columns = useMemo(
    () => [
      columnHelper.accessor(
        (run) => `${run.year}-${String(run.month).padStart(2, "0")}`,
        {
          id: "period",
          header: "Period",
          cell: (info) => (
            <Text fontWeight="medium">
              {PM_MONTHS[info.row.original.month - 1]} {info.row.original.year}
            </Text>
          ),
        },
      ),

      columnHelper.accessor("isSingleVisit", {
        header: "Type",
        cell: (info) => (info.getValue() ? "Individual" : "Monthly"),
      }),

      columnHelper.accessor("startedAt", {
        header: "Started On",
        cell: (info) => formatPMDateTime(info.getValue()),
      }),

      columnHelper.accessor("completedAt", {
        header: "Completed On",
        cell: (info) => formatPMDateTime(info.getValue()),
      }),

      columnHelper.accessor("totalVisits", {
        header: "Total",
      }),

      columnHelper.accessor("createdCount", {
        header: "Created",
        cell: (info) => (
          <Text color="green.600" fontWeight="medium">
            {info.getValue()}
          </Text>
        ),
      }),

      columnHelper.accessor("alreadyGeneratedCount", {
        header: "Already Generated",
      }),

      columnHelper.accessor("skippedCount", {
        header: "Skipped",
      }),

      columnHelper.accessor("failedCount", {
        header: "Failed",
        cell: (info) => (
          <Text
            color={info.getValue() > 0 ? "red.500" : undefined}
            fontWeight="medium"
          >
            {info.getValue()}
          </Text>
        ),
      }),

      columnHelper.accessor("pendingCount", {
        header: "Pending",
      }),

      columnHelper.accessor("status", {
        header: "Status",
        cell: (info) => (
          <Badge
            colorScheme={
              info.getValue() === "Completed"
                ? "green"
                : info.getValue() === "Running"
                  ? "blue"
                  : "orange"
            }
            textTransform="none"
            whiteSpace="normal"
          >
            {info.getValue().replace(/([a-z])([A-Z])/g, "$1 $2")}
          </Badge>
        ),
      }),

      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: (info) => (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setSelectedRunId(info.row.original.id)}
          >
            View Results
          </Button>
        ),
      }),
    ],
    [],
  );

  const yearIsValid =
    !year ||
    (Number.isInteger(Number(year)) &&
      Number(year) >= 1 &&
      Number(year) <= 9998);

  return (
    <VStack align="stretch" spacing={5}>
      <Heading size="sm">Generation History</Heading>

      <HStack align="end" spacing={3} wrap="wrap">
        <FormControl
          w={{
            base: "full",
            md: "160px",
          }}
          isInvalid={!yearIsValid}
        >
          <FormLabel>Year</FormLabel>

          <Input
            type="number"
            min={1}
            max={9998}
            placeholder="All years"
            value={year}
            onChange={(event) => setYear(event.target.value)}
          />
        </FormControl>

        <FormControl
          w={{
            base: "full",
            md: "200px",
          }}
        >
          <FormLabel>Month</FormLabel>

          <Select
            value={month}
            onChange={(event) => setMonth(event.target.value)}
          >
            <option value="">All months</option>

            {PM_MONTHS.map((name, index) => (
              <option key={name} value={index + 1}>
                {name}
              </option>
            ))}
          </Select>
        </FormControl>

        <Button
          variant="outline"
          isDisabled={!yearIsValid}
          onClick={() => {
            setSelectedRunId(undefined);

            setFilters({
              year: year ? Number(year) : undefined,

              month: month ? Number(month) : undefined,
            });
          }}
        >
          Filter
        </Button>

        <Button
          variant="ghost"
          onClick={() => {
            setYear("");
            setMonth("");
            setFilters({});
            setSelectedRunId(undefined);
          }}
        >
          Clear
        </Button>
      </HStack>

      <Text color="gray.500" fontSize="sm">
        Showing the latest 50 matching generation runs.
      </Text>

      {isLoading ? (
        <IsLoading />
      ) : isError ? (
        <IsError />
      ) : (
        <PPMTable
          data={history ?? []}
          columns={columns}
          emptyMessage="No generation history found."
        />
      )}

      {selectedRunId && (
        <Box
          border="1px solid"
          borderColor="gray.200"
          borderRadius={8}
          p={{ base: 3, lg: 5 }}
        >
          <HStack justify="space-between" mb={4}>
            <Heading size="sm">Run Details</Heading>

            <CloseButton onClick={() => setSelectedRunId(undefined)} />
          </HStack>

          <Divider mb={5} />

          {runDetails.isLoading ? (
            <IsLoading />
          ) : runDetails.isError || !runDetails.data ? (
            <IsError />
          ) : (
            <PMGeneratorResult result={runDetails.data} />
          )}
        </Box>
      )}
    </VStack>
  );
};

export default PMGenerationHistory;
