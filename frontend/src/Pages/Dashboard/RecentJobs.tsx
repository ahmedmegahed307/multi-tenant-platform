import {
  Flex,
  Text,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tooltip,
  Tr,
  Box,
  Button,
} from "@chakra-ui/react";

import moment from "moment";
import {
  SortingState,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { IJob } from "../../interfaces/IJob";
import { IconFlag } from "../../assets/icons/jobs/IconFlag";
import PaginationTableFive from "../GeneralComponents/PaginationTableFive";

const columnHelper = createColumnHelper<IJob>();

const columns = [
  columnHelper.accessor("externalId", {
    header: "ID",
    cell: (info) => <Text>{info.getValue() ?? "-"}</Text>,
  }),

  columnHelper.accessor((job) => job.client?.name ?? "-", {
    id: "client",
    header: "Client",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor(
    (job) => {
      const address1 = job.client?.addressLine1 ?? "";
      const address2 = job.client?.addressLine2 ?? "";

      const address = address1 + (address2 ? ", " + address2 : "");

      return address || "-";
    },
    {
      id: "address",
      header: "Address",
      cell: (info) => {
        const fullAddress = info.getValue() || "-";
        const truncatedAddress = fullAddress.substring(0, 15);

        return (
          <Tooltip label={fullAddress} background="gray.50" color="teal">
            <Text>
              {truncatedAddress}
              {fullAddress.length > 15 && "..."}
            </Text>
          </Tooltip>
        );
      },
    },
  ),

  columnHelper.accessor(
    (job) => `${job.jobType?.name ?? "-"} / ${job.jobSubType?.name ?? "-"}`,
    {
      id: "jobType",
      header: "Type / Subtype",
      cell: (info) => info.getValue(),
    },
  ),

  columnHelper.accessor(
    (job) => {
      if (!job.scheduleDateEnd) return "-";

      const scheduleDate = moment(job.scheduleDateEnd);

      return scheduleDate.isValid()
        ? scheduleDate.format("DD/MM/YYYY HH:mm")
        : "-";
    },
    {
      id: "scheduleDate",
      header: "Schedule Date",
      cell: (info) => info.getValue(),
    },
  ),

  columnHelper.accessor("jobPriority", {
    header: "Priority",
    cell: (info) => {
      const priority = info.getValue()?.priority;

      if (!priority) return "-";

      const color =
        priority === "High"
          ? "Error.500"
          : priority === "Medium"
            ? "orange"
            : "Success.500";

      return (
        <Button
          variant="link"
          color={color}
          leftIcon={<IconFlag />}
          aria-label={`${priority} priority`}
        >
          <Text color="gray">{priority}</Text>
        </Button>
      );
    },
  }),
];

interface Props {
  data: IJob[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const RecentJobs = ({ data, page, totalPages, onPageChange }: Props) => {
  const navigate = useNavigate();

  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState<string>("");

  const table = useReactTable({
    data,
    columns,

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),

    state: {
      sorting,
      globalFilter: filtering,
    },

    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,
  });

  return (
    <>
      <Box
        maxH={{
          base: "180px",
          "3xl": "350px",
        }}
        overflowY="auto"
        overflowX="auto"
      >
        <Table
          size={{
            base: "sm",
            "3xl": "md",
          }}
          width="full"
          ml={2}
        >
          <Thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <Tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <Th
                    key={header.id}
                    cursor={header.column.getCanSort() ? "pointer" : "default"}
                    onClick={header.column.getToggleSortingHandler()}
                  >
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
                  <Text color="gray.500">No open jobs found.</Text>
                </Td>
              </Tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <Tr
                  key={row.id}
                  bg={row.index % 2 !== 0 ? "#FAFAFA" : "white"}
                  cursor="pointer"
                  onClick={() =>
                    window.open(
                      `/jobs/${row.original.id}`,
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  _hover={{
                    color: "#4B4B4B",
                    textDecoration: "none",
                    background: "Neutral.200",
                  }}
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

      <Box mt={2}>
        <PaginationTableFive
          page={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </Box>
    </>
  );
};

export default RecentJobs;
