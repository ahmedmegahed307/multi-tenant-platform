//do simple element that accept clientsites list

import { DeleteIcon } from "@chakra-ui/icons";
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
  HStack,
  Menu,
  MenuButton,
  MenuList,
  Text,
  MenuItem,
  InputGroup,
  InputLeftElement,
  Input,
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

import { Link, useNavigate } from "react-router-dom";

import {
  FaBuilding,
  FaCity,
  FaEllipsisH,
  FaEllipsisV,
  FaHandHoldingUsd,
  FaMapMarkerAlt,
  FaSitemap,
  FaUsers,
} from "react-icons/fa";
import MainSearchIcon from "../../../../../assets/icons/shared/MainSearchIcon";
import { IconSortArrow } from "../../../../../assets/icons/shared/IconSortArrow";
import PaginationTable from "../../../../GeneralComponents/PaginationTable";

const columnHelper = createColumnHelper<any>();

const columns = [
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("code", {
    header: "Code",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor((value) => value.primaryContactEmail ?? "-", {
    header: "Primary  Email",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor((value) => value.primaryContactPhone ?? "-", {
    header: "Primary  Phone",

    cell: (info) => {
      return info.getValue();
    },
  }),
];

interface Props {
  clientSites: any[];
}
const ClientSitesList = ({ clientSites }: Props) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [filtering, setFiltering] = useState<string>("");

  const table = useReactTable({
    data: clientSites || [],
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
  const navigate = useNavigate();
  return (
    <>
      <Flex w={"full"} direction={"row"}>
        <InputGroup width={{ base: "100%", md: "50%", lg: "30%" }} mb={4}>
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
      </Flex>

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

                    <Box color={"#1396ab"} fontSize={"md"} ml={1}>
                      <IconSortArrow />
                    </Box>
                  </Flex>
                </Th>
              ))}
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map((row, index) => (
            <Tr
              key={row.id}
              bg={index % 2 != 0 ? "Neutral.100" : "white"}
              style={{ cursor: "pointer" }}
              _hover={{
                color: "#4B4B4B",
                textDecoration: "none",
                background: "Neutral.200",
              }}
            >
              {row.getVisibleCells().map((cell) => (
                <Td
                  key={cell.id}
                  onClick={() =>
                    window.open(
                      `/globalSettings/clients/${row.original.id}`,
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Td>
              ))}
            </Tr>
          ))}
        </Tbody>
      </Table>

      <Spacer></Spacer>
      <PaginationTable data={clientSites} table={table} />
    </>
  );
};

export default ClientSitesList;
