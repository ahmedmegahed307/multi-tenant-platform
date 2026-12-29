import { EditIcon, DeleteIcon, AddIcon } from "@chakra-ui/icons";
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
  Box,
  InputGroup,
  InputLeftElement,
  Input,
  Button,
  Badge,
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

import PaginationTable from "../../GeneralComponents/PaginationTable";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import useJobTypeStore from "../../../store/JobTypeStore";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import { ExportJobType } from "../../../interfaces/IExportInterfaces";
import IAIReport from "../../../interfaces/IAIReport";
import { EReportStatus } from "../../../enums/EReportStatus";

const columnHelper = createColumnHelper<IAIReport>();

const columns = [
  columnHelper.accessor("goal", {
    header: "Goal",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("title", {
    header: "Title",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor("description", {
    header: "Description",
    cell: (info) => info.getValue(),
  }),

  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => {
      const status = info?.getValue();

      let color = "gray";
      let background = "#E5F7F8";

      switch (status) {
        case EReportStatus.ACTIVE:
          color = "white";
          background = "#6BC497";

          break;
        case EReportStatus.PENDING:
          color = "white";
          background = "#F98358";
          break;
        case EReportStatus.REJECTED:
          color = "white";
          background = "#EC2D30";
          break;
        default:
          break;
      }
      return (
        <Badge
          variant={"subtle"}
          borderRadius={"xl"}
          textAlign={"center"}
          w={24}
          py={1.5}
          color={color}
          background={background}
        >
          {status}
        </Badge>
      );
    },
  }),
];

interface Props {
  aiReportList: IAIReport[];
  setDeleteAIReportId: (id: number) => void;
  setUpdateAIReport: (model: IAIReport) => void;

  deleteModal: any;
  updateModal: any;
  createModal: any;
}
const AIReportList = ({
  aiReportList,
  setDeleteAIReportId,
  setUpdateAIReport,
  deleteModal,
  updateModal,
  createModal,
}: Props) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2

  const table = useReactTable({
    data: aiReportList || [],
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

  const headers = ["Goal", "Title", "Description", "Status"];
  const keys = ["goal", "title", "description", "status"];
  return (
    <>
      <Flex w={"full"} direction={"row"}>
        <InputGroup width={{ base: "100%", md: "50%", lg: "30%" }} mb={2}>
          <InputLeftElement pointerEvents="none" pt={2} pl={5}>
            <MainSearchIcon />
          </InputLeftElement>
          <Input
            pl={12}
            h={"12"}
            borderRadius={"10"}
            focusBorderColor="Primary.500"
            placeholder="Enter filter"
            _placeholder={{
              color: "Neutral.500",
              opacity: "0.7",
            }}
            onChange={(e) => setFiltering(e.target.value)}
          />
        </InputGroup>
        <Spacer />

        <ExportToExcel
          data={aiReportList}
          headers={headers || []}
          keys={keys || []}
          sheetName={"AI_Report_List"}
        />

        <Button
          leftIcon={<AddIcon />}
          variant="outline"
          ml={2}
          mt={3}
          size="md"
          onClick={() => {
            createModal.onOpen();
          }}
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
                <Td display={"flex"}>
                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<EditIcon />}
                    onClick={() => {
                      setUpdateAIReport(row.original);
                      updateModal.onOpen();
                    }}
                    variant={"outline"}
                    size={"sm"}
                    mr={1}
                  />

                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<DeleteIcon />}
                    onClick={() => {
                      setDeleteAIReportId(row.original.id || 0);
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

      <PaginationTable data={aiReportList} table={table} />
    </>
  );
};

export default AIReportList;
