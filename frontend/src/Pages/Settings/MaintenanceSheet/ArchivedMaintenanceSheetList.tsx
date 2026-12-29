import {
  Flex,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Spacer,
  Button,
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

import PaginationTable from "../../GeneralComponents/PaginationTable";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";

const columnHelper = createColumnHelper<IMaintenanceSheet>();

const columns = [
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("description", {
    header: "Description",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("visibleOn", {
    header: "Visible On",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor("isMandatory", {
    header: "Mandatory",
    cell: (info) => (info.getValue() === true ? "Yes" : "No"),
  }),
];

interface MaintenanceSheetProps {
  archivedMaintenancesheetsList: any[];
  setRestoreMaintenanceSheetId: (id: number) => void;
  restoreModal: any;
}
const ArchivedMaintenanceSheetList = ({
  archivedMaintenancesheetsList,
  setRestoreMaintenanceSheetId,
  restoreModal,
}: MaintenanceSheetProps) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2

  const table = useReactTable({
    data: archivedMaintenancesheetsList || [],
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
  const headers = ["Name", "Associated Subtypes"];
  const keys = ["name", "subTypeList"];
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
            {table.getHeaderGroups().map((headerGroup) => (
              <Tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <Th
                    key={header.id}
                    border="none"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <Flex
                      textTransform={"capitalize"}
                      color={"Neutral.500"}
                      fontSize={"sm"}
                      fontWeight={"medium"}
                      alignItems="center"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </Flex>
                  </Th>
                ))}
                <Th
                  color={"Neutral.500"}
                  fontSize={"sm"}
                  fontWeight={"medium"}
                  alignItems="center"
                >
                  <Flex
                    textTransform={"capitalize"}
                    color={"Neutral.500"}
                    fontSize={"sm"}
                    fontWeight={"medium"}
                    alignItems="center"
                  >
                    Actions
                  </Flex>
                </Th>
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row) => (
              <Tr key={row.id} bg={row.index % 2 !== 0 ? "#FAFAFA" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
                <Td>
                  <Button
                    size={"sm"}
                    variant={"outline"}
                    mr={2}
                    onClick={() => {
                      setRestoreMaintenanceSheetId(row.original.id ?? 0);
                      restoreModal.onOpen();
                    }}
                  >
                    Restore
                  </Button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>

      <Spacer></Spacer>
      <PaginationTable data={archivedMaintenancesheetsList} table={table} />
    </>
  );
};

export default ArchivedMaintenanceSheetList;
