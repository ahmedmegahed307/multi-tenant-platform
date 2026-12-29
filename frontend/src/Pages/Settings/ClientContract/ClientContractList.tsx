import { AddIcon, DeleteIcon, EditIcon } from "@chakra-ui/icons";
import {
  Badge,
  Box,
  Button,
  Flex,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Link as ChakraLink,
  Select,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tooltip,
  Tr,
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
import { NavLink } from "react-router-dom";
import { FaPowerOff } from "react-icons/fa";

import { IClientContract } from "../../../interfaces/IClientContract";
import PaginationTable from "../../GeneralComponents/PaginationTable";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";

const formatDate = (value?: string | null, emptyValue = "-") => {
  if (!value) return emptyValue;

  const [year, month, day] = value.substring(0, 10).split("-");

  return `${day}/${month}/${year}`;
};

const columnHelper = createColumnHelper<IClientContract>();

const columns = [
  columnHelper.accessor("contractRef", {
    header: "Contract Ref",
    cell: (info) => (
      <ChakraLink
        as={NavLink}
        to={`/globalSettings/clientContracts/${info.row.original.id}`}
        color="Primary.700"
        fontWeight="medium"
        _hover={{
          textDecoration: "underline",
        }}
      >
        {info.getValue()}
      </ChakraLink>
    ),
  }),

  columnHelper.accessor("clientName", {
    header: "Client",
    cell: (info) => info.getValue() || "-",
  }),

  columnHelper.accessor("description", {
    header: "Description",
    cell: (info) => (
      <Text whiteSpace="normal" minW="120px" maxW="250px">
        {info.getValue() || "-"}
      </Text>
    ),
  }),

  columnHelper.accessor("poNumber", {
    header: "PO Number",
    cell: (info) => info.getValue() || "-",
  }),

  columnHelper.accessor("startDate", {
    header: "Start Date",
    cell: (info) => formatDate(info.getValue()),
  }),

  columnHelper.accessor("expiryDate", {
    header: "Expiry Date",
    cell: (info) => formatDate(info.getValue(), "No expiry"),
  }),

  columnHelper.accessor("isActive", {
    header: "Status",
    cell: (info) => (
      <Badge
        colorScheme={info.getValue() ? "green" : "gray"}
        textTransform="none"
        px={2}
        py={1}
        borderRadius="md"
      >
        {info.getValue() ? "Active" : "Inactive"}
      </Badge>
    ),
  }),
];

interface ClientContractListProps {
  clientContractList: IClientContract[];

  onCreate: () => void;

  onUpdate: (contract: IClientContract) => void;

  onDelete: (contract: IClientContract) => void;

  onStatusChange: (contract: IClientContract) => void;
}

const ClientContractList = ({
  clientContractList,
  onCreate,
  onUpdate,
  onDelete,
  onStatusChange,
}: ClientContractListProps) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const [filtering, setFiltering] = useState("");

  const [statusFilter, setStatusFilter] = useState("all");

  const filteredData = useMemo(() => {
    if (statusFilter === "active") {
      return clientContractList.filter((contract) => contract.isActive);
    }

    if (statusFilter === "inactive") {
      return clientContractList.filter((contract) => !contract.isActive);
    }

    return clientContractList;
  }, [clientContractList, statusFilter]);

  const table = useReactTable({
    data: filteredData,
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

  const dataToExport = table
    .getSortedRowModel()
    .rows.map(({ original: contract }) => ({
      contractRef: contract.contractRef,
      clientName: contract.clientName || "",
      description: contract.description || "",
      poNumber: contract.poNumber || "",
      startDate: formatDate(contract.startDate),
      expiryDate: formatDate(contract.expiryDate, "No expiry"),
      status: contract.isActive ? "Active" : "Inactive",
    }));

  const headers = [
    "Contract Reference",
    "Client",
    "Description",
    "PO Number",
    "Start Date",
    "Expiry Date",
    "Status",
  ];

  const keys = [
    "contractRef",
    "clientName",
    "description",
    "poNumber",
    "startDate",
    "expiryDate",
    "status",
  ];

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

        <Select
          w={{
            base: "100%",
            md: "160px",
          }}
          h="12"
          borderRadius="10"
          focusBorderColor="Primary.500"
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All Statuses</option>

          <option value="active">Active</option>

          <option value="inactive">Inactive</option>
        </Select>

        <HStack ml="auto">
          <ExportToExcel
            data={dataToExport}
            headers={headers}
            keys={keys}
            sheetName="ClientContracts_List"
          />

          <Button
            leftIcon={<AddIcon />}
            variant="outline"
            size="md"
            onClick={onCreate}
          >
            Add
          </Button>
        </HStack>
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
                    cursor="pointer"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <Flex
                      color="Neutral.500"
                      fontSize="sm"
                      fontWeight="medium"
                      alignItems="center"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}

                      <Box color="#1396ab" fontSize="md" ml={1}>
                        <IconSortArrow />
                      </Box>
                    </Flex>
                  </Th>
                ))}

                <Th color="Neutral.500" fontSize="sm" fontWeight="medium">
                  Actions
                </Th>
              </Tr>
            ))}
          </Thead>

          <Tbody>
            {table.getRowModel().rows.map((row, index) => {
              const contract = row.original;

              return (
                <Tr key={row.id} bg={index % 2 !== 0 ? "Neutral.100" : "white"}>
                  {row.getVisibleCells().map((cell) => (
                    <Td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </Td>
                  ))}

                  <Td>
                    <HStack spacing={1}>
                      <Tooltip label="Update">
                        <IconButton
                          aria-label="Update contract"
                          icon={<EditIcon />}
                          variant="outline"
                          size="sm"
                          onClick={() => onUpdate(contract)}
                        />
                      </Tooltip>

                      <Tooltip
                        label={contract.isActive ? "Deactivate" : "Activate"}
                      >
                        <IconButton
                          aria-label={
                            contract.isActive
                              ? "Deactivate contract"
                              : "Activate contract"
                          }
                          icon={<FaPowerOff />}
                          color={contract.isActive ? "green.500" : "gray.500"}
                          variant="outline"
                          size="sm"
                          onClick={() => onStatusChange(contract)}
                        />
                      </Tooltip>

                      <Tooltip label="Delete">
                        <IconButton
                          aria-label="Delete contract"
                          icon={<DeleteIcon />}
                          variant="outline"
                          size="sm"
                          onClick={() => onDelete(contract)}
                        />
                      </Tooltip>
                    </HStack>
                  </Td>
                </Tr>
              );
            })}

            {table.getRowModel().rows.length === 0 && (
              <Tr>
                <Td
                  colSpan={columns.length + 1}
                  textAlign="center"
                  py={10}
                  color="gray.500"
                >
                  No Client Contracts found.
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
};

export default ClientContractList;
