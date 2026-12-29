import { AddIcon, DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Flex,
  IconButton,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Spacer,
  InputGroup,
  InputLeftElement,
  Input,
  Box,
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
import { useEffect, useState } from "react";

import { NavLink } from "react-router-dom";
import ISLA from "../../../../interfaces/ISLA";

import { IconSortArrow } from "../../../../assets/icons/shared/IconSortArrow";
import PaginationTable from "../../../GeneralComponents/PaginationTable";

const columnHelper = createColumnHelper<ISLA>();

const columns = [
  columnHelper.accessor("priority", {
    header: "Priority",
    cell: (info) => {
      const priority = info.getValue();

      const priorityLabels: Record<string, string> = {
        High: "High",
        Medium: "Medium",
        Low: "Low",
        None: "None",
      };

      return priorityLabels[priority] || priority;
    },
  }),

  columnHelper.accessor("completionTimeTarget", {
    header: "Completion Time Target",
    cell: (info) => {
      const minutes = Number(info.getValue());
      const priority = info.row.original.priority;

      if (priority === "None") return "No SLA";

      if (!Number.isFinite(minutes)) return "-";

      const hours = minutes / 60;

      return `${hours} ${hours === 1 ? "Hour" : "Hours"}`;
    },
  }),
];
interface SLAListProps {
  data: ISLA[];
  setDeleteSLAId: (id: number) => void;
  setUpdateSLA: (model: ISLA) => void;
  deleteModal: any;
  updateModal: any;
  createModal: any;
}

const SLAList = ({
  data,
  setDeleteSLAId,
  setUpdateSLA,
  updateModal,
  deleteModal,
  createModal,
}: SLAListProps) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [filtering, setFiltering] = useState<string>("");
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      sorting: sorting,
      globalFilter: filtering,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setFiltering,

    debugTable: false,
  });
  const allPrioritiesCreated = ["High", "Medium", "Low", "None"].every(
    (priority) => data.some((sla) => sla.priority === priority),
  );
  return (
    <>
      <Flex w={"full"} direction={"row"}>
        <Spacer />

        <Button
          leftIcon={<AddIcon />}
          variant="outline"
          ml={2}
          mt={3}
          size="md"
          onClick={() => {
            createModal.onOpen();
          }}
          isDisabled={allPrioritiesCreated}
        >
          Add
        </Button>
      </Flex>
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
                      color={"Neutral.500"}
                      fontSize={"sm"}
                      fontWeight={"medium"}
                      alignItems="center"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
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
                  Actions
                </Th>
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row, index) => (
              <Tr key={row.id} bg={index % 2 != 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
                <Td>
                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<EditIcon />}
                    onClick={() => {
                      setUpdateSLA(row.original);
                      updateModal.onOpen();
                    }}
                    variant={"outline"}
                    size={"sm"}
                    m={1}
                  />
                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<DeleteIcon />}
                    onClick={() => {
                      setDeleteSLAId(row.original.id || 0);
                      deleteModal.onOpen();
                    }}
                    variant={"outline"}
                    size={"sm"}
                    m={1}
                  />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </>
  );
};

export default SLAList;
