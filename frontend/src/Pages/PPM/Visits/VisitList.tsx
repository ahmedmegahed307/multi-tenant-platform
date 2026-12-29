import {
  Flex,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Spacer,
  Box,
  Button,
  Checkbox,
  Tooltip,
  Text,
  HStack,
  Avatar,
  InputGroup,
  InputLeftElement,
  Input,
  VStack,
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

import moment from "moment";

import { Link } from "react-router-dom";
import { IVisit } from "../../../interfaces/IVisit";
import useVisit from "../../../hooks/PPM/useVisit";
import PaginationTable from "../../GeneralComponents/PaginationTable";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import { RepeatClockIcon } from "@chakra-ui/icons";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import useGenerateVisit from "../../../hooks/PPM/useGenerateVisit";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";

const columnHelper = createColumnHelper<IVisit>();

const columns = [
  columnHelper.accessor("clientName", {
    header: "Client",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("contractRef", {
    header: "Contract Reference",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("jobId", {
    header: "Job ID",
    cell: (info) => (
      <Link to={`/jobs/${info.getValue()}`} target="_blank">
        {info.getValue()}
      </Link>
    ),
  }),

  columnHelper.accessor("jobStatus", {
    header: () => "Job Status",
    cell: (info) => <>{info.getValue()}</>,
  }),

  columnHelper.accessor("visitDate", {
    header: "Visit Date",
    cell: (info) => moment(info.getValue()).format("DD/MM/YYYY"),
  }),

  columnHelper.accessor((value) => value.engineerName, {
    header: "Engineer",
    cell: (info) => {
      return (
        <HStack spacing={1}>
          {info.getValue() != null ? <Avatar size={"sm"} bg="teal.500" /> : ""}
          <Text>{info?.getValue() ?? "-"} </Text>
        </HStack>
      );
    },
  }),

  columnHelper.accessor((value) => value.description ?? "-", {
    header: "Description",
    cell: (info) => {
      const description = info.getValue() ?? "-";
      const truncatedDescription = description.substring(0, 50);
      return (
        <Tooltip label={description} background={"gray.50"} color={"teal"}>
          <Text>
            {truncatedDescription} {description.length > 50 && "..."}
          </Text>
        </Tooltip>
      );
    },
  }),
];

const VisitList = () => {
  const { data: visits, isLoading, isError } = useVisit(true);

  const [selectedVisitIds, setSelectedVisitIds] = useState<number[]>([]);
  const [isSelectedUpdated, setIsSelectedUpdated] = useState(false);

  const handleCheckboxChange = (VisitId: number) => {
    if (selectedVisitIds.includes(VisitId)) {
      setSelectedVisitIds(selectedVisitIds.filter((id) => id !== VisitId));
    } else {
      setSelectedVisitIds([...selectedVisitIds, VisitId]);
    }
    setIsSelectedUpdated(true);
  };

  const generateVisitQuery = useGenerateVisit();
  const handleGenerateVisitClick = () => {
    if (isSelectedUpdated) {
      generateVisitQuery.mutateAsync(selectedVisitIds);
      setIsSelectedUpdated(false);
      setSelectedVisitIds([]);
    }
  };
  const [sorting, setSorting] = useState<SortingState>([]);

  const [filtering, setFiltering] = useState<string>("");

  const table = useReactTable({
    data: visits || [],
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

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  const headers = [
    "Client",
    "Contract Reference",
    "Job ID",
    "Job Status",
    "Visit Date",
    "Engineer",
    "Description",
  ];

  const keys = [
    "clientName",
    "contractRef",
    "jobExternalId",
    "jobStatus",
    "visitDate",
    "engineerName",
    "description",
  ];
  return (
    <>
      <HStack w={"full"}>
        <InputGroup width={{ base: "100%", md: "50%", lg: "30%" }} mb={2}>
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
        <VStack align="flex-end">
          <HStack>
            <ExportToExcel
              data={visits || []}
              headers={headers || []}
              keys={keys || []}
              sheetName={"Visits_List"}
            />

            <Button
              onClick={handleGenerateVisitClick}
              variant="outline"
              size="md"
              leftIcon={<RepeatClockIcon />}
            >
              Generate Visit
            </Button>
          </HStack>
          <HStack pr={1}>
            <Text color={"yellow.500"}>
              Table shows visits for the past and next 2 weeks
            </Text>
          </HStack>
        </VStack>
      </HStack>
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

                      <Box color={"#1396ab"} fontSize={"md"} ml={1}>
                        <IconSortArrow />
                      </Box>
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
              <Tr key={row.id} bg={index % 2 !== 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}
                {!row.original.jobId ? (
                  <Td key={row.id}>
                    <Checkbox
                      colorScheme="Primary"
                      ml={8}
                      mt={5}
                      isChecked={selectedVisitIds.includes(
                        parseInt(row.original.id)
                      )}
                      onChange={() =>
                        handleCheckboxChange(parseInt(row.original.id))
                      }
                    ></Checkbox>
                  </Td>
                ) : (
                  <Td></Td>
                )}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
      <PaginationTable data={visits} table={table} />
    </>
  );
};

export default VisitList;
