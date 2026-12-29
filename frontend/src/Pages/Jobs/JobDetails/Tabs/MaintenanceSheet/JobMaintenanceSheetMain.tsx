import { useState } from "react";
import {
  Text,
  Flex,
  Button,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  TableContainer,
  Badge,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import {
  SortingState,
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { IconFlag } from "../../../../../assets/icons/jobs/IconFlag";
import PaginationTable from "../../../../GeneralComponents/PaginationTable";
import NoResultFound from "../../../../GeneralComponents/NoResultFound";
import { IJobMSs } from "../../../../../interfaces/IJob";
import { useGetJobMS } from "../../../../../hooks/Jobs/useGetJobMS";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";

const columnHelper = createColumnHelper<IJobMSs>();
const columns = [
  columnHelper.accessor((value) => value.maintenanceSheet?.name ?? "-", {
    header: "Name",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor("source", {
    header: "Source",

    cell: (info) => {
      return info.getValue();
    },
  }),

  columnHelper.accessor("isCompleted", {
    header: "Status",

    cell: (info) => {
      const isCompleted = info.getValue();
      return (
        <Badge
          variant="subtle"
          borderRadius="lg"
          w={120}
          px={isCompleted ? 8 : 4}
          py={1.5}
          color={isCompleted ? "green" : "red"}
          background={isCompleted ? "green.100" : "red.100"}
        >
          {isCompleted ? "Completed" : "Not Completed"}
        </Badge>
      );
    },
  }),

  columnHelper.accessor((value) => value.maintenanceSheet?.isMandatory ?? "-", {
    header: "Mandatory",

    cell: (info) => {
      return (
        <>
          <Button
            variant={"link"}
            textDecoration={"none"}
            color={info.getValue() == true ? "Error.500" : "Success.500"}
            leftIcon={<IconFlag />}
            aria-label={"sdd"}
          >
            {" "}
            <Text color={"gray"}>
              {info.getValue() == true ? "Yes" : "No"}
            </Text>{" "}
          </Button>{" "}
        </>
      );
    },
  }),
];

interface Props {
  jobId?: number;
}
const JobMaintenanceSheetMain = ({ jobId }: Props) => {
  const { data: jobMS, isLoading, isError } = useGetJobMS(jobId);

  const [sorting, setSorting] = useState<SortingState>([]); // 1
  const navigate = useNavigate();

  const [filtering, setFiltering] = useState<string>(""); //2

  const table = useReactTable({
    data: jobMS,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(), //3
    state: {
      sorting: sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering, // *3

    debugTable: false,
  });

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;
  if (jobMS?.length == 0) return <NoResultFound title="Maintenance Sheet" />;

  return (
    <>
      <TableContainer>
        <Table
          size={{
            base: "sm",
            md: "sm",
            lg: "md",
          }}
          borderRadius={"xl"}
        >
          <Thead borderBottom={"1px solid #E5E5E5"}>
            {table.getHeaderGroups().map((headerGroup, index) => (
              <Tr key={index}>
                {headerGroup.headers.map((header) => (
                  <Th
                    key={index + 1}
                    border="none"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <Flex
                      color={"Neutral.500"}
                      fontSize={"sm"}
                      fontWeight={"medium"}
                      alignItems="center"
                      textTransform={"capitalize"}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </Flex>
                  </Th>
                ))}
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row, index) => (
              <Tr
                key={index}
                bg={row.index % 2 !== 0 ? "#FAFAFA" : "white"}
                onClick={() => navigate(`/jobs/${jobId}/ms/${row.original.id}`)}
                style={{ cursor: "pointer" }}
                _hover={{
                  color: "#4B4B4B",
                  textDecoration: "none",
                  background: "Neutral.200",
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <Td key={index + 1}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
      <PaginationTable data={jobMS} table={table} />
    </>
  );
};

export default JobMaintenanceSheetMain;
