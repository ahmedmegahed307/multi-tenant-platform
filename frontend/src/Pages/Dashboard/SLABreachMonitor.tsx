import {
  Badge,
  Box,
  Card,
  Flex,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  Tooltip,
} from "@chakra-ui/react";

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";

import IsLoading from "../GeneralComponents/IsLoading";
import IsError from "../GeneralComponents/IsError";
import { ISLABreach } from "../../interfaces/ISLA";
import { useNavigate } from "react-router-dom";

// Convert absolute minutes into hours and minutes
const formatDuration = (minutes: number) => {
  const total = Math.abs(minutes);

  const hours = Math.floor(total / 60);
  const mins = total % 60;

  return `${hours}h ${mins}m`;
};

const columnHelper = createColumnHelper<ISLABreach>();

const columns = [
  columnHelper.accessor("externalId", {
    header: "Job Id",
    cell: (info) => info.getValue() ?? "-",
  }),

  columnHelper.accessor("client", {
    header: "Client",
    cell: (info) => info.getValue() ?? "-",
  }),

  columnHelper.accessor("priority", {
    header: "Priority",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor("deadlineAt", {
    header: "Deadline",

    cell: (info) => {
      const job = info.row.original;
      const deadline = info.getValue();

      if (!deadline) return "-";

      const isBreached = job.isBreached;
      const isWarning = !isBreached && job.remainingMinutes <= 60;

      const color = isBreached ? "#EC2D30" : isWarning ? "#F98358" : "#6BC497";

      const formattedDeadline = new Date(deadline).toLocaleString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });

      return (
        <Badge
          textTransform="none"
          display="flex"
          alignItems="center"
          justifyContent="center"
          h={6}
          borderRadius="xl"
          px={3}
          bgColor={color}
          color="white"
          fontSize="10px"
          fontWeight="normal"
          whiteSpace="nowrap"
        >
          {formattedDeadline}
        </Badge>
      );
    },
  }),

  columnHelper.accessor("engineer", {
    header: "Engineer",
    cell: (info) => info.getValue() ?? "Unassigned",
  }),
];

interface Props {
  jobs: ISLABreach[];
  isLoading?: boolean;
  isError?: boolean;
}

const SLABreachMonitor = ({ jobs, isLoading, isError }: Props) => {
  const navigate = useNavigate();

  const table = useReactTable({
    data: jobs,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) return <IsLoading />;

  if (isError) return <IsError />;

  return (
    <Card p={2} borderRadius={10} boxShadow="none">
      <Text fontWeight="bold" fontSize={16} p={2} pl={5}>
        SLA Breach Monitor
      </Text>

      <Box overflowX="auto">
        <Box maxH={{ base: "150px", "3xl": "200px" }} overflowY="auto">
          <Table size={{ base: "sm", "3xl": "md" }}>
            <Thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <Tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <Th key={header.id}>
                      <Flex
                        color="Neutral.700"
                        fontSize="sm"
                        fontWeight="bold"
                        alignItems="center"
                        textTransform="capitalize"
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </Flex>
                    </Th>
                  ))}
                </Tr>
              ))}
            </Thead>

            <Tbody>
              {table.getRowModel().rows.length === 0 ? (
                <Tr>
                  <Td colSpan={columns.length} textAlign="center" py={6}>
                    <Text color="gray.500">
                      No jobs currently require SLA monitoring.
                    </Text>
                  </Td>
                </Tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <Tr
                    key={row.id}
                    cursor="pointer"
                    _hover={{ bg: "gray.100" }}
                    onClick={() =>
                      window.open(`/jobs/${row.original.id}`, "_blank")
                    }
                  >
                    {row.getVisibleCells().map((cell) => (
                      <Td key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </Td>
                    ))}
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </Box>
      </Box>
    </Card>
  );
};

export default SLABreachMonitor;
