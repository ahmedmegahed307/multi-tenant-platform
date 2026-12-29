import { EditIcon, DeleteIcon } from "@chakra-ui/icons";
import {
  Flex,
  IconButton,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Text,
  HStack,
  Tooltip,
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

import { NavLink } from "react-router-dom";
import PaginationTable from "../../../../GeneralComponents/PaginationTable";
import { IJobIssue } from "../../../../../interfaces/IJobIssue";

const columnHelper = createColumnHelper<IJobIssue>();

const columns = [
  columnHelper.accessor(
    (value) =>
      value.jobSessionId === undefined ||
      value.jobSessionId === null ||
      value.jobSessionId === 0
        ? "-"
        : value.jobSessionId,
    {
      header: "Session Id",
      cell: (info) => info.getValue(),
    },
  ),

  columnHelper.accessor((value) => value.assignedEng?.fullName ?? "-", {
    header: "Engineer",
    cell: (info) => {
      return info.getValue();
    },
  }),

  columnHelper.accessor(
    (issue) => {
      // New multiple-asset relationship.
      if (issue.assetIds != null) {
        if (issue.assetIds.length === 0) {
          return "None";
        }

        return issue.assetIds
          .map((assetId) => {
            const asset =
              issue.assets?.find((a) => a.id === assetId) ??
              (issue.asset?.id === assetId ? issue.asset : undefined);

            if (!asset) {
              return `Asset #${assetId}`;
            }

            return `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`;
          })
          .join("\n");
      }

      // Support asset details when AssetIds is not supplied.
      if (issue.assets?.length) {
        return issue.assets
          .map(
            (asset) =>
              `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`,
          )
          .join("\n");
      }

      // Temporary backward compatibility.
      if (issue.asset) {
        return `${issue.asset.assetTypeName ?? "Asset"} || ${
          issue.asset.tagNo || "-"
        }`;
      }

      if (issue.assetId && issue.assetId > 0) {
        return `Asset #${issue.assetId}`;
      }

      return "None";
    },
    {
      id: "assets",
      header: "Assets",
      cell: (info) => {
        return <Text whiteSpace="pre-line">{info.getValue()}</Text>;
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

  columnHelper.accessor("jobIssuePriority", {
    header: " Priority",

    cell: (info) => info.getValue(),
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
];

interface IssueTableProps {
  issues: IJobIssue[];
  setDeleteIssueId: (id: number) => void;
  deleteModal: any;
  setUpdateIssue: (model: IJobIssue) => void;
  updateModal: any;
}

const IssueList = ({
  issues,
  setDeleteIssueId,
  deleteModal,
  setUpdateIssue,
  updateModal,
}: IssueTableProps) => {
  const [sorting, setSorting] = useState<SortingState>([]); // 1

  const [filtering, setFiltering] = useState<string>(""); //2

  const table = useReactTable({
    data: issues,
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
                      fontSize={"md"}
                      fontWeight={"medium"}
                      alignItems="center"
                      textTransform={"capitalize"}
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
                  fontSize={"md"}
                  fontWeight={"medium"}
                  alignItems="center"
                  textTransform={"capitalize"}
                >
                  <Flex
                    color={"Neutral.500"}
                    fontSize={"md"}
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
            {table.getRowModel().rows.map((row, index) => (
              <Tr key={row.id} bg={index % 2 != 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id} px={4}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Td>
                ))}

                <Td>
                  <HStack spacing={0}>
                    <IconButton
                      aria-label="Search database"
                      as={NavLink}
                      icon={<EditIcon />}
                      variant={"outline"}
                      onClick={() => {
                        setUpdateIssue(row.original);
                        updateModal.onOpen();
                      }}
                      size={"sm"}
                      m={1}
                    />

                    <IconButton
                      aria-label="Search database"
                      as={NavLink}
                      icon={<DeleteIcon />}
                      onClick={() => {
                        setDeleteIssueId(row.original.id || 0);
                        deleteModal.onOpen();
                      }}
                      variant={"outline"}
                      size={"sm"}
                    />
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>

      <PaginationTable data={issues} table={table} />
    </>
  );
};

export default IssueList;
