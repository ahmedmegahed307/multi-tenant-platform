import { EditIcon, DeleteIcon } from "@chakra-ui/icons";
import {
  Flex,
  IconButton,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  TableContainer,
} from "@chakra-ui/react";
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
import { useState } from "react";

import { NavLink } from "react-router-dom";

import PaginationTable from "../../../../GeneralComponents/PaginationTable";
import { IJobSession } from "../../../../../interfaces/IJobSession";
import NoResultFound from "../../../../GeneralComponents/NoResultFound";
import { formatDateToIrishDate } from "../../../../../utilities/formatDateToIrishDate";

const columnHelper = createColumnHelper<IJobSession>();

const columns = [
  columnHelper.accessor("id", {
    header: "Id",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor((value) => value.engineerAssigned?.fullName ?? "-", {
    header: "Engineer",
    cell: (info) => {
      return info.getValue();
    },
  }),

  columnHelper.accessor((value) => value.jobSessionStatus?.status ?? "-", {
    header: "Status",

    cell: (info) => {
      return info.getValue();
    },
  }),

  columnHelper.accessor("scheduleDate", {
    header: "Schedule Date",
    cell: (info) => {
      const value = info.getValue();
      if (value) {
        return formatDateToIrishDate(value.toString());
      } else {
        return "-";
      }
    },
  }),

  columnHelper.accessor("travelStart", {
    header: "Travel Start",
    cell: (info) => {
      const value = info.getValue();
      if (value) {
        return formatDateToIrishDate(value.toString());
      } else {
        return "-";
      }
    },
  }),

  columnHelper.accessor("travelEnd", {
    header: "Travel End",
    cell: (info) => {
      const value = info.getValue();
      if (value) {
        return formatDateToIrishDate(value.toString());
      } else {
        return "-";
      }
    },
  }),

  columnHelper.accessor("workStart", {
    header: "Work Start",
    cell: (info) => {
      const value = info.getValue();
      if (value) {
        return formatDateToIrishDate(value.toString());
      } else {
        return "-";
      }
    },
  }),

  columnHelper.accessor("workEnd", {
    header: "Work End",
    cell: (info) => {
      const value = info.getValue();
      if (value) {
        return formatDateToIrishDate(value.toString());
      } else {
        return "-";
      }
    },
  }),
];

interface Props {
  sessionsList: IJobSession[];
}
const SessionList = ({ sessionsList }: Props) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2

  const table = useReactTable({
    data: sessionsList || [],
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

  if (sessionsList.length == 0) return <NoResultFound title="Session" />;

  return (
    <>
      <TableContainer>
        <Table
          size={{
            base: "sm",
            md: "sm",
            lg: "md",
          }}
          rounded={"xl"}
          borderRadius={"xl"}
        >
          <Thead borderBottom={"1px solid #E5E5E5"}>
            {table.getHeaderGroups().map((headerGroup, index) => (
              <Tr key={index}>
                {headerGroup.headers.map((header, index) => (
                  <Th
                    key={`${header.id} | ${index}`}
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
                        header.getContext(),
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
                key={`${row.original.id} | ${index}`}
                bg={index % 2 != 0 ? "Neutral.100" : "white"}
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

      <PaginationTable data={sessionsList} table={table} />
    </>
  );
};

export default SessionList;
