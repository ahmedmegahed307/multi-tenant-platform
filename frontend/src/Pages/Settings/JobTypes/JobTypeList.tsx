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
import { useEffect, useMemo, useState } from "react";

import { NavLink } from "react-router-dom";

import PaginationTable from "../../GeneralComponents/PaginationTable";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import { IJobType } from "../../../interfaces/IJobType";
import useJobTypeStore from "../../../store/JobTypeStore";
import MainSearchIcon from "../../../assets/icons/shared/MainSearchIcon";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import { ExportJobType } from "../../../interfaces/IExportInterfaces";

const columnHelper = createColumnHelper<any>();

const columns = [
  columnHelper.accessor("name", {
    header: "Name",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("associatedSubtypesText", {
    header: "Associated SubTypes",
    cell: (info) => info.getValue(),
  }),
  // {
  //   header: "Associated SubTypes",
  //   cell: (info: any) => {
  //     const jobType = info.row.original;
  //     const activeSubTypes = jobType.jobSubTypes.filter(
  //       (subType: any) => subType.isActive
  //     );

  //     const subTypeNames = activeSubTypes?.map((subType: any) => subType.name);

  //     return subTypeNames.join(" , ");
  //   },
  // },
];

interface JobTypeListProps {
  jobTypeList: IJobType[];
  setDeleteJobTypeId: (id: number) => void;
  deleteModal: any;
  updateModal: any;
  createModal: any;
}
const JobTypeList = ({
  jobTypeList,
  setDeleteJobTypeId,
  deleteModal,
  updateModal,
  createModal,
}: JobTypeListProps) => {
  const { setUpdateJobType, setUpdateJobTypeInput } = useJobTypeStore();

  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2
  const transformedData = useMemo(() => {
    return jobTypeList.map((jobType) => ({
      ...jobType,
      associatedSubtypesText: jobType.jobSubTypes
        .filter((subType) => subType.isActive)
        .map((subType) => subType.name)
        .join(", "),
    }));
  }, [jobTypeList]);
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

  const [dataToExport, setDataToExport] = useState<ExportJobType[]>([]);

  useEffect(() => {
    const items: ExportJobType[] = [];

    if (jobTypeList) {
      jobTypeList.forEach((element: any) => {
        const types: ExportJobType = {
          name: element.name,
          associatedSubtypes: element.jobSubTypes
            .map((subType: any) => subType.name)
            .join(","),
        };

        items.push(types);
      });
    }

    setDataToExport(() => items);
  }, [jobTypeList]);
  const headers = ["Name", "Associated Subtypes"];
  const keys = ["name", "associatedSubtypes"];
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
          data={dataToExport || []}
          headers={headers}
          keys={keys}
          sheetName="JobTypes_List"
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
                    setUpdateJobType(row?.original?.id ?? 0),
                      setUpdateJobTypeInput(row?.original),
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
                    setDeleteJobTypeId(row.original.id || 0);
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

      <Spacer></Spacer>
      <PaginationTable data={jobTypeList} table={table} />
    </>
  );
};

export default JobTypeList;
