import {
  Box,
  Flex,
  HStack,
  Input,
  InputGroup,
  InputLeftElement,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";

import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { ReactNode, useState } from "react";

import PaginationTable from "../../GeneralComponents/PaginationTable";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";

interface PPMTableProps<T> {
  data: T[];
  columns: ColumnDef<T, any>[];
  actions?: ReactNode;
  emptyMessage?: string;
}

function PPMTable<T>({
  data,
  columns,
  actions,
  emptyMessage = "No records found.",
}: PPMTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [filtering, setFiltering] = useState("");

  const table = useReactTable({
    data,
    columns,

    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),

    state: {
      sorting,
      globalFilter: filtering,
    },

    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,

    debugTable: false,
  });

  return (
    <>
      <Flex w="full" align="center" gap={3} mb={4} wrap="wrap">
        <InputGroup
          width={{
            base: "100%",
            md: "45%",
            lg: "30%",
          }}
        >
          <InputLeftElement pointerEvents="none" pt={2} pl={5}>
            <MainSearchIcon />
          </InputLeftElement>

          <Input
            pl={12}
            h="12"
            borderRadius="10"
            focusBorderColor="Primary.500"
            placeholder="Enter filter"
            _placeholder={{
              color: "Neutral.500",
              opacity: "0.7",
            }}
            value={filtering}
            onChange={(event) => setFiltering(event.target.value)}
          />
        </InputGroup>

        {actions && (
          <HStack ml="auto" flexWrap="wrap">
            {actions}
          </HStack>
        )}
      </Flex>

      <Box overflowX="auto">
        <Table
          size={{
            base: "sm",
            md: "sm",
            lg: "md",
          }}
          rounded="xl"
          borderRadius="xl"
        >
          <Thead borderBottom="1px solid #E5E5E5">
            {table.getHeaderGroups().map((headerGroup) => (
              <Tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <Th
                    key={header.id}
                    border="none"
                    cursor={header.column.getCanSort() ? "pointer" : "default"}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <Flex
                      color="Neutral.500"
                      fontSize="sm"
                      fontWeight="medium"
                      alignItems="center"
                    >
                      {!header.isPlaceholder &&
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}

                      {header.column.getCanSort() && (
                        <Box color="#1396ab" fontSize="md" ml={1}>
                          <IconSortArrow />
                        </Box>
                      )}
                    </Flex>
                  </Th>
                ))}
              </Tr>
            ))}
          </Thead>

          <Tbody>
            {table.getRowModel().rows.map((row, index) => (
              <Tr key={row.id} bg={index % 2 !== 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
              </Tr>
            ))}

            {table.getRowModel().rows.length === 0 && (
              <Tr>
                <Td
                  colSpan={table.getVisibleLeafColumns().length}
                  textAlign="center"
                  py={10}
                  color="gray.500"
                >
                  {emptyMessage}
                </Td>
              </Tr>
            )}
          </Tbody>
        </Table>
      </Box>

      <PaginationTable
        data={table.getFilteredRowModel().rows.map((row) => row.original)}
        table={table}
      />
    </>
  );
}

export default PPMTable;
