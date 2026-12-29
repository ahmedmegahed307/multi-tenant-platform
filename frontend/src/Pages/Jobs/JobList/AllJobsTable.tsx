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
  Badge,
  Button,
  TableContainer,
  Spinner,
} from "@chakra-ui/react";
import moment from "moment";
import {
  SortingState,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDownIcon, ArrowUpIcon } from "@chakra-ui/icons";
import { IJob } from "../../../interfaces/IJob";
import { IconFlag } from "../../../assets/icons/jobs/IconFlag";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import { EJobStatus } from "../../../enums/EJobStatus";
import NoResultFound from "../../GeneralComponents/NoResultFound";
import { formatDateToIrishDate } from "../../../utilities/formatDateToIrishDate";

const columnHelper = createColumnHelper<IJob>();

const columns = [
  columnHelper.accessor("externalId", {
    header: "ID",
    cell: (info) => <Text>{info.getValue() ?? ""}</Text>,
  }),
  columnHelper.accessor((row) => row.client?.name ?? "-", {
    header: "Client",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor(
    (row) => {
      const address1 = row.client?.addressLine1 ?? "";
      const address2 = row.client?.addressLine2 ?? "";
      const address = address1 + (address2 ? ", " + address2 : "");
      return address || "-";
    },
    {
      header: "Address",
      cell: (info) => {
        const full = info.getValue();
        const short = full.substring(0, 25);
        return (
          <Tooltip label={full} background={"gray.50"} color={"teal"}>
            <Text>
              {short}
              {full.length > 25 ? "..." : ""}
            </Text>
          </Tooltip>
        );
      },
    },
  ),
  columnHelper.accessor((row) => row.jobType?.name ?? "-", {
    header: "Type",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor((row) => row.jobSubType?.name ?? "-", {
    header: "SubType",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor(
    (row) =>
      `${row.leadEngineer?.firstName ?? ""} ${
        row.leadEngineer?.lastName ?? ""
      }`,
    {
      header: "Engineer",
      cell: (info) => info.getValue(),
    },
  ),
  columnHelper.accessor(
    (row) => {
      if (!row.scheduleDateEnd) return "-";
      const date = moment(row.scheduleDateEnd);
      return date.isValid()
        ? formatDateToIrishDate(row.scheduleDateEnd.toString())
        : "-";
    },
    {
      header: "ScheduleDate",
      cell: (info) => info.getValue(),
    },
  ),
  columnHelper.accessor("jobStatus", {
    header: "Status",
    cell: (info) => {
      const status = info.getValue()?.status;
      const statusId = info.getValue()?.id;

      let color = "gray";
      let background = "#E5F7F8";

      switch (statusId) {
        case EJobStatus.OPEN:
          color = "#00ABB6";
          background = "#E5F7F8";
          break;
        case EJobStatus.CANCELLED:
          color = "#8D8D8D";
          background = "#EEEEEE";
          break;
        case EJobStatus.PENDING:
          color = "#FE9B0E";
          background = "#FFF9EE";
          break;
        case EJobStatus.ASSIGNED:
          color = "#0C9D61";
          background = "#E5F5EC";
          break;
        case EJobStatus.RESOLVED:
          color = "#3A70E2";
          background = "#E4F2FF";
          break;
      }

      return (
        <Badge
          variant={"subtle"}
          borderRadius={"xl"}
          px={3}
          py={1.5}
          color={color}
          background={background}
        >
          {status}
        </Badge>
      );
    },
  }),

  columnHelper.accessor("jobPriority", {
    header: "Priority",
    cell: (info) => {
      const priority = info.getValue()?.priority;
      const color =
        priority === "High"
          ? "Error.500"
          : priority === "Medium"
            ? "orange"
            : priority === "None"
              ? "gray"
              : "Success.500";

      return priority ? (
        <Button
          variant={"link"}
          color={color}
          leftIcon={<IconFlag />}
          aria-label="priority"
        >
          <Text color={"gray"}>{priority}</Text>
        </Button>
      ) : (
        "-"
      );
    },
  }),
];

interface Props {
  data: IJob[];
  isLoading: boolean;
  selectedStatus?: string;
}

const AllJobsTable = ({ data, isLoading, selectedStatus }: Props) => {
  const navigate = useNavigate();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [filtering, setFiltering] = useState("");

  const memoizedData = useMemo(() => data ?? [], [data]);

  const dynamicColumns = useMemo(() => {
    const updatedColumns = [...columns];

    if (selectedStatus === "Open") {
      return updatedColumns.filter(
        (col) => col.header !== "Engineer" && col.header !== "ScheduleDate",
      );
    }

    if (selectedStatus === "Resolved") {
      const priorityIndex = updatedColumns.findIndex(
        (col) => col.header === "Priority",
      );

      updatedColumns.splice(
        priorityIndex,
        0,
        columnHelper.accessor((row) => row.jobClosingDelay?.reason ?? "-", {
          id: "closingDelayReason",
          header: "Closing Delay",
          cell: (info) => info.getValue(),
        }),
      );
    }

    return updatedColumns;
  }, [selectedStatus]);

  const table = useReactTable({
    data: memoizedData,
    columns: dynamicColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,
    debugTable: false,
  });

  if (isLoading) {
    return (
      <Flex justifyContent="center" alignItems="center" minH="200px">
        <Spinner
          size="xl"
          thickness="4px"
          speed="0.65s"
          emptyColor="Neutral.300"
          color="Primary.700"
        />
      </Flex>
    );
  }

  if (!memoizedData || memoizedData.length === 0) {
    return <NoResultFound title="Jobs" />;
  }

  return (
    <TableContainer>
      <Table size={{ base: "sm", md: "sm", lg: "md" }} borderRadius="xl">
        <Thead borderBottom="1px solid #E5E5E5">
          {table.getHeaderGroups().map((headerGroup) => (
            <Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <Th
                  key={header.id}
                  border="none"
                  onClick={header.column.getToggleSortingHandler()}
                >
                  <Flex
                    alignItems="center"
                    color="Neutral.500"
                    fontSize="sm"
                    fontWeight="medium"
                    textTransform="capitalize"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                    <Box ml={1}>
                      {header.column.getIsSorted() === "desc" ? (
                        <ArrowDownIcon />
                      ) : header.column.getIsSorted() === "asc" ? (
                        <ArrowUpIcon />
                      ) : (
                        <IconSortArrow />
                      )}
                    </Box>
                  </Flex>
                </Th>
              ))}
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map((row) => (
            <Tr
              key={row.original.id} // ✅ Ensure row key is unique and valid
              bg={row.index % 2 !== 0 ? "#FAFAFA" : "white"}
              onClick={() => navigate(`/jobs/${row.original.id}`)}
              cursor="pointer"
              _hover={{
                color: "#4B4B4B",
                textDecoration: "none",
                background: "Neutral.200",
              }}
            >
              {row.getVisibleCells().map((cell) => (
                <Td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default AllJobsTable;
