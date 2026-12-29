import { RepeatIcon } from "@chakra-ui/icons";
import {
  Flex,
  IconButton,
  Table,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
  Box,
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

import { Link, NavLink } from "react-router-dom";
import PaginationTable from "../../GeneralComponents/PaginationTable";
import { IconSortArrow } from "../../../assets/icons/shared/IconSortArrow";
import { IUser } from "../../../interfaces/IUser";

const columnHelper = createColumnHelper<IUser>();

const columns = [
  columnHelper.accessor("firstName", {
    header: "First Name",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("lastName", {
    header: "Last Name",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("email", {
    header: "Email",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("phone", {
    header: "Phone Number",

    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("userRoleId", {
    header: "Role",

    cell: (info) =>
      info.getValue() === 1
        ? "Admin"
        : info.getValue() === 5
          ? "Engineer"
          : "Dispatcher",
  }),
];
interface InactiveUsersListProps {
  data: IUser[];
  setRestoreUserId: (id: number) => void;
  restoreModal: any;
}

const InactiveUsersList = ({
  data,
  setRestoreUserId,
  restoreModal,
}: InactiveUsersListProps) => {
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
  const headers = ["Name", "Email", "Contact Name", "Phone", "Role"];
  const keys = ["name", "email", "contactName", "phone", "type"];

  // const transformedData = data.map((item) => {
  //   const addresses = item.adresses || [];
  //   const contactName = addresses.length > 0 ? addresses[0]?.contactName : "";
  //   const tel = addresses.length > 0 ? addresses[0]?.tel : "";

  //   return {
  //     ...item,
  //     contactName,
  //     phone: tel,
  //   };
  // });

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
                {/* <Th
                  color={"Neutral.500"}
                  fontSize={"sm"}
                  fontWeight={"medium"}
                  alignItems="center"
                >
                  <Flex
                    color={"Neutral.500"}
                    fontSize={"sm"}
                    fontWeight={"medium"}
                    alignItems="center"
                  >
                    Actions
                  </Flex>
                </Th> */}
              </Tr>
            ))}
          </Thead>
          <Tbody>
            {table.getRowModel().rows.map((row, index) => (
              <Tr key={row.id} bg={index % 2 != 0 ? "Neutral.100" : "white"}>
                {row.getVisibleCells().map((cell) => (
                  <Td key={cell.id}>
                    <Link to={`/globalSettings/userInfo/${row.original.id}`}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </Link>
                  </Td>
                ))}
                <Td>
                  <IconButton
                    aria-label="Search database"
                    as={NavLink}
                    icon={<RepeatIcon />}
                    onClick={() => {
                      setRestoreUserId(row.original.id ?? 0);
                      restoreModal.onOpen();
                    }}
                    variant={"outline"}
                    size={"sm"}
                    m={1}
                  />
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
      <PaginationTable data={data} table={table} />
    </>
  );
};

export default InactiveUsersList;
