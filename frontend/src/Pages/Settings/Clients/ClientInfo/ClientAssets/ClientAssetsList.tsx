import { DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Card,
  Flex,
  IconButton,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Text,
  Tr,
  Box,
  TableContainer,
  Tooltip,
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

import PaginationTable from "../../../../GeneralComponents/PaginationTable";
import { IconSortArrow } from "../../../../../assets/icons/shared/IconSortArrow";
import { IAsset } from "../../../../../interfaces/IAsset";

const columnHelper = createColumnHelper<IAsset>();

const columns = [
  columnHelper.accessor("serialNo", {
    header: "Serial No",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("tagNo", {
    header: " Tag No",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("assetTypeName", {
    header: "Asset Type",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor((value) => value.description ?? "-", {
    header: "Description",
    cell: (info) => {
      const description = info.getValue() ?? "-";
      const truncatedDescription = description.substring(0, 25);
      return (
        <Tooltip label={description} background={"gray.50"} color={"teal"}>
          <Text>
            {truncatedDescription} {description.length > 25 && "..."}
          </Text>
        </Tooltip>
      );
    },
  }),

  columnHelper.accessor((value) => value.location ?? "-", {
    header: "Location",
    cell: (info) => {
      const location = info.getValue() ?? "-";
      const truncatedLocation = location.substring(0, 25);
      return (
        <Tooltip label={location} background={"gray.50"} color={"teal"}>
          <Text>
            {truncatedLocation} {location.length > 25 && "..."}
          </Text>
        </Tooltip>
      );
    },
  }),
  columnHelper.accessor((value) => value.areaServing ?? "-", {
    header: "Area Serving",
    cell: (info) => {
      const areaServing = info.getValue() ?? "-";
      const truncatedAreaServing = areaServing.substring(0, 25);
      return (
        <Tooltip label={areaServing} background={"gray.50"} color={"teal"}>
          <Text>
            {truncatedAreaServing} {areaServing.length > 25 && "..."}
          </Text>
        </Tooltip>
      );
    },
  }),
];
interface contactListProps {
  data: IAsset[];
  setDeleteAssetId: (id: number) => void;
  setEditAsset: (asset: IAsset) => void;
  deleteModal: any;
  editModal: any;
  isPortalAccess?: boolean;
}

const ClientAssetsList = ({
  data,
  setDeleteAssetId,
  setEditAsset,
  deleteModal,
  editModal,
  isPortalAccess,
}: contactListProps) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2
  const table = useReactTable({
    data,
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
                {!isPortalAccess && (
                  <Th
                    color={"Neutral.500"}
                    fontSize={"sm"}
                    fontWeight={"medium"}
                    alignItems="center"
                  >
                    Actions
                  </Th>
                )}
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row, index) => (
              <Tr key={row.id} bg={index % 2 != 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <>
                    <Td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </Td>
                  </>
                ))}
                {!isPortalAccess && (
                  <Td>
                    <IconButton
                      icon={<EditIcon />}
                      aria-label="Search database"
                      w={"auto"}
                      alignItems={"center"}
                      variant={"outline"}
                      size={"sm"}
                      m={1}
                      onClick={() => {
                        setEditAsset(row.original);
                        editModal.onOpen();
                      }}
                    />
                    <IconButton
                      aria-label="Search database"
                      w={"auto"}
                      icon={<DeleteIcon />}
                      onClick={() => {
                        setDeleteAssetId(row.original.id);
                        deleteModal.onOpen();
                      }}
                      variant={"outline"}
                      size={"sm"}
                      m={1}
                    />
                  </Td>
                )}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>

      <PaginationTable data={data} table={table} />
    </>
  );
};

export default ClientAssetsList;
