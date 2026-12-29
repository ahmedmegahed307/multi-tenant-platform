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
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import PaginationTable from "../../GeneralComponents/PaginationTable";
import { ITimeSheet } from "../../../interfaces/IExportInterfaces";
import { ITimeSheetResponse } from "../../../interfaces/ITimeSheetResponse";
import { formatDateToIrishDate } from "../../../utilities/formatDateToIrishDate";

const columnHelper = createColumnHelper<ITimeSheetResponse>();

const columns = [
  columnHelper.accessor((value) => value?.engineerName ?? "-", {
    header: "Engineer",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor("jobId", {
    cell: (info) => <Text>{info.getValue() ?? ""}</Text>,
    header: () => "Job Id",
  }),
  columnHelper.accessor(
    (value) => {
      if (!value.travelStart) {
        return "-";
      }

      const travelStartDate = moment(value.travelStart);
      const formattedDate = travelStartDate.isValid()
        ? formatDateToIrishDate(travelStartDate.toString())
        : "-";

      return formattedDate;
    },
    {
      header: "Travel Start",
      cell: (info) => {
        return info.getValue() ?? "-";
      },
    },
  ),
  columnHelper.accessor(
    (value) => {
      if (!value.travelEnd) {
        return "-";
      }

      const travelEndDate = moment(value.travelEnd);
      const formattedDate = travelEndDate.isValid()
        ? formatDateToIrishDate(travelEndDate.toString())
        : "-";

      return formattedDate;
    },
    {
      header: "Travel End",
      cell: (info) => {
        return info.getValue() ?? "-";
      },
    },
  ),
  columnHelper.accessor(
    (value) => {
      if (!value.workStart) {
        return "-";
      }
      const workStartDate = moment(value.workStart);
      const formattedDate = workStartDate.isValid()
        ? formatDateToIrishDate(workStartDate.toString())
        : "-";
      return formattedDate;
    },
    {
      header: "Work Start",
      cell: (info) => {
        return info.getValue() ?? "-";
      },
    },
  ),
  columnHelper.accessor(
    (value) => {
      if (!value.workEnd) {
        return "-";
      }
      const workEndDate = moment(value.workEnd);
      const formattedDate = workEndDate.isValid()
        ? formatDateToIrishDate(workEndDate.toString())
        : "-";
      return formattedDate;
    },
    {
      header: "Work End",
      cell: (info) => {
        return info.getValue() ?? "-";
      },
    },
  ),
  columnHelper.accessor(
    (value) => {
      if (!value.workStart || !value.workEnd || !value.totalWorkTime) {
        return null;
      }

      return moment.duration(value.totalWorkTime).asHours();
    },
    {
      id: "totalWorkTime",
      header: "Total Work Time (Hours)",
      cell: (info) => {
        const hours = info.getValue();
        return hours != null ? hours.toFixed(2) : "-";
      },
    },
  ),

  columnHelper.accessor((value) => value.jobTypeName ?? "-", {
    header: "Job Type",

    cell: (info) => {
      return info.getValue();
    },
  }),
  columnHelper.accessor((value) => value.jobSubTypeName ?? "-", {
    header: "Job Subtype",

    cell: (info) => {
      return info.getValue();
    },
  }),

  columnHelper.accessor((value) => value?.issuesDescription ?? "-", {
    header: "Issue",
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
interface Props {
  filterResult: any;
}

const FilterResult = ({ filterResult }: Props) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1
  const [dataToExport, setDataToExport] = useState<ITimeSheet[]>([]);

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

  useEffect(() => {
    if (!filterResult) {
      setDataToExport([]);
      return;
    }

    const formatDate = (date?: string | null) => {
      if (!date || !moment(date).isValid()) {
        return "-";
      }

      return formatDateToIrishDate(date.toString());
    };

    const items: ITimeSheet[] = filterResult.map(
      (element: ITimeSheetResponse) => ({
        engineer: element.engineerName ?? "-",
        jobId: element.jobId,
        travelStart: formatDate(element.travelStart),
        travelEnd: formatDate(element.travelEnd),
        workStart: formatDate(element.workStart),
        workEnd: formatDate(element.workEnd),
        totalWorkTime:
          element.workStart && element.workEnd && element.totalWorkTime
            ? Number(
                moment.duration(element.totalWorkTime).asHours().toFixed(2),
              )
            : 0,
        jobSubType: element.jobSubTypeName ?? "-",
        jobType: element.jobTypeName ?? "-",
        issue: element.issuesDescription ?? "-",
      }),
    );

    setDataToExport(items);
  }, [filterResult]);

  const headers = [
    "Engineer",
    "Job Id",
    "Travel Start",
    "Travel End",
    "Work Start",
    "Work End",
    "Total Work Time (Hours)",
    "Job Type",
    "Job Subtype",
    "Issue",
  ];
  const keys = [
    "engineer",
    "jobId",
    "travelStart",
    "travelEnd",
    "workStart",
    "workEnd",
    "totalWorkTime",
    "jobType",
    "jobSubType",
    "issue",
  ];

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
          data={dataToExport || []}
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
                      textTransform={"capitalize"}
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
              <Tr key={row.id} bg={index % 2 != 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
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
