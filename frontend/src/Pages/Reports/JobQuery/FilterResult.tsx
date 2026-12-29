import {
  Flex,
  Text,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tooltip,
  Tr,
  Spacer,
  InputGroup,
  InputLeftElement,
  Input,
  Box,
  Button,
  TableContainer,
} from "@chakra-ui/react";
import moment from "moment";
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

import { BsSearch } from "react-icons/bs";
import { IconFlag } from "../../../assets/icons/jobs/IconFlag";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import PaginationTable from "../../GeneralComponents/PaginationTable";
import { JobQueryResponse } from "../../../interfaces/IJobQueryResponse";
import { ExportJob } from "../../../interfaces/IExportInterfaces";
import { Link, useNavigate } from "react-router-dom";
import { formatDateToIrishDate } from "../../../utilities/formatDateToIrishDate";

const columnHelper = createColumnHelper<JobQueryResponse>();

const columns = [
  columnHelper.accessor("jobExternalId", {
    cell: (info) => <Text>{info.getValue() ?? ""}</Text>,
    header: () => "ID",
  }),
  columnHelper.accessor("priorityName", {
    header: "Priority",

    cell: (info) => {
      return info.getValue() != null ? (
        <>
          {" "}
          <Button
            variant={"link"}
            color={
              info.getValue() == "Low"
                ? "Info.500"
                : info.getValue() == "High"
                  ? "Error.500"
                  : info.getValue() == "None"
                    ? "gray"
                    : "Success.500"
            }
            leftIcon={<IconFlag />}
            aria-label={"sdd"}
          >
            {" "}
            <Text color={"gray"}>{info.getValue()}</Text>{" "}
          </Button>{" "}
        </>
      ) : (
        "-"
      );
    },
  }),
  columnHelper.accessor((value) => value.jobTypeName ?? "-", {
    header: "Type",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor((value) => value.jobSubTypeName ?? "-", {
    header: "Subtype",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor((value) => value?.clientName ?? "-", {
    header: "Client",

    cell: (info) => {
      return info.getValue();
    },
  }),

  columnHelper.accessor((value) => value?.customerPO ?? "-", {
    header: "Customer Reference/PO",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor(
    (value) => {
      const address1 = value.addressLine1 ?? "";
      const address2 = value.addressLine2 ?? "";
      const address = address1 + (address2 ? ", " + address2 : "");
      return address || "-";
    },
    {
      header: "Address",
      cell: (info) => {
        const fullAddress = info.getValue() || "-";
        const truncatedAddress = fullAddress.substring(0, 25);

        return (
          <Tooltip label={fullAddress} background={"gray.50"} color={"teal"}>
            <Text>
              {truncatedAddress} {fullAddress.length > 25 && "..."}
            </Text>
          </Tooltip>
        );
      },
    },
  ),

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

  columnHelper.accessor((value) => value.resolution ?? "-", {
    header: "Resolution",
    cell: (info) => {
      const resolution = info.getValue() ?? "-";
      const truncatedResolution = resolution.substring(0, 50);
      return (
        <Tooltip label={resolution} background={"gray.50"} color={"teal"}>
          <Text>
            {truncatedResolution} {resolution.length > 50 && "..."}
          </Text>
        </Tooltip>
      );
    },
  }),

  columnHelper.accessor("totalTravelTime", {
    header: "Total Travel Time (Hours)",
    cell: (info) => (info.getValue() ?? 0).toFixed(2),
  }),

  columnHelper.accessor("totalWorkTime", {
    header: "Total Work Time (Hours)",
    cell: (info) => (info.getValue() ?? 0).toFixed(2),
  }),
  columnHelper.accessor(
    (value) => {
      if (!value.scheduleDateEnd) return "-";

      const date = moment(value.scheduleDateEnd);

      return date.isValid()
        ? formatDateToIrishDate(value.scheduleDateEnd.toString())
        : "-";
    },
    {
      header: "Scheduled Date",
      cell: (info) => info.getValue() ?? "-",
    },
  ),
  columnHelper.accessor(
    (value) => {
      if (!value.jobDate) return "-";

      const date = moment(value.jobDate);

      return date.isValid()
        ? formatDateToIrishDate(value.jobDate.toString())
        : "-";
    },
    {
      header: "Job Date",
      cell: (info) => info.getValue() ?? "-",
    },
  ),
];

interface Props {
  filterResult: any[];
}

const FilterResult = ({ filterResult }: Props) => {
  //export to excel
  const [exportedData, setExportedData] = useState<ExportJob[]>();

  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState(""); //2
  const table = useReactTable({
    data: filterResult || [],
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

  const headers = [
    "ID",
    "Priority",
    "Type",
    "Subtype",
    "Client",
    "Customer Reference/PO",
    "Address",
    "Description",
    "Resolution",
    "Total Travel Time (Hours)",
    "Total Work Time (Hours)",
    "Schedule Date",
    "Job Date",
  ];
  const keys = [
    "externalId",
    "priority",
    "type",
    "subtype",
    "client",
    "customerPO",
    "address",
    "description",
    "resolution",
    "totalTravelTime",
    "totalWorkTime",
    "scheduleDate",
    "jobDate",
  ];

  useEffect(() => {
    if (filterResult) {
      const allDataToExport: ExportJob[] = [];
      filterResult.forEach((item: any) => {
        allDataToExport.push({
          externalId: item.jobExternalId,
          client: item?.clientName,
          customerPO: item?.customerPO,
          address: `${item?.addressLine1}, ${item?.addressLine2}`,
          type: item?.jobTypeName,
          subtype: item?.jobSubTypeName,
          assignee: `${item?.engineer?.firstName} ${item?.engineer?.lastName}`,
          status: item?.jobStatus?.status,
          priority: item?.priorityName,
          description: item.description,
          totalTravelTime: item?.totalTravelTime,
          totalWorkTime: item?.totalWorkTime,
          resolution: item?.resolution,
          scheduleDate: item?.scheduleDateEnd
            ? moment(item.scheduleDateEnd).isValid()
              ? moment(item.scheduleDateEnd).toString()
              : "-"
            : "-",

          jobDate: item?.jobDate
            ? moment(item.jobDate).isValid()
              ? moment(item.jobDate).toString()
              : "-"
            : "-",
        });
      });
      setExportedData(() => allDataToExport);
    }
  }, [filterResult]);
  const navigate = useNavigate();

  return (
    <>
      <Flex w={"full"} direction={"row"}>
        <InputGroup width={{ base: "100%", md: "50%", lg: "30%" }} m={5}>
          <InputLeftElement pointerEvents="none">
            <BsSearch />
          </InputLeftElement>
          <Input
            borderRadius={"xl"}
            placeholder="Enter filter"
            onChange={(e) => setFiltering(e.target.value)}
          />
        </InputGroup>
        <Spacer />

        <ExportToExcel
          data={exportedData || []}
          headers={headers || []}
          keys={keys || []}
          sheetName={"Filter_Results"}
        />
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
                    <Link to={`/jobs/${row.original.jobId}`} target="_blank">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </Link>
                  </Td>
                ))}
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
      <Spacer></Spacer>
      <PaginationTable data={filterResult ?? []} table={table} />
    </>
  );
};

export default FilterResult;
