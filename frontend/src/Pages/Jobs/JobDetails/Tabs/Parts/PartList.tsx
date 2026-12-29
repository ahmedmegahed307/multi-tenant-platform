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
import { IJobPart } from "../../../../../interfaces/IJobPart";
import PaginationTable from "../../../../GeneralComponents/PaginationTable";

const columnHelper = createColumnHelper<IJobPart>();

const columns = [
  columnHelper.accessor((part) => part.product.name, {
    header: "Product Name",

    cell: (info) => info?.getValue(),
  }),

  columnHelper.accessor((part) => part.product.jobPrice, {
    header: " Cost",

    cell: (info) => info?.getValue(),
  }),
  columnHelper.accessor("quantity", {
    header: " Quantity",

    cell: (info) => info?.getValue(),
  }),
];
interface PartTableProps {
  parts: IJobPart[];
  setDeletePartId: (id: number) => void;
  deleteModal: any;
  setUpdatePart: (model: IJobPart) => void;
  updateModal: any;
}

const PartList = ({
  parts,
  setDeletePartId,
  deleteModal,
  setUpdatePart,
  updateModal,
}: PartTableProps) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2

  const table = useReactTable({
    data: parts,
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

  return (
    <>
      <TableContainer>
        <Table
          size={{
            base: "sm",
            md: "sm",
            lg: "md",
          }}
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
                      color={"Neutral.500"}
                      fontSize={"md"}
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
                <Th
                  color={"Neutral.500"}
                  fontSize={"md"}
                  fontWeight={"medium"}
                  alignItems="center"
                  textTransform={"capitalize"}
                >
                  <Flex
                    color={"Neutral.500"}
                    fontSize={"md"}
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
            {table.getRowModel().rows.map((row, index) => (
              <Tr key={row.id} bg={index % 2 != 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id} px={4}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
                <Td>
                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<EditIcon />}
                    variant={"outline"}
                    onClick={() => {
                      setUpdatePart(row.original);
                      updateModal.onOpen();
                    }}
                    size={"sm"}
                    m={1}
                  />
                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<DeleteIcon />}
                    onClick={() => {
                      setDeletePartId(row.original.id || 0);
                      deleteModal.onOpen();
                    }}
                    variant={"outline"}
                    size={"sm"}
                  />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>

      <PaginationTable data={parts} table={table} />
    </>
  );
};

export default PartList;
