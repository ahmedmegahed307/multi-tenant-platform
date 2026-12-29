import { AddIcon } from "@chakra-ui/icons";
import {
  Flex,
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
import { useMemo, useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import PaginationTable from "../../GeneralComponents/PaginationTable";
import { IMaintenanceSheet } from "../../../interfaces/IMaintenanceSheet";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";

const columnHelper = createColumnHelper<any>();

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
  columnHelper.accessor("mandatoryText", {
    header: "Mandatory",
    cell: (info) => info.getValue(),
  }),
  // columnHelper.accessor("isMandatory", {
  //   header: "Mandatory",
  //   cell: (info) => (info.getValue() === true ? "Yes" : "No"),
  // }),
];

interface MaintenanceSheetProps {
  maintenanceSheetList: IMaintenanceSheet[];
  setDeleteMaintenanceSheetId: (id: number) => void;
  createModal: any;
  deleteModal: any;
  updateModal: any;
}
const MaintenanceSheetList = ({
  maintenanceSheetList,
  setDeleteMaintenanceSheetId,
  createModal,
  deleteModal,
  updateModal,
}: MaintenanceSheetProps) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2
  const transformedData = useMemo(
    () =>
      maintenanceSheetList.map((item) => ({
        ...item,
        mandatoryText: item.isMandatory ? "Yes" : "No",
      })),
    [maintenanceSheetList]
  );

  const table = useReactTable({
    data: transformedData || [],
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
  const headers = ["Name", "Description", "Visible On", "Mandatory"];
  const keys = ["name", "description", "visibleOn", "isMandatory"];
  const navigate = useNavigate();
  return (
    <>
      <Flex w={"full"} direction={"row"}>
        <InputGroup width={{ base: "100%", md: "50%", lg: "30%" }} mb={4}>
          <InputLeftElement pointerEvents="none" pt={2} pl={5}>
            <MainSearchIcon />
          </InputLeftElement>
          <Input
            // bg={"white"}
            pl={12}
            h={"12"}
            borderRadius={"10"}
            // border={"none"}
            focusBorderColor="Primary.500"
            // borderWidth={0}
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
          data={maintenanceSheetList || []}
          headers={headers || []}
          keys={keys || []}
          sheetName={"MaintenanceSheet_List"}
        />
        <Button
          leftIcon={<AddIcon />}
          m={2}
          variant="outline"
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
              <Tr
                key={row.id}
                bg={row.index % 2 !== 0 ? "#FAFAFA" : "white"}
                style={{ cursor: "pointer" }}
                _hover={{
                  color: "#4B4B4B",
                  textDecoration: "none",
                  background: "Neutral.200",
                }}
              >
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    <Link
                      to={`/globalSettings/maintenanceSheet/${row.original.id}`}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </Link>
                  </Td>
                ))}
                <Td display={"flex"}>
                  <Link
                    to={`/globalSettings/maintenanceSheet/${row.original.id}`}
                  >
                    <Button size={"sm"} variant={"outline"}>
                      Edit
                    </Button>
                  </Link>

                  <Button
                    onClick={() => {
                      navigate(
                        `/globalSettings/maintenanceSheet/${row.original.id}/preview`
                      );
                    }}
                    size={"sm"}
                    variant={"outline"}
                    mx={2}
                  >
                    Preview
                  </Button>
                  <Button
                    size={"sm"}
                    variant={"outline"}
                    onClick={() => {
                      setDeleteMaintenanceSheetId(row.original.id || 0);
                      deleteModal.onOpen();
                    }}
                  >
                    Archive
                  </Button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>

      <PaginationTable data={maintenanceSheetList} table={table} />
    </>
  );
};

export default MaintenanceSheetList;
